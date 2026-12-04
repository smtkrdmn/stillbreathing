// ===== full-video frame dispatcher (loaded after common.js and the shots_*.js files) =====
const FR=TRACK.frames,F0=TRACK.f0;const SHOT={};
function sceneAt(t){let lo=0,hi=SC.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(SC[m].g0<=t+1e-6)lo=m;else hi=m-1}return SC[lo]}
function prevScene(sc){const i=SC.indexOf(sc);return i>0?SC[i-1]:sc}
const GV={green:.86,amber:.80,red:.765,red_edge:.745};
function gaugeLayer(t){const sc=sceneAt(t);const g=sc.hud&&sc.hud.tip_gauge;if(!g||g==='off')return '';
 // value eases from the last different value over 1.2 s
 let i=SC.indexOf(sc),j=i;while(j>0&&SC[j-1].hud.tip_gauge===g)j--;const from=j>0&&GV[SC[j-1].hud.tip_gauge]?GV[SC[j-1].hud.tip_gauge]:GV[g];
 const a=ease(cl((t-SC[j].g0)/1.2));const v=lerp(from,GV[g],a)-.003*Math.sin(t*1.3);const alarm=g.startsWith('red')&&Math.sin(t*6)>0;
 return tipGauge(40,36,1,v,1,'')+(alarm?`<rect x="40" y="36" width="230" height="112" rx="10" fill="none" stroke="#C8463A" stroke-width="6"/>`:'')}
function dayStamp(t){const sc=sceneAt(t);const st=sc.hud&&sc.hud.stamp;if(!st)return '';let j=SC.indexOf(sc);while(j>0&&SC[j-1].hud.stamp===st)j--;
 const a=t-SC[j].g0,first=j>0&&SC[j-1].hud.stamp!==st;const big=first?1-ease(cl((a-1.3)/.5)):0;
 const x=lerp(1690,960,big),y=lerp(60,420,big),s=lerp(1,2.6,big);const txt=st.replace(/(\d\d):(\d\d)$/,(m,h,mm)=>`${(+h%12)||12}:${mm} ${+h<12?'AM':'PM'}`);
 return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-190" y="-34" width="380" height="68" rx="10" fill="#1E1B18" opacity=".88"/><text x="0" y="13" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="34" fill="${IK.teal}">${txt}</text></g>`}
function placeholder(sc,lt){return `<rect width="1920" height="1080" fill="#2C3A47"/><text x="960" y="480" text-anchor="middle" font-family="Anton" font-size="60" fill="#EDE6D8">${sc.id} · ${sc.shot}</text><text x="960" y="560" text-anchor="middle" font-family="Special Elite" font-size="36" fill="#EDE6D8">${(sc.nar||'').replace(/&/g,'&amp;')}</text>`}
function frame(t){const i=Math.round(t*TRACK.fps)-F0;const fr=FR[Math.max(0,Math.min(FR.length-1,i))];const sc=sceneAt(t);const lt=t-sc.g0;
 const fn=(fr.shot&&SHOT[fr.shot])||SHOT[sc.id];const body=fn?fn(fr,t,lt,sc,fr.s0!=null?t-fr.s0:lt):placeholder(sc,lt);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs>${DEFS(t)}${VIG(.5,.5,.5)}<linearGradient id="uwG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d7896"/><stop offset=".5" stop-color="#123b52"/><stop offset="1" stop-color="#061520"/></linearGradient>
 <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdefff" stop-opacity=".35"/><stop offset="1" stop-color="#cdefff" stop-opacity="0"/></linearGradient></defs>
 ${body}${gaugeLayer(t)}${dayStamp(t)}${typeof ledgerHUD==='function'?ledgerHUD(t,sc):''}${OVER(t,1)}${caption(t)}</svg>`}
const DUR=TL.dur;window.DUR=DUR;window.render=t=>{document.getElementById('st').innerHTML=frame(t)};
