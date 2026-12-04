const C={ink:'#1E1B18',red:'#A63A35',redL:'#B8483F',redD:'#7E2A27',redM:'#8E302C',skin:'#F5F3EE',skinS:'#E4E0D8',bean:'#4D5058',cuff:'#5A5D66',rib:'#3C3F46',hair:'#8A5232',brow:'#7A4A30',navy:'#2B3550',navyD:'#212942',boot:'#2E3238',teal:'#4FB3BF',shirt:'#EFECE5'};
const S=w=>`stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const HW=16;let uid=0;
function face(e,dx,side){
 const out=[];const L=448+dx,R=632+dx,EY=470;
 const rot={calm:[0,0,0],worried:[-12,12,-6],determined:[14,-14,4],shock:[0,0,-12],smile:[0,0,-2],squint:[6,-6,8],exhausted:[-9,9,4],focused:[4,-4,6]}[e];
 const brow=(cx,r)=>`<rect x="${cx-42}" y="${410+rot[2]}" width="84" height="26" rx="13" fill="${C.brow}" ${S(10)} transform="rotate(${r} ${cx} ${423+rot[2]})"/>`;
 const eyesX=side?[R+40]:[L,R];
 const bL=side?[]:[[L,rot[0]]];const bR=[[side?R+40:R,rot[1]]];
 [...bL,...bR].forEach(([x,r])=>out.push(brow(x,r)));
 eyesX.forEach(x=>{
  const fx=e==='focused'?x+10:x;
  if(e==='shock')out.push(`<circle cx="${x}" cy="${EY}" r="30" fill="#fff" ${S(9)}/><circle cx="${x}" cy="${EY}" r="12" fill="${C.ink}"/>`);
  else if(e==='squint')out.push(`<path d="M${x-26} ${EY+4} q26 -18 52 0" fill="none" ${S(11)}/>`);
  else if(e==='exhausted')out.push(`<path d="M${x-21} ${EY} a21 21 0 0 0 42 0Z" fill="${C.ink}"/><path d="M${x-28} ${EY-1} h56" ${S(9)}/>`);
  else if(e==='determined')out.push(`<ellipse cx="${x}" cy="${EY+2}" rx="21" ry="15" fill="${C.ink}"/>`);
  else out.push(`<circle cx="${fx}" cy="${EY}" r="21" fill="${C.ink}"/>`);
  if(e!=='shock'&&e!=='squint'){const d=(e==='worried'||e==='exhausted');out.push(`<path d="M${x-30} 500 q30 18 60 0 q-30 8 -60 0Z" fill="${d?'#CFC9BE':'#D9D5CD'}" stroke="${d?'#968f85':'#A9A49B'}" stroke-width="6" stroke-linejoin="round"/>`)}
 });
 const mx=side?dx+150:dx;
 const M={calm:`M${500+mx} 560 h82`,worried:`M${500+mx} 572 q41 -22 82 0`,determined:`M${508+mx} 562 h66`,smile:`M${496+mx} 552 q45 30 90 0`,squint:`M${502+mx} 562 q20 -8 40 0 q20 8 38 0`,exhausted:`M${500+mx} 574 q41 -16 82 0`,focused:`M${530+mx} 560 h56`};
 if(e==='shock')out.push(`<ellipse cx="${545+mx}" cy="580" rx="20" ry="28" fill="${C.ink}"/>`);
 else out.push(`<path d="${side?M[e].replace(/h82|h66|h56/,'h40'):M[e]}" fill="none" ${S(e==='determined'?12:10)}/>`);
 if(!side)out.push(`<ellipse cx="${545+mx}" cy="${e==='shock'?622:590}" rx="20" ry="5" fill="#DAD6CE"/>`);
 return out.join('');
}
function head(view,e){
 const id='h'+(uid++);
 const dx={front:0,tq:60,side:0,back:0}[view];
 const ribOff={front:0,tq:22,side:40,back:0}[view];
 const ribs=Array.from({length:14},(_,i)=>{const x=258+i*42+ribOff;return `<path d="M${x} 272 Q${x+3} 330 ${x} 388" fill="none" stroke="${C.rib}" stroke-width="6"/>`}).join('');
 const shade=view==='back'?'':`<g clip-path="url(#s${id})"><ellipse cx="${600+dx}" cy="600" rx="230" ry="190" fill="${C.skinS}" opacity=".4"/><ellipse cx="${480+dx}" cy="460" rx="220" ry="180" fill="${C.skin}"/></g>`;
 const tuftL=`<path d="M304 388 Q266 398 268 444 Q286 434 292 456 Q302 432 320 448 L326 392Z" fill="${C.hair}" ${S(10)}/>`;
 const tuftR=`<path d="M726 388 Q764 398 762 444 Q744 434 738 456 Q728 432 710 448 L704 392Z" fill="${C.hair}" ${S(10)}/>`;
 const hairBack=`<path d="M290 386 Q300 470 330 500 Q360 470 380 510 Q420 480 450 520 Q480 490 515 525 Q550 490 580 520 Q610 480 650 510 Q670 470 700 500 Q730 470 740 386Z" fill="${C.hair}" ${S(10)}/>`;
 const hairSide=`<path d="M290 386 Q270 420 284 470 Q300 450 310 480 Q330 450 350 470 L360 392Z" fill="${C.hair}" ${S(10)}/>`;
 let hair='',feat='';
 if(view==='front'){hair=tuftL+tuftR;feat=face(e,0,false)}
 if(view==='tq'){hair=tuftL;feat=face(e,dx,false)+`<path d="M738 392 Q752 410 748 436 Q738 428 730 440 L716 394Z" fill="${C.hair}" ${S(10)}/>`}
 if(view==='side'){hair=hairSide;feat=face(e,40,true)}
 if(view==='back'){hair=''}
 return `<defs><clipPath id="s${id}"><ellipse cx="515" cy="505" rx="235" ry="205"/></clipPath><clipPath id="c${id}"><rect x="266" y="266" width="492" height="128" rx="56"/></clipPath></defs>
 <ellipse cx="515" cy="505" rx="235" ry="205" fill="${C.skin}"/>${shade}${view==='back'?`<g clip-path="url(#s${id})">${hairBack}</g>`:''}<ellipse cx="515" cy="505" rx="235" ry="205" fill="none" ${S(HW)}/>
 ${hair}
 <path d="M300 330 Q300 148 506 144 Q712 148 716 330Z" fill="${C.bean}" ${S(HW)}/>
 ${view==='back'?'':`<path d="${view==='side'?'M680 190 q26 16 36 50':'M640 182 q30 14 44 46'}" fill="none" stroke="#6A6D75" stroke-width="16" stroke-linecap="round"/><circle cx="${view==='side'?668:628}" cy="${view==='side'?206:196}" r="12" fill="#9EA1A8"/>`}
 <rect x="266" y="266" width="492" height="128" rx="56" fill="${C.cuff}"/><g clip-path="url(#c${id})">${ribs}</g><rect x="266" y="266" width="492" height="128" rx="56" fill="none" ${S(HW)}/>
 ${feat}`;
}
const F=.165,HY=66;
const H=(x,inner)=>`<g transform="translate(${x} ${HY}) scale(${F}) translate(-515 -505)">${inner}</g>`;
const arm=(x0,x1,x2,cx)=>`<path d="M${x0} 134 Q${x1} 172 ${x2} 228" fill="none" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><path d="M${x0} 134 Q${x1} 172 ${x2} 228" fill="none" stroke="${C.red}" stroke-width="12" stroke-linecap="round"/><ellipse cx="${cx}" cy="236" rx="10" ry="12" fill="${C.ink}"/>`;
const legsF=`<rect x="85" y="244" width="13" height="96" rx="4" fill="${C.navy}" ${S(2.6)}/><rect x="102" y="244" width="13" height="96" rx="4" fill="${C.navy}" ${S(2.6)}/><path d="M80 336 h22 v30 q0 6 -6 6 h-22 q-6 0 -4 -8Z M98 336 h22 l6 28 q2 8 -4 8 h-22 q-6 0 -6 -6Z" fill="${C.boot}" ${S(2.6)}/>`;
const coatF=`<path d="M76 124 Q100 116 124 124 Q135 128 137 146 L141 246 Q100 252 59 246 L63 146 Q65 128 76 124Z" fill="${C.red}" ${S(2.6)}/><path d="M68 142 Q64 172 64 204" fill="none" stroke="${C.redL}" stroke-width="5" stroke-linecap="round"/><path d="M100 138 V249" ${S(2.4)}/><path d="M76 206 l-3 22 M124 206 l3 22" ${S(2.2)}/><path d="M60 238 Q100 244 140 238" fill="none" stroke="${C.redD}" stroke-width="2"/>`;
const hoodF=`<path d="M60 140 Q54 108 82 103 L118 103 Q146 108 140 140 Q128 122 112 120 L88 120 Q72 122 60 140Z" fill="${C.redD}" ${S(2.6)}/><path d="M66 128 Q70 112 84 108" fill="none" stroke="#93352F" stroke-width="3.5" stroke-linecap="round"/><path d="M89 117 L100 134 L111 117Z" fill="${C.shirt}" ${S(2.2)}/><path d="M74 124 Q90 120 100 134 L100 140 Q88 130 72 130Z" fill="${C.redM}" ${S(2.2)}/><path d="M126 124 Q110 120 100 134 L100 140 Q112 130 128 130Z" fill="${C.redM}" ${S(2.2)}/>`;
// ---- new expressions for V1 ----
const baseFace=face;
face=function(e,dx,side){
 if(!['hold','blow','shh'].includes(e))return baseFace(e,dx,side);
 const L=448,R=632,EY=470,o=[];
 const rot={hold:[-14,14,-10],blow:[-10,10,-4],shh:[14,-14,4]}[e];
 const brow=(cx,r)=>`<rect x="${cx-42}" y="${410+rot[2]}" width="84" height="26" rx="13" fill="${C.brow}" ${S(10)} transform="rotate(${r} ${cx} ${423+rot[2]})"/>`;
 o.push(brow(L,rot[0]),brow(R,rot[1]));
 [L,R].forEach(x=>{
  if(e==='hold')o.push(`<circle cx="${x}" cy="${EY}" r="31" fill="#fff" ${S(9)}/><circle cx="${x+(x===L?6:-6)}" cy="${EY+2}" r="12" fill="${C.ink}"/>`);
  else if(e==='shh')o.push(`<ellipse cx="${x}" cy="${EY+2}" rx="21" ry="15" fill="${C.ink}"/>`);
  else o.push(`<circle cx="${x}" cy="${EY}" r="21" fill="${C.ink}"/>`);
  if(e!=='hold')o.push(`<path d="M${x-30} 500 q30 18 60 0 q-30 8 -60 0Z" fill="#CFC9BE" stroke="#968f85" stroke-width="6" stroke-linejoin="round"/>`);
 });
 if(e==='hold'){
  [[300,1],[730,-1]].forEach(([cx,s])=>o.push(`<ellipse cx="${cx}" cy="590" rx="62" ry="66" fill="${C.skin}"/><path d="M${cx} 524 A62 66 0 0 ${s>0?0:1} ${cx} 656" fill="none" ${S(16)}/>`));
  o.push(`<circle cx="352" cy="572" r="30" fill="#E79C90" opacity=".65"/><circle cx="678" cy="572" r="30" fill="#E79C90" opacity=".65"/>`);
  o.push(`<path d="M520 598 q12 -6 25 0 q12 6 25 0" fill="none" ${S(12)}/><path d="M506 584 l-8 14 M584 584 l8 14" ${S(7)}/><path d="M728 330 q-16 26 0 36 q16 -10 0 -36Z" fill="#bfe6ee" ${S(6)}/>`);
 }
 if(e==='blow')o.push(`<ellipse cx="560" cy="588" rx="18" ry="20" fill="${C.ink}"/>`);
 if(e==='shh')o.push(`<path d="M508 568 h66" fill="none" ${S(12)}/>`);
 return o.join('');
};
const T=(x,y,size,fill,stroke,sw,txt,anchor)=>`<text x="${x}" y="${y}" text-anchor="${anchor||'end'}" font-family="Anton,Impact,sans-serif" font-size="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" letter-spacing="1">${txt}</text>`;
const BOX=(xEnd,y,size,txt,w)=>{const h=size*.83;return `<g transform="rotate(-2 ${xEnd} ${y})"><rect x="${xEnd-w-28}" y="${y-h-20}" width="${w+42}" height="${h+40}" rx="6" fill="${C.red}" stroke="${C.ink}" stroke-width="9"/>${T(xEnd-7,y,size,'#fff',C.ink,10,txt)}</g>`};
const lung=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M40 20 q-18 4 -18 26 q0 14 12 14 q10 0 10 -12 V20Z M52 20 q18 4 18 26 q0 14 -12 14 q-10 0 -10 -12 V20Z" fill="#4FB3BF" stroke="${C.ink}" stroke-width="3"/></g>`;
const paperTag=(x,y,w,txt)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="74" rx="10" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5"/>${lung(0,0,1)}<text x="86" y="50" font-family="Special Elite,monospace" font-size="30" fill="${C.ink}">${txt}</text></g>`;
const bust=(x,y,sc,e,extra)=>`<g transform="translate(${x} ${y}) scale(${sc}) translate(-100 -110)">${coatF.replace(/<path d="M76 206.*?\/>/,'')}<g transform="translate(100 140) scale(1.04 1.12) translate(-100 -140)">${hoodF}</g>${extra||''}</g>`;
const headAt=(x,y,sc,e)=>`<g transform="translate(${x} ${y}) scale(${sc}) translate(-515 -505)">${head('front',e)}</g>`;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const bub=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bff1f6" stroke-width="${Math.max(2,r/3)}" opacity=".85"/>`;
const waveLine=(y,col,sw)=>`<path d="M0 ${y} `+Array.from({length:17},()=>'q40 -12 80 0').join(' ').replace(/q40 -12 80 0/g,(m,i)=>i?'t80 0':m)+`" fill="none" stroke="${col}" stroke-width="${sw}"/>`;
const strata=(seed,n)=>{const R=rng(seed);let o='';for(let i=0;i<n;i++){const x=R()*1280,y=R()*720,l=60+R()*160;o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(l/2).toFixed(0)} ${(R()*16-8).toFixed(0)} ${l.toFixed(0)} 0" fill="none" stroke="#1e1a17" stroke-width="5" stroke-linecap="round" opacity=".55"/>`}return o};

// blink + look-up variants
const face2=face;
face=function(e,dx,side){
 if(e==='blink'){const o=[];[448,632].forEach(x=>{o.push(`<rect x="${x-42}" y="404" width="84" height="26" rx="13" fill="${C.brow}" ${S(10)}/>`);o.push(`<path d="M${x-24} 472 q24 10 48 0" fill="none" ${S(10)}/>`)});o.push(`<path d="M508 562 h66" fill="none" ${S(12)}/>`);return o.join('')}
 if(e==='strain'){const o=[];[[448,14],[632,-14]].forEach(([x,r])=>{o.push(`<rect x="${x-42}" y="414" width="84" height="26" rx="13" fill="${C.brow}" ${S(10)} transform="rotate(${r} ${x} 427)"/>`);o.push(`<ellipse cx="${x+6}" cy="${466}" rx="20" ry="14" fill="${C.ink}"/>`)});o.push(`<path d="M500 566 q12 -8 24 0 q12 8 24 0 q12 -8 24 0" fill="none" ${S(10)}/><path d="M760 360 q-14 22 0 30 q14 -8 0 -30Z" fill="#bfe6ee" ${S(6)}/>`);return o.join('')}
 return face2(e,dx,side)};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);const lerp=(a,b,x)=>a+(b-a)*x;const D=Math.PI/180;
// ---------- IK two-bone: returns elbow given shoulder S, target T, lengths, bend sign ----------
function ik(sx,sy,tx,ty,l1,l2,bend){let dx=tx-sx,dy=ty-sy;let d=Math.hypot(dx,dy);const md=l1+l2-0.5;if(d>md){tx=sx+dx/d*md;ty=sy+dy/d*md;dx=tx-sx;dy=ty-sy;d=md}
 const a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));const base=Math.atan2(dy,dx);const ang=base+bend*a;return [sx+Math.cos(ang)*l1,sy+Math.sin(ang)*l1,tx,ty]}
function ikO(sx,sy,tx,ty,l1,l2){const a=ik(sx,sy,tx,ty,l1,l2,1),b=ik(sx,sy,tx,ty,l1,l2,-1);return Math.abs(a[0]-100)>=Math.abs(b[0]-100)?a:b}
function seg2(sx,sy,ex,ey,hx,hy,col,w){const p=`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`;return `<path d="${p}" fill="none" stroke="${C.ink}" stroke-width="${w+6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}
function mitt(x,y,ang,grip){return `<g transform="translate(${x} ${y}) rotate(${ang})"><ellipse cx="0" cy="0" rx="${grip?13:11}" ry="${grip?11:13}" fill="${C.ink}"/><ellipse cx="-9" cy="-5" rx="5" ry="7" fill="${C.ink}" transform="rotate(-25 -9 -5)"/><path d="M-4 -6 q6 -3 10 1" stroke="#4a4640" stroke-width="2" fill="none"/></g>`}
function boot(x,y,flip){return `<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)"><path d="M-10 -6 h20 l12 14 q2 8 -6 8 h-28 q-6 0 -4 -8Z" fill="${C.boot}" ${S(2.6)}/></g>`}
// hero in LOCAL body space (200x380). targets in local space: LH,RH,LF,RF
// arms: elbow hangs below the shoulder-hand line (gravity), so a raised arm never folds upward
// arms: hand low -> elbow points away from the body; hand raised -> elbow points down. Never a backwards bend.
function ikA(sx,sy,tx,ty,l1,l2){const a=ik(sx,sy,tx,ty,l1,l2,1),b=ik(sx,sy,tx,ty,l1,l2,-1);if(ty>sy+25)return Math.abs(a[0]-100)>=Math.abs(b[0]-100)?a:b;return a[1]>=b[1]?a:b}
function heroIK(P,t){
 const br=1+.012*Math.sin(t*2*Math.PI/3.2)+(P.breath||0);
 const [lex,ley,lhx,lhy]=ikA(70,134,P.LH[0],P.LH[1],56,50);const [rex,rey,rhx,rhy]=ikA(130,134,P.RH[0],P.RH[1],56,50);
 const [lkx,lky,lfx,lfy]=ikO(92,244,P.LF[0],P.LF[1],52,46);const [rkx,rky,rfx,rfy]=ikO(108,244,P.RF[0],P.RF[1],52,46);
 const sway=Math.sin(t*3)*1.5;
 const legs=seg2(108,244,rkx,rky,rfx,rfy,C.navyD,13)+boot(rfx,rfy-4,false)+seg2(92,244,lkx,lky,lfx,lfy,C.navy,13)+boot(lfx,lfy-4,true);
 const back=seg2(70,134,lex,ley,lhx,lhy,C.red,12)+`<path d="M70 134 L${lex} ${ley}" stroke="${C.redL}" stroke-width="3" opacity=".7"/>`+mitt(lhx,lhy,Math.atan2(lhy-ley,lhx-lex)*57-90,P.LG);
 const fr=seg2(130,134,rex,rey,rhx,rhy,C.red,12)+`<path d="M130 134 L${rex} ${rey}" stroke="${C.redL}" stroke-width="3" opacity=".7"/>`+mitt(rhx,rhy,Math.atan2(rhy-rey,rhx-rex)*57-90,P.RG);
 const coat=`<g transform="translate(100 250) scale(1 ${br}) translate(-100 -250)"><path d="M76 124 Q100 116 124 124 Q135 128 137 146 L${141+sway} 246 Q100 252 ${59+sway} 246 L63 146 Q65 128 76 124Z" fill="${C.red}" ${S(2.6)}/><path d="M68 142 Q64 172 64 204" fill="none" stroke="${C.redL}" stroke-width="5" stroke-linecap="round"/><path d="M100 138 V249" ${S(2.4)}/><path d="M76 206 l-3 22 M124 206 l3 22" ${S(2.2)}/><path d="M60 238 Q100 244 140 238" fill="none" stroke="${C.redD}" stroke-width="2"/><path d="M62 200 Q100 210 138 200" fill="none" stroke="#7e2a27" stroke-width="2" opacity=".5"/><rect x="93" y="88" width="14" height="32" rx="5" fill="${C.skin}" ${S(2.6)}/><g transform="translate(100 140) scale(1.04 1.12) translate(-100 -140)">${hoodF}</g></g>`;
 const hd=`<g transform="translate(100 ${66+(1-br)*40}) rotate(${P.head||0}) scale(${F}) translate(-515 -505)">${head('front',P.expr||'calm')}</g>`;
 const lamp=`<g transform="translate(100 66) rotate(${P.head||0})"><rect x="-10" y="-34" width="20" height="12" rx="3" fill="#3d4148" stroke="${C.ink}" stroke-width="2"/><circle cx="0" cy="-28" r="4" fill="#ffe9b0"/></g>`;
 return `${back}${legs}${coat}${fr}${hd}${P.lamp?lamp:""}`;
}

