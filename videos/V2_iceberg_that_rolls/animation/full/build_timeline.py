# timeline.json/js from the timed scene JSON: global start per scene, caption timing per audio line
import json,sys
src='/home/claude/stillbreathing/videos/V2_iceberg_that_rolls/scenes/v002_scenes_timed.json'
d=json.load(open(src))['scenes'];acc=0;off={};SC=[];CAPS=[];seen=set()
for s in d:
  b=s['audio']['beat_file']
  if b not in off: off[b]=acc
  g0=acc;acc+=s['duration_sec']
  SC.append({'id':s['id'],'beat':s['beat'][:3],'g0':round(g0,3),'dur':round(s['duration_sec'],3),'shot':s['shot'],'hud':s['hud'],'nar':s['narration']})
  key=(b,s['audio']['start'])
  if s['narration'] and key not in seen and s['caption']['chunks']:
    seen.add(key);CAPS.append({'t0':round(off[b]+s['audio']['start'],3),'sp':s['audio']['speech'],'ch':s['caption']['chunks'],'hi':s['caption']['highlight']})
T={'dur':round(acc,3),'beats':{k[:3]:round(v,3) for k,v in off.items()},'SC':SC,'CAPS':CAPS}
json.dump(T,open('timeline.json','w'))
open('timeline.js','w').write('const TL='+json.dumps(T)+';const SC=TL.SC,CAPS=TL.CAPS;\n')
print(T['dur'],T['beats'],len(SC),len(CAPS))
