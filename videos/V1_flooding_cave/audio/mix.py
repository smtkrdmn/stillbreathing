#!/usr/bin/env python3
"""Mix V1 audio: narration + SFX cues (+ ambience beds when present) -> audio/V1_mix.opus at -14 LUFS, -1 dBTP.
usage: python3 videos/V1_flooding_cave/audio/mix.py
Cues are keyed by scene id: (file, offset_s, dur_s, gain_db). Files live in audio/sfx (YouTube Audio Library).
Ambience beds (audio/amb/<name>.mp3) are looped under scene ranges listed in BEDS; missing files are skipped."""
import json, os, subprocess, numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = f'{V}/audio'; SR = 48000
S = json.load(open(f'{V}/scenes/v002_scenes_timed.json'))['scenes']
start = {}; t = 0.0
for s in S: start[s['id']] = (t, s['duration_sec']); t += s['duration_sec']
TOTAL = t

CUES = {
 'b01_s001': [('storm_drain', 0, 11, -15)], 'b01_s004': [('water_splashing', .3, 2.5, -13)], 'b01_s006': [('rock_scraping', .2, 2, -17)],
 'b02_s002': [('metal_thud', 1.2, 1.2, -14)], 'b02_s003': [('pen_writing', .3, 2.2, -12)], 'b02_s007': [('zipper', .2, 1.4, -12)],
 'b02_s008': [('plastic_crumpling', .3, 1.2, -19)], 'b02_s011': [('gravel_steps', 0, 2.2, -16)], 'b02_s016': [('strong_wind', 0, 3, -21)],
 'b02_s017': [('dog_whining', .3, 2, -12)], 'b02_s024': [('small_stream', 0, 5, -17)], 'b02_s030': [('rock_scraping', 0, 3, -17)],
 'b02_s045': [('light_switch', .5, .5, -10)], 'b02_s047': [('light_switch', .1, .5, -10)],
 'b03_s001': [('small_stream', 0, 4, -16)], 'b03_s003': [('small_stream', 0, 4, -8)], 'b03_s004': [('distant_thunder', .2, 5, -10)],
 'b03_s009': [('rain_heavy', 0, 6, -14)], 'b03_s012': [('splashing_water', 0, 3, -14)], 'b03_s027': [('rock_scraping', 0, 2.5, -16)],
 'b03_s031': [('storm_drain', 0, 4, -12)], 'b03_s035': [('rock_scraping', 0, 3, -14)], 'b03_s036': [('storm_drain', 0, 7, -8)],
 'b04_s002': [('water_bubbling', .5, 2, -14)], 'b04_s010': [('breathing_mouth', 0, 4, -10)], 'b04_s013': [('breathing_mouth', 0, 3, -17)],
 'b05_s006': [('breathing_mouth', 0, 3, -18)], 'b05_s010': [('plastic_crumpling', .2, 2, -12)], 'b05_s021': [('plastic_crumpling', 0, 3, -12)],
 'b05_s031': [('water_bubbling', .2, 2, -14)],
 'b06_s018': [('light_switch', .2, .5, -10)], 'b06_s030': [('rock_scraping', .2, .8, -14)], 'b06_s031': [('water_splashing', 0, 1, -10)],
 'b06_s032': [('light_switch', .2, .5, -10)], 'b06_s036': [('plastic_crumpling', 0, 2, -14)], 'b06_s042': [('light_switch', .2, .5, -10)],
 'b07_s003': [('large_bubbles', 0, 3, -10)], 'b07_s005': [('dog_barking', .2, 1.2, -10)], 'b07_s018': [('breathing_mouth', 0, 3, -14)],
 'b07_s038': [('click_continuous', .2, .4, -12)], 'b07_s039': [('breathing_mouth', 0, 4, -18)],
 'b08_s002': [('breathing_mouth', 0, 4, -12)], 'b08_s008': [('dog_whining', .2, 2, -12)], 'b08_s012': [('strong_wind', 0, 3, -22)],
 'b08_s014': [('knife_scrape', .3, 1.5, -14)], 'b08_s027': [('knife_scrape', 0, 2.5, -12)], 'b08_s028': [('strong_wind', 0, 4, -18)],
 'b08_s029': [('water_bubbling', 0, 2.5, -14)],
 'b09_s002': [('distant_thunder', 0, 5, -8)], 'b09_s003': [('storm_drain', 0, 6, -10)], 'b09_s008': [('strong_wind', 0, 4, -14)],
 'b09_s016': [('splashing_water', 0, 2.5, -14)], 'b09_s024': [('water_splashing', 0, 1.5, -12)],
 'b10_s002': [('dog_whining', .2, 2, -14)], 'b10_s004': [('storm_drain', 0, 4, -18)], 'b10_s030': [('large_bubbles', 0, 2, -10), ('water_splashing', 0, 1, -14)],
 'b10_s031': [('large_bubbles', 0, 3, -18)],
 'b11_s002': [('breathing_mouth', 0, 4, -10)], 'b11_s008': [('water_bubbling', .6, 1.5, -14)], 'b11_s009': [('zipper', .2, 1.5, -10)],
 'b11_s033': [('dog_whining', .2, 2, -14)], 'b11_s043': [('breathing_mouth', 0, 4, -12)], 'b11_s047': [('breathing_mouth', 0, 4, -14)],
 'b11_s048': [('splashing_water', .8, 1.5, -10)],
 'b12_s001': [('large_bubbles', 0, 3, -14)], 'b12_s003': [('large_bubbles', 0, 2, -20)], 'b12_s005': [('rock_scraping', 0, 1.5, -16)],
 'b12_s007': [('large_bubbles', 0, 2, -20)], 'b12_s016': [('large_bubbles', 0, 2, -20)], 'b12_s022': [('rock_scraping', 0, 1.2, -20)],
 'b12_s026': [('large_bubbles', 0, 2, -18)], 'b12_s030': [('water_splashing', .3, 2, -8)], 'b12_s031': [('breathing_mouth', 0, 3, -8)],
 'b12_s033': [('small_stream', 0, 4, -20)], 'b12_s042': [('gravel_steps', 0, 3, -16)], 'b12_s044': [('pen_writing', .3, 2, -12)],
 'b12_s045': [('pen_writing', .6, 1.5, -12)], 'b12_s050': [('distant_thunder', 0, 4, -14)],
}
GENERIC = {'hud_tick': ('beep_short', .05, .4, -24), 'choice_card_thud': ('metal_thud', .05, 1, -17), 'typewriter_stamp': ('keyboard_typing', .1, .5, -19)}
# ambience beds: (file in audio/amb, first scene id, last scene id, gain_db)
BEDS = [  # files arrive from the owner (YouTube Audio Library ambience); missing ones are skipped
 ('cave_room', 'b01_s001', 'b01_s010', -26), ('outdoor_day', 'b02_s002', 'b02_s020', -24),
 ('cave_room', 'b02_s021', 'b02_s048', -24), ('underground_river', 'b03_s001', 'b03_s044', -22),
 ('cave_room', 'b04_s001', 'b11_s048', -26), ('underwater', 'b12_s001', 'b12_s029', -20),
 ('cave_room', 'b12_s030', 'b12_s036', -26), ('outdoor_day', 'b12_s037', 'b12_s049', -24),
]

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2)
cache = {}; REF = -14
def clip(name, folder='sfx'):
    k = (folder, name)
    if k not in cache:
        x = load(f'{A}/{folder}/{name}.mp3'); w = int(.05 * SR)
        r = np.sqrt(np.mean(x[:len(x) // w * w].reshape(-1, w, 2) ** 2, axis=(1, 2))) + 1e-9
        loud = np.percentile(r, 90); on = np.argmax(r > loud * .1)       # trim leading silence
        x = x[on * w:] * (10 ** (REF / 20) / loud)                          # loud part -> REF dBFS RMS
        cache[k] = np.clip(x, -1, 1).astype(np.float32)
    return cache[k]
N = int(TOTAL * SR) + SR
fx = np.zeros((N, 2), np.float32)
def place(buf, src, at, dur, db, fade=.12):
    n = min(int(dur * SR), len(src)); a = int(at * SR)
    if n <= 0 or a >= len(buf): return
    n = min(n, len(buf) - a); seg = src[:n].copy() * (10 ** (db / 20))
    f = min(int(fade * SR), n // 2); ramp = np.linspace(0, 1, f, dtype=np.float32)[:, None]
    seg[:f] *= ramp; seg[n - f:] *= ramp[::-1]; buf[a:a + n] += seg
cnt = 0
for s in S:
    t0, d = start[s['id']]
    for name, off, dur, db in CUES.get(s['id'], []):
        place(fx, clip(name), t0 + off, dur, db); cnt += 1
    for g in s.get('sfx', []):
        if g in GENERIC:
            name, off, dur, db = GENERIC[g]; place(fx, clip(name), t0 + off, dur, db); cnt += 1
for name, a, b, db in BEDS:
    p = f'{A}/amb/{name}.mp3'
    if not os.path.exists(p): print('skip bed', name); continue
    src = clip(name, 'amb'); t0 = start[a][0]; t1 = start[b][0] + start[b][1]; L = t1 - t0
    reps = int(np.ceil(L * SR / len(src))) + 1
    place(fx, np.tile(src, (reps, 1)), t0, L, db, fade=1.5); cnt += 1
print('cues placed', cnt)
voice = load(f'{V}/voice/V1_narration_full.opus')
M = max(len(voice), N); mix = np.zeros((M, 2), np.float32); mix[:len(voice)] += voice; mix[:N] += fx
raw = '/tmp/v1_mix_raw.wav'
fxl = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=fx.tobytes(), capture_output=True).stderr.decode()
print('fx only', [l.strip() for l in fxl.splitlines() if l.strip().startswith('I:')][-1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-af', 'alimiter=limit=0.5:level=false', raw], input=mix.tobytes(), check=True)
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
js = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', '48000', '-c:a', 'libopus', '-b:a', '160k', f'{A}/V1_mix.opus'], check=True)
chk = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{A}/V1_mix.opus', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
c = json.loads(chk[chk.rindex('{'):chk.rindex('}') + 1]); print('final LUFS', c['input_i'], 'TP', c['input_tp'])
