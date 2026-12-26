# Performance Optimizations & Benchmarks

This document records the performance investigation, before/after benchmarks, and implemented optimizations across both the browser runtime (`source/*.js`) and the offline Blender/Python build, bake, validation, and audio pipeline (`source/*.py`, `source/squeeze.mjs`).

## Test Environment & Methodology

- **Machine**: Ubuntu Linux (Intel Iris Xe integrated GPU via Vulkan/ANGLE, headless Google Chrome for WebGL benchmarks; Node.js v26.15.0; Python 3.13 + Blender `bpy` 5.3.1 + NumPy 2.5.5 + Pillow 13.0.0).
- **WebGL benchmarks**: Measured against built production `site/` (level-9 compressed, no `FAST=1`) at both desktop (`1280×720`, DPR 1) and Retina (`1920×1080`, DPR 2 → `3840×1874`) with `Q.refl = true`. Stationary-camera passes record per-frame `gl.bufferSubData` calls/bytes, draw calls, and p50/avg frame times across 6 representative campus views (`start`, `pools`, `hall`, `cluster1`, `parking`, `dorms`).
- **Pure-CPU & parity checks**: Verified directly against `origin/main` implementations on the real campus collider (`32,071` tris), real avatar/garment assets (`people/body_0.bin`, `tops_blazer.bin`, `tops_hoodie.bin`, `legs_jeans.bin`, `legs_skirt.bin`), real `out/full.blend` lightmap bakes, and `cats_way.py` clearance outputs.

---

## Summary of Results

### 1. Browser Runtime & WebGL Rendering

| Benchmark | Baseline | After | Speedup / Change |
|---|---:|---:|---:|
| `Solid.build()` cold startup (`32,071` collider tris) | `295.35 ms` | `23.97 ms` | **12.3× faster** |
| `Solid.fromGraphNode()` warm (incl. mesh extract) | `105.69 ms` | `34.00 ms` | **3.1× faster** (`0` mismatches / `209` hits) |
| `wear.part()` (`tops_hoodie` + `legs_skirt` + skin) | `58.36 ms` | `3.73 ms` | **15.7× faster** (`maxDiff = 1.19e-7`) |
| `wear.part()` (`tops_blazer` + `legs_jeans` + skin) | `90.41 ms` | `7.55 ms` | **12.0× faster** (`maxDiff = 1.19e-7`) |
| Closet top switches (end-to-end incl. fetch/decode) | `45.0 / 74.2 / 95.4 ms` | `21.6 / 65.8 / 45.3 ms` | **1.1×–2.1× faster** |
| Per-frame `bufferSubData` in `cluster1` (stationary) | `92 calls` (`830 KB/frame`) | **`0 calls` (`0 B`)** | **Eliminated (100%)** |
| Per-frame `bufferSubData` in `start / pools / hall / parking` | `18–32 calls` (`171–236 KB`) | **`0 calls` (`0 B`)** | **Eliminated (100%)** |
| Desktop `1280×720` `pools` frame time (p50 / avg) | `25.9 ms` / `27.23 ms` | `15.7 ms` / `16.04 ms` | **1.70× faster** (crosses 60 fps) |
| Desktop `1280×720` `hall` frame time (p50 / avg) | `17.5 ms` / `17.68 ms` | `10.9 ms` / `11.38 ms` | **1.55× faster** |
| Desktop `1280×720` `cluster1` frame time (p50 / avg) | `20.8 ms` / `20.62 ms` | `11.1 ms` / `11.54 ms` | **1.79× faster** |
| Desktop `1280×720` `parking` frame time (p50 / avg) | `18.9 ms` / `19.78 ms` | `8.5 ms` / `8.33 ms` | **2.37× faster** |
| Desktop `1280×720` `dorms` frame time (p50 / avg) | `1.9 ms` / `1.88 ms` | `1.6 ms` / `1.63 ms` | **1.15× faster** |
| Retina `3840×1874` `pools` frame time (p50 / avg) | `34.3 ms` / `32.35 ms` | `22.2 ms` / `21.32 ms` | **1.52× faster** |
| Retina `3840×1874` `cluster1` frame time (p50 / avg) | `26.7 ms` / `28.01 ms` | `12.8 ms` / `12.90 ms` | **2.17× faster** (35 → 77 fps) |
| Retina `3840×1874` `parking` frame time (p50 / avg) | `18.7 ms` / `16.54 ms` | `11.4 ms` / `10.72 ms` | **1.54× faster** |
| Retina `3840×1874` `dorms` frame time (p50 / avg) | `6.5 ms` / `5.70 ms` | `4.2 ms` / `4.11 ms` | **1.39× faster** |

### 2. Python Build, Asset, Bake, Validation & Audio Pipeline

| Stage / Script | Baseline | After | Speedup |
|---|---:|---:|---:|
| `full.py` (`export.py`: build + AO + GLB + `.blend`, warm AO cache) | `60.91 s` | `13.11 s` | **4.65× faster** |
| `export.py` Cycles AO vertex-color bake step (cached) | `~35 s` | `0.16 s` | **>200× faster** |
| `pics.py` (warm cache — every incremental `pack2.sh` run) | `3.91 s` | `0.21 s` | **18.4× faster** |
| `squeeze.mjs` | `0.69 s` | `0.61 s` | **1.14× faster** |
| `cats_way.py` (all 8 cat routes, `all fine`) | `11.47 s` | `2.77 s` | **4.14× faster** |
| `bake.py` `park` `NIGHT=1` `64 spp` `512px` | `77.04 s` | `24.78 s` | **3.11× faster** (identical `mean`) |
| `bake.py` `park` `NIGHT=1` `8 spp` `512px` | `15.62 s` | `7.55 s` | **2.07× faster** (identical `mean`) |
| `bake.py` `home` `NIGHT=1` `64 spp` `512px` | `88.85 s` | `65.09 s` | **1.37× faster** (identical `mean`) |
| `disco.py` (full run incl. ~1.5 s `ffmpeg` MP3 encode) | `27.13 s` | `4.17 s` | **6.50× faster** (~9.5× synth/DSP) |

---

## Detailed Breakdown of Implemented Optimizations

### 1. Eliminated Per-Frame GPU Buffer Thrashing in `reflect()` & `lod()` (`source/app2.js`)

- **Root cause**: `render()` called `reflect()` before `lod()`. Inside `reflect()`, `lod('mirror', rc)` overwrote every instanced mesh group's `g.want` cache with the mirrored camera's subset of visible instances, then uploaded those matrices via `gl.bufferSubData`. Immediately afterwards, the main `lod()` call saw every `g.want` entry mismatch and re-uploaded the main camera's matrices again. Even with a **completely stationary camera**, `cluster1` triggered **92 `gl.bufferSubData` calls (~830 KB/frame)** every single frame. In addition, `reflect()` allocated two `new THREE.Matrix4()` objects per frame and computed `U.mat.value.set(...)` twice.
- **Fix**:
  - Reordered `render()` to run `lod()` **before** `reflect()`, and removed the `lod('mirror')` call inside `reflect()` so the reflection pass reuses the main camera's already-uploaded instanced buffers without invalidating `g.want`.
  - Hoisted `rS` and `rF` reflection matrices to module scope and removed the duplicate `U.mat.value.set(...)` call.
- **Impact**: `bufferSubData` dropped to **0 calls / 0 bytes** on stationary frames across all views, cutting desktop and Retina frame times by **1.5×–2.4×**.

### 2. Spatial Hash Grid for Garment Layering (`source/wear.js`)

- **Root cause**: `part()` fitted trousers and body skin under outer garments via an $O(N \times M)$ brute-force nested loop over every vertex of the inner mesh against every vertex and LOD0 face centroid of the outer garment (~5,000–9,300 samples × ~8,000–10,000 vertices = ~50M–90M distance tests per outfit change). It also rebuilt the `F` sample array twice (once for `legs`, once for `skin`).
- **Fix**:
  - Replaced the brute-force scan with a flat typed-array 3D spatial hash grid (`grid()`, 6 cm cells matching the `0.06 m` search radius `R^2 = 0.0036`) using `Float32Array` + `Int32Array` linked lists (`head`/`next`).
  - Cached the grid on `top._grid` so it is built once and reused across both `legs` and `skin` passes.
  - Preserved exact `yLo`/`yHi` bounds and deterministic index tie-breaking (`q < best || q === best && j < b`) for bit-equivalent output (`maxDiff = 1.19e-7`, 1 float32 ULP).
- **Impact**: **12.0×–15.7×** speedup on `wear.part()` (`58–90 ms` → `3.7–7.5 ms`).

### 3. Linear-Time BVH Partitioning & Flat Node Storage (`source/solid.js`)

- **Root cause**: `Solid.build()` sorted sub-ranges with `Array.prototype.sort()` inside every recursive node ($O(N \log^2 N)$) and grew the BVH node array via `nodes.splice(cur, 0, ...)` up to ~16,383 times, shifting thousands of elements in memory on every split.
- **Fix**:
  - Precomputed triangle bounding boxes and centroids into flat `Float64Array` buffers once before recursion.
  - Replaced `.sort()` with in-place $O(N)$ Hoare midpoint partitioning along the longest centroid axis (falling back to midpoint index if degenerate).
  - Preallocated the flat `Float64Array` node buffer (`maxNodes = Math.max(1, 2 * n - 1)`) and wrote node bounds in-place without `splice()`.
- **Impact**: Cold startup `Solid.build()` dropped from `295.35 ms` → `23.97 ms` (**12.3× faster**); 100 capsule collision queries across the campus produced **0 mismatches** across 209 triangle hits.

### 4. Proximity Gating, Frustum Culling & Deferred Warmup for Water/Fountains (`source/nature.js`, `source/app2.js`)

- **Root cause**:
  - `nature.tick()` ran full GPU ping-pong particle integration (`moveMat`), wave simulation (`stepMat`), and ring rendering on every frame even when underground in `park`/`tunnel`/`cab` or 300 m away at the student residence (`dorms`).
  - `spray` (`THREE.Points`, ~16k fountain droplets) had `frustumCulled = false`, causing it to be rendered in indoor scenes, indoor floor reflections, and indoor PMREM cubemaps.
  - `moveBits()` / `drawBits()` scanned all 2,200 splash particle structs every frame even when zero splashes were active.
  - `/dormitory` ran 70 synchronous GPU fountain warmup steps at boot even though the pools are 300 m away.
- **Fix**:
  - Added `waterBox` and tight bounding box/sphere on `spray` with `spray.frustumCulled = true`.
  - Gated `nature.tick(..., away)` to skip GPU water/fountain passes when `away` (`park`/`tunnel`/`cab`) or when `cam.position` is `>= 140 m` from `waterBox` (and no active splashes), while still advancing `time.value` for tree wind.
  - Added `bitsOn` dirty tracking to skip scanning 2,200 idle splash objects.
  - Added `start(defer)` so `/dormitory` defers the 70-step warmup until the visitor approaches the pools, and `setSpray(on)` (returning previous state) so indoor `reflect()` and `capture()` cleanly hide/restore `spray`.

### 5. Blender Model Export: AO Deduplication/Cache, `bmesh` Bevel & Skipping Wasted WebP Encoding (`source/export.py`, `source/squeeze.mjs`, `source/pics.py`)

- **Root cause**:
  1. `export.py` ran ~50+ uncached Cycles CPU ambient-occlusion vertex-color bakes on every build, including re-baking geometrically identical furniture templates (`chair*`, `bean*`, `cube*`, `hex*`, `office`/`bluechair`).
  2. `bpy.ops.export_scene.gltf(..., export_image_format='WEBP')` spent ~15 s encoding all ~133 textures to WebP inside `out/full.glb`, even though `squeeze.mjs`, `pics.py`, and `cats_way.py` immediately discard every embedded WebP image.
  3. `soften()` linked temporary objects into the scene and called `evaluated_depsgraph_get()` 100+ times, leaking orphan meshes.
- **Fix**:
  - **AO deduplication & disk cache**: Keyed Cycles AO vertex colors by an MD5 hash of `(vertices, loops, polygon_loop_totals)` in both an in-memory map (deduplicating identical shapes on cold builds) and `out/ao_cache/<hash>.npy` (reused on incremental builds), using `foreach_get`/`foreach_set` with NumPy arrays and lazy Cycles setup.
  - **Zero-image glTF export**: Stored material texture metadata (`map`, `emissive`, `normal`, `bump`) in Blender material custom property `m['pic']` (exported to `extras.pic`) and switched `out/full.glb` to `export_image_format='NONE'`, while keeping packed images intact for `out/full.blend`. Updated `squeeze.mjs` and `pics.py` to read `extras.pic` (with fallback to `J.images`), verified to produce identical `shell.glb`/`furn.glb`/`park.glb` materials and identical `full_layout.json` hashes (zero rebake warnings).
  - **In-memory bevel**: Replaced `soften()`'s modifier/depsgraph loop with `bmesh.ops.bevel` in memory (`bm_.free()` on exit).
- **Impact**: `full.py` dropped from `60.91 s` → `13.11 s` (**4.65× faster**; AO bake step alone dropped from ~35 s → `0.16 s`).

### 6. Fast Cache-Hit Path & Header-Only GLB Read (`source/pics.py`)

- **Root cause**: `pics.py` read the entire `out/full.glb` binary into RAM just to parse the ~50 KB JSON chunk, and in `one()` / `dress()` eagerly decoded every PNG/JPEG/AVIF, dithered ~100M float32 lightmap pixels, and ran ~250 `Image.LANCZOS` resizes *before* `save()` noticed the output `.avif` already existed on disk.
- **Fix**:
  - Read only the 20-byte GLB header + JSON chunk (`f.read(jl)`).
  - Used Pillow's lazy header-only `Image.open()` (`.size`, `.mode`, `.info`) and prior `out/pics.json` (for cached `mean` matching the exact content-hashed `full` filename) to check whether all target files (`full`, `half`, `small`) already exist before decoding pixels, dithering, or resizing.
- **Impact**: Warm `pics.py` dropped from `3.91 s` → `0.21 s` (**18.4× faster**), producing bit-identical `out/pics.json` and `out/halves.json`.

### 7. Lightmap Baking Bug Fixes, Spatial Culling & Adaptive Sampling (`source/bake.py`)

- **Root cause**:
  1. **Bug**: `if A in '0123' and not(-25<x<67 and -45<y<45): continue` evaluated to `False` for `A == 'park'`, spawning all **477** outdoor campus and residence lamps into the underground parking `NIGHT=1` bake (when `0` lamps exist below `z = 0`).
  2. **Bug**: `if A=='around' and o.name.startswith('0 Yard'): o.hide_render=True` sat inside `if '|' not in o.name`, making it dead code because `'0 Yard'` objects are named `'0 Yard|...'`.
  3. **Missing spatial culling**: The student residence (`0 Home`/`0 Yard`, 336 lamps) and main campus (`0 Ground`–`3`, 141 lamps) are ~300 m apart, yet each loaded the other's geometry and night lamps into Cycles' BVH and light tree.
  4. **Fixed sampling & CPU-only**: `c.use_adaptive_sampling` was disabled, and GPU backends (`OPTIX`/`CUDA`/`HIP`/`ONEAPI`/`METAL`) were never enabled even when available.
- **Fix**:
  - Fixed both bugs (`0 Yard` culling moved outside `'|' not in o.name`; `park` skips all `z >= 0` lamps).
  - Culled distant residence shells/furniture/lamps during school/site/arcade/park bakes and vice versa (while preserving `5 Parking` and `0 Town` during school floor bakes so ground-floor lighting `mean` remains identical to `0.003%`).
  - Enabled Cycles adaptive sampling (`threshold = 0.015`) for `SPP > 16`, and added zero-overhead GPU auto-detection (only probing Cycles GPU backends when GPU hardware or `GPU=1` is present, overridable with `CPU=1`).
- **Impact**: `park NIGHT 64 spp` dropped from `77.04 s` → `24.78 s` (**3.11× faster**); `home NIGHT 64 spp` dropped from `88.85 s` → `65.09 s` (**1.37× faster**), with matching `mean` brightness across all atlases.

### 8. Vectorized Triangle Rasterization & Block-Pruned Exact Clearance (`source/cats_way.py`)

- **Root cause**:
  1. `near()` recomputed `T.min(1)` and `T.max(1)` on `STILL` and `SOLID` (~130k triangles) multiple times per cat.
  2. `draw()` allocated an `m × m` float64 `np.meshgrid` per triangle (up to 360k points for a single floor slab) and ran Python plane-clipping on tens of thousands of tiny interior triangles.
  3. Each door allocated a full `H × W` `np.mgrid`.
  4. Clearance calculation computed brute-force $O(N_{\text{way}} \times N_{\text{occupied}})$ `np.hypot` over every occupied cell for every path point.
- **Fix**:
  - Precomputed static AABBs (`STILL_BB`, `SOLID_BB`, `WATER_BB`) once outside the cat loop and concatenated per-cat furniture instances once.
  - Added a fully vectorized fast path for triangles completely inside the grid box and `<= 1` cell wide, replaced `meshgrid` with tight 2D pixel-AABB barycentric rasterization + boundary edge rasterization (preserving vertical walls), and restricted door masks to local AABB slices.
  - Replaced brute-force clearance with 2D `16×16`-block AABB lower-bound pruning (`min_dist()`), returning exact Euclidean distances.
- **Impact**: `cats_way.py` dropped from `11.47 s` → `2.77 s` (**4.14× faster**) with identical clearance, floor, and turn metrics across all 8 cats (`all fine`).

### 9. Wavetable Sawtooth & Prime-Length FFT Elimination (`source/disco.py`)

- **Root cause**:
  1. `saw()` summed up to ~43 `np.sin()` harmonics in a Python loop across ~925M sample evaluations.
  2. The 32-bar sample count `N = round(32 * 4 * (60/118) * 44100) = 2,870,237` is a **prime number**! Every `np.fft.rfft` / `irfft` of length `N` in the reverb and stereo bass-mono filter fell back to Bluestein's algorithm (~1.0 s per FFT × 10 FFTs = ~10 s).
  3. `put()` used fancy modulo index arrays `(i + np.arange(len(x))) % N` instead of contiguous slice addition.
- **Fix**:
  - Replaced `saw()` with a cached 4096-sample single-cycle `irfft` wavetable + linear interpolation (`SNR > 115 dB`, max error `< 3e-6`).
  - Computed circular reverb via exact linear convolution at a 5-smooth FFT length `_smooth(N + len(ir) - 1)` wrapped mod `N`, and padded the periodic stereo crossover filter (`band(..., wrap=True)`) to a 5-smooth length.
  - Replaced fancy indexing in `put()` with 1 or 2 contiguous slice additions.
- **Impact**: `disco.py` dropped from `27.13 s` → `4.17 s` (**6.50× faster** total; ~**9.5× faster** excluding external `ffmpeg` MP3 encoding).

---

## Additional Offline Opportunities Audited (Not Yet Needed)

These offline asset generators only run rarely when authoring new assets, so they were left untouched in this PR to minimize risk, but remain straightforward future wins if their asset sets grow:

- `source/humans.py` & `source/santa.py` (`hang()`): Uses a per-vertex Python loop calling `np.linalg.lstsq` on 2×3 matrices. Vectorizing the 2×2 Gram matrix closed-form projection in NumPy would give an estimated **10×–30×** speedup when rebuilding `people/`.
- `source/engines.py`: Uses similar scalar/loop harmonic synthesis as `disco.py` (can reuse the same `irfft` wavetable + smooth-FFT approach if engine loops are regenerated frequently).
- `source/tex4.py`: Pixel-by-pixel procedural texture loops that could be vectorized in NumPy if textures are regenerated often.

---

## Automated PR Performance Gate (GitHub Actions)

`.github/workflows/perf.yml` runs `source/perf_ci.mjs` on every pull request touching `site/` or `source/` (using free `ubuntu-latest` SwiftShader runners on this public repo) and posts/updates a base-vs-PR comparison comment (`<!-- perf-ci-report -->`) plus a job summary:

- **Hard gates (fail PR on regression)**:
  - Zero runtime/console errors on `/` and `/dormitory`
  - First-walk download budget (`<= max(1.85 MiB, base + 0.15 MiB)`) and largest file (`<= 24.0 MiB` under Cloudflare's 25 MiB cap)
  - Stationary `gl.bufferSubData` calls/frame across 6 campus views (`<= max(2, base)`)
  - Draw call and triangle count bounds per view
- **Informational metrics**: `Solid.build()` median ms, total `site/` size, and WebGL texture/geometry counts.
- **Local usage**:
  ```bash
  # SwiftShader CI parity mode
  node source/perf_ci.mjs site source /tmp/perf.json
  # Hardware GPU mode (Vulkan)
  GPU=1 node source/perf_ci.mjs site source /tmp/perf.json
  ```
