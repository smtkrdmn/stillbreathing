// ================= V1 cold-open preview (0:00-1:02) =================
const cl=x=>Math.max(0,Math.min(1,x)),bump=x=>Math.sin(cl(x)*Math.PI);
const W=1920,Hh=1080;
// ---------- captions ----------
const CAP=[
 ["THE WATER CLIMBS ONE STORY EVERY 10 MINUTES.",["ONE","STORY"]],
 ["YOU ARE A QUARTER MILE FROM DAYLIGHT.",["QUARTER","MILE"]],
 ["ONE LAP AROUND A HIGH SCHOOL TRACK, IN THE DARK.",["TRACK,"]],
 ["AND THE ONLY WAY OUT JUST WENT UNDER.",["UNDER."]],
 ["SO YOU DO THE STRANGEST THING A DROWNING PERSON CAN DO.",["STRANGEST"]],
 ["YOU CLIMB INTO A DEAD END.",["DEAD","END."]],
 ["BECAUSE WATER CAN'T FILL A ROOM IF THE AIR CAN'T LEAVE.",["AIR"]],
 ["THAT'S THE PLAN.",["PLAN."]],
 ["IT HAS ONE FLAW.",["FLAW."]],
 ["YOU STILL HAVE TO BREATHE.",["BREATHE."]],
 [null,[]],
 ["A STEEL GATE IN A HILLSIDE. A CLIPBOARD ON A NAIL.",["GATE","CLIPBOARD"]],
 ["YOU WRITE YOUR NAME. TIME IN: 10:12.",["10:12."]],
 ["THE SKY IS BLUE. THE FORECAST SAID CLEAR.",["CLEAR."]],
 ["YOUR CAVING PARTNER CANCELLED THIS MORNING.",["CANCELLED"]],
 ["YOU CAME ANYWAY.",["ANYWAY."]],
 ["YOU CHECK YOUR PACK AT THE GATE.",["PACK"]],
 ["TWO HEADLAMPS. TWO FOOD BARS. ONE EMERGENCY BLANKET.",["BLANKET."]],
 ["A WATER BOTTLE. 400 FEET OF YELLOW CORD.",["400","FEET"]],
 ["A DAY TRIP. NOTHING MORE.",["NOTHING","MORE."]],
 ["BEHIND YOU, A DOG SITS DOWN IN THE GRAVEL.",["DOG"]],
 ["SCRUFFY. MUDDY PAWS. NO COLLAR.",["NO","COLLAR."]],
 ["HE BELONGS TO THE FARM AT THE END OF THE ROAD.",["FARM"]],
];
function chunks(txt){const w=txt.split(' ');const out=[];let cur=[];
 w.forEach((x,i)=>{cur.push(x);const punct=/[.,:]$/.test(x)&&!/^\d+:\d+\.?$/.test(x)||/\.$/.test(x);const len=cur.join(' ').length;
  if(cur.length>=3||punct||(cur.length>=2&&len>13)||i===w.length-1){out.push(cur);cur=[]}});return out}
// captions: manual CAP entries win; otherwise use the auto caption baked into the timeline (build.py)
function capOf(i){const c=CAP[i];if(c&&c[0])return c;if(c&&c[0]===null)return c;const a=TL[i]&&TL[i].cap;return a?[a.text,a.keys]:[null,[]]}
const _CH={},_WT={};
function chOf(i){if(!(i in _CH)){const c=capOf(i);_CH[i]=c[0]?chunks(c[0]):[];const ch=_CH[i];const wts=ch.map(x=>x.join(' ').length+3);const tot=wts.reduce((a,b)=>a+b,0);let a=0;_WT[i]=wts.map(w=>{const s=a/tot;a+=w;return s})}return [_CH[i],_WT[i]]}
function caption(i,lt){
 const c=capOf(i);if(!c[0])return '';const sp=TL[i].speech;if(lt>sp+0.25)return '';
 const [CHi,WTi]=chOf(i);const fr=Math.min(.999,lt/sp);let k=0;WTi.forEach((s,j)=>{if(fr>=s)k=j});
 const ch=CHi[k];const cs=WTi[k]*sp;const pop=1+.08*(1-ease((lt-cs)/.12));
 const keys=c[1];
 let parts=ch.map(w=>`<tspan fill="${keys.includes(w)||keys.includes(w.replace(/[.,:!?]$/,''))?C.red:'#fff'}">${w.replace(/[.,]$/,'')}</tspan>`).join(' ');
 return `<g transform="translate(960 905) scale(${pop})"><text x="0" y="0" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="96" stroke="${C.ink}" stroke-width="14" paint-order="stroke" stroke-linejoin="round" letter-spacing="2">${parts}</text></g>`;
}
// ---------- shared defs ----------
function DEFS(t){const sd=Math.floor(t*8)%4+1;return `
<filter id="boil" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${sd}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="boilS" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="${sd}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="boilB" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="1" seed="${sd}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="paper" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".9 .12" numOctaves="3" seed="5" result="p"/><feColorMatrix in="p" values="0 0 0 0 .9  0 0 0 0 .88  0 0 0 0 .85  0 0 0 -1.6 1.05"/></filter>
<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${Math.floor(t*12)%5}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .07 0"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="6"/></filter><filter id="soft2"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="cloud" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="60" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="3"/></filter>
<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8793" stop-opacity=".88"/><stop offset="1" stop-color="#0b2329" stop-opacity=".98"/></linearGradient>`}
// lit, mottled painted texture (same recipe as rig v0.4)
const MONO='values="0.55 0 0 0 0.45  0.55 0 0 0 0.45  0.55 0 0 0 0.45  0 0 0 0 1"';
function tex(id,box,light,o){o=o||{};const [x,y,w,h]=box;
 const L=light.dist?`<feDistantLight azimuth="${light.az}" elevation="${light.el}"/>`:`<fePointLight x="${light.x}" y="${light.y}" z="${light.z}"/>`;
 return `<filter id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="${o.f||'.011 .02'}" numOctaves="5" seed="${o.seed||4}" result="n"/><feDiffuseLighting in="n" surfaceScale="${o.ss||8}" lighting-color="${o.lc||'#ffd9a0'}" result="l">${L}</feDiffuseLighting><feTurbulence type="fractalNoise" baseFrequency="${o.mf||'.004 .009'}" numOctaves="3" seed="${(o.seed||4)+3}" result="m"/><feColorMatrix in="m" type="matrix" ${MONO} result="mc"/><feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1="${o.k||1.25}" k2="0" k3="0" k4="0" result="c1"/><feBlend in="mc" in2="c1" mode="multiply" result="c0"/><feComposite in="c0" in2="c0" operator="arithmetic" k1="0" k2="${o.k2||1.3}" k3="0" k4="0" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>`}
function strokesIn(seed,n,box,cols,wmin,wmax,op,lmin){const [x0,y0,w,h]=box;const R=rng(seed);let o='';for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h,l=(lmin||30)+R()*90,a=(R()-.5)*.9,c=cols[Math.floor(R()*cols.length)];const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l,mx=(x+ex)/2+(R()-.5)*20,my=(y+ey)/2+(R()-.5)*20;o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} Q${mx.toFixed(0)} ${my.toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="${c}" stroke-width="${(wmin+R()*(wmax-wmin)).toFixed(1)}" stroke-linecap="round" fill="none" opacity="${(op*(.5+R())).toFixed(2)}"/>`}return o}
function strataIn(seed,n,x0,x1,y0,dy,amp,op){let o='';for(let i=0;i<n;i++){const R=rng(seed+i);const y=y0+i*dy+R()*dy*.4;let d=`M${x0} ${y.toFixed(0)}`;for(let x=x0;x<=x1;x+=60)d+=` L${x} ${(y+Math.sin(x*.005+i*2)*amp+(R()-.5)*10).toFixed(0)}`;o+=`<path d="${d}" stroke="#1E1B18" stroke-width="${2+R()*4}" fill="none" opacity="${(op*(.6+R()*.6)).toFixed(2)}" stroke-linecap="round"/>`}return o}
function cracks(seed,n,box){const R=rng(seed);const [x0,y0,w,h]=box;let o='';for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h;let d=`M${x.toFixed(0)} ${y.toFixed(0)}`;let cx=x,cy=y;for(let k=0;k<4;k++){cx+=R()*40-20;cy+=12+R()*30;d+=` L${cx.toFixed(0)} ${cy.toFixed(0)}`}o+=`<path d="${d}" fill="none" stroke="#1E1B18" stroke-width="${2+R()*2.5}" opacity=".6" stroke-linecap="round"/>`}return o}
const OVER=(t,vig)=>`<rect width="1920" height="1080" filter="url(#paper)" style="mix-blend-mode:multiply" opacity=".5"/><rect width="1920" height="1080" filter="url(#gr)"/>${vig?`<rect width="1920" height="1080" fill="url(#vig)"/>`:''}`;
const VIG=(cx,cy,a)=>`<radialGradient id="vig" cx="${cx}" cy="${cy}" r=".8"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05080a" stop-opacity="${a}"/></radialGradient>`;
// ---------- hero helpers ----------
const STAND={LH:[54,232],RH:[146,232],LF:[90,338],RF:[110,338]};
function hero(x,y,sc,P,t,o){o=o||{};P=Object.assign({},STAND,P);const ox=x-100*sc,oy=y-244*sc;
 return `${o.shadow?`<ellipse cx="${x+10*sc}" cy="${y+(348-244)*sc}" rx="${70*sc}" ry="${10*sc}" fill="#000" opacity=".22"/>`:''}<g filter="url(#boilS)"><g transform="rotate(${o.lean||0} ${x} ${y})"><g transform="translate(${ox} ${oy}) scale(${sc})">${heroIK(P,t)}</g></g></g>`}
// hero hip such that feet stand on groundY
const hipOn=(gy,sc)=>gy-(338+10-244)*sc;
function walkP(ph){const s=Math.sin(ph),c=Math.cos(ph);return {LF:[92+s*16,338-Math.max(0,c)*14],RF:[108-s*16,338-Math.max(0,-c)*14],LH:[56-s*10,232],RH:[144+s*10,232],_l:1}}
const lampGlow=(x,y,r,a)=>`<radialGradient id="lg" cx="${x}" cy="${y}" r="${r}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe3a3" stop-opacity="${a}"/><stop offset=".5" stop-color="#ffcf7a" stop-opacity="${a*.35}"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient><radialGradient id="dk" cx="${x}" cy="${y}" r="${r*1.25}" gradientUnits="userSpaceOnUse"><stop offset=".25" stop-color="#05080a" stop-opacity="0"/><stop offset="1" stop-color="#05080a" stop-opacity=".85"/></radialGradient>`;
const motes=(t,lx,ly,n)=>Array.from({length:n||50},(_,k)=>{const x=(k*97+t*(8+k%5*3))%1920,y=(k*53+Math.sin(t*.7+k)*40+t*6)%1080;const d=Math.hypot(x-lx,y-ly);return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${1.2+k%3}" fill="#ffe9b0" opacity="${Math.max(0,.6-d/900).toFixed(2)}"/>`}).join('');
function waterSurf(x0,x1,y,t,thick){let o='';[0,1,2].forEach(j=>{o+=`<path d="M${x0-200} ${y+j*14} `+Array.from({length:Math.ceil((x1-x0+400)/80)},()=>`q40 ${j%2?-7:7} 80 0`).join(' ')+`" fill="none" stroke="#9fe3ea" stroke-width="${j?2:(thick||6)}" opacity="${j?.35:.95}" transform="translate(${(t*(25+j*18))%160-160} 0)"/>`});return o}
const tag=(x,y,txt,a,o)=>{o=o||{};const w=o.w||txt.length*25+70;return `<g transform="translate(${x} ${y+(1-ease(a))*40}) rotate(${o.rot||-1.5})" opacity="${ease(a)}"><rect width="${w}" height="${o.src?118:84}" rx="10" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5"/><text x="30" y="58" font-family="Anton" font-size="46" fill="${C.ink}" letter-spacing="1">${txt}</text>${o.src?`<text x="30" y="98" font-family="Special Elite" font-size="24" fill="#5b544c">${o.src}</text>`:''}</g>`};
const label=(x,y,txt,a,size,col)=>`<text x="${x}" y="${y}" font-family="Special Elite" font-size="${size||34}" fill="${col||'#EDE6D8'}" opacity="${ease(a)}" stroke="${C.ink}" stroke-width="4" paint-order="stroke">${txt}</text>`;
// =============== SET A: painted cave cross-section ===============
const VOID='M60 620 L380 620 Q420 600 470 640 L560 700 Q640 760 760 760 Q880 760 950 700 L1040 640 Q1120 600 1250 610 L1400 600 Q1470 560 1480 420 Q1500 200 1640 150 Q1800 120 1850 300 Q1880 480 1860 640 Q1840 720 1700 730 L1500 720 Q1450 700 1400 690 L1250 680 L60 690Z';
const BELL_LEDGE='M1500 470 Q1560 440 1640 460 L1650 490 Q1560 480 1500 500Z';
const XS_STROKES=strokesIn(11,600,[0,180,1920,900],['#2a221c','#3a2f27','#c9b08a','#a38c6c','#55483c','#7a6650'],6,18,.14);
const XS_STRATA=strataIn(40,12,-40,1960,230,75,18,.35);
const XS_GRASS=Array.from({length:160},(_,i)=>{const R=rng(500+i);const x=i*12+R()*8,y=172+Math.sin(x*.004)*14;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(R()*8-4).toFixed(0)} -${(12+R()*16).toFixed(0)} ${(R()*10-5).toFixed(0)} -${(20+R()*18).toFixed(0)}" stroke="${R()<.5?'#5f7a3a':'#7d9a4a'}" stroke-width="4" fill="none" stroke-linecap="round"/>`}).join('');
function xsec(t,wy,o){o=o||{};
 const hx=1578,hs=.42,hy=hipOn(452,hs);
 return `<defs>${tex('earth',[-400,0,2800,1300],{dist:1,az:235,el:38},{f:'.009 .018',seed:6,lc:'#d9c29a',k:1.1,k2:1.25})}${tex('vd',[-400,0,2800,1300],{x:1600,y:420,z:240},{f:'.02 .03',seed:9,lc:'#ffcf8a',k:.9,k2:1.3})}<clipPath id="cv"><path d="${VOID}"/></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb2cf"/><stop offset="1" stop-color="#cfe3ea"/></linearGradient><radialGradient id="dl" cx="60" cy="650" r="220" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset=".4" stop-color="#ffe3a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient><radialGradient id="bl1" cx="1600" cy="400" r="320" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".45"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient></defs>
 <rect x="-400" y="-300" width="2800" height="500" fill="url(#sky)"/>
 <g filter="url(#boil)">
 <path d="M-400 175 Q300 140 600 165 Q900 190 1200 158 Q1500 132 2400 168 V1400 H-400Z" fill="#7a6a58" filter="url(#earth)"/>
 <g>${XS_STRATA}${XS_STROKES}</g>
 <path d="M-400 175 Q300 140 600 165 Q900 190 1200 158 Q1500 132 2400 168 V215 Q1500 180 1200 205 Q900 235 600 210 Q300 188 -400 222Z" fill="#4c3e30" opacity=".7"/>
 ${XS_GRASS}
 <path d="M-400 175 Q300 140 600 165 Q900 190 1200 158 Q1500 132 2400 168" fill="none" stroke="${C.ink}" stroke-width="7"/>
 <path d="${VOID}" fill="#2a2520" filter="url(#vd)"/>
 <g clip-path="url(#cv)"><rect x="0" y="0" width="1920" height="1080" fill="#0d1216" opacity=".55"/><rect x="1300" y="100" width="700" height="700" fill="url(#bl1)"/>
  <rect x="-10" y="${wy}" width="1940" height="${1100-wy}" fill="url(#wt)"/>${waterSurf(0,1920,wy,t,5)}
  ${Array.from({length:10},(_,j)=>bub(120+j*170+Math.sin(t*2+j)*10,wy+40+((t*70+j*60)%200),3+j%3*2)).join('')}</g>
 <path d="${VOID}" fill="none" stroke="${C.ink}" stroke-width="9"/>
 <path d="${BELL_LEDGE}" fill="#5a4c3e" stroke="${C.ink}" stroke-width="6"/>
 ${[[1690,640,60],[1600,610,50],[1520,560,45],[1640,560,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}" fill="#4a4038" stroke="${C.ink}" stroke-width="6"/>`).join('')}
 <rect x="40" y="600" width="18" height="96" fill="#6b6f75" stroke="${C.ink}" stroke-width="4"/>${[0,1,2].map(i=>`<path d="M${44+i*5} 604 v88" stroke="#3b3f44" stroke-width="2"/>`).join('')}
 </g>
 <rect x="-200" y="430" width="500" height="440" fill="url(#dl)"/>
 ${o.hero!==false?hero(hx,hy,hs,{expr:o.expr||'worried',head:-4},t)+`<g transform="translate(${hx} ${hy-210*hs}) rotate(${o.beam||-150})"><path d="M0 0 L380 -70 L380 70Z" fill="#ffe3a3" opacity=".14"/></g>`:''}
 ${o.labels?`<g font-family="Special Elite" font-size="30">${label(70,575,'GATE',1,30)}${label(860,820,'THE DIP',1,30)}${label(1560,118,'THE BELL',1,30)}</g>`:''}`;
}
// =============== SET B: cave interior (lamp-lit) ===============
const IN_STROKES=strokesIn(47,700,[-200,-200,2320,1500],['#1c1814','#2b241e','#8f7a60','#6b5c4b','#5a4d40'],8,24,.12);
const IN_STRATA=strataIn(100,16,-100,2020,-150,90,26,.28);
function interior(t,lx,ly,o){o=o||{};
 return `<defs>${tex('iw',[-300,-300,2520,1700],{x:lx,y:ly,z:o.z||420},{f:'.006 .014',seed:11,lc:'#c9b28a',k:1,k2:1.3})}${lampGlow(lx,ly,o.r||900,o.ga||.35)}</defs>
 <g filter="url(#boil)"><rect x="-300" y="-300" width="2520" height="1700" fill="#5c544b" filter="url(#iw)"/><g opacity=".55">${IN_STRATA}</g>${IN_STROKES}</g>`;
}
const stalRow=(y,n,seed,col)=>{const R=rng(seed);return Array.from({length:n},(_,i)=>{const x=i*(1920/n)+R()*60,len=60+R()*140,w=14+R()*22;return `<path d="M${(x-w).toFixed(0)} ${y} Q${(x-w*.5).toFixed(0)} ${(y+len*.6).toFixed(0)} ${x.toFixed(0)} ${(y+len).toFixed(0)} Q${(x+w*.5).toFixed(0)} ${(y+len*.6).toFixed(0)} ${(x+w).toFixed(0)} ${y}Z" fill="${col||'#4a4038'}" stroke="${C.ink}" stroke-width="5"/>`}).join('')};
// =============== SET C: exterior gate (daylight) ===============
const EX_STROKES=strokesIn(71,500,[900,280,1100,700],['#3a2f27','#c9b08a','#a38c6c','#55483c','#7a6650','#d8c7a4'],6,16,.15);
const EX_GRAVEL=(()=>{const R=rng(77);let o='';for(let i=0;i<420;i++){const x=R()*2200-140,y=840+R()*260,r=2+R()*5;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(r*1.4).toFixed(1)}" ry="${r.toFixed(1)}" fill="${R()<.5?'#8d806c':'#6b604f'}" opacity=".8"/>`}return o})();
const TUFTS=(t,seed,n,y0,y1)=>{const R=rng(seed);let o='';for(let i=0;i<n;i++){const x=R()*2100-100,y=y0+R()*(y1-y0),h=20+R()*40,sw=Math.sin(t*2.2+i)*6;o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(sw-6).toFixed(0)} -${(h*.6).toFixed(0)} ${(sw-10).toFixed(0)} -${h.toFixed(0)} M${(x+6).toFixed(0)} ${y.toFixed(0)} q${sw.toFixed(0)} -${(h*.7).toFixed(0)} ${(sw+4).toFixed(0)} -${(h*1.1).toFixed(0)} M${(x+12).toFixed(0)} ${y.toFixed(0)} q${(sw+6).toFixed(0)} -${(h*.5).toFixed(0)} ${(sw+12).toFixed(0)} -${(h*.8).toFixed(0)}" stroke="${i%3?'#5f7a3a':'#7d9a4a'}" stroke-width="5" fill="none" stroke-linecap="round"/>`}return o};
function cloudsL(t,y,seed,n,col,sc){const R=rng(seed);let o='';for(let i=0;i<n;i++){const x=((R()*2400+t*(6+R()*6))%2600)-300,yy=y+R()*120,s=(sc||1)*(.6+R()*.8);o+=`<g transform="translate(${x.toFixed(0)} ${yy.toFixed(0)}) scale(${s.toFixed(2)})"><ellipse cx="0" cy="0" rx="150" ry="46" fill="${col}"/><ellipse cx="-60" cy="-26" rx="80" ry="50" fill="${col}"/><ellipse cx="50" cy="-38" rx="90" ry="60" fill="${col}"/></g>`}return `<g filter="url(#cloud)">${o}</g>`}
function farm(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h90 v-60 l-45 -36 l-45 36Z" fill="#9a3b32" stroke="${C.ink}" stroke-width="4"/><path d="M30 0 v-34 h30 v34" fill="#5a231e" stroke="${C.ink}" stroke-width="3"/><rect x="104" y="-120" width="34" height="120" rx="16" fill="#b7b2a6" stroke="${C.ink}" stroke-width="4"/><path d="M104 -104 q17 -24 34 0" fill="#8b8578" stroke="${C.ink}" stroke-width="3"/><path d="M-200 4 Q0 0 400 6" stroke="#7a7a5a" stroke-width="5"/></g>`}
const HILL='M820 1100 L870 640 Q960 420 1150 330 Q1400 230 1700 260 Q1900 280 2300 240 V1100Z';
function qpt(p0,p1,p2,u){return [(1-u)*(1-u)*p0[0]+2*(1-u)*u*p1[0]+u*u*p2[0],(1-u)*(1-u)*p0[1]+2*(1-u)*u*p1[1]+u*u*p2[1]]}
const HILLPTS=(()=>{const segs=[[[870,640],[960,420],[1150,330]],[[1150,330],[1400,230],[1700,260]],[[1700,260],[1900,280],[2300,240]]];const o=[];segs.forEach(sg=>{for(let i=0;i<30;i++)o.push(qpt(sg[0],sg[1],sg[2],i/30))});return o})();
function hillGrass(t){const R=rng(808);return HILLPTS.map(([x,y],i)=>{const h=18+R()*26,sw=Math.sin(t*2.2+i*.7)*5;return `<path d="M${x.toFixed(0)} ${(y+4).toFixed(0)} q${(sw-5).toFixed(0)} -${(h*.6).toFixed(0)} ${(sw-8).toFixed(0)} -${h.toFixed(0)} M${(x+7).toFixed(0)} ${(y+4).toFixed(0)} q${sw.toFixed(0)} -${(h*.7).toFixed(0)} ${(sw+5).toFixed(0)} -${(h*1.15).toFixed(0)}" stroke="${i%3?'#5f7a3a':'#7d9a4a'}" stroke-width="5" fill="none" stroke-linecap="round"/>`}).join('')}
const TREES=(()=>{const R=rng(616);let o='';for(let i=0;i<26;i++){const x=-250+i*48+R()*30,y=650+Math.sin(i*.5)*12+R()*10,h=40+R()*50;o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${(h*.28).toFixed(0)} -${h.toFixed(0)} l${(h*.28).toFixed(0)} ${h.toFixed(0)}Z" fill="${R()<.5?'#3f5a3a':'#4d6b45'}" stroke="${C.ink}" stroke-width="3"/>`}return o})();
// =============== SET C v2: exterior gate (richer daylight palette) ===============
const OUTCROP='M1150 870 Q1140 690 1220 560 Q1300 470 1430 460 Q1580 470 1660 560 Q1730 680 1720 870Z';
const RK_STRATA=strataIn(700,8,1100,1760,520,45,10,.3);
const RK_STROKES=strokesIn(72,260,[1140,460,600,420],['#5d564b','#d9d0bd','#b5ab96','#7d7466','#6f8a4a'],5,14,.18);
const TURF_STROKES=strokesIn(73,520,[820,220,1500,700],['#4d6b35','#9bb66a','#6f8a44','#b9c97e','#3f5a2c'],5,14,.2,20);
const MEADOW_STROKES=strokesIn(74,300,[-300,660,1400,200],['#5c7a3a','#9bb66a','#78964a','#c7d48c'],4,10,.22,16);
const FLOWERS=(()=>{const R=rng(990);let o='';for(let i=0;i<120;i++){const x=R()*1300-260,y=700+R()*130,c=['#f2d24a','#ffffff','#b48fd6','#f0a04b'][Math.floor(R()*4)];o+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2+R()*2.5).toFixed(1)}" fill="${c}" opacity=".9"/>`}
 for(let i=0;i<70;i++){const p=HILLPTS[Math.floor(R()*HILLPTS.length)];const x=p[0]+R()*120-20,y=p[1]+30+R()*200,c=['#f2d24a','#ffffff','#b48fd6'][Math.floor(R()*3)];if(x<1150||x>1720||y<450)o+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2+R()*2).toFixed(1)}" fill="${c}" opacity=".85"/>`}return o})();
const PINES=(()=>{const R=rng(617);let o='';for(let i=0;i<30;i++){const x=-260+i*44+R()*26,y=668+Math.sin(i*.5)*12+R()*10,h=46+R()*56,w=h*.3;o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${w.toFixed(0)} -${h.toFixed(0)} l${w.toFixed(0)} ${h.toFixed(0)}Z" fill="#2f4a34" stroke="${C.ink}" stroke-width="3"/><path d="M${(x+w).toFixed(0)} ${(y-h).toFixed(0)} l${(w*.9).toFixed(0)} ${(h*.95).toFixed(0)} l-${(w*.6).toFixed(0)} 0Z" fill="#4f7350" opacity=".85"/>`}return o})();
const BROADLEAF=(()=>{const R=rng(618);let o='';[[60,700,1],[380,690,.8],[700,695,1.1],[930,640,.9]].forEach(([x,y,s])=>{o+=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-20" width="12" height="40" fill="#5a4330" stroke="${C.ink}" stroke-width="3"/><circle cx="0" cy="-60" r="46" fill="#4d6e3a" stroke="${C.ink}" stroke-width="4"/><circle cx="-30" cy="-40" r="30" fill="#4d6e3a" stroke="${C.ink}" stroke-width="4"/><circle cx="32" cy="-42" r="32" fill="#4d6e3a" stroke="${C.ink}" stroke-width="4"/><circle cx="-12" cy="-76" r="22" fill="#7d9c52" opacity=".9"/><circle cx="-36" cy="-48" r="14" fill="#7d9c52" opacity=".8"/></g>`});return o})();
function cloud2(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(6 14)" fill="#aebfd0" opacity=".9"><ellipse cx="0" cy="0" rx="150" ry="44"/><ellipse cx="-60" cy="-26" rx="80" ry="50"/><ellipse cx="50" cy="-38" rx="90" ry="60"/></g><g fill="#fbfcfb"><ellipse cx="0" cy="0" rx="150" ry="44"/><ellipse cx="-60" cy="-26" rx="80" ry="50"/><ellipse cx="50" cy="-38" rx="90" ry="60"/></g><ellipse cx="30" cy="-60" rx="60" ry="26" fill="#fffdf4"/></g>`}
function clouds2(t,y,seed,n,sc,dark){const R=rng(seed);let o='';for(let i=0;i<n;i++){const x=((R()*2400+t*(6+R()*6))%2600)-300,yy=y+R()*110,s=(sc||1)*(.6+R()*.8);o+=dark?`<g transform="translate(${x.toFixed(0)} ${yy.toFixed(0)}) scale(${s.toFixed(2)})" fill="#5d6675"><ellipse rx="150" ry="44"/><ellipse cx="-60" cy="-26" rx="80" ry="50"/><ellipse cx="50" cy="-38" rx="90" ry="60"/></g>`:cloud2(x.toFixed(0),yy.toFixed(0),s.toFixed(2))}return `<g filter="url(#cloud)">${o}</g>`}
function gateSet(t,o){o=o||{};
 const sun={dist:1,az:215,el:42};
 return `<defs>${tex('turf',[700,150,1700,1000],sun,{f:'.02 .035',seed:21,lc:'#fff1d6',k:1.12,k2:1.28,ss:5})}${tex('rock2',[1100,420,700,500],sun,{f:'.014 .03',seed:25,lc:'#fff4e0',k:1.1,k2:1.28})}${tex('grav',[-300,780,2500,420],sun,{f:'.03 .08',seed:31,lc:'#fff1d6',k:1.1,k2:1.25})}${tex('mead',[-300,640,1500,240],sun,{f:'.03 .06',seed:33,lc:'#fff1d6',k:1.1,k2:1.25,ss:4})}${tex('hillsF',[-300,560,1500,200],sun,{f:'.008 .02',seed:35,lc:'#ffffff',k:1.05,k2:1.2,ss:4})}
 <clipPath id="hillc"><path d="${HILL}"/></clipPath><clipPath id="rkc"><path d="${OUTCROP}"/></clipPath>
 <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fb6"/><stop offset=".45" stop-color="#7fb4d6"/><stop offset=".8" stop-color="#c3dce6"/><stop offset="1" stop-color="#efe3c6"/></linearGradient>
 <radialGradient id="sunG" cx="140" cy="-60" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3cf" stop-opacity=".85"/><stop offset=".35" stop-color="#ffe7b0" stop-opacity=".3"/><stop offset="1" stop-color="#ffe7b0" stop-opacity="0"/></radialGradient>
 <radialGradient id="mouth" cx="1420" cy="720" r="200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#030507"/><stop offset=".7" stop-color="#14110f"/><stop offset="1" stop-color="#2a241f"/></radialGradient>
 <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9ee" stop-opacity="0"/><stop offset="1" stop-color="#e9efe9" stop-opacity=".55"/></linearGradient>
 <linearGradient id="hshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b2a1a" stop-opacity="0"/><stop offset="1" stop-color="#1b2a1a" stop-opacity=".35"/></linearGradient>
 <linearGradient id="pathShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2016" stop-opacity=".35"/><stop offset="1" stop-color="#2a2016" stop-opacity="0"/></linearGradient></defs>
 <rect x="-300" y="-300" width="2520" height="1100" fill="url(#sky3)"/><rect x="-300" y="-300" width="2520" height="1100" fill="url(#sunG)"/>
 ${clouds2(t,40,3,7,1)}
 ${o.storm?`<g opacity=".95">${clouds2(t*.3,500,9,6,.8,1)}</g>`:''}
 <g filter="url(#boil)">
 <path d="M-300 600 Q-60 548 200 580 Q420 540 700 585 Q880 560 1000 590 L1000 700 H-300Z" fill="#9db3c4"/><path d="M-300 600 Q-60 548 200 580 Q420 540 700 585 Q880 560 1000 590" fill="none" stroke="#c9d6df" stroke-width="5"/>
 <rect x="-300" y="560" width="1400" height="160" fill="url(#haze)"/>
 <path d="M-300 650 Q100 610 420 640 Q760 670 1100 630 L1100 760 H-300Z" fill="#7d9c63" filter="url(#hillsF)"/>
 ${PINES}${BROADLEAF}
 ${o.farm?farm(140,700,.9):''}
 <path d="M-300 690 Q300 670 900 700 L900 860 H-300Z" fill="#86a055" filter="url(#mead)"/>${MEADOW_STROKES}
 ${o.farmRoad?`<path d="M-100 1080 Q380 840 250 708" stroke="#b49e7c" stroke-width="34" fill="none"/><path d="M-100 1080 Q380 840 250 708" stroke="${C.ink}" stroke-width="2" fill="none" opacity=".4"/>`:''}
 <path d="${HILL}" fill="#7c9450" filter="url(#turf)"/>
 <g clip-path="url(#hillc)">${TURF_STROKES}<rect x="820" y="200" width="1500" height="900" fill="url(#hshade)"/></g>
 <path d="${OUTCROP}" fill="#a69c88" filter="url(#rock2)"/>
 <g clip-path="url(#rkc)">${RK_STRATA}${RK_STROKES}<path d="M1240 560 q20 120 0 300 M1640 560 q-30 130 0 300" stroke="#6f8a4a" stroke-width="26" opacity=".55" fill="none" stroke-linecap="round"/></g>
 <path d="${OUTCROP}" fill="none" stroke="${C.ink}" stroke-width="7"/>
 <path d="M870 640 Q960 420 1150 330 Q1400 230 1700 260 Q1900 280 2300 240" fill="none" stroke="${C.ink}" stroke-width="8"/>
 ${hillGrass(t)}${FLOWERS}
 <path d="M1290 860 L1300 640 Q1310 560 1420 550 Q1530 560 1540 640 L1550 860Z" fill="url(#mouth)" stroke="${C.ink}" stroke-width="9"/>
 <g stroke="${C.ink}" stroke-width="4">${Array.from({length:8},(_,i)=>`<rect x="${1312+i*28}" y="${600+Math.abs(i-3.5)*8}" width="12" height="${260-Math.abs(i-3.5)*8}" fill="#6e757d"/><path d="M${1315+i*28} ${606+Math.abs(i-3.5)*8} v${240-Math.abs(i-3.5)*8}" stroke="#a9b0b7" stroke-width="3"/>`).join('')}<rect x="1300" y="${o.gateY||700}" width="246" height="14" fill="#5a6168"/><rect x="1300" y="610" width="246" height="12" fill="#5a6168"/></g>
 ${[1330,1400,1470].map(x=>`<path d="M${x} 716 q4 30 -2 60" stroke="#9a5a32" stroke-width="4" opacity=".7" fill="none"/>`).join('')}
 <path d="M1300 640 q-14 6 -6 30" stroke="#a63a35" stroke-width="5" fill="none"/>
 ${[[1265,850],[1580,855],[1205,860]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${Math.sin(t*1.8+i)*3})">${[-40,-20,0,20,40].map(a=>`<path d="M0 0 q${a*.6} -40 ${a*1.4} -70" stroke="#4f7a36" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 0 q${a*.6} -40 ${a*1.4} -70" stroke="${C.ink}" stroke-width="2" fill="none" opacity=".5"/>`).join('')}</g>`).join('')}
 <circle cx="1225" cy="655" r="6" fill="#9a9ea4" stroke="${C.ink}" stroke-width="3"/>
 <g transform="translate(1225 655) rotate(${Math.sin(t*1.3)*2})"><path d="M0 0 L-28 30 M0 0 L28 30" stroke="#5b544c" stroke-width="3"/><rect x="-42" y="26" width="84" height="110" rx="6" fill="#a1764a" stroke="${C.ink}" stroke-width="4"/><rect x="-34" y="40" width="68" height="88" fill="#f1ece1" stroke="${C.ink}" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<path d="M-28 ${56+i*15} h56" stroke="#9a9286" stroke-width="2"/>`).join('')}<rect x="-16" y="20" width="32" height="12" rx="3" fill="#8b9096" stroke="${C.ink}" stroke-width="3"/></g>
 <path d="M-300 830 Q400 800 900 820 Q1400 840 2300 820 V1400 H-300Z" fill="#b8a27e" filter="url(#grav)"/>${EX_GRAVEL}
 <path d="M-300 830 Q400 800 900 820 Q1400 840 2300 820 V900 Q1400 900 900 880 Q400 862 -300 892Z" fill="url(#pathShade)"/>
 <path d="M200 980 Q900 940 1500 960 M300 1040 Q900 1000 1600 1020" stroke="#8a7458" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/>
 <path d="M-300 830 Q400 800 900 820 Q1400 840 2300 820" fill="none" stroke="${C.ink}" stroke-width="6" opacity=".7"/>
 </g>
 ${TUFTS(t,95,30,830,880)}
 <rect x="-300" y="-300" width="2520" height="1500" fill="url(#sunG)" opacity=".35" style="mix-blend-mode:screen"/>`;
}

// =============== Pilot the dog v2 ===============
const DOGC={fur:'#c4955c',furD:'#8f6438',furL:'#e6c896',blaze:'#f1e8d6',mud:'#5c4330',ink:'#1E1B18'};
function dogHead(o,t){const c=DOGC;const ear=Math.sin(t*3.1)*3+(o.earUp?-14:0);const sn=o.sniff?Math.sin(t*24)*2.5:0;const pant=o.pant?Math.abs(Math.sin(t*9))*6:0;
 return `<g transform="rotate(${-ear*.6} 0 -40)"><path d="M-30 -48 q-30 4 -34 44 q-2 22 12 30 q10 -26 30 -48Z" fill="${c.furD}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/></g>
 <path d="M-50 -10 q-6 -50 44 -60 q46 -6 60 28 q4 10 2 18 l46 4 q${22+sn} 4 ${22+sn} 24 q-2 20 -24 22 l-40 0 q-6 18 -30 22 q-46 6 -60 -32Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M58 -2 l40 2 q${18+sn} 4 ${20+sn} 20 q-4 16 -22 18 l-40 0Z" fill="${c.furL}"/>
 <path d="M-44 -30 q14 -28 50 -28" stroke="${c.furD}" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round"/>
 <path d="M-26 -62 l4 -14 l7 11 l5 -15 l6 14 l7 -10 l2 13" fill="${c.fur}" stroke="${c.ink}" stroke-width="4" stroke-linejoin="round"/>
 <path d="M62 34 l6 10 l6 -8 l6 10 l6 -9 l5 8" fill="none" stroke="${c.ink}" stroke-width="3.5" stroke-linejoin="round"/>
 <ellipse cx="${116+sn}" cy="6" rx="14" ry="11" fill="${c.ink}"/><ellipse cx="${112+sn}" cy="2" rx="4" ry="3" fill="#6b6560"/>
 <path d="M118 18 q-6 14 -40 14" stroke="${c.ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
 ${pant?`<path d="M88 30 q6 ${10+pant} 16 ${pant+6} q8 -4 2 -${pant+2}Z" fill="#d9707a" stroke="${c.ink}" stroke-width="3.5"/>`:''}
 ${o.blink?`<path d="M30 -18 q9 5 18 0" stroke="${c.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<ellipse cx="39" cy="-18" rx="9" ry="10" fill="${c.ink}"/><circle cx="42" cy="-22" r="3" fill="#fff"/>`}
 <path d="M26 -36 q12 ${o.worry?-10:-4} 26 ${o.worry?-2:0}" stroke="${c.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>
 <g transform="rotate(${ear} -8 -52)"><path d="M-14 -56 q14 -14 34 -6 q10 20 0 50 q-6 14 -16 10 q-4 -8 -4 -22 q-10 -14 -14 -32Z" fill="${c.furD}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M4 -42 q6 16 0 34" stroke="#6e4b28" stroke-width="4" fill="none"/></g>`}
function dogSit(o,t){const c=DOGC;const tail=Math.sin(t*(o.wag?10:2))*(o.wag?20:5);const br=1+.015*Math.sin(t*5);
 return `<g transform="rotate(${tail} -96 -40)"><path d="M-96 -40 q-56 -6 -66 -64 q-4 -22 8 -30 q2 22 16 34 q-6 -26 4 -40 q8 28 34 46 q18 12 14 40Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-150 -112 q2 18 14 26" stroke="${c.furL}" stroke-width="6" fill="none" opacity=".8"/></g>
 <g transform="translate(0 0) scale(1 ${br}) translate(0 0)">
 <path d="M-108 -6 q-26 -84 34 -150 q36 -40 92 -58 l34 10 q22 70 10 130 l-8 68Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-72 -150 q34 -40 90 -58 l6 18 q-50 26 -78 70 q-14 -10 -18 -30Z" fill="${c.furD}" opacity=".85"/>
 <path d="M44 -196 q34 54 18 132 q-18 -40 -26 -80 q-4 -30 8 -52Z" fill="${c.blaze}"/>
 <path d="M50 -150 l8 6 l-6 6 l8 6 l-6 8 M40 -110 l8 5 l-6 6 l8 6" fill="none" stroke="${c.ink}" stroke-width="3.5" stroke-linejoin="round" opacity=".8"/>
 <path d="M-118 -4 q-22 -70 30 -102 q50 -18 70 30 q14 40 -16 72Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-96 -70 q20 -24 48 -14" stroke="${c.furD}" stroke-width="9" fill="none" opacity=".5" stroke-linecap="round"/>
 <path d="M-62 -2 q-6 -18 14 -20 h30 q22 2 18 20Z" fill="${c.mud}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M14 -2 v-96 q0 -10 12 -10 q14 0 14 10 v96Z" fill="${c.furD}" stroke="${c.ink}" stroke-width="5"/>
 <path d="M40 -2 v-100 q0 -10 13 -10 q14 0 14 10 v100Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="5"/>
 <path d="M14 -40 h26 v38 h-26Z M40 -42 h27 v40 h-27Z" fill="${c.mud}" stroke="${c.ink}" stroke-width="4"/>
 <path d="M10 -2 q14 -10 30 0 Z M36 -2 q16 -10 34 0Z" fill="${c.mud}" stroke="${c.ink}" stroke-width="4"/>
 ${[[18,-38],[30,-34],[46,-40],[58,-36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#3a2b1f"/>`).join('')}
 </g>
 <g transform="translate(46 ${-212*br}) rotate(${o.tilt||0})">${dogHead(o,t)}</g>`}
function dogTrot(o,t){const c=DOGC;const ph=t*11;const bob=Math.abs(Math.sin(ph))*6;const leg=(x,a,col)=>`<g transform="rotate(${a} ${x} -80)"><path d="M${x-11} -86 v74 q0 8 10 8 h4 q10 0 10 -8 v-74Z" fill="${col}" stroke="${c.ink}" stroke-width="5"/><path d="M${x-11} -36 h24 v24 q0 8 -10 8 h-4 q-10 0 -10 -8Z" fill="${c.mud}" stroke="${c.ink}" stroke-width="4"/></g>`;const sw=Math.sin(ph)*24;
 return `<g transform="translate(0 ${-bob})">${leg(-70,-sw,c.furD)}${leg(40,sw,c.furD)}
 <g transform="rotate(${Math.sin(t*10)*16} -110 -110)"><path d="M-110 -110 q-50 -20 -60 -70 q24 20 46 26 q-14 -18 -10 -34 q22 30 38 50Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/></g>
 <path d="M-120 -70 q-10 -60 50 -64 h110 q50 0 60 40 q6 36 -30 40 h-140 q-40 0 -50 -16Z" fill="${c.fur}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-100 -122 q60 -16 120 -10 q-30 22 -120 20Z" fill="${c.furD}" opacity=".8"/>
 <path d="M40 -60 q30 4 50 -14 q-6 30 -40 32Z" fill="${c.blaze}"/>
 ${leg(-46,sw,c.fur)}${leg(64,-sw,c.fur)}
 <g transform="translate(96 -136) rotate(-8)">${dogHead(Object.assign({pant:1},o),t)}</g></g>`}
function dog(x,y,s,o,t){o=o||{};const sit=o.sit===undefined?1:o.sit;
 return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#boilS)"><ellipse cx="0" cy="2" rx="140" ry="14" fill="#000" opacity=".22"/>${sit>=.5?dogSit(o,t):dogTrot(o,t)}</g>`}

// =============== props ===============
const headlamp=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})"><path d="M-70 0 q70 -50 140 0" stroke="#3b3f46" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-70 0 q70 -50 140 0" stroke="${C.ink}" stroke-width="3" fill="none" transform="translate(0 8)"/><rect x="-30" y="-36" width="60" height="40" rx="8" fill="#4b5058" stroke="${C.ink}" stroke-width="5"/><circle cx="0" cy="-16" r="13" fill="#ffe9b0" stroke="${C.ink}" stroke-width="4"/></g>`;
const bar=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})"><rect x="-80" y="-24" width="160" height="48" rx="6" fill="#d9a441" stroke="${C.ink}" stroke-width="5"/><path d="M-80 -24 l-12 8 l12 8 l-12 8 l12 8 l-12 8 M80 -24 l12 8 l-12 8 l12 8 l-12 8 l12 8" fill="none" stroke="${C.ink}" stroke-width="4"/><rect x="-46" y="-14" width="92" height="28" rx="4" fill="#7a3b26"/><text x="0" y="8" text-anchor="middle" font-family="Anton" font-size="20" fill="#f6e7c7">ENERGY</text></g>`;
const blanket=(x,y,s,r,t)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})"><rect x="-90" y="-60" width="180" height="120" rx="10" fill="#c9cdd2" stroke="${C.ink}" stroke-width="5"/><path d="M-80 -40 l40 30 l30 -26 l40 40 l40 -30" stroke="#f2f4f6" stroke-width="6" fill="none" opacity=".9"/><path d="M-90 -60 l180 120" stroke="#e3a62e" stroke-width="8" opacity=".7"/><rect x="-60" y="-14" width="120" height="30" fill="#e8b83a" stroke="${C.ink}" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-family="Anton" font-size="18" fill="${C.ink}">EMERGENCY</text></g>`;
const bottle=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})"><rect x="-34" y="-100" width="68" height="190" rx="24" fill="#5fa9c2" stroke="${C.ink}" stroke-width="5"/><rect x="-20" y="-126" width="40" height="30" rx="6" fill="#2f3a44" stroke="${C.ink}" stroke-width="5"/><path d="M-20 -70 v120" stroke="#b9e3ef" stroke-width="8" opacity=".7" stroke-linecap="round"/></g>`;
const cord=(x,y,s,t)=>`<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:7},(_,i)=>`<ellipse cx="0" cy="0" rx="${110-i*9}" ry="${70-i*6}" fill="none" stroke="${C.ink}" stroke-width="16"/><ellipse cx="0" cy="0" rx="${110-i*9}" ry="${70-i*6}" fill="none" stroke="#F2C230" stroke-width="10"/>`).join('')}<path d="M100 20 q60 30 40 80" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M100 20 q60 30 40 80" stroke="#F2C230" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
const pop=(a)=>a<=0?0:a>=1?1:1+Math.sin(a*Math.PI)*.18*(1-a)+ (a<.5? (a/.5)-1:0);
const popS=a=>{a=cl(a);return a<.6?ease(a/.6)*1.12:1.12-.12*ease((a-.6)/.4)};
