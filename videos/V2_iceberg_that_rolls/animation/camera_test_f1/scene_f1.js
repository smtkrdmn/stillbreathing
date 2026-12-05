// ===== V2 F1 fly-through test: cards drawn in card-local feet, placed by the three.js track =====
const NS='vector-effect="non-scaling-stroke"';
const IK={ink:'#1E1B18',ice:'#F4F8FA',iceS:'#CFE3EC',iceD:'#A9C9D8',glowT:'#9ADBEE',glowB:'#1D5F86',seaT:'#24506A',seaB:'#0A1A26',fog:'#E3EAEE',yel:'#F2C230'};
const M=m=>m?`matrix(${m.join(' ')})`:'';
// --- cards ---
function cardFarSky(){return `<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f7a8b"/><stop offset=".55" stop-color="#a9bcc6"/><stop offset=".9" stop-color="#e9cf9f"/><stop offset="1" stop-color="#f3d7a6"/></linearGradient>
<radialGradient id="sunG"><stop offset="0" stop-color="#fff3d1"/><stop offset=".08" stop-color="#ffe2a3"/><stop offset=".3" stop-color="#f2b66d" stop-opacity=".55"/><stop offset="1" stop-color="#e59a55" stop-opacity="0"/></radialGradient></defs>
<rect width="120000" height="8000" fill="url(#skyG)"/><circle cx="58300" cy="7760" r="1400" fill="url(#sunG)"/><circle cx="58300" cy="7760" r="55" fill="#fff1cc"/>`}
function cardFarSea(){return `<defs><linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5a72"/><stop offset=".02" stop-color="#1c4257"/><stop offset=".2" stop-color="#0d2433"/><stop offset="1" stop-color="#060f16"/></linearGradient></defs><rect width="120000" height="30000" fill="url(#seaG)"/><rect width="120000" height="10" fill="#d9c7a0" opacity=".55"/>`}
function bergShape(cx,base,w,h,seed){const R=rng(seed);let d=`M${cx-w/2} ${base}`;const n=6;for(let i=0;i<=n;i++){const x=cx-w/2+w*i/n,y=base-h*(0.55+0.45*Math.sin(Math.PI*i/n))-R()*h*.15;d+=` L${x.toFixed(0)} ${y.toFixed(0)}`}return d+` L${cx+w/2} ${base}Z`}
function cardFarBergs(){const B=[[4200,320,90],[5300,180,50],[6900,520,140],[8300,260,70],[2600,220,60],[9600,400,110]];
 return B.map(([x,w,h],i)=>`<path d="${bergShape(x,260,w,h,30+i)}" fill="#dfe8ec" stroke="#8aa1ad" stroke-width="2" ${NS}/><path d="${bergShape(x,260,w*.9,-h*1.6,50+i)}" fill="#3f7d9c" opacity=".35"/>`).join('')+`<rect y="250" width="12000" height="20" fill="#e6eef1" opacity=".5"/>`}
function fogCard(w,h,seed,op){const R=rng(seed);let o=`<defs><radialGradient id="fg${seed}"><stop offset="0" stop-color="${IK.fog}" stop-opacity="${op}"/><stop offset="1" stop-color="${IK.fog}" stop-opacity="0"/></radialGradient></defs>`;
 for(let i=0;i<14;i++){const x=R()*w,y=h*.35+R()*h*.4,rx=w*(.06+R()*.1),ry=h*(.18+R()*.25);o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="url(#fg${seed})"/>`}return o}
const BERG='M80 24 L120 20 L190 22 L260 19 L330 21 L400 20 L440 24 L452 60 L456 82 L444 90 L452 98 L480 140 L494 190 L480 260 L440 330 L380 410 L300 440 L220 432 L150 400 L90 330 L40 250 L28 180 L46 120 L68 98 L58 90 L66 82 L70 60Z';
function cardBerg(t){const R=rng(7);
 const facets=['M60 130 L120 210 L90 320','M150 110 L230 230 L200 400','M300 120 L360 240 L320 420','M420 130 L470 220 L430 320','M250 250 L290 330'].map(p=>`<path d="${p}" fill="none" stroke="#d6f2fa" stroke-width="5" opacity=".5" ${NS}/>`).join('');
 const shade=Array.from({length:16},(_,i)=>{const x=90+i*22+R()*8;return `<path d="M${x} 28 L${x+3+R()*4} ${70+R()*14}" stroke="${IK.iceD}" stroke-width="3" opacity=".7" ${NS}/>`}).join('');
 return `<defs><clipPath id="bA"><rect x="-10" y="-10" width="540" height="100"/></clipPath><clipPath id="bB"><rect x="-10" y="90" width="540" height="400"/></clipPath>
 <linearGradient id="bG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${IK.glowT}"/><stop offset=".45" stop-color="#3E93BB"/><stop offset="1" stop-color="${IK.glowB}"/></linearGradient>
 <linearGradient id="bI" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="${IK.ice}"/><stop offset="1" stop-color="${IK.iceS}"/></linearGradient></defs>
 <g clip-path="url(#bB)"><path d="${BERG}" fill="url(#bG)"/>${facets}<path d="${BERG}" fill="none" stroke="${IK.ink}" stroke-width="7" ${NS}/></g>
 <g clip-path="url(#bA)"><path d="${BERG}" fill="url(#bI)"/>${shade}<path d="M66 72 Q260 66 452 74 L456 90 L58 90Z" fill="${IK.iceS}" opacity=".8"/>
 <path d="M80 24 L120 20 L190 22 L260 19 L330 21 L400 20 L440 24 L438 28 L80 28Z" fill="#ffffff"/>
 <path d="M318 21 q12 -2.5 24 0 q-12 2 -24 0Z" fill="#8FD0E2" stroke="${IK.ink}" stroke-width="2.5" ${NS}/>
 <path d="M200 21 l3 4 l-2 3 l4 5" fill="none" stroke="${IK.ink}" stroke-width="3" ${NS}/>
 <path d="${BERG}" fill="none" stroke="${IK.ink}" stroke-width="7" ${NS}/></g>
 <g display="none" transform="translate(298 19)"><rect x="-1.2" y="-2.2" width="2.4" height="2.2" fill="${IK.yel}" stroke="${IK.ink}" stroke-width="2" ${NS}/><path d="M0 -2.2 V-5" stroke="${IK.ink}" stroke-width="2" ${NS}/><circle cx="0" cy="-5.2" r=".35" fill="#e0442f" opacity="${(t*2%1)<.5?1:.25}"/></g>`}
function cardSnow(){return `<path d="M0 3 Q8 1 16 1.6 Q26 .4 34 1.2 Q46 .2 60 2.2 V3Z" fill="#ffffff" stroke="${IK.ink}" stroke-width="4" ${NS}/>`}
function cardWaterNear(t,fr){return `<rect width="8000" height="2000" fill="#123a52" opacity=".28"/>${fr.camUnder?'':surfLine(8000,t,0)}`}
function cardSurfNear(t,fr){const a=fr.camUnder?1:Math.max(0,1-fr.camY/25);return `<rect width="12000" height="2500" fill="#0d2a3c" opacity=".22"/><g opacity="${a.toFixed(2)}">${surfLine(12000,t,1)}</g>`}
function surfLine(w,t,k){let d=`M${-40+((t*12+k*7)%40)} 0`;for(let x=0;x<w+80;x+=40)d+=' q10 -1.6 20 0 q10 1.6 20 0';return `<path d="${d}" fill="none" stroke="#dff3f8" stroke-width="5" ${NS}/><path d="${d}" fill="none" stroke="#dff3f8" stroke-width="2" opacity=".4" transform="translate(0 2.5)" ${NS}/>`}
function cardSpecks(t){const R=rng(91);let o='';for(let i=0;i<260;i++){const x=R()*3000,y=20+R()*680,r=.6+R()*1.6;o+=`<circle cx="${x.toFixed(0)}" cy="${(y+Math.sin(t*.8+i)*3).toFixed(1)}" r="${r.toFixed(2)}" fill="#cfefff" opacity="${(.25+R()*.4).toFixed(2)}"/>`}return o}
// --- characters ---
const LENA_COL=[[C.red,'#3F6E5A'],[C.redL,'#4F846C'],[C.redD,'#2E5243'],[C.redM,'#36604E'],['#4D5058','#E2D3B0'],['#5A5D66','#D4C29B'],['#3C3F46','#B9A57D'],['#9EA1A8','#fff8e6'],['#6A6D75','#efe4c8'],['#8A5232','#B9783F']];
function recolor(s,map){for(const [a,b] of map)s=s.split(a).join(b);return s}
function phone(x,y,sc){return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(-12)"><rect x="-9" y="-16" width="18" height="30" rx="3" fill="#2a2d33" stroke="${C.ink}" stroke-width="3"/><rect x="-6" y="-12" width="12" height="20" rx="1" fill="#8fb6c8"/></g>`}
function chars(fr,t){const out=[];const H=fr.C.hero,Lc=fr.C.lena;if(H.pxH<3)return '';
 const scH=H.pxH/342,scL=Lc.pxH/342;
 const snap=t>1.1&&t<1.6;const smile=t<2.6;
 const heroP={RH:[198,74],LH:[60,226],expr:snap?'smile':smile?'smile':'calm',head:-4};
 const lenaP={LH:[50,230],RH:[150,230],expr:smile?'smile':'calm',head:6};
 // Lena (right, slightly smaller), drawn first; her raised left arm is the wave in the photo
 let lena=hero(Lc.x,Lc.y-(348-244)*scL,scL,lenaP,t+1.1,{shadow:1});lena=recolor(lena,LENA_COL);
 lena+=`<g transform="translate(${Lc.x} ${Lc.y-(348-66)*scL}) scale(${scL})"><circle cx="0" cy="-66" r="13" fill="#E2D3B0" stroke="${C.ink}" stroke-width="3"/></g>`;
 const hx=H.x,hy=H.y-(348-244)*scH;
 const hro=hero(hx,hy,scH,heroP,t,{shadow:1});
 const ph=phone(hx+(198-100)*scH,hy+(74-244)*scH-14*scH,scH);
 return lena+hro+ph}
// --- frame ---
function stage(fr,t){const L=fr.L,u=fr.camUnder;const g=(k,inner)=>L[k]?`<g transform="${M(L[k])}">${inner}</g>`:'';
 const skyM=L.farSea?[...L.farSea]:null; // sky card shares far-sea depth; its local origin is 8000 ft above the horizon
 const sky=skyM?`<g transform="${M(skyM)} translate(0 -8000)">${cardFarSky()}</g>`:'';
 const bg=u?`<rect width="1920" height="1080" fill="url(#uwG)"/>`:sky;
 return `<defs>${DEFS(t)}${VIG(.5,.5,.5)}<linearGradient id="uwG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d7896"/><stop offset=".5" stop-color="#123b52"/><stop offset="1" stop-color="#061520"/></linearGradient>
 <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdefff" stop-opacity=".35"/><stop offset="1" stop-color="#cdefff" stop-opacity="0"/></linearGradient></defs>
 <rect width="1920" height="1080" fill="#0a1a26"/>${bg}
 ${u?'':g('farSea',cardFarSea())}${u?'':g('farBergs',cardFarBergs())}${u?'':g('fogBack',fogCard(6000,260,3,.75))}
 ${g('berg',cardBerg(t))}${chars(fr,t)}${g('snowFront',cardSnow())}
 ${g('specks',cardSpecks(t))}${g('waterNear',cardWaterNear(t,fr))}${g('fogNear',fogCard(1800,140,9,.85))}${g('surfNear',cardSurfNear(t,fr))}
 ${u?Array.from({length:5},(_,i)=>`<path d="M${300+i*330+Math.sin(t*.6+i)*40} -20 l${160+i*10} 1120 l${-90} 0Z" fill="url(#ray)" opacity=".5"/>`).join(''):''}`}
function bubbles(t){const a=(t-6.55)/1.1;if(a<0||a>1)return '';const R=rng(5);let o='';for(let i=0;i<60;i++){const x=R()*1920,y0=900+R()*400,s=4+R()*14,v=500+R()*700;const y=y0-a*v;o+=`<circle cx="${(x+Math.sin(a*6+i)*20).toFixed(0)}" cy="${y.toFixed(0)}" r="${s.toFixed(1)}" fill="none" stroke="#e8fbff" stroke-width="2.5" opacity="${(1-a).toFixed(2)}"/>`}return o}
function flash(t){const a=t-1.2;if(a<0||a>.5)return '';return `<rect width="1920" height="1080" fill="#fff" opacity="${(.85*(1-a/.5)).toFixed(2)}"/>`}
function photoCard(t){const a=t-1.45;if(a<0||a>2.6)return '';const ap=ease(Math.min(1,a/.35)),out=ease(Math.max(0,(a-2.0)/.6));
 return `<g transform="translate(${1500+out*40} ${720-ap*20}) rotate(${4-ap*2})" opacity="${(ap*(1-out)).toFixed(2)}"><rect width="330" height="250" fill="#EDE6D8" stroke="${C.ink}" stroke-width="5"/><rect x="18" y="18" width="294" height="176" fill="#b9cad3"/><rect x="18" y="140" width="294" height="54" fill="#ffffff"/>
 ${hero(120,146,.33,{RH:[198,74],expr:'smile'},t,{})}${recolor(hero(205,150,.31,{expr:'smile'},t,{}),LENA_COL)}
 <text x="22" y="230" font-family="Special Elite" font-size="22" fill="${C.ink}">DAY 1 — 10:52</text></g>`}
function factCard(t){const a=(t-9.4)/.4;if(a<0)return '';return tag(1180,820,'90% UNDER WATER',Math.min(1,a),{src:'SOURCE: USGS',w:600})}
function frameF1(t){const i=Math.min(TRACK.frames.length-1,Math.round(t*TRACK.fps));const fr=TRACK.frames[i];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">${stage(fr,t)}${bubbles(t)}${flash(t)}${photoCard(t)}${factCard(t)}${OVER(t,1)}${t<.25?`<rect width="1920" height="1080" fill="#000" opacity="${1-t/.25}"/>`:''}</svg>`}
window.DUR=TRACK.dur;window.render=t=>{document.getElementById('st').innerHTML=frameF1(t)};render(0);
