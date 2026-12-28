{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,out3=x=>1-Math.pow(1-cl(x),3),pop=x=>{x=cl(x);return 1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2)};
$$('.eu svg').forEach(s=>s.innerHTML='<path fill="#039" d="M0 0h54v36H0z"/>'+Array.from({length:12},(_,i)=>{const q=i*Math.PI/6,x=27+12*Math.sin(q),y=18-12*Math.cos(q);return`<path fill="#fc0" d="M${Array.from({length:10},(_,j)=>{const r=j%2?.764:2,p=j*Math.PI/5;return(x+r*Math.sin(p)).toFixed(2)+' '+(y-r*Math.cos(p)).toFixed(2)}).join('L')}z"/>`}).join(''));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,PL=[['bez',L.d[0]],['craft',L.d[1]],['hvo',L.d[2]],['fla',L.d[3]]];
const IC=['<rect x="12" y="3" width="10" height="17" rx="5" fill="#e9b41f"/><path d="M7 15a10 10 0 0 0 20 0M17 25v5M12 31h10" fill="none" stroke="#0e2945" stroke-width="2.6" stroke-linecap="round"/>','<path d="M6 7h9c1 6 5 8 12 9 3 1 4 3 4 6H6z" fill="#b8562f"/><path d="M4 24h28v3H15l-1 2H5z" fill="#3a2219"/><path d="M16 11l4-2M18 14l4-2" stroke="#fbf3dc" stroke-width="2" stroke-linecap="round"/>','<path d="M7 16h20v14H7z" fill="#fff"/><path d="M3 17L17 5l14 12z" fill="#d3563a"/><path d="M14 30v-8h6v8z" fill="#10352f"/><path d="M7 16h20v14H7z" fill="none" stroke="#10352f" stroke-width="1.4"/>','<path d="M11 5c2 4 10 4 12 0l9 5-3 7-4-2v14H9V15l-4 2-3-7z" fill="#3f9488"/><path d="M13 19h8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'];
const go=k=>$('#'+k).scrollIntoView({behavior:calm?'auto':'smooth'});
$('#dock').innerHTML=PL.map(([k,n],i)=>`<a href="#${k}" data-i="${i}"><svg viewBox="0 0 34 34" aria-hidden="true">${IC[i]}</svg>${n}</a>`).join('');
let hot=-1;const hop=[0,0,0,0];
$('#dock').onpointerover=e=>{const a=e.target.closest('a');hot=a?+a.dataset.i:-1};$('#dock').onpointerleave=()=>hot=-1;
let plant=()=>{};
$('#f').onsubmit=e=>{e.preventDefault();const v=$('#txt').value.trim();if(!v){$('#txt').focus();return}plant(v);$('#txt').blur();if(innerWidth<=820)scrollTo({top:$('#idea').offsetTop+$('#idea').offsetHeight*.4,behavior:'smooth'});
  const a=document.createElement('a');a.href='mailto:team@vivonda.eu?subject='+encodeURIComponent(L.subj)+'&body='+encodeURIComponent(v);a.textContent=L.send;$('#sent').replaceChildren(L.grew,a);$('#txt').value=''};
let R;try{R=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,alpha:true})}catch(e){}
if(R){
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,90),mobile=innerWidth<=820;
R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const DAY=new T.Color('#cfeae0'),DUSK=new T.Color('#1d4a55'),sky=DAY.clone();scene.fog=new T.Fog(DAY.clone(),24,52);
const hemi=new T.HemisphereLight('#f4fff8','#7fae98',1.75),sun=new T.DirectionalLight('#fff1d6',2.5);sun.position.set(-7,13,9);sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1024:2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:36});sun.shadow.bias=-.0008;sun.shadow.normalBias=.035;scene.add(hemi,sun);
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a);
const mats={},M=(c,o={})=>mats[c+JSON.stringify(o)]||(mats[c+JSON.stringify(o)]=new T.MeshStandardMaterial({color:c,roughness:.75,...o}));
const add=(p,g,m,x=0,y=0,z=0,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;p.add(o);return o};
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),sph=(r,n=18)=>new T.SphereGeometry(r,n,Math.round(n*.7)),grp=(p,x=0,y=0,z=0,r=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=r;p.add(g);return g};

/* логото: пътеките от SVG файла стават 3D форми */
const svg=$('.lg svg');
function shapes(d){const n=d.match(/[MLCZ]|-?\d*\.?\d+/g),subs=[];let i=0,p,c;while(i<n.length){if(/[MLCZ]/.test(n[i]))c=n[i++];if(c=='Z')continue;const f=()=>+n[i++],P=()=>[f()-512,480-f()];
  if(c=='M'){p=new T.Path();const a=P();p.moveTo(...a);subs.push(p);c='L'}else if(c=='L')p.lineTo(...P());else p.bezierCurveTo(...P(),...P(),...P())}
  const area=q=>T.ShapeUtils.area(q.getPoints(6)),inside=(pt,q)=>{const v=q.getPoints(8);let k=false;for(let a=0,b=v.length-1;a<v.length;b=a++)if((v[a].y>pt.y)!=(v[b].y>pt.y)&&pt.x<(v[b].x-v[a].x)*(pt.y-v[a].y)/(v[b].y-v[a].y)+v[a].x)k=!k;return k};
  const o=subs.map(q=>({q,a:Math.abs(area(q)),pt:q.getPoints(6)[0]})).sort((x,y)=>y.a-x.a),res=[];
  for(const s of o){const host=res.find(h=>h.a>s.a&&inside(s.pt,h.q));if(host)host.sh.holes.push(s.q);else{const sh=new T.Shape();sh.curves=s.q.curves;res.push({...s,sh})}}return res.map(x=>x.sh)}
const ext=(d,depth,bev,s)=>{const g=new T.ExtrudeGeometry(shapes(d),{depth,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:2,curveSegments:mobile?5:8});g.scale(s,s,s);return g};
const sym=[...svg.querySelectorAll('#symbol path')],WM=svg.querySelector('#wordmark path').getAttribute('d');
function sprout(s,dep=1){const g=new T.Group(),k=s/260,yb=-(-46.6);sym.forEach((p,i)=>{const th=i==2?26:16,geo=ext(p.getAttribute('d'),th*dep,i==2?1.6:0,k);geo.translate(28*k,47*k,-th*dep*k/2);const q=geo.attributes.position;for(let j=0;j<q.count;j++){const x=q.getX(j)/s,y=q.getY(j)/s;q.setZ(j,q.getZ(j)+(y>.38?Math.abs(x)*.22*s*(x<0?-.8:1):0))}geo.computeVertexNormals();
  add(g,geo,M(i==2?'#3f9488':p.getAttribute('fill'),{roughness:.45,side:2}))});return g}

/* вода */
const wg=new T.PlaneGeometry(110,110,mobile?80:110,mobile?80:110);wg.rotateX(-Math.PI/2);{const p=wg.attributes.position;for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)+rr(-.35,.35));p.setZ(i,p.getZ(i)+rr(-.35,.35))}}
const wm=new T.MeshStandardMaterial({color:'#6fbdb2',roughness:.32,metalness:.05,flatShading:true}),water=new T.Mesh(wg,wm);water.receiveShadow=true;scene.add(water);
function sea(t,rip){const p=wg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);let y=Math.sin(x*.55+t*1.1)*.07+Math.sin(z*.7-t*.9+x*.2)*.07;
  if(rip>0&&rip<6){const q=r-rip*7.5;y+=Math.exp(-q*q*.22)*1.15*Math.exp(-rip*.42)-Math.exp(-(q+2.6)*(q+2.6)*.3)*.4*Math.exp(-rip*.5)}p.setY(i,y)}p.needsUpdate=true}

/* остров */
const isl=new T.Group();scene.add(isl);const RI=6.7;
const nz=(x,z)=>Math.sin(x*1.3+z*.7)*.5+Math.sin(z*1.9-x*.6)*.35+Math.sin(x*3.1+z*2.7)*.15;
const edge=a=>RI*(1+.05*Math.sin(a*3+1)+.035*Math.sin(a*5)+.02*Math.sin(a*9+2));
const ground=(x,z)=>{const r=Math.hypot(x,z)/edge(Math.atan2(x,z));return .95+.1*nz(x*.7,z*.7)*(1-r)+.32*Math.exp(-r*r*7)-1.0*sm((r-.8)/.2)};
{const rings=30,seg=96,v=[],c=[],ix=[],col=new T.Color(),G1=new T.Color('#8ccf9f'),G2=new T.Color('#6dba8e'),SA=new T.Color('#f1e3b8'),RK=new T.Color('#b99a76');
 for(let i=0;i<=rings;i++)for(let j=0;j<seg;j++){const a=j/seg*Math.PI*2,k=i/rings,R0=edge(a),r=k<.9?k/.9*R0:R0*(1+(k-.9)*1.4),jx=i&&i<rings?rr(-.09,.09):0,x=Math.sin(a)*r+jx,z=Math.cos(a)*r+jx;let y=k<.9?ground(x,z):-.05-(k-.9)*14;v.push(x,y,z);
  col.copy(G1).lerp(G2,cl(nz(x,z)*.6+.5));if(y<.62)col.lerp(SA,sm((.62-y)/.25));if(y<-.1)col.lerp(RK,.6);c.push(col.r,col.g,col.b)}
 for(let i=0;i<rings;i++)for(let j=0;j<seg;j++){const a=i*seg+j,b=i*seg+(j+1)%seg,d=a+seg,e=b+seg;ix.push(a,d,b,b,d,e)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));m.receiveShadow=true;isl.add(m)}
const ANG=[.5,2.07,3.64,5.21],RS=4.15,ST=ANG.map(a=>{const x=Math.sin(a)*RS,z=Math.cos(a)*RS;return grp(isl,x,ground(x,z)-.02,z,a)});

/* знакът в средата */
const big=sprout(3.5,1.1);big.position.set(0,ground(0,0)-.08,0);isl.add(big);
add(isl,cyl(.62,.78,.2,28),M('#f4f5e4'),0,ground(0,0)+.02,0);
/* надписът във водата */
const word=new T.Group();{const g=ext(WM,34,2,1/41);g.translate(0,212/41,0);const w=add(word,g,M('#3f9488',{roughness:.4}));w.receiveShadow=false}scene.add(word);

/* дървета, треви, камъни */
const inst=(g,m,list,sh=1)=>{const o=new T.InstancedMesh(g,m,list.length),d=new T.Object3D(),c=new T.Color();list.forEach((q,i)=>{d.position.set(q.x,q.y,q.z);d.scale.set(q.s*(q.sx||1),q.s*(q.sy||1),q.s*(q.sx||1));d.rotation.set(q.rx||0,q.r||0,0);d.updateMatrix();o.setMatrixAt(i,d.matrix);if(q.c)o.setColorAt(i,c.set(q.c))});o.castShadow=!!sh;o.receiveShadow=true;isl.add(o);return o};
const free=(x,z,k)=>ST.every(s=>Math.hypot(x-s.position.x,z-s.position.z)>k)&&Math.hypot(x,z)>1.5;
{const tr=[],lf=[],gr=[],fl=[],st=[];let n=0,g=0;while(n<19&&g++<900){const a=rnd()*6.28,r=rr(1.9,5.3),x=Math.sin(a)*r,z=Math.cos(a)*r;if(!free(x,z,1.95)||(a>5.2||a<.25)||tr.some(t=>Math.hypot(t.x-x,t.z-z)<.75))continue;const s=rr(.75,1.25),y=ground(x,z);tr.push({x,y:y+.32*s,z,s,c:'#8a6248'});[[0,.95,0,.46],[.22,.76,.1,.33],[-.2,.8,-.1,.34]].forEach(([p,q,w,e])=>lf.push({x:x+p*s,y:y+q*s,z:z+w*s,s:e*s,r:rnd()*6,c:['#4fa487','#60a79d','#86c98f','#b2d98a'][n%4]}));n++}
 for(let i=0;i<340;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*5.4,x=Math.sin(a)*r,z=Math.cos(a)*r;if(!free(x,z,1.35))continue;(i%4?gr:fl).push({x,y:ground(x,z)+(i%4?.06:.1),z,s:rr(.7,1.3),r:rnd()*6,rx:rr(-.2,.2),c:i%4?'#5bb084':['#f4795b','#fff7d6','#ffd166'][i%3]})}
 for(let i=0;i<44;i++){const a=i/44*6.283,x=Math.sin(a)*2.55,z=Math.cos(a)*2.55;st.push({x,y:ground(x,z)+.01,z,s:rr(.8,1.1),r:a,c:i%2?'#f1ead2':'#e4dcc0'})}for(const a of ANG)for(let i=0;i<4;i++){const r=1.2+i*.42,x=Math.sin(a)*r,z=Math.cos(a)*r;st.push({x,y:ground(x,z)+.01,z,s:.9,r:a,c:'#f1ead2'})}
 inst(cyl(.05,.075,.66,7),M('#ffffff'),tr);inst(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({flatShading:true,roughness:.85}),lf);inst(new T.ConeGeometry(.03,.15,4),M('#ffffff'),gr,0);inst(sph(.05,8),M('#ffffff'),fl,0);inst(cyl(.15,.17,.05,9),M('#ffffff',{roughness:.9}),st,0);
 const rk=[];for(let i=0;i<26;i++){const a=rnd()*6.28,r=edge(a)*rr(.98,1.16);rk.push({x:Math.sin(a)*r,y:rr(-.12,.12),z:Math.cos(a)*r,s:rr(.14,.42),sy:.7,r:rnd()*6,c:i%2?'#cbbd9c':'#a9a58f'})}inst(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({flatShading:true,roughness:.95}),rk)}

/* хора */
const folk=[];const man=(p,x,z,r,c,sk='#e8b48c',h='#3b2a24',y=0)=>{const g=grp(p,x,y,z,r);add(g,new T.CapsuleGeometry(.075,.2,4,10),M('#23424a'),0,.17,0);add(g,new T.CapsuleGeometry(.105,.17,4,12),M(c),0,.42,0);for(const s of[-1,1]){const a=add(g,new T.CapsuleGeometry(.034,.17,3,8),M(c),s*.135,.42,.02);a.rotation.z=s*.32}add(g,sph(.105,16),M(sk),0,.68,0);const k=add(g,sph(.113,16),M(h),0,.71,-.024);k.scale.y=.86;folk.push({g,y,ph:rnd()*6});return g};
const tx=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

/* 1. БЕЗ ЗАЛОГ: студио с микрофон */
const eq=[];let mic;{const g=ST[0],nv=M('#0e2945',{roughness:.5});add(g,cyl(1.42,1.5,.16,48),nv,0,.08,0);add(g,cyl(1.22,1.22,.03,48),M('#17406a'),0,.17,0);
 for(let i=0;i<30;i++){const a=i/30*Math.PI*1.25+Math.PI*.875,b=add(g,box(.1,1,.1),M('#12bfa7',{roughness:.4}),Math.sin(a)*1.3,.4,Math.cos(a)*1.3);b.rotation.y=a;eq.push(b)}
 mic=grp(g,0,.18,-.12);const y=M('#ffd23d',{roughness:.35});add(mic,cyl(.36,.42,.07,32),M('#f4f5e4'),0,.03,0);add(mic,cyl(.035,.035,.55,12),M('#f4f5e4'),0,.3,0);const u=add(mic,new T.TorusGeometry(.42,.035,10,40,Math.PI),M('#f4f5e4'),0,.98,0);u.rotation.z=Math.PI;add(mic,new T.CapsuleGeometry(.29,.52,8,32),y,0,1.1,0);for(let i=0;i<4;i++){const q=add(mic,new T.TorusGeometry(.293,.018,8,40),nv,0,.93+i*.12,0);q.rotation.x=Math.PI/2}
 man(g,-.78,.42,1.9,'#f4795b','#e8b48c','#2a2230',.18);man(g,.78,.42,-1.9,'#f4f5e4','#c98d63','#1f1a1c',.18)}

/* 2. CraftStep: обувка, която се сглобява */
const shoe=[];{const g=ST[1],wd=M('#c99762'),dk=M('#8e5f3a');
 for(const x of[-1.3,1.3])for(const z of[-1.05,.0])add(g,box(.09,2.5,.09),dk,x,1.25,z-.1);
 for(let i=0;i<8;i++){const s=add(g,box(.36,.05,1.45),M(i%2?'#f4f5e4':'#ef7d57'),-1.26+i*.36,2.54,-.62);s.rotation.x=.2}
 add(g,box(2.6,1.15,.07),wd,0,.6,-1.13);for(let i=0;i<5;i++){const c=['#ef7d57','#60a79d','#ffd166','#23424a','#f4f5e4'][i];add(g,cyl(.09,.09,.3,16),M(c),-1+i*.5,1.42,-1.05);}add(g,box(2.6,.06,.3),dk,0,1.24,-1.05);
 add(g,box(2.05,.1,.95),wd,0,.6,.1);for(const x of[-.9,.9])for(const z of[-.25,.45])add(g,box(.09,.56,.09),dk,x,.28,z);
 const s=grp(g,-.05,.66,.12,.35);const L=1.45,loft=(w,h,nx,na,col)=>{const v=[],ix=[];for(let i=0;i<=nx;i++){const t=i/nx,W=w(t),H=h(t);for(let j=0;j<=na;j++){const a=j/na*Math.PI;v.push((t-.5)*L,Math.pow(Math.sin(a),.62)*H,Math.cos(a)*W)}}for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,b,a+1,b,b+1,a+1)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();return new T.Mesh(q,M(col,{side:2,roughness:.5}))};
 const W=t=>(.2+.075*Math.sin(cl((t-.3)/.7)*Math.PI*.8))*Math.sqrt(Math.max(.0004,1-Math.pow(Math.max(0,.14-t)/.14,2)))*Math.sqrt(Math.max(.0004,1-Math.pow(Math.max(0,t-.76)/.24,2))),H=t=>(.29+.45*Math.pow(1-cl((t-.34)/.5),1.7))*(t<.05?.8+4*t:1)*(t>.86?Math.sqrt(Math.max(.02,1-Math.pow((t-.86)/.14,2)))*.75+.25:1);
 const flat=(k,h,c)=>{const sh=new T.Shape();for(let i=0;i<=30;i++){const t=i/30;sh[i?'lineTo':'moveTo']((t-.5)*L*k,W(t)*k*1.12+.01)}for(let i=30;i>=0;i--){const t=i/30;sh.lineTo((t-.5)*L*k,-W(t)*k*1.12-.01)}const q=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});q.rotateX(-Math.PI/2);return new T.Mesh(q,M(c,{roughness:.6}))};
 const P=(o,y,e)=>{o.castShadow=o.receiveShadow=true;o.position.y=y;s.add(o);shoe.push({o,y,e})};
 const heel=new T.Mesh(cyl(.21,.22,.1,28),M('#3a2219'));heel.position.x=-.48;P(heel,.05,-.0);P(flat(1.04,.06,'#3a2219'),.1,.28);P(flat(1,.035,'#f1e3b8'),.16,.62);const up=loft(W,H,44,22,'#b8562f');P(up,.195,1.0);const toe=loft(t=>W(mix(.66,1,t))*1.035,t=>H(mix(.66,1,t))*1.05,18,18,'#8f3d20');toe.scale.x=.34;toe.position.x=.33*L;P(toe,.195,1.32);
 const col=new T.Mesh(new T.TorusGeometry(.17,.035,12,36),M('#f1e3b8'));col.rotation.x=Math.PI/2;col.scale.set(1.25,1,1);col.position.x=-.42;P(col,.92,1.45);const ins=new T.Mesh(new T.CircleGeometry(.175,32),M('#3a2219',{side:2}));ins.rotation.x=-Math.PI/2;ins.scale.x=1.2;ins.position.x=-.42;P(ins,.935,1.44);
 for(let i=0;i<4;i++){const q=new T.Mesh(new T.CapsuleGeometry(.018,.2,4,8),M('#fffbe8'));q.rotation.x=Math.PI/2;q.rotation.z=i%2?.3:-.3;q.position.x=-.17+i*.1;P(q,.2+H((q.position.x)/L+.5)+.012,1.62+i*.05)}
 man(g,-1.15,.62,1.5,'#60a79d');man(g,1.12,.72,-1.9,'#ffd166','#f0c29c','#7a4a2a')}

/* 3. Хвостяне: къща, пейка, соларни лампи */
const win=M('#fff3c4',{emissive:'#ffb84a',emissiveIntensity:0}),bulb=M('#fff8dc',{emissive:'#ffd98a',emissiveIntensity:0}),lamps=[];{const g=ST[2];
 const house=(x,z,r,w,h,d,c,rc)=>{const q=grp(g,x,0,z,r);add(q,box(w,h,d),M(c),0,h/2,0);add(q,box(w*1.02,.14,d*1.02),M('#b9a88a'),0,.07,0);const s=new T.Shape();s.moveTo(-d*.64,0);s.lineTo(0,h*.62);s.lineTo(d*.64,0);const e=new T.ExtrudeGeometry(s,{depth:w*1.16,bevelEnabled:false});e.translate(0,0,-w*.58);e.rotateY(Math.PI/2);add(q,e,M(rc,{roughness:.85}),0,h,0);add(q,box(.14,.42,.14),M('#d8c8a8'),w*.25,h*1.5,-d*.2);
  add(q,box(.26,.5,.04),M('#7a4a2a'),0,.27,d/2);for(const k of[-1,1]){add(q,box(.28,.28,.04),win,k*w*.31,h*.58,d/2);add(q,box(.34,.04,.08),M('#ffffff'),k*w*.31,h*.58-.17,d/2+.01)}return q};
 const km=house(-.35,-.5,.12,1.6,.95,1.0,'#fffaf0','#d3563a');house(-1.45,.25,.75,.8,.66,.7,'#f1ddb6','#b8472f');
 const sg=add(km,box(.9,.17,.03),new T.MeshStandardMaterial({map:tx(540,102,(c,w,h)=>{c.fillStyle='#10352f';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='600 56px Unbounded,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(L.d[2],w/2,h/2+4)})}),0,.72,.53);sg.castShadow=false;
 const lamp=(x,z)=>{const q=grp(g,x,0,z);add(q,cyl(.026,.036,1.35,10),M('#23424a'),0,.67,0);const pn=add(q,box(.44,.03,.3),M('#234a86',{roughness:.25,metalness:.3}),0,1.42,0);pn.rotation.x=.45;add(q,sph(.085,16),bulb,0,1.24,.1,0);const l=new T.PointLight('#ffc873',0,4.2,1.6);l.position.set(0,1.18,.2);q.add(l);lamps.push(l)};lamp(1.05,.35);lamp(-.72,1.05);
 const b=grp(g,.42,0,.75,.1);for(let i=0;i<3;i++)add(b,box(.78,.035,.075),M('#d99c5b'),0,.24,-.09+i*.09);for(let i=0;i<2;i++)add(b,box(.78,.08,.03),M('#d99c5b'),0,.35+i*.11,-.16);for(const x of[-.3,.3])add(b,box(.05,.24,.24),M('#23424a'),x,.12,0);
 man(g,.0,1.12,.4,'#b2d98a');man(g,1.02,.85,-.6,'#f4795b','#c98d63','#1f1a1c');man(g,.66,.78,.1,'#f4f5e4','#f0c29c','#b06a35',.13)}

/* 4. Фланелки на простор */
const tee=[];{const g=ST[3];for(const x of[-1.45,1.45]){add(g,cyl(.05,.065,2.05,12),M('#c99762'),x,1.02,0);add(g,sph(.08,14),M('#ef7d57'),x,2.08,0)}
 const cv=new T.CatmullRomCurve3([[-1.45,1.93],[-.7,1.8],[0,1.76],[.7,1.8],[1.45,1.93]].map(([x,y])=>new T.Vector3(x,y,0)));add(g,new T.TubeGeometry(cv,30,.014,6),M('#fffbe8'));
 const T4=[['#f4795b','#fff',L.t[0]],['#fffdf4','#3f9488',0],['#23424a','#ffd166',L.t[1]],['#ffd166','#10352f',L.t[2]]];
 T4.forEach(([c,k,s],i)=>{const t=tx(384,420,(q,w,h)=>{q.fillStyle=c;q.beginPath();q.moveTo(120,14);q.quadraticCurveTo(192,74,264,14);q.lineTo(372,84);q.lineTo(326,176);q.lineTo(284,152);q.lineTo(284,408);q.lineTo(100,408);q.lineTo(100,152);q.lineTo(58,176);q.lineTo(12,84);q.closePath();q.fill();q.fillStyle=k;if(s){q.font='600 44px Unbounded,sans-serif';q.textAlign='center';while(q.measureText(s).width>168)q.font=`600 ${parseInt(q.font.slice(4))-2}px Unbounded,sans-serif`;q.fillText(s,192,232)}else{q.save();q.translate(192,232);q.scale(.62,.62);q.translate(-484,-400);sym.forEach(p=>{q.fillStyle=p.getAttribute('fill');q.fill(new Path2D(p.getAttribute('d')),'evenodd')});q.restore()}});
  const ge=new T.PlaneGeometry(.78,.86,8,9);ge.translate(0,-.42,0);const m=add(g,ge,new T.MeshStandardMaterial({map:t,alphaTest:.5,side:2,roughness:.9}),-1.02+i*.68,1.83-.05*(i%3?1:0),0);m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.5});tee.push({m,b:ge.attributes.position.array.slice(),ph:i*.9});for(const x of[-.17,.17])add(m,box(.03,.1,.03),M('#c99762'),x,-.01,.01)});
 const bk=add(g,cyl(.3,.23,.26,24),M('#c99762'),-.1,.14,.72);add(g,sph(.24,14),M('#f4795b'),-.12,.27,.72).scale.y=.5;man(g,-.72,.8,.8,'#60a79d','#f0c29c','#b06a35');man(g,.95,.72,-.7,'#ef7d57','#8d5a3b','#1a1415')}

/* облаци, птици, лодка */
const cloud=[];for(let i=0;i<7;i++){const g=new T.Group();for(let j=0;j<4;j++){const s=add(g,new T.IcosahedronGeometry(rr(.45,.85),1),M('#ffffff',{flatShading:true,roughness:1,emissive:'#d8efe8',emissiveIntensity:.42}),j*.72-1,rr(-.1,.2),rr(-.3,.3),0);s.receiveShadow=false}g.position.set(rr(-17,17),rr(7.4,9.4),rr(-24,-17));g.scale.setScalar(rr(.7,1.1));scene.add(g);cloud.push(g)}
const boat=new T.Group();{const s=new T.Shape();s.moveTo(-.8,.25);s.quadraticCurveTo(-.6,-.18,0,-.18);s.quadraticCurveTo(.7,-.16,.95,.32);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelSize:.05,bevelThickness:.08,bevelSegments:2});e.translate(0,0,-.25);add(boat,e,M('#ef7d57'));add(boat,cyl(.03,.03,1.5,8),M('#fffbe8'),.05,.9,0);const q=new T.Shape();q.moveTo(0,0);q.lineTo(.8,0);q.quadraticCurveTo(.5,.7,0,1.25);add(boat,new T.ShapeGeometry(q),M('#fffdf4',{side:2}),.1,.38,0);scene.add(boat)}
const drop=new T.Mesh(sph(.3,24),M('#8fd8cc',{roughness:.1}));drop.scale.set(.85,1.3,.85);scene.add(drop);

/* посадени идеи */
const seeds=[];plant=s=>{const i=seeds.length%6,a=-.32+[0,.42,-.42,.2,-.2,.6][i],r=i>2?1.75:3.0,x=Math.sin(a)*r,z=Math.cos(a)*r,g=grp(isl,x,ground(x,z),z,a*.5);if(seeds.length>=6){isl.remove(seeds[seeds.length-6].g)}
 const q=sprout(.8,1);q.position.set(-.62,0,-.1);g.add(q);add(g,cyl(.025,.03,.62,8),M('#8e5f3a'),.42,.3,0);const w=1.15,h=.44,t=tx(690,264,(c,W,H)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,W,H);c.fillStyle='#10352f';c.textAlign='center';c.textBaseline='middle';let px=74,L;do{c.font=`600 ${px}px Unbounded,sans-serif`;L=[''];for(const w of s.split(/\s+/)){const n=(L[L.length-1]+' '+w).trim();if(c.measureText(n).width>W-60&&L[L.length-1])L.push(w);else L[L.length-1]=n}px-=3}while(px>22&&(L.length*px*1.25>H-36||L.some(l=>c.measureText(l).width>W-50)));L.forEach((l,i)=>c.fillText(l,W/2,H/2+(i-(L.length-1)/2)*px*1.25))});
 const side=M('#c99762');const b=add(g,box(w,h,.05),[side,side,side,side,new T.MeshStandardMaterial({map:t,roughness:.8}),side],.42,.72,.04);b.rotation.y=.02;seeds.push({g,t:clock});g.scale.setScalar(calm?1:.001);if(calm)frame(0)};

/* камера */
let W,H,mob,far=1;function size(){W=innerWidth;H=$('#gl').clientHeight;mob=W<=820;R.setPixelRatio(Math.min(devicePixelRatio||1,mob?1.6:1.8));R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();far=mob?Math.max(1,.98/cam.aspect*.78):Math.max(1,1.62/cam.aspect)}
const K=[{a:0,r:21,y:6.6,l:[0,0],ly:2.0},...ANG.map(a=>({a:a+.3,r:10.4,y:3.75,l:[a,3.3],ly:1.55})),{a:Math.PI*2-.3,r:11,y:3.9,l:[-.3,1.2],ly:1.75}];K[4].a=ANG[3]+.25;
const pos=new T.Vector3(),look=new T.Vector3(),la=new T.Vector3(),lb=new T.Vector3(),v3=new T.Vector3(),secs=$$('.s');ST.forEach(g=>g.userData.y=g.position.y);
/* обектите на острова също са за натискане */
const pick=e=>{if(P>.25)return-1;let b=-1,bd=1e9;ST.forEach((g,j)=>{v3.setFromMatrixPosition(g.matrixWorld);v3.y+=.8;const z=v3.distanceTo(cam.position);v3.project(cam);const d=Math.hypot((v3.x*.5+.5)*W-e.clientX,(-v3.y*.5+.5)*H-e.clientY)/(H*.95/z);if(d<2.1&&d<bd){bd=d;b=j}});return b};
$('#hero').addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;hot=e.target.closest('a')?-1:pick(e);$('#hero').style.cursor=hot<0?'':'pointer'});$('#hero').addEventListener('pointerleave',()=>hot=-1);
$('#hero').addEventListener('click',e=>{if(e.target.closest('a'))return;const j=pick(e);if(j>=0)go(PL[j][0])});
function goal(){for(let i=0;i<secs.length;i++){const r=secs[i].getBoundingClientRect();if(r.bottom>1||i==secs.length-1)return Math.min(secs.length-1,i+sm((cl(-r.top/r.height)-.26)/.68))}return 0}
let P=0,clock=0,t0=null,mx=0,my=0,cx=0,cy=0,dusk=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
const near=i=>sm(1-Math.abs(P-i)*1.25);
function frame(dt){clock+=dt;const t=calm?30:clock,g=goal();P=calm?Math.round(g):mix(P,g,1-Math.pow(.004,dt));cx=mix(cx,mx,1-Math.pow(.05,dt));cy=mix(cy,my,1-Math.pow(.05,dt));
 // начало: капка, вълна, надпис, остров, знак
 const rip=t-.75;drop.visible=t<.8;drop.position.y=11-Math.pow(cl(t/.75),2)*11;sea(t,rip);
 const ri=pop((t-1.0)/1.5);isl.position.y=mix(-3.6,0,ri);const wv=sm(1-P*1.6);word.scale.setScalar(mob?.68:1);word.position.set(0,mix(-4.2,1.9,pop((t-.95)/1.4)*cl(wv))+.07*Math.sin(t*1.1),-7.4);word.visible=word.position.y>-4;
 const gs=pop((t-1.9)/1.5);big.scale.setScalar(Math.max(.001,gs));big.rotation.y=Math.sin(t*.5)*.16+(1-gs)*3+(calm?0:-P*.0);
 // места
 const i=Math.min(K.length-2,Math.floor(P)),k=P-i,A=K[i],B=K[i+1],swing=Math.sin(k*Math.PI)*(i>0&&i<4?1.6:0),a=mix(A.a,B.a,k)+cx*.07,r=(mix(A.r,B.r,k)+swing)*far*(mob?1+.16*(1-sm(P*1.5)):1),y=mix(A.y,B.y,k)*Math.pow(far,.85)-cy*.35;
 pos.set(Math.sin(a)*r,y,Math.cos(a)*r);const L=(q,v)=>v.set(Math.sin(q.l[0])*q.l[1],q.ly,Math.cos(q.l[0])*q.l[1]);look.lerpVectors(L(A,la),L(B,lb),k);cam.position.copy(pos);cam.lookAt(look);
 const h0=1-sm(P*1.5);cam.setViewOffset(W,H,mob?0:-W*mix(.2,.15,h0),mob?H*mix(.2,.17,h0):H*.02*h0,W,H);
 dusk=near(3);sky.copy(DAY).lerp(DUSK,dusk);scene.fog.color.copy(sky);scene.fog.near=mix(24,30,h0)*far;scene.fog.far=mix(50,58,h0)*far;hemi.intensity=mix(1.75,.72,dusk);sun.intensity=mix(2.5,.5,dusk);sun.color.set('#fff1d6').lerp(v3c,dusk);wm.color.set('#6fbdb2').lerp(v3w,dusk);win.emissiveIntensity=dusk*1.5;bulb.emissiveIntensity=dusk*2.4;for(const l of lamps)l.intensity=dusk*9;
 document.documentElement.style.setProperty('--world','#'+sky.getHexString());document.body.classList.toggle('dk',dusk>.5);
 eq.forEach((b,j)=>{const h=.18+Math.abs(Math.sin(t*2.6+j*.8)*Math.cos(t*1.3+j*.37))*.95;b.scale.y=h;b.position.y=.17+h/2});mic.rotation.y=Math.sin(t*.8)*.25;
 const cyc=(t*.14)%1,ex=calm?0:Math.max(sm(1-near(2)*1.25),cyc<.42?sm(cyc/.12)*sm((.42-cyc)/.16)*.8:0);for(const q of shoe)q.o.position.y=q.y+q.e*ex*.4;
 for(const q of tee){const p=q.m.geometry.attributes.position,b=q.b;for(let j=0;j<p.count;j++){const X=b[j*3],Y=b[j*3+1];p.setZ(j,Math.sin(t*2.4+q.ph+Y*4+X*2)*.13*-Y)}p.needsUpdate=true;q.m.rotation.x=Math.sin(t*1.1+q.ph)*.09}
 for(const f of folk){f.g.position.y=f.y+Math.abs(Math.sin(t*2.2+f.ph))*.025;f.g.rotation.z=Math.sin(t*1.4+f.ph)*.04}
 cloud.forEach((c,j)=>{c.position.x+=dt*.14;if(c.position.x>19)c.position.x=-19});const ba=t*.045+1.1;boat.position.set(Math.sin(ba)*10.4,.12+Math.sin(t*1.2)*.06,Math.cos(ba)*10.4);boat.rotation.set(Math.sin(t)*.05,ba,Math.sin(t*1.3)*.05);
 for(const s of seeds)if(!calm)s.g.scale.setScalar(Math.max(.001,pop((clock-s.t)/1.1)));
 $('#dock').classList.toggle('on',P<.25&&(calm||t>2.6));ST.forEach((g,j)=>{hop[j]=mix(hop[j],hot==j&&P<.3?1:0,1-Math.pow(.002,dt));g.scale.setScalar(1+hop[j]*.13);g.position.y=g.userData.y+hop[j]*(.22+Math.abs(Math.sin(t*5))*.12)});
 secs.forEach((e,i)=>{if(i==secs.length-1)return;const q=e.getBoundingClientRect(),o=1-sm((-q.top/q.height-.43)/.12),d=e.firstElementChild;d.style.opacity=o;d.style.visibility=o<.02?'hidden':''});
 R.render(scene,cam)}
/*SHOT*/const v3c=new T.Color('#8fb6e8'),v3w=new T.Color('#2b6a72');
size();let last=0;const za=$('#za-nas');
if(calm){frame(0);addEventListener('scroll',()=>frame(0),{passive:true})}else{const loop=n=>{const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(za.getBoundingClientRect().top>0)frame(dt);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
let lw=innerWidth;addEventListener('resize',()=>{if(mob&&document.activeElement==$('#txt'))return;if(mob&&innerWidth==lw&&Math.abs(H-innerHeight)<170)return;lw=innerWidth;size();if(calm)frame(0)});
}else{document.body.classList.add('flat')}}
