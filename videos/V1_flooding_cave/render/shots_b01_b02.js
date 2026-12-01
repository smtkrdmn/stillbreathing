// =============== scenes ===============
// preview scenes b01_s001..b02_s013, in timeline order
// 1 XSEC water rises
SHOT('b01_s001',(t,lt,d)=>{const p=lt/d;const wy=lerp(700,600,p);
 const b=`<g transform="translate(960 540) scale(${1+.03*p}) translate(-960 -540)">${xsec(t,wy,{labels:true})}
 <g opacity="${ease((lt-.5)/.3)}"><path d="M1300 ${wy-8} V${wy-110}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M1278 ${wy-86} l22 -28 l22 28" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g></g>
 ${storyPic(540,250,lt)}`;return {b,v:[.5,.5,.35]}});
function storyPic(x,y,lt){const a=ease((lt-.7)/.4);const fl=1+cl((lt-1.2)/1.6);
 return `<g transform="translate(${x} ${y+(1-a)*40})" opacity="${a}"><rect x="-20" y="-30" width="460" height="300" rx="12" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5" transform="rotate(-1.5)"/>
 <g transform="translate(40 0)">${[0,1,2,3].map(i=>`<rect x="0" y="${200-i*50}" width="150" height="50" fill="#c9c2b2" stroke="${C.ink}" stroke-width="4"/><rect x="18" y="${214-i*50}" width="26" height="22" fill="#7fb2cf" stroke="${C.ink}" stroke-width="3"/><rect x="106" y="${214-i*50}" width="26" height="22" fill="#7fb2cf" stroke="${C.ink}" stroke-width="3"/>`).join('')}<path d="M-10 0 h170" stroke="${C.ink}" stroke-width="5"/>
 <rect x="2" y="${250-fl*50}" width="146" height="${fl*50}" fill="#2f8793" opacity=".75"/><path d="M2 ${250-fl*50} h146" stroke="#9fe3ea" stroke-width="5"/></g>
 <text x="220" y="70" font-family="Anton" font-size="50" fill="${C.ink}">1 STORY</text><text x="220" y="130" font-family="Anton" font-size="50" fill="${C.ink}">= 10 MIN</text><text x="220" y="200" font-family="Special Elite" font-size="26" fill="#5b544c">about 10 ft</text></g>`}
// 2 pan bell -> gate, quarter mile
SHOT('b01_s002',(t,lt,d)=>{const p=ease(lt/d);const sc=1.45;const px=lerp(-1020,263,p);
 const wy=600;const dash=cl((lt-.2)/1.6);
 const b=`<g transform="translate(${px} -132) scale(${sc})">${xsec(t,wy,{labels:true})}
 <path d="M1560 450 Q1450 560 1250 600 Q900 610 700 620 Q400 600 90 640" fill="none" stroke="#F2C230" stroke-width="7" stroke-dasharray="26 18" stroke-dashoffset="0" pathLength="1000" style="stroke-dasharray:${dash*1000} 1000"/></g>
 ${tag(1250,80,'¼ MILE TO DAYLIGHT',(lt-.4)/.4,{src:'1,320 ft'})}`;return {b,v:[.5,.5,.35]}});
// 3 running track lap vs tunnel
SHOT('b01_s003',(t,lt,d)=>{const p=lt/d;const run=ease(cl((lt-.2)/2.6));
 const cx=960,cy=330,rx=640,ry=200;
 // runner position along the oval (start bottom straight, counterclockwise)
 const ang=Math.PI/2-run*2*Math.PI;const rxp=cx+Math.cos(ang)*rx*.92,ryp=cy+Math.sin(ang)*ry*.86;
 const trail=`M${cx} ${cy+ry*.86} `+Array.from({length:Math.max(1,Math.floor(run*60))},(_,k)=>{const a=Math.PI/2-(k+1)/60*2*Math.PI;return `L${(cx+Math.cos(a)*rx*.92).toFixed(0)} ${(cy+Math.sin(a)*ry*.86).toFixed(0)}`}).join(' ');
 const b=`<defs>${tex('tun',[0,560,1920,520],{dist:1,az:250,el:35},{f:'.012 .03',seed:15,lc:'#d9c29a',k:1.1,k2:1.25})}${tex('fld',[-100,0,2200,620],{dist:1,az:215,el:45},{f:'.03 .05',seed:16,lc:'#fff1d6',k:1.1,k2:1.25,ss:4})}<linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa3c8"/><stop offset="1" stop-color="#cfe1e6"/></linearGradient></defs>
 <g transform="translate(960 540) scale(${1+.03*p}) translate(-960 -540)">
 <rect x="-100" y="-100" width="2120" height="680" fill="url(#dsky)"/>
 <g filter="url(#boil)">
 <rect x="-100" y="40" width="2120" height="540" fill="#7c9a4e" filter="url(#fld)"/>
 <ellipse cx="${cx}" cy="${cy}" rx="${rx+60}" ry="${ry+56}" fill="#b4533f" stroke="${C.ink}" stroke-width="7"/>
 ${[0,1,2,3,4,5].map(i=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx+50-i*10}" ry="${ry+46-i*9}" fill="none" stroke="#f1e8d6" stroke-width="3" opacity=".9"/>`).join('')}
 <ellipse cx="${cx}" cy="${cy}" rx="${rx-10}" ry="${ry-10}" fill="#6f9447" stroke="${C.ink}" stroke-width="6"/>
 ${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<path d="M${cx-500+i*100} ${cy-170} v340" stroke="#f1e8d6" stroke-width="3" opacity=".6"/>`).join('')}
 <path d="M${cx-12} ${cy+ry-6} v68" stroke="#fff" stroke-width="8"/>
 <path d="${trail}" stroke="#F2C230" stroke-width="10" fill="none" stroke-linecap="round"/>
 <g transform="translate(${rxp} ${ryp})"><circle r="16" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/></g>
 <rect x="1680" y="180" width="200" height="300" fill="#8b9096" stroke="${C.ink}" stroke-width="5"/>${[0,1,2,3,4,5].map(i=>`<path d="M1680 ${210+i*45} h200" stroke="#5b6066" stroke-width="5"/>`).join('')}
 <path d="M-100 580 H2020 V1180 H-100Z" fill="#7a6a58" filter="url(#tun)"/>${strataIn(300,6,-100,2020,640,70,12,.35)}
 <path d="M-100 700 Q300 690 700 720 Q900 760 1100 700 Q1500 680 2020 700 L2020 830 Q1500 820 1100 830 Q900 900 700 850 Q300 820 -100 830Z" fill="#141a1f" stroke="${C.ink}" stroke-width="8"/>
 <path d="M-100 790 Q300 790 700 800 Q900 860 1100 800 Q1500 790 2020 800 L2020 830 Q1500 820 1100 830 Q900 900 700 850 Q300 820 -100 830Z" fill="#2f8793" opacity=".6"/>
 <path d="M-100 765 H${-100+2120*run}" stroke="#F2C230" stroke-width="8" stroke-dasharray="30 20" opacity=".9"/>
 </g>
 ${hero(1800,hipOn(800,.36),.36,{expr:'worried'},t)}
 </g>${tag(80,40,'1 LAP = ¼ MILE',(lt-.5)/.3,{w:400,src:'same distance, underground'})}`;
 return {b}});
// 4 MED: sump closes
SHOT('b01_s004',(t,lt,d)=>{const p=lt/d;const lx=520,ly=420;const wy=lerp(720,560,ease(p*1.05));
 const archTop=600;const gap=Math.max(0,wy-archTop);
 const b=`${interior(t,lx+300,ly,{z:380,r:1000})}
 <g filter="url(#boil)"><path d="M1060 1100 L1080 720 Q1110 600 1300 590 Q1520 600 1560 720 L1580 1100Z" fill="#080b0e" stroke="${C.ink}" stroke-width="10"/>${stalRow(-20,9,61)}</g>
 <rect x="-100" y="${wy}" width="2120" height="${1200-wy}" fill="url(#wt)"/>${waterSurf(-100,2020,wy,t,6)}
 ${gap<40?Array.from({length:6},(_,j)=>bub(1200+j*60+Math.sin(t*5+j)*8,wy-6-((t*90+j*30)%30),4+j%3*2)).join(''):''}
 ${hero(520,hipOn(860,1.25),1.25,{expr:p<.6?'worried':'shock',head:8},t)}
 <rect x="-100" y="${wy+40}" width="2120" height="800" fill="#0b2329" opacity=".35"/>
 <g transform="translate(520 ${hipOn(860,1.25)-200*1.25}) rotate(-8)"><path d="M0 0 L900 -150 L900 150Z" fill="#ffe3a3" opacity=".12"/></g>
 <rect width="1920" height="1080" fill="url(#dk)"/>${motes(t,lx,ly,40)}
 ${tag(1150,120,'THE SUMP',(lt-.3)/.3,{w:290})}`;
 return {b}});
// 5 CU face, water at chest
SHOT('b01_s005',(t,lt,d)=>{const p=lt/d;const sc=3.1;const hx=960,hy=1000;const wy=850+Math.sin(t*2.2)*10;
 const e=lt<d*.55?(Math.floor(lt*2.6)%9===0?'blink':'worried'):'determined';
 const b=`${interior(t,960,240,{z:300,r:900,ga:.3})}
 <g transform="translate(960 540) scale(${1+.04*p}) translate(-960 -540)">${hero(hx,hy,sc,{expr:e,head:Math.sin(t*1.3)*3,LH:[40,300],RH:[160,300]},t)}
 <rect x="-100" y="${wy}" width="2120" height="400" fill="url(#wt)"/>${waterSurf(-100,2020,wy,t,8)}
 ${Array.from({length:5},(_,j)=>{const ph=(t*1.2+j*.3)%1;return `<circle cx="${800+j*80}" cy="${wy-ph*80+ph*ph*120}" r="5" fill="#bff1f6" opacity="${1-ph}"/>`}).join('')}</g>
 <rect width="1920" height="1080" fill="url(#dk)" opacity=".7"/>`;
 return {b}});
// 6 MED climb (rig v0.4 world)
SHOT('b01_s006',(t,lt,d)=>({full:climbFrame(1.0+lt*1.9)}));
// 7 XSEC diagram: glass + bell
SHOT('b01_s007',(t,lt,d)=>{const p=lt/d;const wr=ease(cl(lt/1.8));
 const gx=440,gy=560;const bx=1340;const wl=lerp(900,720,wr);const bellW=lerp(900,820,wr);
 const b=`<rect width="1920" height="1080" fill="#2C3A47"/><defs>${tex('bt',[880,120,1040,960],{dist:1,az:230,el:40},{f:'.012 .022',seed:19,lc:'#d9c29a',k:1.1,k2:1.25})}<clipPath id="bv"><path d="M1040 960 L1060 520 Q1100 260 1340 230 Q1580 260 1620 520 L1640 960Z"/></clipPath></defs>
 <g filter="url(#boil)">
 <path d="M140 640 Q140 980 440 980 Q740 980 740 640Z" fill="#cfe3ea" opacity=".35" stroke="${C.ink}" stroke-width="6"/>
 <path d="M146 740 H734 Q740 980 440 980 Q140 980 146 740Z" fill="#2f8793" opacity=".85"/>
 ${(()=>{const g=lerp(420,600,wr),rim=g+140,inW=Math.max(740,rim-34);return `<g><rect x="${gx-104}" y="${inW}" width="208" height="${Math.max(0,rim-inW)}" fill="#2f8793" opacity=".9"/><rect x="${gx-104}" y="${g-166}" width="208" height="${inW-g+166}" fill="#4FB3BF" opacity=".18"/><path d="M${gx-110} ${rim} L${gx-110} ${g-140} Q${gx-110} ${g-170} ${gx-80} ${g-170} L${gx+80} ${g-170} Q${gx+110} ${g-170} ${gx+110} ${g-140} L${gx+110} ${rim}" fill="none" stroke="${C.ink}" stroke-width="8"/><path d="M${gx-80} ${g-130} v120" stroke="#fff" stroke-width="8" opacity=".6" stroke-linecap="round"/><text x="${gx}" y="${g-60}" text-anchor="middle" font-family="Anton" font-size="46" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6" paint-order="stroke">AIR</text></g>`})()}
 <path d="M880 1100 L880 120 H1960 V1100Z" fill="#7a6a58" filter="url(#bt)"/>
 <path d="M1040 960 L1060 520 Q1100 260 1340 230 Q1580 260 1620 520 L1640 960Z" fill="#141a1f" stroke="${C.ink}" stroke-width="9"/>
 <g clip-path="url(#bv)"><rect x="1000" y="200" width="700" height="${wl-200}" fill="#4FB3BF" opacity=".18"/><rect x="1000" y="${wl}" width="700" height="400" fill="url(#wt)"/>${waterSurf(1000,1700,wl,t,6)}</g>
 <path d="M1640 960 L1640 1000 L940 1000 L940 960" fill="none" stroke="${C.ink}" stroke-width="6"/>
 ${hero(1340,hipOn(560,.42),.42,{expr:'determined'},t)}<path d="M1270 560 h140 l-10 20 h-120Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="5"/>
 </g>
 ${[0,1,2].map(i=>`<g opacity="${ease((lt-.8-i*.15)/.3)}"><path d="M${1180+i*160} 360 v${60+Math.sin(t*4+i)*8}" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M${1162+i*160} ${400+Math.sin(t*4+i)*8} l18 24 l18 -24" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`).join('')}
 ${label(1180,330,'TRAPPED AIR PUSHES DOWN',ease((lt-1)/.3),34)}
 <g opacity="${ease((lt-1.6)/.3)}"><path d="M960 ${wl} h740" stroke="#F2C230" stroke-width="6" stroke-dasharray="20 14"/>${label(960,wl+60,'WATER STOPS HERE',1,32,'#F2C230')}</g>
 ${label(200,250,'A GLASS, UPSIDE DOWN',ease((lt-.3)/.3),36)}`;
 return {b}});
// 8 CU nod on ledge
SHOT('b01_s008',(t,lt,d)=>{const sc=2.3;const nod=Math.sin(cl((lt-.2)/.6)*Math.PI)*6;
 const b=`${interior(t,900,300,{z:300,r:900,ga:.32})}<g filter="url(#boil)">${stalRow(-30,7,88)}<path d="M-100 980 Q500 940 960 960 Q1400 980 2020 950 V1200 H-100Z" fill="#4a4038" stroke="${C.ink}" stroke-width="8"/></g>
 <g transform="translate(0 ${nod})">${hero(960,hipOn(1180,sc),sc,{expr:'determined',head:nod*.6,LH:[64,210],RH:[136,210]},t)}</g>
 <rect width="1920" height="1080" fill="url(#dk)"/>${motes(t,960,300,40)}`;return {b}});
// 9 WIDE bell interior, one flaw
SHOT('b01_s009',(t,lt,d)=>{const p=lt/d;const wl=820+Math.sin(t)*4;
 const b=`${interior(t,960,560,{z:520,r:1100,ga:.2})}
 <g filter="url(#boil)"><path d="M-100 -100 H2020 V700 Q1800 300 960 220 Q120 300 -100 700Z" fill="#2a2420" opacity=".85" stroke="${C.ink}" stroke-width="10"/>${stalRow(200,14,93,'#3a322b')}
 <path d="M620 700 Q960 650 1300 700 L1320 760 Q960 730 600 760Z" fill="#5a4c3e" stroke="${C.ink}" stroke-width="8"/></g>
 <rect x="-100" y="${wl}" width="2120" height="400" fill="url(#wt)"/>${waterSurf(-100,2020,wl,t,5)}
 <g transform="translate(960 540) scale(${1-.04*p}) translate(-960 -540)">${hero(960,hipOn(705,.75),.75,{expr:'calm',head:-6},t)}</g>
 <rect width="1920" height="1080" fill="url(#dk)"/>${motes(t,960,560,40)}`;return {b}});
// 10 ECU breathe out, CO2
SHOT('b01_s010',(t,lt,d)=>{const sp=TL[9].speech;const sc=4.4;const br=Math.sin(lt*2.2);
 const fog=(lt%1.6)/1.6;
 const b=`${interior(t,960,200,{z:300,r:800,ga:.3})}
 <g transform="translate(960 540) scale(${1+.05*lt/d}) translate(-960 -540)">${hero(960,1263,sc,{expr:lt<1.4?'calm':'hold',head:0,LH:[40,320],RH:[160,320],breath:.02*br},t)}
 <g opacity="${(1-fog)*.6}" filter="url(#soft)"><ellipse cx="${1010+fog*220}" cy="${540-fog*140}" rx="${40+fog*120}" ry="${26+fog*60}" fill="#e8eef0"/></g>
 ${Array.from({length:7},(_,j)=>{const ph=((lt*.5+j*.14)%1);const x=1010+j*40+ph*160,y=530-ph*420;return `<g transform="translate(${x} ${y})" opacity="${ease(cl((lt-1)/.4))*(1-ph)}"><circle r="12" fill="#F2C230" stroke="${C.ink}" stroke-width="3"/><circle cx="-22" r="9" fill="#e45d4a" stroke="${C.ink}" stroke-width="3"/><circle cx="22" r="9" fill="#e45d4a" stroke="${C.ink}" stroke-width="3"/></g>`}).join('')}</g>
 <rect width="1920" height="1080" fill="url(#dk)" opacity=".6"/>
 ${tag(1260,140,'CO2',(lt-1.2)/.3,{w:200,src:'every breath out'})}
 <rect width="1920" height="1080" fill="#000" opacity="${ease((lt-sp-.2)/1)}"/>`;return {b,dark:1}});
// 11 TWO HOURS EARLIER
SHOT('b02_s001',(t,lt,d)=>{const txt='TWO HOURS EARLIER';const n=Math.floor(cl(lt/.9)*txt.length);const whip=cl((lt-(d-.25))/.25);
 const b=`<rect width="1920" height="1080" fill="#0b0c0d"/><g transform="translate(${-whip*1900} 0)"><text x="960" y="560" text-anchor="middle" font-family="Special Elite" font-size="84" fill="#EDE6D8" letter-spacing="6">${txt.slice(0,n)}${lt%0.5<.25&&n<txt.length?'_':''}</text><text x="960" y="630" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="34" fill="#4FB3BF" opacity="${ease((lt-.9)/.3)}">10:12 AM</text></g>
 ${whip>0?`<g transform="translate(${(1-whip)*1920} 0)" filter="url(#soft2)">${gateSet(t,{})}</g>`:''}`;return {b,noOver:1}});
// 12 WIDE gate exterior, hero walks in
SHOT('b02_s002',(t,lt,d)=>{const p=lt/d;const hx=lerp(520,1080,ease(cl(lt/2.6)));const walking=lt<2.6;
 const b=`<g transform="translate(960 540) scale(${1.02+.03*p}) translate(-960 -540)">${gateSet(t,{})}
 ${hero(hx,hipOn(905,.78),.78,Object.assign({expr:'calm',head:walking?Math.sin(lt*9)*2:-8},walking?walkP(lt*9):{}),t,{lean:walking?2:0,shadow:1})}</g>
 ${tag(1260,860,'CLIPBOARD ON A NAIL',(lt-2.1)/.3,{w:480})}`;return {b}});
// 13 clipboard writing
SHOT('b02_s003',(t,lt,d)=>{const sp=TL[12].speech;const wN=cl((lt-.2)/1.0),wT=cl((lt-1.5)/.8);
 const name='J. Hale';const tm='10:12';
 const px=lerp(780,1020,wN<1?wN:0)+(wN>=1?lerp(1080,1240,wT):0);const py=wN<1?540:640;
 const b=`<defs>${tex('rk',[0,0,1920,1080],{dist:1,az:215,el:42},{f:'.012 .02',seed:22,lc:'#fff1d6',k:1.15,k2:1.28})}</defs><g filter="url(#boil)"><rect width="1920" height="1080" fill="#8a7a66" filter="url(#rk)"/>${strokesIn(5,300,[0,0,1920,1080],['#3a2f27','#c9b08a','#a38c6c','#55483c'],6,16,.15)}</g>
 <g transform="translate(960 540) scale(${1+.04*lt/d}) rotate(-3) translate(-960 -540)" filter="url(#boilS)">
 <rect x="560" y="160" width="800" height="860" rx="18" fill="#a1764a" stroke="${C.ink}" stroke-width="8"/><rect x="600" y="230" width="720" height="760" fill="#f1ece1" stroke="${C.ink}" stroke-width="4"/><rect x="860" y="130" width="200" height="70" rx="10" fill="#8b9096" stroke="${C.ink}" stroke-width="6"/>
 <text x="630" y="300" font-family="Special Elite" font-size="34" fill="${C.ink}">CAVE REGISTER</text>
 <g font-family="Special Elite" font-size="26" fill="#5b544c"><text x="630" y="360">NAME</text><text x="1000" y="360">TIME IN</text><text x="1170" y="360">TIME OUT</text></g><path d="M620 372 h680" stroke="${C.ink}" stroke-width="3"/>
 ${[0,1,2,3,4].map(i=>`<path d="M620 ${440+i*100} h680" stroke="#9a9286" stroke-width="2"/>`).join('')}<path d="M980 330 v520 M1150 330 v520" stroke="#9a9286" stroke-width="2"/>
 <g font-family="Special Elite" font-size="38" fill="#2b3f6e"><text x="640" y="425">D. Reyes</text><text x="1010" y="425">7:55</text><text x="1170" y="425" font-size="24">dive survey</text></g>
 <g font-family="Special Elite" font-size="44" fill="#2b3f6e"><text x="640" y="525">${name.slice(0,Math.floor(wN*name.length))}</text><text x="1010" y="525">${tm.slice(0,Math.floor(wT*tm.length))}</text></g>
 <ellipse cx="1240" cy="525" rx="70" ry="34" fill="none" stroke="#a63a35" stroke-width="4" opacity="${ease((lt-2.4)/.3)}" transform="rotate(-6 1240 525)"/>
 </g>
 <g transform="translate(${wN<1?660+wN*200:(wT<1?1040+wT*120:1180)} ${510+Math.sin(lt*30)*6*(wN<1||wT<1?1:0)})" filter="url(#boilS)"><path d="M0 0 l140 -260" stroke="#d9a441" stroke-width="22" stroke-linecap="round"/><path d="M0 0 l140 -260" stroke="${C.ink}" stroke-width="3" fill="none"/><path d="M-4 8 l14 -22" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/><g transform="translate(150 -250)"><ellipse rx="70" ry="80" fill="${C.ink}"/><path d="M-30 -40 q20 -10 40 0" stroke="#4a4640" stroke-width="5" fill="none"/></g><path d="M200 -330 l120 -200" stroke="${C.ink}" stroke-width="64" stroke-linecap="round"/><path d="M200 -330 l120 -200" stroke="${C.red}" stroke-width="54" stroke-linecap="round"/></g>`;
 return {b}});
// 14 CU blue sky, far ridge storm
SHOT('b02_s004',(t,lt,d)=>{const p=lt/d;const sc=2.4;
 const b=`<g transform="translate(${-30*p} 0)">${gateSet(t,{storm:1})}</g>
 <g transform="translate(960 540) scale(${1+.03*p}) translate(-960 -540)">${hero(1350,1030,sc,{expr:lt<1.5?'calm':'smile',head:-10,LH:[54,232],RH:[146,232]},t)}</g>
 <g opacity="${ease((lt-1.6)/.4)}">${label(260,540,'the ridge, a mile north',1,30,'#EDE6D8')}<path d="M330 560 q-10 30 0 60" stroke="#EDE6D8" stroke-width="4" fill="none"/></g>`;return {b}});
// 15 phone message
SHOT('b02_s005',(t,lt,d)=>{const a=popS((lt-.5)/.4);
 const b=`<g filter="url(#soft2)">${gateSet(t,{})}</g><rect width="1920" height="1080" fill="#000" opacity=".25"/>
 <g transform="translate(960 600) rotate(${-4+Math.sin(t*1.5)}) translate(-960 -600)" filter="url(#boilS)">
 <rect x="700" y="160" width="520" height="980" rx="60" fill="#22262b" stroke="${C.ink}" stroke-width="10"/><rect x="730" y="230" width="460" height="840" rx="20" fill="#eef1f3"/>
 <text x="960" y="290" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="34" fill="#22262b">CAVE BUDDY</text><path d="M740 310 h440" stroke="#cdd2d6" stroke-width="3"/>
 <g transform="translate(760 ${360}) scale(${a})"><rect width="380" height="150" rx="26" fill="#d6dbe0" stroke="${C.ink}" stroke-width="4"/><text x="24" y="60" font-family="Barlow Condensed" font-weight="800" font-size="38" fill="#22262b">Can't make it today.</text><text x="24" y="110" font-family="Barlow Condensed" font-weight="800" font-size="38" fill="#22262b">Sorry. Rain check?</text></g>
 <text x="770" y="545" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#7d858c" opacity="${ease((lt-.9)/.3)}">6:48 AM</text>
 <ellipse cx="1180" cy="900" rx="90" ry="110" fill="${C.ink}"/><ellipse cx="740" cy="880" rx="90" ry="110" fill="${C.ink}"/></g>`;return {b}});
// 16 came anyway: hero goes through gate, lamp on
SHOT('b02_s006',(t,lt,d)=>{const p=lt/d;const hx=lerp(1240,1420,ease(p));const lampOn=lt>.6;
 const b=`<g transform="translate(-600 -260) scale(1.5)">${gateSet(t,{gateY:lerp(700,700,p)})}
 ${hero(hx,hipOn(870,.78),.78,Object.assign({expr:'determined',head:0},walkP(lt*8)),t)}
 ${lampOn?`<g transform="translate(${hx} ${hipOn(870,.78)-210*.78})" opacity="${ease((lt-.6)/.2)}"><circle r="20" fill="#ffe9b0" opacity=".9" filter="url(#soft)"/><path d="M0 0 L300 -40 L300 60Z" fill="#ffe3a3" opacity=".25"/></g>`:''}</g>`;return {b}});
// 17 CU pack open (top view)
const ROCKTOP=t=>`<defs>${tex('rt',[0,0,1920,1080],{dist:1,az:215,el:48},{f:'.01 .016',seed:41,lc:'#fff1d6',k:1.12,k2:1.28})}</defs><g filter="url(#boil)"><rect width="1920" height="1080" fill="#8d806c" filter="url(#rt)"/>${strokesIn(9,360,[0,0,1920,1080],['#3a2f27','#c9b08a','#a38c6c','#55483c','#d8c7a4'],6,16,.15)}${cracks(4,18,[0,0,1920,1080])}</g>`;
SHOT('b02_s007',(t,lt,d)=>{const f=ease(cl((lt-.2)/.8));
 const b=`${ROCKTOP(t)}<g transform="translate(960 560) scale(${1.05+.04*lt/d}) translate(-960 -560)" filter="url(#boilS)">
 <rect x="620" y="300" width="680" height="560" rx="90" fill="#3e5a4a" stroke="${C.ink}" stroke-width="10"/><path d="M660 360 q300 -40 600 0" stroke="#2f4638" stroke-width="10" fill="none"/>
 <rect x="700" y="420" width="520" height="380" rx="40" fill="#1d2620" stroke="${C.ink}" stroke-width="6"/>
 ${headlamp(860,560,.8,-20)}${bar(1060,640,.8,12)}
 <g transform="translate(960 420) scale(1 ${1-f*1.6})"><path d="M-340 0 q0 -160 340 -170 q340 10 340 170Z" fill="#4c6b58" stroke="${C.ink}" stroke-width="10"/><rect x="-60" y="-60" width="120" height="40" rx="10" fill="#2f4638" stroke="${C.ink}" stroke-width="5"/></g>
 <path d="M620 520 h-80 M1300 520 h80" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><path d="M620 520 h-80 M1300 520 h80" stroke="#2f4638" stroke-width="14" stroke-linecap="round"/></g>`;return {b}});
// 18 flat lay pops
const ITEMS=[{w:0,f:(a)=>headlamp(380,400,1.7*a,-12)+headlamp(560,520,1.7*a,8),lab:['×2',440,680]},{w:.33,f:a=>bar(960,380,1.6*a,-6)+bar(1000,530,1.6*a,4),lab:['×2',940,700]},{w:.62,f:a=>blanket(1480,460,1.9*a,6),lab:['×1',1450,700]}];
function layout(lt,sp,extra){let o='';ITEMS.forEach(it=>{const a=popS((lt-it.w*sp)/.35);if(a>0)o+=it.f(a)+label(it.lab[1],it.lab[2],it.lab[0],cl((lt-it.w*sp-.2)/.2),54,'#EDE6D8')});return o+(extra||'')}
SHOT('b02_s008',(t,lt,d)=>{const sp=TL[17].speech;
 const b=`${ROCKTOP(t)}<g transform="translate(960 540) scale(${1+.03*lt/d}) translate(-960 -540)" filter="url(#boilS)">${layout(lt,sp)}</g>
 ${tag(80,80,'2 LAMPS × 10 HOURS',(lt-.6)/.3,{src:'about one workday each',w:560})}`;return {b}});
// 19 bottle + cord
SHOT('b02_s009',(t,lt,d)=>{const sp=TL[18].speech;const a1=popS(lt/.35),a2=popS((lt-sp*.38)/.35);
 const b=`${ROCKTOP(t)}<g transform="translate(960 540) scale(${1.03+.03*lt/d}) translate(-960 -540)" filter="url(#boilS)"><g transform="translate(960 300) scale(.8) translate(-960 -300)">${layout(9,1)}</g>
 ${a1>0?bottle(300,640,.8*a1,-14):''}${a2>0?cord(1700,720,.85*a2,t):''}</g>
 ${tag(1100,60,'400 FT OF CORD',(lt-sp*.45)/.3,{src:'longer than a football field',w:480})}`;return {b}});
// 20 ECU zipper closes
SHOT('b02_s010',(t,lt,d)=>{const z=ease(cl((lt-.1)/1.1));
 const b=`<rect width="1920" height="1080" fill="#3e5a4a"/><g filter="url(#boil)">${strokesIn(13,260,[0,0,1920,1080],['#2f4638','#4c6b58','#58786a','#33493d'],10,26,.25)}</g>
 <g filter="url(#boilS)"><path d="M-50 560 H2000" stroke="${C.ink}" stroke-width="58"/><path d="M-50 560 H2000" stroke="#6b6f75" stroke-width="44" stroke-dasharray="10 8"/>
 <rect x="${lerp(1800,180,z)-1}" y="535" width="${1900}" height="50" fill="#1d2620"/>
 <g transform="translate(${lerp(1800,180,z)} 560)"><rect x="-50" y="-40" width="100" height="80" rx="12" fill="#9a9ea4" stroke="${C.ink}" stroke-width="7"/><rect x="-24" y="30" width="48" height="110" rx="14" fill="#a63a35" stroke="${C.ink}" stroke-width="7"/></g></g>
 <rect width="1920" height="1080" fill="url(#vigz)"/><defs>${VIG(.5,.5,.6).replace('id="vig"','id="vigz"')}</defs>`;return {b}});
// 21 WIDE: dog arrives & sits behind hero
SHOT('b02_s011',(t,lt,d)=>{const p=lt/d;const dx=lerp(-200,520,ease(cl(lt/1.4)));const sit=ease(cl((lt-1.4)/.4));
 const puff=cl((lt-1.5)/.8);
 const b=`<g transform="translate(960 540) scale(${1.02+.03*p}) translate(-960 -540)">${gateSet(t,{farm:1})}
 ${hero(1180,hipOn(905,.8),.8,{expr:'calm',head:lt>2?8:0},t,{shadow:1})}
 ${dog(dx,960,.62,{sit:sit,wag:lt<1.4,blink:(lt%2.7)<.12},t)}
 ${puff>0&&puff<1?`<g opacity="${1-puff}" filter="url(#soft)">${[0,1,2].map(i=>`<ellipse cx="${dx-60+i*40}" cy="${965-puff*30}" rx="${30+puff*40}" ry="${12+puff*10}" fill="#d8ccb4"/>`).join('')}</g>`:''}</g>`;return {b}});
// 22 MED dog details
SHOT('b02_s012',(t,lt,d)=>{const sp=TL[21].speech;
 const b=`<g transform="translate(-900 -760) scale(1.9)">${gateSet(t,{})}</g>
 ${dog(760,780,1.55,{wag:1,tilt:Math.sin(t*1.4)*5,blink:(lt%2.3)<.12},t)}
 ${tag(1250,300,'MUDDY PAWS',(lt-sp*.3)/.25,{w:360})}${tag(1250,420,'NO COLLAR',(lt-sp*.6)/.25,{w:330})}
 <g opacity="${ease((lt-sp*.6)/.25)}"><path d="M1240 470 Q1100 520 1020 690" stroke="#EDE6D8" stroke-width="6" fill="none" stroke-dasharray="14 10"/></g>`;return {b}});
// 23 CU dog head + farm at end of road + draft
SHOT('b02_s013',(t,lt,d)=>{const p=lt/d;
 const b=`<g transform="translate(${-40*p} 0)"><g transform="translate(-260 -240) scale(1.4)">${gateSet(t,{farm:1})}</g></g>
 <g transform="translate(960 540) scale(${1+.04*p}) translate(-960 -540)">${dog(1000,1250,3.0,{tilt:lt<1.2?-14:6,sniff:lt>1.6,earUp:lt>1.6,blink:(lt%2.6)<.12},t)}</g>
 ${tag(60,80,'THE FARM, END OF THE ROAD',(lt-.6)/.4,{w:640})}`;return {b}});
