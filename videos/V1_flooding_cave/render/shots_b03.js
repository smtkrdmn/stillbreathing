// =============== B03 (b03_s001 .. b03_s044): the creek turns brown, run or climb ===============
// ---- helpers ----
const hx2=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function mixC(a,b,f){f=cl(f);const A=hx2(a),B=hx2(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*f).toString(16).padStart(2,'0')).join('')}
// creek colour by "mud" 0 clear .. 1 tan .. 2 brown
const mudC=m=>m<1?mixC('#7fc7cf','#b9a36f',m):mixC('#b9a36f','#6e4f31',m-1);
const mudF=m=>m<1?mixC('#e6fbfd','#efe2bf',m):mixC('#efe2bf','#c9a77a',m-1);
function creekM(t,y0,y1,x0,x1,m,spd){spd=spd||120;let o=`<path d="M${x0} ${y0} L${x1} ${y0} L${x1} ${y1} L${x0} ${y1}Z" fill="${mudC(m)}" opacity="${.55+.2*cl(m/2)}"/>`;
 for(let k=0;k<18;k++){const x=x0+((k*137+t*spd*(1+(k%3)*.3))%(x1-x0));const y=y0+6+(k%4)*((y1-y0-12)/4);o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q16 -4 32 0" stroke="${mudF(m)}" stroke-width="3" opacity=".8" fill="none"/>`}
 return o+`<path d="M${x0} ${y0} L${x1} ${y0}" stroke="${mudF(m)}" stroke-width="4"/>`}
// muddy water body (fill + surface) for diagrams
const MW='#6e5236';
function mudWater(x0,x1,y,y1,t,o){o=o||{};return `<rect x="${x0}" y="${y}" width="${x1-x0}" height="${y1-y}" fill="${o.col||MW}" opacity="${o.op||.9}"/><g opacity=".9">${waterSurf(x0,x1,y,t,5).replace(/#9fe3ea/g,o.foam||'#d9c49a')}</g>`}
// minute clock badge
function clockB(x,y,min,a,s){s=s||1;const f=(min%60)/60;return `<g transform="translate(${x} ${y}) scale(${(s*popS(a)).toFixed(3)})"><circle r="70" fill="#EDE6D8" stroke="${C.ink}" stroke-width="7"/><path d="M0 0 L0 -${70} A70 70 0 ${f>.5?1:0} 1 ${(Math.sin(f*6.283)*70).toFixed(1)} ${(-Math.cos(f*6.283)*70).toFixed(1)}Z" fill="#F2C230" opacity=".55"/><circle r="70" fill="none" stroke="${C.ink}" stroke-width="7"/><path d="M0 0 L${(Math.sin(f*6.283)*52).toFixed(1)} ${(-Math.cos(f*6.283)*52).toFixed(1)}" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><circle r="8" fill="${C.ink}"/><text x="0" y="122" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="40" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6" paint-order="stroke">${Math.round(min)} MIN</text></g>`}
// rain streaks inside a box
const rain=(t,x0,x1,y0,y1,n,col)=>Array.from({length:n||60},(_,k)=>{const x=x0+((k*71)%(x1-x0))+((t*80)%40);const y=y0+((k*53+t*900)%(y1-y0));return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-8 34" stroke="${col||'#bcd3e0'}" stroke-width="3" opacity=".7" stroke-linecap="round"/>`}).join('');
// karst ridge cross-section: surface with sinkholes, drains to the cave on the left
const RIDGE='M-100 1180 V430 Q200 420 420 400 Q700 330 900 250 Q1150 170 1400 200 Q1700 240 2020 230 V1180Z';
const SINKS=[[1000,226],[1240,186],[1520,214],[1780,232]];
const DRAIN=(x,y)=>`M${x} ${y+40} Q${x-60} ${y+220} ${x-260} ${y+330} Q${(x+300)/2} ${y+460} 300 760`;
function ridgeX(t,o){o=o||{};let sk='';SINKS.forEach(([x,y])=>{sk+=`<path d="M${x-70} ${y-6} Q${x-30} ${y+10} ${x-16} ${y+60} L${x+16} ${y+60} Q${x+30} ${y+10} ${x+70} ${y-6}Z" fill="#2a2520" stroke="${C.ink}" stroke-width="6"/>`});
 return `<rect width="1920" height="1080" fill="url(#skyS)"/><defs><linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f7f98"/><stop offset="1" stop-color="#b9cdd6"/></linearGradient>${tex('rx',[-100,150,2120,1050],{dist:1,az:230,el:38},{f:'.009 .018',seed:63,lc:'#d9c29a',k:1.1,k2:1.25})}</defs>
 <g filter="url(#boil)"><path d="${RIDGE}" fill="#7a6a58" filter="url(#rx)"/>${strataIn(70,9,-100,2020,470,80,14,.3)}
 <path d="M-100 430 Q200 420 420 400 Q700 330 900 250 Q1150 170 1400 200 Q1700 240 2020 230" fill="none" stroke="#5f7a3a" stroke-width="16"/><path d="${RIDGE.replace(/ V1180Z$/,'').replace(/^M-100 1180 V430/,'M-100 430')}" fill="none" stroke="${C.ink}" stroke-width="7"/>
 ${sk}<path d="M60 720 Q300 690 520 740 Q560 800 520 830 Q300 860 60 840Z" fill="#1a1d20" stroke="${C.ink}" stroke-width="7"/></g>
 ${o.drains?SINKS.map(([x,y],k)=>`<path d="${DRAIN(x,y)}" stroke="#4FB3BF" stroke-width="10" fill="none" stroke-dasharray="26 18" stroke-dashoffset="${(-t*90).toFixed(0)}" opacity="${ease(cl((o.lt-.2-k*.25)/.4)).toFixed(2)}"/>`).join(''):''}`}
// the dip, side section (same geometry as b02_s028)
const DIP_C='M-100 380 Q400 380 700 600 Q960 760 1200 600 Q1500 380 2020 380';
const DIP_F='M-100 560 Q400 560 700 780 Q960 930 1200 780 Q1500 560 2020 560';
function dipX(t,wy,o){o=o||{};return `<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('dp',[0,0,1920,1080],{dist:1,az:230,el:38},{f:'.011 .02',seed:61,lc:'#d9c29a',k:1.1,k2:1.25})}<clipPath id="dpc"><path d="${DIP_C} V${DIP_F.match(/2020 560/)?560:560} ${DIP_F.split(' ').slice(0).join(' ').replace(/^M-100 560/,'').replace(/^/,'')} "/></clipPath><clipPath id="dpv"><path d="M-100 380 Q400 380 700 600 Q960 760 1200 600 Q1500 380 2020 380 V560 Q1500 560 1200 780 Q960 930 700 780 Q400 560 -100 560Z"/></clipPath></defs>
 <g filter="url(#boil)"><path d="M-100 -100 H2020 V380 Q1500 380 1200 600 Q960 760 700 600 Q400 380 -100 380Z" fill="#7a6a58" filter="url(#dp)"/><path d="M-100 1180 V560 Q400 560 700 780 Q960 930 1200 780 Q1500 560 2020 560 V1180Z" fill="#7a6a58" filter="url(#dp)"/></g>
 <g clip-path="url(#dpv)"><rect width="1920" height="1080" fill="#11161b" opacity=".75"/>${mudWater(-100,2020,wy,1100,t)}${o.inner||''}</g>
 <g filter="url(#boil)"><path d="${DIP_C}" fill="none" stroke="${C.ink}" stroke-width="8"/><path d="${DIP_F}" fill="none" stroke="${C.ink}" stroke-width="8"/></g>`}
// the Bell: dome cross-section (same geometry as b02_s041) with fallen blocks and the shelf
const BELL='M700 900 L720 420 Q760 160 1060 140 Q1360 160 1400 420 L1420 900Z';
const BELL_BLOCKS=[[820,860,110,70,-6],[1000,880,90,50,4],[1200,850,130,80,8],[900,780,80,55,-10],[1110,770,90,60,6],[1000,690,70,45,0]];
function bellX(t,wy,o){o=o||{};return `<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('bt',[0,0,1920,1080],{dist:1,az:230,el:40},{f:'.012 .022',seed:19,lc:'#d9c29a',k:1.1,k2:1.25})}${boDefs(1060,300)}<clipPath id="blc"><path d="${BELL}"/></clipPath></defs>
 <g filter="url(#boil)"><path d="M0 0 H1920 V1080 H0Z" fill="#7a6a58" filter="url(#bt)"/><path d="${BELL}" fill="#141a1f"/>
 <path d="M700 900 L700 960 L1420 960 L1420 900" fill="#141a1f"/>${o.blocks===false?'':BELL_BLOCKS.map(b=>boulder(...b)).join('')}
 <path d="M1150 330 h200 l-10 26 h-180Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="6"/></g>
 <g clip-path="url(#blc)">${o.inner||''}${wy<1000?mudWater(600,1500,wy,1000,t,{op:.92}):''}</g>
 <g filter="url(#boil)"><path d="${BELL}" fill="none" stroke="${C.ink}" stroke-width="9"/><path d="M500 900 H700 M1420 900 H1620" stroke="${C.ink}" stroke-width="8"/></g>
 ${o.inlet?`<path d="M480 870 H700" stroke="${MW}" stroke-width="40"/>${Array.from({length:6},(_,k)=>`<path d="M${480+((k*60+t*400)%220)} ${858+(k%3)*10} q14 -5 28 0" stroke="#d9c49a" stroke-width="4" fill="none"/>`).join('')}`:''}`}
// choice card: split screen, two options; s = 'L' | 'R' | 'B' highlight
function choiceCard(t,lt,L,R,o){o=o||{};const a=ease(cl(lt/.25));const hl=o.hl||'B';
 const side=(x,txt,sub,on,col,icon)=>`<g transform="translate(${x} 0)" opacity="${on?1:.35}"><rect x="30" y="${130+(1-a)*60}" width="870" height="700" rx="22" fill="${col}" stroke="${C.ink}" stroke-width="9"/>
  <text x="465" y="${300+(1-a)*60}" text-anchor="middle" font-family="Anton" font-size="150" fill="#EDE6D8" stroke="${C.ink}" stroke-width="8" paint-order="stroke" letter-spacing="4">${txt}</text>
  ${sub?`<text x="465" y="${390+(1-a)*60}" text-anchor="middle" font-family="Special Elite" font-size="44" fill="#EDE6D8">${sub}</text>`:''}<g transform="translate(465 ${620+(1-a)*60})">${icon||''}</g></g>`;
 return `<rect width="1920" height="1080" fill="#1E1B18"/>${side(0,L.t,L.s,hl!=='R',L.c||'#3d5f6b',L.i)}${side(960,R.t,R.s,hl!=='L',R.c||C.redD,R.i)}
 <g transform="translate(960 480) scale(${popS((lt-.15)/.35)})"><circle r="78" fill="#EDE6D8" stroke="${C.ink}" stroke-width="8"/><text y="26" text-anchor="middle" font-family="Anton" font-size="72" fill="${C.ink}">OR</text></g>`}
// small icons for choice cards
const icoRun=s=>`<g transform="scale(${s||1})"><circle cx="0" cy="-70" r="26" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5"/><path d="M0 -40 L-10 30 M-10 30 L-60 90 M-10 30 L40 60 L30 110 M-4 -20 L-60 0 M-4 -20 L50 -40" stroke="#EDE6D8" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
const icoClimb=s=>`<g transform="scale(${s||1})"><path d="M-110 120 L-90 -20 Q-60 -130 0 -140 Q60 -130 90 -20 L110 120Z" fill="none" stroke="#EDE6D8" stroke-width="10"/><path d="M0 100 V-90 M-20 -60 L0 -90 L20 -60" stroke="#F2C230" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
const icoCounter=`<g><rect x="-60" y="-50" width="120" height="100" fill="#e6dccb" stroke="${C.ink}" stroke-width="5"/><rect x="-70" y="-62" width="140" height="18" fill="#9a8f80" stroke="${C.ink}" stroke-width="4"/></g>`;
const icoCurrent=t=>`<g>${[0,1,2].map(k=>`<path d="M${-70+((t*60)%30)} ${-30+k*30} h100 l-14 -12 m14 12 l-14 12" stroke="#9fe3ea" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const icoDog=`<g transform="scale(.5)">${'<ellipse cx="0" cy="0" rx="90" ry="50" fill="#c79a62" stroke="#1E1B18" stroke-width="8"/><circle cx="90" cy="-40" r="46" fill="#c79a62" stroke="#1E1B18" stroke-width="8"/><path d="M70 -80 q-20 30 0 60" fill="#7a5532" stroke="#1E1B18" stroke-width="6"/><circle cx="104" cy="-46" r="7" fill="#1E1B18"/>'}</g>`;
// ghost branch: pencil-grey version of a frame + "another version" stamp
const GHOST_DEFS=`<filter id="ghost" x="0" y="0" width="1920" height="1080" filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values=".33 .33 .33 0 .12  .32 .32 .32 0 .11  .3 .3 .3 0 .1  0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope=".75" intercept=".2"/><feFuncG type="linear" slope=".75" intercept=".19"/><feFuncB type="linear" slope=".72" intercept=".17"/></feComponentTransfer></filter>`;
function ghost(t,lt,inner,o){o=o||{};const hatch=Array.from({length:40},(_,k)=>`<path d="M${k*60-200} 1100 L${k*60+400} -20" stroke="#5b544c" stroke-width="2" opacity=".18"/>`).join('');
 return `<defs>${GHOST_DEFS}</defs><g filter="url(#ghost)">${inner}</g>${hatch}<rect width="1920" height="1080" fill="#EDE6D8" opacity=".12"/>
 <g transform="translate(1520 70) rotate(4)" opacity="${o.noStamp?0:.9}"><rect width="330" height="74" rx="8" fill="none" stroke="#5b544c" stroke-width="5" stroke-dasharray="14 8"/><text x="165" y="50" text-anchor="middle" font-family="Special Elite" font-size="34" fill="#5b544c">ANOTHER VERSION</text></g>`}
// low crawlway geometry (same as b02_s029)
const LOW_C='M-100 -100 H2020 V420 Q1500 520 1000 560 Q500 540 -100 430Z';
const LOW_F='M-100 1180 V860 Q500 840 1000 850 Q1500 860 2020 840 V1180Z';
// shot helpers for the stream walk
const walkStream=(t,lt,d,m,o)=>{o=o||{};const hx=o.hx!==undefined?o.hx:lerp(o.x0||800,o.x1||1000,lt/d);const walking=o.stop?Math.max(0,1-lt/.5):1;
 return `${passage(t,hx+60,560,P_CEIL,P_FLOOR,{seed:44})}${creekM(t,880,960,-100,2020,m,o.spd)}
 ${heroW(hx,hipOn(862,1.0),1.0,o.lean||3,walking>0.01&&!o.stop?walkP(lt*8.5):{},{expr:o.expr||'calm',head:o.head||6},t)}
 <g transform="translate(${hx+10} ${hipOn(862,1)-210}) rotate(${o.beam||0})" opacity=".9"><path d="M0 0 L700 60 L700 220Z" fill="#ffe3a3" opacity=".12"/></g>${DARK}${motes(t,hx,560,40)}`};
// ---- shots ----
// s001 MED: the creek changes colour
SHOT('b03_s001',(t,lt,d)=>({b:walkStream(t,lt,d,cl((lt-.4)/1.4)*.9,{x0:700,x1:840,head:16,expr:lt>1?'focused':'calm',beam:lt>.8?14:0})}));
// s002 CU: clear to tan, tan to brown
SHOT('b03_s002',(t,lt,d)=>{const m=cl(lt/d*2.2);const sw=['CLEAR','TAN','BROWN'];
 const b=`<rect width="1920" height="1080" fill="#14181c"/><defs>${tex('cb',[0,0,1920,1080],{x:900,y:200,z:300},{f:'.02 .03',seed:71,lc:'#ffd9a0',k:1.2,k2:1.3})}</defs>
 <g filter="url(#boil)"><path d="M-100 -100 H2020 V300 Q1000 340 -100 290Z" fill="#7a6a58" filter="url(#cb)"/><path d="M-100 1180 V860 Q1000 830 2020 870 V1180Z" fill="#7a6a58" filter="url(#cb)"/></g>
 <g transform="translate(0 -40)">${creekM(t,330,880,-100,2020,m,260)}</g>
 ${Array.from({length:5},(_,k)=>{const x=((k*420+t*260)%2300)-200;return `<path d="M${x} ${420+k*90} q20 -16 44 -4 q-18 14 -44 4Z" fill="#6b7a3a" stroke="${C.ink}" stroke-width="3" opacity="${cl(m-.5)}"/>`}).join('')}
 ${sw.map((s,k)=>{const a=(lt-.1-k*.6)/.3;const c=mudC(k);return `<g transform="translate(${320+k*640} 170)" opacity="${ease(cl(a))}"><rect x="-150" y="-70" width="300" height="120" rx="12" fill="${c}" stroke="${C.ink}" stroke-width="6"/><text y="14" text-anchor="middle" font-family="Anton" font-size="52" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5" paint-order="stroke">${s}</text></g>`}).join('')}
 ${[0,1].map(k=>`<path d="M${470+k*640} 165 h${120*ease(cl((lt-.4-k*.6)/.3))}" stroke="#F2C230" stroke-width="8"/>`).join('')}${DARK.replace('dk','dk')}`;return {b:`<defs>${lampGlow(960,300,1100,.25)}</defs>`+b}});
// s003 MED: and it's louder
SHOT('b03_s003',(t,lt,d)=>{const arcs=[0,1,2].map(k=>{const ph=(lt*1.3+k*.33)%1;return `<path d="M${1620-ph*240} ${470-ph*120} q${60} ${120+ph*80} 0 ${240+ph*160}" stroke="#EDE6D8" stroke-width="7" fill="none" opacity="${(1-ph)*.8}"/>`}).join('');
 return {b:walkStream(t,lt,d,1.4,{hx:900,stop:1,head:-14,lean:-4,expr:'worried',beam:-8,spd:240})+arcs}});
// s004 XSEC: a mile north, behind the ridge, a storm on the hills (pan right)
SHOT('b03_s004',(t,lt,d)=>{const p=ease(cl(lt/d));const a=ease(cl((lt-1.2)/.5));
 const b=`<g transform="translate(${-300*p} 0)"><rect x="-100" y="-100" width="2600" height="1300" fill="#7fa6bf"/>
 <defs>${tex('mx',[-100,300,2600,900],{dist:1,az:230,el:38},{f:'.009 .018',seed:66,lc:'#d9c29a',k:1.1,k2:1.25})}</defs>
 <g filter="url(#boil)"><path d="M-100 1180 V560 Q400 540 800 570 Q1300 600 1500 480 Q1800 300 2100 330 Q2400 360 2600 420 V1180Z" fill="#7a6a58" filter="url(#mx)"/><path d="M-100 560 Q400 540 800 570 Q1300 600 1500 480 Q1800 300 2100 330 Q2400 360 2600 420" fill="none" stroke="#5f7a3a" stroke-width="18"/><path d="M-100 560 Q400 540 800 570 Q1300 600 1500 480 Q1800 300 2100 330 Q2400 360 2600 420" fill="none" stroke="${C.ink}" stroke-width="7"/>
 <path d="M120 780 Q300 750 480 790 Q520 840 480 860 Q300 880 120 860Z" fill="#1a1d20" stroke="${C.ink}" stroke-width="6"/></g>
 <circle cx="300" cy="830" r="10" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>${label(200,930,'YOU',1,34)}
 <g transform="translate(1600 0)">${clouds2(t*.3,170,9,5,.9,1)}${rain(t,40,760,230,520,70,'#c3d3dd')}</g>
 <rect x="1500" y="0" width="1000" height="560" fill="#2b3640" opacity=".25"/></g>
 <g opacity="${a}"><path d="M${300-300*p} 700 H${1900-300*p}" stroke="#F2C230" stroke-width="7" stroke-dasharray="22 14"/>${label(900-300*p,680,'1 MILE NORTH',1,46,'#F2C230')}</g>
 ${tag(1360,820,'THE RIDGE',(lt-2.2)/.3,{w:290})}`;return {b,noHud:1}});
// s005 CU: you checked the forecast for the town
SHOT('b03_s005',(t,lt,d)=>{const sl=ease(cl(lt/.35));const b=`${gateZoom(t,1.2,-200,-150,{})}<rect width="1920" height="1080" fill="#000" opacity=".25"/>
 <g transform="translate(960 ${1200-660*sl}) rotate(-4)"><rect x="-230" y="-430" width="460" height="880" rx="46" fill="#22262b" stroke="${C.ink}" stroke-width="8"/><rect x="-200" y="-390" width="400" height="790" rx="24" fill="#eef1f2"/>
 <text x="0" y="-320" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="40" fill="#22262b">FORECAST · TOWN</text><path d="M-180 -296 h360" stroke="#cdd2d6" stroke-width="3"/>
 <circle cx="-40" cy="-170" r="70" fill="#F2C230" stroke="${C.ink}" stroke-width="5"/>${Array.from({length:8},(_,k)=>`<path d="M${-40+Math.cos(k*.785)*90} ${-170+Math.sin(k*.785)*90} l${Math.cos(k*.785)*26} ${Math.sin(k*.785)*26}" stroke="#F2C230" stroke-width="8" stroke-linecap="round"/>`).join('')}
 <text x="0" y="0" text-anchor="middle" font-family="Anton" font-size="96" fill="#22262b">72°F</text><text x="0" y="70" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="46" fill="#4a5058">SUNNY · RAIN 10%</text>
 ${['MON','TUE','WED'].map((n,k)=>`<g transform="translate(${-120+k*120} 220)"><text text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="30" fill="#6b7178">${n}</text><circle cy="50" r="22" fill="#F2C230"/></g>`).join('')}</g>
 <g transform="translate(960 ${1200-660*sl}) rotate(-4)"><ellipse cx="-230" cy="250" rx="80" ry="100" fill="${C.ink}"/><ellipse cx="230" cy="250" rx="80" ry="100" fill="${C.ink}"/></g>`;return {b}});
// s006 WIDE: not for the ridge (storm behind the hill)
SHOT('b03_s006',(t,lt,d)=>{const b=`<g transform="translate(960 540) scale(${1+.03*lt/d}) translate(-960 -540)">${gateSet(t,{storm:1})}</g>${tag(1300,90,'THE RIDGE',(lt-.3)/.3,{w:290})}<path d="M1450 180 L1550 300" stroke="#F2C230" stroke-width="8" opacity="${ease(cl((lt-.4)/.3))}"/>`;return {b}});
// s007 ECU: that ridge is full of sinkholes
SHOT('b03_s007',(t,lt,d)=>{const s=1.8+.15*lt/d;const b=`<g transform="translate(960 380) scale(${s}) translate(-1260 -230)">${ridgeX(t,{})}</g>
 ${tag(80,800,'SINKHOLES',(lt-.6)/.3,{w:320})}`;return {b,noHud:1}});
// s008 WIDE: every sinkhole is a drain, every drain leads here
SHOT('b03_s008',(t,lt,d)=>{const b=`${ridgeX(t,{drains:1,lt})}${rain(t,800,1920,0,200,60)}
 <g opacity="${ease(cl((lt-2.2)/.4))}">${label(200,660,'THE CAVE',1,40,'#F2C230')}<path d="M300 680 V710" stroke="#F2C230" stroke-width="6"/></g>${tag(80,70,'DRAINS',(lt-.8)/.3,{w:260})}`;return {b,noHud:1}});
// s009 MED: rain falling into a sinkhole
SHOT('b03_s009',(t,lt,d)=>{const b=`<g transform="translate(960 470) scale(3.2) translate(-1240 -200)">${ridgeX(t,{})}</g>${rain(t,0,1920,0,1080,110)}
 ${Array.from({length:8},(_,k)=>{const ph=(lt*.9+k/8)%1;const ang=ph*9+k;const r=(1-ph)*220;return `<circle cx="${(960+Math.cos(ang)*r).toFixed(0)}" cy="${(520+ph*240+Math.sin(ang)*r*.25).toFixed(0)}" r="9" fill="#9fe3ea" opacity="${(1-ph).toFixed(2)}"/>`}).join('')}`;return {b}});
// s010 XSEC: under an hour (fact card)
SHOT('b03_s010',(t,lt,d)=>{const p=ease(cl(lt/d));const pth=DRAIN(1240,186);const b=`${ridgeX(t,{})}
 <path d="${pth}" stroke="#4FB3BF" stroke-width="12" fill="none" stroke-dasharray="2400" stroke-dashoffset="${(2400*(1-p)).toFixed(0)}"/>
 ${clockB(1600,600,p*45,(lt-.2)/.4)}${tag(80,70,'UNDER 1 HOUR',(lt-.9)/.3,{w:640,src:'Missouri Dept. of Conservation dye tests'})}`;return {b,noHud:1}});
// s011 XSEC: this rain fell forty minutes ago
SHOT('b03_s011',(t,lt,d)=>{const p=ease(cl(lt/1.2));const b=`${ridgeX(t,{})}
 <path d="${DRAIN(1240,186)}" stroke="#4FB3BF" stroke-width="12" fill="none" stroke-dasharray="2400" stroke-dashoffset="${(2400*(1-.88*p)).toFixed(0)}"/>
 ${clockB(1600,600,40*p,.6)}<g opacity="${ease(cl((lt-1)/.3))}"><path d="M300 700 V640" stroke="${C.red}" stroke-width="8"/>${label(200,620,'ALMOST HERE',1,40,'#EDE6D8')}</g>`;return {b,noHud:1}});
// s012 CU: ankles, then shins
SHOT('b03_s012',(t,lt,d)=>{const w=lerp(800,470,ease(cl((lt-.2)/(d-.4))));const b=`<rect width="1920" height="1080" fill="#14181c"/><defs>${lampGlow(960,200,1100,.28)}</defs><rect width="1920" height="1080" fill="url(#lg)"/>
 <g transform="translate(960 -150)">${[-170,170].map((x,k)=>`<g transform="translate(${x+Math.sin(t*3+k)*4} 0)"><rect x="-70" y="-50" width="140" height="900" fill="${C.navy}" stroke="${C.ink}" stroke-width="8"/><path d="M-70 830 Q-90 930 -110 970 L130 970 Q140 900 70 830Z" fill="${C.boot}" stroke="${C.ink}" stroke-width="8"/><path d="M-110 970 H130" stroke="${C.ink}" stroke-width="14"/></g>`).join('')}</g>
 ${mudWater(-100,2020,w,1100,t,{op:.88})}
 ${[['ANKLES',760,.3],['SHINS',520,1.8]].map(([s,y,at])=>`<g opacity="${ease(cl((lt-at)/.25))}"><path d="M1260 ${y} h120" stroke="#F2C230" stroke-width="6"/>${label(1400,y+14,s,1,48,'#F2C230')}</g>`).join('')}`;return {b}});
// s013 XSEC: a story every ten minutes
SHOT('b03_s013',(t,lt,d)=>{const p=cl((lt-.3)/(d-.5));const b=`<rect width="1920" height="1080" fill="#2C3A47"/>
 <g transform="translate(560 780)">${building(0,0,2.6,4,0)}</g>
 <rect x="-10" y="${780-130*p}" width="1940" height="${400}" fill="${MW}" opacity=".75"/>${waterSurf(-100,2020,780-130*p,t,5).replace(/#9fe3ea/g,'#d9c49a')}
 <g opacity="${ease(cl((lt-.6)/.3))}"><path d="M960 780 V650" stroke="#F2C230" stroke-width="8"/><path d="M945 670 l15 -24 l15 24" fill="#F2C230"/>${label(990,700,'1 STORY',1,52,'#F2C230')}</g>
 ${clockB(1500,420,10*p,(lt-.1)/.4,1.4)}`;return {b,noHud:1}});
// s014 MED: the dip fills first
SHOT('b03_s014',(t,lt,d)=>{const wy=lerp(780,710,ease(cl(lt/d)));const b=`${xsec(t,wy,{labels:true,hero:false}).replace(/url\(#wt\)/,'url(#mwt)')}<defs><linearGradient id="mwt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6845" stop-opacity=".92"/><stop offset="1" stop-color="#3a2a1c" stop-opacity=".98"/></linearGradient></defs>
 <g opacity="${ease(cl((lt-1.4)/.4))}"><path d="M860 560 V680" stroke="#F2C230" stroke-width="7"/><path d="M845 660 l15 24 l15 -24" fill="#F2C230"/>${label(740,540,'LOWEST POINT',1,40,'#F2C230')}</g>`;return {b}});
// s015 XSEC: fifteen minutes before it seals
SHOT('b03_s015',(t,lt,d)=>{const p=ease(cl(lt/d));const wy=lerp(900,770,p);const b=`${dipX(t,wy)}
 ${clockB(1640,190,15-15*p*.25,(lt-.2)/.35,1.1)}<g opacity="${ease(cl((lt-1.6)/.3))}"><path d="M960 760 V${wy}" stroke="#F2C230" stroke-width="6" stroke-dasharray="10 8"/>${label(1000,720,'SEALS HERE',1,40,'#F2C230')}</g>`;return {b}});
// s016 XSEC: 550 ft past it
SHOT('b03_s016',(t,lt,d)=>{const a=ease(cl((lt-.3)/1));const b=`${xsec(t,730,{labels:true,beam:-120}).replace(/url\(#wt\)/,'url(#mwt)')}<defs><linearGradient id="mwt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6845" stop-opacity=".92"/><stop offset="1" stop-color="#3a2a1c" stop-opacity=".98"/></linearGradient></defs>
 <path d="M960 690 H${960+590*a}" stroke="#F2C230" stroke-width="8" stroke-dasharray="22 14"/>${tag(1080,560,'550 FT',(lt-.8)/.3,{w:220})}`;return {b}});
// s017 CHOICE: two choices, both bad
SHOT('b03_s017',(t,lt,d)=>({b:choiceCard(t,lt,{t:'?',s:''},{t:'?',s:''}),noHud:1,noOver:0}));
// s018 MED: run for the dip
SHOT('b03_s018',(t,lt,d)=>{const hx=lerp(1200,900,lt/d);const b=`${passage(t,hx-60,560,P_CEIL,P_FLOOR,{seed:44})}${creekM(t,880,960,-100,2020,1.8,-260)}
 ${heroW(hx,hipOn(862,1.0),1.0,-12,walkP(lt*14),{expr:'determined',head:-10},t)}<g transform="translate(${hx-10} ${hipOn(862,1)-210}) scale(-1 1)"><path d="M0 0 L700 60 L700 220Z" fill="#ffe3a3" opacity=".12"/></g>${DARK}
 <path d="M700 520 h-200 l30 -26 m-30 26 l30 26" stroke="#F2C230" stroke-width="9" fill="none" opacity="${ease(cl(lt/.3))}"/>`;return {b}});
// s019 CHOICE: fifteen minutes is enough, if nothing slows you down
SHOT('b03_s019',(t,lt,d)=>{const p=cl((lt-.6)/2.4);const b=choiceCard(t,lt,{t:'RUN',s:'for the dip',i:`<rect x="-300" y="-30" width="600" height="56" rx="10" fill="#1E1B18" stroke="#EDE6D8" stroke-width="4"/><rect x="-294" y="-24" width="${588*(1-p)}" height="44" rx="7" fill="#F2C230"/><text y="110" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="52" fill="#EDE6D8">${Math.ceil(15-15*p*.9)} MIN</text>`},{t:'CLIMB',s:''},{hl:'L'});return {b,noHud:1}});
// s020 MED: crawling straight into the water's path
SHOT('b03_s020',(t,lt,d)=>{const b=`${passage(t,960,700,LOW_C,LOW_F,{seed:46,stal:false})}${crawl(lerp(1200,1000,lt/d),852,.9,t,-1)}
 <path d="M-100 820 Q500 800 1000 810 Q1500 820 2020 800 V900 H-100Z" fill="${MW}" opacity=".55"/>
 ${Array.from({length:6},(_,k)=>{const x=((k*330+t*420)%2200)-200;return `<path d="M${x} ${770+(k%3)*22} h120 l-18 -14 m18 14 l-18 14" stroke="#d9c49a" stroke-width="7" fill="none" stroke-linecap="round"/>`}).join('')}${DARK}`;return {b}});
// s021 CHOICE: kitchen-counter height. Against a current. With a dog.
SHOT('b03_s021',(t,lt,d)=>{const ic=[icoCounter,icoCurrent(t),icoDog];const tx=['3 FT','CURRENT','PILOT'];
 const L=ic.map((g,k)=>`<g transform="translate(${-260+k*260} -40)" opacity="${ease(cl((lt-.2-k*1)/.3))}">${g}<text y="120" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="40" fill="#EDE6D8">${tx[k]}</text></g>`).join('');
 return {b:choiceCard(t,lt,{t:'RUN',s:'for the dip',i:L},{t:'CLIMB',s:''},{hl:'L'}),noHud:1}});
// s022 MED: or go the other way (turn, look up)
SHOT('b03_s022',(t,lt,d)=>{const k=ease(cl(lt/.8));const b=`${passage(t,1100,380,P_CEIL,P_FLOOR,{seed:44})}${creekM(t,880,960,-100,2020,1.8,-260)}
 ${heroW(900,hipOn(862,1.0),1.0,0,{},{expr:'focused',head:lerp(-10,-24,k)},t)}<g transform="translate(910 ${hipOn(862,1)-210}) rotate(${lerp(170,-40,k)})"><path d="M0 0 L800 -80 L800 120Z" fill="#ffe3a3" opacity=".13"/></g>${DARK}`;return {b}});
// s023 CHOICE: climb into the Bell, four stories up a dead end
SHOT('b03_s023',(t,lt,d)=>({b:choiceCard(t,lt,{t:'RUN',s:''},{t:'CLIMB',s:'into the Bell',i:`${icoClimb(1)}<text x="0" y="${190}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="44" fill="#EDE6D8" opacity="${ease(cl((lt-1.6)/.3))}">4 STORIES · DEAD END</text>`},{hl:'R'}),noHud:1}));
// s024 MED: the water would trap you there
SHOT('b03_s024',(t,lt,d)=>{const wy=lerp(900,560,ease(cl(lt/d)));const b=`${bellX(t,wy,{})}${heroW(1240,hipOn(330,.5),.5,0,{LF:[1270,300],RF:[1290,300]},{expr:'worried'},t)}${dog(1320,330,.3,{},t)}<rect width="1920" height="1080" fill="#4FB3BF" opacity=".08"/>${tag(1480,800,'TRAPPED',(lt-.8)/.3,{w:270})}`;return {b,noHud:1}});
// s025 CHOICE: and nobody knows you're inside
SHOT('b03_s025',(t,lt,d)=>({b:choiceCard(t,lt,{t:'RUN',s:''},{t:'CLIMB',s:'into the Bell',i:`<g opacity="${ease(cl((lt-.3)/.3))}"><rect x="-260" y="-70" width="520" height="140" rx="22" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><text x="0" y="-12" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="36" fill="${C.ink}">Can't make it today.</text><text x="0" y="36" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="36" fill="${C.ink}">Sorry. Rain check?</text></g><text y="170" text-anchor="middle" font-family="Anton" font-size="56" fill="#F2C230" opacity="${ease(cl((lt-1)/.3))}">NOBODY KNOWS</text>`},{hl:'R'}),noHud:1}));
// s026 CHOICE: run or climb (the question, hold)
SHOT('b03_s026',(t,lt,d)=>{const sh=lt<.2?Math.sin(lt*90)*8:0;return {b:`<g transform="translate(${sh} 0)">${choiceCard(t,.4+lt,{t:'RUN',s:'for the dip',i:icoRun(1.3)},{t:'CLIMB',s:'into the Bell',i:icoClimb(1)})}</g>`,noHud:1}});
// s027 XSEC: Pilot is already scrambling up the boulders
SHOT('b03_s027',(t,lt,d)=>{const p=ease(cl(lt/d));const dx=lerp(560,1360,p),dy=lerp(860,560,p);const b=`${passage(t,1100,420,P_CEIL,P_FLOOR,{seed:49})}<defs>${boDefs(1100,420)}</defs><g filter="url(#boil)">${boulder(620,880,240,140,-4)}${boulder(1000,760,220,150,6)}${boulder(1400,620,200,130,-8)}${boulder(1700,820,200,150)}</g>
 ${creekM(t,900,980,-100,2020,1.9,300)}${dog(dx,dy,.7,{sit:0},t)}${heroW(420,hipOn(880,1.0),1.0,0,{RH:[560,700]},{expr:'shock',head:-14},t)}${DARK}`;return {b}});
// s028 CU: so you climb
SHOT('b03_s028',(t,lt,d)=>{const k=ease(cl(lt/.6));const b=`${interior(t,960,200,{z:320,r:900,ga:.3})}<defs>${boDefs(960,200)}</defs><g filter="url(#boil)">${boulder(960,1100,700,360,3)}</g>
 ${heroW(960,lerp(1300,1220,k),2.6,0,{LH:[lerp(780,720,k),lerp(900,620,k)],RH:[lerp(1140,1220,k),lerp(900,560,k)]},{expr:'determined',head:-8},t)}${DARK}`;return {b}});
// ---- ghost branch: s029 .. s033 ----
SHOT('b03_s029',(t,lt,d)=>{const g=ease(cl(lt/.5));const hx=lerp(1300,700,lt/d);const inner=`${passage(t,hx-60,560,P_CEIL,P_FLOOR,{seed:45})}${creekM(t,880,960,-100,2020,1.9,-300)}${heroW(hx,hipOn(862,1.0),1.0,-12,walkP(lt*14),{expr:'determined',head:-10},t)}${DARK}`;
 return {b:`${inner}<g opacity="${g}">${ghost(t,lt,inner)}</g>`}});
SHOT('b03_s030',(t,lt,d)=>{const p=ease(cl(lt/d));const inner=`${dipX(t,lerp(700,640,p),{inner:''})}${heroW(lerp(260,520,p),hipOn(lerp(570,660,p),.36),.36,-10,walkP(lt*12),{expr:'determined'},t)}`;
 return {b:ghost(t,lt,inner)+clockB(1640,200,11,(lt-.3)/.3)}});
SHOT('b03_s031',(t,lt,d)=>{const gap=lerp(40,0,ease(cl(lt/d)));const inner=`<g transform="translate(960 600) scale(3.2) translate(-960 -720)">${dipX(t,700+gap*.4,{})}</g>`;
 return {b:ghost(t,lt,inner)+`<g opacity="${ease(cl((lt-.6)/.3))}"><path d="M960 470 V600" stroke="#5b544c" stroke-width="6" stroke-dasharray="10 8"/>${label(1000,520,'NO AIR GAP',1,44,'#EDE6D8')}</g>`}});
SHOT('b03_s032',(t,lt,d)=>{const sp=ease(cl((lt-1.4)/1.6));const inner=`${passage(t,960,560,LOW_C,LOW_F,{seed:46,stal:false})}<rect x="-100" y="560" width="2120" height="600" fill="${MW}" opacity=".7"/>${waterSurf(-100,2020,600,t,5)}
 ${Array.from({length:7},(_,k)=>{const x=((k*300+t*520)%2300)-200;return `<path d="M${x} ${680+(k%3)*40} h140 l-20 -16 m20 16 l-20 16" stroke="#d9c49a" stroke-width="8" fill="none"/>`}).join('')}
 <g transform="translate(${lerp(900,1300,sp)} 640) rotate(${lerp(0,180,sp)})">${heroW(0,0,.9,-20,walkP(lt*10),{expr:'strain',head:-10},t)}</g>`;
 return {b:ghost(t,lt,inner)}});
SHOT('b03_s033',(t,lt,d)=>{const e=ease(cl((lt-.5)/1.6));const ex=lerp(-300,2200,e);const inner=`${dipX(t,640,{})}`;
 return {b:`<rect width="1920" height="1080" fill="#EDE6D8"/><defs><clipPath id="er"><rect x="${ex}" y="0" width="2400" height="1080"/></clipPath></defs><g clip-path="url(#er)">${ghost(t,lt,inner,{noStamp:1})}</g>
 <g transform="translate(${ex} 540) rotate(-12)"><rect x="-80" y="-240" width="160" height="380" rx="20" fill="#e8a0a0" stroke="${C.ink}" stroke-width="8"/><rect x="-80" y="80" width="160" height="70" fill="#6d84a0" stroke="${C.ink}" stroke-width="8"/></g>`,noHud:1}});
// s034 CU: this one does (colour returns)
SHOT('b03_s034',(t,lt,d)=>{const g=1-ease(cl(lt/.6));const inner=`${interior(t,960,200,{z:320,r:900,ga:.3})}<defs>${boDefs(960,200)}</defs><g filter="url(#boil)">${boulder(960,1100,700,360,3)}</g>${heroW(960,1220,2.6,0,{LH:[720,620],RH:[1220,560]},{expr:'determined',head:-8},t)}${DARK}`;
 return {b:`${inner}<g opacity="${g}">${ghost(t,lt,inner,{noStamp:1})}</g>`}});
// s035 MED: haul yourself up the fallen blocks
SHOT('b03_s035',(t,lt,d)=>{const p=ease(cl(lt/d));const hx=lerp(700,1000,p),hy=lerp(760,560,p);const s=Math.sin(lt*5);const b=`${interior(t,hx+100,hy-200,{z:360,r:950,ga:.32})}<defs>${boDefs(hx+100,hy-200)}</defs>
 <g filter="url(#boil)">${boulder(600,1000,360,220,-6)}${boulder(1000,820,300,190,5)}${boulder(1380,640,280,180,-4)}${boulder(1700,960,300,200,8)}</g>
 ${heroW(hx,hy,1.0,22,{LH:[hx+100+s*20,hy-170],RH:[hx+170-s*20,hy-120],LF:[hx-40,hy+110],RF:[hx+60,hy+70]},{expr:'strain',head:-14},t)}${dog(hx+380,hy-120,.55,{sit:1,pant:1},t)}${DARK}`;return {b}});
// s036 XSEC: water roars in below you
SHOT('b03_s036',(t,lt,d)=>{const wy=lerp(960,880,ease(cl(lt/d)));const sh=Math.sin(t*40)*3;const b=`<g transform="translate(${sh} 0)">${bellX(t,wy,{inlet:1})}</g>${heroW(1100,hipOn(700,.42),.42,10,{LH:[1130,630],RH:[1150,640]},{expr:'strain'},t)}${dog(1200,630,.25,{},t)}`;return {b}});
// s037 XSEC: ten minutes, the floor is gone
SHOT('b03_s037',(t,lt,d)=>{const wy=lerp(880,800,ease(cl(lt/d)));const b=`${bellX(t,wy,{inlet:1})}${heroW(1100,hipOn(610,.42),.42,0,{},{expr:'worried',head:12},t)}${dog(1180,610,.25,{},t)}${clockB(1700,200,10,(lt-.1)/.35)}`;return {b,noHud:1}});
// s038 CU: twenty, the boulders you climbed are gone
SHOT('b03_s038',(t,lt,d)=>{const wy=lerp(760,300,ease(cl(lt/d)));const b=`${interior(t,960,160,{z:320,r:950,ga:.3})}<defs>${boDefs(960,160)}</defs><g filter="url(#boil)">${boulder(500,820,340,220,-6)}${boulder(1000,680,300,190,5)}${boulder(1460,780,320,200,-4)}</g>
 ${mudWater(-100,2020,wy,1100,t,{op:.92})}${DARK}${clockB(1700,200,20,(lt-.1)/.35)}`;return {b}});
// s039 XSEC: thirty, one story below you
SHOT('b03_s039',(t,lt,d)=>{const wy=lerp(560,480,ease(cl(lt/d)));const a=ease(cl((lt-.8)/.4));const b=`${bellX(t,wy,{})}${heroW(1240,hipOn(330,.5),.5,0,{LF:[1270,300],RF:[1290,300]},{expr:'worried',head:14},t)}${dog(1320,330,.3,{},t)}
 <g opacity="${a}"><path d="M1460 330 V${wy}" stroke="#F2C230" stroke-width="7"/><path d="M1445 350 l15 -24 l15 24 M1445 ${wy-20} l15 24 l15 -24" fill="#F2C230"/>${label(1500,(330+wy)/2+14,'1 STORY',1,44,'#F2C230')}</g>${clockB(1700,200,30,(lt-.1)/.35)}`;return {b,noHud:1}});
// s040 WIDE: a rock shelf near the top of the dome
SHOT('b03_s040',(t,lt,d)=>{const sw=lerp(-150,-30,ease(cl(lt/1.6)));const b=`${interior(t,1300,300,{z:420,r:1100,ga:.3})}<g filter="url(#boil)"><path d="M-100 -100 H2020 V700 Q1820 220 960 120 Q100 220 -100 700Z" fill="#2a2420" stroke="${C.ink}" stroke-width="10" opacity=".9"/>${stalRow(120,12,93,'#3a322b')}
 <path d="M1180 380 h380 l-20 46 h-340Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="8"/></g>${mudWater(-100,2020,900,1100,t)}
 <defs>${boDefs(1300,300)}</defs><g filter="url(#boil)">${boulder(700,640,240,90,-3)}</g>${heroW(700,hipOn(560,.8),.8,6,{LH:[760,430],RH:[820,460]},{expr:'focused',head:-12},t)}<g transform="translate(700 ${hipOn(560,.8)-190}) rotate(${sw})"><path d="M0 0 L1000 -150 L1000 150Z" fill="#ffe3a3" opacity=".15"/></g>${DARK}
 ${tag(1250,470,'THE SHELF',(lt-1.4)/.3,{w:300})}`;return {b}});
// s041 ECU: you drag Pilot onto it
SHOT('b03_s041',(t,lt,d)=>{const k=ease(cl(lt/1.2));const b=`${interior(t,960,200,{z:300,r:900,ga:.3})}<g filter="url(#boil)"><path d="M-100 1180 V700 H1300 L1260 780 H-100Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="10"/></g>
 <g transform="translate(${lerp(1500,1050,k)} ${lerp(900,700,k)}) rotate(${lerp(-30,0,k)})">${dog(0,0,1.6,{sit:0,worry:1,earUp:1},t)}</g>
 <g transform="translate(${lerp(1500,1050,k)-60} ${lerp(900,700,k)-180})"><ellipse rx="80" ry="90" fill="${C.ink}"/></g><path d="M${lerp(1500,1050,k)-60} ${lerp(900,700,k)-180} L400 300" stroke="${C.ink}" stroke-width="150" stroke-linecap="round"/><path d="M${lerp(1500,1050,k)-60} ${lerp(900,700,k)-180} L400 300" stroke="${C.red}" stroke-width="130" stroke-linecap="round"/>${DARK}`;return {b}});
// s042 XSEC: thirty-eight minutes
SHOT('b03_s042',(t,lt,d)=>{const wy=lerp(380,345,ease(cl(lt/d)));const b=`${bellX(t,wy,{})}${heroW(1240,hipOn(330,.5),.5,0,{LF:[1270,300],RF:[1290,300]},{expr:'worried',head:14},t)}${dog(1320,330,.3,{},t)}${clockB(1600,560,38,(lt-.05)/.3,1.6)}`;return {b,noHud:1}});
// s043 WIDE: the water touches your boots
SHOT('b03_s043',(t,lt,d)=>{const wy=lerp(830,770,ease(cl(lt/d)));const b=`${interior(t,960,240,{z:320,r:900,ga:.3})}<g filter="url(#boil)"><path d="M-100 1180 V800 H1500 L1460 860 H-100Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="10"/></g>
 ${heroW(820,hipOn(800,1.3),1.3,0,{LF:[760,800],RF:[900,800]},{expr:'worried',head:16},t)}${dog(1180,800,.9,{tilt:-12,worry:1},t)}
 ${mudWater(1480,2020,wy+30,1100,t)}<g clip-path="url(#shc)"></g>${DARK}${mudWater(-100,1500,lerp(900,792,ease(cl(lt/d))),1100,t,{op:.8,col:'#9a7650'})}`;return {b}});
// s044 MED: and then it stops
SHOT('b03_s044',(t,lt,d)=>{const s=Math.max(0,1-lt/1.4);const tt=lerp(t,t-lt+1.4,1-s);const b=`${interior(t,960,240,{z:320,r:900,ga:.3})}<g filter="url(#boil)"><path d="M-100 1180 V800 H1500 L1460 860 H-100Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="10"/></g>
 ${heroW(820,hipOn(800,1.3),1.3,0,{LF:[760,800],RF:[900,800]},{expr:lt>1.4?'shock':'worried',head:16},t)}${dog(1180,800,.9,{tilt:lt>1.6?14:-12,earUp:lt>1.6},t)}
 ${DARK}<rect x="-100" y="792" width="2120" height="400" fill="#9a7650" opacity=".8"/><g opacity="${(.3+.7*s).toFixed(2)}">${waterSurf(-100,2020,792,tt,5).replace(/#9fe3ea/g,'#e3cfa3')}</g>`;return {b}});
