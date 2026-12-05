const fs=require('fs');eval(fs.readFileSync('base.js','utf8')+fs.readFileSync('shell.js','utf8'));
/* MacNeal–Harder zar yama testi: 0,24×0,12 dikdörtgen, iç 4 düğüm düzensiz; sınırda u=1e-3(x+y/2), v=1e-3(y+x/2) */
const nodes=[[0,0,0],[.24,0,0],[.24,.12,0],[0,.12,0],[.04,.02,0],[.18,.03,0],[.16,.08,0],[.08,.08,0]];
const E=1e6,nu=.25,t=.001,els=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]].map(n=>({n,E,nu,t}));
// sınır yerdeğiştirmesini cezayla uygula: büyük yay + kuvvet
const U=(p)=>[1e-3*(p[0]+p[1]/2),1e-3*(p[1]+p[0]/2)],kp=1e14,P=[],fix={};
// cezayı femRun'da yay olarak vermek yerine: doğrudan çözüm — K'yı kur, sınırı yoğun yöntemle uygula
const nN=8,K=Array.from({length:48},()=>new Float64Array(48));for(const e of els){const {K:k}=shellK(e.n.map(i=>nodes[i]),E,nu,t);for(let a=0;a<24;a++)for(let b=0;b<24;b++)K[e.n[Math.floor(a/6)]*6+a%6][e.n[Math.floor(b/6)]*6+b%6]+=k[a][b];}
const pres=new Map();for(let i=0;i<4;i++){const [u,v]=U(nodes[i]);pres.set(i*6,u);pres.set(i*6+1,v);for(const k of [2,3,4])pres.set(i*6+k,0);}
for(let i=4;i<8;i++)for(const k of [2,3,4])pres.set(i*6+k,0);
// θz: iç ve dış düğümlerde serbest bırakılır (ceza θz'yi ω'ya bağlar; tam çözümde θz = ω = 1e-3·(1/2−1/2)/2 = 0)
const free=[...Array(48).keys()].filter(i=>!pres.has(i)),Kf=free.map(i=>Float64Array.from(free.map(j=>K[i][j]))),F=free.map(i=>{let s=0;for(const [j,v] of pres)s-=K[i][j]*v;return s;});
const x=cholS(cholF(Kf,free.length),free.length,F),u=new Float64Array(48);for(const [j,v] of pres)u[j]=v;free.forEach((i,k)=>u[i]=x[k]);
let err=0;for(let i=4;i<8;i++){const [a,b]=U(nodes[i]);err=Math.max(err,Math.abs(u[i*6]-a)/a,Math.abs(u[i*6+1]-b)/b);}
const sx=E/(1-nu*nu)*(1e-3+nu*1e-3),sxy=E/(2*(1+nu))*1e-3;
const st=els.map(e=>{const ug=new Float64Array(24);e.n.forEach((i,a)=>{for(let k=0;k<6;k++)ug[a*6+k]=u[i*6+k];});const r=shellRes(e.n.map(i=>nodes[i]),E,nu,t,ug);const e1=r.F.R[0],c=e1[0],s=e1[1],nx=r.Nx,ny=r.Ny,nxy=r.Nxy,gx=nx*c*c+ny*s*s-2*nxy*s*c,gxy=(nx-ny)*s*c+nxy*(c*c-s*s);return [gx/t/sx,gxy/t/sxy];});
console.log('iç düğüm en büyük hata',err.toExponential(2));console.log('gerilme oranları (1 olmalı)',st.map(a=>a.map(v=>v.toFixed(6)).join('/')).join('  '));
process.exit(err<1e-8&&st.every(a=>Math.abs(a[0]-1)<1e-6&&Math.abs(a[1]-1)<1e-6)?0:1);
