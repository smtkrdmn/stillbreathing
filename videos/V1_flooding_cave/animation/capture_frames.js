const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file:///tmp/claude-0/s/anim/anim.html');await p.waitForTimeout(2500);
const errs=[];p.on('pageerror',e=>errs.push(e.message));
const only=process.argv[2];const dur=await p.evaluate(()=>window.DUR);const fps=30;
const ts=only?only.split(',').map(Number):Array.from({length:Math.ceil(dur*fps)},(_,i)=>i/fps);
let i=0;for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:only?`chk_${t}.png`:`f/${String(i).padStart(5,'0')}.png`});i++}
console.log('frames',i,'errs',errs);await b.close()})();
