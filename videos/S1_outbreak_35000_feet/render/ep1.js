// ===== S1 EP1 "Row 38" — vertical 1080x1920, v0.4 rig =====
const HH=1920;
const W=1080;
const cl=x=>Math.max(0,Math.min(1,x));
const TIM=[[1,0,4.353],[2,4.353,3.278],[3,7.631,4.365],[4,11.996,1.383],[5,13.378,2.421],[6,15.799,4.006],[7,19.805,2.933],[8,22.738,2.644],[9,25.382,2.447],[10,27.83,3.728],[11,31.558,1.354],[12,32.911,4.005],[13,36.916,3.642],[15,40.558,3.821],[16,44.379,1.845],[17,46.224,1.448],[18,47.672,4.383],[19,52.055,3.985],[20,56.04,3.005],[21,59.045,2.589],[23,61.634,1.832],[24,63.466,4.4]];
const TXT={1:"Six hours from land, the man in 38A starts to burn.",2:"Heat comes off him like a parked car in July.",3:"A flight attendant leans in. She goes down behind the seats.",4:"Then he runs.",5:"Straight down the aisle, at your row.",6:"You pull the girl in 41B into the rear galley.",7:"Nia. Nine years old. Flying alone.",8:"He's almost on you. Then he stops.",9:"He folds over a seat, gasping.",10:"Twenty seconds. About as long as washing your hands.",11:"And he's done.",12:"You work these planes. Tonight you're just 41C.",13:"This cabin is pressurized to about 7,000 feet.",14:"The thin air of a Colorado ski town.",15:"He breathes like a sprinter. Four times faster than you.",16:"Up here, he's suffocating.",17:"He lifts his head.",18:"Behind you, the lavatory. It has its own oxygen mask.",19:"But it's a dead end. And its lock opens from outside.",20:"Ahead, the aisle. The crew is at the front.",21:"Run now, and you pass right by him.",22:"Nia starts counting. One. Two.",23:"Hide or run?",24:"Make your choice. Comment hide or run."};
const KEY={1:'BURN',2:'HEAT',3:'DOWN',4:'RUNS',5:'YOUR',6:'GALLEY',7:'NIA',8:'STOPS',9:'GASPING',10:'TWENTY',11:'DONE',12:'41C',13:'7,000',14:'THIN',15:'FOUR',16:'SUFFOCATING',17:'HEAD',18:'OXYGEN',19:'OUTSIDE',20:'FRONT',21:'PASS',22:'ONE',23:'HIDE',24:'A'};
const DUR=TIM[TIM.length-1][1]+TIM[TIM.length-1][2];
const SPEECH_END={}; // spoken part ends ~0.3s before scene end
TIM.forEach(([n,s,d])=>SPEECH_END[n]=s+d-(n==23?0.75:0.3));
const E={indigo:'#2B3256',ind2:'#1a1f38',seat:'#3a4376',seat2:'#414a80',ember:'#E0702E',emberL:'#FFB15C',amber:'#F6C47A',paper:'#EDE6D8'};

// ---------- shared defs ----------
const DEFS=`
<linearGradient id="ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151a30"/><stop offset="1" stop-color="#2B3256"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262b47"/><stop offset="1" stop-color="#121527"/></linearGradient>
<radialGradient id="ember" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFB15C" stop-opacity=".95"/><stop offset=".45" stop-color="#E0702E" stop-opacity=".5"/><stop offset="1" stop-color="#E0702E" stop-opacity="0"/></radialGradient>
<radialGradient id="amber" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F6C47A" stop-opacity=".5"/><stop offset="1" stop-color="#F6C47A" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05060d" stop-opacity=".8"/></radialGradient>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1022"/><stop offset="1" stop-color="#1d2546"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2a44"/><stop offset="1" stop-color="#0a1a2c"/></linearGradient>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .93  0 0 0 0 .9  0 0 0 0 .85  0 0 0 -.9 .95"/></filter>
<filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
<clipPath id="win"><rect x="-26" y="-40" width="52" height="80" rx="24"/></clipPath>`;

// ---------- characters ----------
function heroAt(x,y,s,P,t,flip){return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s}) translate(-100 -342)">${heroIK(P,t)}</g>`}
const stand=(o)=>Object.assign({LH:[50,238],RH:[150,238],LF:[90,342],RF:[110,342],expr:'calm'},o||{});
function walkPose(ph,o){const a=Math.sin(ph),b=Math.cos(ph);return stand(Object.assign({LF:[92+a*22,342-Math.max(0,b)*12],RF:[108-a*22,342-Math.max(0,-b)*12],LH:[52-a*16,234],RH:[148+a*16,234]},o||{}))}

// limb helper with ink outline
function limb(sx,sy,tx,ty,l1,l2,bend,col,w){const [ex,ey,hx,hy]=ikO(sx,sy,tx,ty,l1,l2,0);return {s:seg2(sx,sy,ex,ey,hx,hy,col,w),hx,hy}}

// Burner: local coords, feet at y=0, ~380 tall. o: lean, LH,RH,LF,RF, heave, lift, glow, t
function burner(o){
 const g='#8F98A8',gd='#6E7686',cl2='#55607a',pants='#3a3f4f';
 const t=o.t||0, lean=o.lean||0, heave=o.heave||0, glow=o.glow==null?1:o.glow;
 const LF=o.LF||[-16,0],RF=o.RF||[16,0];
 const l1=limb(-14,-150,LF[0],LF[1],80,76,1,pants,20),l2=limb(14,-150,RF[0],RF[1],80,76,-1,pants,20);
 const bob=o.bob||0;
 const sh=1+heave*.06*Math.sin(t*2*Math.PI*(o.rate||3));
 const LH=o.LH||[-60,-150],RH=o.RH||[60,-150];
 const a1=limb(-40,-262,LH[0],LH[1],70,66,-1,cl2,18),a2=limb(40,-262,RH[0],RH[1],70,66,1,cl2,18);
 const shim=[0,1,2].map(i=>{const ph=(t*1.4+i*.33)%1;return `<path d="M${-30+i*30} ${-370-ph*80} q12 -16 0 -32 q-12 -16 0 -32" fill="none" stroke="#FFB15C" stroke-opacity="${(.6*(1-ph)*glow).toFixed(2)}" stroke-width="5" stroke-linecap="round"/>`}).join('');
 return `<g transform="translate(0 ${bob})">
 <ellipse cx="0" cy="-250" rx="${230}" ry="${210}" fill="url(#ember)" opacity="${(.55*glow).toFixed(2)}"/>
 ${l1.s}${l2.s}<path d="M${LF[0]-16} ${LF[1]-4} h34 v8 h-36Z" fill="#2a2d36" stroke="#1E1B18" stroke-width="4"/><path d="M${RF[0]-16} ${RF[1]-4} h34 v8 h-36Z" fill="#2a2d36" stroke="#1E1B18" stroke-width="4"/>
 <g transform="rotate(${lean} 0 -150)">
  ${a1.s}
  <g transform="translate(0 -150) scale(1 ${sh}) translate(0 150)"><path d="M-48 -275 Q0 -292 48 -275 L58 -146 Q0 -136 -58 -146Z" fill="${cl2}" stroke="#1E1B18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-22 -282 Q0 -250 22 -282" fill="${glow>0.6?'#FFB15C':'#E0702E'}" stroke="#1E1B18" stroke-width="5" opacity="${(.5+.5*glow).toFixed(2)}"/></g>
  ${a2.s}<circle cx="${a1.hx}" cy="${a1.hy}" r="13" fill="${g}" stroke="#1E1B18" stroke-width="5"/><circle cx="${a2.hx}" cy="${a2.hy}" r="13" fill="${g}" stroke="#1E1B18" stroke-width="5"/>
  <g transform="translate(0 -330) rotate(${o.headRot||0}) translate(0 ${-(o.lift||0)*6})">
   <ellipse cx="0" cy="0" rx="62" ry="56" fill="${g}" stroke="#1E1B18" stroke-width="7"/>
   <ellipse cx="16" cy="16" rx="40" ry="30" fill="${gd}" opacity=".35"/>
   <path d="M-56 -24 Q-48 -56 -12 -60 Q24 -62 52 -40" fill="none" stroke="#3d3a38" stroke-width="12" stroke-linecap="round"/>
   <rect x="-42" y="-24" width="28" height="9" rx="4" fill="#4a4f5c" transform="rotate(${o.calm?-6:16} -28 -20)"/><rect x="12" y="-24" width="28" height="9" rx="4" fill="#4a4f5c" transform="rotate(${o.calm?6:-16} 26 -20)"/>
   ${o.eyesHalf?`<path d="M-30 -2 h16 M16 -2 h16" stroke="#1E1B18" stroke-width="7" stroke-linecap="round"/>`:`<circle cx="-22" cy="-4" r="6.5" fill="#1E1B18"/><circle cx="24" cy="-4" r="6.5" fill="#1E1B18"/>`}
   <ellipse cx="2" cy="26" rx="${12+heave*4*Math.abs(Math.sin(t*Math.PI*(o.rate||3)))}" ry="${8+heave*6*Math.abs(Math.sin(t*Math.PI*(o.rate||3)))}" fill="#1E1B18"/>
  </g>
 </g>${shim}</g>`;
}
// Nia: local feet at 0, ~270 tall. o: LH,RH, expr('worried'|'count'|'calm'), mouth, t
function nia(o){
 // hero-proportioned child: blank round head ~29% of height, dot eyes, inked rounded brows, teal hoodie, slim legs
 o=o||{};const t=o.t||0,br=1+.012*Math.sin(t*2*Math.PI/2.6);const ink='#1E1B18';
 const LF=o.LF||[-9,0],RF=o.RF||[9,0];
 const l1=limb(-9,-78,LF[0],LF[1],40,38,1,'#2B3550',11),l2=limb(9,-78,RF[0],RF[1],40,38,-1,'#2B3550',11);
 const LH=o.LH||[-30,-96],RH=o.RH||[30,-96];
 const a1=limb(-24,-160,LH[0],LH[1],38,34,-1,C.teal,10),a2=limb(24,-160,RH[0],RH[1],38,34,1,C.teal,10);
 const blink=(t%3.1)<.12;const wor=o.expr!=='calm';
 const mouth=o.mouth!=null?`<ellipse cx="2" cy="-208" rx="${4+o.mouth*2}" ry="${2+o.mouth*5}" fill="${ink}"/>`:(wor?`<path d="M-6 -206 q8 -5 16 0" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`:`<path d="M-6 -208 h14" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`);
 const brow=(cx,r)=>`<rect x="${cx-8}" y="-236" width="16" height="6" rx="3" fill="#6B3E2A" stroke="${ink}" stroke-width="1.8" transform="rotate(${r} ${cx} -233)"/>`;
 return `<g>${l1.s}${l2.s}<path d="M${LF[0]-12} ${LF[1]-6} h16 q6 0 6 6 h-24Z" fill="#d9534f" stroke="${ink}" stroke-width="2.6"/><path d="M${RF[0]-4} ${RF[1]-6} h16 q6 0 6 6 h-24Z" fill="#d9534f" stroke="${ink}" stroke-width="2.6"/>
 ${a1.s}<g transform="translate(0 -78) scale(1 ${br}) translate(0 78)"><path d="M-22 -170 Q0 -176 22 -170 Q31 -166 32 -152 L35 -74 Q0 -69 -35 -74 L-32 -152 Q-31 -166 -22 -170Z" fill="${C.teal}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
 <path d="M-26 -158 Q-28 -136 -28 -116" fill="none" stroke="#7fd0d8" stroke-width="3.5" stroke-linecap="round"/><path d="M-14 -96 h28" stroke="${ink}" stroke-width="2"/>
 <path d="M-8 -168 L-3 -132 M8 -168 L3 -132" stroke="#2f6fd6" stroke-width="2.4"/><rect x="-10" y="-134" width="20" height="15" rx="2.5" fill="#dfeef5" stroke="${ink}" stroke-width="2"/><rect x="-6" y="-130" width="12" height="3" fill="#2f6fd6" opacity=".7"/>
 <path d="M-26 -168 Q-28 -184 -12 -184 L12 -184 Q28 -184 26 -168 Q18 -176 10 -176 L-10 -176 Q-18 -176 -26 -168Z" fill="#3c9aa5" stroke="${ink}" stroke-width="2.4"/></g>
 ${a2.s}<circle cx="${a1.hx}" cy="${a1.hy}" r="5.5" fill="#F5F3EE" stroke="${ink}" stroke-width="2.2"/><circle cx="${a2.hx}" cy="${a2.hy}" r="5.5" fill="#F5F3EE" stroke="${ink}" stroke-width="2.2"/>
 <g transform="rotate(${o.head||0} 0 -186)">
  <circle cx="-41" cy="-226" r="11" fill="#6B3E2A" stroke="${ink}" stroke-width="2.6"/><circle cx="41" cy="-226" r="11" fill="#6B3E2A" stroke="${ink}" stroke-width="2.6"/>
  <ellipse cx="0" cy="-222" rx="39" ry="34" fill="#F5F3EE" stroke="${ink}" stroke-width="2.6"/>
  <ellipse cx="10" cy="-212" rx="26" ry="20" fill="#E4E0D8" opacity=".5"/>
  <path d="M-38 -230 Q-34 -258 0 -258 Q34 -258 38 -230 Q22 -244 0 -244 Q-22 -244 -38 -230Z" fill="#6B3E2A" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
  ${brow(-14,wor?-12:0)}${brow(16,wor?12:0)}
  ${blink?`<path d="M-18 -224 h8 M12 -224 h8" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`:`<circle cx="-14" cy="-224" r="3.6" fill="${ink}"/><circle cx="16" cy="-224" r="3.6" fill="${ink}"/>`}
  ${mouth}
 </g></g>`;
}
// flight attendant (navy uniform, bun)
function fa(o){
 const t=o.t||0,lean=o.lean||0;
 const LF=o.LF||[-14,0],RF=o.RF||[14,0];
 const l1=limb(-12,-150,LF[0],LF[1],78,74,1,'#1d2a4a',17),l2=limb(12,-150,RF[0],RF[1],78,74,-1,'#1d2a4a',17);
 const LH=o.LH||[-50,-140],RH=o.RH||[60,-150];
 const a1=limb(-38,-262,LH[0],LH[1],66,62,-1,'#24345e',15),a2=limb(38,-262,RH[0],RH[1],66,62,1,'#24345e',15);
 return `<g>${l1.s}${l2.s}<g transform="rotate(${lean} 0 -150)">${a1.s}<path d="M-44 -275 Q0 -288 44 -275 L50 -140 Q0 -132 -50 -140Z" fill="#24345e" stroke="#1E1B18" stroke-width="6"/><path d="M-10 -280 L0 -250 L10 -280" fill="#EFECE5" stroke="#1E1B18" stroke-width="3"/><path d="M-8 -262 l8 6 l8 -6" fill="#A63A35"/>
 ${a2.s}<circle cx="${a2.hx}" cy="${a2.hy}" r="10" fill="#F5F3EE" stroke="#1E1B18" stroke-width="4"/>
 <g transform="translate(0 -328)"><circle cx="34" cy="-40" r="22" fill="#2a1c14" stroke="#1E1B18" stroke-width="5"/><ellipse cx="0" cy="0" rx="58" ry="52" fill="#F5F3EE" stroke="#1E1B18" stroke-width="6"/><path d="M-54 -14 Q-40 -56 6 -56 Q48 -52 56 -12 Q30 -36 -2 -36 Q-34 -34 -54 -14Z" fill="#2a1c14" stroke="#1E1B18" stroke-width="5"/><circle cx="-18" cy="2" r="6" fill="#1E1B18"/><circle cx="20" cy="2" r="6" fill="#1E1B18"/><path d="M-8 26 q8 -5 16 0" fill="none" stroke="#1E1B18" stroke-width="5"/></g></g></g>`;
}
// sleeping passenger head over seat back
function paxHead(x,y,s,col,tilt){return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${tilt||0})"><ellipse cx="0" cy="0" rx="46" ry="42" fill="${col||'#b9b3a8'}" stroke="#1E1B18" stroke-width="6"/><path d="M-40 -10 Q-30 -44 6 -46 Q38 -42 44 -8 Q20 -26 -6 -26 Q-28 -24 -40 -10Z" fill="#4a3a30" stroke="#1E1B18" stroke-width="5"/><path d="M-20 4 h12 M10 4 h12" stroke="#1E1B18" stroke-width="5" stroke-linecap="round"/></g>`}

// ---------- SET A: aisle perspective ----------
function aisle(o){
 const VX=540,VY=o.vy||760;const P=(x,y,d)=>[VX+(x-VX)*(1-d),VY+(y-VY)*(1-d)];
 let s=`<rect width="${W}" height="${HH}" fill="url(#ceil)"/><path d="M-200 2100 L${VX-40} ${VY+30} L${VX+40} ${VY+30} L1280 2100Z" fill="url(#floor)"/>`;
 for(let i=0;i<9;i++){const d=1-Math.pow(.78,i+1);const [x1,y1]=P(0,0,d),[x2]=P(1080,0,d);s+=`<path d="M${x1} ${y1} L${x2} ${y1}" stroke="#1E1B18" stroke-opacity=".5" stroke-width="${4*(1-d)+1}"/>`}
 const bins=(side)=>{let r='';for(let i=7;i>=0;i--){const d0=1-Math.pow(.8,i),d1=1-Math.pow(.8,i+1);const xo=side<0?-60:1140,xi=side<0?300:780;
  const b=P(xi,330,d0),c=P(xi,560,d0),e=P(xo,600,d0),b1=P(xi,330,d1),c1=P(xi,560,d1),e1=P(xo,600,d1);
  r+=`<path d="M${b} L${b1} L${c1} L${c}Z" fill="#3B4372" stroke="#1E1B18" stroke-width="${5*(1-d0)+1.5}"/><path d="M${c} L${c1} L${e1} L${e}Z" fill="#2a3058" stroke="#1E1B18" stroke-width="${4*(1-d0)+1}"/>`}return r};
 s+=bins(-1)+bins(1);
 // far bulkhead: front galley light
 const fg=o.frontGlow||0;
 s+=`<rect x="${VX-58}" y="${VY-120}" width="116" height="170" fill="${fg?'#3a3a52':'#1a1f38'}" stroke="#1E1B18" stroke-width="3"/>${fg?`<ellipse cx="${VX}" cy="${VY-30}" rx="${120+fg*60}" ry="${110+fg*40}" fill="url(#amber)" opacity="${fg}"/>`:''}<rect x="${VX-24}" y="${VY-110}" width="48" height="16" rx="3" fill="#E0702E" opacity=".8"/>`;
 const rows=(side)=>{let r='';for(let i=9;i>=0;i--){const d=1-Math.pow(.8,i+.5);const k=1-d;const xo=side<0?-230:1310,xi=side<0?400:680;
   for(let j=0;j<2;j++){const xa=xo+(xi-xo)*j/2,xb=xo+(xi-xo)*(j+1)/2;const L=Math.min(xa,xb)+8,R=Math.max(xa,xb)-8;
    const [x1,y1]=P(L,1010,d),[x2,y2]=P(R,1650,d);const w=x2-x1,h=y2-y1;
    if(o.heads&&(i+j+(side>0?1:0))%2==0){r+=paxHead(x1+w/2+(side<0?10:-10)*k,y1-8*k,k*1.05,'#b9b3a8',(i%3-1)*8)}
    r+=`<rect x="${x1}" y="${y1}" width="${w}" height="${h}" rx="${46*k}" fill="${(i+j)%2?E.seat2:E.seat}" stroke="#1E1B18" stroke-width="${7*k+1.2}"/><rect x="${x1+w*.12}" y="${y1+10*k}" width="${w*.76}" height="${h*.13}" rx="${16*k}" fill="#EDE6D8" opacity=".88" stroke="#1E1B18" stroke-width="${4*k+.8}"/>`;
    const glow=(i==3&&side>0&&j==1);
    r+=`<rect x="${x1+w*.2}" y="${y1+h*.25}" width="${w*.6}" height="${h*.17}" rx="${8*k}" fill="${glow?'#4FB3BF':'#1b2140'}" stroke="#1E1B18" stroke-width="${3*k+.8}"/>`;
    if((i==2&&side<0&&j==0)||(i==5&&side>0&&j==1)||(i==1&&side>0&&j==0)){r+=`<ellipse cx="${x1+w/2}" cy="${y1}" rx="${w*1.1}" ry="${h*.35}" fill="url(#amber)"/>`}
   }}return r};
 s+=rows(-1)+rows(1);
 for(let i=0;i<14;i++){const d=1-Math.pow(.84,i+.6);for(const sx of [432,648]){const p=P(sx,1900,d);const on=o.pathRun?(.5+.5*Math.sin(-o.t*10+i*.9)):1;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${7*(1-d)+1}" fill="#FFB15C" opacity="${(.9*on).toFixed(2)}"/>`}}
 s.P=P; return {svg:s,P};
}
// ---------- SET B: side cross-section (rows 36–41 + rear galley + lav) world 2600 wide, floor y=1300 ----------
const FLOOR=1300;
function rowX(r){return 260+(r-36)*210}
function seatSide(x,front){ // seat profile facing right (passengers face left = toward front)
 return `<g transform="translate(${x} ${FLOOR})"><path d="M-70 -40 h110 v30 h-110Z" fill="#363e6e" stroke="#1E1B18" stroke-width="6"/><path d="M28 -40 L48 -330 Q52 -352 74 -348 L86 -344 Q98 -338 94 -318 L70 -40Z" fill="${front?E.seat2:E.seat}" stroke="#1E1B18" stroke-width="7" stroke-linejoin="round"/><path d="M52 -334 L88 -326" stroke="#EDE6D8" stroke-width="16" stroke-linecap="round" opacity=".85"/><path d="M-50 -10 v10 M30 -10 v10" stroke="#1E1B18" stroke-width="8"/><rect x="-60" y="-62" width="100" height="14" rx="6" fill="#2a3058" stroke="#1E1B18" stroke-width="4"/></g>`}
function xsec(o){
 o=o||{};const t=o.t||0;
 let s=`<rect x="-400" y="-400" width="3600" height="2800" fill="#0b0e1c"/>`;
 // fuselage shell
 s+=`<path d="M-200 ${FLOOR+160} L-200 640 Q-200 520 0 500 L2400 500 Q2700 520 2700 700 L2700 ${FLOOR+160}Z" fill="#232a4d" stroke="#1E1B18" stroke-width="10"/>`;
 s+=`<rect x="-200" y="500" width="2900" height="150" fill="#2f3762" stroke="#1E1B18" stroke-width="8"/>`; // bins
 for(let i=0;i<9;i++){s+=`<rect x="${-180+i*300}" y="512" width="280" height="126" rx="10" fill="#363f70" stroke="#1E1B18" stroke-width="5"/><rect x="${-60+i*300}" y="600" width="44" height="12" rx="5" fill="#1E1B18" opacity=".6"/>`}
 // windows
 for(let r=36;r<=41;r++){const x=rowX(r)+20;s+=`<g transform="translate(${x} 820)"><rect x="-30" y="-46" width="60" height="92" rx="28" fill="#141a30" stroke="#1E1B18" stroke-width="6"/><g clip-path="url(#win)"><rect x="-40" y="-50" width="80" height="100" fill="url(#night)"/><circle cx="${(r*13+t*6)%60-30}" cy="-20" r="2" fill="#fff" opacity=".8"/></g></g>`}
 // reading lights pools
 [37,39].forEach(r=>{s+=`<ellipse cx="${rowX(r)}" cy="900" rx="150" ry="260" fill="url(#amber)" opacity=".7"/>`});
 // galley (x 1580–2250): back wall, carts, curtain, lav door at right
 s+=`<rect x="1560" y="650" width="760" height="${FLOOR-650}" fill="#2b2f45" stroke="#1E1B18" stroke-width="8"/>`;
 s+=`<rect x="1600" y="700" width="420" height="200" fill="#3a3f58" stroke="#1E1B18" stroke-width="6"/>`+[0,1,2,3].map(i=>`<rect x="${1612+i*102}" y="712" width="92" height="80" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/><rect x="${1640+i*102}" y="744" width="36" height="8" rx="3" fill="#1E1B18"/>`).join('');
 s+=[0,1].map(i=>`<rect x="${1620+i*190}" y="${FLOOR-330}" width="170" height="330" rx="8" fill="#a9b0bf" stroke="#1E1B18" stroke-width="6"/><rect x="${1640+i*190}" y="${FLOOR-300}" width="130" height="40" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/><circle cx="${1645+i*190}" cy="${FLOOR-8}" r="10" fill="#1E1B18"/><circle cx="${1765+i*190}" cy="${FLOOR-8}" r="10" fill="#1E1B18"/>`).join('');
 // curtain at galley entry (x 1560)
 const cw=o.curtainOpen==null?1:o.curtainOpen;
 s+=`<path d="M1540 650 ${Array.from({length:6},(_,i)=>`q${10*cw+6} 30 0 ${110}`).join(' ')} L${1540+70*cw} ${FLOOR-30} L${1540+70*cw} 650Z" fill="#5a3e6b" stroke="#1E1B18" stroke-width="6" opacity=".95"/>`;
 // lav door
 const lavLit=o.lavLit||0;
 s+=`<g transform="translate(2140 ${FLOOR})"><rect x="0" y="-560" width="160" height="560" rx="6" fill="#c9c3b6" stroke="#1E1B18" stroke-width="8"/><rect x="34" y="-470" width="92" height="30" rx="4" fill="#2a2f45"/><text x="80" y="-448" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="18" font-weight="600" fill="${lavLit?'#7fdc8a':'#ddd'}">VACANT</text><circle cx="140" cy="-280" r="10" fill="#1E1B18"/></g>`;
 // floor
 s+=`<rect x="-200" y="${FLOOR}" width="2900" height="40" fill="#1a1f38" stroke="#1E1B18" stroke-width="8"/>`;
 for(let i=0;i<24;i++)s+=`<circle cx="${-150+i*120}" cy="${FLOOR+12}" r="5" fill="#FFB15C" opacity=".8"/>`;
 // seats rows 36..41
 for(let r=36;r<=41;r++){s+=seatSide(rowX(r),r%2);}
 return s;
}
function xsecFront(o){ // seat backs drawn over characters seated
 let s='';for(let r=36;r<=41;r++){if(o&&o.skip&&o.skip.includes(r))continue;const x=rowX(r);s+=`<g transform="translate(${x} ${FLOOR})"><path d="M28 -40 L48 -330 Q52 -352 74 -348 L86 -344 Q98 -338 94 -318 L70 -40Z" fill="${r%2?E.seat2:E.seat}" stroke="#1E1B18" stroke-width="7" stroke-linejoin="round"/><path d="M52 -334 L88 -326" stroke="#EDE6D8" stroke-width="16" stroke-linecap="round" opacity=".85"/><text x="62" y="-120" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="22" font-weight="600" fill="#EDE6D8" opacity=".55" transform="rotate(4 62 -120)">${r}</text></g>`}return s}
// seated passenger silhouette (body + head) side
function seated(x,col,tilt){return `<g transform="translate(${x-10} ${FLOOR-60})"><path d="M-40 0 h80 v-150 q-40 -16 -80 0Z" fill="#59607e" stroke="#1E1B18" stroke-width="6"/>${paxHead(0,-200,.9,col||'#b9b3a8',tilt||0)}</g>`}
// camera wrapper: focus world point (fx,fy) at canvas center (540, cy) with zoom z
function cam(inner,fx,fy,z,cy,rot){cy=cy||960;return `<g transform="translate(540 ${cy}) rotate(${rot||0}) scale(${z}) translate(${-fx} ${-fy})">${inner}</g>`}
function shake(t,amp){return [Math.sin(t*53)*amp,Math.cos(t*41)*amp]}

// ---------- overlays ----------
function capWords(n){return TXT[n].split(' ').map(w=>w.replace(/[.,?]$/,''))}
function captions(T){
 const cur=TIM.find(([n,s,d])=>T>=s&&T<s+d);if(!cur)return '';const [n,s]=cur;if(n>=23)return '';
 const end=SPEECH_END[n];const phrases=TXT[n].split(/(?<=[.,?])\s+/);const words=capWords(n);const tot=words.reduce((a,w)=>a+w.length+2,0);
 const chunks=[];phrases.forEach(ph=>{let c=[];ph.split(' ').map(w=>w.replace(/[.,?]$/,'')).forEach(w=>{if(c.length&&(c.length>=3||(c.join(' ')+' '+w).length>13)){chunks.push(c);c=[]}c.push(w)});if(c.length)chunks.push(c)});
 let acc=s;let shown=null;for(const ch of chunks){const len=ch.reduce((a,w)=>a+w.length+2,0)/tot*(end-s);if(T<acc+len||ch===chunks[chunks.length-1]){shown=ch;break}acc+=len}
 if(T>end+.25)return '';
 const pop=cl((T-acc)/.08);
 const key=KEY[n];
 const tspans=shown.map(w=>`<tspan fill="${w.toUpperCase().replace(/[^A-Z0-9,]/g,'')===key.replace(/[^A-Z0-9,]/g,'')?'#A63A35':'#fff'}">${w.toUpperCase()}</tspan>`).join(' ');
 return `<g transform="translate(540 1400) scale(${.9+.1*pop})"><text x="0" y="0" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="104" stroke="#1E1B18" stroke-width="14" paint-order="stroke" stroke-linejoin="round" letter-spacing="1">${tspans}</text></g>`;
}
function hud(T){
 const show=cl(T/0.6);if(T<0.15)return '';
 const timeLeft='5:58';
 const altFlash=(T>36.9&&T<40.5)?(.5+.5*Math.sin(T*12)):0;
 const burnFlash=(T>0.2&&T<2.2)?(.5+.5*Math.sin(T*14)):0;
 const row=(y,icon,label,val,col,flash)=>`<g transform="translate(0 ${y})"><rect x="0" y="0" width="330" height="58" rx="10" fill="#EDE6D8" fill-opacity=".92" stroke="#1E1B18" stroke-width="4"/>${flash?`<rect x="0" y="0" width="330" height="58" rx="10" fill="${col}" opacity="${(flash*.45).toFixed(2)}"/>`:''}${icon}<text x="64" y="23" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="15" fill="#5b544c">${label}</text><text x="64" y="48" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="25" fill="#1E1B18">${val}</text></g>`;
 const iPlane=`<path d="M18 30 l30 -10 l-4 -4 l-14 2 l-6 -8 h-4 l3 10 l-9 3 l-3 -3 h-3 l2 6 l-2 6 h3 l3 -3 l9 3 l-3 10 h4 l6 -8 l14 2 l4 -4Z" fill="#1E1B18" transform="translate(0 0)"/>`;
 const iGauge=`<circle cx="32" cy="29" r="17" fill="#4FB3BF" stroke="#1E1B18" stroke-width="3"/><path d="M32 29 L42 18" stroke="#1E1B18" stroke-width="3.5" stroke-linecap="round"/>`;
 const iO2=`<rect x="20" y="10" width="24" height="36" rx="10" fill="#F2C230" stroke="#1E1B18" stroke-width="3"/><path d="M32 10 v-4" stroke="#1E1B18" stroke-width="3"/>`;
 const iFire=`<path d="M32 48 q-15 -4 -13 -18 q2 -9 9 -15 q0 9 6 10 q-2 -10 4 -18 q12 12 10 26 q-2 14 -16 15Z" fill="#E0702E" stroke="#1E1B18" stroke-width="3"/>`;
 return `<g transform="translate(${-380*(1-ease(show))+36} 150)" opacity="${show}">${row(0,iPlane,'TIME TO LAND',timeLeft,'#F2C230',0)}${row(66,iGauge,'CABIN AIR',`${T>36.9?'7,000 FT':'7,000 FT'}`,'#4FB3BF',altFlash)}${row(132,iO2,'OXYGEN','15:00 · UNUSED','#4FB3BF',0)}${row(198,iFire,'BURNERS','1','#F2C230',burnFlash)}</g>`;
}
function factCard(lt,txt,src,y){const a=ease(cl(lt/.35));return `<g transform="translate(${540+(1-a)*700} ${y||470}) rotate(-1.5)"><rect x="-420" y="-62" width="840" height="124" rx="12" fill="#EDE6D8" stroke="#1E1B18" stroke-width="6"/><circle cx="-386" cy="0" r="10" fill="#1E1B18" opacity=".7"/><text x="-350" y="-4" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="40" fill="#1E1B18">${txt}</text><text x="-350" y="38" font-family="'Special Elite',monospace" font-size="24" fill="#5b544c">${src}</text></g>`}

// ---------- scenes ----------
const SC={};
// 1 MAP CU: moving map on seatback, then ember glow from right
SC[1]=(lt,d,T)=>{
 const z=1+.05*lt/d;const prog=.16;
 const pathD='M170 1180 Q540 700 910 1000';
 const pl=(()=>{const p0=[170,1180],c=[540,700],p1=[910,1000];const u=prog;const x=(1-u)**2*p0[0]+2*(1-u)*u*c[0]+u*u*p1[0],y=(1-u)**2*p0[1]+2*(1-u)*u*c[1]+u*u*p1[1];return [x,y]})();
 const glow=cl((lt-1.6)/1.8);
 return `<rect width="${W}" height="${HH}" fill="#12162a"/>${cam(`
 <rect x="40" y="420" width="1000" height="1080" rx="40" fill="#1E1B18"/><rect x="70" y="450" width="940" height="1020" rx="20" fill="url(#sea)"/>
 <path d="M70 450 L70 1470 L230 1470 Q260 1300 200 1180 Q150 1060 210 930 Q240 800 160 700 Q120 560 200 450Z" fill="#26384a" stroke="#4FB3BF" stroke-opacity=".5" stroke-width="3"/>
 <path d="M1010 600 Q900 640 860 760 Q840 860 900 940 Q960 1000 1010 990Z" fill="#26384a" stroke="#4FB3BF" stroke-opacity=".5" stroke-width="3"/>
 <path d="${pathD}" fill="none" stroke="#EDE6D8" stroke-width="5" stroke-dasharray="14 12" opacity=".7"/>
 <path d="M170 1180 Q${170+(540-170)*prog*2} ${1180+(700-1180)*prog*2} ${pl[0]} ${pl[1]}" fill="none" stroke="#4FB3BF" stroke-width="7"/>
 <g transform="translate(${pl[0]} ${pl[1]}) rotate(-50) scale(2.2)"><path d="M0 -14 l3 8 l12 6 v3 l-12 -2 l-1 8 l4 3 v2 l-6 -1 l-6 1 v-2 l4 -3 l-1 -8 l-12 2 v-3 l12 -6Z" fill="#fff" stroke="#1E1B18" stroke-width="1.5"/></g>
 <text x="190" y="1230" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="28" fill="#EDE6D8">NEW YORK</text><text x="860" y="1050" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="28" fill="#EDE6D8" text-anchor="middle">LONDON</text>
 <rect x="110" y="490" width="860" height="170" rx="14" fill="#0b1022" opacity=".85"/>
 <text x="140" y="548" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="30" fill="#9fb2c8">TIME TO DESTINATION</text>
 <text x="140" y="630" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="78" fill="#fff">5:58</text>
 <text x="640" y="548" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="30" fill="#9fb2c8">ALTITUDE</text><text x="640" y="620" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="52" fill="#fff">35,000 FT</text>
 `,540,960,z)}
 <rect width="${W}" height="${HH}" fill="#E0702E" opacity="${(glow*.28).toFixed(2)}"/>
 <ellipse cx="${1080+200-glow*120}" cy="1000" rx="${500*glow+1}" ry="${700*glow+1}" fill="url(#ember)" opacity="${glow}"/>`;
};
// 2 MED: 38A shaking in seat, heat shimmer, hero visible behind (row 41)
SC[2]=(lt,d,T)=>{
 const x=rowX(38)-10;const jit=Math.sin(lt*40)*4;
 const w=xsec({t:T})+seated(rowX(37),'#b9b3a8',-8)+`<g transform="translate(${x+jit} ${FLOOR+90})">${burner({t:T,lean:-4,LF:[-110,-90],RF:[-90,-90],LH:[-60,-200],RH:[40,-190],heave:.6,glow:.6+.4*cl(lt/2)})}</g>`+seated(rowX(39),'#c9bfae',6)+seated(rowX(40),'#b9b3a8',0)+xsecFront({});
 return cam(w,x+40,FLOOR-330,1.65+.06*lt/d,980);
};
// 3 WIDE: FA leans in and drops behind seats, cart rolls
SC[3]=(lt,d,T)=>{
 const x=rowX(38)-10;const hit=lt>1.9;const rise=ease(cl((lt-2.4)/1.2));
 const faX=x-170;const cartX=faX-120-ease(cl((lt-2.0)/1.6))*300;
 const bur=`<g transform="translate(${x} ${FLOOR+90-rise*90})">${burner({t:T,lean:-4-(hit?10:0),LF:[-110+rise*90,-90+rise*90],RF:[-90+rise*100,-90+rise*90],LH:[-60-(hit?60:0),-200],RH:[40,-190],heave:.6,glow:1})}</g>`;
 const faG=hit?'':`<g transform="translate(${faX} ${FLOOR})">${fa({t:T,lean:20*ease(cl(lt/1.2)),RH:[120,-230],LH:[-30,-150]})}</g>`;
 const puff=hit&&lt<2.6?[0,1,2,3].map(i=>`<circle cx="${faX+(i-1.5)*50}" cy="${FLOOR-40-(lt-1.9)*120}" r="${20+(lt-1.9)*60}" fill="#cfd6e4" opacity="${(.5*(1-(lt-1.9)/.7)).toFixed(2)}"/>`).join(''):'';
 const [sx,sy]=shake(T,hit&&lt<2.3?10:0);
 const w=xsec({t:T})+seated(rowX(37),'#b9b3a8',-8)+bur+seated(rowX(39),'#c9bfae',6)+xsecFront({})+faG+`<g transform="translate(${cartX} ${FLOOR})"><rect x="-70" y="-300" width="140" height="300" rx="8" fill="#a9b0bf" stroke="#1E1B18" stroke-width="6"/><rect x="-50" y="-270" width="100" height="40" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/><circle cx="-45" cy="-8" r="10" fill="#1E1B18"/><circle cx="45" cy="-8" r="10" fill="#1E1B18"/></g>`+puff;
 return `<g transform="translate(${sx} ${sy})">${cam(w,rowX(37)+40,FLOOR-380,1.15+.04*lt/d,900)}</g>`;
};
// 4 AISLE: he stands far down the aisle and starts running (toward camera)
SC[4]=(lt,d,T)=>{
 const A=aisle({t:T,heads:true});const dep=.62-ease(cl((lt-.4)/1))*.12;
 const [bx,by]=A.P(540,1880,dep);const k=1-dep;const ph=lt*9;
 const fig=`<g transform="translate(${bx} ${by}) scale(${k*1.9})">${burner({t:T,lean:-10,LF:[-20+Math.sin(ph)*40,-Math.max(0,Math.cos(ph))*20],RF:[20-Math.sin(ph)*40,-Math.max(0,-Math.cos(ph))*20],LH:[-70-Math.sin(ph)*30,-200],RH:[70+Math.sin(ph)*30,-200],heave:.3,glow:1})}</g>`;
 const [sx,sy]=shake(T,lt>.5?4:0);
 return `<g transform="translate(${sx} ${sy})">${cam(A.svg+fig,540,980,1.12+.05*lt,960)}</g>`;
};
// 5 AISLE closer + hero foreground turning
SC[5]=(lt,d,T)=>{
 const A=aisle({t:T,heads:true,pathRun:true});const dep=.5-ease(cl(lt/d))*.3;
 const [bx,by]=A.P(540,1880,dep);const k=1-dep;const ph=lt*10;
 const fig=`<g transform="translate(${bx} ${by}) scale(${k*1.9})">${burner({t:T,lean:-14,LF:[-20+Math.sin(ph)*44,-Math.max(0,Math.cos(ph))*24],RF:[20-Math.sin(ph)*44,-Math.max(0,-Math.cos(ph))*24],LH:[-70-Math.sin(ph)*34,-210],RH:[70+Math.sin(ph)*34,-210],heave:.3,glow:1})}</g>`;
 const [sx,sy]=shake(T,6);
 const turn=ease(cl((lt-.6)/.5));
 const hero=heroAt(860,2140,3.1,stand({expr:turn>.5?'shock':'calm',head:turn*-8}),T);
 return `<g transform="translate(${sx} ${sy})">${cam(A.svg+fig,540,980,1.1,960)}</g>${hero}`;
};
// 6 XSEC: hero pulls Nia from 41B to galley
SC[6]=(lt,d,T)=>{
 const u=ease(cl((lt-.4)/2.6));const hx=rowX(41)+130+u*520;const nx=rowX(41)+40+u*480;
 const bX=rowX(38)+ease(cl(lt/d))*280;const ph=T*10;
 const w=xsec({t:T,curtainOpen:1-ease(cl((lt-2.8)/.8))*0})+seated(rowX(37),'#b9b3a8',-8)+seated(rowX(39),'#c9bfae',6)+
  `<g transform="translate(${bX} ${FLOOR})">${burner({t:T,lean:-12,LF:[-20+Math.sin(ph)*40,-Math.max(0,Math.cos(ph))*20],RF:[20-Math.sin(ph)*40,-Math.max(0,-Math.cos(ph))*20],LH:[60,-220],RH:[100,-210],glow:1})}</g>`+
  xsecFront({})+
  `<g transform="translate(${nx} ${FLOOR})">${nia({t:T,expr:'worried',RH:[66,-112],LF:[-14+Math.sin(T*12)*14*(u>0&&u<1?1:0),0],RF:[14-Math.sin(T*12)*14*(u>0&&u<1?1:0),0]})}</g>`+
  heroAt(hx,FLOOR,1.0,(u>0&&u<1)?walkPose(T*12,{expr:'determined',LH:[-30,180],view:'front'}):stand({expr:'determined',LH:[-30,190]}),T,true);
 return cam(w,rowX(40)+300+u*160,FLOOR-260,1.35,1000);
};
// 7 CU Nia + lanyard, name tag
SC[7]=(lt,d,T)=>{
 const z=1+.05*lt/d;
 const tag=ease(cl((lt-.2)/.4));
 return `<rect width="${W}" height="${HH}" fill="#2b2f45"/>${cam(`<rect x="-200" y="0" width="1500" height="2000" fill="#2b2f45"/><rect x="-100" y="300" width="560" height="260" fill="#3a3f58" stroke="#1E1B18" stroke-width="8"/>
 <g transform="translate(540 1960) scale(4.3)">${nia({t:T,expr:'worried',head:Math.sin(T*1.3)*3})}</g>`,540,1000,z,960)}
 <g transform="translate(540 ${640-30*(1-tag)}) rotate(-2)" opacity="${tag}"><rect x="-300" y="-60" width="600" height="120" rx="12" fill="#EDE6D8" stroke="#1E1B18" stroke-width="6"/><text x="0" y="-8" text-anchor="middle" font-family="'Special Elite',monospace" font-size="34" fill="#1E1B18">UNACCOMPANIED MINOR</text><text x="0" y="40" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="34" fill="#A63A35">NIA · AGE 9 · 41B</text></g>`;
};
// 8 AISLE low from galley: he fills frame then stops
SC[8]=(lt,d,T)=>{
 const A=aisle({t:T,heads:true});const stop=1.15;const p=ease(cl(lt/stop));const dep=.3-p*.25;
 const [bx,by]=A.P(540,1880,dep);const k=1-dep;const ph=lt<stop?lt*11:stop*11;
 const sw=lt<stop?1:Math.max(0,1-(lt-stop)*3);
 const fig=`<g transform="translate(${bx} ${by}) scale(${k*1.9})">${burner({t:T,lean:-14*sw+6*(1-sw),LF:[-20+Math.sin(ph)*44*sw,-Math.max(0,Math.cos(ph))*24*sw],RF:[20-Math.sin(ph)*44*sw,0],LH:[-70-Math.sin(ph)*34*sw,-210],RH:[70+Math.sin(ph)*34*sw,-210],heave:lt>stop?1:.3,rate:4,glow:1})}</g>`;
 const [sx,sy]=shake(T,lt<stop?8:(lt<stop+.2?14:0));
 return `<g transform="translate(${sx} ${sy})">${cam(A.svg+fig,540,1000,1.15,960)}</g>`;
};
// 9 XSEC MED: folds over a seat back, gasping, breath puffs
SC[9]=(lt,d,T)=>{
 const f=ease(cl(lt/.6));const x=rowX(40)+140;
 const puffs=[0,1,2].map(i=>{const ph=(T*2.2+i*.33)%1;return `<circle cx="${x-110-ph*80}" cy="${FLOOR-300-ph*30}" r="${10+ph*26}" fill="#cfd6e4" opacity="${(.5*(1-ph)).toFixed(2)}"/>`}).join('');
 const w=xsec({t:T})+seated(rowX(39),'#c9bfae',6)+xsecFront({})+`<g transform="translate(${x} ${FLOOR})">${burner({t:T,lean:-38*f,LF:[-30,0],RF:[20,0],LH:[-120,-300+f*40],RH:[-90,-250+f*40],heave:1,rate:4,glow:.85,eyesHalf:true,headRot:-20*f})}</g>`+puffs;
 return cam(w,x-40,FLOOR-280,1.9-.06*lt/d,980);
};
// 10 DIAGRAM: stopwatch to 20 + hand wash
SC[10]=(lt,d,T)=>{
 const sec=Math.min(20,Math.floor(lt/(d-.6)*20)+1);const ang=sec/60*360;
 const drops=[0,1,2,3].map(i=>{const ph=(T*1.6+i*.25)%1;return `<path d="M${770+i*18} ${1000+ph*160} q-8 14 0 20 q8 -6 0 -20Z" fill="#4FB3BF" opacity="${1-ph}"/>`}).join('');
 return `<rect width="${W}" height="${HH}" fill="#EDE6D8"/><rect width="${W}" height="${HH}" fill="#1E1B18" opacity=".06"/>
 <g transform="translate(360 960) scale(${1+.03*lt/d})"><circle r="230" fill="#fff" stroke="#1E1B18" stroke-width="14"/><rect x="-30" y="-290" width="60" height="50" rx="8" fill="#1E1B18"/>${Array.from({length:12},(_,i)=>`<path d="M0 -200 v26" stroke="#1E1B18" stroke-width="8" transform="rotate(${i*30})"/>`).join('')}
 <path d="M0 0 A0 0 0 0 1 0 0" /><path d="M0 0 L0 -190 A190 190 0 ${ang>180?1:0} 1 ${190*Math.sin(ang*Math.PI/180)} ${-190*Math.cos(ang*Math.PI/180)}Z" fill="#E0702E" opacity=".35"/>
 <path d="M0 0 L${170*Math.sin(ang*Math.PI/180)} ${-170*Math.cos(ang*Math.PI/180)}" stroke="#A63A35" stroke-width="12" stroke-linecap="round"/><circle r="16" fill="#1E1B18"/>
 <text y="110" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="70" fill="#1E1B18">0:${String(sec).padStart(2,'0')}</text></g>
 <g transform="translate(800 900)"><path d="M-120 -60 h120 q30 0 30 30 v40" fill="none" stroke="#1E1B18" stroke-width="26" stroke-linecap="round"/><path d="M-120 -60 h120 q30 0 30 30 v40" fill="none" stroke="#a9b0bf" stroke-width="16" stroke-linecap="round"/></g>
 ${drops}
 <g transform="translate(790 1230) rotate(${Math.sin(T*9)*8})"><ellipse cx="-40" cy="0" rx="70" ry="44" fill="#F5F3EE" stroke="#1E1B18" stroke-width="8"/><ellipse cx="40" cy="10" rx="70" ry="44" fill="#F5F3EE" stroke="#1E1B18" stroke-width="8"/>${[0,1,2,3,4].map(i=>`<circle cx="${-70+i*35}" cy="${-50-Math.abs(Math.sin(T*5+i))*30}" r="${10+i%2*6}" fill="#fff" stroke="#4FB3BF" stroke-width="4"/>`).join('')}</g>
 <text x="540" y="1520" text-anchor="middle" font-family="'Special Elite',monospace" font-size="40" fill="#1E1B18">ONE BURST ≈ ONE HAND WASH</text>`;
};
// 11 CU burner face heaving, eyes half
SC[11]=(lt,d,T)=>{
 const w=`<rect x="-500" y="-500" width="3000" height="3000" fill="#232a4d"/><ellipse cx="540" cy="900" rx="500" ry="600" fill="url(#amber)" opacity=".4"/>`+`<g transform="translate(540 1500) scale(2.4)">${burner({t:T,lean:-10,heave:1.4,rate:4.5,glow:.7,eyesHalf:true,LH:[-90,-200],RH:[90,-200]})}</g>`;
 return cam(w,540,860,1+.06*lt/d,960);
};
// 12 MED hero in galley, boarding pass 41C, crew jump seat
SC[12]=(lt,d,T)=>{
 const pass=ease(cl((lt-.9)/.4));
 const w=xsec({t:T})+`<g transform="translate(2010 ${FLOOR-420})"><rect x="0" y="0" width="90" height="160" rx="8" fill="#3a3f58" stroke="#1E1B18" stroke-width="5"/><text x="45" y="90" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-size="16" font-weight="600" fill="#ddd" transform="rotate(-90 45 90)">CREW</text></g>`+heroAt(1860,FLOOR,1.0,stand({expr:'focused',RH:[228,150]}),T)+`<g transform="translate(1740 ${FLOOR})">${nia({t:T,expr:'worried',head:-4})}</g>`;
 return cam(w,1850,FLOOR-230,2.0+.06*lt/d,940)+`<g transform="translate(${540+(1-pass)*600} 560) rotate(3)" opacity="${pass}"><rect x="-260" y="-90" width="520" height="180" rx="14" fill="#EDE6D8" stroke="#1E1B18" stroke-width="6"/><path d="M110 -90 v180" stroke="#1E1B18" stroke-width="3" stroke-dasharray="10 8"/><text x="-230" y="-30" font-family="'Special Elite',monospace" font-size="30" fill="#5b544c">BOARDING PASS</text><text x="-230" y="50" font-family="Anton,sans-serif" font-size="80" fill="#A63A35">41C</text><text x="130" y="20" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="26" fill="#1E1B18">JFK→LHR</text></g>`;
};
// 13 DIAGRAM: plane at 35,000 ft, cabin gauge 7,000 ft + fact card
SC[13]=(lt,d,T)=>{
 const g=ease(cl((lt-.3)/1.2));const needle=-120+g*(7000/12000)*240;
 return `<rect width="${W}" height="${HH}" fill="url(#night)"/>${Array.from({length:40},(_,i)=>`<circle cx="${(((i*137)-lt*90)%1080+1080)%1080}" cy="${(i*251)%900}" r="${1+i%3}" fill="#fff" opacity=".5"/>`).join('')}
 <g transform="translate(${470+lt*28} 760) scale(1.6)"><path d="M-170 -36 L-235 -125 H-195 L-120 -36Z" fill="#d9d2c4" stroke="#1E1B18" stroke-width="5" stroke-linejoin="round"/><path d="M-260 0 Q-250 -40 -180 -40 L200 -40 Q262 -38 284 0 Q262 38 200 40 L-180 40 Q-250 40 -260 0Z" fill="#EDE6D8" stroke="#1E1B18" stroke-width="6"/><path d="M238 -24 Q262 -20 272 -6 H246Z" fill="#2B3256" stroke="#1E1B18" stroke-width="3"/>${Array.from({length:10},(_,i)=>`<circle cx="${-150+i*34}" cy="-10" r="7" fill="#F6C47A" stroke="#1E1B18" stroke-width="2"/>`).join('')}<path d="M-200 6 L-250 30 H-222 L-170 10Z" fill="#d9d2c4" stroke="#1E1B18" stroke-width="4" stroke-linejoin="round"/><path d="M60 14 L-40 78 H-4 L110 18Z" fill="#d9d2c4" stroke="#1E1B18" stroke-width="5" stroke-linejoin="round"/><rect x="0" y="40" width="62" height="24" rx="12" fill="#a9b0bf" stroke="#1E1B18" stroke-width="4"/></g>
 <text x="540" y="960" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="38" fill="#9fb2c8" dy="40">OUTSIDE: 35,000 FT</text>
 <g transform="translate(540 1190) scale(.85)"><circle r="190" fill="#EDE6D8" stroke="#1E1B18" stroke-width="12"/>${Array.from({length:13},(_,i)=>`<path d="M0 -170 v22" stroke="#1E1B18" stroke-width="6" transform="rotate(${-120+i*20})"/>`).join('')}<path d="M0 0 L0 -150" stroke="#4FB3BF" stroke-width="14" stroke-linecap="round" transform="rotate(${needle})"/><circle r="18" fill="#1E1B18"/><text y="90" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="44" fill="#1E1B18">${Math.round(g*7000).toLocaleString('en-US')} FT</text><text y="-60" text-anchor="middle" font-family="'Special Elite',monospace" font-size="28" fill="#5b544c">CABIN AIR</text></g>
 ${lt>.9?factCard(lt-.9,'Cabins fly at up to 8,000 ft of "altitude."','SOURCE: FAA, 14 CFR 25.841',500):''}`;
};
// 14 DIAGRAM: mountain + ski town
SC[14]=(lt,d,T)=>{
 const a=ease(cl(lt/.8));
 return `<rect width="${W}" height="${HH}" fill="#c9d6e3"/><g transform="translate(0 ${-220-40*lt/d})">
 <path d="M-100 1700 L260 900 L420 1120 L620 640 L900 1150 L1180 1000 L1180 2400 L-100 2400Z" fill="#7d8aa0" stroke="#1E1B18" stroke-width="10" stroke-linejoin="round"/>
 <path d="M560 760 L620 640 L690 770 L655 740 L620 790 L590 750Z" fill="#fff" stroke="#1E1B18" stroke-width="6"/>
 <path d="M-100 1220 H1180" stroke="#A63A35" stroke-width="6" stroke-dasharray="20 14" opacity="${a}"/>
 ${[0,1,2,3,4].map(i=>`<g transform="translate(${170+i*70} ${1300-((i*37)%40)})"><rect x="-26" y="-40" width="52" height="40" fill="#EDE6D8" stroke="#1E1B18" stroke-width="5"/><path d="M-32 -38 L0 -66 L32 -38Z" fill="#A63A35" stroke="#1E1B18" stroke-width="5"/></g>`).join('')}
 <g transform="translate(540 1180)" opacity="${a}"><rect x="-10" y="-80" width="420" height="70" rx="10" fill="#EDE6D8" stroke="#1E1B18" stroke-width="5"/><text x="200" y="-32" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="30" fill="#1E1B18">YOUR CABIN ≈ 7,000 FT</text></g>
 <text x="300" y="1420" text-anchor="middle" font-family="'Special Elite',monospace" font-size="40" fill="#1E1B18">ASPEN, CO · 7,900 FT</text></g>
 ${Array.from({length:30},(_,i)=>{const y=(i*97+T*120)%1920,x=(i*173+Math.sin(T+i)*30)%1080;return `<circle cx="${x}" cy="${y}" r="${3+i%3}" fill="#fff" opacity=".8"/>`}).join('')}`;
};
// 15 SPLIT: lungs 1x vs 4x
SC[15]=(lt,d,T)=>{
 const lung=(x,col,rate,label,sub)=>{const s=1+.12*Math.sin(T*2*Math.PI*rate);return `<g transform="translate(${x} 960)"><g transform="scale(${s})"><path d="M-12 -150 q-110 20 -120 160 q-6 90 70 90 q60 0 60 -80 V-150Z M12 -150 q110 20 120 160 q6 90 -70 90 q-60 0 -60 -80 V-150Z" fill="${col}" stroke="#1E1B18" stroke-width="10"/><path d="M0 -220 V-120" stroke="#1E1B18" stroke-width="16" stroke-linecap="round"/></g><text y="230" text-anchor="middle" font-family="Anton,sans-serif" font-size="90" fill="#fff" stroke="#1E1B18" stroke-width="10" paint-order="stroke">${label}</text><text y="300" text-anchor="middle" font-family="'Special Elite',monospace" font-size="34" fill="#EDE6D8">${sub}</text></g>`};
 const a=ease(cl((lt-1.4)/.4));
 return `<rect width="${W}" height="${HH}" fill="#2B3256"/><rect x="540" width="540" height="${HH}" fill="#3a2230"/><path d="M540 300 V1620" stroke="#1E1B18" stroke-width="10"/>
 ${lung(270,'#4FB3BF',.25,'YOU','≈15 BREATHS/MIN')}${`<g opacity="${a}">${lung(810,'#E0702E',1,'×4','HIM')}</g>`}`;
};
// 16 MED burner gasping, ember dimming, push in
SC[16]=(lt,d,T)=>{
 const x=rowX(40)+140;const g=1-.5*cl(lt/d);
 const w=xsec({t:T})+seated(rowX(39),'#c9bfae',6)+xsecFront({})+`<g transform="translate(${x} ${FLOOR})">${burner({t:T,lean:-38,LF:[-30,0],RF:[20,0],LH:[-120,-260],RH:[-90,-210],heave:1.4,rate:4.5,glow:g,eyesHalf:true,headRot:-20})}</g>`;
 return cam(w,x-60,FLOOR-330,2.3+.15*lt/d,960);
};
// 17 CU head lifts, collar glows; reaction cut of hero at end
SC[17]=(lt,d,T)=>{
 const l=ease(cl(lt/.7));
 const w=`<rect x="-500" y="-500" width="3000" height="3000" fill="#232a4d"/>`+`<g transform="translate(540 1560) scale(2.6)">${burner({t:T,lean:-30*(1-l),heave:1,rate:4,glow:.6+.5*l,eyesHalf:l<.6,headRot:-20*(1-l),lift:l*3})}</g>`;
 const [sx,sy]=shake(T,l>.8?3:0);
 return `<g transform="translate(${sx} ${sy})">${cam(w,540,880,1.05,960)}</g><rect width="${W}" height="${HH}" fill="#E0702E" opacity="${(.15*l).toFixed(2)}"/>`;
};
// 18 XSEC galley: lav door + oxygen mask inside (cutaway reveals)
SC[18]=(lt,d,T)=>{
 const open=ease(cl((lt-1.6)/.6));
 const w=xsec({t:T,lavLit:1})+`<g transform="translate(2140 ${FLOOR})" opacity="${open}"><rect x="8" y="-552" width="144" height="544" fill="#e9e4d8"/><rect x="40" y="-540" width="80" height="34" rx="4" fill="#cfc8b8" stroke="#1E1B18" stroke-width="4"/><path d="M80 -506 q-6 ${40+Math.sin(T*3)*6} 0 ${70}" fill="none" stroke="#2f6fd6" stroke-width="4"/><ellipse cx="80" cy="${-430+Math.sin(T*3)*6}" rx="22" ry="16" fill="#F2C230" stroke="#1E1B18" stroke-width="4"/><rect x="30" y="-150" width="100" height="140" rx="20" fill="#dcd6ca" stroke="#1E1B18" stroke-width="5"/></g>`+heroAt(1900,FLOOR,1.0,stand({expr:'worried',RH:[226,112]}),T)+`<g transform="translate(1790 ${FLOOR})">${nia({t:T,expr:'worried'})}</g>`;
 const arr=open>.5?`<g transform="translate(${740} ${700+Math.sin(T*6)*10})"><path d="M0 0 l-30 -50 h60Z" fill="#F2C230" stroke="#1E1B18" stroke-width="5" transform="rotate(180)"/></g>`:'';
 return cam(w,2010,FLOOR-300,1.7-.05*lt/d,960)+(lt>1.6?factCard(lt-1.6,'Lavatories get their own oxygen masks.','SOURCE: AIRCRAFT EMERGENCY OXYGEN SYSTEMS',470):'');
};
// 19 CU lav lock: flipped from outside
SC[19]=(lt,d,T)=>{
 const flip=ease(cl((lt-1.8)/.5));
 return `<rect width="${W}" height="${HH}" fill="#c9c3b6"/><g transform="translate(540 ${960}) scale(${1.05+.05*lt/d})"><rect x="-300" y="-500" width="600" height="1000" rx="10" fill="#c9c3b6" stroke="#1E1B18" stroke-width="10"/><rect x="-230" y="-260" width="460" height="130" rx="12" fill="#2a2f45" stroke="#1E1B18" stroke-width="8"/><text x="0" y="-172" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="70" fill="${flip>.5?'#7fdc8a':'#ff6b5a'}">${flip>.5?'VACANT':'OCCUPIED'}</text>
 <g transform="translate(0 40)"><rect x="-120" y="-50" width="240" height="100" rx="14" fill="#a9b0bf" stroke="#1E1B18" stroke-width="7"/><text x="0" y="16" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="38" fill="#1E1B18">LAVATORY</text><g transform="rotate(${-30*flip} -120 -50)"><rect x="-120" y="-50" width="240" height="40" rx="10" fill="#8b93a6" stroke="#1E1B18" stroke-width="5" opacity="${flip}"/></g></g>
 <g transform="translate(${220-flip*160} ${150-flip*60})"><path d="M0 0 L60 -10 L66 10 Z" fill="#EDE6D8" stroke="#1E1B18" stroke-width="5"/><circle cx="80" cy="0" r="22" fill="#F5F3EE" stroke="#1E1B18" stroke-width="6"/></g></g>
 ${lt>.6?factCard(lt-.6,'Lav locks must open from outside.','SOURCE: FAA, 14 CFR 25.820',470):''}`;
};
// 20 AISLE: long view to the front galley light, push in
SC[20]=(lt,d,T)=>{
 const A=aisle({t:T,heads:true,frontGlow:.5+.5*cl(lt/1.5)});
 const [bx,by]=A.P(540,1880,.42);const k=.58;
 const fig=`<g transform="translate(${bx} ${by}) scale(${k*1.9})">${burner({t:T,lean:-36,LF:[-30,0],RF:[20,0],LH:[-120,-260],RH:[110,-260],heave:1.2,rate:4,glow:.75,eyesHalf:true,headRot:-20})}</g>`;
 return cam(A.svg+fig,540,900,1+.12*ease(lt/d),960);
};
// 21 MAP top-down: path arrow past him
SC[21]=(lt,d,T)=>{
 const p=ease(cl((lt-.2)/1.8));
 const seats=Array.from({length:12},(_,i)=>{const y=380+i*100;return `<rect x="120" y="${y}" width="300" height="76" rx="14" fill="${i%2?E.seat2:E.seat}" stroke="#1E1B18" stroke-width="5"/><rect x="660" y="${y}" width="300" height="76" rx="14" fill="${i%2?E.seat2:E.seat}" stroke="#1E1B18" stroke-width="5"/><text x="${105}" y="${y+50}" text-anchor="end" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="22" fill="#9fb2c8">${30+i}</text>`}).join('');
 const by=380+8*100+38;
 const L=1500*p;
 return `<rect width="${W}" height="${HH}" fill="#1a1f38"/><rect x="440" y="300" width="200" height="1300" fill="#262b47"/>${seats}
 <rect x="120" y="1600" width="840" height="200" fill="#2b2f45" stroke="#1E1B18" stroke-width="6"/><text x="540" y="1720" text-anchor="middle" font-family="'Special Elite',monospace" font-size="40" fill="#EDE6D8">REAR GALLEY · YOU</text>
 <rect x="120" y="160" width="840" height="140" fill="#3a3a52" stroke="#1E1B18" stroke-width="6"/><text x="540" y="245" text-anchor="middle" font-family="'Special Elite',monospace" font-size="40" fill="#F6C47A">CREW · FRONT</text>
 <circle cx="540" cy="${by}" r="${60+Math.sin(T*8)*6}" fill="url(#ember)"/><circle cx="540" cy="${by}" r="34" fill="#8F98A8" stroke="#1E1B18" stroke-width="6"/><text x="610" y="${by+12}" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="26" fill="#FFB15C">38A</text>
 <path d="M540 1620 L540 ${by+90} Q490 ${by} 540 ${by-90} L540 330" fill="none" stroke="#4FB3BF" stroke-width="16" stroke-linecap="round" stroke-dasharray="${L} 3000"/>
 <circle cx="540" cy="${by}" r="120" fill="none" stroke="#F2C230" stroke-width="6" stroke-dasharray="18 12" opacity="${p>.5?1:0}"/>`;
};
// 22 CU Nia counting
SC[22]=(lt,d,T)=>{
 const n=lt<1.25?0:(lt<1.75?1:2);const m=Math.abs(Math.sin(lt*8))*(lt>1.2?1:0);
 return `<rect width="${W}" height="${HH}" fill="#2b2f45"/>${cam(`<rect x="-200" y="0" width="1500" height="2000" fill="#2b2f45"/><g transform="translate(540 1700) scale(3.6)">${nia({t:T,expr:'worried',mouth:m,LH:[-20,-140],RH:[20,-140]})}</g>`,540,1000,1.08+.04*lt/d,960)}
 ${n?`<g transform="translate(${n==1?300:780} 520) scale(${1+.2*cl(1-(lt-(n==1?1.25:1.75))*4)})"><circle r="90" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/><text y="44" text-anchor="middle" font-family="Anton,sans-serif" font-size="130" fill="#A63A35">${n}</text></g>`:''}`;
};
// 23-24 CHOICE card stacked
function choice(lt,T,vote){
 const a=ease(cl(lt/.3)),b=ease(cl((lt-.15)/.3));
 const half=(y,col,letter,word,icon,k)=>`<g transform="translate(${(1-k)*(letter=='A'?-1100:1100)} 0)"><rect x="0" y="${y}" width="1080" height="700" fill="${col}"/><rect x="0" y="${y}" width="1080" height="700" filter="url(#paper)" opacity=".25"/><g transform="translate(540 ${y+350})">${icon}<text x="0" y="230" text-anchor="middle" font-family="Anton,sans-serif" font-size="150" fill="#fff" stroke="#1E1B18" stroke-width="14" paint-order="stroke">${word}</text></g></g>`;
 const lav=`<g transform="translate(0 -60)"><rect x="-90" y="-150" width="180" height="270" rx="8" fill="#c9c3b6" stroke="#1E1B18" stroke-width="8"/><rect x="-60" y="-110" width="120" height="34" rx="4" fill="#2a2f45"/><circle cx="64" cy="0" r="10" fill="#1E1B18"/></g>`;
 const run=`<g transform="translate(0 -60)"><path d="M-160 60 L80 60 L80 110 L180 0 L80 -110 L80 -60 L-160 -60Z" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/></g>`;
 const top=200;
 return `<rect width="${W}" height="${HH}" fill="#1E1B18"/>${half(top,'#A63A35','A','HIDE',lav,a)}${half(top+700,'#4FB3BF','B','RUN',run,b)}
 <path d="M0 ${top+700} H1080" stroke="#1E1B18" stroke-width="16"/><g transform="translate(540 ${top+700})"><circle r="56" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/><text y="20" text-anchor="middle" font-family="Anton,sans-serif" font-size="56" fill="#1E1B18">OR</text></g>
 ${vote?`<g transform="translate(540 ${1790}) scale(${.9+.1*ease(cl(vote/.25))})"><rect x="-500" y="-100" width="1000" height="150" rx="14" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/><text x="0" y="8" text-anchor="middle" font-family="Anton,sans-serif" font-size="100" fill="#1E1B18">COMMENT <tspan fill="#A63A35">HIDE</tspan> OR <tspan fill="#2a8c97">RUN</tspan></text></g>`:''}`;
}
SC[23]=(lt,d,T)=>choice(lt,T,0);
SC[24]=(lt,d,T)=>choice(1,T,lt+.01)+`<text x="540" y="150" text-anchor="middle" font-family="Anton,sans-serif" font-size="90" fill="#fff" stroke="#1E1B18" stroke-width="10" paint-order="stroke" opacity="${ease(cl(lt/.3))}">MAKE YOUR CHOICE</text>`;

// ---------- frame ----------
function frame(T){
 const cur=TIM.find(([n,s,d])=>T>=s&&T<s+d)||TIM[TIM.length-1];const [n,s,d]=cur;const lt=T-s;
 let body=SC[n](lt,d,T);
 // whip-in on first 0.12s of each aisle scene; flash cut
 const cutFlash=lt<.07&&n>1?`<rect width="${W}" height="${HH}" fill="#000" opacity="${(1-lt/.07)*.5}"/>`:'';
 const noHud=(n==10||n==13||n==15||n==21||n>=23);
 const fadeIn=T<.35?`<rect width="${W}" height="${HH}" fill="#000" opacity="${1-T/.35}"/>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH}" width="${W}" height="${HH}"><defs>${DEFS}</defs>${body}
 ${n<23&&n!=10&&n!=19?`<rect width="${W}" height="${HH}" fill="url(#vig)"/>`:''}
 <rect width="${W}" height="${HH}" filter="url(#paper)" style="mix-blend-mode:multiply" opacity=".35"/>
 ${noHud?'':hud(T)}${captions(T)}${cutFlash}${fadeIn}</svg>`;
}
window.DUR=DUR;window.render=t=>{document.getElementById('st').innerHTML=frame(t)};
