// ---------- world ----------
const SC=1.7; // hero scale
// holds on the rock face (world coords). Hands alternate, feet follow 2 holds below.
const HOLDS=[[1000,1560],[1245,1480],[985,1380],[1255,1290],[1005,1190],[1240,1100],[995,1010],[1250,930]];
const FOOT=HOLDS.map(([x,y],i)=>[i%2?1165:1070,y+500]);
const LEDGE_Y=880;
function rockFace(){ // jagged slab
 return 'M640 2300 L700 1900 L760 1720 L730 1520 L800 1330 L770 1150 L840 990 L900 940 L930 900 L1010 885 L1400 885 L1470 920 L1540 1000 L1510 1180 L1590 1360 L1560 1560 L1640 1760 L1620 2000 L1700 2300Z'}
function crackLines(){const R=rng(21);let o='';for(let i=0;i<40;i++){const x=760+R()*800,y=930+R()*1300;let d=`M${x.toFixed(0)} ${y.toFixed(0)}`;let cx=x,cy=y;for(let k=0;k<4;k++){cx+=R()*40-20;cy+=12+R()*30;d+=` L${cx.toFixed(0)} ${cy.toFixed(0)}`}o+=`<path d="${d}" fill="none" stroke="#1E1B18" stroke-width="${2+R()*2.5}" opacity=".7" stroke-linecap="round"/>`}return o}
function holdsArt(){return HOLDS.concat(FOOT).map(([x,y],i)=>`<path d="M${x-26} ${y+6} q26 -16 52 0 q-8 10 -26 10 q-18 0 -26 -10Z" fill="#6b5d50" stroke="#1E1B18" stroke-width="4"/><path d="M${x-18} ${y+1} q18 -9 36 0" fill="none" stroke="#a8977f" stroke-width="3" opacity=".8"/>`).join('')}
function stal(x,top,len,w){return `<path d="M${x-w} ${top} Q${x-w*.6} ${top+len*.6} ${x} ${top+len} Q${x+w*.6} ${top+len*.6} ${x+w} ${top}Z" fill="#5a4e44" stroke="#1E1B18" stroke-width="5"/><path d="M${x-w*.4} ${top+10} Q${x-w*.2} ${top+len*.5} ${x} ${top+len*.85}" fill="none" stroke="#9a8a76" stroke-width="3" opacity=".6"/>`}
function strokes(seed,n,x0,x1,y0,y1,cols,wmin,wmax,op){const R=rng(seed);let o='';for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),y=y0+R()*(y1-y0),l=30+R()*90,a=(R()-.5)*.9+(R()<.5?0:Math.PI/2*0.25),c=cols[Math.floor(R()*cols.length)];const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l,mx=(x+ex)/2+(R()-.5)*20,my=(y+ey)/2+(R()-.5)*20;o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} Q${mx.toFixed(0)} ${my.toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="${c}" stroke-width="${(wmin+R()*(wmax-wmin)).toFixed(1)}" stroke-linecap="round" fill="none" opacity="${(op*(.5+R())).toFixed(2)}"/>`}return o}
const ROCK_STROKES=strokes(31,520,640,1700,880,2300,['#2a221c','#3a2f27','#c9b08a','#a38c6c','#55483c','#7a6650'],5,16,.16);
const WALL_STROKES=strokes(47,700,0,1920,-1200,2200,['#1c1814','#2b241e','#8f7a60','#6b5c4b','#5a4d40'],8,24,.12);
const STRATA=Array.from({length:22},(_,i)=>{const R=rng(100+i);const y=-1100+i*150+R()*60;let d=`M-50 ${y.toFixed(0)}`;for(let x=0;x<=2000;x+=100)d+=` L${x} ${(y+Math.sin(x*.004+i)*30+(R()-.5)*14).toFixed(0)}`;return `<path d="${d}" stroke="#14110e" stroke-width="${3+R()*5}" fill="none" opacity="${.18+R()*.2}" stroke-linecap="round"/>`}).join('');
const ROCK_STRATA=Array.from({length:16},(_,i)=>{const R=rng(200+i);const y=950+i*85+R()*40;let d=`M600 ${y.toFixed(0)}`;for(let x=640;x<=1720;x+=60)d+=` L${x} ${(y+Math.sin(x*.006+i*2)*16+(R()-.5)*10).toFixed(0)}`;return `<path d="${d}" stroke="#1E1B18" stroke-width="${2+R()*3}" fill="none" opacity="${.25+R()*.25}" stroke-linecap="round"/>`}).join('');
const MINERAL=Array.from({length:9},(_,i)=>{const R=rng(300+i);const x=700+R()*900,y=900+R()*500,l=200+R()*500;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${((R()-.5)*30).toFixed(0)} ${(l/2).toFixed(0)} ${((R()-.5)*20).toFixed(0)} ${l.toFixed(0)}" stroke="${R()<.5?'#d8cdb4':'#9a8468'}" stroke-width="${6+R()*10}" opacity=".22" fill="none" stroke-linecap="round"/>`}).join('');
function climbFrame(t){
 const blink=(t%3.6)<.12;
 // choreography: 0-1.0 look up in water; 1.0-8.6 climb 6 steps; 8.6-10 pull onto ledge, stand, breathe
 const N=6,T0=1.0,T1=8.2;const st=(t-T0)/(T1-T0)*N;let k=Math.max(0,Math.min(N-1,Math.floor(st))),u=t<T0?0:t>T1?1:st-k;
 const hA=(i)=>HOLDS[Math.min(HOLDS.length-1,i)],fA=(i)=>FOOT[Math.min(FOOT.length-1,i)];
 // at step k: hands on holds k,k+1 (moving hand goes from k to k+2), body rises
 let lh,rh,lf,rf,hip;
 const arc=(p,q,s)=>[lerp(p[0],q[0],s),lerp(p[1],q[1],s)-Math.sin(s*Math.PI)*40];
 const cl=x=>Math.max(0,Math.min(1,x)),bump=x=>Math.sin(cl(x)*Math.PI);const mv=ease(cl((u-.14)/.34)),rise=ease(cl((u-.5)/.38));
 const handFix=hA(k+1),handFrom=hA(k),handTo=hA(k+2);
 const moving=arc(handFrom,handTo,mv);
 const footFix=fA(k+1),footMove=arc(fA(k),fA(k+2),ease(cl((u-.74)/.22)));
 const odd=k%2===1;
 if(!odd){lh=moving;rh=handFix;lf=footMove;rf=footFix}else{rh=moving;lh=handFix;rf=footMove;lf=footFix}
 const y0=(hA(k)[1]+hA(k+1)[1])/2+330,y1=(hA(k+1)[1]+hA(k+2)[1])/2+330;
 const side=odd?-1:1,shw=bump((u-.04)/.8);let hipY=lerp(y0,y1,rise)+14*bump((u-.4)/.14)-7*bump((u-.88)/.12),hipX=1120+side*24*shw;let lean=side*5*shw;let expr=blink?'blink':(rise>0&&rise<1?'strain':'determined'),headR=-6-side*12*bump((u-.08)/.5),LG=1,RG=1;let pb=u<.14||u>.9?.02*Math.sin(t*9):0;
 if(t<T0){hipY=y0+30;lean=0;hipX=1120;expr=blink?'blink':'worried';headR=-12+Math.sin(t*2)*2;}
 if(t>T1){lean=0;hipX=1120;const v=ease(Math.min(1,(t-T1)/1.2));hipY=lerp(y1,LEDGE_Y-158,v);lh=[lerp(lh[0],1060,v),lerp(lh[1],LEDGE_Y-150,v)];rh=[lerp(rh[0],1180,v),lerp(rh[1],LEDGE_Y-150,v)];lf=[lerp(lf[0],1090,v),lerp(lf[1],LEDGE_Y+2,v)];rf=[lerp(rf[0],1150,v),lerp(rf[1],LEDGE_Y+2,v)];
   if(t-T1>=1.2){const w=t-T1-1.2;lh=[1065,LEDGE_Y-150+Math.sin(w*6)*3];rh=[1175,LEDGE_Y-150+Math.sin(w*6)*3];}
   expr=blink?'blink':(t<T1+.9?'exhausted':'determined');headR=t>T1+.9?10:0;LG=0;RG=0}
 if(t>=T0&&t<=T1){if(!odd)LG=mv<1?0:1;else RG=mv<1?0:1;}
 // world -> local transform
 const ox=hipX-100*SC,oy=hipY-244*SC;const lr=-lean*Math.PI/180;const L=p=>{const dx=p[0]-hipX,dy=p[1]-hipY;const x=hipX+dx*Math.cos(lr)-dy*Math.sin(lr),y=hipY+dx*Math.sin(lr)+dy*Math.cos(lr);return [(x-ox)/SC,(y-oy)/SC]};
 const P={LH:L(lh),RH:L(rh),LF:L(lf),RF:L(rf),expr,head:headR,LG,RG,breath:t>T1+1?.03*Math.sin(t*7):pb};
 const heroG=`<g filter="url(#boilS)"><g transform="rotate(${lean} ${hipX} ${hipY})"><g transform="translate(${ox} ${oy}) scale(${SC})">${heroIK(P,t)}</g></g></g>`;
 const camY=Math.min(0,Math.max(-1150,540-(hipY-200)));const water=lerp(2050,1720,t/10);
 const lampX=ox+100*SC,lampY=oy+40*SC+camY;
 const R=rng(9);
 const defs=`<filter id="rock" x="0" y="0" width="1920" height="3000" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".011 .02" numOctaves="5" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="9" lighting-color="#ffd9a0" result="l"><fePointLight x="${lampX}" y="${lampY-camY}" z="260"/></feDiffuseLighting><feTurbulence type="fractalNoise" baseFrequency=".004 .009" numOctaves="3" seed="7" result="m"/><feColorMatrix in="m" type="matrix" values="0.55 0 0 0 0.45  0.55 0 0 0 0.45  0.55 0 0 0 0.45  0 0 0 0 1" result="mc"/><feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1="1.25" k2="0" k3="0" k4="0" result="c1"/><feBlend in="mc" in2="c1" mode="multiply" result="c0"/><feComposite in="c0" in2="c0" operator="arithmetic" k1="0" k2="1.3" k3="0" k4="0" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>
 <filter id="wall" x="0" y="-1200" width="1920" height="3400" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".0028 .006" numOctaves="3" seed="2" result="m"/><feColorMatrix in="m" type="matrix" values="0.55 0 0 0 0.45  0.55 0 0 0 0.45  0.55 0 0 0 0.45  0 0 0 0 1" result="mc"/><feTurbulence type="fractalNoise" baseFrequency=".006 .014" numOctaves="5" seed="11" result="n"/><feDiffuseLighting in="n" surfaceScale="7" lighting-color="#c9b28a" result="l"><fePointLight x="${lampX}" y="${(lampY-camY*.5)}" z="500"/></feDiffuseLighting><feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="b0"/><feBlend in="mc" in2="b0" mode="multiply" result="b"/><feComposite in="b" in2="b" operator="arithmetic" k1="0" k2="1.3" k3="0" k4="0"/></filter>
 <filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".04" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
 <filter id="boil" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${Math.floor(t*8)%4+1}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="boilS" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="${Math.floor(t*8)%4+1}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="paper" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".9 .12" numOctaves="3" seed="5" result="p"/><feColorMatrix in="p" values="0 0 0 0 .9  0 0 0 0 .88  0 0 0 0 .85  0 0 0 -1.6 1.05"/></filter><clipPath id="rc"><path d="${rockFace()}"/></clipPath><filter id="bl"><feGaussianBlur stdDeviation="7"/></filter>
 <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${Math.floor(t*12)%5}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .07 0"/></filter>
 <radialGradient id="dark" cx="${lampX/1920}" cy="${lampY/1080}" r=".75"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#05080a" stop-opacity=".25"/><stop offset="1" stop-color="#05080a" stop-opacity=".82"/></radialGradient>
 <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8793" stop-opacity=".85"/><stop offset="1" stop-color="#0b2329" stop-opacity=".98"/></linearGradient>`;
 const wallLayer=`<g filter="url(#boil)"><g transform="translate(0 ${camY*.45})"><rect x="0" y="-1200" width="1920" height="3400" fill="#5c544b" filter="url(#wall)"/><g opacity=".6">${STRATA}</g>${WALL_STROKES}<g opacity=".8">${Array.from({length:14},(_,i)=>stal(70+i*140+(i%3)*20,-60,90+(i*37)%120,18+(i%4)*5)).join('')}</g><path d="M0 1500 Q400 1440 700 1520 L700 2200 L0 2200Z" fill="#3b342d" opacity=".7"/></g></g>`;
 const faceLayer=`<g transform="translate(0 ${camY})"><g filter="url(#boil)"><path d="${rockFace()}" fill="#8c7c6a" filter="url(#rock)"/><g clip-path="url(#rc)">${ROCK_STRATA}${MINERAL}${ROCK_STROKES}</g><g filter="url(#ink)"><path d="${rockFace()}" fill="none" stroke="#1E1B18" stroke-width="9" stroke-linejoin="round"/>${crackLines()}</g>
  <path d="M960 1000 Q980 1200 950 1500" fill="none" stroke="#bfe6ee" stroke-width="4" opacity=".35"/><path d="M1400 950 Q1420 1250 1390 1600" fill="none" stroke="#bfe6ee" stroke-width="3" opacity=".3"/>
  <path d="M920 880 L1450 870 L1490 905 L1460 930 L940 935Z" fill="#7a6a5a" filter="url(#rock)"/><path d="M920 880 L1450 870 L1490 905 L1460 930 L940 935Z" fill="none" stroke="#1E1B18" stroke-width="8" filter="url(#ink)"/>
  ${holdsArt()}</g>${heroG}
  <rect x="0" y="${water}" width="1920" height="1400" fill="url(#wt)"/>${[0,1,2].map(j=>`<path d="M-200 ${water+j*14} `+Array.from({length:30},()=>`q40 ${j%2?-7:7} 80 0`).join(' ')+`" fill="none" stroke="#9fe3ea" stroke-width="${j?2:6}" opacity="${j?.35:.95}" transform="translate(${(t*(25+j*18))%160-160} 0)"/>`).join('')}
  ${Array.from({length:12},(_,j)=>{const x=(j*173+t*20)%1920;return `<path d="M${x} ${water+30+j*22} q30 -6 60 0" stroke="#bff1f6" stroke-width="2" opacity=".25" fill="none"/>`}).join('')}
  ${Array.from({length:9},(_,j)=>bub(150+j*200+Math.sin(t*2+j)*14, water+60+((t*80+j*70)%340), 4+j%4*2)).join('')}
  ${[0,1,2].map(j=>{const ph=(t*.9+j*.33)%1;const x=1300+j*90;return `<circle cx="${x}" cy="${lerp(900,water,ph)}" r="4" fill="#bff1f6" opacity="${ph<.97?.8:0}"/><ellipse cx="${x}" cy="${water}" rx="${ph>.9?(ph-.9)*300:0}" ry="${ph>.9?(ph-.9)*60:0}" fill="none" stroke="#bff1f6" stroke-width="2" opacity=".6"/>`}).join('')}</g>`;
 const motes=Array.from({length:60},(_,k)=>{const x=(k*97+t*(8+k%5*3))%1920,y=(k*53+Math.sin(t*.7+k)*40+t*6)%1080;const d=Math.hypot(x-lampX,y-lampY);return `<circle cx="${x}" cy="${y}" r="${1.2+k%3}" fill="#ffe9b0" opacity="${Math.max(0,.6-d/900)}"/>`}).join('');
 const beamAng=t<T0?-95:t<T1?-88:(t>T1+.9?-20:-60);
 const beam=`<g transform="translate(${lampX} ${lampY}) rotate(${beamAng})"><path d="M0 0 L1100 -210 L1100 210Z" fill="#ffe3a3" opacity=".09"/><path d="M0 0 L1100 -90 L1100 90Z" fill="#ffe3a3" opacity=".07"/></g>`;
 const near=`<g transform="translate(0 ${camY*1.5})" filter="url(#bl)"><path d="M-60 2400 L-60 900 Q140 1100 170 1500 Q200 1900 380 2400Z" fill="#0d1012"/><path d="M1990 2600 L1990 1200 Q1760 1300 1730 1700 Q1700 2100 1560 2600Z" fill="#0d1012"/>${stal(1650,-200- camY*0,260,40).replace(/#5a4e44/,'#0d1012')}</g>`;
 const fade=t<.4?`<rect width="1920" height="1080" fill="#000" opacity="${1-t/.4}"/>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs>${defs}</defs><rect width="1920" height="1080" fill="#0f1316"/>${wallLayer}${faceLayer}<rect width="1920" height="1080" fill="url(#dark)"/>${beam}${motes}${near}<rect width="1920" height="1080" filter="url(#paper)" style="mix-blend-mode:multiply" opacity=".55"/><rect width="1920" height="1080" filter="url(#gr)"/>${fade}</svg>`;
}

