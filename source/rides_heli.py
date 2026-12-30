"""Kestrel K2 (#103) -> web vehicle meshes in the exact format of source/rides.py (OUT entries + raw blob).

Reads model/Kestrel.glb (the ORIGINAL PR #103 model, 16,288 tris) with Blender, applies the same corner-colour
scheme as rides.py (linear colour, roughness, metalness; kind: 0 plain, 1 paint, 4 cloth), drops the interior
clutter the page never shows (telemetry strips, buckles, harnesses, triggers, head restraints), merges and
decimates per part, and writes out/rides/heli.json + out/rides/heli.raw + out/rides/heli_pivots.json for rides.mjs.

Vehicle axes (rides.py 'to three.js'): x right, y up, z back.  In Blender the source has +Z forward (three +Z
forward), so the root is rotated 180 degrees around the vertical axis first; then the nose is Blender +y, which
becomes three -z, the forward direction of every vehicle of the game.
Run:  v/bin/python rides_heli.py [path to Kestrel.glb]
"""
import bpy, bmesh, sys, os, json, math, re
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
glb = None
for a in sys.argv[1:]:
    if a.lower().endswith('.glb') and os.path.exists(a): glb = a
if glb is None:
    for c in ['../model/Kestrel.glb', 'model/Kestrel.glb', '../kestrel/Kestrel.glb', 'Kestrel.glb']:
        p = os.path.normpath(os.path.join(HERE, c))
        if os.path.exists(p): glb = p; break
assert glb, 'Kestrel.glb not found (pass its path as an argument)'
print('reading', glb)

def lin(c): return tuple((v / 12.92) if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c)
def M(c, rough, metal, kind=0): return (lin(c), rough, metal, kind)
# material table: name -> (linear colour, roughness, metalness, kind)
MAT = {
    'Porcelain':        M((.87, .90, .88), .33, .21),
    'Vermilion':        M((.97, .06, .01), .30, .22),
    'Midnight':         M((.02, .03, .05), .33, .32),
    'Titanium':         M((.32, .37, .41), .33, .85),
    'Rubber':           M((.01, .01, .02), .85, 0),
    'Graphite textile': M((.06, .08, .10), .72, 0),
    'Smoked sky':       M((.04, .16, .22), .13, .32),          # glass: written to heli:glass
    'LCD':              M((.02, .65, .95), .33, 0),
    'Amber':            M((.99, .46, .02), .33, 0),
    'Port':             M((1, .03, .01), .33, 0),
    'Starboard':        M((.02, .9, .35), .33, 0),
}
PAINT_MATS = {'Porcelain', 'Vermilion'}   # the livery: takes the paint colour of the vehicle, as the cars' paint does
BODYKIND = 5   # kind 5 in rides.js: the corner colour as it is, no glow (the Kestrel carries its own livery colours: Porcelain and Vermilion)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
sc = bpy.context.scene
ROOT = bpy.data.objects.get('K2 | KESTREL')
assert ROOT is not None, 'K2 | KESTREL not found'
ROOT.rotation_mode = 'XYZ'
ROOT.rotation_euler = (ROOT.rotation_euler.x, ROOT.rotation_euler.y, ROOT.rotation_euler.z + math.pi)
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get(); dg.update()

ROT_MAIN = 'Rotor_Main_Z'; ROT_TAIL = 'Rotor_Tail_X'
PM = bpy.data.objects[ROT_MAIN].matrix_world.translation.copy()
PT = bpy.data.objects[ROT_TAIL].matrix_world.translation.copy()
# pivots in three coordinates (x, y=z_blender, z=-y_blender)
PIV = {'main': [round(PM.x, 4), round(PM.z, 4), round(-PM.y, 4)], 'tail': [round(PT.x, 4), round(PT.z, 4), round(-PT.y, 4)]}
print('pivots', PIV)

def part_of(o):
    n = o.name
    if re.match(r'^(Buckle|Head restraint)', n): return None
    p = o
    while p is not None:
        if p.name == ROT_MAIN: return 'rotor'
        if p.name == ROT_TAIL: return 'tail'
        p = p.parent
    return 'body'

# gather: part -> material name -> (list of vertex arrays, list of face arrays, list of corner-normal arrays)
from collections import defaultdict
G = defaultdict(lambda: defaultdict(list))
for o in list(sc.objects):
    if o.type not in ('MESH', 'CURVE', 'SURFACE'): continue
    part = part_of(o)
    if part is None: continue
    e = o.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(e, preserve_all_data_layers=False, depsgraph=dg)
    if not me or not me.polygons: continue
    me.transform(o.matrix_world)
    if o.matrix_world.determinant() < 0: me.flip_normals()
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    off = PM if part == 'rotor' else PT if part == 'tail' else Vector((0, 0, 0))
    mats = [(m.name if m else '') for m in me.materials]
    V = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3) - np.array([off.x, off.y, off.z], np.float32)
    lo = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lo); F = lo.reshape(-1, 3)
    N = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get('vector', N) if hasattr(me.corner_normals[0], 'vector') else None
    N = N.reshape(-1, 3)
    mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('material_index', mi)
    for m_i, mn in enumerate(mats):
        if mn == '': continue
        sel = np.nonzero(mi == m_i)[0]
        if not len(sel): continue
        fs = F[sel].reshape(-1)
        # reindex vertices used by this material
        used, inv = np.unique(fs, return_inverse=True)
        G[part][mn].append((V[used].copy(), inv.reshape(-1, 3).astype(np.int32), N[fs.reshape(-1, 3)].copy()))
    bpy.data.meshes.remove(me)

for part in G:
    print(part, {k: sum(len(f) for _, f, _ in v) for k, v in G[part].items()})

def merge(lst):
    Vs = []; Fs = []; Ns = []; off = 0
    for V, F, N in lst:
        Vs.append(V); Fs.append(F + off); Ns.append(N); off += len(V)
    return np.concatenate(Vs), np.concatenate(Fs), np.concatenate(Ns)

def decimate(V, F, target):
    """Decimate a merged (V,F) mesh to target triangles; returns V, F, corner normals of the simplified mesh."""
    if len(F) <= target: return V, F, None
    me = bpy.data.meshes.new('g'); me.from_pydata(V.tolist(), [], F.tolist()); me.update()
    o = bpy.data.objects.new('g', me); sc.collection.objects.link(o)
    md = o.modifiers.new('d', 'DECIMATE'); md.ratio = target / len(F)
    dl = bpy.context.evaluated_depsgraph_get(); dl.update()
    me2 = bpy.data.meshes.new_from_object(o.evaluated_get(dl), preserve_all_data_layers=False, depsgraph=dl)
    bpy.data.objects.remove(o)
    V2 = np.empty(len(me2.vertices) * 3, np.float32); me2.vertices.foreach_get('co', V2); V2 = V2.reshape(-1, 3)
    F2 = np.empty(len(me2.loops), np.int32); me2.loops.foreach_get('vertex_index', F2); F2 = F2.reshape(-1, 3)
    # smooth normals of the triangles: vertex normal = area weighted face normal
    tri = V2[F2]; fn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
    vn = np.zeros_like(V2)
    for k in range(3): np.add.at(vn, F2[:, k], fn)
    vn /= np.maximum(1e-9, np.linalg.norm(vn, axis=1))[:, None]
    N2 = vn[F2]                                   # (m, 3 corners, 3 components)
    bpy.data.meshes.remove(me2); bpy.data.meshes.remove(me)
    return V2, F2, N2

def flat_normals(V, F):
    tri = V[F]; fn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); fn /= np.maximum(1e-9, np.linalg.norm(fn, axis=1))[:, None]
    return np.repeat(fn[:, None, :], 3, axis=1)   # (m, 3, 3)

def full_bvh(lst):
    V, F, _ = merge(lst)
    return BVHTree.FromPolygons([tuple(map(float, x)) for x in V], F.tolist())

# output share per part (triangles, web budget: about 14k of the 16.3k source triangles, like the cars ~29k)
SHARE = {'body': 8800, 'rotor': 1300, 'tail': 700}
GLASS_SHARE = 1500

BLOB = []; at = 0
def keep(a):
    global at
    b = a.tobytes(); BLOB.append(b); at += len(b); return at - len(b)
OUT = {}

def emit(name, P, N, C, S, ao=None):
    P = P.astype(np.float64); N = N.astype(np.float64); C = C.astype(np.float64); S = S.astype(np.float64)
    area = np.linalg.norm(np.cross(P[1::3] - P[::3], P[2::3] - P[::3]), axis=1) > 1e-10; f = np.repeat(area, 3)
    P, N, C, S = P[f], N[f], C[f], S[f]
    N = N / np.maximum(1e-9, np.linalg.norm(N, axis=1))[:, None]
    key = np.concatenate([np.round(P * 4000), np.round(N * 24), np.round(C * 250), np.round(S * 100)], 1).astype(np.int32)
    _, i, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel()
    P, N, C, S = P[i], N[i], C[i], S[i]
    if ao is not None:
        rng = np.random.default_rng(7); U = rng.normal(size=(26, 3)); U /= np.linalg.norm(U, axis=1)[:, None]; A = np.ones(len(P))
        for j in range(len(P)):
            n = N[j]; q = Vector(P[j] + n * .006); D = U + n * 1.05; D /= np.linalg.norm(D, axis=1)[:, None]; s = 0
            for d in D:
                h = ao.ray_cast(q, Vector(d), .7); s += 1 if h[0] is None else min(1, h[3] / .7) ** .8 * .75
            A[j] = .12 + .88 * s / len(D)
        C[:, :3] *= A[:, None]
    col = np.concatenate([np.round(np.sqrt(np.clip(C[:, :3], 0, 1)) * 255), C[:, 3:4] * 50], 1).astype(np.uint8)
    s8 = np.round(np.clip(S, 0, 1) * 255).astype(np.uint8)
    if name in OUT:   # append to the existing entry
        o = OUT[name]
        base = o['n']; b0 = o['t'] * 3
        # rebuild by relocating old buffers from BLOB
        def rd(idx, dt, cnt):
            off, ln = o[idx]; return np.frombuffer(BLOB[off], dtype=dt, count=cnt).copy() if False else None
        raise RuntimeError('second emit to ' + name + ' not supported (use unique names)')
    OUT[name] = dict(n=len(P), t=len(inv) // 3, pos=keep(P.astype(np.float32)), nor=keep(N.astype(np.float32)), col=keep(col),
                     mat=keep(np.concatenate([s8, s8 * 0], 1)), idx=keep(inv.astype(np.uint32)),
                     box=[P.min(0).round(4).tolist(), P.max(0).round(4).tolist()])
    print(f'{name:18s} {len(inv)//3:6d} triangles {len(P):6d} corners  min {np.round(P.min(0),2)} max {np.round(P.max(0),2)}')

def to_three_pack(Vb, Fb, Nb):
    """Blender (x, y, z_up) -> three (x, z, -y) for positions and normals."""
    V3 = np.stack([Vb[:, 0], Vb[:, 2], -Vb[:, 1]], 1)
    N3 = np.stack([Nb[:, :, 0], Nb[:, :, 2], -Nb[:, :, 1]], 2)   # (m, 3, 3) corner normals: corner k of tri -> components
    P = V3[Fb].reshape(-1, 3); N = N3.reshape(-1, 3)
    return P, N

def emit_mat(out_name, V, F, N, mn, ao=None):
    if mn == 'Smoked sky':
        c, rough, metal, kind = MAT[mn]
    else:
        c, rough, metal, kind = MAT.get(mn, M((.5, .5, .5), .5, 0))
    P, Nn = to_three_pack(V, F, N)
    C = np.zeros((len(P), 4)); C[:, :3] = c; C[:, 3] = kind
    S = np.zeros((len(P), 2)); S[:, 0] = rough; S[:, 1] = metal
    emit(out_name, P, Nn, C, S, ao=ao)

# ---- body: merge all non-glass parts; glass goes to heli:glass
for part in ('body', 'rotor', 'tail'):
    if part not in G: continue
    ao = full_bvh([x for lst in G[part].values() for x in lst])
    # glass from the body
    if part == 'body' and 'Smoked sky' in G[part]:
        V, F, N = merge(G[part]['Smoked sky'])
        Vd, Fd, Nd = decimate(V, F, GLASS_SHARE)
        if Nd is None: Nd = flat_normals(Vd, Fd)
        emit_mat('heli:glass', Vd, Fd, Nd, 'Smoked sky')
    names = [k for k in G[part] if k != 'Smoked sky']
    tot = sum(len(F) for k in names for _, F, _ in G[part][k])
    for mn in names:
        lst = G[part][mn]
        V, F, _ = merge(lst)
        want = max(24, int(SHARE[part] * len(F) / max(1, tot)))
        Vd, Fd, Nd = decimate(V, F, want)
        if Nd is None: Nd = flat_normals(Vd, Fd)
        nm = 'heli:' + part
        # emit needs one entry per mesh name: accumulate arrays and call emit once per name below
        G[part][mn] = (Vd, Fd, Nd)
    # combine all materials of the part into one array set and one emit call
    Ps, Ns, Cs, Ss = [], [], [], []
    for mn in names:
        Vd, Fd, Nd = G[part][mn]
        if mn in PAINT_MATS: c, rough, metal, kind = MAT[mn]; kind = BODYKIND
        else: c, rough, metal, kind = MAT.get(mn, M((.5, .5, .5), .5, 0))
        P, Nn = to_three_pack(Vd, Fd, Nd)
        C = np.zeros((len(P), 4)); C[:, :3] = c; C[:, 3] = kind
        S = np.zeros((len(P), 2)); S[:, 0] = rough; S[:, 1] = metal
        Ps.append(P); Ns.append(Nn); Cs.append(C); Ss.append(S)
    emit('heli:' + part, np.concatenate(Ps), np.concatenate(Ns), np.concatenate(Cs), np.concatenate(Ss), ao=ao if part == 'body' else None)

# the shape entry of the vehicle (rides.mjs stores entries without a mesh box as they are): G.heli in drive.js / rides.js
OUT['heli']=dict(half=[1.05,2.45], w=.22, r=.30, front=1.2, rear=-1.2, track=.5)
os.makedirs(os.path.join(HERE, 'out', 'rides'), exist_ok=True)
json.dump(OUT, open(os.path.join(HERE, 'out', 'rides', 'heli.json'), 'w'))
open(os.path.join(HERE, 'out', 'rides', 'heli.raw'), 'wb').write(b''.join(BLOB))
json.dump(PIV, open(os.path.join(HERE, 'out', 'rides', 'heli_pivots.json'), 'w'))
print('wrote out/rides/heli.json/.raw, pivots', PIV, 'entries', list(OUT))
