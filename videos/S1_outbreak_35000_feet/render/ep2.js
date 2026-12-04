// ===== S1 EP2 "The Interphone" — vertical 1080x1920, v0.4 rig =====
const HH=1920;
const W=1080;
const cl=x=>Math.max(0,Math.min(1,x));
const TIM=[[1,0,3.754],[2,3.754,4.27],[3,8.024,2.67],[4,10.694,2.768],[5,13.462,1.995],[6,15.456,3.747],[7,19.203,4.583],[8,23.786,4.962],[9,28.748,2.077],[10,30.824,3.814],[11,34.638,2.557],[12,37.196,2.223],[13,39.418,2.634],[14,42.053,2.31],[15,44.363,2.831],[16,47.194,2.76],[17,49.954,2.014],[18,51.968,3.666]];
const TXT={"1":"A man on this flight burns when he runs. So you hid.","2":"You lock the lavatory door. Nia squeezes in beside you.","3":"The door jumps. Again. And again.","4":"Twenty seconds, then the pounding stops.","5":"You wait. Four minutes gone.","6":"He's down. You slide the lock and take the far aisle.","7":"Mid galley. Dee, the lead flight attendant, holds the interphone.","8":"The attendant from row 38 is scratched. She has about seven minutes.","9":"Dee wants to call the cockpit.","10":"Call, and the captain diverts. Gander, Newfoundland.","11":"About ninety minutes. One movie.","12":"But diverting means coming down.","13":"Coming down, the cabin air gets thicker.","14":"Thicker air means stronger burners.","15":"Wait, and you stay up here, where they're weak.","16":"Almost six hours. No help coming.","17":"Dee's thumb is on the button.","18":"Call or wait? Comment one word."};
const KEY={1:'BURNS',2:'LOCK',3:'JUMPS',4:'TWENTY',5:'FOUR',6:'FAR',7:'DEE',8:'SEVEN',9:'COCKPIT',10:'GANDER',11:'NINETY',12:'DOWN',13:'THICKER',14:'STRONGER',15:'WEAK',16:'SIX',17:'BUTTON',18:'CALL'};
const DUR=TIM[TIM.length-1][1]+TIM[TIM.length-1][2];
const SPEECH_END={}; // spoken part ends ~0.3s before scene end
TIM.forEach(([n,s,d])=>SPEECH_END[n]=s+d-(n==18?1.5:0.3));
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
 ${a2.s}<circle cx="${a2.hx}" cy="${a2.hy}" r="10" fill="#F5F3EE" stroke="#1E1B18" stroke-width="4"/>${o.phone?`<g transform="translate(${a2.hx} ${a2.hy}) rotate(-70)"><rect x="-34" y="-9" width="68" height="18" rx="8" fill="#d8d3c7" stroke="#1E1B18" stroke-width="4"/><rect x="-40" y="-14" width="18" height="28" rx="6" fill="#d8d3c7" stroke="#1E1B18" stroke-width="4"/><rect x="22" y="-14" width="18" height="28" rx="6" fill="#d8d3c7" stroke="#1E1B18" stroke-width="4"/></g>`:""}${o.band?`<rect x="${a2.hx-14}" y="${a2.hy+8}" width="28" height="20" rx="5" fill="#fff" stroke="#1E1B18" stroke-width="3" transform="rotate(20 ${a2.hx} ${a2.hy})"/>`:""}
 <g transform="translate(0 -328)"><circle cx="34" cy="-40" r="22" fill="${o.hair||'#2a1c14'}" stroke="#1E1B18" stroke-width="5"/><ellipse cx="0" cy="0" rx="58" ry="52" fill="#F5F3EE" stroke="#1E1B18" stroke-width="6"/><path d="M-54 -14 Q-40 -56 6 -56 Q48 -52 56 -12 Q30 -36 -2 -36 Q-34 -34 -54 -14Z" fill="${o.hair||'#2a1c14'}" stroke="#1E1B18" stroke-width="5"/><circle cx="-18" cy="2" r="6" fill="#1E1B18"/><circle cx="20" cy="2" r="6" fill="#1E1B18"/><path d="M-8 26 q8 -5 16 0" fill="none" stroke="#1E1B18" stroke-width="5"/></g></g></g>`;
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
 const cur=TIM.find(([n,s,d])=>T>=s&&T<s+d);if(!cur)return '';const [n,s]=cur;if(n>=18)return '';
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

// ===== EP2 sets =====
// Lavatory cross-section: galley outside x<900, lav x 930-1420, floor y=FLOOR
function lavSet(o){
 o=o||{};const t=o.t||0;const jump=o.jump||0;const glow=o.glow==null?1:o.glow;const open=o.open||0;
 let s=`<rect x="-600" y="-400" width="3000" height="2800" fill="#0b0e1c"/>`;
 s+=`<path d="M-400 ${FLOOR+160} L-400 600 L1700 600 L1700 ${FLOOR+160}Z" fill="#232a4d" stroke="#1E1B18" stroke-width="10"/>`;
 // galley outside
 s+=`<rect x="-400" y="650" width="1330" height="${FLOOR-650}" fill="#2b2f45" stroke="#1E1B18" stroke-width="8"/>`;
 s+=`<rect x="-300" y="700" width="560" height="200" fill="#3a3f58" stroke="#1E1B18" stroke-width="6"/>`+[0,1,2,3,4].map(i=>`<rect x="${-288+i*108}" y="712" width="96" height="80" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/><rect x="${-260+i*108}" y="744" width="38" height="8" rx="3" fill="#1E1B18"/>`).join('');
 s+=[0,1].map(i=>`<rect x="${-280+i*190}" y="${FLOOR-330}" width="170" height="330" rx="8" fill="#a9b0bf" stroke="#1E1B18" stroke-width="6"/><rect x="${-260+i*190}" y="${FLOOR-300}" width="130" height="40" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/>`).join('');
 // lav interior
 s+=`<rect x="930" y="650" width="490" height="${FLOOR-650}" fill="#e9e4d8" stroke="#1E1B18" stroke-width="8"/>`;
 s+=`<ellipse cx="1175" cy="760" rx="260" ry="200" fill="url(#amber)" opacity=".7"/>`;
 s+=`<rect x="930" y="650" width="490" height="56" fill="#d3ccbd" stroke="#1E1B18" stroke-width="6"/><rect x="1130" y="662" width="96" height="32" rx="4" fill="#cfc8b8" stroke="#1E1B18" stroke-width="4"/><text x="1178" y="684" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="14" fill="#5b544c">O₂</text>`;
 s+=`<rect x="1250" y="760" width="140" height="170" rx="8" fill="#b9c6cf" stroke="#1E1B18" stroke-width="6"/><rect x="1240" y="950" width="170" height="40" rx="8" fill="#cfc8b8" stroke="#1E1B18" stroke-width="5"/>`;
 s+=`<path d="M1300 ${FLOOR} v-150 h110 q10 0 10 10 v40 q0 60 -60 100Z" fill="#dcd6ca" stroke="#1E1B18" stroke-width="6"/>`;
 // ember leak under the door
 s+=`<ellipse cx="930" cy="${FLOOR-10}" rx="${80+30*glow}" ry="40" fill="url(#ember)" opacity="${(.9*glow).toFixed(2)}"/>`;
 // door (hinged slab at x 900-935)
 const dx=-jump*10;
 s+=`<g transform="translate(${dx} 0) rotate(${-jump*1.5} 918 ${FLOOR})" opacity="${1-open}"><rect x="900" y="700" width="36" height="${FLOOR-700}" rx="4" fill="#c9c3b6" stroke="#1E1B18" stroke-width="7"/><rect x="884" y="930" width="22" height="60" rx="6" fill="#2a2f45"/><circle cx="895" cy="${o.locked?'946':'974'}" r="6" fill="${o.locked?'#ff6b5a':'#7fdc8a'}"/><rect x="934" y="990" width="20" height="36" rx="5" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/></g>`;
 s+=`<rect x="-400" y="${FLOOR}" width="2100" height="40" fill="#1a1f38" stroke="#1E1B18" stroke-width="8"/>`;
 for(let i=0;i<10;i++)s+=`<circle cx="${-350+i*120}" cy="${FLOOR+12}" r="5" fill="#FFB15C" opacity=".8"/>`;
 return s;
}
// Mid galley: wall with interphone panel at x 560..700
function galleySet(o){
 o=o||{};const t=o.t||0;
 let s=`<rect x="-600" y="-400" width="3000" height="2800" fill="#0b0e1c"/><path d="M-400 ${FLOOR+160} L-400 600 L1900 600 L1900 ${FLOOR+160}Z" fill="#232a4d" stroke="#1E1B18" stroke-width="10"/>`;
 s+=`<rect x="0" y="650" width="1500" height="${FLOOR-650}" fill="#2f3450" stroke="#1E1B18" stroke-width="8"/>`;
 s+=`<rect x="40" y="690" width="560" height="190" fill="#3a3f58" stroke="#1E1B18" stroke-width="6"/>`+[0,1,2,3,4].map(i=>`<rect x="${52+i*108}" y="702" width="96" height="76" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/>`).join('');
 s+=[0,1,2].map(i=>`<rect x="${900+i*180}" y="${FLOOR-330}" width="165" height="330" rx="8" fill="#a9b0bf" stroke="#1E1B18" stroke-width="6"/><rect x="${918+i*180}" y="${FLOOR-300}" width="128" height="40" rx="4" fill="#8b93a6" stroke="#1E1B18" stroke-width="4"/>`).join('');
 s+=`<ellipse cx="760" cy="760" rx="420" ry="260" fill="url(#amber)" opacity=".6"/>`;
 // interphone panel
 s+=`<g transform="translate(640 900)"><rect x="0" y="0" width="150" height="190" rx="10" fill="#4a5070" stroke="#1E1B18" stroke-width="6"/>${['CKPT','ALL','AFT','PA'].map((b,i)=>`<rect x="18" y="${16+i*40}" width="114" height="30" rx="5" fill="${b=='CKPT'?'#F2C230':'#2a2f45'}" stroke="#1E1B18" stroke-width="3"/><text x="75" y="${37+i*40}" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="17" fill="${b=='CKPT'?'#1E1B18':'#ddd'}">${b}</text>`).join('')}</g>`;
 // jump seat
 s+=`<g transform="translate(1360 ${FLOOR-520})"><rect x="0" y="0" width="90" height="170" rx="8" fill="#3a3f58" stroke="#1E1B18" stroke-width="5"/><text x="45" y="96" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-size="16" font-weight="600" fill="#ddd" transform="rotate(-90 45 96)">CREW</text></g>`;
 // curtains at both ends
 s+=`<rect x="-40" y="650" width="60" height="${FLOOR-680}" fill="#5a3e6b" stroke="#1E1B18" stroke-width="6"/><rect x="1480" y="650" width="60" height="${FLOOR-680}" fill="#5a3e6b" stroke="#1E1B18" stroke-width="6"/>`;
 s+=`<rect x="-400" y="${FLOOR}" width="2300" height="40" fill="#1a1f38" stroke="#1E1B18" stroke-width="8"/>`;
 return s;
}
const dee=(o)=>fa(Object.assign({hair:'#9a948c'},o));
function sidePlane(){return `<path d="M-170 -36 L-235 -125 H-195 L-120 -36Z" fill="#d9d2c4" stroke="#1E1B18" stroke-width="5" stroke-linejoin="round"/><path d="M-260 0 Q-250 -40 -180 -40 L200 -40 Q262 -38 284 0 Q262 38 200 40 L-180 40 Q-250 40 -260 0Z" fill="#EDE6D8" stroke="#1E1B18" stroke-width="6"/><path d="M238 -24 Q262 -20 272 -6 H246Z" fill="#2B3256" stroke="#1E1B18" stroke-width="3"/>${Array.from({length:10},(_,i)=>`<circle cx="${-150+i*34}" cy="-10" r="7" fill="#F6C47A" stroke="#1E1B18" stroke-width="2"/>`).join('')}<path d="M-200 6 L-250 30 H-222 L-170 10Z" fill="#d9d2c4" stroke="#1E1B18" stroke-width="4" stroke-linejoin="round"/><path d="M60 14 L-40 78 H-4 L110 18Z" fill="#d9d2c4" stroke="#1E1B18" stroke-width="5" stroke-linejoin="round"/><rect x="0" y="40" width="62" height="24" rx="12" fill="#a9b0bf" stroke="#1E1B18" stroke-width="4"/>`}
function stars(T,sp){return Array.from({length:40},(_,i)=>`<circle cx="${(((i*137)-T*(sp||90))%1080+1080)%1080}" cy="${(i*251)%1920}" r="${1+i%3}" fill="#fff" opacity=".5"/>`).join('')}
function gauge(val,label,max){const needle=-120+(val/(max||12000))*240;return `<circle r="190" fill="#EDE6D8" stroke="#1E1B18" stroke-width="12"/>${Array.from({length:13},(_,i)=>`<path d="M0 -170 v22" stroke="#1E1B18" stroke-width="6" transform="rotate(${-120+i*20})"/>`).join('')}<path d="M0 0 L0 -150" stroke="#4FB3BF" stroke-width="14" stroke-linecap="round" transform="rotate(${needle})"/><circle r="18" fill="#1E1B18"/><text y="90" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="44" fill="#1E1B18">${(Math.round(val/100)*100).toLocaleString('en-US')} FT</text><text y="-60" text-anchor="middle" font-family="'Special Elite',monospace" font-size="28" fill="#5b544c">${label}</text>`}
function pound(lt,hits){let p=0;for(const h of hits){const x=lt-h;if(x>=0&&x<.35)p=Math.max(p,Math.sin(Math.PI*cl(x/.35)))}return p}

// ===== EP2 scenes =====
const SC={};
// 1 XSEC: hero + Nia inside the lavatory, burner glowing outside (frame 0 = hero + threat)
SC[1]=(lt,d,T)=>{
 const p=pound(lt,[.4,1.3,2.2,3.0]);const ph=T*3;
 const bur=`<g transform="translate(${700+p*40} ${FLOOR})">${burner({t:T,lean:14+p*10,LH:[150+p*30,-280],RH:[170+p*30,-230],LF:[-20,0],RF:[30,0],heave:.8,glow:1})}</g>`;
 const w=lavSet({t:T,jump:p,locked:1})+bur+heroAt(1090,FLOOR,1.0,stand({expr:'worried',LH:[-40,200],head:-6}),T,true)+`<g transform="translate(1210 ${FLOOR})">${nia({t:T,expr:'worried',head:-6,LH:[-40,-120]})}</g>`;
 const [sx,sy]=shake(T,p*5);
 return `<g transform="translate(${sx} ${sy})">${cam(w,930,FLOOR-280,1.22+.05*lt/d,1000)}</g>`;
};
// 2 MED inside lav: Nia squeezes in, door slides shut, lock turns red
SC[2]=(lt,d,T)=>{
 const u=ease(cl((lt-.2)/1.6));const nx=780+u*420;const shut=ease(cl((lt-1.9)/.5));const lock=lt>2.5;
 const w=lavSet({t:T,open:1-shut,locked:lock,glow:.3+.5*cl(lt/d)})+`<g transform="translate(${nx} ${FLOOR})">${nia({t:T,expr:'worried',LF:[-9+Math.sin(T*12)*10*(u<1?1:0),0],RF:[9-Math.sin(T*12)*10*(u<1?1:0),0]})}</g>`+heroAt(1060,FLOOR,1.0,stand({expr:'determined',RH:lock?[190,170]:[150,238],LH:[-80,150]}),T,true);
 const glowIn=`<ellipse cx="${-200+cl(lt/d)*300}" cy="${FLOOR-200}" rx="400" ry="500" fill="url(#ember)" opacity="${(.4+.4*cl(lt/d)).toFixed(2)}"/>`;
 return cam(w+glowIn,1060,FLOOR-250,1.55+.05*lt/d,980);
};
// 3 CU door from inside: three jumps
SC[3]=(lt,d,T)=>{
 const p=pound(lt,[.15,.95,1.65]);const [sx,sy]=shake(T,p*16);
 const dust=p>.2?[0,1,2,3,4].map(i=>`<circle cx="${200+i*170}" cy="${300+((i*97+lt*300)%400)}" r="${4+i%3*3}" fill="#EDE6D8" opacity="${(p*.7).toFixed(2)}"/>`).join(''):'';
 return `<rect width="${W}" height="${HH}" fill="#e9e4d8"/><g transform="translate(${sx} ${sy}) translate(540 960) scale(${1.02+p*.04}) translate(-540 -960)">
 <rect x="140" y="160" width="800" height="1600" rx="14" fill="#c9c3b6" stroke="#1E1B18" stroke-width="12"/><path d="M180 200 h720 v1520 h-720Z" fill="none" stroke="#a9a293" stroke-width="6"/>
 <g transform="translate(540 820)"><rect x="-150" y="-60" width="300" height="120" rx="16" fill="#a9b0bf" stroke="#1E1B18" stroke-width="8"/><rect x="-130" y="-40" width="${p>.3?180:120}" height="80" rx="10" fill="#8b93a6" stroke="#1E1B18" stroke-width="6"/><text x="0" y="110" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="40" fill="#A63A35">LOCKED</text></g>
 <path d="M300 ${560-p*20} q240 ${-p*40} 480 0" fill="none" stroke="#1E1B18" stroke-width="${p*10}" opacity="${p}"/></g>
 <rect x="0" y="1740" width="${W}" height="180" fill="#1E1B18"/><ellipse cx="540" cy="1770" rx="${520+p*80}" ry="${60+p*40}" fill="url(#ember)" opacity="${(.7+.3*p).toFixed(2)}"/>${dust}
 <rect width="${W}" height="${HH}" fill="#E0702E" opacity="${(p*.12).toFixed(2)}"/>`;
};
// 4 WIDE from outside: pounding stops at ~1.6s, he slumps; stopwatch 0:00->0:20
SC[4]=(lt,d,T)=>{
 const stop=1.55;const p=lt<stop?pound(lt,[.1,.45,.8,1.15]):0;const f=ease(cl((lt-stop)/.7));
 const bur=`<g transform="translate(${720+p*40-f*60} ${FLOOR})">${burner({t:T,lean:14+p*10-f*50,LH:[150+p*30-f*120,-280+f*200],RH:[170+p*30-f*80,-230+f*180],LF:[-20,0],RF:[30,0],heave:f?1.3:.8,rate:4,glow:1-.35*f,eyesHalf:f>.5,headRot:-20*f})}</g>`;
 const w=lavSet({t:T,jump:p,locked:1,glow:1-.4*f})+heroAt(1090,FLOOR,1.0,stand({expr:'worried',LH:[-40,200]}),T,true)+`<g transform="translate(1210 ${FLOOR})">${nia({t:T,expr:'worried',LH:[-40,-120]})}</g>`+bur;
 const sec=Math.min(20,Math.floor(cl(lt/stop)*20));
 const [sx,sy]=shake(T,p*6);
 return `<g transform="translate(${sx} ${sy})">${cam(w,840,FLOOR-260,1.0+.04*lt/d,1020)}</g>
 <g transform="translate(540 420)"><rect x="-170" y="-70" width="340" height="140" rx="20" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/><text y="34" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="96" fill="${sec>=20?'#A63A35':'#1E1B18'}">0:${String(sec).padStart(2,'0')}</text></g>`;
};
// 5 CLOCK: TIME TO LAND 5:52 -> 5:48 over dim lav
SC[5]=(lt,d,T)=>{
 const k=Math.min(4,Math.floor(cl((lt-.15)/1.2)*4.999));const v=`5:${52-k}`;const flash=k==4?(.5+.5*Math.sin(T*14)):0;
 const w=lavSet({t:T,locked:1,glow:.35})+heroAt(1090,FLOOR,1.0,stand({expr:'calm',LH:[-40,200]}),T,true)+`<g transform="translate(1210 ${FLOOR})">${nia({t:T,expr:'calm',LH:[-40,-120]})}</g>`;
 return `${cam(w,1150,FLOOR-230,1.7,1050)}<rect width="${W}" height="${HH}" fill="#0b0e1c" opacity=".55"/>
 <g transform="translate(540 760) scale(${1+.03*lt/d})"><rect x="-380" y="-190" width="760" height="380" rx="24" fill="#EDE6D8" stroke="#1E1B18" stroke-width="10"/>${flash?`<rect x="-380" y="-190" width="760" height="380" rx="24" fill="#F2C230" opacity="${(flash*.4).toFixed(2)}"/>`:''}
 <text y="-100" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="40" fill="#5b544c">TIME TO LAND</text>
 <text y="80" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="200" fill="#1E1B18">${v}</text></g>
 ${k>0?`<g transform="translate(540 1010)" opacity="${cl(k/2)}"><rect x="-150" y="-50" width="300" height="100" rx="14" fill="#A63A35" stroke="#1E1B18" stroke-width="6"/><text y="24" text-anchor="middle" font-family="Anton,sans-serif" font-size="68" fill="#fff">−${k} MIN</text></g>`:''}`;
};
// 6 MAP top-down twin-aisle: slumped burner in left aisle, path up the far (right) aisle to MID GALLEY
SC[6]=(lt,d,T)=>{
 const p=ease(cl((lt-.6)/2.4));
 const blk=(x,w,n)=>Array.from({length:n},(_,i)=>`<rect x="${x}" y="${560+i*92}" width="${w}" height="70" rx="12" fill="${i%2?E.seat2:E.seat}" stroke="#1E1B18" stroke-width="5"/>`).join('');
 const by=560+9*92+35;
 const pts=`M820 1690 L820 ${520}`;
 return `<rect width="${W}" height="${HH}" fill="#1a1f38"/><rect x="60" y="440" width="960" height="1250" fill="#262b47" stroke="#1E1B18" stroke-width="6"/>${blk(80,170,12)}${blk(370,340,12)}${blk(830,170,12)}
 <rect x="60" y="1690" width="960" height="170" fill="#2b2f45" stroke="#1E1B18" stroke-width="6"/><rect x="440" y="1710" width="200" height="130" fill="#e9e4d8" stroke="#1E1B18" stroke-width="5"/><text x="540" y="1785" text-anchor="middle" font-family="'Special Elite',monospace" font-size="30" fill="#1E1B18">LAV</text>
 <rect x="60" y="300" width="960" height="140" fill="#3a3a52" stroke="#1E1B18" stroke-width="6"/><text x="540" y="385" text-anchor="middle" font-family="'Special Elite',monospace" font-size="44" fill="#F6C47A">MID GALLEY · DEE</text>
 <circle cx="310" cy="${by}" r="${70+Math.sin(T*3)*4}" fill="url(#ember)" opacity=".7"/><circle cx="310" cy="${by}" r="32" fill="#8F98A8" stroke="#1E1B18" stroke-width="6"/><text x="310" y="${by+80}" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="26" fill="#FFB15C">RESTING</text>
 <path d="M540 1700 Q540 1660 600 1650 L740 1650 Q770 1650 770 1610 L770 440" fill="none" stroke="#4FB3BF" stroke-width="16" stroke-linecap="round" stroke-dasharray="${1500*p} 3000"/>
 <text x="770" y="${1640-p*1100}" text-anchor="middle" font-family="Anton,sans-serif" font-size="40" fill="#fff" stroke="#1E1B18" stroke-width="6" paint-order="stroke" opacity="${p>.05?1:0}">YOU</text>`;
};
// 7 MED galley: Dee on the interphone; hero + Nia arrive from the left
SC[7]=(lt,d,T)=>{
 const u=ease(cl((lt-.2)/1.8));const hx=120+u*260,nx=20+u*240;const walking=u>0&&u<1;
 const w=galleySet({t:T})+`<g transform="translate(760 ${FLOOR})">${dee({t:T,phone:1,RH:[48,-318],LH:[-60,-150],lean:-3})}</g>`+
  `<g transform="translate(${nx} ${FLOOR})">${nia({t:T,expr:'worried',LF:[-9+Math.sin(T*12)*10*(walking?1:0),0],RF:[9-Math.sin(T*12)*10*(walking?1:0),0]})}</g>`+
  heroAt(hx,FLOOR,1.0,walking?walkPose(T*12,{expr:'focused'}):stand({expr:'focused'}),T,true);
 const tag=ease(cl((lt-1.2)/.4));
 return cam(w,560,FLOOR-280,1.25+.05*lt/d,1000)+`<g transform="translate(${540+(1-tag)*700} 560) rotate(-2)" opacity="${tag}"><rect x="-280" y="-56" width="560" height="112" rx="12" fill="#EDE6D8" stroke="#1E1B18" stroke-width="6"/><text x="0" y="-6" text-anchor="middle" font-family="'Special Elite',monospace" font-size="30" fill="#1E1B18">LEAD FLIGHT ATTENDANT</text><text x="0" y="38" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="34" fill="#A63A35">DEE</text></g>`;
};
// 8 MED: scratched attendant at the jump seat, 7:00 ring
SC[8]=(lt,d,T)=>{
 const secLeft=420-Math.floor(lt);const ring=cl(lt/d)*.02;
 const w=galleySet({t:T})+`<g transform="translate(1290 ${FLOOR})">${fa({t:T,band:1,lean:-6,RH:[-10,-200],LH:[-40,-170]})}</g>`+heroAt(1040,FLOOR,1.0,stand({expr:'worried'}),T);
 const a=ease(cl((lt-.8)/.4));
 return cam(w,1220,FLOOR-260,1.7+.06*lt/d,1080)+`<g transform="translate(540 520) scale(${.8+.2*a})" opacity="${a}"><circle r="150" fill="#EDE6D8" stroke="#1E1B18" stroke-width="10"/><circle r="120" fill="none" stroke="#E0702E" stroke-width="22" stroke-dasharray="${754*(1-ring)} 800" transform="rotate(-90)"/><text y="22" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="70" fill="#1E1B18">${Math.floor(secLeft/60)}:${String(secLeft%60).padStart(2,'0')}</text><text y="200" text-anchor="middle" font-family="'Special Elite',monospace" font-size="34" fill="#EDE6D8">UNTIL SHE TURNS</text></g>`;
};
// 9 CU Dee with handset, looks toward the cockpit
SC[9]=(lt,d,T)=>{
 const w=galleySet({t:T})+`<g transform="translate(760 ${FLOOR})">${dee({t:T,phone:1,RH:[48,-318],LH:[-60,-150],lean:-3-4*ease(cl(lt/.6))})}</g>`;
 const ar=ease(cl((lt-.3)/.4));
 return cam(w,720,FLOOR-330,2.6+.1*lt/d,1050)+`<g transform="translate(${200-ar*40} 520)" opacity="${ar}"><path d="M0 0 l60 -50 v30 h140 v40 h-140 v30Z" fill="#F2C230" stroke="#1E1B18" stroke-width="6" transform="scale(-1 1) translate(-200 0)"/><text x="100" y="90" text-anchor="middle" font-family="'Special Elite',monospace" font-size="38" fill="#EDE6D8">COCKPIT</text></g>`;
};
// 10 MAP: route bends to Gander
SC[10]=(lt,d,T)=>{
 const b=ease(cl((lt-.4)/2));const pl=[288,1046],gd=[372,860];
 const cx=pl[0]+60,cy=pl[1]-140;
 const q=(u)=>[(1-u)**2*pl[0]+2*(1-u)*u*cx+u*u*gd[0],(1-u)**2*pl[1]+2*(1-u)*u*cy+u*u*gd[1]];
 const pp=q(b*.85);const pin=ease(cl((lt-1.6)/.4));
 return `<rect width="${W}" height="${HH}" fill="#12162a"/>${cam(`
 <rect x="40" y="420" width="1000" height="1080" rx="40" fill="#1E1B18"/><rect x="70" y="450" width="940" height="1020" rx="20" fill="url(#sea)"/>
 <path d="M70 450 L70 1470 L230 1470 Q260 1300 200 1180 Q150 1060 210 930 Q300 880 390 860 Q420 800 340 760 Q240 720 160 700 Q120 560 200 450Z" fill="#26384a" stroke="#4FB3BF" stroke-opacity=".5" stroke-width="3"/>
 <path d="M1010 600 Q900 640 860 760 Q840 860 900 940 Q960 1000 1010 990Z" fill="#26384a" stroke="#4FB3BF" stroke-opacity=".5" stroke-width="3"/>
 <path d="M170 1180 Q540 700 910 1000" fill="none" stroke="#EDE6D8" stroke-width="5" stroke-dasharray="14 12" opacity="${.7-.4*b}"/>
 <path d="M${pl[0]} ${pl[1]} Q${cx} ${cy} ${gd[0]} ${gd[1]}" fill="none" stroke="#F2C230" stroke-width="8" stroke-dasharray="${300*b} 400"/>
 <g transform="translate(${pp[0]} ${pp[1]}) rotate(${-50-30*b}) scale(2.2)"><path d="M0 -14 l3 8 l12 6 v3 l-12 -2 l-1 8 l4 3 v2 l-6 -1 l-6 1 v-2 l4 -3 l-1 -8 l-12 2 v-3 l12 -6Z" fill="#fff" stroke="#1E1B18" stroke-width="1.5"/></g>
 <g transform="translate(${gd[0]} ${gd[1]}) scale(${pin})"><circle r="16" fill="#A63A35" stroke="#1E1B18" stroke-width="4"/><text x="28" y="-24" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="34" fill="#F2C230">GANDER</text><text x="28" y="10" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="22" fill="#EDE6D8">NEWFOUNDLAND</text></g>
 <text x="190" y="1230" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="28" fill="#EDE6D8">NEW YORK</text><text x="860" y="1050" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="28" fill="#EDE6D8" text-anchor="middle">LONDON</text>
 `,540,960,1.05+.25*ease(cl(lt/d)),900)}`;
};
// 11 DIAGRAM: about 90 minutes = one movie
SC[11]=(lt,d,T)=>{
 const f=cl(lt/(d-.3));
 const holes=Array.from({length:12},(_,i)=>`<rect x="${-460+i*80-((lt*120)%80)}" y="-150" width="40" height="28" rx="6" fill="#EDE6D8"/><rect x="${-460+i*80-((lt*120)%80)}" y="122" width="40" height="28" rx="6" fill="#EDE6D8"/>`).join('');
 return `<rect width="${W}" height="${HH}" fill="#EDE6D8"/><rect width="${W}" height="${HH}" fill="#1E1B18" opacity=".06"/>
 <g transform="translate(540 760)"><rect x="-500" y="-170" width="1000" height="340" fill="#1E1B18"/>${holes}<rect x="-420" y="-110" width="840" height="220" rx="10" fill="#2B3256"/>${[0,1,2].map(i=>`<rect x="${-400+i*275}" y="-95" width="250" height="190" rx="8" fill="#3a4376" stroke="#4FB3BF" stroke-width="3"/>`).join('')}<path d="M-20 -40 L40 0 L-20 40Z" fill="#F2C230"/></g>
 <text x="540" y="1100" text-anchor="middle" font-family="Anton,sans-serif" font-size="150" fill="#1E1B18">≈ ${Math.round(f*90)} MIN</text>
 <rect x="190" y="1160" width="700" height="34" rx="17" fill="#fff" stroke="#1E1B18" stroke-width="6"/><rect x="196" y="1166" width="${688*f}" height="22" rx="11" fill="#E0702E"/>
 <text x="540" y="1270" text-anchor="middle" font-family="'Special Elite',monospace" font-size="40" fill="#1E1B18">ONE MOVIE</text>`;
};
// 12 SIDE: plane noses down, altitude falling
SC[12]=(lt,d,T)=>{
 const f=ease(cl(lt/d));const alt=Math.round((35000-f*9000)/100)*100;
 return `<rect width="${W}" height="${HH}" fill="url(#night)"/>${stars(T,120)}
 <g transform="translate(${440+lt*40} ${640+f*360}) rotate(${12*ease(cl(lt/.6))}) scale(1.5)">${sidePlane()}</g>
 <path d="M140 ${520} V1180" stroke="#9fb2c8" stroke-width="6" stroke-dasharray="12 10"/><path d="M120 ${1150} l20 40 l20 -40Z" fill="#F2C230"/>
 <text x="540" y="1250" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="64" fill="#EDE6D8">${alt.toLocaleString('en-US')} FT ↓</text>`;
};
// 13 DIAGRAM: cabin air gauge falls, air dots get denser + fact card
SC[13]=(lt,d,T)=>{
 const f=ease(cl((lt-.2)/(d-.5)));const v=7000-f*5500;const nDots=Math.round(18+f*90);
 const dots=Array.from({length:nDots},(_,i)=>`<circle cx="${(i*197+Math.sin(T*2+i)*14)%1000+40}" cy="${1560+((i*113)%300)+Math.cos(T*2+i)*8}" r="7" fill="#4FB3BF" opacity=".8"/>`).join('');
 return `<rect width="${W}" height="${HH}" fill="#2B3256"/>
 <g transform="translate(540 960) scale(.95)">${gauge(v,'CABIN AIR')}</g>
 <rect x="30" y="1480" width="1020" height="420" rx="20" fill="#1a1f38" stroke="#1E1B18" stroke-width="6"/>${dots}<text x="540" y="1535" text-anchor="middle" font-family="'Special Elite',monospace" font-size="34" fill="#EDE6D8">AIR IN THE CABIN</text>
 ${lt>.5?factCard(lt-.5,'Cabin "altitude" drops as a jet descends.','SOURCE: AIRLINER PRESSURIZATION SCHEDULE',500):''}`;
};
// 14 CU burner: glow and strength rise (world rule)
SC[14]=(lt,d,T)=>{
 const f=ease(cl(lt/d));
 const w=`<rect x="-500" y="-500" width="3000" height="3000" fill="#232a4d"/>`+Array.from({length:60},(_,i)=>`<circle cx="${(i*197)%1200-60}" cy="${(i*131)%1900}" r="6" fill="#4FB3BF" opacity="${(.25+.4*f).toFixed(2)}"/>`).join('')+`<g transform="translate(540 1560) scale(2.5)">${burner({t:T,lean:-20*(1-f),heave:1-f*.7,rate:4,glow:.5+.6*f,eyesHalf:f<.4,headRot:-14*(1-f),lift:f*3,LH:[-90-40*f,-220-60*f],RH:[90+40*f,-220-60*f]})}</g>`;
 const [sx,sy]=shake(T,f>.7?4:0);
 return `<g transform="translate(${sx} ${sy})">${cam(w,540,900,1.0+.06*f,960)}</g><rect width="${W}" height="${HH}" fill="#E0702E" opacity="${(.2*f).toFixed(2)}"/>`;
};
// 15 SIDE cruise: level plane at 35,000, cabin gauge steady; burner icon dim
SC[15]=(lt,d,T)=>{
 return `<rect width="${W}" height="${HH}" fill="url(#night)"/>${stars(T,90)}
 <g transform="translate(${470+lt*24} 640) scale(1.4)">${sidePlane()}</g>
 <text x="540" y="890" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="44" fill="#9fb2c8">STAY AT 35,000 FT</text>
 <g transform="translate(300 1110) scale(.62)">${gauge(7000,'CABIN AIR')}</g>
 <g transform="translate(790 1230) scale(.75)" opacity=".85">${burner({t:T,lean:-36,heave:1.3,rate:4,glow:.35,eyesHalf:true,headRot:-20,LH:[-120,-240],RH:[-90,-200],LF:[-30,0],RF:[20,0]})}</g>
 <text x="790" y="1300" text-anchor="middle" font-family="Anton,sans-serif" font-size="64" fill="#4FB3BF" stroke="#1E1B18" stroke-width="8" paint-order="stroke">WEAK</text>`;
};
// 16 WIDE galley: all four, HUD time flashes; slow push
SC[16]=(lt,d,T)=>{
 const w=galleySet({t:T})+`<g transform="translate(760 ${FLOOR})">${dee({t:T,phone:1,RH:[48,-318],LH:[-60,-150],lean:-3})}</g>`+`<g transform="translate(1290 ${FLOOR})">${fa({t:T,band:1,lean:-6,RH:[-10,-200],LH:[-40,-170]})}</g>`+
  `<g transform="translate(330 ${FLOOR})">${nia({t:T,expr:'worried',head:4})}</g>`+heroAt(470,FLOOR,1.0,stand({expr:'focused'}),T,true);
 const out=`<g transform="translate(540 600)"><rect x="-400" y="-60" width="800" height="120" rx="14" fill="#1a1f38" stroke="#1E1B18" stroke-width="6"/><text y="20" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="48" fill="#EDE6D8">LONDON · 5:48 AWAY</text></g>`;
 return cam(w,800,FLOOR-300,1.0+.08*lt/d,1020)+out;
};
// 17 ECU thumb over CKPT
SC[17]=(lt,d,T)=>{
 const z=1+.06*lt/d;const hov=Math.sin(T*5)*6;const gl=.5+.5*Math.sin(T*8);
 return `<rect width="${W}" height="${HH}" fill="#2f3450"/><g transform="translate(540 960) scale(${z}) translate(-540 -960)">
 <rect x="200" y="420" width="680" height="1080" rx="40" fill="#4a5070" stroke="#1E1B18" stroke-width="14"/>
 ${['CKPT','ALL','AFT','PA'].map((b,i)=>`<rect x="270" y="${500+i*240}" width="540" height="170" rx="22" fill="${b=='CKPT'?'#F2C230':'#2a2f45'}" stroke="#1E1B18" stroke-width="10"/><text x="540" y="${610+i*240}" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="90" fill="${b=='CKPT'?'#1E1B18':'#ddd'}">${b}</text>`).join('')}
 <rect x="270" y="500" width="540" height="170" rx="22" fill="#fff" opacity="${(gl*.25).toFixed(2)}"/>
 <g transform="translate(720 ${560+hov})"><path d="M-60 -30 Q-80 -120 0 -130 Q90 -130 90 -20 L110 260 Q20 300 -70 260Z" fill="#F5F3EE" stroke="#1E1B18" stroke-width="10"/><path d="M-20 -110 q40 -10 70 10" fill="none" stroke="#c9c3b6" stroke-width="8"/><rect x="-80" y="200" width="200" height="200" fill="#24345e" stroke="#1E1B18" stroke-width="10"/></g></g>`;
};
// 18 CHOICE: CALL (brick) over WAIT (teal), comment ask inside the card; video ends here
SC[18]=(lt,d,T)=>{
 const a=ease(cl(lt/.3)),b=ease(cl((lt-.15)/.3)),c=ease(cl((lt-.5)/.3));
 const half=(y,col,dir,word,icon,k)=>`<g transform="translate(${(1-k)*dir*1100} 0)"><rect x="0" y="${y}" width="1080" height="660" fill="${col}"/><rect x="0" y="${y}" width="1080" height="660" filter="url(#paper)" opacity=".25"/><g transform="translate(540 ${y+300})">${icon}<text x="0" y="220" text-anchor="middle" font-family="Anton,sans-serif" font-size="150" fill="#fff" stroke="#1E1B18" stroke-width="14" paint-order="stroke">${word}</text></g></g>`;
 const phone=`<g transform="translate(0 -70) rotate(-25)"><rect x="-150" y="-40" width="300" height="80" rx="34" fill="#EDE6D8" stroke="#1E1B18" stroke-width="10"/><rect x="-170" y="-60" width="80" height="130" rx="26" fill="#EDE6D8" stroke="#1E1B18" stroke-width="10"/><rect x="90" y="-60" width="80" height="130" rx="26" fill="#EDE6D8" stroke="#1E1B18" stroke-width="10"/></g>`;
 const clock=`<g transform="translate(0 -70)"><circle r="120" fill="#EDE6D8" stroke="#1E1B18" stroke-width="10"/><path d="M0 0 V-80 M0 0 L56 30" stroke="#1E1B18" stroke-width="14" stroke-linecap="round"/><circle r="12" fill="#1E1B18"/></g>`;
 const top=230;
 return `<rect width="${W}" height="${HH}" fill="#1E1B18"/><text x="540" y="170" text-anchor="middle" font-family="Anton,sans-serif" font-size="100" fill="#fff" stroke="#1E1B18" stroke-width="10" paint-order="stroke" opacity="${a}">CALL OR WAIT?</text>
 ${half(top,'#A63A35',-1,'CALL',phone,a)}${half(top+660,'#4FB3BF',1,'WAIT',clock,b)}
 <path d="M0 ${top+660} H1080" stroke="#1E1B18" stroke-width="16"/><g transform="translate(540 ${top+660})"><circle r="56" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/><text y="20" text-anchor="middle" font-family="Anton,sans-serif" font-size="56" fill="#1E1B18">OR</text></g>
 <g transform="translate(540 1720) scale(${.9+.1*c})" opacity="${c}"><rect x="-500" y="-90" width="1000" height="150" rx="14" fill="#EDE6D8" stroke="#1E1B18" stroke-width="8"/><text x="0" y="18" text-anchor="middle" font-family="Anton,sans-serif" font-size="96" fill="#1E1B18">COMMENT <tspan fill="#A63A35">CALL</tspan> OR <tspan fill="#2a8c97">WAIT</tspan></text></g>`;
};

// ===== EP2 overlays =====
function hud(T){
 const show=cl(T/0.4);
 const s5=TIM.find(x=>x[0]==5)[1];const k=Math.min(4,Math.floor(cl((T-s5-.15)/1.2)*4.999));const timeLeft=T<s5?'5:52':`5:${52-k}`;
 const tFlash=(T>s5+1.2&&T<s5+3)||(T>47.2&&T<49.9)?(.5+.5*Math.sin(T*14)):0;
 const s8=TIM.find(x=>x[0]==8)[1];const altFlash=(T>39.4&&T<42)?(.5+.5*Math.sin(T*12)):0;
 const burnFlash=(T>42.05&&T<44.3)?(.5+.5*Math.sin(T*14)):0;
 const row=(y,icon,label,val,col,flash)=>`<g transform="translate(0 ${y})"><rect x="0" y="0" width="330" height="58" rx="10" fill="#EDE6D8" fill-opacity=".92" stroke="#1E1B18" stroke-width="4"/>${flash?`<rect x="0" y="0" width="330" height="58" rx="10" fill="${col}" opacity="${(flash*.45).toFixed(2)}"/>`:''}${icon}<text x="64" y="23" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="15" fill="#5b544c">${label}</text><text x="64" y="48" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="25" fill="#1E1B18">${val}</text></g>`;
 const iPlane=`<path d="M18 30 l30 -10 l-4 -4 l-14 2 l-6 -8 h-4 l3 10 l-9 3 l-3 -3 h-3 l2 6 l-2 6 h3 l3 -3 l9 3 l-3 10 h4 l6 -8 l14 2 l4 -4Z" fill="#1E1B18"/>`;
 const iGauge=`<circle cx="32" cy="29" r="17" fill="#4FB3BF" stroke="#1E1B18" stroke-width="3"/><path d="M32 29 L42 18" stroke="#1E1B18" stroke-width="3.5" stroke-linecap="round"/>`;
 const iO2=`<rect x="20" y="10" width="24" height="36" rx="10" fill="#F2C230" stroke="#1E1B18" stroke-width="3"/><path d="M32 10 v-4" stroke="#1E1B18" stroke-width="3"/>`;
 const iFire=`<path d="M32 48 q-15 -4 -13 -18 q2 -9 9 -15 q0 9 6 10 q-2 -10 4 -18 q12 12 10 26 q-2 14 -16 15Z" fill="#E0702E" stroke="#1E1B18" stroke-width="3"/>`;
 let chip='';if(T>=s8+.8){const sl=Math.max(0,420-Math.floor(T-s8));const a=ease(cl((T-s8-.8)/.3));chip=`<g transform="translate(0 264)" opacity="${a}"><rect x="0" y="0" width="230" height="50" rx="10" fill="#A63A35" stroke="#1E1B18" stroke-width="4"/><text x="16" y="34" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="25" fill="#fff">38: ${Math.floor(sl/60)}:${String(sl%60).padStart(2,'0')}</text></g>`}
 return `<g transform="translate(${-380*(1-ease(show))+36} 150)" opacity="${show}">${row(0,iPlane,'TIME TO LAND',timeLeft,'#F2C230',tFlash)}${row(66,iGauge,'CABIN AIR','7,000 FT','#4FB3BF',altFlash)}${row(132,iO2,'OXYGEN','15:00 · UNUSED','#4FB3BF',0)}${row(198,iFire,'BURNERS','1','#F2C230',burnFlash)}${chip}</g>`;
}
function cornerTag(T){if(T>6.3)return '';const a=T<5.8?1:1-(T-5.8)/.5;
 return `<g transform="translate(1044 150)" opacity="${a.toFixed(2)}"><rect x="-400" y="0" width="400" height="96" rx="12" fill="#1E1B18" fill-opacity=".85" stroke="#EDE6D8" stroke-width="3"/><text x="-200" y="38" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-weight="600" font-size="26" fill="#EDE6D8">EP. 2</text><text x="-200" y="78" text-anchor="middle" font-family="Anton,sans-serif" font-size="34" fill="#F2C230">YOU CHOSE: HIDE</text></g>`}

function frame(T){
 const cur=TIM.find(([n,s,d])=>T>=s&&T<s+d)||TIM[TIM.length-1];const [n,s,d]=cur;const lt=T-s;
 let body=SC[n](lt,d,T);
 const cutFlash=lt<.07&&n>1?`<rect width="${W}" height="${HH}" fill="#000" opacity="${(1-lt/.07)*.5}"/>`:'';
 const noHud=(n==5||n==6||n==10||n==11||n==12||n==13||n==15||n>=17);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HH}" width="${W}" height="${HH}"><defs>${DEFS}</defs>${body}
 ${n<18&&n!=3&&n!=11&&n!=17?`<rect width="${W}" height="${HH}" fill="url(#vig)"/>`:''}
 <rect width="${W}" height="${HH}" filter="url(#paper)" style="mix-blend-mode:multiply" opacity=".35"/>
 ${noHud?'':hud(T)}${cornerTag(T)}${captions(T)}${cutFlash}</svg>`;
}
window.DUR=DUR;window.render=t=>{document.getElementById('st').innerHTML=frame(t)};
