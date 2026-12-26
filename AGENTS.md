# Agent Instructions — 1337 Khouribga 3D

This file gives engineering and performance rules for any AI coding agent working on this repository. Also read [CLAUDE.md](CLAUDE.md) for file ownership, invariants that break easily, and build/test commands, and [docs/PERFORMANCE.md](docs/PERFORMANCE.md) for measured performance baselines.

## Quick Orientation

- **What this repo is**: A browser-based 3D first-person walkthrough of the 1337 Khouribga campus built from Python/Blender scripts (`source/*.py`) and bundled Three.js modules (`source/*.js`) deployed directly from `site/` on Cloudflare Pages.
- **Two-agent ownership model**: See [CLAUDE.md](CLAUDE.md) for the exact split between the **Main building agent**, **Outside agent**, and **Shared** files. Pull `main` before touching shared files, and never change the world origin, axes, scale, or `RN`/`ORN` random sequences.
- **Building & testing** (inside `source/`):
  - `bash pack2.sh` — full rebuild (never ship `site/` built with `FAST=1`, and never merge if `page.py` prints a rebake `WARNING`).
  - `bash pack2.sh --page` — fast JS/HTML/CSS-only rebuild.
  - `node test.mjs` — change-aware parallel tests (`node test.mjs --unit` for instant unit tests, `node test.mjs --all` before merging).
  - `node perf_ci.mjs ../site . /tmp/perf.json` — deterministic CI performance & asset budget check (runs automatically on PRs via `.github/workflows/perf.yml`; set `GPU=1` locally to use hardware Vulkan).
  - Never commit `source/out/`, videos, keys, or tokens.

## Performance Rules for Future Features

Always benchmark before and after non-trivial changes, and follow these rules so new features do not regress frame rate, startup time, memory, or build speed:

### 1. Browser & WebGL (`source/*.js`)

1. **Protect `lod()`'s `g.want` cache**: `render()` runs `lod()` before `reflect()`. Never call `lod()` with a secondary camera inside `reflect()`, or stationary frames will thrash `InstancedMesh` buffers with hundreds of KB of `gl.bufferSubData` per frame.
2. **Zero per-frame allocations in hot loops**: Hoist temporary `THREE.Vector3`, `THREE.Matrix4`, `THREE.Plane`, `THREE.Sphere`, and typed arrays out of `render()`, `reflect()`, `draw()`, and `tick()`.
3. **Avoid $O(N \times M)$ loops on meshes or point clouds**:
   - For fixed-radius proximity queries (garment layering, collision, interactions), build a flat typed-array spatial hash grid (`Float32Array` + `Int32Array` `head`/`next`, see `grid()` in `source/wear.js`) and cache it across passes.
   - For BVH/tree construction (`source/solid.js`), use preallocated typed arrays and $O(N)$ Hoare partitioning — never `.sort()` inside recursive splits or `Array.prototype.splice()` inside a build loop.
4. **Gate GPU simulations & particles by zone, distance, and activity**:
   - Skip GPU ping-pong render-target passes (`nature.js`) when underground (`park`/`tunnel`/`cab`) or far from the effect (`distanceToPoint >= 140 m`).
   - Keep an active/dirty flag on particle pools so idle systems skip per-frame JS scans.
   - Defer synchronous multi-step GPU warmups when booting far away (`/dormitory`).
5. **Frustum-cull custom shaders & `THREE.Points`**: Compute tight bounding boxes/spheres and keep `frustumCulled = true`. Hide outdoor transparent/particle meshes during indoor `reflect()` and indoor PMREM `capture()` passes, saving and restoring previous visibility.
6. **Respect mobile GPU memory (`card.lean`)**: Load large textures through `files.best`, keep first-pack download near `1.4 MiB`, keep every file in `site/` well under `25 MiB`, and keep `test_lost.js` under the `330 MB` phone memory budget.

### 2. Python Build, Bake, Validation & Audio (`source/*.py`, `source/squeeze.mjs`)

1. **Short-circuit caches before decoding or resizing**: In `pics.py` and asset builders, hash raw input bytes and check output file existence + lazy image headers (`Image.open().size`/`.mode`) + prior metadata JSON before calling `.convert()`, float32 dithering, or `LANCZOS` resize.
2. **Never embed discarded textures in `out/full.glb`**: `export.py` writes texture references to `extras.pic` and exports `out/full.glb` with `export_image_format='NONE'` (packing images only for `out/full.blend`). When a script only needs glTF JSON metadata, read only the JSON chunk header instead of the full `.glb`.
3. **Cache deterministic Blender bakes & prefer `bmesh`**: Deduplicate and content-hash cache per-template bakes (e.g., Cycles AO in `out/ao_cache/`), and use in-memory `bmesh` ops instead of linking temp objects and triggering `evaluated_depsgraph_get()`.
4. **Verify lighting parity when optimizing `bake.py`**: Cull distant geometry and night lamps across the ~300 m school/residence gap and keep above-ground lamps out of `park`, but always verify baked `mean` and `p99` match baseline (keep `5 Parking` and `0 Town` visible on ground-floor school bakes). Enable adaptive sampling for production sample counts (`SPP > 16`), and guard GPU backend probing so CPU-only runs pay zero driver-init cost.
5. **Vectorize NumPy & use 5-smooth FFT lengths**:
   - Precompute static AABBs once outside per-route loops, vectorize small-triangle rasterization, and use block-pruned bounds for exact distance checks (`source/cats_way.py`).
   - In audio synthesis (`source/disco.py`, `source/engines.py`), use single-cycle `irfft` wavetables instead of harmonic `np.sin()` loops, contiguous slices instead of modulo fancy indexing, and pad large FFTs to 5-smooth lengths (`2^a 3^b 5^c`) to avoid Bluestein's algorithm on prime buffer sizes.
