# Voice-over with Piper, voice "es_ES-davefx-medium" (man, Spain Spanish) — the channel voice chosen by the user on
# 2026-12-02 (sample D). One wav per line of vo/lines.txt, same contract as tts_chatterbox.py.
#   cd episodes/<slug>/audio && python3 <repo>/tools/tts_piper.py        (ONLY=3,9 regenerates just those lines)
# Each line is checked with Whisper: any script word of 4+ letters that is not heard as written is printed as
# "WARNING mal pronunciadas" so the sentence can be rewritten with easier words. Piper is deterministic, so a retry
# only changes the speed/variation slightly (PIPER_LENGTH, PIPER_NOISE).
import os, re, sys, subprocess, difflib, unicodedata, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
from num2words import num2words
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MODEL = os.path.join(REPO, 'voices', 'piper', 'es_ES-davefx-medium.onnx')
if not os.path.exists(MODEL):
    from huggingface_hub import hf_hub_download
    os.makedirs(os.path.dirname(MODEL), exist_ok=True)
    for ext in ('.onnx', '.onnx.json'):
        src = hf_hub_download('rhasspy/piper-voices', f'es/es_ES/davefx/medium/es_ES-davefx-medium{ext}')
        subprocess.run(['cp', src, MODEL.replace('.onnx', ext)], check=True)
LEN = float(os.environ.get('PIPER_LENGTH', 0.92))      # < 1 = a bit faster, Shorts pace
NOISE = float(os.environ.get('PIPER_NOISE', 0.6))
asr = WhisperModel(os.environ.get('TTS_WHISPER', 'small'), device='cpu', compute_type='int8')
plain = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
norm = lambda s: re.sub(r'[^a-zñ0-9 ]', ' ', plain(s.lower().replace('%', ' por ciento '))).split()
def words(s):
    out = []
    for w in norm(s): out += norm(num2words(int(w), lang='es')) if w.isdigit() else [w]
    return [re.sub(r'ientas$', 'ientos', w) for w in out]   # doscientas/quinientas == 200/500
def check(path, text):
    a, sr = sf.read(path, dtype='float32')
    x = np.interp(np.arange(0, len(a) / sr, 1 / 16000), np.arange(len(a)) / sr, a).astype(np.float32)
    seg, _ = asr.transcribe(x, language='es', beam_size=5)
    A, B = words(text), words(' '.join(s.text for s in seg)); glued = ''.join(B)
    return difflib.SequenceMatcher(None, A, B).ratio(), [w for w in A if len(w) >= 4 and w not in B and w not in glued]
def tidy(path):
    a, sr = sf.read(path, dtype='float32'); env = np.abs(a); thr = max(1e-4, 0.02 * env.max()); idx = np.where(env > thr)[0]
    if len(idx): a = a[max(0, idx[0] - int(0.04 * sr)): min(len(a), idx[-1] + int(0.12 * sr))]
    f = int(0.05 * sr); a = a.copy(); a[-f:] *= np.linspace(1, 0, f); a = a / max(1e-6, np.abs(a).max()) * 0.9
    sf.write(path, a, sr, subtype='PCM_16'); return len(a) / sr
lines = open('vo/lines.txt').read().splitlines()
ONLY = {int(x) for x in os.environ.get('ONLY', '').split(',') if x.strip()}
for i, line in enumerate(lines, 1):
    if ONLY and i not in ONLY: continue
    best = None
    for k, (ls, nz) in enumerate([(LEN, NOISE), (LEN + 0.04, NOISE * 0.7), (LEN - 0.03, NOISE * 0.85)]):
        out = f'vo/l{i}.wav' if k == 0 else f'vo/_l{i}_{k}.wav'
        subprocess.run([sys.executable, '-m', 'piper', '-m', MODEL, '-f', out, '--length-scale', str(ls), '--noise-scale', str(nz)], input=line.encode(), check=True, capture_output=True)
        dur = tidy(out); r, bad = check(out, line)
        if best is None or (-len(bad), r) > (-len(best[2]), best[1]): best = (out, r, bad, dur)
        if not bad and r >= 0.9: break
    if best[0] != f'vo/l{i}.wav': os.replace(best[0], f'vo/l{i}.wav')
    for f in os.listdir('vo'):
        if f.startswith(f'_l{i}_'): os.remove(os.path.join('vo', f))
    if best[2]: print(f'{i} WARNING mal pronunciadas: {best[2]}', flush=True)
    print(i, round(best[3], 2), 's  match', round(best[1], 2), flush=True)
