# The face of Bocal staff, grown out of character 4 so the rest of the cast stays untouched.
# Body 21 is the NPC's own skin: a slimmer jaw, stronger chin and cheekbones, a fuller mouth,
# a longer nose, slightly more open ears, and lighter moustache-and-goatee stubble instead of
# the character's old full beard.  It reads body_4 and writes people/body_21.{bin,avif}.
# Run with:  v/bin/python npc.py   (from this folder; no photographs or model downloads needed)
import gzip
import json
import struct
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
PEOPLE = HERE / 'people'
STEP = 6e-5
TY = {'u1': 'u1', 'i1': 'i1', 'u2': '<u2', 'i2': '<i2'}


def read_bin(name):
    raw = gzip.decompress((PEOPLE / name).read_bytes())
    n = struct.unpack('<I', raw[:4])[0]
    head = json.loads(raw[4:4 + n])
    at = 4 + n
    arrays = {}
    for key, typ, width, count in head['arrays']:
        dt = np.dtype(TY[typ])
        q = width * dt.itemsize
        packed = np.frombuffer(raw, 'u1', count=count * q, offset=at)
        at += count * q
        plain = np.frombuffer(packed.tobytes(), 'u1').reshape(q, count).T.copy()
        arrays[key] = plain.reshape(-1).view(dt).reshape(count, width).squeeze(1) if width == 1 else plain.reshape(-1).view(dt).reshape(count, width)
    return head, arrays


def write_bin(name, head, arrays):
    data, meta = [], []
    for key, a in arrays:
        a = np.ascontiguousarray(a)
        dt = a.dtype.newbyteorder('<')
        count = a.shape[0]
        width = a.size // count
        typ = {'u': 'u1', 'i': 'i1'}.get(dt.kind)
        if dt.itemsize == 2:
            typ = 'u2' if dt.kind == 'u' else 'i2'
        plain = np.frombuffer(a.tobytes(), 'u1').reshape(count, width * dt.itemsize)
        data.append(plain.T.reshape(-1).tobytes())
        meta.append([key, typ, width, count])
    h = dict(head, arrays=meta)
    hb = json.dumps(h, separators=(',', ':')).encode()
    body = struct.pack('<I', len(hb)) + hb + b''.join(data)
    (PEOPLE / name).write_bytes(gzip.compress(body, 9, mtime=0))


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def face_shape(p):
    """Make the 40-something-looking oval face read more like the reference: slim, angular, warm."""
    q = p.copy()
    x, y, z = p[:, 0], p[:, 1], p[:, 2]
    ax, sg = np.abs(x), np.sign(x)
    front = smooth(0.025, 0.07, z)

    # taper the lower face and jaw; leave the upper skull, neck and ears alone
    t = smooth(0.0, 1.0, np.clip((1.55 - y) / 0.11, 0, 1))
    t *= front * (y > 1.43) * (y < 1.56)
    q[:, 0] *= 1 - 0.15 * t
    q[:, 1] -= 0.004 * t                      # a slightly longer lower face

    # narrower temples; the reference has a rather slim, elongated head
    temple = np.exp(-((y - 1.625) / 0.035) ** 2) * front
    q[:, 0] *= 1 - 0.02 * temple

    # square-ish jaw corners just under the cheekbones; this keeps the slimmer face angular
    corner = np.exp(-((ax - 0.057) / 0.018) ** 2 - ((y - 1.487) / 0.018) ** 2) * smooth(0.025, 0.06, z)
    q[:, 0] += sg * 0.0038 * corner

    # stronger, more forward chin
    chin = (1 - smooth(1.455, 1.497, y)) * np.exp(-(x / 0.029) ** 2) * smooth(0.04, 0.085, z)
    q[:, 2] += 0.0075 * chin
    q[:, 1] -= 0.0032 * chin

    # a little cheekbone instead of a round cheek
    cheek = np.exp(-((ax - 0.06) / 0.022) ** 2 - ((y - 1.548) / 0.021) ** 2) * front
    q[:, 0] += sg * 0.0032 * cheek
    q[:, 2] += 0.0012 * cheek

    # longer, rounder nose tip and a stronger bridge
    tip = np.exp(-((x / 0.019) ** 2 + ((y - 1.552) / 0.018) ** 2 + ((z - 0.168) / 0.021) ** 2))
    q[:, 2] += 0.0080 * tip
    q[:, 0] *= 1 + 0.07 * tip
    q[:, 1] -= 0.0010 * tip
    bridge = np.exp(-((x / 0.012) ** 2 + ((y - 1.598) / 0.028) ** 2)) * smooth(0.12, 0.145, z)
    q[:, 2] += 0.0025 * bridge
    wing = np.exp(-(((ax - 0.013) / 0.006) ** 2 + ((y - 1.539) / 0.007) ** 2)) * smooth(0.125, 0.148, z)
    q[:, 0] += sg * 0.0018 * wing
    q[:, 2] += 0.0012 * wing

    # fuller lips, a little more forward
    lip = np.exp(-((x / 0.029) ** 2 + ((y - 1.48) / 0.0115) ** 2)) * smooth(0.10, 0.13, z)
    q[:, 2] += 0.0032 * lip
    q[:, 0] *= 1 + 0.09 * lip                  # a wider, easier smile

    # heavier brow ridge over the eyes
    brow = np.exp(-((ax - 0.031) / 0.024) ** 2 - ((y - 1.604) / 0.010) ** 2) * smooth(0.11, 0.13, z)
    q[:, 2] += 0.0028 * brow
    q[:, 1] -= 0.0008 * brow

    # ears that stick out a touch more, as in the photos
    ear = np.exp(-((y - 1.58) / 0.034) ** 2) * smooth(0.068, 0.082, ax) * smooth(0.0, 0.018, z) * (1 - smooth(0.07, 0.09, z))
    q[:, 0] += sg * 0.0045 * ear

    return q


def view_to_atlas(view):
    """Undo the two rotations that make the face texture upright."""
    return view.rotate(180).rotate(-90, expand=True)


def atlas_to_view(atlas):
    crop = atlas.crop((460, 90, 810, 650))
    return crop.rotate(90, expand=True).rotate(180, expand=True)


def face_texture(src):
    im = src.convert('RGBA')
    view = atlas_to_view(im).resize((1120, 700), Image.Resampling.LANCZOS)
    a = np.asarray(view).astype(np.float32)
    rgb = a[..., :3].copy()
    alpha = a[..., 3].copy()
    Y, X = np.mgrid[0:700, 0:1120].astype(np.float32)

    def ell(cx, cy, rx, ry, p=2.0, edge=0.25):
        q = (np.abs((X - cx) / rx) ** p + np.abs((Y - cy) / ry) ** p) ** (1 / p)
        return 1 - smooth(1 - edge, 1 + edge, q)

    # Keep the character's grown-beard region, but turn the dense full beard into a soft,
    # patchy shadow.  On top of it the moustache, soul patch and chin patch are denser.
    old = np.clip(1 - alpha / 255, 0, 1)
    base = old * 0.26
    moustache = ell(542, 453, 47, 10, p=2.6, edge=0.30)
    moustache = np.maximum(moustache, np.maximum(ell(491, 459, 12, 8), ell(593, 459, 12, 8)))
    chin = ell(542, 551, 42, 54, p=2.15, edge=0.25)
    soul = ell(542, 508, 8, 12, p=1.7, edge=0.40)
    cov = np.maximum.reduce([base * 0.9, moustache * 0.60, chin * 0.55, soul * 0.52])
    rng = np.random.default_rng(7)
    grain = rng.normal(0, 1, (700, 1120)).astype(np.float32)
    grain = np.asarray(Image.fromarray(np.uint8(np.clip(grain * 42 + 128, 0, 255))).filter(ImageFilter.GaussianBlur(0.55)), np.float32) / 255 - 0.5
    cov = np.clip(cov * (1 + grain * 0.55), 0, 1)
    mouth = ell(542, 478, 34, 12, p=1.8, edge=0.25)
    cov *= 1 - np.clip(mouth * 0.92, 0, 1)
    cov = np.asarray(Image.fromarray(np.uint8(np.clip(cov * 255, 0, 255))).filter(ImageFilter.GaussianBlur(0.9)), np.float32) / 255
    new_alpha = 255 * (1 - cov)

    # Bolder, darker eyebrows in the same warm brown as the hair.
    brows = np.maximum(ell(486, 344, 43, 14, p=2.1, edge=0.35), ell(593, 343, 43, 14, p=2.1, edge=0.35))
    brows = np.asarray(Image.fromarray(np.uint8(brows * 255)).filter(ImageFilter.GaussianBlur(2)), np.float32) / 255
    rgb = rgb * (1 - brows[..., None] * 0.36) + np.array([38, 26, 21], np.float32) * brows[..., None] * 0.36

    # A warmer, a little rosier lip colour.
    lip = ell(542, 478, 36, 15, p=2.0, edge=0.35)
    lip = np.asarray(Image.fromarray(np.uint8(lip * 255)).filter(ImageFilter.GaussianBlur(1.4)), np.float32) / 255
    lipmix = lip[..., None] * 0.48
    rgb = rgb * (1 - lipmix) + np.array([182, 96, 112], np.float32) * lipmix

    # The small mole above the bridge that is visible in several of the references.
    mole = ell(545, 321, 4.2, 5.2, p=2.0, edge=0.70)
    rgb = rgb * (1 - mole[..., None] * 0.70) + np.array([55, 34, 28], np.float32) * mole[..., None] * 0.70

    edited = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), new_alpha]).astype(np.uint8))
    view_small = edited.resize((560, 350), Image.Resampling.LANCZOS)
    back = view_to_atlas(view_small)
    out = im.copy()
    out.paste(back, (460, 90))
    return out


def noise3(p, cell, seed):
    """Smooth, repeatable value noise in three dimensions."""
    rng = np.random.default_rng(seed)
    lo = p.min(0) - cell * 2
    count = np.floor((p.max(0) - lo) / cell).astype(int) + 3
    grid = rng.normal(0, 1, tuple(count))
    q = (p - lo) / cell
    i = np.floor(q).astype(int)
    f = q - i
    u = f * f * (3 - 2 * f)
    out = np.zeros(len(p))
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (u[:, 0] if dx else 1 - u[:, 0]) * (u[:, 1] if dy else 1 - u[:, 1]) * (u[:, 2] if dz else 1 - u[:, 2])
                out += grid[i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz] * w
    return out


def curl_hair(p):
    """Take the stock tousled cap and give its top a wavier, tufted surface for the NPC."""
    head, h = read_bin('hair_tousled.bin')
    fit_scale = np.array([abs(p[q[0], k] - p[q[1], k]) / q[2] if q else 0.1 for k, q in enumerate(head['scale'])])
    W, O = h['w'].astype(np.float64) * head['wide'], h['off'].astype(np.float64) * head['off']
    X = np.empty((len(h['ref']), 3))
    for i in range(len(X)):
        a, b = W[i]
        c = 1 - a - b
        for k in range(3):
            X[i, k] = p[h['ref'][i, 0], k] * a + p[h['ref'][i, 1], k] * b + p[h['ref'][i, 2], k] * c + O[i, k] * fit_scale[k]
    top = smooth(1.61, 1.655, X[:, 1])
    dirs = X - np.array([0, 1.61, 0.045])
    dirs /= np.maximum(np.linalg.norm(dirs, axis=1, keepdims=True), 1e-6)
    # broad clumps plus finer curl, all pushed out from the crown and mostly on the top, leaving the short sides tidy
    sway = 0.5 * noise3(X, 0.052, 11) + 0.22 * noise3(X, 0.025, 12) + 0.16
    dp = dirs * (top * sway * 0.0105)[:, None]
    old_off = head['off']
    new_off = old_off * 2
    off_u = h['off'].astype(np.float64) * old_off / new_off
    for k in range(3):
        off_u[:, k] += dp[:, k] / (new_off * fit_scale[k])
    if np.abs(off_u).max() > 32767:
        raise SystemExit('hair offset does not fit in int16')
    h['off'] = np.round(off_u).astype('<i2')
    head['off'] = new_off
    write_bin('hair_bocal.bin', head, [(k, h[k]) for k in ('ref', 'w', 'off', 'si', 'sw', 'src', 'hide', 'scalp', 'uv', 'idx')])
    (PEOPLE / 'hair_bocal.avif').write_bytes((PEOPLE / 'hair_tousled.avif').read_bytes())


def main():
    base_head, base = read_bin('base.bin')
    head, body = read_bin('body_4.bin')
    mean = np.cumsum(base['mean'].astype(np.float64), axis=0) * STEP
    p = np.cumsum(body['pos'].astype(np.float64), axis=0) * STEP + mean
    q = face_shape(p)
    whole = np.round((q - mean) / STEP).astype(np.int64)
    delta = np.diff(whole, axis=0, prepend=np.zeros((1, 3), np.int64))
    if np.abs(delta).max() > 32767:
        raise SystemExit('face delta does not fit in int16')
    body['pos'] = delta.astype('<i2')
    write_bin('body_21.bin', head, [('pos', body['pos'])])

    im = Image.open(PEOPLE / 'body_4.avif')
    face_texture(im).save(PEOPLE / 'body_21.avif', quality=62, speed=3)
    curl_hair(p)
    print('people/body_21.bin', (PEOPLE / 'body_21.bin').stat().st_size, 'people/body_21.avif', (PEOPLE / 'body_21.avif').stat().st_size)


if __name__ == '__main__':
    main()
