# Vertex-AO cache key used by export.py.
# Cycles vertex AO respects the target material's alpha/cutout, not only the mesh. Vegetation templates (any material
# named img:o_* or o_blade) therefore also hash their material names and packed image bytes, so a texture/alpha edit
# invalidates that template's AO cache. Non-vegetation templates keep the geometry-only grouping they always had, so
# unrelated furniture and workstation AO does not change when a plant material changes. v2 also invalidates caches
# written before the Phase 5B.3 audit (the stale imac cache in Phase 5A.1).
import hashlib
import numpy as np

AO_VERSION = b'ao24_0.45_v2'


def ao_hash(me, img_cache=None):
    h = hashlib.md5(AO_VERSION)
    v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); h.update(v.tobytes())
    l = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', l); h.update(l.tobytes())
    p = np.empty(len(me.polygons), 'i4'); me.polygons.foreach_get('loop_total', p); h.update(p.tobytes())
    veg = any(m and (m.name.startswith('img:o_') or m.name.startswith('o_blade')) for m in me.materials)
    if veg:
        for m in me.materials:
            h.update((m.name if m else '').encode())
            if m and m.use_nodes and m.node_tree:
                for n in m.node_tree.nodes:
                    if n.bl_idname == 'ShaderNodeTexImage' and n.image:
                        im = n.image; h.update(im.name.encode())
                        d = img_cache.get(im.name) if img_cache is not None else None
                        if d is None:
                            d = hashlib.md5(bytes(im.packed_file.data)).digest() if im.packed_file else b''
                            if img_cache is not None: img_cache[im.name] = d
                        h.update(d)
    return h.hexdigest()[:16]
