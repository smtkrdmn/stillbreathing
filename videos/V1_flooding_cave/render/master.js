// ---------- master: one frame = one scene function (SCN[i]) or a labelled placeholder ----------
function placeholder(i,t,lt,d){const s=TL[i];return {b:`<rect width="1920" height="1080" fill="#22282e"/><rect x="80" y="80" width="1760" height="700" rx="20" fill="none" stroke="#F2C230" stroke-width="6" stroke-dasharray="30 20"/>
 <text x="140" y="190" font-family="IBM Plex Mono" font-weight="600" font-size="44" fill="#F2C230">TODO ${s.id} · ${s.shot} · ${s.set}</text>
 <text x="140" y="270" font-family="Special Elite" font-size="38" fill="#EDE6D8">${(s.narration||'').replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>
 <rect x="140" y="700" width="${1640*cl(lt/d)}" height="12" fill="#4FB3BF"/>`,noOver:1}}
function frame(t){let i=TL.findIndex(s=>t<s.start+s.dur);if(i<0)i=TL.length-1;const lt=t-TL[i].start,d=TL[i].dur;
 const r=SCN[i]?SCN[i](t,lt,d):placeholder(i,t,lt,d);let cap=caption(i,lt);
 if(r.full){return r.full.replace(/<\/svg>$/,cap+'</svg>')}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs>${DEFS(t)}${VIG(.5,.5,.55)}</defs><rect width="1920" height="1080" fill="#0f1316"/>${r.b}${r.noOver?'':OVER(t,1)}${r.noHud?'':HUD(i,lt)}${cap}${t<.3?`<rect width="1920" height="1080" fill="#000" opacity="${1-t/.3}"/>`:''}</svg>`;
}
const DUR=TL[TL.length-1].start+TL[TL.length-1].dur;
window.DUR=DUR;window.render=t=>{document.getElementById('st').innerHTML=frame(t)};render(0);
