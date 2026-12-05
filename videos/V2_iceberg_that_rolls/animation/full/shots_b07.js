// ===== B07 The crack (417.4 s – 487.1 s) + shared world props for B07–B11 =====
// The Crack runs west→east behind the trench, through the pond, to the calving scar on the east side.
const CR=[[-142,-118],[-120,-122],[-96,-119],[-72,-125],[-50,-122],[-30,-128],[-12,-126],[4,-131],[16,-136],[24,-140],[34,-143],[50,-146],[70,-150],[92,-155],[112,-158],[130,-164],[146,-168]];
function crackZ(x){for(let i=0;i<CR.length-1;i++){const a=CR[i],b=CR[i+1];if(x<=b[0])return lerp(a[1],b[1],cl((x-a[0])/(b[0]-a[0])))}return CR[CR.length-1][1]}
const NC={H:[-10,70,-146],L:[-3,70,-147],stove:[-6.5,70,-151]};const BAG=[4,70,-104];
// crack width (ft) over global time
function crackW(t){const s10=sid('b07_s010'),s18=sid('b07_s018'),s22=sid('b07_s022'),s19=sid('b07_s019');
 if(t<sid('b07_s003')+.4)return 0;if(t<s10)return .28;let w=lerp(.28,1,ease(cl((t-s10-.3)/2.2)));
 if(t>=s18&&t<s19+3.7)w+=.16*Math.sin((t-s18)*2.4);if(t>=s22)w+=.4*ease(cl((t-s22-.4)/1.2));
 if(typeof crackX==='function')w=crackX(t,w);return w}
function crack(fr,t,w){if(w<=0)return '';const ww=Math.max(.22,w);const near=CR.map(([x,z])=>[x,70.02,z+ww/2]),far=CR.map(([x,z])=>[x,70.02,z-ww/2]).reverse();
 const g=clipPoly(fr,near.concat(far));if(g.length<3)return '';const d='M'+g.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';
 const dep=Math.min(9,2+w*7);const wall=clipPoly(fr,CR.map(([x,z])=>[x,70.02,z-ww/2]).concat(CR.map(([x,z])=>[x,70-dep,z-ww/2]).reverse()));
 const wd=wall.length>2?'M'+wall.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z':'';const id='ck'+Math.round(t*30);
 return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#0f2d40" stroke="${C.ink}" stroke-width="${w<.4?2:3}" stroke-linejoin="round"/>${wd&&w>=.4?`<path d="${wd}" fill="#6aa9c4" clip-path="url(#${id})"/>`:''}`}
// drained pond (after B07 s009)
function pondD(fr,t){const pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;pts.push([POND.c[0]+Math.cos(a)*POND.rx,70,POND.c[2]+Math.sin(a)*POND.rz])}
 const q=clipPoly(fr,pts);if(q.length<3)return '';const d='M'+q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';
 const inn=clipPoly(fr,pts.map(p=>[POND.c[0]+(p[0]-POND.c[0])*.8,70,POND.c[2]+(p[2]-POND.c[2])*.8]));const d2=inn.length>2?'M'+inn.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z':'';
 return `<path d="${d}" fill="#bcd6e2" stroke="${C.ink}" stroke-width="3"/>${d2?`<path d="${d2}" fill="none" stroke="#7fb6cc" stroke-width="3" stroke-dasharray="7 7"/>`:''}`}
const pondAt=(fr,t)=>t<sid('b07_s009')?pond(fr,t,.7):pondD(fr,t);
// food bag (world prop), 1 local unit = 1/60 ft
function bagAt(fr,p,o,t){o=o||{};const b=prj(fr,p),u=prj(fr,[p[0],p[1]+1,p[2]]);if(b[2]<=1)return '';const s=(b[1]-u[1])/60;if(s<=0)return '';
 if(o.torn){const R=rng(77);let bits='';for(let i=0;i<9;i++){const x=(R()-.5)*170,y=-6-R()*16;bits+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="22" height="11" rx="2" fill="${R()<.5?'#d9a441':'#EDE6D8'}" stroke="${C.ink}" stroke-width="3" transform="rotate(${(R()*80-40).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`}
  return `<g transform="translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-46 0 Q-50 -40 -20 -46 L10 -30 L22 -50 Q50 -40 46 0Z" fill="#d9a441" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-20 -46 L-4 -20 L10 -30" fill="#7a3b26" stroke="${C.ink}" stroke-width="4"/>${bits}</g>`}
 return `<g transform="translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) scale(${s.toFixed(3)})"><ellipse cx="0" cy="2" rx="48" ry="8" fill="#000" opacity=".2"/><rect x="-42" y="-56" width="84" height="56" rx="16" fill="#d9a441" stroke="${C.ink}" stroke-width="5"/><rect x="-46" y="-66" width="92" height="16" rx="6" fill="#b7832f" stroke="${C.ink}" stroke-width="4"/><path d="M-20 -30 H20" stroke="${C.ink}" stroke-width="3"/></g>`}
// sleeping pads + stove at the new camp
function padAt(fr,p,len,col){const q=clipPoly(fr,[[p[0]-1.1,70.03,p[2]+len/2],[p[0]+1.1,70.03,p[2]+len/2],[p[0]+1.1,70.03,p[2]-len/2],[p[0]-1.1,70.03,p[2]-len/2]]);if(q.length<3)return '';return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="${col}" stroke="${C.ink}" stroke-width="3"/>`}
const newCamp=(fr,t,o)=>padAt(fr,[NC.H[0],70,NC.H[2]-1],6,'#3E5C76')+padAt(fr,[NC.L[0],70,NC.L[2]-1],6,'#4f7d93')+stove(fr,t,NC.stove,o&&o.steam);
// generic B07+ plateau shot. o: w (crack), bag (0 hides), torn, oldStove, newCamp, steam, pre, top, bear:{p,hd,P}
function W7(fr,t,cs,o){o=o||{};const w=o.w==null?crackW(t):o.w;
 const pre=pondAt(fr,t)+trench(fr,t,1)+tracker(fr,t,1)+(o.oldStove?stove(fr,t,[-12,67.3,-111.2],o.steam):'')+crack(fr,t,w)+(o.bag===0?'':bagAt(fr,o.bagP||BAG,{torn:o.torn},t))+(o.newCamp?newCamp(fr,t,o):'')+(o.pre||'');
 const bear=o.bear&&typeof bearAt==='function'?bearAt(fr,o.bear.p,o.bear.hd,o.bear.P,t):'';
 return shot3D(fr,t,cs,{deep:1,noHeli:1,pre:pre+(o.bearBehind?bear:''),top:(o.bearBehind?'':bear)+(o.top||''),shadows:o.shadows,noNear:o.noNear})}
const LS=(P)=>Object.assign({expr:'calm'},LSP,P||{});
// ---------- B07 s001 ----------
SHOT.b07_s001=(fr,t,lt)=>inCamp(fr,t,{expr:'calm',head:-6},{expr:'calm',head:6},{level:.7})+`<rect width="1920" height="1080" fill="#fff4d6" opacity="${(.06+.05*Math.sin(t*12)).toFixed(2)}"/>`+clockIcon(1700,260,80,.55+lt*.12);
// ---------- F5: calving fly-through ----------
const SLAB={x0:129,x1:158,z0:-168,z1:-214};
function slab(fr,t,gl){const f=cl((gl-3.6)/2.2);const ang=-75*Math.pow(f,1.6),drop=f*f*95;const piv=[SLAB.x1,20];
 const T=(x,y,z)=>{const dx=x-piv[0],dy=y-piv[1],c=Math.cos(ang*D),s=Math.sin(ang*D);return [piv[0]+dx*c-dy*s,piv[1]+dx*s+dy*c-drop,z]};
 if(f>=1)return '';const P=(pts,fill)=>{const q=clipPoly(fr,pts.map(p=>T(...p)));if(q.length<3)return '';return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="${fill}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`};
 const {x0,x1,z0,z1}=SLAB;return (f>0?P([[x0,70,z0],[x0,20,z0],[x0,20,z1],[x0,70,z1]],'#8fc9de'):'')+P([[x0,70,z0],[x1,70,z0+2],[x1,70,z1-2],[x0,70,z1]],'#f4f8fa')}
function scar(fr,gl){if(gl<5.2)return '';const q=clipPoly(fr,[[131,70.05,-172],[136,70.05,-182],[133,70.05,-195],[137,70.05,-208],[139,70.05,-208],[139,70.05,-172]]);if(q.length<3)return '';return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="#9fd0e4" stroke="${C.ink}" stroke-width="3"/>`}
function plume(fr,t,gl){const a=(gl-5.4)/3.2;if(a<0||a>1)return '';const R=rng(63);let o='';for(let i=0;i<34;i++){const h=a*(40+R()*90),x=150+R()*26-8,z=-172-R()*36;const p=prj(fr,[x+(R()-.5)*a*30,h,z]),u=prj(fr,[x,h+1,z]);if(p[2]<=1)continue;const r=Math.max(2,(p[1]-u[1])*(5+R()*9)*(.5+a));
  o+=`<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${r.toFixed(0)}" fill="#f4fbfd" stroke="#9fc6d6" stroke-width="2" opacity="${((1-a)*.9).toFixed(2)}"/>`}return o}
function rifle(fr,gl){const a=gl/.5;if(a<0||a>1)return '';const p=prj(fr,[132,72,-190]);if(p[2]<=1)return '';return `<g transform="translate(${p[0].toFixed(0)} ${p[1].toFixed(0)})" opacity="${(1-a).toFixed(2)}">${[0,1,2,3,4,5,6,7].map(k=>`<path d="M${(Math.cos(k*.785)*30).toFixed(0)} ${(Math.sin(k*.785)*30).toFixed(0)} L${(Math.cos(k*.785)*(60+a*140)).toFixed(0)} ${(Math.sin(k*.785)*(60+a*140)).toFixed(0)}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`}
// s003 inside F5: the calving seen close from the sea, drawn as a cutaway
function slabFall(t,u){const sh=u>2.2&&u<3.6?(1-(u-2.2)/1.4)*16:(u<.5?6:0);const jx=Math.sin(t*80)*sh,jy=Math.cos(t*67)*sh;
 let s=`<defs><linearGradient id="sfS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb7c4"/><stop offset="1" stop-color="#f3e2c4"/></linearGradient><linearGradient id="sfI" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f8fa"/><stop offset="1" stop-color="#cfe3ec"/></linearGradient><linearGradient id="sfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9adbee"/><stop offset="1" stop-color="#3E93BB"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#sfS)"/>`;
 s+=`<g transform="translate(${jx.toFixed(1)} ${jy.toFixed(1)})">`;
 const cliff='M-40 180 L300 170 L620 186 L1020 176 L1060 300 L1030 420 L1080 560 L1050 700 L1060 1080 L-40 1080Z';
 s+=`<path d="${cliff}" fill="url(#sfI)" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>`;[300,420,540].forEach((y,i)=>s+=`<path d="M-40 ${y} Q500 ${y-14} ${1040-i*10} ${y+6}" fill="none" stroke="#b9d3df" stroke-width="5"/>`);
 s+=`<path d="M-40 660 Q500 700 1050 680 L1050 720 Q500 735 -40 720Z" fill="#7fbfd6" opacity=".7"/>`;
 const open=ease(cl(u/.9)),f=cl((u-.8)/1.8),ang=78*Math.pow(f,1.7),drop=Math.pow(cl((u-1.9)/1.6),1.4)*260;
 if(u<.9)s+=`<path d="M1020 176 L1060 300 L1030 420 L1080 560 L1050 700" fill="none" stroke="#0f2d40" stroke-width="${(4+open*16).toFixed(1)}" stroke-linejoin="round"/>`;
 const slab=`<path d="M1040 172 L1300 160 L1420 180 L1450 330 L1430 520 L1460 760 L1060 760 L1050 700 L1080 560 L1030 420 L1060 300Z" fill="url(#sfI)" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M1040 172 L1060 300 L1030 420 L1080 560 L1050 700 L1060 760" fill="none" stroke="#9adbee" stroke-width="10" opacity="${(ang/78).toFixed(2)}"/>${[300,420,540].map(y=>`<path d="M1070 ${y} Q1250 ${y-10} 1440 ${y+4}" fill="none" stroke="#b9d3df" stroke-width="5"/>`).join('')}`;
 const house=u>.2&&u<1.2?`<g opacity="${(Math.min(1,(u-.2)/.3)*Math.min(1,(1.2-u)/.3)).toFixed(2)}"><path d="M1110 640 V440 L1240 330 L1370 440 V640Z" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="18 12"/><text x="1240" y="560" text-anchor="middle" font-family="Anton" font-size="44" fill="${C.red}">≈ A HOUSE</text></g>`:'';
 s+=`<g transform="translate(${(open*14).toFixed(1)} ${drop.toFixed(1)}) rotate(${ang.toFixed(2)} 1460 760)">${slab}${house}</g>`;
 const R=rng(23);for(let i=0;i<26;i++){const t0=.7+R()*1.6,ph=(u-t0)/1.1;if(ph<0||ph>1)continue;const x=1060+R()*300+ph*R()*200,y=200+R()*300+ph*ph*600;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${(14+R()*20).toFixed(0)} ${(6+R()*12).toFixed(0)} l-8 ${(14+R()*14).toFixed(0)}Z" fill="#f4f8fa" stroke="${C.ink}" stroke-width="3"/>`}
 s+=`<rect y="720" width="1920" height="360" fill="#24506A" opacity=".88"/>`+waterSurf(0,1920,720,t,6);
 const sp=(u-2.2)/2;if(sp>0){for(let i=0;i<46;i++){const a=R(),h=(260+R()*520)*Math.sin(Math.min(1,sp*1.4+a*.2)*Math.PI*.9),x=1150+R()*520+(R()-.5)*sp*300;const r=24+R()*60;s+=`<circle cx="${x.toFixed(0)}" cy="${(720-h*(1-sp*.25)).toFixed(0)}" r="${(r*(.6+sp)).toFixed(0)}" fill="#f4fbfd" stroke="#9fc6d6" stroke-width="3" opacity="${Math.max(0,1-sp*.8).toFixed(2)}"/>`}
  for(let k=0;k<3;k++){const w=sp*900+k*120;s+=`<ellipse cx="1350" cy="728" rx="${w.toFixed(0)}" ry="${(18+w*.04).toFixed(0)}" fill="none" stroke="#fff" stroke-width="${6-k*1.5}" opacity="${Math.max(0,.9-sp*.6-k*.2).toFixed(2)}"/>`}}
 return s+`</g>`}
SHOT.F5=(fr,t,lt,sc,gl)=>{if(gl>=3.3&&gl<7.5)return slabFall(t,gl-3.3);const H=gl<3.3?{expr:gl<.25?'calm':'worried',head:gl<.25?0:14}:{expr:'worried',head:16};
 const body=inCampX(fr,t,H,{expr:gl<.25?'calm':'worried',head:gl<.25?0:12},{level:.7},scar(fr,gl)+(gl<4.4?slab(fr,t,gl):''),plume(fr,t,gl)+rifle(fr,gl),gl>=4.4?slab(fr,t,gl):'');
 const rock=gl>6.6?2.4*Math.sin((gl-6.6)*2.3)*ease(cl((gl-6.6)/1)):0;const sh=shake(t,sc.g0+.15,.6,14)||shake(t,sid('b07_s002')+1.4,1.6,6)||shake(t,sid('b07_s003')+2.2,1.2,10);
 const fl=gl>.12&&gl<.45?`<rect width="1920" height="1080" fill="#fff" opacity="${(.5*(1-(gl-.12)/.33)).toFixed(2)}"/>`:'';
 return `<g transform="rotate(${rock.toFixed(2)} 960 640) ${sh} translate(960 540) scale(${(1+Math.abs(rock)*.03).toFixed(3)}) translate(-960 -540)">${body}</g>`+fl};
// in-camp variant that takes extra pre/top layers and draws the crack
function inCampX(fr,t,HP,LP,o,pre,top,under){const H=place(fr,HT,6);return shot3D(fr,t,[{lena:1,p:LT,h:5.6,P:Object.assign({expr:'calm'},LSP,LP||{})}],{deep:1,noHeli:1,under,pre:pond(fr,t,o&&o.level)+trench(fr,t,1)+stove(fr,t,[-12,67.3,-111.2])+crack(fr,t,crackW(t))+(pre||'')})+(H?hero(H.x,H.y,H.sc,Object.assign({expr:'calm'},HP||{}),t,{}):'')+trenchLip(fr)+(top||'')}
// ---------- s005 rocking cross-section ----------
function level(x,y,v){return `<g transform="translate(${x} ${y})"><rect x="-200" y="-40" width="400" height="80" rx="40" fill="#F2C230" stroke="${C.ink}" stroke-width="7"/><rect x="-150" y="-22" width="300" height="44" rx="22" fill="#e7f6d2" stroke="${C.ink}" stroke-width="4"/><path d="M-30 -22 V22 M30 -22 V22" stroke="${C.ink}" stroke-width="4"/><ellipse cx="${(v*110).toFixed(1)}" cy="0" rx="26" ry="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/></g>`}
SHOT.b07_s005=(fr,t,lt)=>{const r=3.2*Math.sin(lt*2.3);return `<g transform="rotate(${r.toFixed(2)} 960 560)">${xsecBerg(t,{})}</g>`+level(960,180,Math.sin(lt*2.3-.5))};
// ---------- s006 / s007 width vs height diagram ----------
function whDiag(t,lt,o){const nw=1-.2*ease(cl((lt-(o.t0||.3))/2)),hgt=1-.015*ease(cl((lt-.3)/2));const cx=820,base=900,W=640*nw,Hh=560*hgt;
 let s=paperBg()+`<rect x="0" y="${base-150}" width="1920" height="${1080-base+150}" fill="#9fc6d6" opacity=".55"/><path d="M0 ${base-150} H1920" stroke="${C.ink}" stroke-width="5" stroke-dasharray="18 10"/>`;
 if(o.ghost)s+=`<rect x="${cx-320}" y="${base-560}" width="640" height="560" rx="18" fill="none" stroke="#7a7368" stroke-width="5" stroke-dasharray="14 10"/>`;
 s+=`<rect x="${cx-W/2}" y="${base-Hh}" width="${W}" height="${Hh}" rx="18" fill="#F4F8FA" stroke="${C.ink}" stroke-width="8"/><rect x="${cx-W/2}" y="${base-150}" width="${W}" height="150" fill="#3E93BB" opacity=".45"/>`;
 const f=cl((lt-.3)/2);[-1,1].forEach(k=>{const x=cx+k*(320-60*f),y=base-560+120+f*260;s+=`<g opacity="${f<1?1:0}"><rect x="${x-(k>0?0:60)}" y="${y}" width="60" height="120" fill="#F4F8FA" stroke="${C.ink}" stroke-width="6" transform="rotate(${k*f*40} ${x} ${y})"/></g>`});
 const ar=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="10"/><path d="M${x1} ${y1} l${x1<x2?22:y1<y2?-14:-14} ${x1<x2?-14:22} M${x1} ${y1} l${x1<x2?22:14} ${x1<x2?14:22} M${x2} ${y2} l${x1<x2?-22:-14} ${x1<x2?-14:-22} M${x2} ${y2} l${x1<x2?-22:14} ${x1<x2?14:-22}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
 s+=ar(cx-W/2,base+60,cx+W/2,base+60,C.red)+label(cx-90,base+130,'WIDTH',1,52,C.red).replace(/stroke="#1E1B18" stroke-width="4"/,'');
 s+=ar(cx+W/2+90,base-Hh,cx+W/2+90,base,C.ink)+label(cx+W/2+120,base-Hh/2,'HEIGHT',1,52,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'');
 return s}
SHOT.b07_s006=(fr,t,lt)=>whDiag(t,lt,{ghost:1});
SHOT.b07_s007=(fr,t,lt)=>{const z=1.15+.05*lt;return `<g transform="translate(960 560) scale(${z}) translate(-960 -560)">${whDiag(t,lt+2.6,{ghost:1})}</g>`+`<g opacity="${ease(cl(lt/.25))}"><text x="1380" y="380" font-family="Anton" font-size="96" fill="#7a7368">SHORTER</text><path d="M1370 350 L1760 340" stroke="${C.red}" stroke-width="12"/></g><g transform="translate(1560 560) scale(${1+.3*(1-ease(cl((lt-.8)/.25)))})" opacity="${ease(cl((lt-.8)/.2))}"><text text-anchor="middle" font-family="Anton" font-size="120" fill="${C.red}" stroke="${C.ink}" stroke-width="6" paint-order="stroke">NARROWER</text></g>`};
// ---------- s008 wide from the sea + fact card ----------
SHOT.b07_s008=(fr,t,lt)=>{const r=1.2*Math.sin(lt*2);return `<g transform="rotate(${r.toFixed(2)} 960 700)">${shot3D(fr,t,[],{noHeli:1})}</g>`+tag(1020,140,'ROLLS WHEN WIDTH < ~¾ OF HEIGHT',cl((lt-.3)/.35),{src:'BURTON ET AL. 2012',w:840})};
// ---------- s009 – s011 the pond and the crack ----------
SHOT.b07_s009=(fr,t,lt)=>W7(fr,t,[],{oldStove:1})+tag(1180,170,'EMPTY',cl((lt-.6)/.3),{w:250});
SHOT.b07_s010=(fr,t,lt)=>W7(fr,t,[],{oldStove:1})+`<rect width="1920" height="1080" fill="#0f2d40" opacity="${(.05+.04*Math.sin(lt*7)).toFixed(2)}"/>`;
SHOT.b07_s011=(fr,t,lt)=>{const H=[-18,70,-122.4];let s=W7(fr,t,[{p:H,h:6,P:{expr:'worried',head:12,RF:[118,330]}}],{oldStove:1});
 const a=prj(fr,[-6,70,crackZ(-6)+.5]),b=prj(fr,[-6,70,crackZ(-6)-.5]);return s+(a[2]>1?label(a[0]+40,a[1]+10,'≈ 1 FT',ease(cl((lt-.4)/.3)),44,'#fff'):'')};
// ---------- s012 / s013 / s016 / s024 map of the plateau top ----------
const MX=x=>960+x*3.6,MY=z=>150+(-z)*2.4;
const PLAT=[[-150,0],[-120,-2],[-60,1],[0,-1],[60,1],[120,-1],[150,0],[140,-120],[128,-240],[90,-300],[0,-310],[-90,-296],[-130,-240],[-142,-120]];
const FRONT=CR.concat([[140,-120],[150,0],[120,-1],[60,1],[0,-1],[-60,1],[-120,-2],[-150,0]]);
const mpath=pts=>'M'+pts.map(([x,z])=>MX(x).toFixed(1)+' '+MY(z).toFixed(1)).join(' L')+'Z';
function mapTop(t,lt,o){o=o||{};let s=paperBg()+`<rect width="1920" height="1080" fill="#5f8fa8" opacity=".35"/>`;
 s+=`<path d="${mpath(PLAT)}" fill="#F4F8FA" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>`;
 if(o.hiFront){s+=`<path d="${mpath(FRONT)}" fill="${C.red}" opacity="${(.22+.1*Math.sin(lt*6)).toFixed(2)}"/>`}
 if(o.brk){const b=ease(cl((lt-.4)/2.2));s+=`<g transform="translate(${-30*b} ${110*b}) rotate(${-7*b} 960 300)"><path d="${mpath(FRONT)}" fill="#EDE6D8" stroke="${C.ink}" stroke-width="7"/></g>`}
 s+=`<path d="M${CR.map(([x,z])=>MX(x).toFixed(1)+' '+MY(z).toFixed(1)).join(' L')}" fill="none" stroke="#0f2d40" stroke-width="${o.cw||9}" stroke-linejoin="round"/>`;
 s+=`<ellipse cx="${MX(24)}" cy="${MY(-140)}" rx="${9*3.6}" ry="${6*2.4}" fill="#bcd6e2" stroke="${C.ink}" stroke-width="4"/>`;
 if(!o.brk)s+=`<rect x="${MX(-14)}" y="${MY(-107)}" width="${15*3.6}" height="${5*2.4}" fill="#5f8798" stroke="${C.ink}" stroke-width="4"/>`+label(MX(-14)-30,MY(-107)+60,'TRENCH',1,34,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'');
 if(o.bag)s+=`<rect x="${MX(4)-14}" y="${MY(-104)-10}" width="28" height="20" rx="5" fill="#d9a441" stroke="${C.ink}" stroke-width="4"/>`;
 if(o.camp){s+=tentLike(MX(-6),MY(-148))}
 if(o.path){const a=ease(cl(lt/(o.pd||1)));const P=[[MX(-8),MY(-110)],[MX(-20),MY(-122)],[MX(-20),MY(-134)],[MX(-8),MY(-146)]];const d=`M${P.map(p=>p.join(' ')).join(' L')}`;s+=`<path d="${d}" fill="none" stroke="${C.red}" stroke-width="10" stroke-dasharray="${(260*a).toFixed(0)} 400" stroke-linecap="round"/>`}
 return s}
const tentLike=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="#3E5C76" stroke="${C.ink}" stroke-width="4"/><circle cx="26" cy="-2" r="9" fill="#4f7d93" stroke="${C.ink}" stroke-width="3"/></g>`;
SHOT.b07_s012=(fr,t,lt)=>mapTop(t,lt,{hiFront:1})+label(MX(-120),MY(-60),'SMALLER SIDE',ease(cl((lt-.6)/.4)),48,C.red).replace(/stroke="#1E1B18" stroke-width="4"/,'')+label(MX(-60),MY(-230),'BIGGER SIDE',ease(cl((lt-1.2)/.4)),48,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'');
SHOT.b07_s013=(fr,t,lt)=>ghost(mapTop(t,lt,{brk:1}),lt)+label(1240,980,'BREAKS NEXT',ease(cl((lt-1.4)/.4)),52,C.red).replace(/stroke="#1E1B18" stroke-width="4"/,'');
// ---------- s014 Lena at the gap ----------
const CRX=-20,CZ=()=>crackZ(CRX);
SHOT.b07_s014=(fr,t,lt)=>{const lift=Math.sin(lt*1.6)>0?1:0;return W7(fr,t,[{lena:1,p:[CRX,70,CZ()+3.2],h:5.6,P:LS({expr:'determined',LF:[86,300],LH:[40,200],RH:[160,200]})},{p:[CRX-5,70,CZ()+3.6],h:6,P:{expr:'worried',head:10}}],{oldStove:1})};
// ---------- s015 choice ----------
SHOT.b07_s015=(fr,t,lt)=>choiceCard(lt,'STAY','CROSS',`<g transform="translate(478 720)"><rect x="-200" y="-30" width="400" height="60" fill="#5f8798" stroke="${C.ink}" stroke-width="7"/><path d="M-240 -30 H240" stroke="${C.ink}" stroke-width="6"/></g>`,`<g transform="translate(1442 720)"><path d="M-260 0 H-30 L-10 30 L-30 60 H-260Z M260 0 H40 L20 30 L40 60 H260Z" fill="#F4F8FA" stroke="${C.ink}" stroke-width="7"/><path d="M-160 -40 Q0 -160 160 -40" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="26 16"/><path d="M160 -40 l-34 -6 M160 -40 l-10 -32" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>`);
SHOT.b07_s016=(fr,t,lt)=>mapTop(t,lt,{path:1,pd:1,bag:1})+`<g transform="translate(960 900) scale(${1+.3*(1-ease(cl(lt/.25)))})"><text text-anchor="middle" font-family="Anton" font-size="120" fill="#fff" stroke="${C.ink}" stroke-width="12" paint-order="stroke">CROSS</text></g>`;
// ---------- s017 – s019 the crossing ----------
function crossPos(t){const a=ease(cl((t-sid('b07_s017')-.6)/6.5));return a}
SHOT.b07_s017=(fr,t,lt)=>{const a=crossPos(t),z=CZ();const hz=lerp(z+2.4,z-2.6,a),lz=lerp(z+2.8,z-2.2,ease(cl((lt-1.2)/6)));
 return W7(fr,t,[{p:[CRX-1.5,70,hz],h:6,P:{expr:'determined',head:-8,LH:[30,150],RF:[118,a<.5?320:338]}},{lena:1,p:[CRX+1.4,70,lz],h:5.6,P:LS({expr:'determined',LH:[-30,130],LF:[86,300],head:-6})}],{oldStove:1})};
SHOT.b07_s018=(fr,t,lt)=>{const a=crossPos(t),z=CZ();const hz=lerp(z+2.4,z-2.6,a),lz=lerp(z+2.8,z-2.2,ease(cl((t-sid('b07_s017')-1.2)/6)));
 return W7(fr,t,[{p:[CRX-1.5,70,hz],h:6,P:{expr:'determined',LH:[30,150]}},{lena:1,p:[CRX+1.4,70,lz],h:5.6,P:LS({expr:'determined',LH:[-30,130],LF:[86,300]})}],{oldStove:1})};
function bootsGap(t,lt){const w=crackW(t);const gap=120+w*120;let s=`<rect width="1920" height="1080" fill="#cfe3ec"/>`;
 s+=`<path d="M0 700 H${960-gap/2} L${960-gap/2+20} 1080 H0Z" fill="#F4F8FA" stroke="${C.ink}" stroke-width="8"/><path d="M1920 700 H${960+gap/2} L${960+gap/2-20} 1080 H1920Z" fill="#F4F8FA" stroke="${C.ink}" stroke-width="8"/><rect x="${960-gap/2}" y="700" width="${gap}" height="380" fill="#0f2d40"/><path d="M${960-gap/2} 700 L${960-gap/2+20} 1080 H${960+gap/2-20} L${960+gap/2} 700" fill="#2d6f86" opacity=".5"/>`;
 const st1=ease(cl((lt-.3)/1)),st2=ease(cl((lt-1.8)/1.2));const bx=(a,x0,x1)=>lerp(x0,x1,a),by=a=>700-Math.sin(a*Math.PI)*140;
 const bt=(x,y,spl)=>`<path d="M${x-70} ${y-190} L${x-30} -20 L${x+60} -20 L${x+50} ${y-190}Z" fill="#3a4150" stroke="${C.ink}" stroke-width="7"/><g transform="translate(${x} ${y}) scale(3.2)">${spl?`<rect x="-26" y="-60" width="52" height="40" rx="8" fill="#E9742B" stroke="${C.ink}" stroke-width="3"/>`:''}<path d="M-24 -24 V-60 H18 V-24 Z" fill="#2E5E4E" stroke="${C.ink}" stroke-width="3"/><path d="M-28 -26 H22 Q42 -26 44 -10 L44 0 H-28Z" fill="${C.boot}" stroke="${C.ink}" stroke-width="3"/></g>`;
 s+=bt(bx(st1,700,1250),by(st1),0)+bt(bx(st2,640,1150),by(st2),1);return s+label(140,160,'GOOD FOOT',ease(cl((lt-.2)/.3)),44,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'')+label(140,230,'BAD FOOT',ease(cl((lt-1.6)/.3)),44,C.red).replace(/stroke="#1E1B18" stroke-width="4"/,'')}
SHOT.b07_s019=(fr,t,lt)=>bootsGap(t,lt);
// ---------- s020 – s025 the second trip ----------
SHOT.b07_s020=(fr,t,lt)=>{const a=cl(lt/2.5);const x=lerp(-8,-6,a),z=lerp(-140,-118,ease(a));return W7(fr,t,[{lena:1,p:NC.L,h:5.6,P:sitP(LS({expr:'exhausted'}))},{p:[x,70,z],h:6,P:Object.assign(walkP(lt*7),{expr:'focused'})}],{oldStove:1,pre:padAt(fr,[NC.L[0],70,NC.L[2]-1],6,'#4f7d93')})};
SHOT.b07_s021=(fr,t,lt)=>{const H=[-4,70,-115];return W7(fr,t,[{p:H,h:6,P:{expr:'focused',head:-10,LH:[40,250],RH:[160,250],LG:1,RG:1}}],{newCamp:1,steam:0})+tag(1180,170,'NEXT: FOOD BAG',cl((lt-.4)/.3),{w:470})};
SHOT.b07_s022=(fr,t,lt)=>`<g transform="${shake(t,sc22(),.9,10)||''}">${W7(fr,t,[],{newCamp:1})}</g>`;
const sc22=()=>sid('b07_s022')+.3;
SHOT.b07_s023=(fr,t,lt)=>W7(fr,t,[{p:[-2,70,-134.5],h:6,P:{expr:'worried',head:6,LH:[50,236],RH:[150,236]}},{lena:1,p:NC.L,h:5.6,P:LS({expr:'worried'})}],{newCamp:1});
SHOT.b07_s024=(fr,t,lt)=>mapTop(t,lt,{camp:1,bag:1,cw:12})+[['STOVE',0],['PADS',.4],['FUEL',.8],['MESSENGER',1.2]].map(([s,d],i)=>label(1540,300+i*80,'✓ '+s,ease(cl((lt-d)/.3)),44,'#2d6a4f').replace(/stroke="#1E1B18" stroke-width="4"/,'')).join('')+label(1540,660,'✗ FOOD BAG',ease(cl((lt-1.7)/.3)),48,C.red).replace(/stroke="#1E1B18" stroke-width="4"/,'');
SHOT.b07_s025=(fr,t,lt)=>W7(fr,t,[],{newCamp:1})+`<rect width="1920" height="1080" fill="#1e2a38" opacity="${(.1+.08*lt).toFixed(2)}"/>`;
