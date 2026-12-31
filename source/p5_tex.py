# Phase 5A / 5A.1 workstation textures. Run: v/bin/python -I p5_tex.py   (from source/).
# Reads the supplied Cluster-Peripherals originals (assets/cluster-peripherals/kb.jpg, mouse.jpg, keys.json) and writes:
#   tex/kb.jpg          runtime keyboard atlas: the supplied 2240x1024 atlas resized to ATLAS_W (LANCZOS, quality 95) so
#                       the decoded texture fits the memory budget while the legends stay crisp at seated/macro distance
#   tex/mouse.jpg       runtime mouse shell texture (the supplied 300x568 JPG, or a LANCZOS resize when MOUSE_W < 300)
#   tex/kbalu.jpg       brushed aluminium keyboard housing (560x256, 2 px/mm): satin silver base, fine directional grain
#                       along the long axis and soft ambient occlusion around every keycap (hairline + contact halo)
#   tex/n_kbalu.jpg     fine directional brushed-aluminium relief (normal map, 1024x512): hairlines running along the
#                       long axis (U), almost no cross-grain; the effective strength is set by REL in mats.py
#   tex/mouseshadow.png soft elliptical contact shadow under the mouse on the pad (RGBA, alpha gradient, 128x80)
# Deterministic (fixed seed); needs only numpy and Pillow. See mats.py (img:kbalu:0:0 + REL, mousewheel, mouseseam),
# export.py (PBR) and furn.py (mouse shadow quad, cables, ports, vents).
import json, os, shutil, numpy as np
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
PKG = 'assets/cluster-peripherals'
keys = json.load(open(PKG + '/keys.json'))          # [texX, texY, W, H] in mm (280 x 128 mm plate)
ATLAS_W = int(os.environ.get('P5_ATLAS_W', '1536'))  # runtime keyboard atlas width (px); 2240 = supplied original
ALU_W, ALU_H = 560, 256                              # 2 px/mm: smooth AO halos only
NRM_W = int(os.environ.get('P5_NRM_W', '512'))       # brushed relief width (px); height = NRM_W / 2
NRM_H = NRM_W // 2
MOUSE_W = int(os.environ.get('P5_MOUSE_W', '300'))
rng = np.random.default_rng(13005)

# ---------------------------------------------------------------- runtime keyboard atlas
src = Image.open(PKG + '/kb.jpg').convert('RGB')
if ATLAS_W >= src.width:
    shutil.copyfile(PKG + '/kb.jpg', 'tex/kb.jpg')
else:
    h = int(round(src.height * ATLAS_W / src.width / 4)) * 4
    src.resize((ATLAS_W, h), Image.LANCZOS).save('tex/kb.jpg', quality=95, subsampling=0, optimize=True)

# ---------------------------------------------------------------- runtime mouse shell texture
msrc = Image.open(PKG + '/mouse.jpg').convert('RGB')
if MOUSE_W >= msrc.width:
    shutil.copyfile(PKG + '/mouse.jpg', 'tex/mouse.jpg')
else:
    msrc.resize((MOUSE_W, round(msrc.height * MOUSE_W / msrc.width)), Image.LANCZOS).save('tex/mouse.jpg', quality=96, subsampling=0, optimize=True)

# ---------------------------------------------------------------- brushed aluminium housing map (albedo + AO)
W, H, PX = ALU_W, ALU_H, ALU_W / 280.0

def px(x): return W / 2 + x * PX
def py(y): return H / 2 - y * PX

def rounded(grow=0.0):
    m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    for x, y, w, h in keys:
        d.rounded_rectangle([px(x - w / 2 - grow), py(y + h / 2 + grow), px(x + w / 2 + grow), py(y - h / 2 - grow)], radius=(1.8 + grow) * PX, fill=255)
    return m

def blur1(a, sigma, axis):
    r = max(1, int(round(sigma * 3))); xs = np.arange(-r, r + 1); k = np.exp(-xs * xs / (2 * sigma * sigma)); k /= k.sum()
    pad = [(0, 0), (0, 0)]; pad[axis] = (r, r); b = np.pad(a, pad, mode='reflect'); out = np.zeros_like(a)
    for i, ki in zip(range(-r, r + 1), k):
        out += ki * (b[r + i:r + i + a.shape[0], :] if axis == 0 else b[:, r + i:r + i + a.shape[1]])
    return out

def streaks(h, w, sx, sy, amp):
    return blur1(blur1(rng.normal(0, 1, (h, w)).astype('f4'), sx, 1), sy, 0) * amp

# satin silver, same colour family as the iMac's imacalu (#d3d6d8)
base = np.array([0.800, 0.816, 0.826], 'f4')
lum = 1.0 + streaks(H, W, 7.0, 0.40, 0.011) + streaks(H, W, 2.0, 0.32, 0.007) + streaks(H, W, 18.0, 0.60, 0.006)
low = np.asarray(Image.fromarray(rng.normal(0, 1, (H // 8, W // 8)).astype('f4'), 'F').resize((W, H), Image.BICUBIC), 'f4')
lum += low * 0.005
a = np.clip(base[None, None, :] * lum[..., None] * 255.0, 0, 255)

# contact shading between the keys: a tight dark edge at every keycap footprint + a soft halo fading over ~1.2 mm
tight = np.asarray(rounded(0.06).filter(ImageFilter.GaussianBlur(0.50)), 'f4') / 255.0
soft = np.asarray(rounded(0.16).filter(ImageFilter.GaussianBlur(1.05)), 'f4') / 255.0
soft2 = np.asarray(rounded(0.55).filter(ImageFilter.GaussianBlur(2.30)), 'f4') / 255.0
occ = np.clip(0.22 * tight + 0.32 * soft + 0.18 * soft2, 0, 1)
a *= (1.0 - occ[..., None] * 0.82)
Image.fromarray(np.clip(a, 0, 255).astype('u1'), 'RGB').save('tex/kbalu.jpg', quality=94, subsampling=0, optimize=True)

# ---------------------------------------------------------------- fine directional brushed relief (normal map)
# hairline scratches: almost independent row to row (V), long along the brush direction (U)
def hair(h, w, sx, amp):
    return blur1(blur1(rng.normal(0, 1, (h, w)).astype('f4'), sx, 1), 0.36, 0) * amp
hgt = hair(NRM_H, NRM_W, 22.0, 1.0) + hair(NRM_H, NRM_W, 60.0, 0.8) + hair(NRM_H, NRM_W, 7.0, 0.55)
hgt = (hgt - hgt.mean()) / hgt.std()
gx = (np.roll(hgt, -1, 1) - np.roll(hgt, 1, 1)) * 0.5      # slope along the grain (small)
gy = (np.roll(hgt, -1, 0) - np.roll(hgt, 1, 0)) * 0.5      # slope across the grain (dominant)
rms = float(np.sqrt((gx * gx + gy * gy).mean()))
TARGET_RMS_SLOPE = 0.16                                    # ~9 degrees RMS; mats.py REL scales the visible strength
k = TARGET_RMS_SLOPE / rms
n = np.dstack([-gx * k, -gy * k, np.ones_like(hgt)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
Image.fromarray(np.clip((n * 0.5 + 0.5) * 255.0 + 0.5, 0, 255).astype('u1'), 'RGB').save('tex/n_kbalu.jpg', quality=92, subsampling=0, optimize=True)

# ---------------------------------------------------------------- mouse contact shadow (RGBA)
SW, SH = 128, 80
u = (np.arange(SW, dtype='f4') + 0.5) / SW * 2 - 1
v = (np.arange(SH, dtype='f4') + 0.5) / SH * 2 - 1
r = np.sqrt((u[None, :] * 1.0) ** 2 + (v[:, None] * 0.96) ** 2)
t = np.clip((r - 0.45) / (1.0 - 0.45), 0, 1)
alpha = 0.60 * (1 - t * t * (3 - 2 * t))
rgba = np.zeros((SH, SW, 4), 'u1'); rgba[..., 3] = np.clip(alpha * 255.0 + 0.5, 0, 255)
Image.fromarray(rgba, 'RGBA').save('tex/mouseshadow.png', optimize=True)

print('p5_tex: kb.jpg', Image.open('tex/kb.jpg').size, os.path.getsize('tex/kb.jpg'), 'mouse.jpg', Image.open('tex/mouse.jpg').size, os.path.getsize('tex/mouse.jpg'),
      'kbalu.jpg', (ALU_W, ALU_H), os.path.getsize('tex/kbalu.jpg'), 'n_kbalu.jpg', (NRM_W, NRM_H), os.path.getsize('tex/n_kbalu.jpg'), 'mouseshadow.png', os.path.getsize('tex/mouseshadow.png'))
