const fs=require('fs');eval((fs.readFileSync('/home/claude/work/fem/base.js','utf8')+fs.readFileSync('/home/claude/work/fem/shell.js','utf8')).replace("if(!(s>1e-12))throw new Error(","if(!(s>1e-12))throw new Error('row '+i+' n '+n+' s='+s+' '+"));
function grid(nx,ny,Lx,Ly,dist){const nodes=[],id=(i,j)=>j*(nx+1)+i;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){let x=Lx*i/nx,y=Ly*j/ny;
  if(dist&&i>0&&i<nx&&j>0&&j<ny){x+=dist*Lx/nx*((i*7+j*3)%5-2)/4;y+=dist*Ly/ny*((i*3+j*5)%5-2)/4;}nodes.push([x,y,0]);}
  const els=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)els.push({n:[id(i,j),id(i+1,j),id(i+1,j+1),id(i,j+1)]});return {nodes,els,id};}
const out=[];const chk=(nm,v,ref,tol)=>{const e=Math.abs(v-ref)/Math.abs(ref);out.push([nm,v,ref,(e*100).toFixed(3)+'%',e<=tol?'OK':'XX']);};
/* A: konsol plak eğilmesi */
{const E=200e6,nu=0,t=.1,L=10,b=1,P=1,G=grid(20,2,L,b);G.els.forEach(e=>Object.assign(e,{E,nu,t}));const fix={};for(let j=0;j<=2;j++)fix[G.id(0,j)]=[1,1,1,1,1,1];
  const Pn=[];for(let j=0;j<=2;j++)Pn.push([G.id(20,j),2,P*(j===1?.5:.25)]);const R=femRun({nodes:G.nodes,els:G.els,fix,P:Pn});
  chk('A konsol plak δ',R.u[G.id(20,1)*6+2],P*L**3/(3*E*b*t**3/12),.01);}
/* B: düzlem içi konsol (perde gibi), düzgün ve çarpık ağ — Timoshenko */
for(const dist of [0,'par',.3]){const E=30e6,nu=0,t=.25,L=10,h=1,P=100,G=grid(10,2,L,h,dist==='par'?0:dist);if(dist==='par')G.nodes.forEach(p=>{p[0]+=.4*p[1];});G.els.forEach(e=>Object.assign(e,{E,nu,t}));const fix={};for(let j=0;j<=2;j++)fix[G.id(0,j)]=[1,1,1,1,1,1];
  const Pn=[];for(let j=0;j<=2;j++)Pn.push([G.id(10,j),1,P*(j===1?.5:.25)]);const R=femRun({nodes:G.nodes,els:G.els,fix,P:Pn});const I=t*h**3/12,Gm=E/2;
  chk('B düzlem içi konsol'+(dist==='par'?' (paralelkenar ağ)':dist?' (hafif çarpık ağ)':''),R.u[G.id(10,1)*6+1],P*L**3/(3*E*I)+P*L/(5/6*Gm*t*h),dist===.3?.08:dist==='par'?.03:.012);}
/* B2: yakınsama — hafif çarpık ağ sıklaşınca hata azalmalı (10×2 → 40×8) */
{const E=30e6,nu=0,t=.25,L=10,h=1,P=100,ref=P*L**3/(3*E*t*h**3/12)+P*L/(5/6*E/2*t*h);const er=[];for(const [nx,ny] of [[10,2],[20,4],[40,8]]){const G=grid(nx,ny,L,h,.3);G.els.forEach(e=>Object.assign(e,{E,nu,t}));const fix={};for(let j=0;j<=ny;j++)fix[G.id(0,j)]=[1,1,1,1,1,1];const Pn=[];for(let j=0;j<=ny;j++)Pn.push([G.id(nx,j),1,P/ny*(j===0||j===ny?.5:1)]);const R=femRun({nodes:G.nodes,els:G.els,fix,P:Pn});er.push(Math.abs(R.u[G.id(nx,ny/2)*6+1]-ref)/ref);}
  out.push(['B2 yakınsama (çarpık ağ) hata 10×2→20×4→40×8',er.map(e=>(e*100).toFixed(2)+'%').join(' → '),'azalmalı ve <%1,5','',er[2]<er[1]&&er[1]<er[0]&&er[2]<.015?'OK':'XX']);}
/* C/D: kare plak, düzgün yayılı yük, basit / ankastre mesnet; F: çok ince (kilitlenme) */
for(const [nm,t,cl,coef] of [['C basit mesnet t/a=1/100',.01,0,.00406235],['D ankastre t/a=1/100',.01,1,.00126532],['F basit mesnet t/a=1/10000 (kilitlenme)',.0001,0,.00406235]]){
  const E=200e6,nu=.3,a=1,q=1,n=16,G=grid(n,n,a,a);G.els.forEach(e=>Object.assign(e,{E,nu,t,q}));const fix={};
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)if(i===0||j===0||i===n||j===n)fix[G.id(i,j)]=cl?[1,1,1,1,1,0]:[i===0&&j===0,(i===0||i===n)&&j===0,1,0,0,0];
  const R=femRun({nodes:G.nodes,els:G.els,fix});const D=E*t**3/(12*(1-nu*nu));chk(nm,R.u[G.id(n/2,n/2)*6+2],coef*q*a**4/D,.015);
  if(!cl&&t===.01){/* orta moment Mx = 0,0479 q a² (dört merkez elemanın ortalaması) */const ix=[(n/2-1)*n+n/2-1,(n/2-1)*n+n/2,(n/2)*n+n/2-1,(n/2)*n+n/2];const M=ix.reduce((s,i)=>s+R.res[i].Mx,0)/4;chk('C orta moment Mx',M,.0479*q*a*a,.04);}}
/* G: aynı basit mesnetli plak 3B'de eğik düzlemde (döndürülmüş) — sehim büyüklüğü aynı */
{const E=200e6,nu=.3,t=.01,a=1,q=1,n=12,G=grid(n,n,a,a);const ax=Math.PI/5,az=Math.PI/7,rot=p=>{let [x,y,z]=p;[y,z]=[y*Math.cos(ax)-z*Math.sin(ax),y*Math.sin(ax)+z*Math.cos(ax)];[x,y]=[x*Math.cos(az)-y*Math.sin(az),x*Math.sin(az)+y*Math.cos(az)];return [x+3,y-2,z+1];};
  const nodes=G.nodes.map(rot);G.els.forEach(e=>Object.assign(e,{E,nu,t,q}));const fix={};for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)if(i===0||j===0||i===n||j===n)fix[G.id(i,j)]=[1,1,1,0,0,0];
  const R=femRun({nodes,els:G.els,fix}),c=G.id(n/2,n/2)*6,u=Math.hypot(R.u[c],R.u[c+1],R.u[c+2]);
  const G2=grid(n,n,a,a);G2.els.forEach(e=>Object.assign(e,{E,nu,t,q}));const R2=femRun({nodes:G2.nodes,els:G2.els,fix});chk('G eğik düzlemde aynı plak',u,Math.abs(R2.u[c+2]),1e-6);}
console.table(out);if(out.some(r=>r[4]!=='OK'))process.exit(1);
