# Agent Guidelines

See **[AGENTS.md](AGENTS.md)** for the full cross-agent engineering and performance guidelines, **[CLAUDE.md](CLAUDE.md)** for file ownership, invariants, and build/test workflows, and **[docs/PERFORMANCE.md](docs/PERFORMANCE.md)** for benchmark data and optimization details.

## Core Reminders for Future Features

- **Browser / WebGL**: Never call `lod()` with a second camera inside `reflect()` (protects `g.want` and prevents per-frame `bufferSubData` thrashing); avoid per-frame allocations in `render()`/`tick()`; use flat typed-array spatial hashes or $O(N)$ BVH partitions instead of $O(N \times M)$ scans or `.sort()`/`.splice()`; proximity-gate GPU simulations and frustum-cull particles.
- **Build / Bake / Python**: Check content-hash caches and lazy image headers *before* decoding/resizing (`pics.py`); keep `out/full.glb` at `export_image_format='NONE'` with `extras.pic` metadata (`export.py`, `squeeze.mjs`); content-hash cache Cycles bakes (`out/ao_cache/`); verify `bake.py` `mean`/`p99` lighting parity after culling changes; vectorize NumPy geometry/audio and pad large FFTs to 5-smooth lengths (`2^a 3^b 5^c`).
- **Before merging**: Rebuild `site/` without `FAST=1` (`bash pack2.sh`), verify zero rebake warnings, run `node test.mjs --all` (or `node test.mjs`), and never commit `source/out/`, videos, keys, or tokens.
