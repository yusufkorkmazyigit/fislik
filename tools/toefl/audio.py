"""data/toefl.js içindeki dinleme metinlerinden audio/toefl/*.mp3 üretir.

Ses modeli: Kokoro-82M (Apache 2.0), kokoro-onnx ile yerelde çalışır; hiçbir metin dışarı gönderilmez.
Kurulum: pip install kokoro-onnx lameenc
Kullanım: python tools/toefl/audio.py <model.onnx> <voices.bin> [yalnızca-bu-idler...]
"""
import json, subprocess, sys
from pathlib import Path
import lameenc, numpy as np
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "audio" / "toefl"
SR = 24000
VOICES = {"W": ["af_heart", "bf_emma", "af_bella"], "M": ["am_michael", "bm_george", "am_fenrir"]}

def load():
    js = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.FISLIK_TOEFL))"
    return json.loads(subprocess.run(["node", "-e", js, str(ROOT / "data" / "toefl.js")], capture_output=True, check=True).stdout.decode("utf-8"))

def main():
    kokoro, only = Kokoro(sys.argv[1], sys.argv[2]), set(sys.argv[3:])
    data = load(); OUT.mkdir(parents=True, exist_ok=True)
    gap = lambda sec: np.zeros(int(SR * sec), dtype=np.float32)
    pick = lambda sex, n: VOICES[sex][n % len(VOICES[sex])]
    total = 0.0

    def say(text, voice, speed=1.0):
        a, sr = kokoro.create(text, voice=voice, speed=speed, lang="en-gb" if voice[0] == "b" else "en-us")
        assert sr == SR
        return np.asarray(a, dtype=np.float32).flatten()

    def write(name, chunks):
        nonlocal total
        a = np.concatenate([gap(0.15), *chunks, gap(0.25)])
        a = a / max(1e-6, float(np.abs(a).max())) * 0.89
        enc = lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2); enc.silence()
        (OUT / f"{name}.mp3").write_bytes(bytes(enc.encode((a * 32767).astype(np.int16).tobytes()) + enc.flush()))
        total += len(a) / SR

    want = lambda i: not only or i in only
    for n, x in enumerate(data["respond"]):
        if want(x["id"]): write(x["id"], [say(x["say"], pick("WM"[n % 2], n // 2))])
    for n, x in enumerate(data["convs"]):
        if want(x["id"]):
            ch = []
            for who, line in x["lines"]: ch += [say(line, pick(who, n)), gap(0.35)]
            write(x["id"], ch)
    for key in ("announce", "talks"):
        for n, x in enumerate(data[key]):
            if want(x["id"]):
                ch = []
                for para in x["text"].split("\n\n"): ch += [say(para, pick(x["v"], n + 1)), gap(0.6)]
                write(x["id"], ch)
    for n, x in enumerate(data["repeat"]):
        if want(x["id"]):
            write(x["id"] + "-0", [say(x["scene"], pick("M" if x["v"] == "W" else "W", n))])
            for i, line in enumerate(x["lines"], 1): write(f'{x["id"]}-{i}', [say(line, pick(x["v"], n), 0.95)])
    for n, x in enumerate(data["interviews"]):
        if want(x["id"]):
            write(x["id"] + "-0", [say(x["scene"], pick("M" if x["v"] == "W" else "W", n))])
            for i, q in enumerate(x["qs"], 1): write(f'{x["id"]}-{i}', [say(q, pick(x["v"], n))])
    size = sum(f.stat().st_size for f in OUT.glob("*.mp3"))
    print(f"{len(list(OUT.glob('*.mp3')))} dosya, bu çalıştırmada {total/60:.1f} dk, toplam {size/1e6:.1f} MB")

main()
