# Energetic workout bed for the "¿Aguantas la rutina de…?" series: 120 bpm kick/clap/hats + minor bass ostinato,
# a riser into the twist scene (the "error"), a drop after it, and the closing sting. Reads timing.json; writes
# audio/music.wav + beats.json (same contract as score_generic.py).   python3 audio/score.py   (run from the episode dir)
import numpy as np, wave, json
tm = json.load(open('timing.json')); S = tm['S']; T = tm['T']
TWIST = tm.get('twist_scene', len(S) - 6)
SR = 48000; DUR = T['end']; N = int(SR * DUR); t = np.arange(N) / SR
rng = np.random.default_rng(11); P = 0.5; X = S[TWIST]
L = np.zeros(N); R = np.zeros(N)
def add(at, sig, gl=1.0, gr=1.0):
    i = int(at * SR); n = min(len(sig), N - i)
    if n > 0 and i >= 0: L[i:i + n] += sig[:n] * gl; R[i:i + n] += sig[:n] * gr
def kick():
    n = int(0.25 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * (45 + 110 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * 0.9
def clap():
    n = int(0.18 * SR); tt = np.arange(n) / SR; nz = rng.standard_normal(n); return np.convolve(nz, np.ones(4) / 4, 'same') * np.exp(-tt * 28) * 0.35
def hat(o=False):
    n = int((0.12 if o else 0.04) * SR); tt = np.arange(n) / SR; nz = rng.standard_normal(n); nz = nz - np.convolve(nz, np.ones(3) / 3, 'same'); return nz * np.exp(-tt * (18 if o else 70)) * 0.12
def bass(f, d=0.45):
    n = int(d * SR); tt = np.arange(n) / SR; env = np.minimum(1, tt * 60) * np.exp(-tt * 2.2)
    return (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt + 0.3)) * env * 0.33
NOTES = [55.0, 55.0, 65.41, 49.0]                      # A1 A1 C2 G1 — one bar each
beats = []; b = 0.0; k = 0
while b < DUR - 1.6:
    quiet = X - 0.05 < b < X + 0.9                       # silence before the twist line lands, then the drop
    if not quiet:
        add(b, kick()) if k % 2 == 0 or (b > X and k % 4 == 3) else None
        if k % 4 in (1, 3): add(b, clap(), 0.9, 1.1)
        add(b + P / 2, hat(k % 8 == 7), 0.8, 1.2); add(b, hat(), 1.1, 0.9)
        if k % 2 == 0: add(b, bass(NOTES[(k // 4) % 4]))
    beats.append(round(b, 3)); b += P; k += 1
RS = max(0.0, X - 3.0); m = (t > RS) & (t < X - 0.05)      # riser into the error
ph = np.cumsum(2 * np.pi * np.where(m, 300 * 2 ** ((t - RS) / 3.0 * 2), 0) / SR); rv = np.sin(ph) * m * 0.07 * np.clip((t - RS) / 3, 0, 1)
L += rv; R += rv * 0.9
ST = max(0.0, DUR - 1.5); mm = t >= ST                      # closing sting (same idea as score_generic)
L *= np.where(mm, np.clip(1 - (t - ST) / 0.35, 0, 1), 1); R *= np.where(mm, np.clip(1 - (t - ST) / 0.35, 0, 1), 1)
tt = np.clip(t - ST, 0, None)
for f, a in [(220.0, .26), (277.18, .2), (329.63, .2), (440.0, .14), (554.37, .08)]:
    v = a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 1.6) * (1 - np.exp(-tt * 60)) * mm; L += v; R += v * 0.96
add(ST, kick() * 1.2)
y = np.stack([L, R], 1); y /= np.max(np.abs(y)) * 1.12; y *= np.clip((DUR - t) / 0.2, 0, 1)[:, None]
w = wave.open('audio/music.wav', 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
json.dump({"bpm": 120, "period": P, "offset": 0.0, "beats": [round(i * P, 3) for i in range(int(DUR / P) + 1)], "downbeats": [round(i * P * 4, 3) for i in range(int(DUR / (P * 4)) + 1)], "heartbeats": []}, open('beats.json', 'w'))
print('workout music ok', round(DUR, 2), 's; twist at', X)
