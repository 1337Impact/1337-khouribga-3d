# Phase 5A - reproducible Cluster-Peripherals import and workstation asset improvements.
# Run from source/:  v/bin/python -I lib/import_peripherals.py
# assets.py also executes this file after it rebuilds lib/lib.blend, so a future run of assets.py never silently
# restores the old keyboard and mouse.
#
# What it does, on a working copy of the existing source/lib/lib.blend (every other mesh and material is preserved):
#   1. deletes only the meshes kb, kb~lo, mouse, mouse~lo and appends those four mesh datablocks from
#      assets/cluster-peripherals/Cluster-Peripherals.blend (no objects, cameras, lights, desk, pad or studio helpers)
#   2. remaps their materials to the existing canonical lib.blend materials img:kb:0:0 and img:mouse:0:0
#   3. improves the detailed keyboard kb: 78 individual keycaps with 12-point rounded corners and a three-ring
#      low-profile bevel (base / shoulder / top edge) on the supplied QWERTY layout (keys.json), housing polygons moved
#      to the new brushed-aluminium material img:kbalu:0:0 (tex/kbalu.jpg + relief n_kbalu, see mats.py / export.py)
#   4. improves the detailed mouse: keeps the supplied contoured 428-triangle shell, adds a lightweight physical scroll
#      wheel with three ribs (two grooves) in a dark recess plate, a subtle left/right button seam and a lower housing
#      seam (all following the supplied shell surface); mouse~lo and kb~lo stay the supplied low-poly meshes
#   5. isolates the iMac's black glass in its own material imacglass (roughness .05) so the shared gloss material stays
#      at its original roughness .07 for every other object; the original gloss datablock is kept with a fake user
#   6. saves lib.blend compressed. Deterministic mesh content: running it again produces the same geometry and
#      byte-identical build outputs (out/furn.glb, site); Blender writes new session ids, so the .blend bytes differ.
import bpy, os, sys, math, json, hashlib
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # source/
LIB = os.path.join(HERE, 'lib', 'lib.blend')
PKG = os.path.join(HERE, 'assets', 'cluster-peripherals', 'Cluster-Peripherals.blend')
KEYS = os.path.join(HERE, 'assets', 'cluster-peripherals', 'keys.json')
NAMES = ('kb', 'kb~lo', 'mouse', 'mouse~lo')
MAT_KB, MAT_MOUSE = 'img:kb:0:0', 'img:mouse:0:0'
MAT_ALU = 'img:kbalu:0:0'
MAT_WHEEL, MAT_SEAM, MAT_BLACK = 'mousewheel', 'mouseseam', 'black'


def snapshot():
    out = {}
    for m in bpy.data.meshes:
        h = hashlib.sha256()
        for v in m.vertices: h.update(repr((round(v.co.x, 6), round(v.co.y, 6), round(v.co.z, 6))).encode())
        for p in m.polygons: h.update((str(tuple(p.vertices)) + str(p.material_index)).encode())
        uv = m.uv_layers.active
        if uv: h.update(repr([tuple(round(c, 6) for c in d.uv) for d in uv.data]).encode())
        out[m.name] = (len(m.vertices), len(m.polygons), [x.name if x else '' for x in m.materials], h.hexdigest()[:16])
    return out


def new_material(name, rgb, rough, metal=0.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    if b:
        b.inputs['Base Color'].default_value = (*rgb, 1.0)
        b.inputs['Roughness'].default_value = rough
        b.inputs['Metallic'].default_value = metal
    m.diffuse_color = (*rgb, 1.0)
    m.use_fake_user = True
    return m


def build_mesh(name, parts, materials):
    """parts: list of (verts, faces, uvs_per_loop, material_index). Replaces mesh `name` in bpy.data.meshes."""
    old = bpy.data.meshes.get(name)
    if old:
        bpy.data.meshes.remove(old)
    me = bpy.data.meshes.new(name)
    V, F, MI, U = [], [], [], []
    for verts, faces, uvs, mi in parts:
        o = len(V); V += verts
        for q in faces:
            F.append(tuple(o + j for j in q)); MI.append(mi)
        U += uvs
    me.from_pydata(V, [], F)
    for m in materials:
        me.materials.append(m)
    me.polygons.foreach_set('material_index', MI)
    uv = me.uv_layers.new(name='UVMap')
    flat = [c for p in U for c in p]
    assert len(flat) == 2 * len(me.loops), (len(flat), len(me.loops))
    uv.data.foreach_set('uv', flat)
    me.polygons.foreach_set('use_smooth', [True] * len(F))
    me.use_fake_user = True
    me.update()
    return me


def face_normal(vs, q):
    a, b, c = Vector(vs[q[0]]), Vector(vs[q[1]]), Vector(vs[q[2]])
    return (b - a).cross(c - a)


def orient(vs, q, want):
    """Return q wound so its normal points along `want` (3-vector)."""
    return q if face_normal(vs, q).dot(Vector(want)) >= 0 else tuple(reversed(q))


# ------------------------------------------------------------------ 1. append the four supplied mesh datablocks
bpy.ops.wm.open_mainfile(filepath=LIB, load_ui=False, use_scripts=False)
# Phase 5A.1 material isolation: the shared gloss material keeps its original roughness (.07) for every other object;
# the iMac glass gets its own material imacglass (roughness .05) on the imac and imac~lo mesh slots
_gloss = bpy.data.materials.get('gloss')
if _gloss is not None:
    _gloss.use_fake_user = True
    _glass = bpy.data.materials.get('imacglass')
    if _glass is None:
        _glass = _gloss.copy(); _glass.name = 'imacglass'
        _b = _glass.node_tree.nodes.get('Principled BSDF') if _glass.use_nodes and _glass.node_tree else None
        if _b is not None: _b.inputs['Roughness'].default_value = 0.05
        _glass.use_fake_user = True
    for _mn in ('imac', 'imac~lo'):
        _me = bpy.data.meshes.get(_mn)
        if _me is not None:
            for _i, _slot in enumerate(list(_me.materials)):
                if _slot is not None and _slot.name == 'gloss': _me.materials[_i] = _glass
before = snapshot()
keep = {k: v for k, v in before.items() if k not in NAMES}
for n in NAMES:
    if n in bpy.data.meshes:
        bpy.data.meshes.remove(bpy.data.meshes[n])
mats0 = {m.name for m in bpy.data.materials}; imgs0 = {i.name for i in bpy.data.images}; objs0 = len(bpy.data.objects)
with bpy.data.libraries.load(PKG, link=False) as (src, dst):
    dst.meshes = [n for n in src.meshes if n in NAMES]
assert all(m is not None for m in dst.meshes), 'Cluster-Peripherals.blend is missing one of kb, kb~lo, mouse, mouse~lo'
srcmesh = {m.name: m for m in dst.meshes}
# canonical materials that already live in lib.blend
canon = {n: bpy.data.materials[n] for n in (MAT_KB, MAT_MOUSE, MAT_BLACK)}
# drop everything else that the append dragged in (the package copies of img:kb:0:0 / img:mouse:0:0 and the packed JPGs)
for m in list(bpy.data.materials):
    if m.name not in mats0:
        bpy.data.materials.remove(m)
for im in list(bpy.data.images):
    if im.name not in imgs0:
        bpy.data.images.remove(im)
assert len(bpy.data.objects) == objs0, 'the append must not bring objects into lib.blend'


def copy_uv(me, loop_indices):
    d = me.uv_layers.active.data
    return [tuple(d[i].uv) for i in loop_indices]


# ------------------------------------------------------------------ 2. keyboard kb: supplied housing + improved keycaps
kb0 = srcmesh['kb']
KV = [tuple(v.co) for v in kb0.vertices]
HS = set(range(36))                                    # housing rings: bottom, rim, top (layer() order)
hfaces = [tuple(p.vertices) for p in kb0.polygons if all(v in HS for v in p.vertices)]
assert len(hfaces) == 26 and len(KV) >= 36, (len(hfaces), len(KV))
huv = copy_uv(kb0, [i for p in kb0.polygons if all(v in HS for v in p.vertices) for i in p.loop_indices])
hverts = KV[:36]
keys = json.load(open(KEYS))
assert len(keys) == 78, len(keys)

STEPS = 2          # 3 points per rounded corner -> 12-point outline (supplied used 1 -> 8-point)
R0 = 1.8           # corner radius in mm, as supplied
RINGS = [(0.0, 0.0, 3.90), (0.09, 0.0, 5.15), (0.525, 0.10, 6.55)]   # (inset each side mm, radius shrink mm, z mm)


def key_ring(cx, cy, w, h, r, z):
    pts = []
    for j, (a, c) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
        for i in range(STEPS + 1):
            t = (j + i / STEPS) * math.pi / 2
            X = cx + a * (w / 2 - r) + r * math.cos(t); Y = cy + c * (h / 2 - r) + r * math.sin(t)
            pts.append((X, Y, z + (Y + 64) * .072))    # the same wedge slope as make.py
    return pts


kverts, kfaces, kuvs = [], [], []
for cx, cy, w, h in keys:
    start = len(kverts); n = 4 * (STEPS + 1)
    for inset, rshrink, z in RINGS:
        kverts += key_ring(cx, cy, w - 2 * inset, h - 2 * inset, R0 - rshrink, z)
    def U(idx):
        X, Y, _ = kverts[start + idx]; return (.5 + X / 280.0, .5 + Y / 128.0)
    def addf(face):
        kfaces.append(tuple(start + i for i in face)); kuvs.extend(U(i) for i in face)
    addf(list(range(n))[::-1])                                          # bottom cap (hidden in the plate)
    for ring in range(len(RINGS) - 1):
        a = ring * n
        for i in range(n):
            k = (i + 1) % n
            addf([a + i, a + k, a + n + k, a + n + i])
    addf(list(range((len(RINGS) - 1) * n, len(RINGS) * n)))             # top cap
# mm -> metres: mesh x = -texY, mesh y = texX, z = height (identical to make.py finish())
kverts = [(-Y * .001, X * .001, Z * .001) for X, Y, Z in kverts]
m_alu = new_material(MAT_ALU, (0.64, 0.66, 0.67), 0.36, 0.80)           # node setup only for Blender editing; export.py uses mats.py
kb = build_mesh('kb', [(kverts, kfaces, kuvs, 0), (hverts, hfaces, huv, 1)], [canon[MAT_KB], m_alu])

# ------------------------------------------------------------------ 3. keyboard kb~lo: the supplied low-poly slab, untouched
kblo = srcmesh['kb~lo']
kblo_verts = [tuple(v.co) for v in kblo.vertices]
kblo_faces = [tuple(p.vertices) for p in kblo.polygons]
kblo_uv = copy_uv(kblo, [i for p in kblo.polygons for i in p.loop_indices])
kblo_me = build_mesh('kb~lo', [(kblo_verts, kblo_faces, kblo_uv, 0)], [canon[MAT_KB]])

# ------------------------------------------------------------------ 4. mouse: supplied shell + lightweight detail
mo0 = srcmesh['mouse']
MV = [tuple(v.co) for v in mo0.vertices]
MF = [tuple(p.vertices) for p in mo0.polygons]
MUV = copy_uv(mo0, [i for p in mo0.polygons for i in p.loop_indices])
bvh = BVHTree.FromPolygons([Vector(v) for v in MV], MF)


def top(x, y):
    loc, nor, idx, dist = bvh.ray_cast(Vector((x, y, 0.08)), Vector((0, 0, -1)))
    assert loc is not None, ('no mouse surface at', x, y)
    return Vector(loc), Vector(nor).normalized()


m_whl = new_material(MAT_WHEEL, (0.095, 0.107, 0.116), 0.52, 0.0)       # mid-grey rubber wheel (sRGB ~#575c60)
m_seam = new_material(MAT_SEAM, (0.455, 0.480, 0.495), 0.50, 0.0)       # light grey parting lines
parts = [(MV, MF, MUV, 0)]

# 4a. scroll wheel recess: a dark oval plate lying on the front slope, covering the painted wheel strip of mouse.jpg
S0, N0 = top(-0.0355, 0.0)
T0 = Vector((1.0, 0.0, 0.0)); T0 = (T0 - N0 * T0.dot(N0)).normalized()   # tangent along the slope
B0 = N0.cross(T0).normalized()
if B0.y < 0: B0 = -B0
A_, B_ = 0.0090, 0.0031
outline = []
for i in range(16):
    a = 2 * math.pi * i / 16
    q = S0 + T0 * (A_ * math.cos(a)) + B0 * (B_ * math.sin(a)) + N0 * 0.02
    loc, nor, idx, dist = bvh.ray_cast(q, -N0)
    assert loc is not None
    outline.append(tuple(Vector(loc) + Vector(nor).normalized() * 0.00045))
c0 = S0 + N0 * 0.00045
pv = [tuple(c0)] + outline
pf = [orient(pv, (0, 1 + i, 1 + (i + 1) % 16), N0) for i in range(16)]
parts.append((pv, pf, [(0.5, 0.5)] * (len(pf) * 3), 1))

# 4b. scroll wheel: 16-sided rubber tyre along Y, 4.0 mm wide, 4.4 mm radius, 2.6 mm proud of the shell, with three
#     ribs across the width (ridges at y -1.4, 0, +1.4 mm, grooves at -0.7 and +0.7 mm) and rounded shoulders
R, HW, PROUD, NS = 0.0044, 0.0020, 0.0026, 16
C = S0 - N0 * (R - PROUD)
WHEEL = [(-HW, R - 0.00040), (-0.0014, R), (-0.0007, R - 0.00030), (0.0, R), (0.0007, R - 0.00030), (0.0014, R), (HW, R - 0.00040)]
wv, wf = [], []
for yk, rk in WHEEL:
    for i in range(NS):
        a = 2 * math.pi * i / NS
        wv.append((C.x + rk * math.cos(a), yk, C.z + rk * math.sin(a)))
for ring in range(len(WHEEL) - 1):
    a = ring * NS
    for i in range(NS):
        k = (i + 1) % NS
        q = (a + i, a + k, a + NS + k, a + NS + i)
        want = Vector((math.cos(2 * math.pi * (i + .5) / NS), 0, math.sin(2 * math.pi * (i + .5) / NS)))
        wf.append(orient(wv, q, want))
wf.append(orient(wv, tuple(range(0, NS)), (0, -1, 0)))
wf.append(orient(wv, tuple(range((len(WHEEL) - 1) * NS, len(WHEEL) * NS)), (0, 1, 0)))
parts.append((wv, wf, [(0.5, 0.5)] * sum(len(q) for q in wf), 2))

# 4c. subtle left / right button seam along the centre line, from the nose to the transverse button line in mouse.jpg
bpts = []
NSEG = 14
for i in range(NSEG + 1):
    x = -0.0522 + (0.0310) * i / NSEG
    loc, nor = top(x, 0.0)
    bpts.append(loc + nor * 0.00018)
SW = 0.00028
bv, bf = [], []
for p in bpts:
    bv.append((p.x, -SW, p.z)); bv.append((p.x, SW, p.z))
for i in range(NSEG):
    q = (2 * i + 1, 2 * i, 2 * i + 2, 2 * i + 3)
    bf.append(orient(bv, q, (0, 0, 1)))
parts.append((bv, bf, [(0.5, 0.5)] * (len(bf) * 4), 3))

# 4d. lower housing seam: a thin parting line around the shell near the top of the straight base band (rings 2..3)
def shell_ring(rx, ry, dy, z, steps=24):
    out = []
    for i in range(steps):
        t = 2 * math.pi * i / steps; sn, cs = math.sin(t), math.cos(t)
        out.append(Vector((-(ry * sn + dy) * .001, rx * cs * (1 + .18 * sn * sn) * .001, (z - ry * sn * .085 if z > 7 else z) * .001)))
    return out
r2 = shell_ring(29, 56, 0, 8); r3 = shell_ring(29, 56, 0, 11)
sv, sf = [], []
for s, off in ((0.80, 0.00018), (0.95, 0.00018)):
    for a, b in zip(r2, r3):
        p = a.lerp(b, s); rad = Vector((p.x, p.y, 0.0)).normalized(); sv.append(tuple(p + rad * off))
n = len(r2)
for i in range(n):
    k = (i + 1) % n
    q = (i, k, n + k, n + i)
    rad = Vector((sv[i][0] + sv[k][0], sv[i][1] + sv[k][1], 0.0))
    sf.append(orient(sv, q, rad))
parts.append((sv, sf, [(0.5, 0.5)] * (len(sf) * 4), 3))

mouse = build_mesh('mouse', parts, [canon[MAT_MOUSE], canon[MAT_BLACK], m_whl, m_seam])

# ------------------------------------------------------------------ 5. mouse~lo: the supplied low-poly mouse, untouched
molo = srcmesh['mouse~lo']
mlv = [tuple(v.co) for v in molo.vertices]
mlf = [tuple(p.vertices) for p in molo.polygons]
mlu = copy_uv(molo, [i for p in molo.polygons for i in p.loop_indices])
molo_me = build_mesh('mouse~lo', [(mlv, mlf, mlu, 0)], [canon[MAT_MOUSE]])

# ------------------------------------------------------------------ checks and save
after = snapshot()
for k, v in keep.items():
    assert after.get(k) == v, ('an existing mesh changed', k, v, after.get(k))
assert not [o for o in bpy.data.objects], 'lib.blend must stay a mesh library with no objects'
assert not [i for i in bpy.data.images], 'lib.blend must not carry images'
assert 'gloss' in bpy.data.materials and 'imacglass' in bpy.data.materials, 'gloss must stay in the library next to imacglass'
assert [m.name for m in bpy.data.meshes['imac'].materials] == ['imacalu', 'imacglass', 'img:imac:0.95:0', 'black'], 'imac glass must use imacglass'
bpy.context.preferences.filepaths.save_version = 0     # no lib.blend1 backup next to the library
bpy.ops.wm.save_as_mainfile(filepath=LIB, compress=True)
for n in NAMES:
    m = bpy.data.meshes[n]
    xs = [v.co.x for v in m.vertices]; ys = [v.co.y for v in m.vertices]; zs = [v.co.z for v in m.vertices]
    print(f'import_peripherals: {n:8s} verts {len(m.vertices):4d} polys {len(m.polygons):4d} tris {sum(len(p.vertices)-2 for p in m.polygons):4d} '
          f'mats {[x.name for x in m.materials]} bbox x[{min(xs):+.4f},{max(xs):+.4f}] y[{min(ys):+.4f},{max(ys):+.4f}] z[{min(zs):.4f},{max(zs):.4f}]')
print('import_peripherals: saved', LIB, 'meshes', len(bpy.data.meshes), 'materials', len(bpy.data.materials))
