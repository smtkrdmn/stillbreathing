// ---------- Ledger HUD (Visual Bible 2.6): top-left strip, ticks and flashes on change ----------
const HUD_FROM='b02_s024';
function hudIcon(k){
 if(k==='co2')return `<g><circle cx="-6" cy="2" r="13" fill="#4FB3BF" stroke="${C.ink}" stroke-width="3"/><circle cx="8" cy="-6" r="10" fill="#7fcfd8" stroke="${C.ink}" stroke-width="3"/><text x="0" y="24" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="13" fill="${C.ink}">CO2</text></g>`;
 if(k==='light_h')return `<g transform="translate(0 2)"><rect x="-14" y="-12" width="28" height="22" rx="5" fill="#4b5058" stroke="${C.ink}" stroke-width="3"/><circle cx="0" cy="-1" r="7" fill="#ffe9b0" stroke="${C.ink}" stroke-width="2.5"/></g>`;
 if(k==='food_bars')return `<g><rect x="-18" y="-9" width="36" height="18" rx="3" fill="#d9a441" stroke="${C.ink}" stroke-width="3"/><rect x="-9" y="-5" width="18" height="10" fill="#7a3b26"/></g>`;
 if(k==='blanket')return `<g><rect x="-16" y="-12" width="32" height="24" rx="4" fill="#c9cdd2" stroke="${C.ink}" stroke-width="3"/><path d="M-12 -6 l8 6 l6 -5 l8 8" stroke="#fff" stroke-width="3" fill="none"/></g>`;
 if(k==='sump_ft')return `<g><path d="M-16 6 q8 -10 16 0 t16 0" stroke="#4FB3BF" stroke-width="4" fill="none"/><path d="M-16 -6 h32" stroke="${C.ink}" stroke-width="4"/></g>`;
 return '';
}
const HUD_FMT={co2:v=>`${v}%`,light_h:v=>`${v}H`,food_bars:v=>`${v}`,blanket:v=>`${v}`,sump_ft:v=>`${v} FT`};
function HUD(i,lt){
 if(i<IDX[HUD_FROM])return '';
 const h=TL[i].hud||{};const L=h.ledger||{};const P=(TL[i-1]&&TL[i-1].hud&&TL[i-1].hud.ledger)||L;
 const keys=['co2','light_h','food_bars','blanket','sump_ft'].filter(k=>k in L&&!(k==='sump_ft'&&!L[k]));
 let x=0,o='';
 keys.forEach(k=>{const ch=P[k]!==undefined&&P[k]!==L[k];const f=ch?Math.max(0,1-lt/1.2):0;const loss=ch&&L[k]<P[k];
  const w=k==='co2'?138:118;o+=`<g transform="translate(${x} 0)"><rect x="0" y="0" width="${w}" height="56" rx="9" fill="#EDE6D8" stroke="${C.ink}" stroke-width="4"/>${f>0?`<rect x="0" y="0" width="${w}" height="56" rx="9" fill="${loss?'#F2C230':'#4FB3BF'}" opacity="${f*.8}"/>`:''}<g transform="translate(30 28) scale(${1+.25*f})">${hudIcon(k)}</g><text x="58" y="39" font-family="IBM Plex Mono" font-weight="600" font-size="27" fill="${C.ink}">${HUD_FMT[k](ch&&lt<.35?P[k]:L[k])}</text></g>`;x+=w+10});
 if(h.stamp){o+=`<g transform="translate(${x} 0)"><rect width="150" height="56" rx="9" fill="#1E1B18" opacity=".85"/><text x="75" y="38" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="27" fill="#4FB3BF">${h.stamp}</text></g>`}
 const a=i===IDX[HUD_FROM]?ease(lt/.4):1;
 return `<g transform="translate(40 ${36-(1-a)*80})" opacity="${a}">${o}</g>`;
}
