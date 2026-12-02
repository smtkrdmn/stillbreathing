#!/usr/bin/env python3
"""Synthesize a 60 s seamless cave ambience loop: low air rumble + sparse echoing water drips. Output amb/cave_room.mp3."""
import numpy as np, subprocess, os
SR=48000; L=60*SR; rng=np.random.default_rng(7)
def brown(n):
    x=np.cumsum(rng.standard_normal(n)); x-=np.convolve(x,np.ones(4801)/4801,'same'); return x/np.abs(x).max()
air=np.stack([brown(L),brown(L)],1)*.35
for c in range(2):  # slow breathing swell of the room
    air[:,c]*=.75+.25*np.sin(np.linspace(0,2*np.pi*3,L)+c)
dr=np.zeros((L,2))
t=0.4
while t<59:
    n=int(.35*SR); tt=np.arange(n)/SR; f=rng.uniform(900,2200)
    drip=np.sin(2*np.pi*f*tt*(1+.35*np.exp(-tt*40)))*np.exp(-tt*28)*rng.uniform(.25,.6)
    p=rng.uniform(.2,.8); a=int(t*SR); dr[a:a+n,0]+=drip*(1-p); dr[a:a+n,1]+=drip*p
    t+=rng.uniform(1.2,4.5)
# echo the drips like a stone room
for d,g in [(.083,.45),(.191,.3),(.37,.18),(.61,.1)]:
    k=int(d*SR); e=np.zeros_like(dr); e[k:]=dr[:-k]*g; dr=dr+e[:, ::-1]*.5+e*.5
x=air+dr*.5
fade=int(2*SR); r=np.linspace(0,1,fade)[:,None]; x[:fade]=x[:fade]*r+x[-fade:]*(1-r); x=x[:-fade]  # seamless loop
x=(x/np.abs(x).max()*.7).astype(np.float32)
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cave_room.mp3')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-af','lowpass=f=6000,highpass=f=35','-b:a','192k',out],input=x.tobytes(),check=True)
print(out)
