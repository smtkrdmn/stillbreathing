"""Still Breathing · world grade v1 (2026-12-12).
Calm, muted world palette with protected accents (hero parka brick red, hazard yellow).
Usage: python3 -I grade.py <world> in.png out.png   (or a folder of frames: in_dir out_dir)
"""
import sys, os, numpy as np
from PIL import Image, ImageFilter

# world presets: sat cap for non-accent pixels, shadow floor, gamma (mid lift),
# shadow tint and highlight tint (split toning), tint strength
WORLDS = {
 'cave':    dict(k=.80, smax=.40, floor=.075, gamma=.80, sh=(46,58,70),  hi=(236,206,160), ts=.16),
 'ice':     dict(k=.85, smax=.38, floor=.06,  gamma=.92, sh=(40,64,86),  hi=(246,226,196), ts=.12),
 'default': dict(k=.78, smax=.40, floor=.06,  gamma=.88, sh=(44,58,71),  hi=(237,230,216), ts=.12),
}

def rgb2hsv(a):
    r,g,b=a[...,0],a[...,1],a[...,2]
    mx=a.max(-1); mn=a.min(-1); d=mx-mn
    h=np.zeros_like(mx)
    m=d>1e-6
    rc=np.where(m&(mx==r),((g-b)/np.where(m,d,1))%6,0)
    gc=np.where(m&(mx==g)&(mx!=r),(b-r)/np.where(m,d,1)+2,0)
    bc=np.where(m&(mx==b)&(mx!=r)&(mx!=g),(r-g)/np.where(m,d,1)+4,0)
    h=(rc+gc+bc)*60
    s=np.where(mx>1e-6,d/np.where(mx>1e-6,mx,1),0)
    return h,s,mx

def protect_mask(h,s,v):
    red=((h>=348)|(h<=14))&(s>.42)&(v>.28)           # parka #A63A35, captions key word
    yel=(h>=36)&(h<=56)&(s>.50)&(v>.60)               # hazard yellow #F2C230
    m=(red|yel).astype(np.float32)
    im=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.5))
    return np.asarray(im,np.float32)/255

def grade(img,world='default'):
    P=WORLDS.get(world,WORLDS['default'])
    a=np.asarray(img.convert('RGB'),np.float32)/255
    h,s,v=rgb2hsv(a)
    keep=protect_mask(h,s,v)[...,None]
    lum=(a@np.array([.2126,.7152,.0722],np.float32))[...,None]
    # 1) saturation: scale toward luma, then cap
    sat_scale=np.minimum(P['k'],P['smax']/np.maximum(s,1e-3))[...,None]
    b=lum+(a-lum)*sat_scale
    # 2) values: lift shadows and mids (no crushed blacks in the world)
    b=P['floor']+(1-P['floor'])*np.power(np.clip(b,0,1),P['gamma'])
    # 3) split tone toward the world's shadow/highlight tints
    sh=np.array(P['sh'],np.float32)/255; hi=np.array(P['hi'],np.float32)/255
    l2=(b@np.array([.2126,.7152,.0722],np.float32))[...,None]
    tint=sh*(1-l2)+hi*l2
    b=b*(1-P['ts'])+ (tint*l2/np.maximum((tint@np.array([.2126,.7152,.0722],np.float32))[...,None],1e-3))*P['ts']
    out=a*keep+np.clip(b,0,1)*(1-keep)
    return Image.fromarray((np.clip(out,0,1)*255+.5).astype(np.uint8))

if __name__=='__main__':
    w,i,o=sys.argv[1:4]
    if os.path.isdir(i):
        os.makedirs(o,exist_ok=True)
        for f in sorted(os.listdir(i)):
            if f.lower().endswith('.png'): grade(Image.open(os.path.join(i,f)),w).save(os.path.join(o,f))
    else: grade(Image.open(i),w).save(o)
