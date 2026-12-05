// ===== V2 cold-open preview (0:00–1:00.8). Camera from three.js (TRACK: per-frame view-projection matrix). =====
const NS='vector-effect="non-scaling-stroke"';
const IK={ink:'#1E1B18',ice:'#F4F8FA',iceS:'#CFE3EC',iceD:'#A9C9D8',glowT:'#9ADBEE',glowB:'#1D5F86',fog:'#E3EAEE',yel:'#F2C230',cream:'#EDE6D8',teal:'#4FB3BF'};
const M=m=>m?`matrix(${m.join(' ')})`:'';
const cl=x=>Math.max(0,Math.min(1,x));
const BSX=.8; // berg card squeezed so its widest point reads ~370 ft (world design: ~360 ft)
// ---------- projection ----------
function prj(fr,p){const e=fr.vp,[x,y,z]=p;const X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Wc=e[3]*x+e[7]*y+e[11]*z+e[15];return [(X/Wc+1)/2*1920,(1-Y/Wc)/2*1080,Wc]}
const CARDS={farSea:{x0:-60000,yTop:0,z:-9000},farBergs:{x0:-6000,yTop:260,z:-4000},fogBack:{x0:-3000,yTop:160,z:-1300},
 berg:{x0:-260,yTop:90,z:0},snowFront:{x0:-30,yTop:70.8,z:14},waterNear:{x0:-4000,yTop:0,z:60},fogNear:{x0:-900,yTop:190,z:520},specks:{x0:-1500,yTop:-10,z:380},surfNear:{x0:-6000,yTop:0,z:760}};
// anchor each card at world x=0 (always in view) and shift by x0 inside, so huge cards never project from behind the camera
function cardM(fr,k){const c=CARDS[k];const o=prj(fr,[0,c.yTop,c.z]);if(o[2]<=0.5)return null;const u=prj(fr,[1,c.yTop,c.z]),v=prj(fr,[0,c.yTop-1,c.z]);
 const m=[u[0]-o[0],u[1]-o[1],v[0]-o[0],v[1]-o[1]];return [m[0],m[1],m[2],m[3],o[0]+m[0]*c.x0,o[1]+m[1]*c.x0].map(x=>+x.toFixed(4))}
// ---------- cards (card-local feet, y down from yTop) ----------
function cardFarSky(sun){return `<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f7a8b"/><stop offset=".55" stop-color="#a9bcc6"/><stop offset=".9" stop-color="#e9cf9f"/><stop offset="1" stop-color="#f3d7a6"/></linearGradient>
<radialGradient id="sunG"><stop offset="0" stop-color="#fff3d1"/><stop offset=".08" stop-color="#ffe2a3"/><stop offset=".3" stop-color="#f2b66d" stop-opacity=".55"/><stop offset="1" stop-color="#e59a55" stop-opacity="0"/></radialGradient></defs>
<rect width="120000" height="8000" fill="url(#skyG)"/>${sun?`<circle cx="58300" cy="7760" r="1400" fill="url(#sunG)"/><circle cx="58300" cy="7760" r="55" fill="#fff1cc"/>`:''}`}
function cardFarSea(){return `<defs><linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5a72"/><stop offset=".02" stop-color="#1c4257"/><stop offset=".2" stop-color="#0d2433"/><stop offset="1" stop-color="#060f16"/></linearGradient></defs><rect width="120000" height="30000" fill="url(#seaG)"/><rect width="120000" height="10" fill="#d9c7a0" opacity=".55"/>`}
function bergShape(cx,base,w,h,seed){const R=rng(seed);let d=`M${cx-w/2} ${base}`;const n=6;for(let i=0;i<=n;i++){const x=cx-w/2+w*i/n,y=base-h*(0.55+0.45*Math.sin(Math.PI*i/n))-R()*h*.15;d+=` L${x.toFixed(0)} ${y.toFixed(0)}`}return d+` L${cx+w/2} ${base}Z`}
function cardFarBergs(){const B=[[4200,320,90],[5300,180,50],[6900,520,140],[8300,260,70],[2600,220,60],[9600,400,110]];
 return B.map(([x,w,h],i)=>`<path d="${bergShape(x,260,w,h,30+i)}" fill="#dfe8ec" stroke="#8aa1ad" stroke-width="2" ${NS}/><path d="${bergShape(x,260,w*.9,-h*1.6,50+i)}" fill="#3f7d9c" opacity=".35"/>`).join('')+`<rect y="250" width="12000" height="20" fill="#e6eef1" opacity=".5"/>`}
function fogCard(w,h,seed,op){const R=rng(seed);let o=`<defs><radialGradient id="fg${seed}"><stop offset="0" stop-color="${IK.fog}" stop-opacity="${op}"/><stop offset="1" stop-color="${IK.fog}" stop-opacity="0"/></radialGradient></defs>`;
 for(let i=0;i<14;i++){const x=R()*w,y=h*.35+R()*h*.4,rx=w*(.06+R()*.1),ry=h*(.18+R()*.25);o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="url(#fg${seed})"/>`}return o}
const BERG='M80 24 L120 20 L190 22 L260 19 L330 21 L400 20 L440 24 L452 60 L456 82 L444 90 L452 98 L480 140 L494 190 L480 260 L440 330 L380 410 L300 440 L220 432 L150 400 L90 330 L40 250 L28 180 L46 120 L68 98 L58 90 L66 82 L70 60Z';
function melt(t){const a=cl((t-16.9)/.5)*(1-cl((t-19.3)/.4));if(a<=0)return '';let o='';
 [[452,90,1],[62,90,-1]].forEach(([x,y,s])=>{for(let k=0;k<3;k++){const ph=((t*1.4+k/3)%1);const dx=s*(46-ph*34);
  o+=`<path d="M${x+dx} ${y-6+k*6} q${-s*6} -4 ${-s*12} 0" fill="none" stroke="#e8fbff" stroke-width="4" opacity="${(a*(1-ph)).toFixed(2)}" ${NS}/>`}
  o+=`<path d="M${x+s*58} ${y} L${x+s*16} ${y}" stroke="${IK.yel}" stroke-width="6" opacity="${a.toFixed(2)}" ${NS}/><path d="M${x+s*24} ${y-5} L${x+s*14} ${y} L${x+s*24} ${y+5}" fill="none" stroke="${IK.yel}" stroke-width="6" opacity="${a.toFixed(2)}" ${NS}/>`});return o}
function cardBerg(t,mode){const under=mode==='under';const R=rng(7);
 const facets=['M60 130 L120 210 L90 320','M150 110 L230 230 L200 400','M300 120 L360 240 L320 420','M420 130 L470 220 L430 320','M250 250 L290 330'].map(p=>`<path d="${p}" fill="none" stroke="#d6f2fa" stroke-width="5" opacity=".5" ${NS}/>`).join('');
 const shade=Array.from({length:16},(_,i)=>{const x=90+i*22+R()*8;return `<path d="M${x} 28 L${x+3+R()*4} ${70+R()*14}" stroke="${IK.iceD}" stroke-width="3" opacity=".7" ${NS}/>`}).join('');
 return `<g transform="translate(260 0) scale(${BSX} 1) translate(-260 0)"><defs><clipPath id="bA"><rect x="-10" y="-10" width="540" height="100"/></clipPath><clipPath id="bB"><rect x="-10" y="90" width="540" height="400"/></clipPath>
 <linearGradient id="bG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${IK.glowT}"/><stop offset=".45" stop-color="#3E93BB"/><stop offset="1" stop-color="${IK.glowB}"/></linearGradient>
 <linearGradient id="bI" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="${IK.ice}"/><stop offset="1" stop-color="${IK.iceS}"/></linearGradient></defs>
 ${mode==='above'?'':`<g clip-path="url(#bB)"><path d="${BERG}" fill="url(#bG)"/>${facets}<path d="${BERG}" fill="none" stroke="${IK.ink}" stroke-width="7" ${NS}/></g>`}
 ${under?'':`<g clip-path="url(#bA)"><path d="${BERG}" fill="url(#bI)"/>${shade}<path d="M66 72 Q260 66 452 74 L456 90 L58 90Z" fill="${IK.iceS}" opacity=".8"/>
 <path d="M80 24 L120 20 L190 22 L260 19 L330 21 L400 20 L440 24 L438 28 L80 28Z" fill="#ffffff"/>
 <path d="M318 21 q12 -2.5 24 0 q-12 2 -24 0Z" fill="#8FD0E2" stroke="${IK.ink}" stroke-width="2.5" ${NS}/>
 <path d="${BERG}" fill="none" stroke="${IK.ink}" stroke-width="7" ${NS}/></g>`}${mode==='above'?'':melt(t)}</g>`}
function cardSnow(){return `<path d="M0 3 Q8 1 16 1.6 Q26 .4 34 1.2 Q46 .2 60 2.2 V3Z" fill="#ffffff" stroke="${IK.ink}" stroke-width="4" ${NS}/>`}
function surfLine(w,t,k){let d=`M${-40+((t*12+k*7)%40)} 0`;for(let x=0;x<w+80;x+=40)d+=' q10 -1.6 20 0 q10 1.6 20 0';return `<path d="${d}" fill="none" stroke="#dff3f8" stroke-width="5" ${NS}/><path d="${d}" fill="none" stroke="#dff3f8" stroke-width="2" opacity=".4" transform="translate(0 2.5)" ${NS}/>`}
function cardWaterNear(t,fr){return `<rect width="8000" height="2000" fill="#123a52" opacity=".28"/>${fr.cy<0?'':surfLine(8000,t,0)}`}
function cardSurfNear(t,fr){const a=fr.cy<0?1:Math.max(0,1-fr.cy/25);return `<rect width="12000" height="2500" fill="#0d2a3c" opacity=".22"/><g opacity="${a.toFixed(2)}">${surfLine(12000,t,1)}</g>`}
function cardSpecks(t){const R=rng(91);let o='';for(let i=0;i<260;i++){const x=R()*3000,y=20+R()*680,r=.6+R()*1.6;o+=`<circle cx="${x.toFixed(0)}" cy="${(y+Math.sin(t*.8+i)*3).toFixed(1)}" r="${r.toFixed(2)}" fill="#cfefff" opacity="${(.25+R()*.4).toFixed(2)}"/>`}return o}
// plateau top (true perspective polygon on y=70)
// clip a world polygon against the camera near plane (w>1), then project
function clipPoly(fr,W){const w=q=>{const e=fr.vp;return e[3]*q[0]+e[7]*q[1]+e[11]*q[2]+e[15]};const out=[];
 for(let i=0;i<W.length;i++){const a=W[i],b=W[(i+1)%W.length],wa=w(a)-1,wb=w(b)-1;if(wa>0)out.push(a);if((wa>0)!==(wb>0)){const s=wa/(wa-wb);out.push([a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,a[2]+(b[2]-a[2])*s])}}
 return out.map(q=>prj(fr,q))}
function bergWalls(fr,t,deep){const fz=deep?140:0;const O=[[-150,fz],[-120,fz-2],[-60,fz+1],[0,fz-1],[60,fz+1],[120,fz-1],[150,fz],[140,-120],[128,-240],[90,-300],[0,-310],[-90,-296],[-130,-240],[-142,-120]];let s='';
 for(let i=0;i<O.length;i++){const a=O[i],b=O[(i+1)%O.length];const q=clipPoly(fr,[[a[0],70,a[1]],[b[0],70,b[1]],[b[0],0,b[1]],[a[0],0,a[1]]]);if(q.length<3)continue;let ar=0;for(let k=0;k<q.length;k++){const u=q[k],v=q[(k+1)%q.length];ar+=u[0]*v[1]-v[0]*u[1]}if(ar<=0)continue;
  const uq=clipPoly(fr,[[a[0],0,a[1]],[b[0],0,b[1]],[b[0]*1.25,-110,b[1]*1.1-10],[a[0]*1.25,-110,a[1]*1.1-10]]);if(uq.length>2)s+=`<path d="M${uq.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="#3E93BB" opacity=".42"/>`;
  const d='M'+q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';const lo=clipPoly(fr,[[a[0],14,a[1]],[b[0],14,b[1]],[b[0],0,b[1]],[a[0],0,a[1]]]);
  s+=`<path d="${d}" fill="#d3e6ee" stroke="${IK.ink}" stroke-width="3" stroke-linejoin="round"/>`+(lo.length>2?`<path d="M${lo.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="#8fc9de"/>`:'');
  [30,48].forEach(y=>{const p1=prj(fr,[a[0],y,a[1]]),p2=prj(fr,[b[0],y,b[1]]);if(p1[2]>1&&p2[2]>1)s+=`<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" stroke="#a9c9d8" stroke-width="2"/>`});
  const w1=prj(fr,[a[0],0,a[1]]),w2=prj(fr,[b[0],0,b[1]]);if(w1[2]>1&&w2[2]>1)s+=`<path d="M${w1[0].toFixed(1)} ${w1[1].toFixed(1)} L${w2[0].toFixed(1)} ${w2[1].toFixed(1)}" stroke="#fff" stroke-width="4"/>`}
 return s}
function plateau(fr,t,shadows,deep){const fz=deep?140:0;const pts=clipPoly(fr,[[-150,fz],[-120,fz-2],[-60,fz+1],[0,fz-1],[60,fz+1],[120,fz-1],[150,fz],[140,-120],[128,-240],[90,-300],[0,-310],[-90,-296],[-130,-240],[-142,-120]].map(([x,z])=>[x,70,z]));
 if(pts.length<3)return '';const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';
 const sas=[[-20,60,30,40],[40,100,90,84],[-90,-40,-40,-60],[-20,-90,40,-110],[50,-30,100,-50],[-110,-160,-50,-190],[20,-200,90,-220],[-60,-120,0,-140],[70,-140,120,-170],[-30,-250,40,-265]].map(([a,b,c,e])=>{const p=prj(fr,[a,70,b]),q=prj(fr,[c,70,e]);if(p[2]<=1||q[2]<=1)return '';return `<path d="M${p[0].toFixed(0)} ${p[1].toFixed(0)} Q${((p[0]+q[0])/2).toFixed(0)} ${((p[1]+q[1])/2-4).toFixed(0)} ${q[0].toFixed(0)} ${q[1].toFixed(0)}" stroke="#b9d3df" stroke-width="3" fill="none" stroke-linecap="round"/>`}).join('');
 let sh='';if(shadows){const R=rng(17);for(let i=0;i<5;i++){const x=((R()*2400+t*1400+i*500)%2600)-340,y=300+R()*600;sh+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${260+R()*200}" ry="${70+R()*50}" fill="#3b5566" opacity=".22" filter="url(#soft2)"/>`}}
 return `<defs><clipPath id="plC"><path d="${d}"/></clipPath><linearGradient id="plG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f0f4"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs><path d="${d}" fill="url(#plG)" stroke="${IK.ink}" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#plC)">${sas}${sh}</g>`}
// ---------- characters ----------
function recolor(s,map){for(const [a,b] of map)s=s.split(a).join(b);return s}
const LC={coat:'#3F6E5A',coatL:'#55876F',coatD:'#2C5041',coatM:'#36604E',hat:'#E8DCC0',hatC:'#CDBB93',hatR:'#A8946B',hair:'#4A2F1E',pant:'#5B5F52',pantD:'#4A4E43',fur:'#F3EAD6'};
const LMAP=[['#93352F',LC.coatL],[C.red,LC.coat],[C.redL,LC.coatL],[C.redD,LC.coatD],[C.redM,LC.coatM],['#7e2a27',LC.coatD],[C.bean,LC.hat],[C.cuff,LC.hatC],[C.rib,LC.hatR],['#6A6D75',LC.hatC],['#9EA1A8',LC.hat],[C.hair,LC.hair],[C.navyD,LC.pantD],[C.navy,LC.pant]];
// CHR-004 Lena: own head gear (pom-pom hat with ear flaps), braid, green parka with fur-trimmed hood, tent-pole splint when injured
function lenaIK(P,t){
 const br=1+.012*Math.sin(t*2*Math.PI/3.2+1)+(P.breath||0);
 const [lex,ley,lhx,lhy]=ikA(70,134,P.LH[0],P.LH[1],56,50);const [rex,rey,rhx,rhy]=ikA(130,134,P.RH[0],P.RH[1],56,50);
 const [lkx,lky,lfx,lfy]=ikO(92,244,P.LF[0],P.LF[1],52,46);const [rkx,rky,rfx,rfy]=ikO(108,244,P.RF[0],P.RF[1],52,46);
 const sway=Math.sin(t*3)*1.5;
 const legs=seg2(108,244,rkx,rky,rfx,rfy,LC.pantD,13)+boot(rfx,rfy-4,false)+seg2(92,244,lkx,lky,lfx,lfy,LC.pant,13)+boot(lfx,lfy-4,true);
 let splint='';if(P.splint){const a=Math.atan2(lfy-lky,lfx-lkx),nx=-Math.sin(a)*9,ny=Math.cos(a)*9;
  splint=`<path d="M${lkx+nx} ${lky+ny} L${lfx+nx} ${lfy-8+ny}" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="M${lkx+nx} ${lky+ny} L${lfx+nx} ${lfy-8+ny}" stroke="#AEB6BD" stroke-width="4" stroke-linecap="round"/>`+
  [.2,.5,.8].map(f=>{const x=lkx+(lfx-lkx)*f,y=lky+(lfy-8-lky)*f;return `<rect x="${x-11}" y="${y-3}" width="22" height="6" rx="2" fill="#E9E4DA" stroke="${C.ink}" stroke-width="2" transform="rotate(${a*57-90} ${x} ${y})"/>`}).join('')}
 const back=seg2(70,134,lex,ley,lhx,lhy,LC.coat,12)+mitt(lhx,lhy,Math.atan2(lhy-ley,lhx-lex)*57-90,P.LG);
 const fr=seg2(130,134,rex,rey,rhx,rhy,LC.coat,12)+`<path d="M130 134 L${rex} ${rey}" stroke="${LC.coatL}" stroke-width="3" opacity=".7"/>`+mitt(rhx,rhy,Math.atan2(rhy-rey,rhx-rex)*57-90,P.RG);
 const coat=recolor(`<g transform="translate(100 250) scale(1 ${br}) translate(-100 -250)"><path d="M78 124 Q100 116 122 124 Q133 128 135 146 L${139+sway} 240 Q100 246 ${61+sway} 240 L65 146 Q67 128 78 124Z" fill="${C.red}" ${S(2.6)}/><path d="M70 142 Q66 172 66 204" fill="none" stroke="${C.redL}" stroke-width="5" stroke-linecap="round"/><path d="M100 138 V244" ${S(2.4)}/><path d="M64 188 H136" stroke="${LC.fur}" stroke-width="5"/><path d="M64 188 H136" stroke="${C.ink}" stroke-width="1.5" opacity=".6"/><rect x="93" y="88" width="14" height="32" rx="5" fill="${C.skin}" ${S(2.6)}/><g transform="translate(100 140) scale(1.04 1.12) translate(-100 -140)">${hoodF}<path d="M60 140 Q54 108 82 103 L118 103 Q146 108 140 140" fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M60 140 Q54 108 82 103 L118 103 Q146 108 140 140" fill="none" stroke="${LC.fur}" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 7"/></g></g>`,LMAP);
 const hy=66+(1-br)*40;
 const headS=recolor(head('front',P.expr||'calm'),LMAP);
 const extra=`<path d="M300 380 L290 470 Q296 528 334 516 L352 392Z" fill="${LC.hat}" ${S(HW)}/><path d="M730 380 L740 470 Q734 528 696 516 L678 392Z" fill="${LC.hat}" ${S(HW)}/><path d="M318 520 Q306 570 316 620 M712 520 Q724 570 714 620" fill="none" stroke="${LC.hatR}" stroke-width="12" stroke-linecap="round"/>
  <path d="M302 232 Q506 214 714 232" fill="none" stroke="${LC.coat}" stroke-width="34"/><circle cx="506" cy="132" r="64" fill="${LC.hat}" ${S(HW)}/><path d="M470 110 q20 -14 40 -6 M488 150 q24 6 44 -10" fill="none" stroke="${LC.hatR}" stroke-width="9" stroke-linecap="round"/>`;
 const hd=`<g transform="translate(100 ${hy}) rotate(${P.head||0}) scale(${F}) translate(-515 -505)">${headS}${extra}</g>`;
 const braid=`<g transform="rotate(${P.head||0} 100 ${hy})">`+[0,1,2,3,4].map(i=>`<ellipse cx="${134+i*1.6}" cy="${96+i*11}" rx="${6.5-i*.6}" ry="7" fill="${LC.hair}" ${S(2)}/>`).join('')+`<path d="M139 149 l-3 8 M142 149 l3 8" stroke="${LC.hair}" stroke-width="3" stroke-linecap="round"/></g>`;
 return `${back}${legs}${splint}${coat}${fr}${braid}${hd}`;
}
function lena(x,y,sc,P,t,o){o=o||{};P=Object.assign({},STAND,P);const ox=x-100*sc,oy=y-244*sc;
 return `${o.shadow?`<ellipse cx="${x+10*sc}" cy="${y+(348-244)*sc}" rx="${70*sc}" ry="${10*sc}" fill="#000" opacity=".22"/>`:''}<g filter="url(#boilS)"><g transform="rotate(${o.lean||0} ${x} ${y+(348-244)*sc})"><g transform="translate(${ox} ${oy+(o.drop||0)*sc}) scale(${sc})">${lenaIK(P,t)}</g></g></g>`}
// place a character whose feet stand at world point p, height h ft
function place(fr,p,h){const ft=prj(fr,p),hd=prj(fr,[p[0],p[1]+h,p[2]]);if(ft[2]<=3||hd[2]<=3)return null;const pxH=ft[1]-hd[1];const sc=pxH/342;return {x:ft[0],y:ft[1]-(348-244)*sc,sc,fx:ft[0],fy:ft[1],z:p[2]}}
function phone(x,y,sc){return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(-12)"><rect x="-9" y="-16" width="18" height="30" rx="3" fill="#2a2d33" stroke="${C.ink}" stroke-width="3"/><rect x="-6" y="-12" width="12" height="20" rx="1" fill="#8fb6c8"/></g>`}
function box(x,y,sc){return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-34" y="-24" width="68" height="44" rx="5" fill="${IK.yel}" stroke="${C.ink}" stroke-width="4"/><path d="M-34 -10 H34" stroke="${C.ink}" stroke-width="2.5"/><rect x="-10" y="-30" width="20" height="8" rx="3" fill="#3a3d44" stroke="${C.ink}" stroke-width="2.5"/></g>`}
// ---------- VEH-001 helicopter (local units = 0.1 ft, origin = skid bottom center, nose to the left) ----------
function heli(x,y,s,t,rpm,door,pilot){const a=t*rpm;const blades=[0,1,2,3].map(i=>{const q=a+i*Math.PI/2;return `<path d="M0 -222 L${(Math.cos(q)*330).toFixed(1)} ${(-222+Math.sin(q)*16).toFixed(1)}" stroke="${C.ink}" stroke-width="${rpm>14?5:9}" stroke-linecap="round" opacity="${rpm>14?.45:1}"/>`}).join('');
 const tq=a*1.7;
 return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#boilS)">
 <path d="M-175 0 H150 M-175 0 q-14 0 -18 -12" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M-110 0 L-100 -42 M80 0 L70 -42" stroke="${C.ink}" stroke-width="8"/>
 <path d="M130 -140 L420 -126 L420 -110 L135 -78Z" fill="#3E5C76" ${S(5)}/><path d="M398 -124 L436 -204 L454 -204 L444 -110Z" fill="#3E5C76" ${S(5)}/>
 <ellipse cx="446" cy="-168" rx="${6+Math.abs(Math.cos(tq))*30}" ry="34" fill="#cfd8de" opacity=".5" stroke="${C.ink}" stroke-width="3"/>
 <path d="M-60 -165 Q-40 -202 40 -202 Q92 -196 104 -165Z" fill="#33506A" ${S(5)}/>
 <path d="M-190 -70 Q-202 -150 -112 -166 L82 -166 Q132 -160 142 -110 L142 -44 L-150 -40 Q-186 -44 -190 -70Z" fill="#3E5C76" ${S(5)}/>
 <path d="M-188 -88 L142 -96 L142 -80 L-189 -72Z" fill="${IK.cream}"/>
 <path d="M-186 -100 Q-192 -146 -122 -156 L-94 -156 L-98 -102Z" fill="#9fd0e0" ${S(4)}/><path d="M-170 -140 q14 -8 30 -8" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
 ${pilot?`<g><path d="M-156 -96 q20 -18 40 0Z" fill="#C8463A" stroke="${C.ink}" stroke-width="3"/><circle cx="-136" cy="-122" r="17" fill="#d9dde0" stroke="${C.ink}" stroke-width="4"/><path d="M-152 -126 q16 -8 32 0 v8 q-16 6 -32 0Z" fill="#2a3a4a" stroke="${C.ink}" stroke-width="2"/>${pilot>1?`<g transform="translate(-168 -112)"><ellipse rx="9" ry="8" fill="${C.ink}"/><rect x="-4" y="-22" width="7" height="16" rx="3" fill="${C.ink}"/></g>`:''}<path d="M-176 -132 q10 -14 30 -18" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/></g>`:''}
 ${door?`<rect x="-74" y="-156" width="86" height="114" rx="6" fill="#1b2630" ${S(4)}/>`:`<rect x="-70" y="-152" width="78" height="52" rx="6" fill="#9fd0e0" ${S(4)}/>`}
 <path d="M0 -202 V-222" stroke="${C.ink}" stroke-width="10"/>${rpm>14?`<ellipse cx="0" cy="-222" rx="330" ry="16" fill="#dfe6ea" opacity=".25"/>`:''}${blades}<circle cx="0" cy="-222" r="9" fill="#2a2d33" stroke="${C.ink}" stroke-width="3"/></g>`}
function heliAt(fr,p,t,rpm,door,pilot){const b=prj(fr,p),u=prj(fr,[p[0],p[1]+10,p[2]]);if(b[2]<=0.5)return '';const pxft=(b[1]-u[1])/10;return heli(b[0],b[1],pxft/10,t,rpm,door,pilot)}
// ---------- HUD ----------
function tipGauge(x,y,s,val,a,sub){if(a<=0)return '';const ang=v=>Math.PI*(1-(v-.5)/.7);const pt=(v,r)=>[Math.cos(ang(v))*r,-Math.sin(ang(v))*r];
 const arc=(v0,v1,r)=>{const p=pt(v0,r),q=pt(v1,r);return `M${p[0].toFixed(1)} ${p[1].toFixed(1)} A${r} ${r} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`};
 const n=pt(val,52),rl=pt(.75,64),rl2=pt(.75,38);
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${a.toFixed(2)}"><rect x="0" y="0" width="230" height="112" rx="10" fill="${IK.cream}" stroke="${C.ink}" stroke-width="4"/>
 <g transform="translate(78 92)"><path d="${arc(.5,.75,56)}" stroke="#C8463A" stroke-width="14" fill="none"/><path d="${arc(.75,1.2,56)}" stroke="#7FB89A" stroke-width="14" fill="none"/>
 <path d="M${rl2[0].toFixed(1)} ${rl2[1].toFixed(1)} L${rl[0].toFixed(1)} ${rl[1].toFixed(1)}" stroke="${C.ink}" stroke-width="4"/>
 <path d="M0 0 L${n[0].toFixed(1)} ${n[1].toFixed(1)}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><circle r="7" fill="${C.ink}"/></g>
 <text x="150" y="40" font-family="Anton" font-size="30" fill="${C.ink}">TIP</text><text x="150" y="68" font-family="IBM Plex Mono" font-weight="600" font-size="17" fill="${C.ink}">W÷H</text><text x="150" y="96" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="${C.ink}">${val.toFixed(2)}</text>
 ${sub?`<text x="0" y="146" font-family="Anton" font-size="30" fill="#fff" stroke="${C.ink}" stroke-width="7" paint-order="stroke">${sub}</text>`:''}</g>`}
function gaugeLayer(t,d2){if(t<20.5)return '';const a=cl((t-20.5)/.4);const big=cl((t-23.0)/.45)*(1-cl((t-25.2)/.45));const e=ease(big);
 const x=lerp(40,960-230*2.4/2,e),y=lerp(36,300,e),s=lerp(1,2.4,e);const v=.86-.004*Math.sin(t*1.3);
 return tipGauge(x,y,s,v,a,big>.6?'RED LINE AT 0.75 · ~2 DAYS':'')}
function dayStamp(t){if(t<29.6)return '';const a=t-29.6;const big=1-ease(cl((a-1.3)/.5));
 const x=lerp(1690,960,big),y=lerp(60,420,big),s=lerp(1,2.6,big),op=ease(cl(a/.25));
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><rect x="-190" y="-34" width="380" height="68" rx="10" fill="#1E1B18" opacity=".88"/><text x="0" y="13" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="34" fill="${IK.teal}">DAY 1 — 10:40 AM</text></g>`}
function caption(t){const c=CAPS.filter(c=>t>=c.t0&&t<=c.t0+c.sp+.25).pop();if(!c)return '';const lt=t-c.t0;
 const w=c.ch.map(x=>x.length+3),tot=w.reduce((a,b)=>a+b,0);let acc=0,k=0;const st=w.map(x=>{const s=acc/tot*c.sp;acc+=x;return s});st.forEach((s,j)=>{if(lt>=s)k=j});
 const pop=1+.08*(1-ease((lt-st[k])/.12));const txt=c.ch[k].replace(/\b(1[3-9]|2[0-3]):(\d\d)/g,(m,h,mm)=>`${h-12}:${mm}`).replace(/\b0(\d):(\d\d)/g,'$1:$2');const hi=c.ch[k]===c.hi;
 return `<g transform="translate(960 925) scale(${pop})"><text x="0" y="0" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="92" fill="${hi?C.red:'#fff'}" stroke="${C.ink}" stroke-width="14" paint-order="stroke" stroke-linejoin="round" letter-spacing="2">${txt.replace(/&/g,'&amp;')}</text></g>`}
// ---------- 3D stage ----------
// seen from below, the water surface is a bright ceiling: the plane y=0, projected and near-clipped. Nothing above water shows through it.
function surfaceUnder(fr,t,above){const pts=clipPoly(fr,[[-40000,0,4000],[40000,0,4000],[40000,0,-40000],[-40000,0,-40000]]);if(pts.length<3)return '';
 const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';const hz=prj(fr,[0,0,-40000])[1];let r='';
 for(let i=0;i<14;i++){const y=hz-8-Math.pow(i/13,1.8)*Math.max(40,hz+200);r+=`<path d="M${-100+(t*30*(1+i%3))%160} ${y.toFixed(0)} `+Array.from({length:22},()=>`q45 ${i%2?-6:6} 90 0`).join(' ')+`" fill="none" stroke="#e8fbff" stroke-width="${2+i*.3}" opacity="${(.15+i*.03).toFixed(2)}"/>`}
 return `<defs><linearGradient id="suG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9f4"/><stop offset=".7" stop-color="#5fb0c8"/><stop offset="1" stop-color="#2d7896"/></linearGradient><clipPath id="suC"><path d="${d}"/></clipPath></defs><filter id="wavy" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".003 .045" numOctaves="2" seed="${Math.floor(t*10)%7+1}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.6"/></filter><path d="${d}" fill="url(#suG)"/><g clip-path="url(#suC)"><g filter="url(#wavy)" opacity=".8">${above}</g><path d="${d}" fill="#4fa6c0" opacity=".26"/>${r}</g>`}
function world(fr,t,inner){const u=fr.cy<0;const g=(k,s)=>{const m=cardM(fr,k);return m?`<g transform="${M(m)}">${s}</g>`:''};
 const sm=cardM(fr,'farSea');const sky=sm?`<g transform="${M(sm)} translate(0 -8000)">${cardFarSky(inner.sun!==false)}</g>`:'';
 return `<rect width="1920" height="1080" fill="#0a1a26"/>${u?`<rect width="1920" height="1080" fill="url(#uwG)"/>`:sky}
 ${u?'':g('farSea',cardFarSea())}${u?'':g('farBergs',cardFarBergs())}${u?'':g('fogBack',fogCard(6000,260,3,.75))}
 ${u?surfaceUnder(fr,t,sky+g('farBergs',cardFarBergs())+g('berg',cardBerg(t,'above'))):''}${inner.noBerg?'':g('berg',cardBerg(t,u?'under':''))}${u?'':(inner.top||'')}${inner.front&&!u?g('snowFront',cardSnow()):''}
 ${inner.noNear?'':g('specks',cardSpecks(t))+g('waterNear',cardWaterNear(t,fr))+g('fogNear',fogCard(1800,140,9,.85))+g('surfNear',cardSurfNear(t,fr))}
 ${u?Array.from({length:5},(_,i)=>`<path d="M${300+i*330+Math.sin(t*.6+i)*40} -20 l${160+i*10} 1120 l${-90} 0Z" fill="url(#ray)" opacity=".5"/>`).join(''):''}`}
// B01 cast (on the near rim, as in the approved F1 test)
function b01Chars(fr,t){const H=place(fr,[-4.2,70,8],6),L=place(fr,[3.6,70,8],5.6);if(!H||H.sc*342<3)return '';
 const sm=t<9;const heroP={RH:[198,74],LH:[60,226],expr:sm?'smile':'calm',head:-4};const lenaP={LH:[50,230],RH:[150,230],expr:sm?'smile':'calm',head:6};
 return lena(L.x,L.y,L.sc,lenaP,t+1.1,{shadow:1})+hero(H.x,H.y,H.sc,heroP,t,{shadow:1})+phone(H.x+98*H.sc,H.y-184*H.sc,H.sc)}
function bldgGhost(fr,t){const a=cl((t-2.9)/.4)*(1-cl((t-4.9)/.35));if(a<=0)return '';const x0=-100,x1=-62,z=2;
 const P=(x,y)=>prj(fr,[x,y,z]);let o='';const c=[P(x0,0),P(x1,0),P(x1,70),P(x0,70)];
 o+=`<path d="M${c.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>`;
 for(let f=1;f<7;f++){const p=P(x0,f*10),q=P(x1,f*10);o+=`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)} L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#fff" stroke-width="3" opacity=".8"/>`}
 for(let f=0;f<7;f++)for(let w=0;w<3;w++){const p=P(x0+5+w*11,f*10+3.5);const s=P(x0+5+w*11+6,f*10+3.5);const ww=s[0]-p[0];o+=`<rect x="${p[0].toFixed(1)}" y="${(p[1]-ww*.5).toFixed(1)}" width="${ww.toFixed(1)}" height="${(ww*.6).toFixed(1)}" fill="#fff" opacity=".55"/>`}
 const top=P((x0+x1)/2,70);return `<g opacity="${a.toFixed(2)}">${o}${label(top[0]-110,top[1]-24,'7 STORIES',1,40,'#fff')}</g>`}
function storyStack(t){const a=cl((t-13.7)/.4)*(1-cl((t-16.6)/.3));if(a<=0)return '';let o='';
 for(let i=0;i<10;i++){const on=cl((t-13.7-i*.08)/.2);o+=`<rect x="0" y="${i*58}" width="120" height="50" rx="6" fill="${i===0?'#fff':'#3E93BB'}" stroke="${C.ink}" stroke-width="4" opacity="${on}"/>`}
 return `<g transform="translate(1690 140)" opacity="${a}">${o}<path d="M-14 54 H134" stroke="#dff3f8" stroke-width="5" stroke-dasharray="10 6"/>${label(-240,34,'1 SEEN',1,38)}${label(-260,340,'9 HIDDEN',1,38)}</g>`}
function whArrows(fr,t){const a=cl((t-19.6)/.4)*(1-cl((t-22.9)/.3));if(a<=0)return '';
 const l=prj(fr,[-186,-100,0]),r=prj(fr,[187,-100,0]),tp=prj(fr,[215,70,0]),bt=prj(fr,[215,-350,0]);
 const arr=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const h=(x,y,s)=>`M${x-ux*22*s-uy*12} ${y-uy*22*s+ux*12} L${x} ${y} L${x-ux*22*s+uy*12} ${y-uy*22*s-ux*12}`;
  return `<path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]} ${h(q[0],q[1],1)} M${p[0]} ${p[1]} ${h(p[0],p[1],-1).slice(1).replace(/^/,'M')}" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]} ${h(q[0],q[1],1)}" fill="none" stroke="${IK.yel}" stroke-width="6" stroke-linecap="round"/>`};
 return `<g opacity="${a}">${arr(l,r)}${arr(bt,tp)}<text x="${(l[0]+r[0])/2}" y="${l[1]-24}" text-anchor="middle" font-family="Anton" font-size="64" fill="#fff" stroke="${C.ink}" stroke-width="10" paint-order="stroke">W</text><text x="${tp[0]+40}" y="${(tp[1]+bt[1])/2}" font-family="Anton" font-size="64" fill="#fff" stroke="${C.ink}" stroke-width="10" paint-order="stroke">H</text></g>`}
function bubbles(t,tc){const a=(t-tc+.15)/1.1;if(a<0||a>1)return '';const R=rng(5);let o='';for(let i=0;i<60;i++){const x=R()*1920,y0=900+R()*400,s=4+R()*14,v=500+R()*700;const y=y0-a*v;o+=`<circle cx="${(x+Math.sin(a*6+i)*20).toFixed(0)}" cy="${y.toFixed(0)}" r="${s.toFixed(1)}" fill="none" stroke="#e8fbff" stroke-width="2.5" opacity="${(1-a).toFixed(2)}"/>`}return o}
function flash(t){const a=t-6.3;if(a<0||a>.5)return '';return `<rect width="1920" height="1080" fill="#fff" opacity="${(.85*(1-a/.5)).toFixed(2)}"/>`}
function photo(t){return `<rect width="330" height="250" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5"/><rect x="18" y="18" width="294" height="176" fill="#b9cad3"/><rect x="18" y="140" width="294" height="54" fill="#ffffff"/>
 ${hero(120,146,.33,{RH:[198,74],expr:'smile'},t,{})}${lena(205,150,.31,{expr:'smile'},t,{})}<text x="22" y="230" font-family="Special Elite" font-size="22" fill="${C.ink}">DAY 1 — 10:52</text>`}
function photoCards(t){let o='';{const a=t-6.55;if(a>=0&&a<2.3){const ap=ease(cl(a/.35)),out=ease(cl((a-1.8)/.5));o+=`<g transform="translate(${1500+out*40} ${700-ap*20}) rotate(${4-ap*2})" opacity="${(ap*(1-out)).toFixed(2)}">${photo(t)}</g>`}}
 {const a=t-25.5;if(a>=0&&t<29.5){const ap=ease(cl(a/.4)),fl=ease(cl((a-.9)/1.0)),out=ease(cl((t-29.0)/.4));
  o+=`<g transform="translate(960 ${470-ap*30}) scale(${1.9}) rotate(${-3+fl*183}) translate(-165 -125)" opacity="${(ap*(1-out)).toFixed(2)}">${photo(t)}</g>`}}return o}
function whip(t){const a=(t-29.32)/.36;if(a<0||a>1)return '';const k=Math.sin(a*Math.PI);let o='';const R=rng(3);for(let i=0;i<26;i++){const y=R()*1080,h=6+R()*40;o+=`<rect x="${-400+a*2600-R()*600}" y="${y}" width="${700+R()*900}" height="${h}" fill="#f4fbff" opacity="${(.5*k).toFixed(2)}"/>`}
 return `<rect width="1920" height="1080" fill="#f4fbff" opacity="${(.75*k).toFixed(2)}"/>${o}`}
function shotB01(fr,t){const tc=TC;const top=b01Chars(fr,t);
 return world(fr,t,{top,front:1})+bubbles(t,tc)+flash(t)+flashIn(t)+storyStack(t)+whArrows(fr,t)+(t>=13.7?tag(1080,660,'90% UNDER WATER',cl((t-13.7)/.4)*(1-cl((t-16.6)/.3)),{src:'SOURCE: USGS',w:600}):'')+photoCards(t)}
// ---------- flash-forward: the roll (2.66–4.93 s) ----------
function cardBergRoll(th){return `<g transform="translate(260 0) scale(${BSX} 1) translate(-260 0)"><defs><clipPath id="rA"><rect x="-400" y="-600" width="1400" height="690"/></clipPath><clipPath id="rB"><rect x="-400" y="90" width="1400" height="900"/></clipPath>
 <linearGradient id="rG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${IK.glowT}"/><stop offset=".45" stop-color="#3E93BB"/><stop offset="1" stop-color="${IK.glowB}"/></linearGradient></defs>
 <g clip-path="url(#rB)"><g transform="rotate(${th} 260 210)"><path d="${BERG}" fill="url(#rG)"/><path d="${BERG}" fill="none" stroke="${IK.ink}" stroke-width="7" ${NS}/></g></g>
 <g clip-path="url(#rA)"><g transform="rotate(${th} 260 210)"><path d="${BERG}" fill="#f4f8fa"/><path d="M80 24 L120 20 L190 22 L260 19 L330 21 L400 20 L440 24 L438 28 L80 28Z" fill="#fff"/><path d="${BERG}" fill="none" stroke="${IK.ink}" stroke-width="7" ${NS}/></g></g></g>`}
function shotROLL(fr,t){const lt=t-2.66,a=cl(lt/2.27);const th=-72*Math.pow(ease(a),1.3);
 const m=cardM(fr,'berg');const wl=prj(fr,[0,0,0]),L=prj(fr,[-200,0,0]),Rr=prj(fr,[200,0,0]);const R=rng(41);
 let foam='',spray='';for(let i=0;i<26;i++){const side=R()<.5?L[0]+(R()-.3)*90:Rr[0]+(R()-.7)*90,x=side,s=14+R()*34;foam+=`<ellipse cx="${(x+Math.sin(t*6+i)*14).toFixed(0)}" cy="${(wl[1]-4+R()*10).toFixed(0)}" rx="${(s*(1+a)).toFixed(0)}" ry="${(s*.4).toFixed(0)}" fill="#fff" stroke="${C.ink}" stroke-width="3" opacity="${(.6+.4*a).toFixed(2)}"/>`}
 for(let i=0;i<40;i++){const x=L[0]-60+R()*(Rr[0]-L[0]+120),v=200+R()*500,ph=(lt*1.6+R())%1;spray+=`<circle cx="${(x+(R()-.5)*120*ph).toFixed(0)}" cy="${(wl[1]-v*ph+300*ph*ph).toFixed(0)}" r="${(3+R()*8).toFixed(1)}" fill="#eaf8fc" opacity="${(a*(1-ph)).toFixed(2)}"/>`}
 const sk=(1-a*.2)*8*a;const sh=`translate(${(Math.sin(t*70)*sk).toFixed(1)} ${(Math.cos(t*63)*sk).toFixed(1)})`;
 const g=(k,s)=>{const mm=cardM(fr,k);return mm?`<g transform="${M(mm)}">${s}</g>`:''};const sm=cardM(fr,'farSea');
 return `<g transform="${sh}"><rect width="1920" height="1080" fill="#0a1a26"/>${sm?`<g transform="${M(sm)} translate(0 -8000)">${cardFarSky(false)}</g>`:''}${g('farSea',cardFarSea())}${g('fogBack',fogCard(6000,260,3,.75))}
 ${m?`<g transform="${M(m)}">${cardBergRoll(th)}</g>`:''}${g('waterNear',cardWaterNear(t,fr))}${foam}${spray}</g>
 <rect width="1920" height="1080" fill="#3a1410" opacity=".22" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#vig)" opacity=".8"/>
 <g transform="translate(960 120)"><rect x="-200" y="-40" width="400" height="80" rx="10" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/><text x="0" y="18" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="44" fill="#fff">DAY 3</text></g>
 ${lt<.12?`<rect width="1920" height="1080" fill="#fff" opacity="${(1-lt/.12).toFixed(2)}"/>`:''}${t>4.81?`<rect width="1920" height="1080" fill="#fff" opacity="${((t-4.81)/.12).toFixed(2)}"/>`:''}`}
function flashIn(t){const a=t-4.93;if(a<0||a>.25)return '';return `<rect width="1920" height="1080" fill="#fff" opacity="${(1-a/.25).toFixed(2)}"/>`}
// ---------- B02 cast & props ----------
const HELI=[40,70,-40];
function heliPos(t){if(t>=31.3)return HELI;const a=ease(cl((t-29.5)/1.8));return [lerp(-700,HELI[0],a),lerp(260,HELI[1],Math.pow(a,.7)),lerp(-900,HELI[2],a)]}
function rpmAt(t){if(t<38.34)return 30;return Math.max(4,30-(t-38.34)*7)}
function cast(fr,t,list){return list.map(c=>({c,p:place(fr,c.p,c.h)})).filter(o=>o.p).sort((a,b)=>a.p.z-b.p.z).map(({c,p})=>{
 let s=(c.lena?lena:hero)(p.x,p.y,p.sc,c.P,t+(c.lena?1.1:0),Object.assign({shadow:1},c.o||{}));if(c.box)s+=box(p.x,p.y-44*p.sc,p.sc*1.1);if(c.after)s+=c.after(p);return s}).join('')}
function shot3D(fr,t,cs,o){o=o||{};const hp=o.heliP||HELI;const hz=hp[2];
 const ch=cs.filter(c=>c.p[2]>hz),chB=cs.filter(c=>c.p[2]<=hz);
 const top=(o.under||'')+(o.walls?bergWalls(fr,t,o.deep):'')+(o.noPlat?'':plateau(fr,t,o.shadows,o.deep))+(o.pre||'')+cast(fr,t,chB)+(o.noHeli?'':`<g opacity="${o.heliA==null?1:o.heliA}">${heliAt(fr,hp,t,o.rpm||0,o.door,o.pilot)}</g>`)+cast(fr,t,ch)+(o.top||'');
 return world(fr,t,{top,sun:o.sun,noBerg:o.deep,noNear:o.noNear})}
function shake(t,t0,d,amp){const a=(t-t0)/d;if(a<0||a>1)return '';const k=(1-a)*amp;return `translate(${(Math.sin(t*90)*k).toFixed(1)} ${(Math.cos(t*77)*k).toFixed(1)})`}
// S1 time-lapse arrival
function shotS1(fr,t){const hp=heliPos(t);return shot3D(fr,t,[],{heliP:hp,rpm:30,shadows:1})+`<rect width="1920" height="1080" fill="#ffd9a0" opacity="${(.08+.06*Math.sin(t*9)).toFixed(2)}"/>`}
// S2 map
const GL=[[330,40],[420,60],[520,120],[560,200],[540,300],[500,380],[470,480],[440,600],[400,700],[350,800],[300,870],[270,830],[230,740],[200,640],[160,540],[120,440],[90,360],[60,300],[80,240],[130,180],[200,110],[260,60]];
function shotMAP(t){const lt=t-31.98;const z=1+.12*ease(cl(lt/2.7));const px=835,py=380;const pl=GL.map(([x,y])=>`${x+760} ${y+90}`).join(' L');
 const ring=(lt*1.2)%1;
 return `<rect width="1920" height="1080" fill="#2a4a5e"/><g transform="translate(${px} ${py}) scale(${z}) translate(${-px} ${-py})">
 ${waveField(t)}
 <path d="M560 60 L780 40 L800 120 L700 180 L600 200 L540 150Z" fill="#cfc6b3" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M480 560 L600 470 L650 520 L620 640 L540 760 L470 700Z" fill="#cfc6b3" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M${pl}Z" fill="${IK.cream}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M${GL.map(([x,y])=>`${(x-330)*.78+330+760} ${(y-450)*.82+450+90}`).join(' L')}Z" fill="#fff" opacity=".7"/>
 <text x="1090" y="560" text-anchor="middle" font-family="Anton" font-size="64" fill="${C.ink}" opacity=".75" letter-spacing="4">GREENLAND</text>
 <text x="600" y="400" text-anchor="middle" font-family="Special Elite" font-size="34" fill="#cfe3ec">BAFFIN BAY</text>
 <circle cx="${px}" cy="${py}" r="${12+ring*60}" fill="none" stroke="${C.red}" stroke-width="5" opacity="${1-ring}"/><circle cx="${px}" cy="${py}" r="13" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
 ${label(px-330,py+12,'MELVILLE BAY',cl(lt/.4),36,'#fff')}</g>`}
function waveField(t){let o='';for(let i=0;i<9;i++){const y=120+i*110;o+=`<path d="M${-80+(t*20+i*37)%160} ${y} `+Array.from({length:26},()=>'q40 -8 80 0').join(' ')+`" fill="none" stroke="#3f6a80" stroke-width="3"/>`}return o}
// S3 midnight sun
function shotSUN(fr,t){const lt=t-34.72;const h=prj(fr,[-300,0,-9000]);const cx=h[0],cy=h[1]-190,rx=560,ry=120;const q=Math.PI/2+lt*1.9;const sx=cx+Math.cos(q)*rx,sy=cy+Math.sin(q)*ry;
 const a=cl(lt/.5);const path=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff3d1" stroke-width="4" stroke-dasharray="8 12" opacity="${.8*a}"/>`;
 const sun=`<circle cx="${sx}" cy="${sy}" r="120" fill="url(#sunG2)"/><circle cx="${sx}" cy="${sy}" r="26" fill="#fff1cc" stroke="${C.ink}" stroke-width="4"/>`;
 const lab=label(cx-58,cy-ry-22,'NOON',a,34,'#fff')+label(cx-100,cy+ry+44,'MIDNIGHT',a,34,'#fff');
 return shot3D(fr,t,[],{sun:false,noHeli:1,deep:1})+`<defs><radialGradient id="sunG2"><stop offset="0" stop-color="#fff3d1" stop-opacity=".9"/><stop offset=".3" stop-color="#f2b66d" stop-opacity=".45"/><stop offset="1" stop-color="#e59a55" stop-opacity="0"/></radialGradient></defs>${path}${sun}${lab}`+
 `<path d="M0 ${h[1]} H1920" stroke="#fff" stroke-width="3" opacity=".5"/>`+tag(1150,150,'SUN UP 24 HRS',cl((lt-.8)/.4),{src:'SOURCE: VISIT GREENLAND',w:560})}
// S4 drop
function shotDROP(fr,t){const lt=t-38.34;const w=ease(cl((lt-.7)/2.4));const hx=lerp(34,16,w),hz=lerp(-35,-30,w);const walking=lt>.7&&lt<3.1;
 const hp=Object.assign({LH:[84,206],RH:[116,206],expr:'focused'},walking?(({LF,RF})=>({LF,RF}))(walkP(lt*7)):{});
 return shot3D(fr,t,[{lena:1,p:[37,71.2,-37],h:5.6,P:{expr:'calm',LH:[40,180],head:-4}},{p:[hx,70,hz],h:6,P:hp,box:1}],{rpm:rpmAt(t),door:1,deep:1})}
// S5 kit
function itemRope(){return `<g>${[0,1,2,3].map(i=>`<ellipse cx="0" cy="0" rx="${78-i*13}" ry="${56-i*9}" fill="none" stroke="${C.ink}" stroke-width="18"/><ellipse cx="0" cy="0" rx="${78-i*13}" ry="${56-i*9}" fill="none" stroke="#C9A15A" stroke-width="11"/>`).join('')}<path d="M70 20 q30 30 10 70" fill="none" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><path d="M70 20 q30 30 10 70" fill="none" stroke="#C9A15A" stroke-width="11" stroke-linecap="round"/></g>`}
function itemStove(t){const f=1+.12*Math.sin(t*20);return `<g><rect x="-44" y="-10" width="88" height="96" rx="20" fill="#4f7d93" stroke="${C.ink}" stroke-width="6"/><rect x="-30" y="-36" width="60" height="28" rx="6" fill="#7b8088" stroke="${C.ink}" stroke-width="6"/><path d="M-60 -40 H60" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
 <path d="M0 -${50+20*f} q-26 -30 -6 -${70*f} q4 22 16 6 q14 34 -10 ${(64*f).toFixed(0)}Z" transform="translate(0 0)" fill="#F29A3A" stroke="${C.ink}" stroke-width="5"/></g>`}
function itemCold(t){return `<g><rect x="-16" y="-110" width="32" height="170" rx="16" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="-6" y="-40" width="12" height="90" fill="#4FB3BF"/><circle cx="0" cy="72" r="32" fill="#4FB3BF" stroke="${C.ink}" stroke-width="6"/>
 <g transform="translate(80 -70) rotate(${t*30})" stroke="#cfefff" stroke-width="8" stroke-linecap="round">${[0,60,120].map(r=>`<path d="M0 -36 V36" transform="rotate(${r})"/>`).join('')}</g></g>`}
function shotKIT(t){const lt=t-42.29;const pop=(t0)=>{const a=cl((lt-t0)/.3);return {a,s:.6+.4*ease(a)+.08*Math.sin(cl((lt-t0)/.5)*Math.PI)}};
 const items=[[itemRope(),1160,560,.55,'ROPES'],[itemStove(t),1440,560,1.35,'STOVES'],[itemCold(t),1690,560,2.15,'COLD']];
 let o=`<rect width="1920" height="1080" fill="#DCD3BF"/>`+Array.from({length:30},(_,i)=>`<path d="M${i*70} 0 V1080" stroke="#c8bea7" stroke-width="2"/>`).join('')+Array.from({length:16},(_,i)=>`<path d="M0 ${i*70} H1920" stroke="#c8bea7" stroke-width="2"/>`).join('');
 o+=`<ellipse cx="560" cy="890" rx="260" ry="30" fill="#000" opacity=".15"/>`+hero(560,hipOn(880,1.75),1.75,{LH:[56,232],RH:[150,232],RG:1,expr:'determined',head:-3},t,{})+box(560+50*1.75,hipOn(880,1.75)-12*1.75+44,1.2);
 items.forEach(([g,x,y,t0,lab])=>{const p=pop(t0);if(p.a<=0)return;o+=`<g transform="translate(${x} ${y}) scale(${p.s})" opacity="${p.a}">${g}</g>${label(x-70,y+190,lab,p.a,40,C.ink).replace('stroke="#1E1B18" stroke-width="4"','')}`});
 return o+tag(80,170,'YOU: FIELD TECH',cl(lt/.3),{w:470})}
// S6a / S6b Lena intro
function shotLENA(fr,t){const lt=t-45.58;return shot3D(fr,t,[{lena:1,p:[37,71.2,-37],h:5.6,P:{expr:'smile',LH:[56,210],RH:[150,226],head:4}}],{rpm:rpmAt(t),door:1,deep:1})+tag(1180,160,'LENA',cl((lt-.3)/.35),{src:'GLACIOLOGIST',w:380})}
function shotLENA2(fr,t){const lt=t-48.41;const qs=[[0,-60,-.0],[50,-30,.35],[-40,-10,.7],[20,-90,1.05]];
 const after=p=>qs.map(([dx,dy,t0])=>{const a=cl((lt-t0)/.25);if(a<=0)return '';const s=p.sc*(1.1+.2*Math.sin(cl((lt-t0)/.4)*Math.PI));return `<text x="${p.x+dx*p.sc*3}" y="${p.y-300*p.sc+dy*p.sc*2}" font-family="Anton" font-size="${(120*s).toFixed(0)}" fill="${IK.cream}" stroke="${C.ink}" stroke-width="${(10*s).toFixed(1)}" paint-order="stroke" opacity="${a}">?</text>`}).join('');
 return shot3D(fr,t,[{p:[16,70,-30],h:6,P:{expr:'calm',LH:[60,232],RH:[140,232],head:6}},{lena:1,p:[37,71.2,-37],h:5.6,P:{expr:'focused',LH:[110,170],RH:[150,140],RG:1,head:-6},after}],{rpm:rpmAt(t),door:1,deep:1})+''}
// S7 fold
function shotFOLD(fr,t){const lt=t-50.75;const step=ease(cl((lt-.25)/.6));const fold=ease(cl((lt-1.0)/.25));
 const lp=[lerp(37,34,step),lerp(71.2,70,step),lerp(-37,-33,step)];
 const LP={expr:fold>.5?'shock':'calm',head:fold*-8,LF:[lerp(90,70,fold),lerp(338,318,fold)],RF:[lerp(110,140,fold),lerp(338,330,fold)],LH:[lerp(54,30,fold),lerp(232,190,fold)],RH:[lerp(146,170,fold),lerp(232,200,fold)]};
 const run=ease(cl((lt-1.5)/1.3));const hx=lerp(16,27,run);const HP=Object.assign({expr:lt>1.2?'worried':'calm',head:lt>1.2?8:0},run>0&&run<1?(({LF,RF})=>({LF,RF}))(walkP(lt*9)):{});
 const puff=(p)=>{const a=(lt-1.15)/.7;if(a<0||a>1)return '';return [0,1,2,3,4].map(i=>`<circle cx="${p.fx+(i-2)*30*p.sc*3*a}" cy="${p.fy-10*a}" r="${(18+20*a)*p.sc*3}" fill="#fff" opacity="${(.8*(1-a)).toFixed(2)}" stroke="${C.ink}" stroke-width="2"/>`).join('')};
 return `<g transform="${shake(t,51.8,.35,9)}">`+shot3D(fr,t,[{p:[hx,70,-30],h:6,P:HP},{lena:1,p:lp,h:5.6,P:LP,o:{lean:fold*-12,drop:fold*20},after:puff}],{rpm:rpmAt(t),door:1,deep:1})+`</g>`}
// S8 ankle ECU
function shotANKLE(t){const lt=t-53.76;const z=1+.04*lt/4.3;
 const pole=ease(cl((lt-.6)/.6));const wraps=[1.7,2.4,3.1].map(t0=>ease(cl((lt-t0)/.35)));
 let o=`<rect width="1920" height="1080" fill="#e9f1f5"/><g filter="url(#soft2)" opacity=".5"><rect x="-50" y="80" width="2100" height="40" fill="#3E5C76"/><path d="M200 0 L260 80" stroke="#1E1B18" stroke-width="30"/></g>
 <path d="M0 720 Q480 690 960 712 T1920 700 V1080 H0Z" fill="#fff" stroke="${C.ink}" stroke-width="6"/>`;
 const leg=`<path d="M760 -40 L700 620 Q690 700 760 706 L860 706 Q920 690 905 610 L980 -40Z" fill="${LC.pant}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M800 40 L760 560" stroke="${LC.pantD}" stroke-width="10"/>
  <ellipse cx="800" cy="640" rx="130" ry="80" fill="#e0442f" opacity="${(.18+.06*Math.sin(t*5)).toFixed(2)}" filter="url(#soft)"/>
  <path d="M650 640 Q640 600 700 590 L900 600 Q1000 610 1120 700 Q1160 740 1100 770 L700 772 Q640 760 650 640Z" fill="${C.boot}" stroke="${C.ink}" stroke-width="8"/><path d="M680 740 H1120" stroke="#1a1d22" stroke-width="14"/>`;
 const px=lerp(1500,935,pole);
 const pl=`<g transform="rotate(4 ${px} 300)"><rect x="${px-14}" y="-60" width="28" height="740" rx="12" fill="#AEB6BD" stroke="${C.ink}" stroke-width="7"/><rect x="${px-14}" y="300" width="28" height="18" fill="#8d959c"/></g>`;
 const wr=wraps.map((a,i)=>{if(a<=0)return '';const y=120+i*170;return `<g opacity="${a}"><path d="M${700-i*14} ${y} L${975} ${y-14} L${978} ${y+30} L${697-i*14} ${y+46}Z" transform="translate(${(1-a)*80} 0)" fill="#E9E4DA" stroke="${C.ink}" stroke-width="6"/></g>`}).join('');
 const mx=lerp(1700,1100,ease(cl((lt-.3)/.5)))+Math.sin(lt*6)*8;const mitts=`<g transform="translate(${mx} 260) rotate(-20)"><ellipse rx="70" ry="58" fill="${C.ink}"/><ellipse cx="-50" cy="-30" rx="26" ry="20" fill="${C.ink}"/></g><g transform="translate(${mx+40} 520) rotate(-30)"><ellipse rx="70" ry="58" fill="${C.ink}"/></g>`;
 o+=`<g transform="translate(960 540) scale(${z}) translate(-960 -540)">${leg}${pl}${wr}${mitts}</g>`;
 return o+tag(80,170,'SPRAIN · NOT BROKEN',cl((lt-.3)/.35),{w:560})}
// S9 fine
function shotFINE(fr,t){const lt=t-58.05;const notFine=lt>1.15;const wob=Math.sin(lt*4)*3+(notFine?-7*Math.sin(cl((lt-1.15)/.6)*Math.PI):0);
 return shot3D(fr,t,[{p:[4,70,-30],h:6,P:{expr:notFine?'worried':'calm',LH:[90,196],RH:[110,196],head:6}},
  {lena:1,p:[15,70,-32],h:5.6,P:{expr:notFine?'worried':'smile',RH:[158,150],RG:1,LH:[46,226],splint:1,head:-4,LF:[92,338],RF:[112,334]},o:{lean:wob}}],{rpm:0,door:1,deep:1})}
