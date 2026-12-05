#!/bin/bash
# usage: chk.sh B times(comma) out.png
B=$1; mkdir -p chk_$B; rm -f chk_$B/*.png
NODE_PATH=/opt/node22/lib/node_modules node cap.js $PWD/page_$B.html $PWD/chk_$B --check $2
python3 - "$B" "$2" "$3" <<'PY'
import sys
from PIL import Image,ImageDraw
B,ts,out=sys.argv[1],sys.argv[2].split(','),sys.argv[3]
fix=lambda t:t[:-2] if t.endswith('.0') else t
ims=[Image.open(f'chk_{B}/chk_{fix(t)}.png').resize((480,270)) for t in ts]
cols=4;rows=(len(ims)+cols-1)//cols;S=Image.new('RGB',(cols*480,rows*270))
for i,im in enumerate(ims):
  d=ImageDraw.Draw(im);d.text((6,4),ts[i],fill=(255,0,0));S.paste(im,((i%cols)*480,(i//cols)*270))
S.save(out)
PY
