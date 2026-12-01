# Stage 6: per-beat Kokoro voiceover + line timings
import json, re, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
SC='/mnt/project-files/videos/V1_flooding_cave/scenes/v001_scenes.json'
OUT='/tmp/claude-0/s/voice/out'
d=json.load(open(SC)); S=d['scenes']
k=Kokoro('/tmp/claude-0/s/voice/kokoro-v1.0.onnx','/tmp/claude-0/s/voice/voices-v1.0.bin')
GAP, QGAP, BGAP = 0.30, 0.75, 0.9
def is_question(t):
    w=t.split(); return len(w)<=5 and re.search(r'\b(or)\b',t,re.I) and not t.endswith(',')
beats=[]; 
for s in S:
    if not beats or beats[-1][0]!=s['beat']: beats.append((s['beat'],[]))
    beats[-1][1].append(s)
timing=[]
for bi,(bname,sc) in enumerate(beats):
    parts=[]; t=0.0; sr=24000
    for j,s in enumerate(sc):
        a,sr=k.create(s['tts_text'],voice='am_michael',speed=0.93,lang='en-us')
        # trim leading/trailing near-silence
        nz=np.where(np.abs(a)>0.004)[0]
        a=a[max(0,nz[0]-240):min(len(a),nz[-1]+1200)] if len(nz) else a
        dur=len(a)/sr
        gap=BGAP if j==len(sc)-1 else (QGAP if is_question(s['tts_text']) else GAP)
        parts+=[a,np.zeros(int(sr*gap),dtype=np.float32)]
        timing.append({'id':s['id'],'beat':bname,'start':round(t,3),'speech':round(dur,3),'gap':gap,'scene_sec':round(dur+gap,3),'tts_text':s['tts_text']})
        t+=dur+gap
    wav=np.concatenate(parts); code=bname.split()[0]
    sf.write(f'{OUT}/{code}.wav',wav,sr); print(code,f'{len(wav)/sr:.1f}s',flush=True)
json.dump(timing,open(f'{OUT}/timing.json','w'),indent=1)
