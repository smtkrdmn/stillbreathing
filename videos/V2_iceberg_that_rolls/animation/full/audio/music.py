# Original synthesized score: slow drone pad, one chord per beat, tension rises toward the roll.
import numpy as np, json, wave
SR=48000;DUR=841.75;N=int(SR*DUR)
T=json.load(open('../timeline.json'));beats=sorted(T['beats'].items(),key=lambda kv:kv[1])
D2=73.42
CH={'B01':[1,1.5,2.4,3],'B02':[1,1.5,2,3],'B03':[1,1.2,1.5,2],'B04':[1,1.2,1.5,2.4],'B05':[1,1.5,1.79,2.25],'B06':[1,1.5,2,2.5],
    'B07':[1,1.06,1.5,2.12],'B08':[1,1.2,1.6,2],'B09':[1,1.5,1.89,2.25],'B10':[1,1.06,1.42,2.12],'B11':[1,1.5,2,3]}
LV={'B01':.8,'B02':.55,'B03':.6,'B04':.65,'B05':.7,'B06':.55,'B07':.85,'B08':.65,'B09':.7,'B10':.95,'B11':.8}
out=np.zeros(N,np.float32)
starts=[b[1] for b in beats]+[DUR]
for k,(B,t0) in enumerate(beats):
    t1=starts[k+1];i0=max(0,int((t0-2)*SR));i1=min(N,int((t1+2)*SR));t=np.arange(i0,i1)/SR
    fade=np.clip((t-(t0-2))/4,0,1)*np.clip(((t1+2)-t)/4,0,1)
    s=np.zeros_like(t)
    for j,r in enumerate(CH[B]):
        f=D2*r;det=1+0.0025*(j+1)
        s+=(np.sin(2*np.pi*f*t)+0.7*np.sin(2*np.pi*f*det*t+j))*(0.6+0.4*np.sin(2*np.pi*(0.05+0.02*j)*t+j))/(1+j*.5)
    if B in('B07','B10','B11'):  # heartbeat pulse
        ph=(t*1.1)%1;s+=1.4*np.sin(2*np.pi*48*t)*np.exp(-ph*12)+0.9*np.sin(2*np.pi*48*t)*np.exp(-((ph-.22)%1)*12)
    out[i0:i1]+=(s*fade*LV[B]*0.06).astype(np.float32)
# final roll and bookend: open the chord up
w=wave.open('music.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close();print('music done')
