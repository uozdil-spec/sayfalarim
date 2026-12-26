/* t390: AutoCAD eğri yüzlü 3B katıları (ACIS koni, silindir, eliptik silindir, simit) kesin geometriyle.
   Dosyalar LibreDWG test-data'dan (depoya konmaz; yerelde a2000/ yoksa GitHub'dan indirilir):
   2000/Cone.dwg (AutoCAD koni), 2007/ATMOS-DC22S.dwg (58 katılı makine parçası, ACIS 21200 ikili).
   Beklenenler kayıtlardaki sayılardan bağımsız formülle: koni πr²h/3, silindir πr²h, simit 2π²Rr², eğik silindir πr²·(uç düzlemleri arası dik uzaklık). */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
 const get=async(f,d)=>{let r=await fetch('a2000/'+f).catch(()=>null);if(!r||!r.ok)r=await fetch(RAW+d+'/'+f);return await r.arrayBuffer();};
 const OPEN=f=>`(async()=>{const {lib,inst}=await loadDwgLib();const db=inst.convert(inst.dwg_read_data(__buf,0));const raw=dwgToRaw(db,inst);const res=importRaw(raw,'${f}');
   const E=res.doc.entities.filter(e=>e.acis);const R=(db.entities||[]).filter(e=>e.data||e.sabBytes).map(e=>acisRead(e.data||e.sabBytes).recs.map(q=>({n:q.n,d:q.d.filter(t=>typeof t==='number')})));
   window.__db=db;return {nacis:res.nacis,xint:res.xint,sk:res.skipped,R,E:E.map(e=>{const s=OK.fromBREPBinary(b64d(e.br));let v=null;try{v=okVol(e);}catch(_){}/* Pergel'in metrajda kullandığı hacim (birim çevirmeden önce) */
     let mv=0;for(const t of solTris(e)){const [a,b,c]=t;mv+=(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;}
     return {v,a:OK.getSurfaceArea(s),mv,sol:OK.getSubShapes(s,'solid').length,valid:OK.isValid(s),nf:OK.getSubShapes(s,'face').length};})};})()`;
 /* 1) koni */
 W.__buf=await get('Cone.dwg','2000');const K=await ev(OPEN('Cone.dwg'));log('Cone '+JSON.stringify(K.E));
 const kc=K.R[0].find(q=>q.n==='cone-surface').d,kp=K.R[0].filter(q=>q.n==='point').map(q=>q.d);
 /* kayıttan: eksen n, taban dairesi, tepe noktası (bağımsız) */const n0=kc.slice(3,6),ap=kp.find(p=>Math.abs(p[2]-7.5)<1e-9),bs=kp.find(p=>Math.abs(p[2]+7.5)<1e-9);
 const kr=Math.hypot(bs[0],bs[1]),kh=ap[2]-bs[2],KV=Math.PI*kr*kr*kh/3,KA=Math.PI*kr*(kr+Math.hypot(kr,kh));
 chk(K.E.length===1&&K.E[0].sol===1&&K.E[0].valid,'koni kapalı ve geçerli katı');
 chk(Math.abs(K.E[0].v-KV)<1e-12*KV,'koni hacmi = πr²h/3 ('+K.E[0].v+' / '+KV+')');
 chk(Math.abs(K.E[0].a-KA)<1e-9*KA,'koni yüzey alanı = πr(r + √(r²+h²)) ('+K.E[0].a+' / '+KA+')');
 /* 2) ATMOS */
 W.__buf=await get('ATMOS-DC22S.dwg','2007');const A=await ev(OPEN('ATMOS-DC22S.dwg'));
 log('ATMOS nacis '+JSON.stringify(A.nacis)+' atlanan '+JSON.stringify(A.sk));
 chk(A.E.length===58,'58 katının hepsi açıldı ('+A.E.length+')');
 chk(A.E.every(e=>e.sol===1&&e.valid&&e.v>0),'açılan her katı kapalı, geçerli ve hacmi pozitif');
 const dm=A.E.map(e=>Math.abs(e.mv-e.v)/e.v),dmax=Math.max(...dm);chk(dmax<.02,'üçgen ağından (hızlı ağ) hacim kesin hacimle %2 içinde (yalnız kaba denetim): en büyük fark %'+(dmax*100).toFixed(4));
 chk(A.sk.length===0,'atlanan katı yok: '+JSON.stringify(A.sk));
 chk(A.xint&&A.xint.n===2&&A.xint.de<1e-9&&A.xint.ft>0,'2 kesişim eğrili kenar kuruldu, eğrinin iki yüzeye en büyük uzaklığı < 1e-9 (yüzeylerin kendi denklemiyle): '+JSON.stringify(A.xint));
 /* bağımsız: kurulan kesişim eğrisi, AutoCAD dosyasındaki eğrinin (B-spline, kendi denetim noktaları ve düğümleriyle) toleransı içinde mi; uçları dosyadaki köşelerde mi */
 const XC=await ev(`(()=>{const db=window.__db;const E=(db.entities||[]).filter(e=>e.data||e.sabBytes);const out=[];
   E.forEach((en,i)=>{const A=acisRead(en.data||en.sabBytes);const ic=A.recs.filter(q=>q.n==='intcurve-curve');if(!ic.length)return;
     const S=acisShape(A);const my=OK.getSubShapes(S.h,'edge').filter(e=>OK.curveType(e)==='bspline');
     for(const q of ic){const tk=q.d.map(t=>typeof t==='number'?t:t&&typeof t==='object'&&t.s!=null?String(t.s):typeof t==='string'?t:null);const k0=tk.findIndex(t=>t==='nubs'||t==='nurbs');const rat=tk[k0]==='nurbs';let k=k0+1;const deg=tk[k++];k++;const nk=tk[k++];
       const kn=[],mu=[];for(let j=0;j<nk;j++){kn.push(tk[k++]);mu.push(tk[k++]);}mu[0]++;mu[nk-1]++;const np=mu.reduce((a,b)=>a+b,0)-deg-1;const P=[],Wt=[];for(let j=0;j<np;j++){P.push(tk[k],tk[k+1],tk[k+2]);Wt.push(rat?tk[k+3]:1);k+=rat?4:3;}const ft=tk[k];
       const F=OK.makeBSplineEdge(P,Wt,kn,mu,deg,false);let best=Infinity,e0=null;
       for(const e of my){const pr=OK.curveParameters(e);let m=0;try{for(let j=0;j<=40;j++){const a=OK.curvePointAtParam(e,pr.first+(pr.last-pr.first)*j/40),r=OK.projectPointOnEdge(F,a).point;m=Math.max(m,Math.hypot(a.x-r.x,a.y-r.y,a.z-r.z));}}catch(_){m=Infinity;}if(m<best){best=m;e0=e;}}
       const pr=OK.curveParameters(F),a=OK.curvePointAtParam(F,pr.first),b=OK.curvePointAtParam(F,pr.last);out.push({i,best,ft,ends:[a,b].map(p=>Math.min(...[e0].flatMap(e=>{const q=OK.curveParameters(e);return [q.first,q.last].map(t=>{const c=OK.curvePointAtParam(e,t);return Math.hypot(c.x-p.x,c.y-p.y,c.z-p.z);});})))});}});return out;})()`);
 log('kesişim eğrisi / dosya eğrisi '+JSON.stringify(XC));
 chk(XC.length===2&&XC.every(x=>x.best<=x.ft),'kurulan kesişim eğrisi dosyadaki eğrinin kendi toleransı içinde (en büyük uzaklık ≤ fitol): '+XC.map(x=>x.best.toExponential(2)+' ≤ '+x.ft.toExponential(2)).join(', '));
 /* uçlar: dosyadaki eğri kenardan uzun olabilir (kenar eğrinin bir bölümünü kullanır); kenarın uçları yukarıdaki 41 noktanın içinde */
 /* kayıt sayılarından bağımsız: yalnız silindir + 2 düzlem olan katılar, yalnız simit olan katı, eğik silindir */
 const idx=[];A.R.forEach((rs,i)=>idx.push(i));const map=A.E.slice();
 let nc=0,nt=0,ne=0;
 A.R.forEach((rs,i)=>{const e=map[i];if(!e)return;const S=rs.filter(q=>/-surface$/.test(q.n));
  if(S.length===3&&S.filter(q=>q.n==='plane-surface').length===2&&S.some(q=>q.n==='cone-surface')){const c=S.find(q=>q.n==='cone-surface').d,P=S.filter(q=>q.n==='plane-surface').map(q=>q.d);
    if(Math.abs(c[10])<1e-12&&Math.abs(c[9]-1)<1e-12){const nn=c.slice(3,6),r=Math.hypot(c[6],c[7],c[8]),h=Math.abs((P[0][0]-P[1][0])*nn[0]+(P[0][1]-P[1][1])*nn[1]+(P[0][2]-P[1][2])*nn[2])/Math.hypot(...nn);const V=Math.PI*r*r*h;
      nc++;chk(Math.abs(e.v-V)<1e-9*V,'silindir '+i+': hacim = πr²h (r '+r.toFixed(4)+', h '+h.toFixed(4)+'): '+e.v+' / '+V);}
    else if(Math.abs(c[10])<1e-12){/* eğik silindir: yüzey eksene dik kesitte a, b = k·a yarı eksenli elips; iki paralel uç düzlemi arasında eksen boyu L = d / |n·p| → V = π·a·b·L */const nn=c.slice(3,6),a2=Math.hypot(c[6],c[7],c[8]),b2=a2*c[9],pn=P[0].slice(3,6),d=Math.abs((P[0][0]-P[1][0])*pn[0]+(P[0][1]-P[1][1])*pn[1]+(P[0][2]-P[1][2])*pn[2])/Math.hypot(...pn),cs=Math.abs(nn[0]*pn[0]+nn[1]*pn[1]+nn[2]*pn[2])/Math.hypot(...nn)/Math.hypot(...pn),V=Math.PI*a2*b2*d/cs;
      ne++;chk(Math.abs(e.v-V)<1e-9*V,'eğik silindir '+i+' (elips oranı '+c[9].toFixed(5)+'): hacim = π·a·b·L: '+e.v+' / '+V);}}
  if(S.length===1&&S[0].n==='torus-surface'){const t=S[0].d,R=t[6],r=Math.abs(t[7]),V=2*Math.PI*Math.PI*R*r*r;nt++;chk(Math.abs(e.v-V)<1e-12*V,'tam simit '+i+': hacim = 2π²Rr² (R '+R+', r '+r.toFixed(6)+'): '+e.v+' / '+V);}});
 chk(nc>=2&&nt>=1&&ne>=1,'bağımsız formülle denetlenen: '+nc+' silindir, '+nt+' simit, '+ne+' eğik silindir');
 log('SONUÇ '+ok+'/'+n);}
