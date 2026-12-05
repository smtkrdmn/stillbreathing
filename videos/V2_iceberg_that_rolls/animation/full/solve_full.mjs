// Full-video camera solver. Usage: node solve_full.mjs B02 [B03 ...]
// Camera keys live in cams.mjs, per scene or per fly-through group (local seconds from the group start).
import * as THREE from 'three';import fs from 'fs';import {CAMS} from './cams.mjs';
const FPS=30,W=1920,H=1080;const TL=JSON.parse(fs.readFileSync('timeline.json'));const SC=TL.SC;const idx=Object.fromEntries(SC.map((s,i)=>[s.id,i]));
// resolve groups -> [t0,t1,keys,id]
const shots=[];
for(const [id,v] of Object.entries(CAMS)){if(Array.isArray(v)){const s=SC[idx[id]];shots.push({id,t0:s.g0,t1:s.g0+s.dur,keys:v})}
 else{const a=SC[idx[v.from]],b=SC[idx[v.to]];shots.push({id,t0:a.g0,t1:b.g0+b.dur,keys:v.keys})}}
function solver(K){const xs=K.map(k=>k[0]),n=K.length;
 const posC=n>1?new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k[1])),false,'centripetal'):null;
 const tgtC=n>1?new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k[2])),false,'centripetal'):null;
 const dk=[],m=[];for(let i=0;i<n-1;i++)dk.push(1/(xs[i+1]-xs[i]));
 for(let i=0;i<n;i++)m[i]=(i===0||i===n-1)?0:(dk[i-1]*dk[i]<=0?0:2/(1/dk[i-1]+1/dk[i]));
 const warp=t=>{if(n<2||t<=xs[0])return 0;if(t>=xs[n-1])return n-1;let i=0;while(t>xs[i+1])i++;const h=xs[i+1]-xs[i],s=(t-xs[i])/h;
  return (2*s**3-3*s**2+1)*i+(s**3-2*s**2+s)*h*m[i]+(-2*s**3+3*s**2)*(i+1)+(s**3-s**2)*h*m[i+1]};
 return t=>{const k=warp(t),u=n>1?k/(n-1):0,i=Math.min(n-2,Math.floor(k)),a=k-i;
  const P=n>1?posC.getPoint(u):new THREE.Vector3(...K[0][1]),T=n>1?tgtC.getPoint(u):new THREE.Vector3(...K[0][2]);
  return {P,T,fov:n>1?K[i][3]+(K[i+1][3]-K[i][3])*a:K[0][3]}}}
const S=shots.map(s=>({...s,f:solver(s.keys)}));const cam=new THREE.PerspectiveCamera(30,W/H,0.5,200000);
const beats=Object.keys(TL.beats);
for(const B of process.argv.slice(2)){const bi=beats.indexOf(B);const t0=TL.beats[B],t1=bi<beats.length-1?TL.beats[beats[bi+1]]:TL.dur;
 const f0=Math.round(t0*FPS),f1=Math.round(t1*FPS);const frames=[];let prev=null,ps=null,maxTurn=0,worst='';
 for(let f=f0;f<f1;f++){const t=f/FPS;const s=S.find(s=>t>=s.t0-1e-6&&t<s.t1-1e-6);
  if(!s){frames.push({shot:null});prev=null;continue}
  const {P,T,fov}=s.f(t-s.t0);cam.position.copy(P);cam.fov=fov;cam.up.set(0,1,0);cam.lookAt(T);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  const dir=new THREE.Vector3();cam.getWorldDirection(dir);if(prev&&ps===s.id){const v=dir.angleTo(prev)*180/Math.PI*FPS;if(v>maxTurn){maxTurn=v;worst=s.id+'@'+t.toFixed(2)}}prev=dir.clone();ps=s.id;
  const vp=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  frames.push({shot:s.id,s0:+s.t0.toFixed(3),vp:vp.elements.map(x=>+x.toPrecision(7)),cy:+P.y.toFixed(2),cz:+P.z.toFixed(2)})}
 fs.writeFileSync(`track_${B}.json`,JSON.stringify({fps:FPS,f0,f1,frames}));
 console.log(B,'frames',f0,'-',f1,'max turn',maxTurn.toFixed(1),'deg/s',worst)}
