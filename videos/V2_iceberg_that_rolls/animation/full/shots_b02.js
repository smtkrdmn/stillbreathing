// ===== B02 second half (60.8 s – 131.6 s) =====
const HERO2=[4,70,-30],LENA2=[15,70,-32],TRK=[-4,70,-90],LENA3=[8,70,-80],HERO3=[-3,70,-86];
const LSPL={splint:1};
function tracker(fr,t,blink){const b=prj(fr,TRK),u=prj(fr,[TRK[0],TRK[1]+1,TRK[2]]);if(b[2]<=.5)return '';const s=(b[1]-u[1])/40;
 const on=blink&&((t*1.2)%1)<.18;return `<g transform="translate(${b[0]} ${b[1]}) scale(${s})"><rect x="-44" y="-40" width="88" height="40" rx="6" fill="${IK.yel}" stroke="${C.ink}" stroke-width="5"/><path d="M28 -40 V-110" stroke="${C.ink}" stroke-width="6"/><circle cx="28" cy="-112" r="7" fill="${on?'#ff3b2a':'#7a2a22'}" stroke="${C.ink}" stroke-width="3"/>${on?`<circle cx="28" cy="-112" r="26" fill="#ff3b2a" opacity=".35"/>`:''}<text x="-30" y="-12" font-family="Anton" font-size="22" fill="${C.ink}">GPS</text></g>`}
function kneelP(P){return Object.assign({LF:[64,300],RF:[136,312]},P)}
// map: where it came from / where it goes
function mapBase(t,z,px,py,inner){const pl=GL.map(([x,y])=>`${x+760} ${y+90}`).join(' L');
 return `<rect width="1920" height="1080" fill="#2a4a5e"/><g transform="translate(${px} ${py}) scale(${z}) translate(${-px} ${-py})">${waveField(t)}
 <path d="M560 60 L780 40 L800 120 L700 180 L600 200 L540 150Z" fill="#cfc6b3" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M480 560 L600 470 L650 520 L620 640 L540 760 L470 700Z" fill="#cfc6b3" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M${pl}Z" fill="${IK.cream}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M${GL.map(([x,y])=>`${(x-330)*.78+330+760} ${(y-450)*.82+450+90}`).join(' L')}Z" fill="#fff" opacity=".7"/>
 <text x="1090" y="560" text-anchor="middle" font-family="Anton" font-size="64" fill="${C.ink}" opacity=".75" letter-spacing="4">GREENLAND</text>${inner}</g>`}
const bergIcon=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o==null?1:o}"><path d="M-16 4 L-10 -10 L4 -14 L16 -4 L14 4Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M-14 4 L14 4 L8 14 L-8 14Z" fill="#6fb6d2" opacity=".8"/></g>`;
SHOT.b02_s010=(fr,t,lt)=>{const a=ease(cl((lt-.3)/2.6));const P0=[945,215],P1=[842,372];const bx=lerp(P0[0],P1[0],a),by=lerp(P0[1],P1[1],a)+Math.sin(lt*3)*2;
 const gl=`<path d="M985 150 Q975 190 950 214" stroke="#9fd6ea" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M985 150 Q975 190 950 214" stroke="${C.ink}" stroke-width="3" fill="none" stroke-dasharray="6 6"/>`;
 return mapBase(t,1.25,900,340,gl+`<path d="M${P0[0]} ${P0[1]} Q900 300 ${P1[0]} ${P1[1]}" fill="none" stroke="${C.red}" stroke-width="5" stroke-dasharray="12 10" opacity=".9"/>`+bergIcon(bx,by,1.4)+label(1000,150,'GLACIER',cl(lt/.4),32,'#fff'))};
SHOT.b02_s011=(fr,t,lt)=>{const P=[842,372];const R=rng(8);let cur='';for(let i=0;i<7;i++){const y=260+i*42,ph=(lt*.35+i*.13)%1;cur+=`<path d="M${700+ph*60} ${y} q40 -18 80 0 t80 0" fill="none" stroke="#9fe3ea" stroke-width="4" opacity="${(.8*(1-Math.abs(ph-.5)*2)).toFixed(2)}" stroke-linecap="round"/><path d="M${852+ph*60} ${y-6} l10 6 l-10 6" fill="none" stroke="#9fe3ea" stroke-width="4" opacity="${(.8*(1-Math.abs(ph-.5)*2)).toFixed(2)}"/>`}
 const sh=1-.25*cl(lt/4.5);const drift=[P[0]-40+lt*16,P[1]+Math.sin(lt*1.6)*10];
 const drips=[0,1,2].map(k=>{const ph=(lt*1.4+k/3)%1;return `<circle cx="${drift[0]+(k-1)*14}" cy="${drift[1]+18+ph*26}" r="4" fill="#9fe3ea" opacity="${(1-ph).toFixed(2)}"/>`}).join('');
 return mapBase(t,2.2,840,370,cur+bergIcon(drift[0],drift[1],1.4*sh)+drips)+tag(1240,150,'DRIFTING · MELTING',cl((lt-.4)/.35),{w:520})};
SHOT.b02_s012=(fr,t,lt)=>shot3D(fr,t,[{p:HERO2,h:6,P:{expr:'calm',head:6}},{lena:1,p:LENA2,h:5.6,P:Object.assign({expr:'focused',RH:[176,170],RG:1,LH:[80,206],head:-4},LSPL)}],{deep:1,door:1});
SHOT.b02_s013=(fr,t,lt)=>{const a=lt/4.4;const hx=a<.5?lerp(420,1500,ease(a*2)):lerp(1500,420,ease((a-.5)*2));const flip=a>=.5;
 let o=`<rect width="1920" height="1080" fill="#DCD3BF"/>`+Array.from({length:30},(_,i)=>`<path d="M${i*70} 0 V1080" stroke="#c8bea7" stroke-width="2"/>`).join('');
 o+=`<path d="M0 640 H1920" stroke="#3f6a80" stroke-width="8"/><rect x="0" y="640" width="1920" height="440" fill="#9DB7C0" opacity=".5"/>`;
 o+=`<g transform="translate(360 640)"><path d="M-90 0 L-70 -60 L60 -64 L90 0Z" fill="#fff" stroke="${C.ink}" stroke-width="5"/><path d="M-90 0 L90 0 L60 120 L-60 120Z" fill="#6fb6d2" opacity=".6" stroke="${C.ink}" stroke-width="4"/></g>${label(250,760,'YOU',1,34,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'')}`;
 o+=`<path d="M1440 640 L1520 560 L1920 540 V640Z" fill="#cfc6b3" stroke="${C.ink}" stroke-width="5"/><g transform="translate(1640 545)"><rect x="-40" y="-60" width="80" height="60" rx="8" fill="#C8463A" stroke="${C.ink}" stroke-width="5"/><text x="0" y="-22" text-anchor="middle" font-family="Anton" font-size="24" fill="#fff">FUEL</text></g>${label(1560,700,'COAST',1,34,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'')}`;
 o+=`<g transform="translate(${hx} ${380+Math.sin(lt*4)*8}) scale(${flip?-.32:.32} .32)">${heli(0,0,1,t,30,0,0)}</g>`;
 const ang=a*360;o+=`<g transform="translate(960 230)"><circle r="90" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M0 0 L0 -90 A90 90 0 ${ang>180?1:0} 1 ${(Math.sin(ang*D)*90).toFixed(1)} ${(-Math.cos(ang*D)*90).toFixed(1)}Z" fill="${IK.teal}" opacity=".6"/><path d="M0 0 L${(Math.sin(ang*D)*70).toFixed(1)} ${(-Math.cos(ang*D)*70).toFixed(1)}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><circle r="8" fill="${C.ink}"/></g>`;
 return o+tag(1150,150,'3 HRS ≈ A LONG MOVIE',cl((lt-1.2)/.35),{w:560})};
SHOT.b02_s014=(fr,t,lt)=>shot3D(fr,t,[{p:HERO2,h:6,P:{expr:'smile',head:-4+Math.sin(lt*2)*2}},{lena:1,p:LENA2,h:5.6,P:Object.assign({expr:'calm'},LSPL)}],{deep:1,door:1});
SHOT.b02_s015=(fr,t,lt)=>{const w=ease(cl(lt/2.6));const p=[lerp(HERO2[0],TRK[0]+4,w),70,lerp(HERO2[2],TRK[2]+2,w)];
 const P=Object.assign({LH:[84,206],RH:[116,206],expr:'focused'},(({LF,RF})=>({LF,RF}))(walkP(lt*7)));
 return shot3D(fr,t,[{p,h:6,P,box:1},{lena:1,p:LENA2,h:5.6,P:Object.assign({expr:'calm',head:-6},LSPL)}],{deep:1,door:1})+tag(1200,170,'GPS TRACKER',cl((lt-.4)/.3),{w:400})};
SHOT.b02_s016=(fr,t,lt)=>{const dr=ease(cl((lt-.3)/2));let o=`<rect width="1920" height="1080" fill="#e9f1f5"/><path d="M0 640 Q960 610 1920 640 V1080 H0Z" fill="#fff" stroke="${C.ink}" stroke-width="6"/>`;
 o+=`<g transform="translate(960 640) scale(4)"><rect x="-44" y="-40" width="88" height="40" rx="6" fill="${IK.yel}" stroke="${C.ink}" stroke-width="2.5"/><path d="M28 -40 V-110" stroke="${C.ink}" stroke-width="3"/><circle cx="28" cy="-112" r="7" fill="#7a2a22" stroke="${C.ink}" stroke-width="2"/><text x="-30" y="-12" font-family="Anton" font-size="22" fill="${C.ink}">GPS</text></g>`;
 [[620,1],[1300,-1]].forEach(([x,s],k)=>{const d=dr*90;const rot=(lt*720*s)%360;o+=`<g transform="translate(${x} ${560+d})"><rect x="-10" y="0" width="20" height="${150-d*0.2}" fill="#AEB6BD" stroke="${C.ink}" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<path d="M-12 ${20+i*24+((rot/360)*24)%24} l24 -8" stroke="${C.ink}" stroke-width="4"/>`).join('')}<rect x="-34" y="-20" width="68" height="22" rx="6" fill="#7b8088" stroke="${C.ink}" stroke-width="5"/></g><g transform="translate(${x} ${520+d}) rotate(${Math.sin(lt*14+k)*12})"><ellipse rx="70" ry="52" fill="${C.ink}"/></g>`});
 const chips=Array.from({length:10},(_,i)=>{const ph=(lt*2+i*.1)%1;return `<circle cx="${(i<5?620:1300)+(i%5-2)*30*ph}" cy="${700-ph*40}" r="5" fill="#cfe9f2" opacity="${(1-ph)*dr}"/>`}).join('');
 return o+chips+tag(80,170,'BOLTED NEAR THE MIDDLE',cl((lt-.4)/.3),{w:620})};
SHOT.b02_s017=(fr,t,lt)=>{const b=prj(fr,TRK);let rings='';for(let k=0;k<3;k++){const ph=(lt*.7+k/3)%1;rings+=`<ellipse cx="${b[0]}" cy="${b[1]-10}" rx="${30+ph*700}" ry="${(30+ph*700)*.35}" fill="none" stroke="#ff6a55" stroke-width="5" opacity="${(1-ph).toFixed(2)}"/>`}
 return shot3D(fr,t,[{p:[TRK[0]+5,70,TRK[2]+3],h:6,P:{expr:'calm'}},{lena:1,p:LENA3,h:5.6,P:Object.assign({expr:'calm'},LSPL)}],{deep:1,door:1,top:tracker(fr,t,1)})+rings+tag(1180,170,'1 PING EVERY HOUR',cl((lt-.4)/.3),{w:480})};
SHOT.b02_s018=(fr,t,lt)=>{const H=place(fr,HERO3,6);const kneel=H?hero(H.x,H.y+40*H.sc,H.sc,kneelP({LH:[70,226],RH:[150,250],RG:1,expr:'focused',head:12}),t,{shadow:1}):'';
 return shot3D(fr,t,[{lena:1,p:LENA3,h:5.6,P:Object.assign({expr:'calm',head:-8,LH:[60,200],RH:[140,200]},LSPL)}],{deep:1,door:1,top:tracker(fr,t,1)})+kneel};
SHOT.b02_s019=(fr,t,lt)=>{const raise=ease(cl(lt/.35));return shot3D(fr,t,[{lena:1,p:LENA3,h:5.6,P:Object.assign({expr:'determined',RH:[lerp(146,170,raise),lerp(232,96,raise)],RG:1,head:-2},LSPL)}],{deep:1})+
 `<g transform="translate(1180 230) rotate(-3)" opacity="${ease(cl((lt-.2)/.25))}"><rect x="-10" y="-80" width="640" height="190" rx="12" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/><text x="20" y="-18" font-family="IBM Plex Mono" font-weight="600" font-size="32" fill="#fff">THE ONLY RULE</text><text x="20" y="66" font-family="Anton" font-size="72" fill="#fff">NEVER THE EDGE</text></g>`};
// groove diagram (s020–s022): one continuous cross-section
function groove(t,g){const s20=SC.find(s=>s.id==='b02_s020').g0;const a=t-s20;const notch=ease(cl(a/3.2))*170;const brk=SC.find(s=>s.id==='b02_s022').g0;const fall=cl((t-brk-.2)/1.2);
 const wl=600;let o=`<rect width="1920" height="1080" fill="#a9bcc6"/><rect y="${wl}" width="1920" height="480" fill="#24506A"/>`;
 const wall=`M0 180 L1040 180 L1040 ${wl-30} Q${1040-notch*.6} ${wl-10} ${1040-notch} ${wl+10} Q${1040-notch*.6} ${wl+40} 1010 ${wl+80} L960 1080 L0 1080Z`;
 o+=`<path d="${wall}" fill="#F4F8FA" stroke="${C.ink}" stroke-width="7"/><path d="M0 ${wl} H${1040-notch}" stroke="#9fd6ea" stroke-width="3" opacity=".6"/>`;
 o+=`<path d="M0 ${wl} L${1010} ${wl} L960 1080 L0 1080Z" fill="#3E93BB" opacity=".55"/>`;
 // overhang block (falls in s022)
 const ov=`M${1040-notch-30} 180 L1040 180 L1040 ${wl-30} Q${1040-notch*.6} ${wl-10} ${1040-notch} ${wl+10}Z`;
 const hi=t>=SC.find(s=>s.id==='b02_s021').g0&&fall<=0;
 if(fall>0){o+=`<rect x="${1040-notch-36}" y="176" width="${notch+44}" height="${wl-160}" fill="#a9bcc6"/><path d="M${1040-notch-30} 180 V${wl}" stroke="${C.ink}" stroke-width="6"/><g transform="translate(${fall*90} ${fall*fall*520}) rotate(${fall*40} 1040 ${wl})"><path d="${ov}" fill="#F4F8FA" stroke="${C.ink}" stroke-width="7"/></g>`;
  const sp=cl((fall-.5)/.5);if(sp>0)o+=Array.from({length:14},(_,i)=>`<circle cx="${1080+(i-7)*30*sp}" cy="${wl-sp*200*Math.sin(i*.9+1)}" r="${8+i%3*5}" fill="#fff" opacity="${(1-sp).toFixed(2)}" stroke="${C.ink}" stroke-width="2"/>`).join('')}
 else if(hi){o+=`<path d="${ov}" fill="${C.red}" opacity="${.25+.15*Math.sin(t*6)}"/><path d="M${1040-notch+20} ${wl+50} L${1040-notch+20} ${wl-40}" stroke="${IK.yel}" stroke-width="8"/>`+label(1080,wl-90,'NOTHING UNDER IT',1,40,'#fff')}
 o+=waterSurf(1040-notch,1920,wl,t,6);for(let k=0;k<3;k++){const ph=(t*.9+k/3)%1;o+=`<path d="M${1700-ph*640} ${wl-8} q-20 -30 -60 -10" fill="none" stroke="#fff" stroke-width="6" opacity="${(1-ph).toFixed(2)}"/>`}
 o+=`<path d="M${1040-notch-10} ${wl+10} l-40 -14 m40 14 l-40 14" stroke="${IK.yel}" stroke-width="7" opacity="${cl(a/.5)*(fall>0?0:1)}"/>`;
 return o+tag(80,170,g,cl((t-s20-.2)/.3),{w:520})}
SHOT.b02_s020=(fr,t)=>groove(t,'WAVES CUT A GROOVE');SHOT.b02_s021=(fr,t)=>groove(t,'THE OVERHANG');SHOT.b02_s022=(fr,t)=>groove(t,'IT LETS GO');
SHOT.b02_s023=(fr,t,lt)=>{const cr=cl(lt/1.6);const b=prj(fr,[186,40,0]);return world(fr,t,{top:''})+`<path d="M${b[0]} ${b[1]-200} l-30 ${80*cr} l24 ${60*cr} l-40 ${90*cr} l30 ${70*cr}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`+tag(1180,170,'EDGES BREAK',cl((lt-.3)/.3),{w:400})};
SHOT.b02_s024=(fr,t,lt)=>{const th=-3*Math.sin(lt*2.2);const m=cardM(fr,'berg');const g=(k,s)=>{const mm=cardM(fr,k);return mm?`<g transform="${M(mm)}">${s}</g>`:''};const sm=cardM(fr,'farSea');
 return `<rect width="1920" height="1080" fill="#0a1a26"/>${sm?`<g transform="${M(sm)} translate(0 -8000)">${cardFarSky(true)}</g>`:''}${g('farSea',cardFarSea())}${g('farBergs',cardFarBergs())}${g('fogBack',fogCard(6000,260,3,.75))}${m?`<g transform="${M(m)}">${cardBergRoll(th)}</g>`:''}${g('waterNear',cardWaterNear(t,fr))}`+tag(1180,170,'…AND ROLL',cl((lt-.2)/.3),{w:330})};
SHOT.b02_s025=(fr,t,lt)=>{const sw=Math.sin(lt*2.4)*6;return `<rect width="1920" height="1080" fill="#e3ebef"/><g filter="url(#soft2)" opacity=".5"><rect x="0" y="700" width="1920" height="380" fill="#fff"/></g>
 <path d="M960 -20 Q930 200 960 380" fill="none" stroke="#C8463A" stroke-width="12"/><g transform="translate(960 380) rotate(${sw})"><rect x="-150" y="0" width="260" height="110" rx="40" fill="#F29A3A" stroke="${C.ink}" stroke-width="8"/><rect x="80" y="10" width="110" height="60" rx="12" fill="#F29A3A" stroke="${C.ink}" stroke-width="8"/><circle cx="-60" cy="55" r="22" fill="#1E1B18"/><circle cx="-150" cy="10" r="16" fill="none" stroke="${C.ink}" stroke-width="8"/></g>
 <g transform="translate(${1180+sw} 560) rotate(-20)"><ellipse rx="150" ry="120" fill="${C.ink}"/><ellipse cx="-110" cy="-70" rx="50" ry="40" fill="${C.ink}"/></g>`+tag(80,170,"LENA'S WHISTLE",cl((lt-.3)/.3),{w:460})};
const BLASTS=[.1,.42,.74,1.5,1.82,2.14];
SHOT.b02_s026=(fr,t,lt)=>{const L=place(fr,LENA3,5.6);let rings='',dots='';BLASTS.forEach((b,k)=>{const ph=(lt-b)/.6;if(ph>0&&ph<1&&L)rings+=`<circle cx="${L.x+10*L.sc}" cy="${L.y-200*L.sc}" r="${20+ph*260}" fill="none" stroke="#fff" stroke-width="${8*(1-ph)+2}" opacity="${(1-ph).toFixed(2)}"/>`;
  dots+=`<circle cx="${760+k*70+(k>2?60:0)}" cy="200" r="22" fill="${lt>b?'#F29A3A':'#ffffff55'}" stroke="${C.ink}" stroke-width="5"/>`});
 return shot3D(fr,t,[{p:HERO3,h:6,P:{expr:'calm',head:8}},{lena:1,p:LENA3,h:5.6,P:Object.assign({expr:'focused',RH:[112,90],RG:1,head:-2},LSPL)}],{deep:1})+rings+dots};
SHOT.b02_s027=(fr,t,lt)=>shot3D(fr,t,[{lena:1,p:LENA3,h:5.6,P:Object.assign({expr:'calm',LH:[60,220],RH:[150,200],head:-4},LSPL)},{p:HERO3,h:6,P:{expr:'calm',head:8}}],{deep:1})+tag(1080,660,'3 BLASTS = HELP',cl((lt-.3)/.35),{src:'SOURCE: FIELD & STREAM',w:560});
SHOT.b02_s028=(fr,t,lt)=>shot3D(fr,t,[{p:HERO3,h:6,P:{expr:'smile',head:Math.sin(lt*5)*5,LH:[60,236],RH:[140,236]},o:{lean:Math.sin(lt*7)*1.5}},{lena:1,p:LENA3,h:5.6,P:Object.assign({expr:'worried'},LSPL)}],{deep:1});
// F2: thumbs up -> lift-off -> follow it into the fog -> turn back to two tiny figures
function heliF2(lt){if(lt<2.89)return [40,70,-40];if(lt<4.1){const a=ease((lt-2.89)/1.21);return [lerp(40,30,a),lerp(70,100,a),-40]}
 const a=cl((lt-4.1)/4.9);const e=a*a*(1.6-.6*a);return [lerp(30,-1400,e),lerp(100,170,e),lerp(-40,-1200,e)]}
SHOT.F2=(fr,t,lt,sc,gl)=>{const hp=heliF2(gl);const rpm=gl<2.89?lerp(6,30,cl(gl/2.6)):30;const ha=1-cl((-hp[2]-800)/350);
 const wave=gl>3&&gl<7;const HP={expr:gl>8.5?'calm':'smile',RH:wave?[150,110+Math.sin(gl*9)*10]:[146,232],head:-6};const LP=Object.assign({expr:'smile',LH:wave?[50,104+Math.sin(gl*9+1)*10]:[54,232],head:6},LSPL);
 let o=shot3D(fr,t,[{p:[0,70,-20],h:6,P:HP},{lena:1,p:[10,70,-22],h:5.6,P:LP}],{deep:1,walls:1,door:0,rpm,heliP:hp,heliA:ha,pilot:gl<2.9?2:1});
 const s032=SC.find(s=>s.id==='b02_s032').g0;const sa=(t-s032-.15)/1.1;if(sa>0&&sa<1){const p=prj(fr,[-1300,170,-1150]);o+=[0,1].map(k=>`<circle cx="${p[0]}" cy="${p[1]}" r="${30+(sa+k*.25)*260}" fill="none" stroke="#fff" stroke-width="4" opacity="${(.7*(1-sa)).toFixed(2)}"/>`).join('')}
 return o};
SHOT.b02_s033=(fr,t,lt)=>`<rect width="1920" height="1080" fill="#b9c7ce"/><g filter="url(#soft2)" opacity=".7">${Array.from({length:8},(_,i)=>`<ellipse cx="${(i*300+lt*40)%2200-140}" cy="${300+(i%3)*200}" rx="420" ry="160" fill="#e8eef1"/>`).join('')}</g>`+headAt(960,600,1.55,'focused')+`<rect width="1920" height="1080" fill="url(#vig)"/>`;
SHOT.b02_s034=(fr,t,lt)=>{const a=ease(cl(lt/4.4));let fog='';const R=rng(77);for(let i=0;i<14;i++){const x0=-900+R()*600,y=200+R()*700,rx=300+R()*400;fog+=`<ellipse cx="${(x0+a*(1600+R()*900)).toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(rx*.45).toFixed(0)}" fill="#e3eaee" opacity="${(.3+R()*.3).toFixed(2)}"/>`}
 return shot3D(fr,t,[{p:[0,70,-20],h:6,P:{expr:'calm'}},{lena:1,p:[10,70,-22],h:5.6,P:Object.assign({expr:'worried'},LSPL)}],{deep:1,walls:1,noHeli:1})+`<g filter="url(#soft2)">${fog}</g><rect width="1920" height="1080" fill="#e3eaee" opacity="${(a*.18).toFixed(2)}"/>`};
