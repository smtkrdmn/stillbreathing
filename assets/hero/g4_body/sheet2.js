const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:700},deviceScaleFactor:1});
const js=['lib_a.js','lib_b.js','g4.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n');
await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet"></head><body style="margin:0"><div id=o></div><script>${js}
const fig=(x,inner,lab)=>'<g transform="translate('+x+' 150) scale(1.35)">'+inner+'</g><text x="'+(x+135)+'" y="680" text-anchor="middle" font-family="Anton" font-size="26" fill="#1E1B18">'+lab+'</text>';
let s='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="700"><defs>'+PAINT_DEFS+'<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FB0B8"/><stop offset="1" stop-color="#E8D3B0"/></linearGradient><filter id="pap"><feTurbulence type="fractalNoise" baseFrequency=".8 .2" numOctaves="3" seed="5"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .45  0 0 0 .12 0"/></filter></defs>';
s+='<rect width="1600" height="700" fill="#EDE6D8"/><rect x="390" width="1210" height="640" fill="url(#sk)"/><path d="M390 470 Q700 430 1000 455 T1600 440 V640 H390Z" fill="#7FA7B5" opacity=".55"/><rect x="390" y="610" width="1210" height="30" fill="#BFD0D6"/><rect width="1600" height="700" filter="url(#pap)"/>';
s+='<path d="M0 620 H1600" stroke="#1E1B18" stroke-width="4"/>';
s+=fig(70,heroG4({expr:'calm'},0),'G4.1 · FLAT FILL');
s+=fig(460,heroG4P({expr:'calm'},0),'G4.1 · HAND-PAINTED');
s+=fig(780,heroG4P(Object.assign(walkP4(1.2),{expr:'determined'}),0),'WALK');
s+=fig(1080,heroG4P({expr:'worried',RH:[222,170]},0),'REACH');
s+=fig(1340,heroG4P({expr:'shock',LH:[25,88],RH:[175,88]},0),'ARMS UP');
s+='</svg>';document.getElementById('o').innerHTML=s;</script></body></html>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:'g4_paint.png'});
await p.screenshot({path:'g4_paint_zoom.png',clip:{x:430,y:150,width:420,height:500}});await b.close()})();
