const K=require('./fizik.js'),fs=require('fs');
const [,,seed,out,which]=process.argv;let s=+seed;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};const ri=n=>Math.floor(rnd()*n);
const q=S=>S.r.map(o=>{const a=[];for(let i=0;i<K.M*3;i++){const v=Math.round(o.x[i]*100);a.push(Math.max(-127,Math.min(127,v)))}return a});
function build(sh,ends,Q){const H=sh.H,S=new K.Sim(sh);ends.forEach((e,i)=>{const o=S.add(e[0],e[1],Q[i].map(v=>v/100));const A=H[e[0]],B=H[e[1]],l=(K.M-1)*3;o.x[0]=A[0];o.x[1]=A[1];o.x[2]=K.R;o.x[l]=B[0];o.x[l+1]=B[1];o.x[l+2]=K.R;});S.settle(120);return S}
function free(S){let c=0;for(;;){const f=S.free(true);if(!f.length)return c;f.forEach(i=>{S.r[i].on=false;c++});S.settle(200)}}
function play(sh,ends,Q,path){const S=build(sh,ends,Q);for(const [i,e,h] of path){if(!S.r[i].on)continue;if(S.r.some(o=>o.on&&(o.a===h||o.b===h)))return false;S.move(i,e,h);free(S)}return S.r.every(o=>!o.on)}
function gen(c){
 const nh=c.nh,n=c.n,sh=K.shape(c.sk,nh),S=new K.Sim(sh);
 // rastgele kesişmeyen eşleşme
 const hs=[...Array(nh).keys()];while(hs.length>2*n)hs.splice(ri(hs.length),1);
 const pairs=[];(function rec(a){if(!a.length)return;const k=1+2*ri(a.length/2);pairs.push([a[0],a[k]]);rec(a.slice(1,k));rec(a.slice(k+1))})(hs);
 pairs.forEach(p=>rnd()<.5?S.add(p[0],p[1]):S.add(p[1],p[0]));S.settle();
 const fix=Array(2*n).fill(0);for(let k=0;k<(c.fx||0);k++){const i=ri(n);if(!fix[i*2]&&!fix[i*2+1])fix[i*2+ri(2)]=1}
 let T=S.tmat().T,inv=[];
 for(let m=0,tr=0;m<c.k&&tr<60;tr++){const i=ri(n),e=ri(2);if(fix[i*2+e])continue;const o=new Set;S.r.forEach(r=>{o.add(r.a);o.add(r.b)});const fr=[];for(let h=0;h<nh;h++)if(!o.has(h))fr.push(h);const h=fr[ri(fr.length)],cc=e?S.r[i].b:S.r[i].a,X=T.slice();let inc=0,mx=0;
  for(let j=0;j<n;j++)if(j!==i){const d=K.delta(cc,h,e,S.r[j].a,S.r[j].b);const v=X[i*n+j]+d;inc+=Math.abs(v)-Math.abs(X[i*n+j]);X[i*n+j]=X[j*n+i]=v;mx=Math.max(mx,Math.abs(v))}
  if(mx>(c.mx||3)||inc<(rnd()<.2?0:1))continue;S.move(i,e,h);const G=S.tmat().T;if(G.some((v,k)=>v!==X[k]))return null;T=G;inv.unshift([i,e,cc]);m++}
 const ends=S.r.map(o=>[o.a,o.b]),Q=q(S),Z=build(sh,ends,Q),G=Z.tmat();if(G.T.some((v,k)=>v!==T[k]))return null;
 for(let i=0;i<n;i++){let z=0,y=0;for(let j=0;j<n;j++){z+=Math.abs(G.T[i*n+j]);y+=G.N[i*n+j]}if(!z||!y)return null}
 const sols=K.solve({e:ends.flat(),t:T},nh,fix,c.cap||60000,24,c.w);let best=null;
 for(const p of sols){if(best&&p.length>=best.length)continue;if(p.length>c.p1)continue;if(play(sh,ends,Q,p)){best=p;if(!c.w)break}}
 if(!best||(inv.length<best.length&&play(sh,ends,Q,inv)))best=play(sh,ends,Q,inv)?inv:null;
 if(!best||best.length<c.p0||best.length>c.p1)return null;
 const tw=T.reduce((a,v)=>a+Math.abs(v),0)/2;
 return {k:c.sk,h:nh,e:ends,f:fix.map((v,i)=>v?i:-1).filter(v=>v>=0),p:best,d:+(best.length*2+n+tw*.25-(nh-2*n)*.5).toFixed(2),x:Q}}
const W={
 b1:[[4,{sk:'daire',nh:8,n:2,k:1,p0:1,p1:1}],[6,{sk:'daire',nh:8,n:3,k:3,p0:2,p1:2}],[10,{sk:'daire',nh:10,n:3,k:4,p0:2,p1:3}],[8,{sk:'daire',nh:10,n:4,k:4,p0:3,p1:3}]],
 b2:[[26,{sk:'oval',nh:12,n:4,k:6,p0:3,p1:4}],[8,{sk:'oval',nh:12,n:5,k:5,p0:4,p1:4}]],
 b3:[[14,{sk:'kare',nh:12,n:4,k:6,p0:4,p1:5,fx:1}],[18,{sk:'kare',nh:12,n:5,k:7,p0:4,p1:5,fx:1}]],
 b4:[[30,{sk:'daire',nh:14,n:5,k:9,p0:5,p1:6}]],
 b5:[[30,{sk:'dik',nh:14,n:6,k:9,p0:5,p1:8,fx:1,w:1.5,cap:15000}]],
 b6:[[30,{sk:'oval',nh:16,n:7,k:10,p0:6,p1:9,w:1.6,cap:15000}]],
 s1:[[40,{sk:'daire',nh:10,n:4,k:5,p0:3,p1:4}]],s2:[[40,{sk:'daire',nh:12,n:5,k:7,p0:4,p1:6}]],s3:[[40,{sk:'daire',nh:14,n:6,k:10,p0:5,p1:8,w:1.5,cap:15000}]],
 g:[[60,{sk:'daire',nh:13,n:5,k:8,p0:4,p1:6}]]};
const L=[];let tr=0;const t0=Date.now();for(const [cnt,c] of W[which]){for(let g=0;g<cnt&&Date.now()-t0<540000;){tr++;const l=gen(c);if(l){L.push(l);g++;fs.writeFileSync(out,JSON.stringify(L))}}}
console.log(which,L.length,'deneme',tr,((Date.now()-t0)/1000).toFixed(0)+'s','par',L.map(l=>l.p.length).join(' '));
