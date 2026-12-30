"""Synthesize audio/engine_heli.mp3 for the Kestrel K2 (PR #103): synthetic rotor + turbine, in the exact format engine.js
reads (8 loops of LEN seconds, PAD seconds at both ends, then the startup). Speeds are 480 rpm at the top (the model's red
line), loops at 60, 140, 260, 380, 480 rpm; without load 60, 260, 420; startup 1.5 s whine to 480.
This is a SYNTHETIC recording (noise + harmonics), like kestrel/audio.py did for the standalone demo (startup/engine/landing
were made with numpy). No external samples."""
import sys, os, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
R = 32000; LEN = 2.4; PAD = .1
rng = np.random.default_rng(1337)
OUT = os.path.join(HERE, 'audio', 'engine_heli.mp3')

def band_noise(n, lo, hi, seed):
    r = np.random.default_rng(seed)
    x = r.normal(size=n)
    F = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / R)
    F *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** 6) / np.sqrt(1 + (f / hi) ** 6)
    y = np.fft.irfft(F, n)
    return y / (y.std() + 1e-9)

def rotor_loop(rpm, seed):
    """one loop: blade-pass thump (2 blades => 2*rpm/60 Hz), turbine whine (rpm * 9 / 60), gear mesh, broadband wash."""
    n = int(LEN * R); t = np.arange(n) / R
    bp = rpm * 2 / 60.0                     # blade pass frequency
    # exact integer cycles in the loop so it closes: round bp*LEN cycles
    cyc = max(1, round(bp * LEN)); f0 = cyc / LEN
    ph = 2 * np.pi * f0 * t + rng.uniform(0, 6.28)
    # slightly uneven blade thump: two per turn with a little variation
    thump = (np.sin(ph) * .5 + np.sin(2 * ph + .6) * .28 + np.sin(3 * ph + 1.3) * .12)
    env = (.6 + .4 * np.cos(ph + .9)) ** 2
    wash = band_noise(n, 90, 700, seed + 1) * (.55 + .45 * env)
    whine = np.sin(2 * np.pi * round((rpm * 16.1 / 60) * LEN) / LEN * t) * .10 + np.sin(2 * np.pi * round((rpm * 24.3 / 60) * LEN) / LEN * t + 1) * .05
    gear = band_noise(n, 1800, 4200, seed + 2) * .14 * (.6 + .4 * np.sin(ph))
    low = np.sin(2 * np.pi * round(f0 * .5 * LEN) / LEN * t) * .35 if False else np.sin(2 * np.pi * f0 * t + .3) * .3
    y = thump * .6 + wash * .55 + whine + gear + low * .5
    y -= y.mean(); y /= y.std()
    return y

def startup():
    """1.5 s: starter whine rising 0.12 -> 1.0 rotor speed, then cut."""
    n = int(1.5 * R); t = np.arange(n) / R
    f = .12 + (.88 * (t / 1.5) ** 1.6)        # rpm fraction
    bp = np.cumsum(f * 480 * 2 / 60) / R * 2 * np.pi
    y = np.sin(bp) * .5 + np.sin(bp * 16.1) * .16 + np.sin(bp * 24.3) * .07
    y += band_noise(n, 120, 1500, 99) * .35 * f
    y *= np.minimum(1, t / .05) * np.minimum(1, (1.5 - t) / .25)
    y = y / np.sqrt((y * y).mean()) * .12
    return y

def place(y):
    p = int(PAD * R)
    return np.concatenate([y[-p:], y, y[:p]])

# the loops engine.js expects (on: 5 speeds incl. idle; off: 3 over-speed without load, first = same idle)
speeds_on = [60, 140, 260, 380, 480]
speeds_off = [60, 260, 420]
loops = []
for i, s in enumerate(speeds_on + speeds_off):
    y = rotor_loop(s, 100 + i * 7)
    loops.append(place(y))
# engine.js 'save' shape: loops scaled to .16 peak, soft clipped like engines.py
out = []
for y in loops:
    y = y / y.std() * .16
    y = np.where(np.abs(y) > .6, np.sign(y) * (.6 + .35 * np.tanh((np.abs(y) - .6) / .35)), y)
    out.append(y)
out.append(np.clip(startup(), -.9, .9))
a = np.concatenate(out).astype(np.float32)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '72k', '-map_metadata', '-1', OUT],
               input=a.tobytes(), check=True)
print('wrote', OUT, os.path.getsize(OUT), 'bytes; loops', len(loops), '+ start')
