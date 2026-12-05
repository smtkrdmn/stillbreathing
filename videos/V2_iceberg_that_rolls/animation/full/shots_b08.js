// ===== B08 The Inspector (487.1 s – 594.8 s) =====
// ---------- CHR-005 polar bear rig (side view, faces right, origin = ground under the body, 1 ft = 50 units) ----------
const BW='#F3EEDF',BS='#D9CFB6';
function bearSVG(P,t){const pose=P.pose||'stand',ph=P.ph||0;const walk=pose==='walk'||pose==='climb';
 const sA=walk?22*Math.sin(ph):0,sB=walk?22*Math.sin(ph+Math.PI):0;const bob=walk?-4*Math.abs(Math.sin(ph)):0;
 const tearA=pose==='tear'?-38*Math.abs(Math.sin(t*4.2)):0;
 const leg=(hx,a,col)=>`<g transform="translate(${hx} ${-100-bob}) rotate(${a.toFixed(1)})"><path d="M-30 -24 Q-34 50 -28 92 Q-28 104 -14 104 L22 104 Q34 104 32 92 Q30 50 28 -24Z" fill="${col}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-20 100 h44" stroke="${C.ink}" stroke-width="3"/></g>`;
 let hA=(P.head||0)+(walk?5*Math.sin(2*ph):0);if(pose==='sniff')hA=-26+4*Math.sin(t*5);if(pose==='tear')hA=38+6*Math.sin(t*4.2);
 const head=`<g transform="translate(176 ${-136+bob}) rotate(${hA.toFixed(1)})"><path d="M-34 -28 Q10 -42 44 -32 Q72 -24 94 -12 Q106 -5 102 7 Q98 15 86 15 L52 17 Q20 23 -8 27 Q-32 24 -38 0Z" fill="${BW}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M12 -36 q4 -18 20 -11 q7 7 -2 13" fill="${BW}" stroke="${C.ink}" stroke-width="4"/><circle cx="52" cy="-14" r="5" fill="${C.ink}"/><ellipse cx="100" cy="-2" rx="9" ry="7" fill="${C.ink}"/><path d="M70 13 q10 3 20 -2" fill="none" stroke="${C.ink}" stroke-width="3"/></g>`;
 const body=`<g transform="translate(0 ${bob})"><circle cx="-188" cy="-142" r="11" fill="${BW}" stroke="${C.ink}" stroke-width="4"/><path d="M-186 -110 C-196 -160 -142 -190 -80 -182 C-10 -176 50 -194 110 -178 C150 -168 172 -150 190 -132 C182 -102 152 -90 120 -86 C60 -78 -40 -76 -110 -82 C-160 -86 -184 -94 -186 -110Z" fill="${BW}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-170 -100 Q-60 -80 120 -94 Q150 -98 178 -122 Q160 -96 120 -88 C60 -80 -40 -78 -110 -84 C-150 -88 -170 -94 -170 -100Z" fill="${BS}" opacity=".8"/><path d="M-60 -160 q14 6 26 0 M10 -168 q14 6 26 0 M70 -170 q12 5 24 0" fill="none" stroke="${BS}" stroke-width="4" stroke-linecap="round"/></g>`;
 const wet=P.wet?Array.from({length:10},(_,k)=>{const ph2=(t*1.4+k*.13)%1;return `<path d="M${-150+k*32} ${-80+ph2*90}" stroke="#5fb6d6" stroke-width="6" stroke-linecap="round" opacity="${(1-ph2).toFixed(2)}"/><path d="M${-150+k*32} ${-80+ph2*90} v14" stroke="#5fb6d6" stroke-width="6" stroke-linecap="round" opacity="${(1-ph2).toFixed(2)}"/>`}).join(''):'';
 let s=leg(-122,sB,BS)+leg(96,sA,BS)+body+head+leg(-136,sA,BW)+leg(112,pose==='tear'?tearA:sB,BW)+wet;
 if(pose==='climb')s=`<g transform="rotate(-28 -140 0)">${s}</g>`;
 if(pose==='swim'){const id='bsw'+Math.round(t*30);s=`<defs><clipPath id="${id}"><rect x="-400" y="-400" width="900" height="400"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(0 ${118+4*Math.sin(t*3)})">${s}</g></g>`+[0,1,2].map(k=>{const ph2=(t*.8+k/3)%1;return `<path d="M${280-ph2*40} ${-2} q${-90-ph2*220} ${10+ph2*30} ${-180-ph2*420} ${30+ph2*50}" fill="none" stroke="#fff" stroke-width="6" opacity="${((1-ph2)*.85).toFixed(2)}"/>`}).join('')+`<path d="M-160 0 Q60 -10 280 0" fill="none" stroke="#fff" stroke-width="7"/>`}
 return s}
const bear2=(x,y,s,P,t,dir)=>`<ellipse cx="${x}" cy="${y}" rx="${190*s}" ry="${14*s}" fill="#000" opacity="${P.pose==='swim'?0:.2}"/><g transform="translate(${x} ${y}) scale(${s*(dir||1)} ${s})">${bearSVG(P,t)}</g>`;
function bearAt(fr,p,hd,P,t){const ft=prj(fr,p);if(ft[2]<=3)return '';const up=prj(fr,[p[0],p[1]+4,p[2]]);const s=(ft[1]-up[1])/200;if(s<=0)return '';
 const fw=prj(fr,[p[0]+hd[0],p[1],p[2]+hd[2]]);const dir=fw[0]>=ft[0]?1:-1;const ref=(ft[1]-up[1])/4*Math.hypot(hd[0],hd[2]);const k=Math.max(.5,Math.min(1,Math.abs(fw[0]-ft[0])/(ref||1)));
 return `<ellipse cx="${ft[0].toFixed(1)}" cy="${ft[1].toFixed(1)}" rx="${(190*s*k).toFixed(1)}" ry="${(16*s).toFixed(1)}" fill="#000" opacity=".2"/><g transform="translate(${ft[0].toFixed(1)} ${ft[1].toFixed(1)}) scale(${(s*dir*k).toFixed(4)} ${s.toFixed(4)})">${bearSVG(P,t)}</g>`}
function bearFace(x,y,s,t,o){o=o||{};const bl=((t*.4)%1)<.04;return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot||0})"><circle cx="-125" cy="-175" r="46" fill="${BW}" stroke="${C.ink}" stroke-width="7"/><circle cx="125" cy="-175" r="46" fill="${BW}" stroke="${C.ink}" stroke-width="7"/><circle cx="-125" cy="-175" r="22" fill="${BS}"/><circle cx="125" cy="-175" r="22" fill="${BS}"/>
 <path d="M-175 -40 C-185 -165 -85 -225 0 -225 C85 -225 185 -165 175 -40 C165 45 95 95 0 100 C-95 95 -165 45 -175 -40Z" fill="${BW}" stroke="${C.ink}" stroke-width="8"/><ellipse cx="0" cy="40" rx="82" ry="64" fill="#fbf8ef" stroke="${C.ink}" stroke-width="6"/>
 ${bl?`<path d="M-90 -60 h44 M46 -60 h44" stroke="${C.ink}" stroke-width="8"/>`:`<circle cx="-68" cy="-60" r="15" fill="${C.ink}"/><circle cx="68" cy="-60" r="15" fill="${C.ink}"/><circle cx="-63" cy="-65" r="4" fill="#fff"/><circle cx="73" cy="-65" r="4" fill="#fff"/>`}
 <path d="M-36 6 Q0 -6 36 6 Q30 34 0 40 Q-30 34 -36 6Z" fill="${C.ink}"/><path d="M0 40 V64 M-30 70 Q0 86 30 70" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/></g>`}
// ---------- bear path on the berg (global time) ----------
const BR={top:[-147,70,-45],stop:[-20,70,-93],bag:[-3,70,-101]};
function bearState(t){const s5=sid('b08_s005'),s6e=sid('b08_s007'),s16=sid('b08_s016'),s17=sid('b08_s017'),s18=sid('b08_s018'),s20=sid('b08_s020');
 const g=t-s5;if(g<0)return null;
 if(g<1.4)return {p:[lerp(-178,-168,g/1.4),lerp(1,5,ease(g/1.4)),lerp(-128,-120,g/1.4)],hd:[1,0,.6],P:{pose:'climb',wet:1,ph:g*6}};
 if(g<6){const a=(g-1.4)/4.6;return {p:[lerp(-166,-149,a),lerp(5,70,a),lerp(-118,-47,a)],hd:[.2,0,1],P:{pose:'climb',wet:1,ph:g*5}}}
 const walkTo=(a,b,f,ph)=>({p:[lerp(a[0],b[0],f),70,lerp(a[2],b[2],f)],hd:[b[0]-a[0],0,b[2]-a[2]],P:{pose:'walk',ph,wet:t<s6e+2}});
 if(t<s6e)return walkTo(BR.top,BR.stop,(t-s5-6)/(s16-s5-6)*1,(t-s5)*4.4);
 if(t<s16)return walkTo(BR.top,BR.stop,(t-s5-6)/(s16-s5-6),(t-s5)*4.4);
 if(t<s17+.6)return {p:BR.stop,hd:[1,0,-.4],P:{pose:'sniff'}};
 if(t<s18)return walkTo(BR.stop,BR.bag,ease(cl((t-s17-.6)/(s18-s17-.6))),(t-s5)*4.4);
 if(t<s20)return {p:BR.bag,hd:[1,0,-.2],P:{pose:'tear'}};
 return {p:BR.bag,hd:[1,0,-.2],P:{pose:'stand',head:-6}}}
// ---------- tints ----------
const G8=t=>t<sid('b08_s033')?`<rect width="1920" height="1080" fill="#F2A03A" opacity=".17" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="#ffd9a0" opacity=".08"/>`:`<rect width="1920" height="1080" fill="#26365f" opacity=".42" style="mix-blend-mode:multiply"/>`;
// B08 plateau shot with the bear
function W8(fr,t,cs,o){o=o||{};const b=o.noBear?null:bearState(t);return W7(fr,t,cs,Object.assign({newCamp:1,bear:b,torn:t>=sid('b08_s018')+1.2},o))+G8(t)}
const HN=(P)=>({p:NC.H,h:6,P:Object.assign({expr:'calm'},P||{})}),LN=(P)=>({lena:1,p:NC.L,h:5.6,P:LS(P)});
// ---------- 2D profile (side view of the berg, gold light) ----------
function prof(t,o){o=o||{};const night=t>=sid('b08_s033');
 let s=`<defs><linearGradient id="pfS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?'#4a5a86':'#f0ad5e'}"/><stop offset="1" stop-color="${night?'#c9a98e':'#f8dfb4'}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#pfS)"/><circle cx="1560" cy="${night?700:640}" r="70" fill="#ffe0a0" opacity=".9"/>`;
 s+=`<rect y="760" width="1920" height="320" fill="${night?'#22354f':'#35607a'}"/><path d="M0 762 H1920" stroke="#ffd59a" stroke-width="4" opacity=".6"/>`;
 const cw=o.cw==null?24:o.cw;s+=`<path d="M110 760 L118 732 L300 726 L330 700 L430 436 L${880-cw} 430 L880 ${470+cw} L${880+cw} 430 L1500 422 L1590 470 L1700 760Z" fill="#F4F8FA" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M110 760 L1700 760 L1760 960 L1500 1080 L300 1080 L160 940Z" fill="#3E93BB" opacity=".5"/>`;
 s+=`<rect x="640" y="430" width="120" height="16" fill="#5f8798" stroke="${C.ink}" stroke-width="4"/>`+waterSurf(0,1920,760,t,4);
 if(o.bagX)s+=`<g transform="translate(${o.bagX} 430) scale(.55)"><rect x="-42" y="-56" width="84" height="56" rx="16" fill="#d9a441" stroke="${C.ink}" stroke-width="6"/></g>`;
 return s+(o.inner||'')+G8(t)}
const hero2=(x,P,t,sc)=>hero(x,hipOn(430,sc||.34),sc||.34,Object.assign({expr:'calm'},P||{}),t,{shadow:1});
const lena2=(x,P,t,sc)=>lena(x,hipOn(430,sc||.32),sc||.32,LS(P),t,{shadow:1});
// ---------- scenes ----------
SHOT.b08_s001=(fr,t,lt)=>W8(fr,t,[HN(sitP({expr:'exhausted'})),LN(sitP({expr:'exhausted'}))],{shadows:1,noBear:1})+clockIcon(1700,260,80,.9+lt*.1,{col:'#F2A03A'});
SHOT.b08_s002=(fr,t,lt)=>{const bx=lerp(60,150,lt/3.4);return prof(t,{bagX:790,inner:hero2(1180,{expr:'focused',head:-8},t)+lena2(1110,{expr:'worried',RH:[-10,70],head:-10},t)+bear2(bx,760,.32,{pose:'swim'},t,1)+label(bx-40,700,'?',ease(cl((lt-1.4)/.3)),60,'#fff')})};
SHOT.b08_s003=(fr,t,lt)=>{let s=`<rect width="1920" height="1080" fill="#3c6680"/>`;for(let i=0;i<14;i++){const y=520+i*40,ph=(t*30+i*90)%400;s+=`<path d="M${-400+ph} ${y} q100 -10 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0" fill="none" stroke="#ffd59a" stroke-width="${3+i*.3}" opacity="${(.15+i*.03).toFixed(2)}"/>`}
 s+=`<rect width="1920" height="520" fill="#f3b766"/><path d="M0 520 H1920" stroke="#ffe0a0" stroke-width="6"/>`;return s+bear2(lerp(700,980,lt/3.24),640,1.9,{pose:'swim'},t,1)+G8(t)};
SHOT.b08_s004=(fr,t,lt)=>{const a=ease(cl((lt-.2)/3.4));let s=paperBg()+`<rect width="1920" height="1080" fill="#5f8fa8" opacity=".4"/>`;
 const P=[[220,760],[520,640],[860,700],[1180,560],[1480,620],[1720,480]];const L=P.reduce((m,p,i)=>i?m+Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0,0);
 s+=`<path d="M${P.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="${(L*a).toFixed(0)} 9999" stroke-linecap="round"/>`;
 let acc=0,bp=P[0];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(acc+d>=L*a){const f=(L*a-acc)/d;bp=[lerp(P[i-1][0],P[i][0],f),lerp(P[i-1][1],P[i][1],f)];break}acc+=d;bp=P[i]}
 s+=bear2(bp[0],bp[1]+20,.3,{pose:'swim'},t,1);const day=1+Math.floor(a*8.999);
 s+=`<g transform="translate(240 300)"><rect width="300" height="120" rx="14" fill="#1E1B18" opacity=".9"/><text x="150" y="82" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="60" fill="${IK.teal}">DAY ${day}</text></g>`;
 return s+tag(1000,150,'ONE BEAR SWAM 9 DAYS STRAIGHT',cl((lt-.3)/.35),{src:'USGS · DURNER ET AL. 2011',w:820})};
// F6: from the bear in the water, up the flank, to the camp edge
function flankL(fr,t){const poly=(pts,f,sw)=>{const q=clipPoly(fr,pts);if(q.length<3)return '';return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="${f}" stroke="${C.ink}" stroke-width="${sw||4}" stroke-linejoin="round"/>`};
 const line=(pts,c,w,op)=>{const q=pts.map(p=>prj(fr,p));if(q.some(p=>p[2]<=1))return '';return `<path d="M${q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${op||1}"/>`};
 let s=poly([[-150,70,140],[-142,70,-120],[-130,70,-240],[-130,0,-240],[-142,0,-120],[-150,0,140]],'#dbe9ef');
 [18,34,52].forEach(y=>s+=line([[-150,y,140],[-142,y,-120],[-130,y,-240]],'#a9c9d8',3,.8));
 s+=poly([[-150,8,140],[-142,8,-120],[-130,8,-240],[-130,0,-240],[-142,0,-120],[-150,0,140]],'#7fbfd6',2);
 s+=poly([[-170,5,-114],[-152,70,-40],[-152,0,-40],[-170,0,-114]],'#bcd6e2');
 s+=poly([[-142.5,5,-110],[-170,5,-114],[-152,70,-40],[-145.8,70,-42]],'#eef5f8');
 s+=poly([[-146,4,-104],[-185,4,-110],[-188,4,-142],[-146,4,-148]],'#f4f8fa')+poly([[-185,4,-110],[-188,4,-142],[-188,0,-142],[-185,0,-110]],'#9fd0e4',3);
 for(let i=0;i<9;i++){const z=-50-i*9;s+=line([[-146.5+i*.05,68,z+4],[-160+i*1.6,6,z-60]],'#c7dde6',3,.8)}
 [[-147,60,-120],[-140,40,-150],[-136,24,-200],[-149,52,40],[-146,30,0]].forEach(([x,y,z],k)=>s+=line([[x,y,z],[x+.2,y-14,z-12],[x,y-26,z-4]],'#7fa9bb',3,.9));
 const R=rng(11);for(let i=0;i<14;i++){const z=-104-R()*44,ph=(t*.9+R())%1;const p=prj(fr,[-187-ph*6,.2,z]);if(p[2]>1)s+=`<ellipse cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" rx="${(10+ph*20).toFixed(0)}" ry="4" fill="none" stroke="#fff" stroke-width="3" opacity="${(1-ph).toFixed(2)}"/>`}
 return s}
SHOT.F6=(fr,t,lt,sc,gl)=>{const b=bearState(t);let bear=b?bearAt(fr,b.p,b.hd,b.P,t):'';
 if(b&&b.P.pose==='climb'){const R=rng(Math.floor(t*8));for(let i=0;i<6;i++){const ph=(t*3+i/6)%1;const q=prj(fr,[b.p[0]+(R()-.5)*3,b.p[1]-ph*4,b.p[2]-ph*2]);if(q[2]>1)bear+=`<circle cx="${q[0].toFixed(0)}" cy="${q[1].toFixed(0)}" r="${(4-ph*3).toFixed(1)}" fill="#fff" stroke="#9fc6d6" stroke-width="1.5" opacity="${(1-ph).toFixed(2)}"/>`}}
 if(gl<1.8){const q=prj(fr,[-178,.2,-128]);if(q[2]>1)for(let k=0;k<3;k++){const ph=(gl*.9+k/3)%1;bear=`<ellipse cx="${q[0].toFixed(0)}" cy="${q[1].toFixed(0)}" rx="${(30+ph*160).toFixed(0)}" ry="${(6+ph*24).toFixed(0)}" fill="none" stroke="#fff" stroke-width="4" opacity="${(1-ph).toFixed(2)}"/>`+bear}}
 const top=flankL(fr,t)+bear;return shot3D(fr,t,[HN({expr:'worried'}),LN({expr:'worried'})],{deep:1,noHeli:1,noNear:1,noPlat:fr.cy<70.5,pre:pondD(fr,t)+trench(fr,t,1)+crack(fr,t,crackW(t))+bagAt(fr,BAG,{},t)+newCamp(fr,t,{}),top})+G8(t)};
SHOT.b08_s007=(fr,t,lt)=>W8(fr,t,[],{})+`<rect width="1920" height="1080" fill="#000" opacity="${(.04*lt).toFixed(2)}"/>`;
SHOT.b08_s008=(fr,t,lt)=>W8(fr,t,[HN({expr:'worried',head:-6}),LN({expr:'worried',head:6})],{});
SHOT.b08_s009=(fr,t,lt)=>prof(t,{bagX:790,inner:hero2(1180,{expr:'worried'},t)+lena2(1110,{expr:'focused',RH:[60,170]},t)+bear2(lerp(520,600,lt/2),430,.28,{pose:'walk',ph:lt*5},t,1)})+tag(380,170,'THE INSPECTOR',cl((lt-.2)/.3),{w:420});
SHOT.b08_s010=(fr,t,lt)=>{const a=ease(cl(lt/2.6));return W8(fr,t,[{p:[NC.H[0],70,lerp(-140,-147,a)],h:6,P:Object.assign(walkP(-lt*4),{expr:'worried'})},{lena:1,p:[NC.L[0],70,lerp(-141,-148,a)],h:5.6,P:LS({expr:'worried'})}],{})};
SHOT.b08_s011=(fr,t,lt)=>prof(t,{bagX:790,inner:hero2(1060,{expr:'determined'},t)+lena2(1000,{expr:'determined'},t)+bear2(lerp(600,640,lt/1.8),430,.28,{pose:'walk',ph:lt*5},t,1)});
SHOT.b08_s012=(fr,t,lt)=>{let s=paperBg();const a=cl(lt/2.6);const rx=lerp(1100,1500,a);s+=`<g transform="translate(${rx} 640) scale(1.4)"><circle cx="0" cy="-150" r="34" fill="#EDE6D8" stroke="${C.ink}" stroke-width="7"/><path d="M0 -116 L-10 -40 L-50 20 M-10 -40 L30 20 M-4 -100 L-50 -70 M-4 -100 L40 -80" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/></g>`;
 s+=bear2(lerp(400,1150,ease(a)),700,.9,{pose:'walk',ph:lt*9},t,1)+`<path d="M${lerp(500,1200,a)} 440 h200" stroke="${C.red}" stroke-width="12" stroke-dasharray="30 18"/>`;
 return s+label(160,220,'RUN = PREY',ease(cl((lt-.4)/.3)),64,C.red).replace(/stroke="#1E1B18" stroke-width="4"/,'')+tag(1180,150,"DON'T RUN",cl((lt-.6)/.3),{src:'US FWS · PARKS CANADA',w:520})};
SHOT.b08_s013=(fr,t,lt)=>choiceCard(lt,'HOLD','RUN',`<g transform="translate(478 760) scale(1.4)"><circle cx="-30" cy="-150" r="30" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><circle cx="30" cy="-150" r="30" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><path d="M-30 -120 V0 M30 -120 V0 M-30 -90 L30 -90" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/></g>`,`<g transform="translate(1442 760) scale(1.4)"><circle cx="0" cy="-150" r="30" fill="#EDE6D8" stroke="${C.ink}" stroke-width="6"/><path d="M0 -120 L-10 -40 L-50 20 M-10 -40 L30 20 M-4 -100 L-50 -70 M-4 -100 L40 -80" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/></g>`);
SHOT.b08_s014=(fr,t,lt)=>W8(fr,t,[HN({expr:'determined',p:0}),LN({expr:'determined'})],{})+`<g transform="translate(960 300) scale(${1+.3*(1-ease(cl(lt/.3)))})"><text text-anchor="middle" font-family="Anton" font-size="150" fill="#fff" stroke="${C.ink}" stroke-width="14" paint-order="stroke">HOLD</text></g>`;
const SHB=(P)=>({p:[-6.6,70,-140.5],h:6,P:Object.assign({expr:'determined'},P||{})}),SLB=(P)=>({lena:1,p:[-3.6,70,-141],h:5.6,P:LS(Object.assign({expr:'determined'},P||{}))});
SHOT.b08_s015=(fr,t,lt)=>W8(fr,t,[SHB(),SLB()],{})+label(1240,900,'ONE SHAPE, NOT TWO',ease(cl((lt-1)/.4)),48,'#fff');
SHOT.b08_s016=(fr,t,lt)=>{const hit=Math.abs(Math.sin(lt*Math.PI*1.6));let s=`<rect width="1920" height="1080" fill="#d7c9a8"/>`+G8(t);
 s+=`<g transform="translate(860 640)"><rect x="-200" y="-40" width="400" height="60" rx="14" fill="#AEB6BD" stroke="${C.ink}" stroke-width="9"/><rect x="-130" y="20" width="260" height="160" rx="20" fill="#4f7d93" stroke="${C.ink}" stroke-width="9"/></g>`;
 s+=`<g transform="translate(1000 ${420+hit*160}) rotate(${-20+hit*14})"><ellipse cx="0" cy="0" rx="150" ry="60" fill="#7b8088" stroke="${C.ink}" stroke-width="9"/><rect x="140" y="-14" width="200" height="28" rx="10" fill="${C.boot}" stroke="${C.ink}" stroke-width="7"/><circle cx="350" cy="0" r="40" fill="${C.ink}"/></g>`;
 return s+(hit>.92?soundArcs(1250,560,lt*3,1,3,'#fff',60)+soundArcs(560,560,lt*3,-1,3,'#fff',60):'')+label(150,200,'LOUD. STEADY.',ease(cl((lt-.6)/.3)),60,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'')};
SHOT.b08_s017=(fr,t,lt)=>{const a=ease(cl(lt/2));const pth=clipPoly(fr,[[-24,70.05,-95],[-60,70.05,-75],[-110,70.05,-56],[-146,70.05,-44],[-146,70.05,-48],[-110,70.05,-60],[-60,70.05,-79],[-24,70.05,-99]]);
 const ar=pth.length>2?`<path d="M${pth.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}Z" fill="#3b9a6a" opacity="${(.7*a).toFixed(2)}"/>`:'';
 return W8(fr,t,[SHB({expr:'focused'}),SLB({expr:'focused'})],{pre:ar})+label(240,880,'WAY OUT → WATER',a,48,'#fff')};
SHOT.b08_s018=(fr,t,lt)=>prof(t,{inner:hero2(1060,{expr:'worried'},t)+lena2(1000,{expr:'worried'},t)+bear2(740,430,.28,{pose:'tear'},t,1)+`<g transform="translate(800 430) scale(.55)"><path d="M-46 0 Q-50 -40 -20 -46 L10 -30 L22 -50 Q50 -40 46 0Z" fill="#d9a441" stroke="${C.ink}" stroke-width="6"/></g>`});
SHOT.b08_s019=(fr,t,lt)=>{let s=`<rect width="1920" height="1080" fill="#e9e1cc"/>`;const R=rng(19);for(let i=0;i<22;i++){const x=300+R()*1300,y=520+R()*360,r=R()*90-45,fly=ease(cl((lt-R()*.8)/1.2));s+=`<rect x="${x}" y="${y-fly*80}" width="90" height="44" rx="8" fill="${R()<.5?'#d9a441':'#EDE6D8'}" stroke="${C.ink}" stroke-width="5" transform="rotate(${r} ${x} ${y})" opacity="${(1-fly*.6).toFixed(2)}"/>`}
 s+=`<g transform="translate(960 560) scale(2.6)"><path d="M-46 0 Q-50 -40 -20 -46 L10 -30 L22 -50 Q50 -40 46 0Z" fill="#d9a441" stroke="${C.ink}" stroke-width="4"/><path d="M-20 -46 L-4 -20 L10 -30" fill="#7a3b26" stroke="${C.ink}" stroke-width="3"/></g>`;
 return s+G8(t)+tag(1080,150,'−1,500 CAL ≈ 3 CHEESEBURGERS',cl((lt-.4)/.35),{w:760})};
SHOT.b08_s020=(fr,t,lt)=>W8(fr,t,[HN({expr:'focused'}),LN({expr:'focused'})],{});
SHOT.b08_s021=(fr,t,lt)=>{const a=ease(cl((lt-1.1)/1.6));if(lt<1.2)return `<rect width="1920" height="1080" fill="#d9a066"/>`+bearFace(960,640+lt*10,2.3,t,{})+G8(t);
 return prof(t,{inner:bear2(lerp(420,200,a),lerp(436,760,a*a),.3,a<.85?{pose:'climb',wet:1}:{pose:'swim'},t,-1)+hero2(1060,{expr:'focused'},t)+lena2(1000,{expr:'focused'},t)})};
SHOT.b08_s022=(fr,t,lt)=>prof(t,{inner:bear2(lerp(160,40,lt/3),760,.2,{pose:'swim'},t,-1)+hero2(1060,{expr:'calm',head:-6},t)+lena2(1000,{expr:'calm',head:6},t)})+tag(1180,170,'IT LEFT YOU THE NIGHT',cl((lt-.6)/.3),{w:560});
SHOT.b08_s023=(fr,t,lt)=>W8(fr,t,[HN({expr:'focused',LH:[110,230],RH:[140,240],head:10}),LN(sitP({expr:'exhausted'}))],{steam:1,noBear:1});
SHOT.b08_s024=(fr,t,lt)=>{const sh=Math.max(0,1-lt/3.4)*4;let s=`<rect width="1920" height="1080" fill="#d7b98e"/>`;
 s+=`<g transform="translate(${(Math.sin(t*40)*sh).toFixed(1)} 0)">${lena(820,hipOn(1220,1.9),1.9,LS({expr:'exhausted',LH:[110,190],RH:[90,190],head:4}),t,{})}<g transform="translate(1010 760)"><rect x="-60" y="-80" width="120" height="110" rx="16" fill="#AEB6BD" stroke="${C.ink}" stroke-width="7"/>${[0,1,2].map(k=>{const ph=(t*.6+k/3)%1;return `<path d="M${-30+k*30} ${-90-ph*120} q14 -20 0 -40" stroke="#fff" stroke-width="7" fill="none" opacity="${(1-ph).toFixed(2)}"/>`}).join('')}</g></g>`;
 return s+G8(t)+clockIcon(1660,260,90,.85+.15*cl(lt/3.6),{col:'#F2A03A'})+label(1580,420,'12:00 AM',ease(cl((lt-2.4)/.4)),40,'#fff')};
SHOT.b08_s025=(fr,t,lt)=>W8(fr,t,[HN(sitP({expr:'calm',head:8})),LN(sitP({expr:Math.sin(lt*6)>0?'smile':'calm',head:-6}))],{steam:1,noBear:1});
SHOT.b08_s026=(fr,t,lt)=>{let s=paperBg();const shapes=['M-200 0 L-180 -160 L160 -170 L200 0Z','M-160 0 L-150 -220 L60 -260 L170 -120 L180 0Z','M-220 0 L-120 -140 L-20 -110 L110 -200 L220 0Z','M-140 0 L-100 -280 L90 -300 L130 0Z'];
 shapes.forEach((d,i)=>{const a=ease(cl((lt-i*.8)/.4));s+=`<g transform="translate(${360+i*400} 620)" opacity="${a}"><path d="${d}" fill="#F4F8FA" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-260 0 H260" stroke="#3E93BB" stroke-width="8"/></g>`+(i<3?`<path d="M${540+i*400} 520 h40 l-12 -12 m12 12 l-12 12" stroke="${C.ink}" stroke-width="6" fill="none" opacity="${a}"/>`:'')});
 return s+label(160,900,'NEVER THE SAME SHAPE TWICE',ease(cl((lt-1)/.4)),56,C.ink).replace(/stroke="#1E1B18" stroke-width="4"/,'')};
SHOT.b08_s027=(fr,t,lt)=>W8(fr,t,[LN(sitP({expr:Math.sin(lt*7)>-.2?'smile':'calm',RH:[180,170],head:-4}))],{steam:1,noBear:1});
SHOT.b08_s028=(fr,t,lt)=>{let s=paperBg();['MELTING','CRACKING','TURNING'].forEach((w,i)=>{const a=ease(cl((lt-i*.62)/.3));const x=330+i*630;
 s+=`<g opacity="${a}" transform="translate(${x} 560)"><rect x="-260" y="-260" width="520" height="520" rx="24" fill="#F4F8FA" stroke="${C.ink}" stroke-width="8"/>`+
 (i===0?`<path d="M-120 60 L-100 -120 L100 -130 L120 60Z" fill="#cfe9f2" stroke="${C.ink}" stroke-width="7"/>${[0,1,2].map(k=>`<path d="M${-60+k*60} ${70+((lt*60+k*30)%80)} v14" stroke="#3E93BB" stroke-width="10" stroke-linecap="round"/>`).join('')}`:
  i===1?`<path d="M-140 60 L-120 -120 L120 -130 L140 60Z" fill="#cfe9f2" stroke="${C.ink}" stroke-width="7"/><path d="M0 -130 L-20 -60 L14 0 L-10 60" fill="none" stroke="${C.ink}" stroke-width="10"/>`:
  `<g transform="rotate(${(-30*Math.sin(lt*2)).toFixed(1)})"><path d="M-80 100 L-70 -140 L80 -150 L90 100Z" fill="#cfe9f2" stroke="${C.ink}" stroke-width="7"/></g><path d="M-170 -60 A180 180 0 0 1 170 -60" fill="none" stroke="${C.red}" stroke-width="10"/>`)+
 `<text y="220" text-anchor="middle" font-family="Anton" font-size="64" fill="${C.ink}">${w}</text></g>`});return s};
SHOT.b08_s029=(fr,t,lt)=>{let s=paperBg();s+=`<g transform="translate(700 600) rotate(${(8*Math.sin(lt*1.5)).toFixed(1)})"><path d="M-160 120 L-140 -220 L130 -240 L160 120Z" fill="#F4F8FA" stroke="${C.ink}" stroke-width="9"/><path d="M-260 120 H260" stroke="#3E93BB" stroke-width="10"/></g>`;
 return s+clockIcon(1300,520,160,(lt*.7)%1)+`<text x="1300" y="580" text-anchor="middle" font-family="Anton" font-size="200" fill="${C.red}" stroke="${C.ink}" stroke-width="8" paint-order="stroke" opacity="${ease(cl((lt-.8)/.3))}">?</text>`};
SHOT.b08_s030=(fr,t,lt)=>W8(fr,t,[HN(sitP({expr:'calm'})),LN({expr:'focused',head:-10})],{steam:0,noBear:1});
SHOT.b08_s031=(fr,t,lt)=>W8(fr,t,[HN(sitP({expr:'smile',RH:[180,250],head:-6})),LN(sitP({expr:'calm'}))],{noBear:1});
SHOT.b08_s032=(fr,t,lt)=>{const c=lt>1.3;const j=c?Math.sin(lt*30)*3:0;return `<g transform="translate(${j.toFixed(1)} 0)">${W8(fr,t,[LN(sitP({expr:c?'exhausted':'smile',head:c?14:-8,RH:c?[120,120]:[160,230]}))],{noBear:1})}</g>`};
const groan=(t,t0,d,amp)=>shake(t,t0,d,amp)||'';
SHOT.b08_s033=(fr,t,lt)=>`<g transform="${groan(t,sid('b08_s033')+.8,1.8,5)}">${W8(fr,t,[HN(sitP({expr:'worried',head:-10})),LN(sitP({expr:'worried',head:10}))],{noBear:1})}</g>`;
SHOT.b08_s034=(fr,t,lt)=>{let s=xsecBerg(t,{});for(let k=0;k<4;k++){const ph=(lt*.5+k/4)%1;s+=`<ellipse cx="960" cy="700" rx="${200+ph*900}" ry="${80+ph*360}" fill="none" stroke="#fff" stroke-width="${10-ph*8}" opacity="${((1-ph)*.7).toFixed(2)}"/>`}
 return `<g transform="${groan(t,sid('b08_s034'),2,3)}">${s}</g>`+G8(t)+label(1200,240,'LOWER. LONGER.',ease(cl((lt-.4)/.3)),56,'#fff')};
SHOT.b08_s035=(fr,t,lt)=>{const v=Math.sin(lt*22)*2.5*Math.max(0,Math.sin(lt*1.4));let s=`<rect width="1920" height="1080" fill="#3a3550"/><rect x="200" y="640" width="1520" height="90" rx="20" fill="#3E5C76" stroke="${C.ink}" stroke-width="8"/>`;
 s+=`<g transform="translate(0 ${v.toFixed(1)})"><g transform="translate(960 620) rotate(-90)">${headAt(0,0,1.5,'worried')}</g></g>`;
 for(let k=0;k<3;k++){const ph=(lt*.8+k/3)%1;s+=`<path d="M${300+k*500} ${760+ph*60} q60 -20 120 0 t120 0" fill="none" stroke="#9fc6d6" stroke-width="6" opacity="${(1-ph).toFixed(2)}"/>`}return s+G8(t)};
SHOT.b08_s036=(fr,t,lt)=>W8(fr,t,[HN(sitP({expr:'worried',head:8})),LN(sitP({expr:'worried',head:-12,LH:[150,140]}))],{noBear:1});
SHOT.b08_s037=(fr,t,lt)=>{const r=2.2*Math.sin(lt*1.2);return `<g transform="rotate(${r.toFixed(2)} 960 640)">${xsecBerg(t,{})}</g>`+G8(t)+tipGauge(700,380,3,.8-.008*Math.sin(lt*3),1,'')+label(560,280,'THE WHOLE THING',ease(cl((lt-.2)/.3)),60,'#fff')};
SHOT.b08_s038=(fr,t,lt)=>{let s=`<rect width="1920" height="1080" fill="#20283f"/><path d="M80 600 H1840" stroke="#4a5a86" stroke-width="4"/>`;const G=[.1,.42,.66,.82,.92,.98];const a=cl(lt/2.1);
 G.forEach((g,i)=>{if(g>a)return;const x=120+g*1680;s+=`<path d="M${x-40} 600 Q${x-20} ${600-120-i*30} ${x} 600 T${x+40} 600" fill="none" stroke="${IK.teal}" stroke-width="8"/>`});
 return s+`<path d="M${120+a*1680} 380 V820" stroke="#fff" stroke-width="4" opacity=".6"/>`+label(140,300,'GROANS',1,56,'#fff')+label(1300,300,'CLOSER TOGETHER',ease(cl((lt-1)/.4)),48,C.red)};
SHOT.b08_s039=(fr,t,lt)=>W8(fr,t,[HN(sitP({expr:'exhausted',head:6})),LN(sitP({expr:'exhausted',head:-8}))],{noBear:1})+clockIcon(1700,260,80,(lt*.3+.1)%1,{col:'#4a5a86'});
