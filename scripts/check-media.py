"""Decode the media catalogue with FFmpeg and check lengths, codecs and audio peaks."""
from array import array
import json
from pathlib import Path
from subprocess import check_output, run


def probe(file):
    return json.loads(check_output([
        'ffprobe', '-v', 'error', '-show_streams', '-of', 'json', str(file)
    ]))['streams']


def sound(file):
    data = array('h', check_output([
        'ffmpeg', '-v', 'error', '-xerror', '-i', str(file), '-map', '0:a:0',
        '-ar', '8000', '-ac', '1', '-f', 's16le', '-'
    ]))
    assert max(data) > 1500 and min(data) < -1500, file
    return len(data) / 8000


def video(file, narrated=False):
    info = probe(file)
    track = next(track for track in info if track['codec_type'] == 'video')
    assert track['codec_name'] == 'h264' and track['pix_fmt'] in ('yuv420p', 'yuvj420p'), file
    seconds = float(track['duration'])
    if narrated:
        assert (track['width'], track['height']) == (1280, 720), file
        assert any(t['codec_name'] == 'aac' for t in info), file
        assert abs(seconds - sound(file)) < 0.25, file
        timing = json.loads((Path('src/film/times') / (file.stem + '.json')).read_text())
        frames = timing['frames']
        segments = json.loads(check_output([
            'ffprobe','-v','error','-show_chapters','-of','json',str(file)
        ]))['chapters']
        assert len(segments) == 7 and len(frames) == 8, file
        for i, chapter in enumerate(segments):
            assert abs(float(chapter['start_time']) - frames[i] / timing['fps']) < .01, file
            assert abs(float(chapter['end_time']) - frames[i+1] / timing['fps']) < .01, file
        assert abs(seconds - frames[-1] / timing['fps']) < .01, file
    else:
        assert seconds == 18 and len(info) == 1, file
    run(['ffmpeg', '-v', 'error', '-xerror', '-threads', '2', '-i', str(file),
         '-map', '0:v:0', '-f', 'null', '-'], check=True)
    return seconds


if __name__ == '__main__':
    recordings = [sound(f) for f in Path('public/audio').glob('*.mp3')]
    assert min(recordings) > 3
    print(len(recordings), 'spoken introductions,', round(sum(recordings)), 's', flush=True)
    demos = [video(f) for f in Path('public/clips').glob('*.mp4')]
    print(len(demos), 'lab demonstrations,', round(sum(demos)), 's', flush=True)
    films = [video(f, narrated=True) for f in Path('public/films').glob('*.mp4')]
    print(len(films), 'narrated films,', round(sum(films)), 's', flush=True)
