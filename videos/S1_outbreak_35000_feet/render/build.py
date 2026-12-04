#!/usr/bin/env python3
"""Build the self-contained 1080x1920 HTML renderer for the S1 episode named in render/EPISODE (default ep1.js) (Outbreak at 35,000 Feet).
usage: python3 videos/S1_outbreak_35000_feet/render/build.py videos/S1_outbreak_35000_feet -> out/S1_outbreak_35000_feet.html
Same output line as render/build.py so the shared render workflow can use it."""
import os, re, sys
vid = sys.argv[1].rstrip('/'); name = os.path.basename(vid); R = f'{vid}/render'
rig = open(f'{R}/rig.js').read(); epf = open(f'{R}/EPISODE').read().strip() if os.path.exists(f'{R}/EPISODE') else 'ep1.js'
ep = open(f'{R}/{epf}').read()
head = ('<!DOCTYPE html><html><head><meta charset="utf-8"><title>S1</title>'
        '<link href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@800&family=IBM+Plex+Mono:wght@600&family=Special+Elite&display=swap" rel="stylesheet">'
        '<style>html,body{margin:0;background:#000}#st{width:1080px;height:1920px;overflow:hidden}</style></head><body><div id="st"></div><script>')
os.makedirs('out', exist_ok=True)
open(f'out/{name}.html', 'w').write(head + rig + '\n' + ep + '\nrender(0);</script></body></html>')
m = re.findall(r'\[(\d+),([\d.]+),([\d.]+)\]\];', ep)[0]; dur = float(m[1]) + float(m[2])
n = len(re.findall(r'\[\d+,[\d.]+,[\d.]+\]', ep.split('const TXT')[0]))
print(f'out/{name}.html', f'{dur:.2f}s', f'{n} scenes', f'{round(dur*30)} frames')
