// ===== shared UI: Breath Ledger, choice card, pencil ghost branch, messenger, diagrams, trench =====
function lgIcon(k){
 if(k==='fuel_oz')return `<g><rect x="-9" y="-14" width="18" height="28" rx="6" fill="#4f7d93" stroke="${C.ink}" stroke-width="3"/><rect x="-5" y="-19" width="10" height="6" fill="#7b8088" stroke="${C.ink}" stroke-width="2.5"/></g>`;
 if(k==='food_cal')return `<g><rect x="-18" y="-9" width="36" height="18" rx="3" fill="#d9a441" stroke="${C.ink}" stroke-width="3"/><rect x="-9" y="-5" width="18" height="10" fill="#7a3b26"/></g>`;
 if(k==='msg_pct')return `<g><rect x="-10" y="-15" width="20" height="30" rx="5" fill="#E9742B" stroke="${C.ink}" stroke-width="3"/><rect x="-6" y="-10" width="12" height="9" fill="#cfe9f2"/><path d="M4 -15 V-22" stroke="${C.ink}" stroke-width="3"/></g>`;
 if(k==='flares')return `<g transform="rotate(-30)"><rect x="-5" y="-16" width="10" height="30" rx="2" fill="#C8463A" stroke="${C.ink}" stroke-width="3"/><path d="M0 -16 l-4 -6 h8Z" fill="#F2C230" stroke="${C.ink}" stroke-width="2"/></g>`;
 return ''}
const LG_FMT={fuel_oz:v=>`${v} OZ`,food_cal:v=>v.toLocaleString('en-US'),msg_pct:v=>`${v}%`,flares:v=>`${v}`};
const LG_W={fuel_oz:132,food_cal:140,msg_pct:118,flares:84};
function ledgerHUD(t,sc){const L=(sc.hud&&sc.hud.ledger)||{};const keys=['fuel_oz','food_cal','msg_pct','flares'].filter(k=>k in L);if(!keys.length)return '';
 const P=prevScene(sc).hud.ledger||{};const lt=t-sc.g0;let x=0,o='';
 keys.forEach(k=>{const isNew=!(k in P);const ch=!isNew&&P[k]!==L[k];const f=ch?Math.max(0,1-lt/1.2):0;const loss=ch&&L[k]<P[k];const ina=isNew?ease(cl(lt/.4)):1;const w=LG_W[k];
  o+=`<g transform="translate(${x} ${(1-ina)*-90})" opacity="${ina}"><rect width="${w}" height="56" rx="9" fill="${IK.cream}" stroke="${C.ink}" stroke-width="4"/>${f>0?`<rect width="${w}" height="56" rx="9" fill="${loss?'#F2C230':IK.teal}" opacity="${(f*.8).toFixed(2)}"/>`:''}<g transform="translate(28 28) scale(${1+.25*f})">${lgIcon(k)}</g><text x="52" y="38" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="${C.ink}">${LG_FMT[k](ch&&lt<.35?P[k]:L[k])}</text></g>`;x+=w+10});
 return `<g transform="translate(290 36)">${o}</g>`}
// choice card: split screen, two options, the 0.7 s hold is in the audio gap
function choiceCard(lt,A,B,ga,gb){const a=ease(cl(lt/.3));const pulse=1+.03*Math.sin(lt*6);
 return `<rect width="1920" height="1080" fill="#1E1B18"/><g transform="translate(${-(1-a)*960} 0)"><rect width="955" height="1080" fill="#2C4A5E"/>${ga||''}<text x="478" y="300" text-anchor="middle" font-family="Anton" font-size="120" fill="#fff" stroke="${C.ink}" stroke-width="12" paint-order="stroke">${A}</text></g>
 <g transform="translate(${(1-a)*960} 0)"><rect x="965" width="955" height="1080" fill="#5E3A2C"/>${gb||''}<text x="1442" y="300" text-anchor="middle" font-family="Anton" font-size="120" fill="#fff" stroke="${C.ink}" stroke-width="12" paint-order="stroke">${B}</text></g>
 <g transform="translate(960 540) scale(${pulse*a})"><circle r="80" fill="${IK.cream}" stroke="${C.ink}" stroke-width="8"/><text y="24" text-anchor="middle" font-family="Anton" font-size="64" fill="${C.ink}">OR</text></g>`}
// pencil ghost branch wrapper: desaturated, sketchy, paper
function ghost(inner,lt){return `<defs><filter id="pencil"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.1" intercept=".05"/><feFuncG type="linear" slope="1.08" intercept=".04"/><feFuncB type="linear" slope=".95" intercept=".02"/></feComponentTransfer></filter></defs><g filter="url(#pencil)">${inner}</g><rect width="1920" height="1080" fill="#e8dfcc" opacity=".35" style="mix-blend-mode:multiply"/>
 <g transform="translate(60 60)"><rect width="330" height="64" rx="8" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/><text x="22" y="44" font-family="Special Elite" font-size="34" fill="${C.ink}">THE OTHER PATH</text></g>`}
// messenger device (PRP: satellite messenger)
function messenger(x,y,s,o){o=o||{};const pct=o.pct==null?41:o.pct;const dark=o.dark;const bars=Math.round(pct/20);
 return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot||0})"><rect x="-90" y="-150" width="180" height="300" rx="34" fill="#E9742B" stroke="${C.ink}" stroke-width="8"/><path d="M50 -150 V-230" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>
 <rect x="-66" y="-118" width="132" height="130" rx="10" fill="${dark?'#141618':'#cfe9f2'}" stroke="${C.ink}" stroke-width="6"/>
 ${dark?'':`<rect x="-54" y="-106" width="70" height="20" rx="3" fill="none" stroke="${C.ink}" stroke-width="3"/><rect x="-52" y="-104" width="${(66*pct/100).toFixed(1)}" height="16" fill="${pct<10?'#C8463A':pct<25?'#F2C230':'#3b9a6a'}"/><text x="24" y="-89" font-family="IBM Plex Mono" font-weight="600" font-size="18" fill="${C.ink}">${pct}%</text>${o.txt?`<text x="-56" y="-56" font-family="IBM Plex Mono" font-weight="600" font-size="15" fill="${C.ink}">${o.txt.split('|').map((l,i)=>`<tspan x="-56" dy="${i?20:0}">${l}</tspan>`).join('')}</text>`:''}`}
 <circle cx="-34" cy="60" r="20" fill="#2a2d33" stroke="${C.ink}" stroke-width="5"/><circle cx="34" cy="60" r="20" fill="${o.press?'#3b9a6a':'#2a2d33'}" stroke="${C.ink}" stroke-width="5"/><rect x="-40" y="100" width="80" height="18" rx="9" fill="#2a2d33"/></g>`}
// berg cross-section diagram (side view): shelf on the left (north), middle plateau
function xsecBerg(t,o){o=o||{};const wl=560;const wav=waterSurf(0,1920,wl,t,5);
 const body=`M300 ${wl} L360 ${wl-34} L560 ${wl-36} L600 ${wl-250} L1380 ${wl-262} L1460 ${wl-180} L1500 ${wl} L1620 ${wl+380} L1300 ${wl+520} L760 ${wl+540} L380 ${wl+360}Z`;
 return `<rect width="1920" height="1080" fill="#a9bcc6"/><rect y="${wl}" width="1920" height="520" fill="#24506A"/>
 <path d="${body}" fill="#F4F8FA" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M300 ${wl} L1500 ${wl} L1620 ${wl+380} L1300 ${wl+520} L760 ${wl+540} L380 ${wl+360}Z" fill="#3E93BB" opacity=".55"/>
 ${o.hiShelf?`<path d="M330 ${wl-20} L370 ${wl-48} L560 ${wl-50} L560 ${wl-10} L330 ${wl-6}Z" fill="${C.red}" opacity="${(.35+.15*Math.sin(t*6)).toFixed(2)}"/>`:''}
 ${o.hiMid?`<rect x="760" y="${wl-300}" width="420" height="44" rx="8" fill="${IK.teal}" opacity="${(.35+.15*Math.sin(t*6)).toFixed(2)}"/>`:''}
 ${wav}${o.extra||''}`}
// trench on the plateau (world prop): 15 ft long, 3 ft deep, snow-block wall on the windward side
const TRENCH={x:-14,z:-112,len:15,w:5,dep:3};
function trench(fr,t,prog){prog=prog==null?1:prog;const T=TRENCH;const L=T.len*prog;
 const P=(x,y,z)=>prj(fr,[x,y,z]);const poly=(pts,f,s)=>{const q=pts.map(p=>P(...p));if(q.some(p=>p[2]<=1))return '';return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="${f}" stroke="${C.ink}" stroke-width="${s||3}" stroke-linejoin="round"/>`};
 let o=poly([[T.x,70,T.z],[T.x+L,70,T.z],[T.x+L,70,T.z+T.w],[T.x,70,T.z+T.w]],'#5f8798');
 o+=poly([[T.x,70,T.z],[T.x+L,70,T.z],[T.x+L,70-T.dep,T.z],[T.x,70-T.dep,T.z]],'#9cc0cf',2);
 const nb=Math.floor(prog*7);for(let i=0;i<nb;i++){const x0=T.x+i*2.1;o+=poly([[x0,70,T.z-.2],[x0+2,70,T.z-.2],[x0+2,71.4,T.z-.2],[x0,71.4,T.z-.2]],'#f4f8fa',2);if(i%2===0)o+=poly([[x0+1,71.4,T.z-.2],[x0+3,71.4,T.z-.2],[x0+3,72.8,T.z-.2],[x0+1,72.8,T.z-.2]],'#eef4f7',2)}
 return o}
function paperBg(){return `<rect width="1920" height="1080" fill="#DCD3BF"/>`+Array.from({length:30},(_,i)=>`<path d="M${i*70} 0 V1080" stroke="#c8bea7" stroke-width="2"/>`).join('')+Array.from({length:16},(_,i)=>`<path d="M0 ${i*70} H1920" stroke="#c8bea7" stroke-width="2"/>`).join('')}
function clockIcon(x,y,r,frac,o){const ang=frac*360;return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M0 0 L0 ${-r} A${r} ${r} 0 ${ang>180?1:0} 1 ${(Math.sin(ang*D)*r).toFixed(1)} ${(-Math.cos(ang*D)*r).toFixed(1)}Z" fill="${(o&&o.col)||IK.teal}" opacity=".55"/><path d="M0 0 L${(Math.sin(ang*D)*r*.78).toFixed(1)} ${(-Math.cos(ang*D)*r*.78).toFixed(1)}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><circle r="8" fill="${C.ink}"/></g>`}
function fogOver(t,a,seed){const R=rng(seed||5);let o='';for(let i=0;i<14;i++){const x=(R()*2400+t*(20+R()*30))%2600-340,y=R()*1080,rx=300+R()*400;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(rx*.4).toFixed(0)}" fill="#e3eaee" opacity="${(a*(.35+R()*.3)).toFixed(2)}"/>`}return `<g filter="url(#soft2)">${o}</g><rect width="1920" height="1080" fill="#dfe6ea" opacity="${(a*.25).toFixed(2)}"/>`}
function trenchLip(fr){const T=TRENCH,zf=T.z+T.w;const q=[[T.x-.5,70.05,zf],[T.x+T.len+.5,70.05,zf],[T.x+T.len+.5,67.6,zf],[T.x-.5,67.6,zf]].map(p=>prj(fr,p));if(q.some(p=>p[2]<=1))return '';
 return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="#f4f8fa"/><path d="M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)} L${q[1][0].toFixed(1)} ${q[1][1].toFixed(1)}" stroke="${C.ink}" stroke-width="3"/>`}
const sitP=(P)=>Object.assign({LF:[70,290],RF:[132,296]},P);
const planeIcon=(x,y,s,rot)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot||0})"><path d="M-60 0 L40 -6 Q60 -4 60 0 Q60 4 40 6 L-60 0Z" fill="#EDE6D8" stroke="${C.ink}" stroke-width="4"/><path d="M0 -4 L-20 -40 L-8 -40 L20 -4Z M0 4 L-20 40 L-8 40 L20 4Z M-48 -2 L-58 -20 L-50 -20 L-40 -2Z" fill="#EDE6D8" stroke="${C.ink}" stroke-width="4"/></g>`;
const boatIcon=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 L60 0 L44 24 L-48 24Z" fill="#C8463A" stroke="${C.ink}" stroke-width="4"/><rect x="-20" y="-26" width="40" height="26" fill="#EDE6D8" stroke="${C.ink}" stroke-width="4"/><path d="M8 -26 V-60" stroke="${C.ink}" stroke-width="4"/></g>`;
const tentIcon=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 L0 -50 L40 0Z" fill="#E9742B" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -50 L-8 0 M0 -50 L10 0" stroke="${C.ink}" stroke-width="3"/></g>`;
