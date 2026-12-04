import json, re, numpy as np, soundfile as sf, copy
O='/tmp/claude-0/-home-claude/103b2599-0a9a-50a8-a666-cca7df11f280/scratchpad/voice/out'; SC='/home/claude/stillbreathing/videos/V2_iceberg_that_rolls/scenes/v002_scenes.json'
T=json.load(open(f'{O}/timing.json')); d=json.load(open(SC)); S={s['id']:s for s in d['scenes']}
sr=24000; GAP,QGAP,BGAP=0.30,0.75,1.5
QS={'Be seen, or be safe.','Send or warm.','Fire or wait.','Stove or pond.','Stay or cross.','Hold or run.','Wait or edge.'}
def isq(t): return t in QS
cache={}
new=[]; beats={}; 
for i,x in enumerate(T):
    code=x['beat'].split()[0]
    if code not in cache: cache[code]=sf.read(f'{O}/{code}.wav')[0].astype(np.float32)
    a=cache[code][int(x['start']*sr):int((x['start']+x['speech'])*sr)]
    last = i==len(T)-1 or T[i+1]['beat']!=x['beat']
    x['gap']=BGAP if last else (QGAP if isq(x['tts_text']) else GAP)
    beats.setdefault(code,[]).append((x,a))
scenes=[]; srt=[]; full=[]; t_glob=0.0; n=0
def ts(t): h=int(t//3600); m=int(t%3600//60); s=t%60; return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)) % 1000:03d}'
for code,items in beats.items():
    parts=[]; tb=0.0
    for x,a in items:
        parts+=[a,np.zeros(int(sr*x['gap']),dtype=np.float32)]
        sp=len(a)/sr; tot=sp+x['gap']; s=copy.deepcopy(S[x['id']])
        s['audio']={'beat_file':f'{code}.wav','start':round(tb,3),'speech':round(sp,3)}
        if tot>5.0:  # split at word boundary nearest the middle (char-proportional)
            w=s['narration'].split(); half=len(s['narration'])/2; c=0
            for wi,ww in enumerate(w):
                c+=len(ww)+1
                if c>=half: break
            frac=c/len(s['narration']); A=copy.deepcopy(s); B=copy.deepcopy(s)
            A['id']+='a'; B['id']+='b'; A['narration']=' '.join(w[:wi+1]); B['narration']=' '.join(w[wi+1:])
            A['duration_sec']=round(sp*frac,3); B['duration_sec']=round(tot-sp*frac,3); B['transition_in']='cut'
            B['camera']={'move':'push_in','amount':0.04}; B['shot']='CU' if s['shot']!='CU' else 'MED'
            parts_sc=[A,B]
        else:
            s['duration_sec']=round(tot,3); parts_sc=[s]
        st=t_glob
        for p in parts_sc:
            p.pop('target_sec',None); scenes.append(p)
        n+=1; srt.append(f"{n}\n{ts(t_glob)} --> {ts(t_glob+sp)}\n{s['narration']}\n")
        t_glob+=tot; tb+=tot
    w=np.concatenate(parts); sf.write(f'{O}/{code}.wav',w,sr); full.append(w)
sf.write(f'{O}/full_raw.wav',np.concatenate(full),sr)
d2=copy.deepcopy(d); d2['scenes']=scenes; d2['voice']={'engine':'Kokoro-82M (kokoro-onnx v1.0, Apache-2.0)','voice':'am_michael','speed':0.93,'gaps':{'line':GAP,'decision_question':QGAP,'beat_end':BGAP}}
json.dump(d2,open(f'{O}/v002_scenes_timed.json','w'),indent=1)
open(f'{O}/V2_narration.srt','w').write('\n'.join(srt))
D=[s['duration_sec'] for s in scenes]
print(f'runtime {sum(D)/60:.2f} min ({sum(D):.1f}s), scenes {len(D)}, avg {sum(D)/len(D):.2f}, max {max(D):.2f}, min {min(D):.2f}')
print('questions:',[x['tts_text'] for c in beats for x,_ in beats[c] if x['gap']==QGAP])
