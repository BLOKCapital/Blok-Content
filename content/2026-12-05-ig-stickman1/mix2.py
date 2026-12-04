# Original music + SFX + Brooks VO mix (numpy synth, no samples). usage: python mix2.py shots.json cues.json
import json, sys, numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
SR = 48000
D = json.load(open(sys.argv[1])); TL = D['tl']; END = D['end']; SH = D['shots']
N = int((END + 0.3) * SR)
rng = np.random.default_rng(7)
vo, vsr = sf.read('vo.wav', dtype='float32'); vo = librosa.resample(vo, orig_sr=vsr, target_sr=SR)
V = np.zeros(N, np.float32); V[:min(N, len(vo))] = vo[:N]
W = lambda l, w: TL[l]['words'][w]['s']; LS = lambda l: TL[l]['start']
def at(buf, t, x, g=1.0):
    i = int(t * SR); j = min(N, i + len(x));
    if i < N: buf[i:j] += x[:j - i] * g
def env(n, a=0.005, r=None):
    e = np.ones(n, np.float32); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    if r: nr = int(r * SR); e[-nr:] *= np.linspace(1, 0, nr)
    return e
def lp(x, k):  # one-pole low-pass, k in 0..1
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s += k * (x[i] - s); y[i] = s
    return y
def bp_noise(dur, f0, f1, q=0.15):
    n = int(dur * SR); x = rng.standard_normal(n).astype(np.float32)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); fc = np.sqrt(f0 * f1)
    X *= np.exp(-((np.log(f + 1) - np.log(fc)) ** 2) / (2 * (np.log(f1 / f0) / 2 + q) ** 2)); return np.fft.irfft(X, n).astype(np.float32)
def whoosh(dur=0.35, lo=300, hi=3000):
    n = int(dur * SR); x = rng.standard_normal(n).astype(np.float32); out = np.zeros(n, np.float32); s = 0.0
    fs = np.geomspace(lo, hi, n // 2).tolist() + np.geomspace(hi, lo, n - n // 2).tolist()
    for i in range(n): k = min(0.9, 2 * np.pi * fs[i] / SR); s += k * (x[i] - s); out[i] = s
    e = np.sin(np.linspace(0, np.pi, n)) ** 2; return out * e / (np.abs(out).max() + 1e-6)
def pop(f=900):
    n = int(0.09 * SR); t = np.arange(n) / SR; fr = f * np.exp(-t * 18); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def thud(f=70):
    n = int(0.35 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t * np.exp(-t * 3)) * np.exp(-t * 11) + bp_noise(0.35, 80, 600) * 0.3 * np.exp(-t * 25)).astype(np.float32)
def ding(f=1568):
    n = int(1.2 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3)) * np.exp(-t * 3.5)
def sparkle():
    out = np.zeros(int(0.9 * SR), np.float32)
    for k in range(9): f = 2200 + k * 330 + rng.random() * 200; n = int(0.25 * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f * t) * np.exp(-t * 18); i = int(k * 0.07 * SR); out[i:i + n] += s[:len(out) - i]
    return out
def beep(f=1320, d=0.07):
    n = int(d * SR); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * f * t)) * 0.3 * env(n, 0.002, 0.01)
def paper(d=0.3):
    return bp_noise(d, 1500, 7000) * env(int(d * SR), 0.02, 0.15) * 0.6
def rattle(d):
    n = int(d * SR); x = bp_noise(d, 200, 2000) * 0.25; t = np.arange(n) / SR
    clicks = (np.sin(2 * np.pi * 9 * t) > 0.97).astype(np.float32); x += lp(clicks * rng.standard_normal(n).astype(np.float32), 0.5) * 0.8
    return x * env(n, 0.1, 0.2)
def rumble(d):
    n = int(d * SR); return lp(rng.standard_normal(n).astype(np.float32), 0.01) * 3 * env(n, 0.3, 0.5)

S = np.zeros(N, np.float32)
C = json.load(open(sys.argv[2]))
for s in SH[1:]:
    at(S, s['t'] - 0.27, whoosh(0.25, 400, 2400), 0.07)
def T(l, w):
    if l < 0: return END + l
    return LS(l) if w is None else (TL[l]['words'][w]['e'] if w < 0 else W(l, w))
FX = {'whoosh': lambda: whoosh(0.45, 300, 3500), 'pop': lambda: pop(900), 'popL': lambda: pop(500), 'thud': lambda: thud(60), 'ding': ding, 'sparkle': sparkle, 'paper': lambda: paper(0.4), 'beep': beep, 'tick': lambda: beep(2400, 0.03)}
for kind, l, w, g in C['cues']:
    if kind.startswith('rattle'): at(S, T(l, w), rattle(float(kind.split(':')[1])), g); continue
    if kind.startswith('rumble'): at(S, T(l, w), rumble(float(kind.split(':')[1])), g); continue
    if kind.startswith('ticks'): 
        n = int(kind.split(':')[1]); [at(S, T(l, w) + i * 0.09, beep(2400, 0.03), g) for i in range(n)]; continue
    at(S, T(l, w), FX[kind](), g)
at(S, END - 0.75, whoosh(0.6, 200, 1500), 0.25); at(S, END - 0.15, thud(50), 0.5)
# music: pizzicato (Karplus-Strong), 96 BPM, C - Am - F - G
def pluck(f, d=0.6, bright=0.5):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p).astype(np.float32); out = np.zeros(n, np.float32)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * (0.994 - 0.004 * (1 - bright))
    return out * env(n, 0.002, 0.08)
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
beat = 60 / C.get('bpm', 96)
chords = C.get('chords', [[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]])
motif = [0, 2, 1, 2, 3, 2, 1, 2]
M = np.zeros(N, np.float32); cache = {}
def P(m, d, b):
    k = (m, d, b)
    if k not in cache: cache[k] = pluck(nt(m), d, b)
    return cache[k]
t = 0.0; bar = 0
while t < END + 0.2:
    ch = chords[bar % 4]
    at(M, t, P(ch[0] - 12 + 12, 1.2, 0.3), 0.55); at(M, t + 2 * beat, P(ch[0], 1.0, 0.3), 0.4)
    for k in range(8):
        if (bar % 2 == 1 and k in (5, 7)): continue
        at(M, t + k * beat / 2, P(ch[1 + motif[k] % 3] + 12, 0.45, 0.7), 0.28 if k % 2 == 0 else 0.2)
    t += 4 * beat; bar += 1
# duck under VO (4 dB) and swell at the reveal and the button
ve = np.abs(V); k = int(0.05 * SR); ve = np.convolve(ve, np.ones(k) / k, 'same'); duck = np.where(ve > 0.01, 10 ** (-7 / 20), 1.0).astype(np.float32)
duck = np.convolve(duck, np.ones(int(0.12 * SR)) / int(0.12 * SR), 'same')
sw = np.ones(N, np.float32)
for t0, d, a in [(LS(x[0]), x[1], x[2]) for x in C.get('swells', [])]:
    i = int(t0 * SR); n = min(N - i, int(d * SR)); sw[i:i + n] *= 1 + a * np.sin(np.linspace(0, np.pi, n))
fade = np.ones(N, np.float32); nf = int(0.6 * SR); fade[-nf:] = np.linspace(1, 0, nf)
meter = pyln.Meter(SR)
def norm(x, lufs): l = meter.integrated_loudness(x.astype(np.float64)); return x * 10 ** ((lufs - l) / 20)
Mn = norm(M, -30) * duck * sw * fade
Sn = norm(S, -26)
mix = V * 1.0 + Mn + Sn
mix = norm(mix, -14.5)
pk = np.abs(mix).max()
if pk > 0.89: mix = 0.89 * np.tanh(mix / 0.89)
sf.write('mix-final.wav', np.stack([mix, mix], 1), SR)
print('LUFS', round(meter.integrated_loudness(mix.astype(np.float64)), 2), 'peak dBFS', round(20 * np.log10(np.abs(mix).max()), 2), 'dur', round(N / SR, 2))
