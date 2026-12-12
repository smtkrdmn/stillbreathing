// ===== Hero G4 body test: straight limbs, stockier proportions (head, beanie, face, parka unchanged) =====
// Local body space 200 wide, ground at y=348 (same as G3, so hipOn/placement code still works).
const G4={F:.205,FY:.232,HEADY:100,SH:[[63,166],[137,166]],HIP:[[89,236],[111,236]],ARM:[42,42],LEG:[53,53],FOOTY:342};
const STAND4={LH:[55,250],RH:[145,250],LF:[89,342],RF:[111,342]};
function limb(sx,sy,tx,ty,l1,l2,bend,col,w){ // straight two-segment; at full reach it is one straight line
 const d=Math.hypot(tx-sx,ty-sy);let e;
 if(d>=l1+l2-1){const k=(l1+l2)/Math.max(d,1);tx=sx+(tx-sx)*Math.min(1,k);ty=sy+(ty-sy)*Math.min(1,k);e=[(sx+tx)/2,(sy+ty)/2]}
 else{const r=ik(sx,sy,tx,ty,l1,l2,bend);e=[r[0],r[1]]}
 return {svg:seg2(sx,sy,e[0],e[1],tx,ty,col,w),hx:tx,hy:ty,ex:e[0],ey:e[1]}}
function bootG4(x,y,flip){return `<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)"><path d="M-9 -10 h16 l16 12 q3 9 -6 9 h-32 q-6 0 -5 -9Z" fill="${C.boot}" ${S(2.6)}/></g>`}
function heroG4(P,t){P=Object.assign({},STAND4,P);
 const br=1+.012*Math.sin(t*2*Math.PI/3.2);
 const [Ls,Rs]=G4.SH,[Lh,Rh]=G4.HIP;
 const la=limb(Ls[0],Ls[1],P.LH[0],P.LH[1],G4.ARM[0],G4.ARM[1],1,C.red,11);
 const ra=limb(Rs[0],Rs[1],P.RH[0],P.RH[1],G4.ARM[0],G4.ARM[1],-1,C.red,11);
 const ll=limb(Lh[0],Lh[1],P.LF[0],P.LF[1],G4.LEG[0],G4.LEG[1],-1,C.navy,9);
 const rl=limb(Rh[0],Rh[1],P.RF[0],P.RF[1],G4.LEG[0],G4.LEG[1],1,C.navyD,9);
 const legs=rl.svg+bootG4(rl.hx+3,rl.hy+2,false)+ll.svg+bootG4(ll.hx-3,ll.hy+2,true);
 const coat=`<g transform="translate(100 240) scale(1 ${br}) translate(-100 -240)">
  <path d="M74 150 Q100 144 126 150 Q138 154 139 170 L141 240 Q100 246 59 240 L61 170 Q62 154 74 150Z" fill="${C.red}" ${S(2.6)}/>
  <path d="M67 172 Q64 196 64 222" fill="none" stroke="${C.redL}" stroke-width="5" stroke-linecap="round"/>
  <path d="M100 162 V243" ${S(2.4)}/><path d="M75 212 h14 M111 212 h14" ${S(2.4)}/>
  <path d="M60 233 Q100 239 140 233" fill="none" stroke="${C.redD}" stroke-width="2"/>
  <g transform="translate(100 160) scale(1.05 1.0) translate(-100 -134)">${hoodF}</g></g>`;
 const hd=`<g transform="translate(100 ${G4.HEADY}) rotate(${P.head||0}) scale(${G4.F} ${G4.FY}) translate(-515 -505)">${head('front',P.expr||'calm')}</g>`;
 const mL=mitt(la.hx,la.hy,Math.atan2(la.hy-la.ey,la.hx-la.ex)*57-90),mR=mitt(ra.hx,ra.hy,Math.atan2(ra.hy-ra.ey,ra.hx-ra.ex)*57-90);
 return `${legs}${coat}${P.paint?HATCH4:''}${la.svg}${mL}${ra.svg}${mR}${hd}`;
}
function walkP4(ph){const s=Math.sin(ph),c=Math.cos(ph);return {LF:[89+s*18,342-Math.max(0,c)*8],RF:[111-s*18,342-Math.max(0,-c)*8],LH:[55-s*14,248],RH:[145+s*14,248]}}

// ---- hand-painted look: wobbly ink, crayon grain inside fills, hatch shading ----
const PAINT_DEFS=`<filter id="hp" x="-10%" y="-10%" width="120%" height="120%">
 <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="w"/>
 <feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".32 .035" numOctaves="3" seed="8" result="g"/>
 <feColorMatrix in="g" type="matrix" values="0 0 0 0 .62  0 0 0 0 .6  0 0 0 0 .62  1.5 0 0 0 -.62" result="dk"/>
 <feComposite in="dk" in2="d" operator="in" result="dki"/>
 <feBlend in="dki" in2="d" mode="multiply" result="m1"/>
 <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0 0" result="lt"/>
 <feComposite in="lt" in2="d" operator="in" result="lti"/>
 <feBlend in="lti" in2="m1" mode="screen" result="m2"/>
 <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="21" result="p"/>
 <feColorMatrix in="p" type="matrix" values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .06 0" result="pg"/>
 <feComposite in="pg" in2="d" operator="in" result="pgi"/>
 <feComposite in="pgi" in2="m2" operator="over" result="m3"/>
 <feColorMatrix in="m3" type="saturate" values="1.08" result="s"/>
 <feComponentTransfer in="s"><feFuncR type="linear" slope="1.06" intercept="-.02"/><feFuncG type="linear" slope="1.06" intercept="-.02"/><feFuncB type="linear" slope="1.06" intercept="-.02"/></feComponentTransfer>
</filter>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V7" stroke="#5e1f1c" stroke-width="2.4" opacity=".75"/></pattern>
<pattern id="hatchN" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V6" stroke="#0f1424" stroke-width="2" opacity=".7"/></pattern>`;
// hatch shading on the shadow side of the parka and legs (light from upper left)
const HATCH4=`<path d="M122 156 Q136 160 139 176 L141 240 Q128 243 118 243 Q126 200 122 156Z" fill="url(#hatch)"/>
<path d="M104 238 H118 V338 H104Z" fill="url(#hatchN)"/>`;
function heroG4P(P,t){return `<g filter="url(#hp)">${heroG4(Object.assign({paint:1},P),t)}</g>`}
