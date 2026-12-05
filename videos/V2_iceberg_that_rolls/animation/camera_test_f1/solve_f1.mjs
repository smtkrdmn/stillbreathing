// F1 camera solver. three.js is used only for math: camera path + projection of layers and characters.
// Output: track_f1.json, one entry per frame (30 fps): affine 2D matrix per layer card, screen pose per character.
import * as THREE from 'three';
import fs from 'fs';
const FPS=30, W=1920, H=1080, DUR=11.0;
// ---- world (units: feet; y up, waterline y=0; berg front face at z=0) ----
// cards: world rect (x0 left, yTop, w, h) at depth z. Drawn in the page in card-local units (1 unit = 1 ft, y down).
const CARDS={
 farSea:  {x0:-60000,yTop:0,  w:120000,h:30000,z:-9000},
 farBergs:{x0:-6000, yTop:260,w:12000, h:900,  z:-4000},
 fogBack: {x0:-3000, yTop:160,w:6000,  h:260,  z:-1300},
 berg:    {x0:-260,  yTop:90, w:520,   h:470,  z:0},
 snowFront:{x0:-30,  yTop:70.8,w:60,    h:3,    z:14},
 waterNear:{x0:-4000,yTop:0,  w:8000,  h:2000, z:60},
 fogNear: {x0:-900,  yTop:190,w:1800,  h:140,  z:520},
 specks:  {x0:-1500, yTop:-10,w:3000,  h:700,  z:380},
 surfNear:{x0:-6000, yTop:0,  w:12000, h:2500, z:760},
};
// characters: feet position in world, height in ft
const CHARS={ hero:{p:[-4.2,70,8],h:6}, lena:{p:[3.6,70,8],h:5.6} };
// ---- camera keys: [t, position, lookAt, fov] ----
const K=[
 [0.0,[ 1.0, 76.0,  34],[ 0.0, 73.6, 0], 30],
 [2.2,[ 0.0, 77.0,  48],[ 0.0, 73.8, 0], 30],
 [4.4,[ 8.0,118.0, 420],[ 0.0, 55.0, 0], 34],
 [6.0,[ 4.0, 70.0, 880],[ 0.0,  0.0, 0], 36],
 [7.4,[ 0.0, -6.0,1060],[ 0.0,-80.0, 0], 38],
 [9.2,[ 0.0,-110.0, 930],[ 0.0,-140.0,0], 40],
 [11.0,[0.0,-114.0, 915],[ 0.0,-142.0,0], 40],
];
const smooth=x=>x<=0?0:x>=1?1:x*x*x*(x*(x*6-15)+10); // smootherstep
const posC=new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k[1])),false,'centripetal');
const tgtC=new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k[2])),false,'centripetal');
// map time -> curve param: piecewise between keys with ease, so the camera slows into each key
function u(t){for(let i=0;i<K.length-1;i++){if(t<=K[i+1][0]){const a=(t-K[i][0])/(K[i+1][0]-K[i][0]);
 // ease only at the ends of the whole move and at the hold keys; mid keys pass through with flow
 const e=(i===0||i===K.length-2)?smooth(a):(i===1?smooth(a)*.35+a*.65:a);return (i+e)/(K.length-1)}}return 1}
const fovAt=t=>{for(let i=0;i<K.length-1;i++)if(t<=K[i+1][0]){const a=smooth((t-K[i][0])/(K[i+1][0]-K[i][0]));return K[i][3]+(K[i+1][3]-K[i][3])*a}return K.at(-1)[3]};
const cam=new THREE.PerspectiveCamera(30,W/H,0.5,200000);
const scr=v=>{const p=v.clone().project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H,p.z]};
const frames=[];let prev=null,maxTurn=0;
for(let f=0;f<=Math.round(DUR*FPS);f++){const t=f/FPS,uu=u(t);
 const P=posC.getPoint(uu),T=tgtC.getPoint(uu);
 cam.position.copy(P);cam.fov=fovAt(t);cam.up.set(Math.sin(Math.max(0,Math.min(1,(t-6)/1.6))*Math.PI)*0.03,1,0); // tiny roll while diving
 cam.lookAt(T);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 const dir=new THREE.Vector3();cam.getWorldDirection(dir);if(prev){maxTurn=Math.max(maxTurn,dir.angleTo(prev)*180/Math.PI*FPS)}prev=dir.clone();
 const L={};for(const [k,c] of Object.entries(CARDS)){
  // card-local (u,v) -> world (x0+u, yTop-v, z). project origin, +u, +v to get affine a,b,c,d,e,f
  const o=scr(new THREE.Vector3(c.x0,c.yTop,c.z)),ux=scr(new THREE.Vector3(c.x0+1,c.yTop,c.z)),vy=scr(new THREE.Vector3(c.x0,c.yTop-1,c.z));
  const behind=cam.position.z<=c.z+0.5;L[k]=behind?null:[ux[0]-o[0],ux[1]-o[1],vy[0]-o[0],vy[1]-o[1],o[0],o[1]].map(n=>+n.toFixed(4))}
 const Ch={};for(const [k,c] of Object.entries(CHARS)){const ft=scr(new THREE.Vector3(...c.p)),hd=scr(new THREE.Vector3(c.p[0],c.p[1]+c.h,c.p[2]));
  Ch[k]={x:+ft[0].toFixed(2),y:+ft[1].toFixed(2),pxH:+(ft[1]-hd[1]).toFixed(2),depth:+(cam.position.distanceTo(new THREE.Vector3(...c.p))).toFixed(1)}}
 const wl=scr(new THREE.Vector3(0,0,0));
 frames.push({t:+t.toFixed(4),camY:+P.y.toFixed(2),cam:{y:+P.y.toFixed(2),z:+P.z.toFixed(1),fov:+cam.fov.toFixed(2)},L,C:Ch,camUnder:P.y<0})}
fs.writeFileSync('track_f1.json',JSON.stringify({fps:FPS,dur:DUR,cards:CARDS,frames}));
console.log('frames',frames.length,'max turn deg/s',maxTurn.toFixed(1),'hero px at t0',frames[0].C.hero.pxH,'end',frames.at(-1).C.hero.pxH);
