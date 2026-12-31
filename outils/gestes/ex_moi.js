// Étirements et échauffement d'Objectif caporal, avec le personnage de free-exercise-3d (CC0)
import * as THREE from 'three';
import {V,rot,lerp,ease,clamp,X,Y,Z,R,SIDES,sg,sm,n3,jp,body,dirs,legDir,legTo,ballFoot,flatHand,arc,grip} from './lib.js';
import {box,M} from './gear.js';
const TT=Math.PI*2,osc=(t,d)=>.5-.5*Math.cos(t/d*TT),dn=V(0,-1,0);
const hips=(b,s)=>{const g=sg(s),w=b.world('root',V(g*.172,1.035,.015));return flatHand(b,s,w,V(-g*.25,-.62,.74),V(-g,0,-.25),n3(g*1,.1,-.55))};
const onThigh=(b,s,k=.62)=>{const g=sg(s),H=jp(b,'upperleg01.'+s),K=jp(b,'lowerleg01.'+s),u=K.clone().sub(H).normalize(),n=Z.clone().addScaledVector(u,-u.z).normalize();const at=H.clone().lerp(K,k).addScaledVector(n,.075);return flatHand(b,s,at,u.clone().add(V(-g*.1,0,0)),n.clone().negate(),n3(g*.9,-.1,-.45))};
const wall=(z,h=2)=>box(1.5,h,.08,M.pad,0,h/2,z+.04,.006);
export const mollet={name:'etirement-mollet',fedb:[],es:'',en:'',duration:4,primary:['calves'],secondary:[],camera:{az:62,el:6,d:5.6,at:[0,.86,.06]},extra(){return[wall(.78)]},
 pose(b,t){b.floor=.001;const p=osc(t,4),L=b.leg.L,l=(L.a+L.b)*.994,zb=-.66,hz=lerp(-.10,-.02,p),hy=L.A.y+Math.sqrt(l*l-(hz-zb)**2);body(b,V(0,hy,hz),lerp(24,20,p),{spine:-2,neck:0,headq:-4,scap:6});
  let r=b.solveLeg('L',V(.10,L.A.y,zb),rot(Y,2),n3(.05,0,1));b.toes('L');r=b.solveLeg('R',V(-.10,L.A.y,.16),rot(Y,-3),n3(-.05,.05,1));b.toes('R');
  for(const s of SIDES){const g=sg(s);flatHand(b,s,V(g*.2,1.40,.775),V(g*.05,1,0),V(0,0,1),n3(g*.6,-1,-.1))}return{p}}};
export const quadri={name:'etirement-quadriceps',fedb:[],es:'',en:'',duration:4,primary:['quads'],secondary:['hipflexors'],camera:{az:68,el:5,d:5.0,at:[0,.90,.05]},extra(){return[wall(.62)]},
 pose(b,t){b.floor=.001;const p=osc(t,4),L=b.leg.L;body(b,V(0,.955,0),2,{spine:-1,neck:0,scap:4});b.solveLeg('R',V(-.095,L.A.y,.0),rot(Y,-6),n3(-.05,.02,1));b.toes('R');
  const a=lerp(129,139,p)*R,th=lerp(2,-5,p)*R,tv=V(0,-Math.cos(th),Math.sin(th)),cv=V(0,-Math.cos(th-a),Math.sin(th-a));const rr=legDir(b,'L',tv,cv,62,{pole:Z});
  const F=jp(b,'foot.L'),T=b.world('foot.L',b.leg.L.A.clone().add(V(0,-.028,.075)));grip(b,'L',T.clone().add(V(.0,-.01,-.035)),X,V(0,.4,1),n3(.55,-.2,-1),{curl:.8});
  flatHand(b,'R',V(-.2,1.30,.615),V(0,1,0),V(0,0,1),n3(-.5,-1,-.1));return{p,f:rr.flex}}};
export const ischio={name:'etirement-ischios',fedb:[],es:'',en:'',duration:4.4,primary:['hamstrings'],secondary:['calves'],camera:{az:108,el:6,d:5.0,at:[0,.78,.08]},
 pose(b,t){b.floor=.001;const p=osc(t,4.4),L=b.leg.L,l=(L.a+L.b)*.996,zf=.44,hz=lerp(-.17,-.25,p),A=V(.10,L.A.y+.03,zf);const hy=A.y+Math.sqrt(l*l-(zf-hz)**2);body(b,V(0,hy,hz),lerp(24,44,p),{spine:2,neck:-6,headq:-6,scap:8});
  b.solveLeg('L',A,rot(X,-24),n3(.03,.2,1));b.toes('L');b.solveLeg('R',V(-.12,L.A.y,-.12),rot(Y,-8),n3(-.12,0,1));b.toes('R');onThigh(b,'R',.60);onThigh(b,'L',.50);return{p}}};
export const hanche={name:'etirement-hanche',fedb:[],es:'',en:'',duration:4.4,primary:['hipflexors'],secondary:['quads'],gear:['mat'],camera:{az:66,el:7,d:5.0,at:[0,.60,.05]},
 pose(b,t){b.floor=.012;const p=osc(t,4.4),L=b.leg.L,th=lerp(6,27,p)*R,ky=.075,kz=-.36,hy=ky+L.a*Math.cos(th),hz=kz+L.a*Math.sin(th);body(b,V(0,hy,hz),lerp(2,0,p),{spine:-3,neck:2,scap:4});
  legDir(b,'L',V(.02,-Math.cos(th),-Math.sin(th)).normalize(),V(0,.02,-1).normalize(),58,{pole:n3(0,-1,.3)});b.solveLeg('R',V(-.11,L.A.y+.012,.30),rot(Y,-4),n3(-.05,.3,1));b.toes('R');
  hips(b,'L');hips(b,'R');return{p}}};
const swing=(b,s,k,f=88)=>arc(b,s,V(sg(s)*.10,-1,k*.62),V(-sg(s)*.12,-Math.cos(f*R)+k*.45,Math.sin(f*R)).normalize(),X,V(-sg(s),0,0),{curl:.7,pole:n3(0,-.2,-1)});
export const genoux={name:'montees-de-genoux',fedb:[],es:'',en:'',duration:1.2,primary:['hipflexors','quads'],secondary:['calves'],camera:{az:60,el:5,d:5.2,at:[0,.96,.05]},
 pose(b,t){b.floor=.001;const u=t/1.2,L=b.leg.L;const lift=s=>Math.max(0,Math.sin((u+(s=='L'?0:.5))*TT)),kL=lift('L'),kR=lift('R');const hop=.035*Math.abs(Math.sin(u*TT));body(b,V(0,.945+hop,0),3,{spine:-1,neck:1,scap:4,twist:(kL-kR)*-5});
  for(const s of SIDES){const k=lift(s),g=sg(s),e=sm(0,1,k);if(k>.001){const a=lerp(8,92,e)*R,c=lerp(9,78,e)*R;legDir(b,s,V(g*.03,-Math.cos(a),Math.sin(a)),V(0,-Math.cos(a-c),Math.sin(a-c)),lerp(18,8,e),{pole:Z})}else ballFoot(b,s,V(g*.095,.028+hop*.4,.09),16+hop*260,n3(g*.05,0,1))}
  swing(b,'L',kR-kL);swing(b,'R',kL-kR);return{p:kL}}};
export const talons={name:'talons-fesses',fedb:[],es:'',en:'',duration:1.1,primary:['hamstrings'],secondary:['quads','calves'],camera:{az:68,el:5,d:5.2,at:[0,.92,-.05]},
 pose(b,t){b.floor=.001;const u=t/1.1,lift=s=>Math.max(0,Math.sin((u+(s=='L'?0:.5))*TT)),kL=lift('L'),kR=lift('R'),hop=.03*Math.abs(Math.sin(u*TT));body(b,V(0,.945+hop,0),6,{spine:-1,neck:0,scap:4,twist:(kL-kR)*-4});
  for(const s of SIDES){const k=lift(s),g=sg(s),e=sm(0,1,k);if(k>.001){const a=lerp(4,10,e)*R,c=lerp(10,128,e)*R;legDir(b,s,V(g*.02,-Math.cos(a),Math.sin(a)),V(0,-Math.cos(a-c),Math.sin(a-c)),lerp(18,38,e),{pole:Z})}else ballFoot(b,s,V(g*.095,.028+hop*.4,.09),16+hop*260,n3(g*.05,0,1))}
  swing(b,'L',(kR-kL)*.8);swing(b,'R',(kL-kR)*.8);return{p:kL}}};
export const balance={name:'balancement-de-jambe',fedb:[],es:'',en:'',duration:2.4,primary:['hipflexors','hamstrings'],secondary:['glutes'],camera:{az:70,el:5,d:5.4,at:[0,.92,.05]},
 pose(b,t){b.floor=.001;const k=Math.sin(t/2.4*TT),L=b.leg.L;body(b,V(0,.955,0),lerp(1,-3,k*.5+.5)+2,{spine:-1,neck:0,scap:4});b.solveLeg('R',V(-.095,L.A.y,0),rot(Y,-6),n3(-.05,.02,1));b.toes('R');
  const a=(k*36+8)*R,c=lerp(26,7,k*.5+.5)*R;legDir(b,'L',V(.03,-Math.cos(a),Math.sin(a)),V(0,-Math.cos(a-c),Math.sin(a-c)),10,{pole:Z});hips(b,'R');hips(b,'L');return{p:k*.5+.5}}};
const rope=new THREE.Group();{class C extends THREE.Curve{getPoint(u){const a=u*Math.PI;return V(Math.cos(a)*.36+(Math.cos(a)>0?1:-1)*0,-Math.pow(Math.sin(a),.62)*1.07,0)}}const m=new THREE.Mesh(new THREE.TubeGeometry(new C(),90,.007,10),new THREE.MeshStandardMaterial({color:'#c4161c',roughness:.6}));m.castShadow=true;rope.add(m)}
export const corde={name:'corde-a-sauter',fedb:[],es:'',en:'',duration:.6,primary:['calves'],secondary:['quads','forearm'],camera:{az:42,el:5,d:6.2,at:[0,1.02,0]},extra(){return[rope]},
 pose(b,t){b.floor=null;const u=t/.6,h=Math.max(0,Math.sin((u-.5+.25)*TT)),y=.075*h,L=b.leg.L;body(b,V(0,.925+y+.02*h,0),2,{spine:-1,neck:0,scap:4});
  for(const s of SIDES){const g=sg(s);ballFoot(b,s,V(g*.075,.028+y,.09),lerp(9,34,h),n3(g*.04,0,1))}let at;for(const s of SIDES){const g=sg(s),r=arc(b,s,V(g*.16,-1,-.06),V(g*.52,-.12,.85).normalize(),X,V(0,-1,0),{pole:n3(0,-.2,-1)});if(s=='L')at=r.at}
  rope.position.set(0,at.y,at.z);rope.scale.set(Math.abs(at.x)/.36,1,1);rope.rotation.x=(u-.5)*TT;return{p:h}}};
