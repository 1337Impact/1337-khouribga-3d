# The ways of the pigeons. Run: v/bin/python -I birds_way.py [--traj=FILE]   after pack2.sh built the model
# Reads the model with all its furniture (out/full.glb + out/full.json), builds a 4 cm occupancy grid of every solid
# obstacle on the courtyard gravel (static meshes + placed templates: terrace tables, chairs, sunshade bases, trees and
# their branches, the root sculpture, walls, kerbs ...; the 7 decorative static pigeon meshes are not obstacles) and
# checks every frame of the pigeon trajectories produced by birds_traj.mjs (60 fps 300 s, 30 fps, 120 fps, long frames):
# a bird (vertical capsule: radius 0.12 m, height 0.20 m from its feet) must never touch solid geometry. Also checks
# that the flock stays inside the gravel strip, that birds on the ground have altitude 0 and that every HOME spot is free.
# Every line must say ok before you merge. Writes a plan picture to out/birds/way.png.
import sys, os, json, struct, math, subprocess, shutil
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
CELL = 0.04; X0, X1, Y0, Y1 = 1.0, 44.0, -14.0, -4.0; Z0 = 0.0; NZ = 64
NX = int(round((X1 - X0) / CELL)); NY = int(round((Y1 - Y0) / CELL))
BIRD_R = 0.12; BIRD_H = 0.20            # pigeon: tail to beak 0.12 m, feet to top of head 0.20 m
BOUNDS = (2.8, -12.2, 41.6, -5.0)
EXCLUDE_INST = {'pigeon'}               # the static decorative pigeons are not solid obstacles

def acc(J, B, i):
    a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]
    t = {5126: '<f4', 5123: '<u2', 5125: '<u4', 5121: 'u1'}[a['componentType']]
    w = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    return np.frombuffer(B, t, a['count'] * w, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, w)

def load_scene():
    b = open(os.path.join(HERE, 'out', 'full.glb'), 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]
    def tris(x):
        o = []
        for p in J['meshes'][x['mesh']]['primitives']:
            P = acc(J, B, p['attributes']['POSITION']).astype('f8')
            o.append(np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1)[acc(J, B, p['indices'])[:, 0].reshape(-1, 3)])
        return np.concatenate(o)
    tpl = {}; static = []
    for x in J['nodes']:
        if 'mesh' not in x: continue
        nm = x.get('name', '')
        if nm.startswith('T|'): tpl[nm[2:]] = tris(x)
        elif nm == 'COLLIDER' or (nm[:1] == 'D' and nm[1:].isdigit()): continue
        else: static.append((nm, tris(x)))
    D = json.load(open(os.path.join(HERE, 'out', 'full.json')))
    return tpl, static, D['inst']

def place(T, a):
    th = math.radians(a[5] if len(a) > 5 else 0); c, s = math.cos(th), math.sin(th); sc = a[6] if len(a) > 6 else 1.0
    X = T[:, :, 0] * sc; Y = T[:, :, 1] * sc; Z = T[:, :, 2] * sc
    return np.stack([X * c - Y * s + a[2], X * s + Y * c + a[3], Z + a[4]], 2)

def clip_region(T, zmax=Z0 + NZ * CELL):
    lo = T.min(1); hi = T.max(1)
    return T[(hi[:, 0] > X0) & (lo[:, 0] < X1) & (hi[:, 1] > Y0) & (lo[:, 1] < Y1) & (hi[:, 2] > 0.005) & (lo[:, 2] < zmax)]

def sample_tris(T, spacing=0.022):
    e1 = T[:, 1] - T[:, 0]; e2 = T[:, 2] - T[:, 0]
    area = 0.5 * np.linalg.norm(np.cross(e1, e2), axis=1)
    n = np.maximum(1, np.ceil(area / (spacing * spacing)).astype(int))
    out = [T.reshape(-1, 3), 0.5 * (T[:, 0] + T[:, 1]), 0.5 * (T[:, 1] + T[:, 2]), 0.5 * (T[:, 2] + T[:, 0])]
    m = np.ceil(np.sqrt(2.0 * n)).astype(int)
    for k in np.unique(m):
        idx = np.nonzero(m == k)[0]
        w = np.array([(i / k, j / k, (k - i - j) / k) for i in range(k + 1) for j in range(k + 1 - i)])
        out.append(np.einsum('pv,tvd->tpd', w, T[idx]).reshape(-1, 3))
    return np.concatenate(out)

def build_grid(tpl, static, inst):
    grid = np.zeros((NY, NX), dtype=np.uint64)
    def mark(P):
        P = P[(P[:, 2] > 0.005) & (P[:, 2] < Z0 + NZ * CELL)]
        P = P[(P[:, 0] >= X0) & (P[:, 0] < X1) & (P[:, 1] >= Y0) & (P[:, 1] < Y1)]
        if not len(P): return
        ix = ((P[:, 0] - X0) / CELL).astype(int); iy = ((P[:, 1] - Y0) / CELL).astype(int); iz = np.clip(((P[:, 2] - Z0) / CELL).astype(int), 0, NZ - 1)
        np.bitwise_or.at(grid, (iy, ix), (np.uint64(1) << iz.astype(np.uint64)))
    for nm, T in static:
        T2 = clip_region(T)
        if len(T2): mark(sample_tris(T2))
    for a in inst:
        nm = a[0]
        if nm in EXCLUDE_INST or nm not in tpl: continue
        if a[2] < X0 - 3 or a[2] > X1 + 3 or a[3] < Y0 - 3 or a[3] > Y1 + 3: continue
        T2 = clip_region(place(tpl[nm], a))
        if len(T2): mark(sample_tris(T2))
    return grid

_OFF = None
def offsets(max_r):
    global _OFF
    if _OFF is None:
        r = int(math.ceil(1.2 / CELL)); _OFF = []
        for dy in range(-r, r + 1):
            for dx in range(-r, r + 1):
                d = math.hypot(dx, dy) * CELL
                if d <= 1.2 + 1e-9: _OFF.append((d, dy, dx))
        _OFF.sort()
    return [o for o in _OFF if o[0] <= max_r + 1e-9]

def clearance(grid, xs, ys, alts, max_r=0.30, band=(-0.02, BIRD_H + 0.02)):
    # horizontal distance from each point to the nearest occupied voxel whose z bits intersect [alt+band0, alt+band1]
    xs = np.asarray(xs, float); ys = np.asarray(ys, float); alts = np.asarray(alts, float)
    ix = np.floor((xs - X0) / CELL).astype(int); iy = np.floor((ys - Y0) / CELL).astype(int)
    fx = (xs - X0) / CELL - ix - 0.5; fy = (ys - Y0) / CELL - iy - 0.5
    lo = np.clip(np.floor((alts + band[0] - Z0) / CELL).astype(int), 0, NZ - 1)
    hi = np.clip(np.floor((alts + band[1] - Z0) / CELL).astype(int), 0, NZ - 1)
    mask = ((np.uint64(1) << (hi + 1).astype(np.uint64)) - np.uint64(1)) ^ ((np.uint64(1) << lo.astype(np.uint64)) - np.uint64(1))
    best = np.full(len(xs), max_r, dtype=float); found = np.zeros(len(xs), bool)
    for d, dy, dx in offsets(max_r):
        if found.all(): break
        jx = ix + dx; jy = iy + dy
        ok = (jx >= 0) & (jx < NX) & (jy >= 0) & (jy < NY) & (~found)
        if not ok.any(): continue
        hit = (grid[jy[ok], jx[ok]] & mask[ok]) != 0
        if hit.any():
            idx = np.nonzero(ok)[0][hit]
            best[idx] = np.hypot(dx - fx[idx], dy - fy[idx]) * CELL; found[idx] = True
    return best, found

def main():
    args = sys.argv[1:]
    traj = next((a.split('=', 1)[1] for a in args if a.startswith('--traj=')), None)
    bad = 0
    def say(ok, what, more=''):
        nonlocal bad
        if not ok: bad += 1
        print(('ok   ' if ok else 'FAIL ') + what + ((' ' + more) if more else ''))
    if traj is None:
        traj = os.path.join(HERE, 'out', 'birds_traj.json')
        node = shutil.which('node') or 'node'
        r = subprocess.run([node, 'birds_traj.mjs', traj], cwd=HERE, capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stdout); print(r.stderr); print('FAIL birds_traj.mjs exited ' + str(r.returncode)); sys.exit(1)
    data = json.load(open(traj))
    tpl, static, inst = load_scene()
    grid = build_grid(tpl, static, inst)
    occ_ground = (grid & np.uint64((1 << 8) - 1)) != 0        # z 0..0.32 m, for the picture
    # HOME spots of the current birds.js
    home = [[6.4, -7.6], [7.0, -8.28], [15.74, -8.24], [16.5, -7.7], [26.52, -7.34], [28.26, -7.46], [36.62, -8.36], [38.42, -7.16], [37.06, -9.64], [15.04, -8.76]]
    try:
        sys.path.insert(0, HERE)
        hb = subprocess.run([shutil.which('node') or 'node', '-e', "import('./birds.js').then(m=>console.log(JSON.stringify(m.debug.home)))"], cwd=HERE, capture_output=True, text=True)
        if hb.returncode == 0: home = json.loads(hb.stdout.strip().splitlines()[-1])
    except Exception: pass
    hd, _ = clearance(grid, [h[0] for h in home], [h[1] for h in home], [0.0] * len(home), max_r=1.2)
    say(bool((hd >= BIRD_R + 0.25).all()), 'HOME spots on free gravel', f'min distance to geometry {hd.min():.2f} m (bird radius {BIRD_R})')
    lines = []
    for run in data['runs']:
        nb = run['birds']; F = np.array(run['frames'], float).reshape(len(run['frames']), nb, 4)   # frames x birds x 4
        nf = F.shape[0]
        x = F[:, :, 0].ravel(); y = F[:, :, 1].ravel(); alt = F[:, :, 2].ravel(); mode = F[:, :, 3].astype(int).ravel()
        d, _ = clearance(grid, x, y, alt, max_r=0.30)
        hit = d < BIRD_R - 1e-9
        outb = (x < BOUNDS[0]) | (x > BOUNDS[2]) | (y < BOUNDS[1]) | (y > BOUNDS[3])
        badalt = ((mode != 3) & (alt > 1e-9)) | (alt < -1e-9)
        say(int(hit.sum()) == 0, f"{run['name']}: no bird touches any obstacle", f"({int(hit.sum())} collision samples; {int((mode == 3).sum())} flight, {int((mode == 2).sum())} walk samples; min distance to geometry {d.min():.3f} m = clearance {d.min() - BIRD_R:+.3f} m)")
        say(int(outb.sum()) == 0, f"{run['name']}: stays inside the gravel strip", f"({int(outb.sum())} outside)")
        say(int(badalt.sum()) == 0, f"{run['name']}: grounded birds at altitude 0", f"({int(badalt.sum())} wrong)")
        for k in np.nonzero(hit)[0][:8]:
            f = k // nb; b = k % nb
            print(f"     collision: frame {f} bird {b} at ({x[k]:.2f}, {y[k]:.2f}, alt {alt[k]:.2f}) mode {mode[k]} distance {d[k]:.3f} m")
        if run['fps'] == 60 and not run.get('long'):
            for b in range(nb):
                xs = F[:, b, 0]; ys = F[:, b, 1]
                lines.append((b, xs, ys))
    # plan picture: obstacles (ground band), trajectories, HOME
    try:
        from PIL import Image, ImageDraw
        S = 5; W = int((X1 - X0) * S); H = int((Y1 - Y0) * S)
        img = Image.new('RGB', (W, H), (255, 255, 255)); px = img.load()
        oy, ox = np.nonzero(occ_ground)
        for j, i in zip(oy, ox): px[int(i * CELL * S), int(j * CELL * S)] = (40, 40, 40)
        dr = ImageDraw.Draw(img); cols = [(220, 30, 30), (30, 140, 220), (20, 150, 60), (200, 120, 20), (150, 40, 200), (0, 150, 150), (200, 40, 140), (90, 90, 20), (20, 60, 160), (120, 70, 30)]
        for b, xs, ys in lines:
            pts = [((vx - X0) * S, (vy - Y0) * S) for vx, vy in zip(xs[::3], ys[::3])]
            dr.line(pts, fill=cols[b % len(cols)], width=1)
        for h in home:
            cx, cy = (h[0] - X0) * S, (h[1] - Y0) * S; dr.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=(0, 180, 0))
        os.makedirs(os.path.join(HERE, 'out', 'birds'), exist_ok=True)
        img.save(os.path.join(HERE, 'out', 'birds', 'way.png'))
    except Exception as e:
        print('     (no picture: ' + str(e) + ')')
    print('birds: all fine' if bad == 0 else f'birds: {bad} problem(s)')
    sys.exit(0 if bad == 0 else 1)

if __name__ == '__main__':
    main()
