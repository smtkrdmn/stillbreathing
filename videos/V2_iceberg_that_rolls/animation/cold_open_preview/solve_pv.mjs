// Preview camera (0–60.8 s). three.js does the camera math: each shot is a keyed path (centripetal Catmull-Rom
// + monotone time warp); per frame we export the view-projection matrix, so the page can place any card,
// character or prop in screen space. Shots marked "2d" are flat graphics and carry no camera.
import * as THREE from 'three';import fs from 'fs';
const FPS=30,W=1920,H=1080,DUR=60.81;
const SHOTS=[
 {id:'B01a',t0:0,t1:2.66,keys:[[0.0,[4,78,72],[0,72,0],32],[2.66,[3,77.5,62],[0,72,0],32]]},
 // flash-forward: the roll, seen from the waterline (replaces the 7-story line)
 {id:'ROLL',t0:2.66,t1:4.93,keys:[[2.66,[0,3,780],[0,-70,0],42],[4.93,[0,3,690],[0,-70,0],42]]},
 {id:'B01b',t0:4.93,t1:29.5,keys:[
  [4.93,[0.6,76.8,66],[0,73.6,0],31],[5.7,[1,76,34],[0,73.6,0],30],[8.5,[0.6,76.3,40],[0,73.7,0],30],
  [10.3,[-60,55,300],[-50,35,0],34],[11.5,[6,30,700],[0,0,0],36],
  // camera settles exactly at the waterline: above and below in one frame
  [12.7,[0,8,1050],[0,-70,0],38],[14.0,[0,3,1000],[0,-110,0],40],[16.2,[0,3,980],[0,-110,0],40],
  [17.4,[128,3,330],[180,-16,0],32],[19.0,[132,3,315],[180,-16,0],32],
  [20.2,[0,3,1260],[0,-125,0],42],[22.9,[0,3,1230],[0,-125,0],42],[29.5,[0,3,1150],[0,-125,0],42]]},
 {id:'S1',t0:29.5,t1:31.98,keys:[[29.5,[40,104,240],[12,66,-40],34],[31.98,[32,100,215],[12,66,-40],34]]},
 {id:'MAP',t0:31.98,t1:34.72,d2:1},
 {id:'SUN',t0:34.72,t1:38.34,keys:[[34.72,[0,76,60],[-300,82,-1000],44],[38.34,[-6,76.5,50],[-300,82,-1000],42]]},
 {id:'DROP',t0:38.34,t1:42.29,keys:[[38.34,[-12,76.5,40],[24,74.6,-36],34],[42.29,[-8,76.3,32],[22,74.6,-36],33]]},
 {id:'KIT',t0:42.29,t1:45.58,d2:1},
 {id:'LENA',t0:45.58,t1:48.41,keys:[[45.58,[29,75.4,-8],[37,74.4,-36],30],[48.41,[30,75.3,-11],[37,74.4,-36],29]]},
 {id:'LENA2',t0:48.41,t1:50.75,keys:[[48.41,[14,75.6,8],[28,74,-34],34],[50.75,[16,75.5,4],[28,74,-34],33]]},
 {id:'FOLD',t0:50.75,t1:53.76,keys:[[50.75,[-4,80,36],[28,73,-34],34],[53.76,[-1,79.6,30],[28,73,-34],34]]},
 {id:'ANKLE',t0:53.76,t1:58.05,d2:1},
 {id:'FINE',t0:58.05,t1:60.81,keys:[[58.05,[30,76.5,6],[10,74,-32],34],[60.81,[27,76.3,2],[10,74,-32],33]]},
];
function solver(K){const xs=K.map(k=>k[0]),n=K.length;
 const posC=n>1?new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k[1])),false,'centripetal'):null;
 const tgtC=n>1?new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k[2])),false,'centripetal'):null;
 const dk=[],m=[];for(let i=0;i<n-1;i++)dk.push(1/(xs[i+1]-xs[i]));
 for(let i=0;i<n;i++)m[i]=(i===0||i===n-1)?0:(dk[i-1]*dk[i]<=0?0:2/(1/dk[i-1]+1/dk[i]));
 const warp=t=>{if(n<2||t<=xs[0])return 0;if(t>=xs[n-1])return n-1;let i=0;while(t>xs[i+1])i++;const h=xs[i+1]-xs[i],s=(t-xs[i])/h;
  return (2*s**3-3*s**2+1)*i+(s**3-2*s**2+s)*h*m[i]+(-2*s**3+3*s**2)*(i+1)+(s**3-s**2)*h*m[i+1]};
 return t=>{const k=warp(t),u=n>1?k/(n-1):0,i=Math.min(n-2,Math.floor(k)),a=k-i;
  const P=n>1?posC.getPoint(u):new THREE.Vector3(...K[0][1]),T=n>1?tgtC.getPoint(u):new THREE.Vector3(...K[0][2]);
  const fov=n>1?K[i][3]+(K[i+1][3]-K[i][3])*a:K[0][3];return {P,T,fov}}}
const cam=new THREE.PerspectiveCamera(30,W/H,0.5,200000);
const frames=[];let prev=null,maxTurn=0,prevShot=null;
const solvers=SHOTS.map(s=>s.d2?null:solver(s.keys));
for(let f=0;f<=Math.round(DUR*FPS);f++){const t=f/FPS;let si=SHOTS.findIndex(s=>t>=s.t0&&t<s.t1);if(si<0)si=SHOTS.length-1;const S=SHOTS[si];
 if(S.d2){frames.push({t:+t.toFixed(4),shot:S.id,d2:1});prev=null;continue}
 const {P,T,fov}=solvers[si](t);cam.position.copy(P);cam.fov=fov;cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 const dir=new THREE.Vector3();cam.getWorldDirection(dir);if(prev&&prevShot===S.id)maxTurn=Math.max(maxTurn,dir.angleTo(prev)*180/Math.PI*FPS);prev=dir.clone();prevShot=S.id;
 const vp=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 frames.push({t:+t.toFixed(4),shot:S.id,vp:vp.elements.map(x=>+x.toPrecision(7)),cy:+P.y.toFixed(2),cz:+P.z.toFixed(2)})}
fs.writeFileSync('track_pv.json',JSON.stringify({fps:FPS,dur:DUR,shots:SHOTS.map(({id,t0,t1})=>({id,t0,t1})),frames}));
console.log('frames',frames.length,'max turn deg/s (within shots)',maxTurn.toFixed(1));
