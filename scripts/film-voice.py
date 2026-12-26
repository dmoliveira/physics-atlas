"""Record one short take per sentence. Render a caption track and frame-accurate chapter marks."""
from pathlib import Path
from hashlib import sha256
import json
import re
import subprocess
import sys
import textwrap
import wave

import numpy as np
from voice import voice_model

RATE, FPS = 24000, 20
VOICE, SPEED = "af_heart", 0.99
STEP = RATE // FPS
cache = Path(".work/films")
media = Path("public/films")
times = Path("src/film/times")
for folder in (cache, media, times):
    folder.mkdir(exist_ok=True, parents=True)

stories = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    """import {readdirSync} from 'node:fs';
    const files = readdirSync('src/film').filter(n=>/^year[1-4][.]js$/.test(n)).sort();
    const courses=await Promise.all(files.map(n=>import('./src/film/'+n)));
    console.log(JSON.stringify(courses.flatMap(r=>r.default)));"""
]))
model = voice_model()


def speak(sentence):
    key = sha256(f"{VOICE}/{SPEED}/{sentence}".encode()).hexdigest()
    take = cache / (key + ".npy")
    if not take.exists():
        audio, hz = model.create(sentence, voice=VOICE, speed=SPEED, lang='en-us')
        assert hz == RATE
        # Keep the natural attack and tail, shorten extra silence between sentences.
        active = np.flatnonzero(np.abs(audio) > .002)
        assert active.size > 100, sentence
        trimmed = audio[max(0, active[0]-1200): active[-1]+2400]
        np.save(take, trimmed)
    return np.load(take)


def stamp(samples):
    seconds, ms = divmod(round(samples*1000 / RATE), 1000)
    mins, sec = divmod(seconds, 60)
    return f"{mins//60:02d}:{mins%60:02d}:{sec:02d}.{ms:03d}"


def subtitles(sentence, start, length):
    # Each cue spans at most two short lines. Favour punctuation when splitting.
    words = sentence.split()
    chunks = []
    while len(" ".join(words)) > 76:
        edge = len(textwrap.wrap(" ".join(words), width=70)[0].split())
        n = next((i for i in range(edge, 4, -1) if words[i-1].endswith(",")), edge)
        if len(words)-n <= 3:
            n = len(words)//2
        chunks.append(" ".join(words[:n]))
        words = words[n:]
    chunks.append(" ".join(words))
    weight = sum(len(t) for t in chunks)
    sofar = 0
    for t in chunks:
        a = start + length*sofar/weight
        sofar += len(t)
        b = start + length*sofar/weight
        lines = textwrap.wrap(t, width=42)
        if len(lines) > 2:
            lines = textwrap.wrap(t, width=46)
        assert len(lines) <= 2, t
        yield f"{stamp(a)} --> {stamp(b)}\n" + "\n".join(lines)


def record(story):
    name = str(story["id"])
    track, starts, cues = [], [], ["WEBVTT"]
    total = 0

    def add(x):
        nonlocal total
        track.append(x)
        total += len(x)

    for scene in story["scenes"]:
        starts.append(total // STEP)
        add(np.zeros(round(.30 * RATE)))
        for sentence in re.split(r"(?<=[.?!])\s+", scene["speech"].strip()):
            audio = speak(sentence)
            cues.extend(subtitles(sentence, total, len(audio) + round(.14 * RATE)))
            add(audio)
            add(np.zeros(round(.19 * RATE)))
        # Isolated equal-amplitude test frequencies for the beats lesson.
        if scene.get("lab") == 3:
            a, b = scene["a"], scene["b"]
            t = np.arange(3 * RATE) / RATE
            edges = np.minimum(1, np.minimum(t, 3-t) * 30)
            samples = .028*edges*(np.sin(2*np.pi*a*t)+np.sin(2*np.pi*b*t))
            label = f"[{a} Hz and {b} Hz, " + ("steady tone]" if a == b else f"{abs(a-b)} beats per second]")
            cues.extend(subtitles(label, total, len(samples)))
            add(samples)
        add(np.zeros(round(.37 * RATE)))
        add(np.zeros(-total % STEP))
    starts.append(total // STEP)
    mono = np.concatenate(track)
    assert len(mono) % STEP == 0
    mono *= .89 / np.max(np.abs(mono))
    with wave.open(str(cache / (name + ".wav")), "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes(np.rint(mono * 32767).astype("<i2").tobytes())
    (times / (name + ".json")).write_text(json.dumps({"fps":FPS,"frames":starts}) + "\n")
    (media / (name + ".vtt")).write_text("\n\n".join(cues) + "\n")
    print(name, story["title"], "·", total/RATE, "seconds ·", len(cues)-1, "captions", flush=True)


for story in stories:
    if len(sys.argv)==1 or str(story["id"]) in sys.argv[1:]:
        record(story)
