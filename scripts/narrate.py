"""Render the introductory paragraph of each lesson. See CONTRIBUTING.md."""
import json
from pathlib import Path
import subprocess
import sys

from voice import voice_model

destination = Path('public/audio')
destination.mkdir(exist_ok=True)
model = voice_model()
course = json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    "import {lessons} from './src/course.js';console.log(JSON.stringify(lessons))"
]))
for lesson in course:
    slug = lesson['slug']
    if '--missing' in sys.argv:
        if (destination / (slug + '.mp3')).exists():
            continue
    elif sys.argv[1:] and slug not in sys.argv[1:]:
        continue
    frames, rate = model.create(lesson['idea'], voice='af_heart', speed=1.0, lang='en-us')
    subprocess.run([
        'ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(rate),'-ac','1','-i','-',
        '-c:a','libmp3lame','-b:a','64k',str(destination / (slug + '.mp3'))
    ],input=frames.astype('<f4').tobytes(),check=True)
    print(slug, round(len(frames)/rate,1),flush=True)
