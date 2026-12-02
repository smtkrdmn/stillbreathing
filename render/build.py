#!/usr/bin/env python3
"""Build one self-contained HTML renderer for a video.
usage: python3 render/build.py videos/V1_flooding_cave  ->  out/<video>.html
Order: render/lib/head.html, render/lib/hero.js, timeline (from scenes/v002_scenes_timed.json),
<video>/render/*.js in the order listed in <video>/render/ORDER, then master.js."""
import json, os, re, sys
vid = sys.argv[1].rstrip('/'); name = os.path.basename(vid)
S = json.load(open(f'{vid}/scenes/v002_scenes_timed.json'))['scenes']
STOP = set('THE A AN AND OF TO IN ON AT IS IT ITS IT\'S YOU YOUR YOU\'RE FOR WITH THAT THIS BUT OR AS BY FROM ONE TWO NO NOT SO THEN JUST ARE BE WAS'.split())
def autocap(s):
    text = ' '.join(s['caption']['chunks']).upper()
    text = re.sub(r'\s+', ' ', text).strip()
    words = text.split(' ')
    keys = [w for w in words if re.search(r'\d', w)][:2]
    if not keys:
        cand = [w for w in words if w.strip('.,:!?') not in STOP and len(w.strip('.,:!?')) > 3]
        if cand: keys = [max(cand, key=lambda w: len(w.strip('.,:!?')))]
    return {'text': text if text.endswith(('.', '?', '!')) else text + '.', 'keys': keys}
tl = []; t = 0.0
for s in S:
    tl.append({'id': s['id'], 'beat': s['beat'], 'shot': s['shot'], 'set': s['set'], 'start': round(t, 3), 'dur': s['duration_sec'],
               'speech': s['audio']['speech'], 'narration': s['narration'], 'cap': autocap(s),
               'hud': s.get('hud', {})})
    t += s['duration_sec']
R = f'{vid}/render'
order = [l.strip() for l in open(f'{R}/ORDER') if l.strip() and not l.startswith('#')]
parts = [open('render/lib/head.html').read(), '<script>', open('render/lib/hero.js').read(),
         'const TL=' + json.dumps(tl) + ';\nconst SCN=[];const IDX={};TL.forEach((s,i)=>IDX[s.id]=i);\nfunction SHOT(id,fn){if(!(id in IDX))throw new Error("unknown scene "+id);SCN[IDX[id]]=fn}']
parts += [open(f'{R}/{f}').read() for f in order]
parts += [open(f'{R}/master.js').read(), '</script></body></html>']
os.makedirs('out', exist_ok=True)
open(f'out/{name}.html', 'w').write('\n'.join(parts))
print(f'out/{name}.html', f'{t:.2f}s', f'{len(tl)} scenes', f'{round(t*30)} frames')
