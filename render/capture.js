// usage: [VIEWPORT=1080x1920] node cap.js html outdir [startFrame endFrame] | node cap.js html outdir --check t1,t2
const {chromium}=require('playwright');(async()=>{const [html,out,a,b]=process.argv.slice(2);const br=await chromium.launch();const [VW,VH]=(process.env.VIEWPORT||'1920x1080').split('x').map(Number);const p=await br.newPage({viewport:{width:VW,height:VH}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+html);await p.waitForTimeout(3000);const dur=await p.evaluate(()=>window.DUR);const fps=30;
let ts,names;if(a==='--check'){ts=b.split(',').map(Number);names=ts.map(t=>`${out}/chk_${t}.png`)}else{const s=+(a||0),e=Math.min(+(b||1e9),Math.ceil(dur*fps));ts=[];names=[];for(let i=s;i<e;i++){ts.push(i/fps);names.push(`${out}/${String(i).padStart(5,'0')}.png`)}}
for(let k=0;k<ts.length;k++){await p.evaluate(t=>render(t),ts[k]);await p.screenshot({path:names[k]})}
console.log('frames',ts.length,'dur',dur,'errs',errs.slice(0,5));await br.close()})();
