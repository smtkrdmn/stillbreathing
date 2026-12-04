# Synthesized sound design for V2 (no library: every sound is generated here, so no license is needed).
import numpy as np, subprocess, json, wave, os
SR=48000; DUR=841.75; N=int(SR*DUR)
os.chdir(os.path.dirname(os.path.abspath(__file__)))
T=json.load(open('../timeline.json')); SC={s['id']:s for s in T['SC']}
g=lambda i,o=0: SC[i]['g0']+o
def ff(name,lavfi,filt,d):
    p=f'lib_{name}.wav'
    if not os.path.exists(p):
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i',lavfi,'-af',filt+',aformat=sample_rates=48000:channel_layouts=mono','-t',str(d),p],check=True)
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;return a
L={}
L['crack']=ff('crack','anoisesrc=d=0.5:c=white:a=1:r=48000','highpass=f=900,afade=t=out:st=0.02:d=0.3,volume=2.2',0.5)
L['thump']=ff('thump','aevalsrc=0.9*sin(2*PI*(60-30*t)*t)*exp(-9*t):s=48000:d=0.6','volume=1',0.6)
L['roar']=ff('roar','anoisesrc=d=4:c=brown:a=1:r=48000','lowpass=f=160,afade=t=in:d=0.5,afade=t=out:st=2.2:d=1.8,volume=7',4)
L['roarlong']=ff('roarlong','anoisesrc=d=10:c=brown:a=1:r=48000','lowpass=f=140,afade=t=in:d=1.5,afade=t=out:st=6:d=4,volume=8',10)
L['groan']=ff('groan','aevalsrc=0.6*sin(2*PI*(42+9*sin(2*PI*0.45*t))*t)*(0.55+0.45*sin(PI*t/2.6))+0.25*sin(2*PI*(85+14*sin(2*PI*0.3*t))*t)*sin(PI*t/2.6):s=48000:d=2.6','lowpass=f=300,afade=t=in:d=0.4,afade=t=out:st=1.8:d=0.8,volume=1.6',2.6)
L['splash']=ff('splash','anoisesrc=d=1.6:c=pink:a=1:r=48000','bandpass=f=900:width_type=o:w=2.5,afade=t=in:d=0.02,afade=t=out:st=0.1:d=1.4,volume=3',1.6)
L['bigsplash']=ff('bigsplash','anoisesrc=d=3:c=pink:a=1:r=48000','lowpass=f=1800,afade=t=in:d=0.05,afade=t=out:st=0.3:d=2.6,volume=4',3)
L['whistle']=ff('whistle','aevalsrc=0.5*sin(2*PI*(2900+60*sin(2*PI*30*t))*t):s=48000:d=0.32','afade=t=in:d=0.02,afade=t=out:st=0.26:d=0.06',0.32)
L['horn']=ff('horn','aevalsrc=0.35*(sin(2*PI*116*t)+0.6*sin(2*PI*232*t)+0.4*sin(2*PI*348*t)+0.2*sin(2*PI*464*t)):s=48000:d=1.6','afade=t=in:d=0.08,afade=t=out:st=1.3:d=0.3,lowpass=f=1500,volume=1.2',1.6)
L['bang']=ff('bang','aevalsrc=0.5*(sin(2*PI*523*t)+0.7*sin(2*PI*1247*t)+0.5*sin(2*PI*2210*t)+0.4*sin(2*PI*3170*t))*exp(-11*t):s=48000:d=0.5','volume=1',0.5)
L['tick']=ff('tick','aevalsrc=0.4*sin(2*PI*1320*t)*exp(-40*t):s=48000:d=0.12','volume=1',0.12)
L['whoosh']=ff('whoosh','anoisesrc=d=0.7:c=pink:a=1:r=48000','bandpass=f=1400:width_type=o:w=1.5,afade=t=in:d=0.3,afade=t=out:st=0.35:d=0.35,volume=1.6',0.7)
L['hit']=ff('hit','aevalsrc=0.8*sin(2*PI*(55-20*t)*t)*exp(-4*t):s=48000:d=1.2','volume=1.1',1.2)
L['hiss']=ff('hiss','anoisesrc=d=3:c=white:a=1:r=48000','highpass=f=2500,lowpass=f=7000,afade=t=in:d=0.1,afade=t=out:st=2:d=1,volume=0.7',3)
L['pop']=ff('pop','anoisesrc=d=0.2:c=white:a=1:r=48000','lowpass=f=2000,afade=t=out:d=0.18,volume=2.2',0.2)
L['rip']=ff('rip','anoisesrc=d=0.6:c=white:a=1:r=48000','bandpass=f=2400:width_type=o:w=1,tremolo=f=38:d=0.9,afade=t=out:st=0.3:d=0.3,volume=1.6',0.6)
L['snuff']=ff('snuff','anoisesrc=d=0.35:c=pink:a=1:r=48000','bandpass=f=350:width_type=o:w=1,afade=t=in:d=0.05,afade=t=out:st=0.1:d=0.25,volume=2.4',0.35)
L['pour']=ff('pour','anoisesrc=d=2.5:c=pink:a=1:r=48000','bandpass=f=1200:width_type=o:w=2,tremolo=f=7:d=0.6,afade=t=out:st=1:d=1.5,volume=1.4',2.5)
L['radio']=ff('radio','anoisesrc=d=0.8:c=white:a=1:r=48000','bandpass=f=1800:width_type=o:w=1,tremolo=f=13:d=0.8,afade=t=out:st=0.5:d=0.3,volume=0.9',0.8)
out=np.zeros(N,np.float32)
def put(k,t,gain=1.0):
    a=L[k];i=int(t*SR);j=min(N,i+len(a));out[i:j]+=a[:j-i]*gain
# ---- UI layer: day stamps, choice cards, ledger and gauge changes ----
prev=None
for s in T['SC']:
    h=s['hud']
    if prev and h.get('stamp')!=prev['hud'].get('stamp'): put('whoosh',s['g0'],.5)
    if s['shot']=='CHOICE': put('hit',s['g0'],.6)
    if prev and h.get('ledger')!=prev['hud'].get('ledger') and prev['hud'].get('ledger'): put('tick',s['g0'],.5); put('tick',s['g0']+.09,.4)
    if prev and h.get('tip_gauge')!=prev['hud'].get('tip_gauge'): put('tick',s['g0']+.2,.35)
    prev=s
# ---- story layer ----
for t in [g('b02_s025',1.0),g('b02_s026',.2),g('b05_s021',1.2),g('b10_s019',0)]:
    for grp in range(3):
        for k in range(3): put('whistle',t+grp*1.15+k*.36,.35)
put('hit',g('b02_s030'),.3)
put('crack',g('b03_s026',1.4),.5);put('groan',g('b03_s026',.2),.5);put('bigsplash',g('b03_s027',.6),.45);put('splash',g('b03_s028',.5),.3)
put('pop',g('b05_s016',.15),.8);put('hiss',g('b05_s016',.2),.5)
put('crack',g('b07_s002',.15),1.0);put('thump',g('b07_s002',.15),.8);put('roar',g('b07_s002',1.4),.9);put('bigsplash',g('b07_s003',2.5),.8);put('roarlong',g('b07_s004',0),.4)
put('groan',g('b07_s005',.1),.6);put('crack',g('b07_s010',.4),.35);put('groan',g('b07_s022',.2),.7);put('crack',g('b07_s022',.5),.45)
put('splash',g('b08_s005',0),.35);put('pour',g('b08_s005',.2),.5);put('snuff',g('b08_s006',1.4),.5);put('snuff',g('b08_s006',1.9),.4);put('snuff',g('b08_s016',3.0),.4)
for k in range(6): put('bang',g('b08_s016',.3+k*.62),.55)
put('rip',g('b08_s018',.6),.6);put('rip',g('b08_s018',1.4),.5);put('splash',g('b08_s021',2.0),.4)
for i,o in [('b08_s033',.6),('b08_s034',0),('b08_s035',.3),('b08_s036',.2),('b08_s038',.1),('b08_s038',1.1),('b08_s039',.2)]: put('groan',g(i,o),.55)
put('thump',g('b09_s013',.8),.5);put('radio',g('b09_s016',0),.6);put('radio',g('b10_s006',.4),.6)
put('groan',g('b10_s003',.1),.75);put('groan',g('b10_s004',.3),.8);put('roar',g('b10_s005',0),.35)
put('horn',g('b10_s020',.3),.55);put('horn',g('b10_s020',1.9),.45);put('crack',g('b10_s023',.5),.6);put('groan',g('b10_s023',.8),.7)
put('thump',g('b11_s001',2.3),.6);put('groan',g('b11_s002',.4),.6);put('crack',g('b11_s007',.5),.6);put('bigsplash',g('b11_s007',1.6),.7)
put('splash',g('b11_s015',1.2),.5);put('pop',g('b11_s021',.5),.7);put('hiss',g('b11_s021',.6),.6);put('hiss',g('b11_s021',2.6),.4)
put('roarlong',g('b11_s022',0),.9);put('bigsplash',g('b11_s023',.8),.7);put('roar',g('b11_s024',0),.5)
w=wave.open('sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close()
# ---- bed automation (rotor, engine, underwater, wind) as ffmpeg volume expressions ----
def env(points):  # piecewise-linear volume expression from (t,v) points
    e='0'
    for (t0,v0),(t1,v1) in zip(points,points[1:]):
        e=f"if(between(t,{t0:.2f},{t1:.2f}),{v0}+({v1}-{v0})*(t-{t0:.2f})/{max(.01,t1-t0):.2f},{e})"
    return e
B={'rotor':[(0,0),(29.4,0),(31,1),(38.3,1),(44,0.15),(46,0),(g('b02_s030'),0),(g('b02_s030',.5),.9),(g('b02_s031',3),0),(g('b09_s003',.8),0),(g('b09_s004',.5),.5),(g('b09_s009'),1),(g('b09_s016'),.7),(g('b09_s024'),.6),(g('b09_s024',3),0),(DUR,0)],
 'engine':[(0,0),(g('b05_s003',.3),0),(g('b05_s003',1),.35),(g('b05_s013'),.4),(g('b05_s022'),.8),(g('b05_s024',2),0),(g('b10_s002'),0),(g('b10_s002',.5),.3),(g('b10_s004'),0),(g('b10_s020'),0),(g('b10_s020',.5),.4),(g('b11_s001'),.8),(g('b11_s008'),.6),(g('b11_s016'),.6),(g('b11_s028'),0),(DUR,0)],
 'under':[(0,0),(g('b11_s008',.0),0),(g('b11_s008',.2),1),(g('b11_s015',1),1),(g('b11_s015',1.4),0),(DUR,0)],
 'wind':[(0,.5),(g('b03_s001'),.8),(g('b05_s001'),1),(g('b06_s001'),.6),(g('b08_s033'),.9),(g('b10_s001'),1),(g('b11_s008'),0),(g('b11_s015',1.4),.6),(g('b11_s028'),.25),(DUR,.25)]}
json.dump({k:env(v) for k,v in B.items()},open('env.json','w'))
print('sfx done')
