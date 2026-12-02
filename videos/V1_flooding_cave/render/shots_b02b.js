// =============== B02 (b02_s014 .. b02_s048): the dog, the cave rules, the walk in ===============
// ---- helpers ----
// hero with world-space hand/foot targets and a body lean (deg, clockwise) around the hip
function heroW(x,y,sc,lean,W,P,t,o){const ox=x-100*sc,oy=y-244*sc;const lr=-lean*Math.PI/180;
 const L=p=>{const dx=p[0]-x,dy=p[1]-y;const X=x+dx*Math.cos(lr)-dy*Math.sin(lr),Y=y+dx*Math.sin(lr)+dy*Math.cos(lr);return [(X-ox)/sc,(Y-oy)/sc]};
 const Q=Object.assign({},STAND,P||{});['LH','RH','LF','RF'].forEach(k=>{if(W&&W[k])Q[k]=W._l?W[k]:L(W[k])});
 return hero(x,y,sc,Q,t,Object.assign({lean},o||{}))}
// crawling: body near horizontal, hands and knees alternate along the floor
function crawl(x,gy,sc,t,dir){dir=dir||1;const ph=t*5;const s=Math.sin(ph);const hipY=gy-70*sc;const lean=dir*72;
 const W={LH:[x+dir*(150+s*22)*sc,gy],RH:[x+dir*(150-s*22)*sc,gy],LF:[x+dir*(-30-s*18)*sc,gy],RF:[x+dir*(-30+s*18)*sc,gy]};
 return heroW(x,hipY+Math.abs(s)*3*sc,sc,lean,W,{expr:'determined',head:-dir*60},t)}
// lamp-lit cave passage: back wall + ceiling and floor rock masses (paths in world coords)
const PS_STROKES=strokesIn(121,500,[-200,-200,2320,1500],['#2a221c','#3a2f27','#c9b08a','#a38c6c','#55483c'],6,16,.14);
function passage(t,lx,ly,ceil,floor,o){o=o||{};
 return `${interior(t,lx,ly,{z:o.z||380,r:o.r||950,ga:o.ga||.32})}<defs>${tex('pr',[-300,-300,2520,1700],{x:lx,y:ly,z:(o.z||380)-120},{f:'.011 .02',seed:o.seed||44,lc:'#ffd9a0',k:1.2,k2:1.3})}<clipPath id="prc"><path d="${ceil} ${floor}"/></clipPath></defs>
 <g filter="url(#boil)"><path d="${ceil}" fill="#7a6a58" filter="url(#pr)"/><path d="${floor}" fill="#7a6a58" filter="url(#pr)"/><g clip-path="url(#prc)">${PS_STROKES}</g>
 <path d="${ceil}" fill="none" stroke="${C.ink}" stroke-width="9"/><path d="${floor}" fill="none" stroke="${C.ink}" stroke-width="9"/>${o.stal===false?'':stalRow(o.stalY||-20,o.stalN||8,o.seed||44)}</g>`}
const DARK=`<rect width="1920" height="1080" fill="url(#dk)"/>`;
function creek(t,y0,y1,x0,x1){let o=`<path d="M${x0} ${y0} L${x1} ${y0} L${x1} ${y1} L${x0} ${y1}Z" fill="#7fc7cf" opacity=".55"/>`;
 for(let k=0;k<14;k++){const x=x0+((k*137+t*120)%(x1-x0));const y=y0+6+(k%4)*((y1-y0-12)/4);o+=`<path d="M${x} ${y} q16 -4 32 0" stroke="#e6fbfd" stroke-width="3" opacity=".8" fill="none"/>`}
 return o+`<path d="M${x0} ${y0} L${x1} ${y0}" stroke="#bff1f6" stroke-width="4"/>`}
function building(x,y,s,floors,hi,lab){return `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:floors},(_,i)=>`<rect x="0" y="${-50*(i+1)}" width="120" height="50" fill="${hi&&i<hi?'#F2C230':'#c9c2b2'}" stroke="${C.ink}" stroke-width="4"/><rect x="16" y="${-50*(i+1)+14}" width="24" height="20" fill="#7fb2cf" stroke="${C.ink}" stroke-width="3"/><rect x="80" y="${-50*(i+1)+14}" width="24" height="20" fill="#7fb2cf" stroke="${C.ink}" stroke-width="3"/>`).join('')}<path d="M-10 ${-50*floors} h140" stroke="${C.ink}" stroke-width="5"/>${lab?`<text x="60" y="40" text-anchor="middle" font-family="Anton" font-size="34" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5" paint-order="stroke">${lab}</text>`:''}</g>`}
function field(x,y,w,h,a,lab){return `<g transform="translate(${x} ${y})" opacity="${ease(a)}"><rect width="${w}" height="${h}" fill="#5f8f45" stroke="${C.ink}" stroke-width="5"/>${Array.from({length:11},(_,i)=>`<path d="M${w*.08+i*(w*.84/10)} 0 v${h}" stroke="#fff" stroke-width="${i%5?2:4}" opacity=".85"/>`).join('')}<rect width="${w*.08}" height="${h}" fill="#a63a35" opacity=".75"/><rect x="${w*.92}" width="${w*.08}" height="${h}" fill="#3f6fa0" opacity=".75"/>${lab?`<text x="${w/2}" y="${h+44}" text-anchor="middle" font-family="Anton" font-size="38" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6" paint-order="stroke">${lab}</text>`:''}</g>`}
function thermo(x,y,s,val,lab,col){const h=cl((val-30)/70);return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-330" width="52" height="330" rx="26" fill="#f1ece1" stroke="${C.ink}" stroke-width="7"/><circle cx="0" cy="20" r="46" fill="${col||'#4FB3BF'}" stroke="${C.ink}" stroke-width="7"/><rect x="-12" y="${-300*h}" width="24" height="${300*h+20}" fill="${col||'#4FB3BF'}"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M26 ${-i*45} h18" stroke="${C.ink}" stroke-width="4"/>`).join('')}<text x="0" y="110" text-anchor="middle" font-family="Anton" font-size="62" fill="#EDE6D8" stroke="${C.ink}" stroke-width="8" paint-order="stroke">${lab}</text></g>`}
function airWisps(t,x,y,dir,n,len){let o='';for(let k=0;k<(n||7);k++){const ph=(t*.45+k/(n||7))%1;const xx=x+dir*ph*(len||600),yy=y-40+k*14+Math.sin(t*2+k)*10;o+=`<path d="M${xx} ${yy} q${dir*40} -18 ${dir*80} 0 t${dir*80} 0" stroke="#eef6f8" stroke-width="5" fill="none" opacity="${(Math.sin(ph*Math.PI)*.7).toFixed(2)}" stroke-linecap="round"/>`}return o}
const whine=(x,y,lt)=>[0,1,2].map(k=>{const ph=(lt*1.4+k*.33)%1;return `<text x="${x+ph*60}" y="${y-ph*70}" font-family="Special Elite" font-size="44" fill="#EDE6D8" stroke="${C.ink}" stroke-width="4" paint-order="stroke" opacity="${Math.sin(ph*Math.PI)}">~</text>`}).join('');
function cordPath(d,col){return `<path d="${d}" stroke="${C.ink}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col||'#F2C230'}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
const boulder=(x,y,rx,ry,r)=>`<g transform="rotate(${r||0} ${x} ${y})"><path d="M${x-rx} ${y} Q${x-rx} ${y-ry} ${x-rx*.2} ${y-ry*1.05} Q${x+rx*.7} ${y-ry} ${x+rx} ${y-ry*.2} Q${x+rx*1.05} ${y+ry*.6} ${x+rx*.3} ${y+ry*.8} Q${x-rx*.8} ${y+ry*.8} ${x-rx} ${y}Z" fill="#6e604f" filter="url(#bo)" stroke="${C.ink}" stroke-width="7"/><path d="M${x-rx*.6} ${y-ry*.6} q${rx*.4} -${ry*.3} ${rx*.8} -${ry*.1}" stroke="#c9b08a" stroke-width="5" opacity=".6" fill="none"/></g>`;
const boDefs=(lx,ly)=>tex('bo',[-300,-300,2520,1700],{x:lx,y:ly,z:300},{f:'.02 .03',seed:52,lc:'#ffd9a0',k:1.2,k2:1.3});
// gate exterior framing helper: zoom into the gate set
const gateZoom=(t,sx,tx,ty,o)=>`<g transform="translate(${tx} ${ty}) scale(${sx})">${gateSet(t,o||{})}</g>`;
// passage geometry presets
const P_CEIL='M-100 -100 H2020 V170 Q1700 250 1400 200 Q1100 150 800 230 Q500 300 200 220 Q50 190 -100 240Z';
const P_FLOOR='M-100 1180 V860 Q300 820 700 850 Q1100 880 1500 840 Q1800 820 2020 850 V1180Z';
// ---- shots ----
// s014 MED: "go home" (hero points away, dog sits)
SHOT('b02_s014',(t,lt,d)=>{const pt=ease(cl((lt-.2)/.4));
 const b=`${gateZoom(t,1.6,-700,-560,{})}
 ${heroW(1180,hipOn(1000,1.35),1.35,0,{RH:[lerp(1240,1520,pt),lerp(840,640,pt)]},{expr:'squint',head:6},t,{shadow:1})}
 ${dog(640,1000,1.05,{tilt:pt*8,blink:(lt%2.4)<.12},t)}`;return {b}});
// s015: head tilt, stays
SHOT('b02_s015',(t,lt,d)=>{const b=`${gateZoom(t,2.0,-980,-900,{})}${dog(820,1040,1.7,{tilt:-18*ease(cl(lt/.5)),earUp:1,blink:(lt%2.1)<.12,wag:lt>.8},t)}
 ${heroW(1650,hipOn(1120,1.6),1.6,0,{RH:[1500,820]},{expr:'exhausted',head:8},t)}`;return {b}});
// s016 CU: cold air breathes out of the gate
SHOT('b02_s016',(t,lt,d)=>{const b=`${gateZoom(t,2.6,-3060,-1500,{})}<g filter="url(#soft)">${airWisps(t,640,520,-1,9,700)}${airWisps(t+1.3,700,640,-1,7,600)}</g>${tag(1150,110,'≈ 56°F AIR',(lt-.6)/.3,{w:300})}`;return {b}});
// s017 WIDE: nose into the draft, whine
SHOT('b02_s017',(t,lt,d)=>{const b=`${gateZoom(t,1.25,-480,-300,{})}<g filter="url(#soft)">${airWisps(t,1240,560,-1,8,520)}</g>
 ${dog(1060,960,.9,{tilt:-22,sniff:1,earUp:1},t)}${whine(1160,700,lt)}`;return {b}});
// s018 ECU: a dog that points at moving air
SHOT('b02_s018',(t,lt,d)=>{const b=`${gateZoom(t,3.2,-3600,-2000,{})}<g transform="translate(-600 -1350) scale(2.4)">${dog(700,1000,1,{tilt:-20,sniff:1,earUp:1},t)}</g><g filter="url(#soft)">${airWisps(t,1700,380,-1,9,900)}</g>
 ${tag(80,80,'POINTS AT MOVING AIR',(lt-.5)/.3,{w:560,src:'remember this'})}`;return {b}});
// s019 WIDE: you call him Pilot
SHOT('b02_s019',(t,lt,d)=>{const a=popS((lt-.4)/.35);const b=`${gateZoom(t,1.25,-480,-300,{})}${heroW(1240,hipOn(1030,.95),.95,0,{RH:[1150,880]},{expr:'smile',head:-8},t,{shadow:1})}
 ${dog(1020,1030,.8,{tilt:10,wag:1},t)}
 <g transform="translate(1000 640) scale(${a})"><path d="M-80 -36 h160 l20 36 l-20 36 h-160 l-20 -36Z" fill="#c9cdd2" stroke="${C.ink}" stroke-width="6"/><circle cx="-84" cy="0" r="8" fill="${C.ink}"/><text x="6" y="16" text-anchor="middle" font-family="Anton" font-size="46" fill="${C.ink}">PILOT</text></g>`;return {b}});
// s020 MED: co-pilot
SHOT('b02_s020',(t,lt,d)=>{const b=`${gateZoom(t,1.7,-1100,-640,{})}${heroW(1150,hipOn(1120,1.4),1.4,0,{},{expr:'smile',head:-6},t,{shadow:1})}${dog(820,1120,1.15,{tilt:-12,wag:1,pant:1},t)}
 ${tag(1250,140,'CO-PILOT',(lt-.6)/.3,{w:300})}`;return {b}});
// s021 CU: one temperature all year (seasons -> one thermometer)
SHOT('b02_s021',(t,lt,d)=>{const icons=[['❄','WINTER'],['✿','SPRING'],['☀','SUMMER'],['❦','FALL']];
 const b=`<rect width="1920" height="1080" fill="#2C3A47"/>${OVERL(t)}
 ${icons.map(([g,n],k)=>{const a=ease(cl((lt-.2-k*.25)/.3));const x=260+k*420;return `<g opacity="${a}"><circle cx="${x}" cy="300" r="110" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><text x="${x}" y="335" text-anchor="middle" font-size="96" fill="${C.ink}">${g}</text><text x="${x}" y="460" text-anchor="middle" font-family="Anton" font-size="44" fill="#EDE6D8">${n}</text><path d="M${x} 490 Q${x} 600 960 640" stroke="#4FB3BF" stroke-width="6" fill="none" stroke-dasharray="16 12" opacity="${ease(cl((lt-1.4)/.4))}"/></g>`}).join('')}
 <g opacity="${ease(cl((lt-1.6)/.4))}"><rect x="760" y="620" width="400" height="120" rx="14" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><text x="960" y="700" text-anchor="middle" font-family="Anton" font-size="62" fill="${C.ink}">SAME TEMP</text></g>`;return {b}});
// s022 DIAGRAM: about 56 degrees
SHOT('b02_s022',(t,lt,d)=>{const v=lerp(30,56,ease(cl(lt/1.2)));const b=`<rect width="1920" height="1080" fill="#2C3A47"/>${thermo(960,640,1.2,v,Math.round(v)+'°F')}${label(1120,300,'inside the cave, all year',ease(cl((lt-.8)/.3)),38)}`;return {b}});
// s023 DIAGRAM: 25 degrees colder than a pool
SHOT('b02_s023',(t,lt,d)=>{const a=ease(cl((lt-.6)/.4));const b=`<rect width="1920" height="1080" fill="#2C3A47"/>
 <g transform="translate(140 820)"><rect width="640" height="200" fill="#7fc7e6" stroke="${C.ink}" stroke-width="6"/><path d="M0 30 h640" stroke="#fff" stroke-width="6" opacity=".7"/>${[1,2,3].map(i=>`<path d="M0 ${30+i*40} h640" stroke="#fff" stroke-width="3" stroke-dasharray="20 18" opacity=".5"/>`).join('')}<text x="320" y="-30" text-anchor="middle" font-family="Anton" font-size="46" fill="#EDE6D8">SWIMMING POOL</text></g>
 ${thermo(460,620,1,81,'81°F','#e8743b')}${thermo(1360,620,1,56,'56°F')}
 <g opacity="${a}"><path d="M560 300 Q960 160 1300 300" stroke="#F2C230" stroke-width="8" fill="none"/><path d="M1300 300 l-30 -6 l14 -26" stroke="#F2C230" stroke-width="8" fill="none"/><text x="960" y="200" text-anchor="middle" font-family="Anton" font-size="84" fill="#F2C230" stroke="${C.ink}" stroke-width="8" paint-order="stroke">−25°F</text></g>
 <g transform="translate(1100 820)"><path d="M0 200 V40 Q120 -20 260 40 Q400 -10 520 40 V200Z" fill="#3a332d" stroke="${C.ink}" stroke-width="6"/><rect x="40" y="110" width="440" height="90" fill="#2f8793" opacity=".85"/><text x="260" y="-30" text-anchor="middle" font-family="Anton" font-size="46" fill="#EDE6D8">CAVE WATER</text></g>`;return {b}});
// s024 MED: creek beside the trail
SHOT('b02_s024',(t,lt,d)=>{const hx=lerp(700,1000,lt/d);const b=`${passage(t,hx+60,560,P_CEIL,P_FLOOR,{seed:44})}
 ${creek(t,880,960,-100,2020)}${heroW(hx,hipOn(862,1.0),1.0,3,walkP(lt*8.5),{expr:'calm',head:6},t)}
 <g transform="translate(${hx+10} ${hipOn(862,1)-210})" opacity=".9"><path d="M0 0 L700 60 L700 220Z" fill="#ffe3a3" opacity=".12"/></g>${DARK}${motes(t,hx,560,40)}`;return {b}});
// s025 XSEC: in ninety minutes it fills the cave (future, ghosted)
SHOT('b02_s025',(t,lt,d)=>{const f=ease(cl(lt/2.6));const wy=lerp(760,130,f);const b=`<g transform="translate(960 540) scale(1.02) translate(-960 -540)">${xsec(t,wy,{labels:true,hero:false})}</g>
 <rect width="1920" height="1080" fill="#4FB3BF" opacity=".12"/>${tag(1240,820,'+90 MIN',(lt-.2)/.3,{w:250,src:'later today'})}
 <g transform="translate(150 830)"><circle r="60" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><path d="M0 0 V-42 M0 0 L${Math.cos(f*12-1.57)*36} ${Math.sin(f*12-1.57)*36}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/></g>`;return {b,noHud:1}});
// s026 XSEC: 550 ft in, a football field and a half
SHOT('b02_s026',(t,lt,d)=>{const a=cl((lt-.3)/1.2);const b=`${xsec(t,760,{labels:true,hero:false})}
 <path d="M80 590 H${80+(470)*ease(a)}" stroke="#F2C230" stroke-width="8" stroke-dasharray="22 14"/>
 ${heroW(80+470*ease(a),hipOn(690,.34),.34,0,walkP(lt*8),{expr:'calm'},t)}
 ${field(560,240,520,170,(lt-1.4)/.4,'1½ FOOTBALL FIELDS')}${tag(80,80,'550 FT IN',(lt-.4)/.3,{w:260})}`;return {b}});
// s027 CU: the passage drops into a long dip
SHOT('b02_s027',(t,lt,d)=>{const fl='M-100 1180 V700 Q300 690 700 760 Q1100 900 1500 1000 Q1800 1060 2020 1080 V1180Z';const b=`${passage(t,560,420,'M-100 -100 H2020 V300 Q1500 420 1000 260 Q600 160 -100 200Z',fl,{seed:45,stalN:6})}
 ${heroW(500,hipOn(705,1.3),1.3,-4,{},{expr:'focused',head:10},t)}<g transform="translate(520 ${hipOn(705,1.3)-270}) rotate(18)"><path d="M0 0 L1100 -160 L1100 200Z" fill="#ffe3a3" opacity=".14"/></g>${DARK}
 <path d="M900 820 q300 100 600 220" stroke="#F2C230" stroke-width="7" fill="none" stroke-dasharray="20 14" opacity="${ease(cl((lt-.6)/.4))}"/>`;return {b}});
// s028 XSEC: fifteen feet down, a story and a half
SHOT('b02_s028',(t,lt,d)=>{const a=ease(cl((lt-.4)/.5));const b=`<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('dp',[0,0,1920,1080],{dist:1,az:230,el:38},{f:'.011 .02',seed:61,lc:'#d9c29a',k:1.1,k2:1.25})}</defs>
 <g filter="url(#boil)"><path d="M-100 -100 H2020 V380 Q1500 380 1200 600 Q960 760 700 600 Q400 380 -100 380Z" fill="#7a6a58" filter="url(#dp)"/><path d="M-100 1180 V560 Q400 560 700 780 Q960 930 1200 780 Q1500 560 2020 560 V1180Z" fill="#7a6a58" filter="url(#dp)"/>
 <path d="M-100 380 Q400 380 700 600 Q960 760 1200 600 Q1500 380 2020 380" fill="none" stroke="${C.ink}" stroke-width="8"/><path d="M-100 560 Q400 560 700 780 Q960 930 1200 780 Q1500 560 2020 560" fill="none" stroke="${C.ink}" stroke-width="8"/></g>
 <g opacity="${a}"><path d="M300 560 H600 M960 865 H1260" stroke="#F2C230" stroke-width="5" stroke-dasharray="14 10"/><path d="M500 565 V860" stroke="#F2C230" stroke-width="8"/><path d="M485 600 l15 -30 l15 30 M485 825 l15 30 l15 -30" fill="#F2C230"/>${label(320,720,'15 FT',1,56,'#F2C230')}</g>
 ${building(150,860,.9,3,ease(cl((lt-1)/.5))>0?2:0,'')}<g opacity="${ease(cl((lt-1)/.4))}">${label(70,940,'1½ STORIES',1,40)}</g>
 ${heroW(lerp(300,900,ease(cl(lt/d))),hipOn(lerp(560,890,ease(cl(lt/d))),.3),.3,0,walkP(lt*8),{expr:'calm'},t)}`;return {b}});
// s029 WIDE: kitchen-counter height
SHOT('b02_s029',(t,lt,d)=>{const ceil='M-100 -100 H2020 V420 Q1500 520 1000 560 Q500 540 -100 430Z';const fl='M-100 1180 V860 Q500 840 1000 850 Q1500 860 2020 840 V1180Z';const a=ease(cl((lt-1.2)/.4));
 const b=`${passage(t,960,700,ceil,fl,{seed:46,stalY:420,stal:false})}${crawl(lerp(400,700,lt/d),852,.9,t)}${DARK}
 <g opacity="${a}"><path d="M1420 552 V852" stroke="#F2C230" stroke-width="7"/><path d="M1405 580 l15 -28 l15 28 M1405 826 l15 28 l15 -28" fill="#F2C230"/>
 <g transform="translate(1500 852)"><rect x="0" y="-300" width="260" height="300" fill="#e6dccb" stroke="${C.ink}" stroke-width="6"/><rect x="-14" y="-316" width="288" height="26" fill="#9a8f80" stroke="${C.ink}" stroke-width="5"/><rect x="24" y="-260" width="96" height="230" fill="#d4c8b4" stroke="${C.ink}" stroke-width="4"/><rect x="140" y="-260" width="96" height="230" fill="#d4c8b4" stroke="${C.ink}" stroke-width="4"/></g>${label(1470,500,'3 FT · KITCHEN COUNTER',1,34)}</g>`;return {b}});
// s030 ECU: you crawl, Pilot trots
SHOT('b02_s030',(t,lt,d)=>{const b=`${passage(t,900,600,'M-100 -100 H2020 V260 Q1000 330 -100 280Z','M-100 1180 V900 Q900 880 2020 905 V1180Z',{seed:47,stal:false})}
 <g transform="translate(960 540) scale(1.04) translate(-960 -540)">${crawl(760,900,1.4,t)}${dog(lerp(-200,1500,ease(cl(lt/d))),900,.75,{sit:0},t)}</g>${DARK}`;return {b}});
// s031 WIDE: one football field, goal line to goal line
SHOT('b02_s031',(t,lt,d)=>{const ceil='M-100 -100 H2020 V420 Q1000 470 -100 430Z';const fl='M-100 1180 V780 Q1000 820 2020 780 V1180Z';const a=cl((lt-.5)/.4);
 const b=`${passage(t,960,620,ceil,fl,{seed:48,stal:false,r:1300,ga:.2})}<g opacity="${ease(a)*.55}">${Array.from({length:11},(_,i)=>`<path d="M${160+i*160} 470 V790" stroke="#fff" stroke-width="${i%5?3:6}" stroke-dasharray="${i%5?'10 10':'0'}"/>`).join('')}</g>
 ${crawl(lerp(220,520,lt/d),790,.45,t)}${DARK}${field(560,120,800,180,(lt-.9)/.4,'300 FT · ONE FOOTBALL FIELD')}`;return {b}});
// s032 MED: the floor climbs back up toward the gate behind you
SHOT('b02_s032',(t,lt,d)=>{const a=ease(cl((lt-.6)/.5));const b=`<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('dp',[0,0,1920,1080],{dist:1,az:230,el:38},{f:'.011 .02',seed:61,lc:'#d9c29a',k:1.1,k2:1.25})}</defs>
 <g filter="url(#boil)"><path d="M-100 1180 V420 Q300 440 700 640 Q1000 780 1300 800 Q1600 810 2020 790 V1180Z" fill="#7a6a58" filter="url(#dp)"/><path d="M-100 420 Q300 440 700 640 Q1000 780 1300 800 Q1600 810 2020 790" fill="none" stroke="${C.ink}" stroke-width="8"/></g>
 <g opacity="${a}"><path d="M1200 760 Q800 690 260 400" stroke="#F2C230" stroke-width="10" fill="none" stroke-dasharray="26 16"/><path d="M290 380 l-40 8 l22 34" stroke="#F2C230" stroke-width="10" fill="none"/></g>
 <g opacity="${a}"><circle cx="150" cy="260" r="70" fill="#ffe7a8" stroke="${C.ink}" stroke-width="5"/>${Array.from({length:8},(_,k)=>`<path d="M${150+Math.cos(k*.785)*90} ${260+Math.sin(k*.785)*90} l${Math.cos(k*.785)*30} ${Math.sin(k*.785)*30}" stroke="#ffe7a8" stroke-width="7"/>`).join('')}${label(80,400,'DAYLIGHT',1,40)}</g>
 ${crawl(1350,800,.6,t,-1)}`;return {b,noHud:1}});
// s033 CU: you remember that
SHOT('b02_s033',(t,lt,d)=>{const a=popS((lt-.5)/.4);const b=`${interior(t,960,300,{z:300,r:900,ga:.3})}${heroW(760,1280,3.0,0,{},{expr:'focused',head:-6},t)}${DARK}
 <g transform="translate(1380 330) scale(${a})"><ellipse rx="330" ry="190" fill="#EDE6D8" stroke="${C.ink}" stroke-width="7"/><circle cx="-300" cy="190" r="22" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5"/><circle cx="-350" cy="240" r="13" fill="#EDE6D8" stroke="${C.ink}" stroke-width="4"/>
 <path d="M-240 90 Q-40 60 220 -90" stroke="${C.ink}" stroke-width="12" fill="none"/><path d="M200 -100 l30 0 l-6 30" stroke="${C.ink}" stroke-width="10" fill="none"/><circle cx="250" cy="-110" r="34" fill="#F2C230" stroke="${C.ink}" stroke-width="5"/><text x="-20" y="150" text-anchor="middle" font-family="Anton" font-size="44" fill="${C.ink}">FLOOR RISES = DAYLIGHT</text></g>`;return {b}});
// s034 MED: breakdown hall of fallen boulders
SHOT('b02_s034',(t,lt,d)=>{const hx=lerp(560,860,lt/d);const b=`${passage(t,hx+100,480,P_CEIL,P_FLOOR,{seed:49})}<defs>${boDefs(hx+100,480)}</defs><g filter="url(#boil)">${boulder(300,800,200,150,-8)}${boulder(1500,780,260,190,10)}${boulder(1000,860,160,110,4)}${boulder(1820,880,180,120)}</g>
 ${heroW(hx,hipOn(752+Math.sin(lt*4)*8,1.0),1.0,8,{LH:[hx-60,640],RH:[hx+120,690],LF:[hx-40,820],RF:[hx+40,770]},{expr:'determined'},t)}${DARK}${motes(t,hx,480,40)}`;return {b}});
// s035 XSEC: tie off your line
SHOT('b02_s035',(t,lt,d)=>{const k=ease(cl(lt/1.2));const b=`${passage(t,900,520,P_CEIL,P_FLOOR,{seed:49})}<defs>${boDefs(900,520)}</defs><g filter="url(#boil)">${boulder(760,760,230,170,-6)}</g>
 ${cordPath(`M760 640 q${-120*k} 40 ${-200*k} 0 q-${40*k} -60 40 -90 q120 -20 200 60 L1160 820 Q1500 860 2020 850`)}
 <circle cx="${lerp(1160,640,k)}" cy="${lerp(820,640,k)}" r="12" fill="#F2C230" stroke="${C.ink}" stroke-width="4"/>
 ${heroW(1180,hipOn(855,1.05),1.05,10,{LH:[lerp(1100,700,k),lerp(700,640,k)],RH:[lerp(1150,720,k),lerp(720,600,k)]},{expr:'focused',head:-8},t)}${DARK}
 ${tag(1260,130,'TIE-OFF',(lt-.8)/.3,{w:230})}`;return {b}});
// s036 CU: thin yellow cord unspooling behind you
SHOT('b02_s036',(t,lt,d)=>{const sp=t*4;const b=`${interior(t,900,400,{z:300,r:900,ga:.3})}
 <g transform="translate(1000 560)"><circle r="190" fill="#3a3f46" stroke="${C.ink}" stroke-width="8"/>${Array.from({length:8},(_,k)=>`<circle r="${170-k*12}" fill="none" stroke="#F2C230" stroke-width="10"/><circle r="${170-k*12}" fill="none" stroke="${C.ink}" stroke-width="1.5" opacity=".5"/>`).join('')}<g transform="rotate(${sp*40})"><circle r="56" fill="#5a6168" stroke="${C.ink}" stroke-width="7"/><path d="M-40 0 H40 M0 -40 V40" stroke="${C.ink}" stroke-width="7"/></g></g>
 ${cordPath(`M1000 380 Q700 300 400 ${430+Math.sin(t*3)*20} T-100 ${470+Math.sin(t*3+1)*20}`)}
 <g transform="translate(1000 560)"><ellipse cx="-140" cy="120" rx="90" ry="100" fill="${C.ink}"/><ellipse cx="160" cy="-100" rx="90" ry="100" fill="${C.ink}"/></g>${DARK}`;return {b}});
// s037 WIDE: every careful caver follows one rule
SHOT('b02_s037',(t,lt,d)=>{const b=`${passage(t,1300,470,P_CEIL,P_FLOOR,{seed:50})}<defs>${boDefs(1300,470)}</defs><g filter="url(#boil)">${boulder(420,820,180,120)}${boulder(900,860,140,90,6)}</g>
 ${cordPath('M-100 760 Q300 700 600 740 Q900 800 1200 780 L1300 760')}${heroW(1320,hipOn(858,.9),.9,0,{RH:[1300,760]},{expr:'determined',head:8},t)}${DARK}
 ${tag(80,70,'THE ONE RULE',(lt-.6)/.3,{w:360})}`;return {b}});
// s038 ECU: never let go of the line
SHOT('b02_s038',(t,lt,d)=>{const g=ease(cl((lt-.2)/.3));const b=`<rect width="1920" height="1080" fill="#14181c"/>${OVERL(t)}
 ${cordPath(`M-100 ${560+Math.sin(t*2)*6} Q960 ${520} 2020 ${560+Math.sin(t*2+1)*6}`)}
 <g transform="translate(960 545) scale(${1+.04*g})"><ellipse rx="${170-20*g}" ry="150" fill="${C.ink}"/><path d="M-120 -40 q60 -40 140 -30 M-110 20 q70 -30 160 -10 M-90 70 q60 -20 140 0" stroke="#4a4640" stroke-width="10" fill="none" stroke-linecap="round"/></g>
 <path d="M760 ${545+40} L160 ${545+300}" stroke="${C.ink}" stroke-width="210" stroke-linecap="round"/><path d="M760 ${545+40} L160 ${545+300}" stroke="${C.red}" stroke-width="190" stroke-linecap="round"/>`;return {b,noHud:1}});
// s039 WIDE: the thread back to daylight
SHOT('b02_s039',(t,lt,d)=>{const a=ease(cl(lt/1.4));const b=`<rect width="1920" height="1080" fill="#07090b"/>
 <radialGradient id="dd" cx="120" cy="560" r="160" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><rect x="-100" y="380" width="400" height="360" fill="url(#dd)" opacity="${a}"/>
 ${cordPath(`M1900 640 Q1500 600 1200 640 Q800 690 500 600 Q300 560 ${lerp(1900,120,a)} 560`)}
 ${heroW(1780,hipOn(700,.55),.55,0,{RH:[1860,640]},{expr:'calm',head:-10},t)}${OVERL(t)}`;return {b}});
// s040 MED: a chamber opens up
SHOT('b02_s040',(t,lt,d)=>{const sw=lerp(-140,-40,ease(cl(lt/d)));const b=`${interior(t,960,280,{z:520,r:1200,ga:.28})}<g filter="url(#boil)"><path d="M-100 -100 H2020 V700 Q1820 220 960 120 Q100 220 -100 700Z" fill="#2a2420" stroke="${C.ink}" stroke-width="10" opacity=".9"/>${stalRow(120,12,93,'#3a322b')}<path d="M-100 1180 V900 Q960 860 2020 900 V1180Z" fill="#4a4038" stroke="${C.ink}" stroke-width="8"/></g>
 ${heroW(820,hipOn(905,1.1),1.1,0,{},{expr:'shock',head:-12},t)}<g transform="translate(820 ${hipOn(905,1.1)-235}) rotate(${sw})"><path d="M0 0 L1200 -200 L1200 200Z" fill="#ffe3a3" opacity=".15"/></g>${DARK}`;return {b}});
// s041 XSEC: dome four stories high
SHOT('b02_s041',(t,lt,d)=>{const a=ease(cl((lt-.4)/.4));const b=`<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('bt',[0,0,1920,1080],{dist:1,az:230,el:40},{f:'.012 .022',seed:19,lc:'#d9c29a',k:1.1,k2:1.25})}</defs>
 <g filter="url(#boil)"><path d="M0 0 H1920 V1080 H0Z" fill="#7a6a58" filter="url(#bt)"/><path d="M700 900 L720 420 Q760 160 1060 140 Q1360 160 1400 420 L1420 900Z" fill="#141a1f" stroke="${C.ink}" stroke-width="9"/><path d="M520 900 H1420" stroke="${C.ink}" stroke-width="8"/><path d="M1180 360 h150 l-10 22 h-130Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="5"/></g>
 <g opacity="${a}">${building(1500,900,1.5,4,Math.floor(cl((lt-.4)/1.6)*4.99))}<path d="M1480 900 V150" stroke="#F2C230" stroke-width="6"/>${label(1500,110,'40 FT · 4 STORIES',1,40,'#F2C230')}</g>
 ${heroW(1060,hipOn(900,.42),.42,0,{},{expr:'calm',head:-10},t)}`;return {b,noHud:1}});
// s042 CU: locals call it the Bell
SHOT('b02_s042',(t,lt,d)=>{const n=Math.floor(cl(lt/.6)*8);const b=`${interior(t,960,160,{z:340,r:900,ga:.3})}${heroW(960,1320,3.2,0,{},{expr:'smile',head:-10},t)}${DARK}
 <text x="960" y="200" text-anchor="middle" font-family="Special Elite" font-size="110" fill="#EDE6D8" letter-spacing="12" stroke="${C.ink}" stroke-width="6" paint-order="stroke">${'THE BELL'.slice(0,n)}</text>`;return {b}});
// s043 MED: half a bar, a crumb for Pilot
SHOT('b02_s043',(t,lt,d)=>{const br=ease(cl((lt-.3)/.4));const cr=cl((lt-1.4)/.6);const b=`${interior(t,900,380,{z:340,r:950,ga:.3})}<g filter="url(#boil)"><path d="M-100 1180 V860 Q960 820 2020 870 V1180Z" fill="#4a4038" stroke="${C.ink}" stroke-width="8"/></g>
 ${heroW(820,hipOn(940,1.3),1.3,0,{RH:[930,lerp(760,700,br)],LH:[760,760],LF:[780,940],RF:[880,940]},{expr:br>.5?'smile':'calm'},t)}
 ${bar(930,lerp(770,700,br),.45,-20)}
 <circle cx="${lerp(960,1180,cr)}" cy="${lerp(760,900,cr)-Math.sin(cr*Math.PI)*90}" r="7" fill="#d9a441" stroke="${C.ink}" stroke-width="2" opacity="${cr<1?1:0}"/>
 ${dog(1260,940,.9,{tilt:-10,wag:1,pant:cr>=1},t)}${DARK}`;return {b}});
// s044 XSEC: a ledge near the top
SHOT('b02_s044',(t,lt,d)=>{const b=`<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('bt',[0,0,1920,1080],{dist:1,az:230,el:40},{f:'.012 .022',seed:19,lc:'#d9c29a',k:1.1,k2:1.25})}</defs>
 <g filter="url(#boil)"><path d="M0 0 H1920 V1080 H0Z" fill="#7a6a58" filter="url(#bt)"/><path d="M700 900 L720 420 Q760 160 1060 140 Q1360 160 1400 420 L1420 900Z" fill="#141a1f" stroke="${C.ink}" stroke-width="9"/><path d="M1150 330 h200 l-10 26 h-180Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="6"/></g>
 ${heroW(1240,hipOn(330,.5),.5,0,{LF:[1270,300],RF:[1290,300]},{expr:'calm'},t)}${dog(1320,330,.3,{},t)}
 <g opacity="${ease(cl((lt-.4)/.3))}"><path d="M1440 330 h80" stroke="#F2C230" stroke-width="5"/>${label(1530,342,'THE LEDGE',1,36,'#F2C230')}</g>`;return {b,noHud:1}});
// s045 CU: switch off your lamp
SHOT('b02_s045',(t,lt,d)=>{const off=lt>1.2;const b=`${off?'<rect width="1920" height="1080" fill="#030405"/>':interior(t,960,240,{z:300,r:900,ga:.3})}
 <g opacity="${off?.18:1}">${heroW(960,1300,3.0,0,{RH:[110,10]},{expr:off?'calm':'focused'},t)}</g>${off?'':DARK}
 ${lt>1.1&&lt<1.35?`<text x="1260" y="200" font-family="Anton" font-size="70" fill="#EDE6D8">click</text>`:''}`;return {b,noHud:1}});
// s046 WIDE: silence you can hear
SHOT('b02_s046',(t,lt,d)=>{const r=(lt%1.1)/1.1;const b=`<rect width="1920" height="1080" fill="#030405"/>
 <ellipse cx="960" cy="760" rx="${20+r*260}" ry="${6+r*60}" fill="none" stroke="#9fe3ea" stroke-width="3" opacity="${(1-r)*.5}"/>
 <circle cx="960" cy="${lerp(200,760,cl((lt%1.1)/.5))}" r="5" fill="#9fe3ea" opacity="${(lt%1.1)<.5?.7:0}"/>${OVERL(t)}`;return {b,noHud:1}});
// s047 ECU: lamp back on, check your watch
SHOT('b02_s047',(t,lt,d)=>{const on=ease(cl(lt/.25));const b=`<rect width="1920" height="1080" fill="#0d1012"/><radialGradient id="wl" cx="960" cy="540" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".35"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient><rect width="1920" height="1080" fill="url(#wl)" opacity="${on}"/>
 <path d="M-100 700 Q600 600 960 560 L1300 540 L2020 520 V840 L1300 820 Q900 840 600 880 L-100 980Z" fill="${C.red}" stroke="${C.ink}" stroke-width="10"/><path d="M-100 760 Q600 680 960 640" stroke="${C.redL}" stroke-width="12" fill="none"/>
 <g transform="translate(980 690) rotate(-8)"><rect x="-80" y="-230" width="160" height="460" rx="30" fill="#2e3238" stroke="${C.ink}" stroke-width="8"/><circle r="170" fill="#3c4148" stroke="${C.ink}" stroke-width="10"/><circle r="140" fill="#e9efe9" stroke="${C.ink}" stroke-width="6"/>
 <text x="0" y="34" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="74" fill="${C.ink}">${lt>.6?'11:30':'--:--'}</text><text x="0" y="-60" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="28" fill="#5b544c">AM</text></g>${OVERL(t)}`;return {b,noHud:1}});
// s048 WIDE: it is eleven thirty
SHOT('b02_s048',(t,lt,d)=>{const b=`${interior(t,960,520,{z:520,r:1100,ga:.22})}<g filter="url(#boil)"><path d="M-100 -100 H2020 V700 Q1800 300 960 220 Q120 300 -100 700Z" fill="#2a2420" opacity=".85" stroke="${C.ink}" stroke-width="10"/>${stalRow(200,14,93,'#3a322b')}<path d="M620 700 Q960 650 1300 700 L1320 760 Q960 730 600 760Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="8"/></g>
 ${heroW(900,hipOn(705,.75),.75,0,{LF:[900,705],RF:[930,705]},{expr:'calm',head:-6},t)}${dog(1060,705,.35,{tilt:6},t)}${DARK}
 <text x="960" y="440" text-anchor="middle" font-family="Special Elite" font-size="74" fill="#EDE6D8" opacity="${ease(cl((lt-.3)/.3))}" letter-spacing="6">11:30 AM</text>`;return {b}});
// small overlay used by flat diagram scenes (paper + grain only)
function OVERL(t){return ''}
