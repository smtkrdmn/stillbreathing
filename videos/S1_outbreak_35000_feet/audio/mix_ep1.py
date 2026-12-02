#!/usr/bin/env python3
"""S1 EP1 audio mix: Kokoro narration + SFX cues + cabin hum -> EP01_mix.wav at -14 LUFS, -1.5 dBTP.
SFX files in audio/sfx come from the YouTube Audio Library (same set as V1, owner-downloaded).
Synth cues (chime, heartbeat, whoosh, sizzle, hum) are generated here in code (no license needed).
usage: python3 mix_ep1.py <narration.wav> <out.wav>"""
import sys, os, subprocess, numpy as np
SR = 48000; D = os.path.dirname(os.path.abspath(__file__))
VO, OUT = sys.argv[1], sys.argv[2]
# scene starts (line ids as in EP01_anim_v03)
ST = {1:0,2:4.353,3:7.631,4:11.996,5:13.378,6:15.799,7:19.805,8:22.738,9:25.382,10:27.83,11:31.558,12:32.911,13:36.916,15:40.558,16:44.379,17:46.224,18:47.672,19:52.055,20:56.04,21:59.045,23:61.634,24:63.466}
TOTAL = 67.87
def load(path):
    raw = subprocess.run(['ffmpeg','-v','error','-i',path,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2)
cache = {}
def clip(name, lp=None, rate=1.0):
    k=(name,lp,rate)
    if k not in cache:
        x = load(f'{D}/sfx/{name}.mp3'); w=int(.05*SR)
        r = np.sqrt(np.mean(x[:len(x)//w*w].reshape(-1,w,2)**2,axis=(1,2)))+1e-9
        loud=np.percentile(r,90); on=np.argmax(r>loud*.1); x=x[on*w:]*(10**(-14/20)/loud)
        if rate!=1.0: idx=np.arange(0,len(x)-1,rate); x=np.stack([np.interp(idx,np.arange(len(x)),x[:,c]) for c in (0,1)],1)
        if lp:  # one-pole low-pass (muffle)
            a=np.exp(-2*np.pi*lp/SR); y=np.zeros_like(x); acc=np.zeros(2)
            for i in range(len(x)): acc=a*acc+(1-a)*x[i]; y[i]=acc
            x=y*1.6
        cache[k]=np.clip(x,-1,1).astype(np.float32)
    return cache[k]
N=int((TOTAL+1)*SR); fx=np.zeros((N,2),np.float32)
def place(src, at, dur, db, fade=.08):
    a=int(at*SR); n=min(int(dur*SR),len(src),N-a)
    if n<=0: return
    seg=src[:n].copy()*(10**(db/20)); f=min(int(fade*SR),n//2); r=np.linspace(0,1,f,dtype=np.float32)[:,None]
    seg[:f]*=r; seg[n-f:]*=r[::-1]; fx[a:a+n]+=seg
t=lambda s: np.arange(int(s*SR))/SR
st=lambda m: np.stack([m,m],1).astype(np.float32)
def chime():   # two-tone cabin chime
    out=np.zeros(int(1.6*SR))
    for i,f in enumerate([988,784]):
        tt=t(1.2); s=(np.sin(2*np.pi*f*tt)+.3*np.sin(2*np.pi*2*f*tt))*np.exp(-tt*3.2); a=int(i*.35*SR); out[a:a+len(s)]+=s
    return st(out/np.max(np.abs(out))*.5)
def heartbeat(bpm, sec):
    out=np.zeros(int(sec*SR)); per=60/bpm
    for k in range(int(sec/per)+1):
        for off,amp in [(0,1),(.18,.7)]:
            a=int((k*per+off)*SR); tt=t(.18); s=np.sin(2*np.pi*55*tt)*np.exp(-tt*28)*amp
            if a+len(s)<len(out): out[a:a+len(s)]+=s
    return st(out*.8)
def whoosh(sec=.6):
    rng=np.random.default_rng(3); n=rng.standard_normal(int(sec*SR)); tt=t(sec)
    env=np.sin(np.pi*tt/sec)**2; y=np.zeros_like(n); acc=0.0
    for i in range(len(n)):
        fc=300+2500*env[i]; a=np.exp(-2*np.pi*fc/SR); acc=a*acc+(1-a)*n[i]; y[i]=acc
    return st(y*env/np.max(np.abs(y))*.6)
def sizzle(sec):
    rng=np.random.default_rng(9); n=rng.standard_normal(int(sec*SR))
    hp=n-np.concatenate([[0],n[:-1]])  # crude high-pass
    crack=(rng.random(len(n))>.9993)*rng.standard_normal(len(n))*6
    return st((hp*.08+crack)*.5)
def hum(sec):
    rng=np.random.default_rng(7); n=rng.standard_normal(int(sec*SR)); y=np.zeros_like(n); acc=0.0; a=np.exp(-2*np.pi*220/SR)
    for i in range(len(n)): acc=a*acc+(1-a)*n[i]; y[i]=acc
    y=y/np.max(np.abs(y)); tt=t(sec); y+= .15*np.sin(2*np.pi*118*tt)
    return st(y*.5)
C={'chime':chime(),'hb70':heartbeat(70,12),'hb100':heartbeat(100,12),'whoosh':whoosh(),'sizzle':sizzle(6)}
cues=[
 # (time, source, dur, dB)
 (ST[1]+.05,clip('light_switch'),.5,-20),(ST[1]+.35,C['chime'],1.6,-14),(ST[1]+.25,clip('beep_short'),.4,-26),
 (ST[1]+1.6,C['sizzle'],2.8,-20),(ST[2],C['sizzle'],3.3,-16),(ST[2]+.4,clip('breathing_mouth',rate=1.25),2.8,-22),
 (ST[3]+.4,clip('plastic_crumpling'),.8,-22),(ST[3]+1.9,clip('metal_thud'),1.2,-9),(ST[3]+2.0,clip('click_continuous',lp=2500),1.6,-20),
 (ST[4],C['whoosh'],.6,-16),(ST[4]+.35,clip('gravel_steps',lp=700,rate=1.4),4.4,-12),(ST[5]+.2,C['hb100'],8.5,-14),
 (ST[6]+.3,clip('gravel_steps',lp=700,rate=1.2),2.6,-18),(ST[6]+2.8,clip('plastic_crumpling'),1.0,-18),
 (ST[7]+.2,clip('beep_short'),.4,-24),(ST[8],clip('gravel_steps',lp=700,rate=1.5),1.15,-10),(ST[8]+1.12,clip('metal_thud'),1.0,-16),
 (ST[9],clip('breathing_mouth',rate=1.3),2.5,-10),(ST[10]+.1,clip('click_continuous'),3.4,-20),(ST[10]+.3,clip('small_stream'),3.2,-24),
 (ST[11],clip('breathing_mouth',rate=1.35),1.4,-12),(ST[12]+.9,clip('keyboard_typing'),.7,-20),
 (ST[13],clip('strong_wind',lp=900),3.6,-20),(ST[13]+.9,clip('keyboard_typing'),.6,-20),(ST[13]+.3,clip('beep_short'),.4,-26),
 (ST[15],clip('breathing_mouth',rate=1.6),3.8,-17),(ST[16],clip('breathing_mouth',rate=1.4),1.85,-10),
 (ST[17],C['sizzle'],1.5,-14),(ST[17],C['hb100'],1.5,-11),(ST[18]+1.6,clip('light_switch'),.5,-16),(ST[18]+1.6,clip('keyboard_typing'),.6,-20),
 (ST[19]+.6,clip('keyboard_typing'),.6,-20),(ST[19]+1.8,clip('click_continuous'),.35,-12),(ST[20],C['hb70'],5.5,-16),(ST[20]+.3,clip('breathing_mouth',rate=1.4),2.6,-24),
 (ST[21]+.15,C['whoosh'],.6,-18),(ST[23],clip('metal_thud'),1.2,-12),(ST[23]+.12,C['whoosh'],.6,-16),(ST[24],clip('beep_short'),.4,-20),
]
FX_GAIN=-8  # owner 2026-12-02: SFX too loud, all cues down 8 dB
for at,src,dur,db in cues: place(src,at,dur,db+FX_GAIN)
bed=hum(TOTAL+1)[:N]*(10**(-30/20)); bed[:int(.4*SR)]*=np.linspace(0,1,int(.4*SR))[:,None]; bed[-int(1.6*SR):]*=np.linspace(1,0,int(1.6*SR))[:,None]
vo=load(VO); vo=np.pad(vo,((0,max(0,N-len(vo))),(0,0)))[:N]
mix=(vo+fx+bed).astype(np.float32)
tmp=OUT+'.raw.wav'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',tmp],input=mix.tobytes(),check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar',str(SR),OUT],check=True); os.remove(tmp)
print('cues',len(cues))
