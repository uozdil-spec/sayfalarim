/* t347: büyük DWG/DXF — hiçbir nesne söylenmeden atlanmaz, bloklar (isimsiz/dinamik *U, iç içe, aynalı) açılmadan blok olarak kalır.
   Yapay dosya sayfada üretilir: N ağaç bloğu (*U isimsiz, 150 çizgi + desenli tarama + iç içe gövde bloğu) + düz nesneler.
   kosu.html?s=t347_big.js&c={"n":3000,"m":200000}   n: ağaç yerleşimi, m: düz çizgi sayısı */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),N=cfg.n||3000,M=cfg.m||200000,errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  W.__N=N;W.__M=M;
  const r=await ev(`(async()=>{const L=[],P=(...a)=>{for(const x of a)L.push(String(x));};
    P('0','SECTION','2','BLOCKS');
    /* gövde bloğu (iç içe) */
    P('0','BLOCK','8','0','2','GOVDE','70','0','10','0','20','0','30','0','0','CIRCLE','8','AGAC','10','0','20','0','30','0','40','0.3','0','ENDBLK','8','0');
    /* isimsiz dinamik ağaç bloğu: 150 çizgi + tarama + gövde */
    P('0','BLOCK','8','0','2','*U12','70','1','10','0','20','0','30','0');
    for(let i=0;i<150;i++){const a=i/150*2*Math.PI,b=(i+1)/150*2*Math.PI;P('0','LINE','8','AGAC','62','3','10',(2*Math.cos(a)).toFixed(6),'20',(2*Math.sin(a)).toFixed(6),'30','0','11',(2*Math.cos(b)).toFixed(6),'21',(2*Math.sin(b)).toFixed(6),'31','0');}
    P('0','HATCH','8','AGAC','62','30','10','0','20','0','30','0','210','0','220','0','230','1','2','ANSI31','70','0','71','0','91','1','92','2','72','0','73','1','93','4',
      '10','-1','20','-1','10','1','20','-1','10','1','20','1','10','-1','20','1','97','0','75','0','76','1','52','0','41','1','77','0','78','1','53','45','43','0','44','0','45','-0.0883883','46','0.0883883','79','0','98','0');
    P('0','INSERT','8','0','2','GOVDE','10','0','20','0','30','0');
    P('0','ENDBLK','8','0','0','ENDSEC','0','SECTION','2','ENTITIES');
    for(let i=0;i<__N;i++){const x=(i%100)*6,y=Math.floor(i/100)*6,mx=i%7===0;P('0','INSERT','8','0','2','*U12','10',x,'20',y,'30','0','41',mx?-1:1,'42','1','43','1','50',(i*13)%360);}
    for(let i=0;i<__M;i++){const x=(i%1000)*.6,y=-10-Math.floor(i/1000)*.6;P('0','LINE','8','YOL','10',x,'20',y,'30','0','11',x+.5,'21',y,'31','0');}
    P('0','ENDSEC','0','EOF');
    const t0=performance.now(),R=parseDXF(L.join('\\n')),t1=performance.now(),res=importRaw(R,'t347'),t2=performance.now();
    finishImport(res,'t347.dxf');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
    V.az=-Math.PI/2;V.el=ELMAX;updCam();zoomFit(false);updCam();requestRender();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const t3=performance.now();await new Promise(r=>setTimeout(r,800));
    /* kare süresi: 24 adım yakınlaş/uzaklaş (her adım bir çizim) */
    const FT=[];for(let i=0;i<24;i++){V.d*=i<12?.85:1/.85;updCam();requestRender();const a=performance.now();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));FT.push(performance.now()-a);}
    const FT0=FT.map(Math.round);FT.sort((x,y)=>x-y);
    const GC=()=>{try{(window.gc||parent.gc)&&(window.gc||parent.gc)();}catch(_){}};GC();const mem0=performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):-1,E=doc.entities,ins=E.filter(e=>e.t==='ins');let ex=0,exH=0;for(const e of ins){const q=insEnts(e);ex+=q.length;exH+=q.filter(c=>c.t==='hatch').length;}
    /* blok örneklemesi = eski açma: her yerleşim için dönüşümle çizilen noktalar insEnts ile açılan nesnelerin noktalarıyla aynı */
    let dmax=0;for(const e of ins.filter((_,i)=>i%97===0)){const lo=insLocal(e),m=insM(e),A=[];for(const g of lo.g.filter(g=>g.col)){for(let k=0;k<g.a.length;k+=3)A.push([m[0]*g.a[k]+m[1]*g.a[k+1]+m[5],m[2]*g.a[k]+m[3]*g.a[k+1]+m[6]]);}
      const Bp=[];for(const c of insEnts(e))if(c.t==='line'){const w=wirePts(c),a=w.a,n=a.length/3;if(w.pairs)for(let k=0;k+5<a.length;k+=6){Bp.push([a[k],a[k+1]],[a[k+3],a[k+4]]);}else for(let i=0;i+1<n||(w.closed&&i<n&&n>2);i++){Bp.push([a[i*3],a[i*3+1]],[a[((i+1)%n)*3],a[((i+1)%n)*3+1]]);}}
      const so=X=>X.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);so(A);so(Bp);if(A.length!==Bp.length)dmax=Infinity;else for(let i=0;i<A.length;i++)dmax=Math.max(dmax,Math.hypot(A[i][0]-Bp[i][0],A[i][1]-Bp[i][1]));}
    GC();const msg=$('#toast')?$('#toast').textContent:'';
    return {n:E.length,ins:ins.length,lines:E.filter(e=>e.t==='line').length,hat:E.filter(e=>e.t==='hatch').length,ex,exH,ndrop:res.ndrop||0,tp:Math.round(t1-t0),ti:Math.round(t2-t1),tall:Math.round(t3-t0),fmed:Math.round(FT[12]),fmax:Math.round(FT[23]),ft:FT0.join(" "),
      dmax,blk:Object.keys(doc.blocks||{}).length,mem0,mem:performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):-1,msg:msg.slice(0,240)};})()`);
  log(JSON.stringify(r));
  const want=N*(150+1+1)+M;
  chk(r.ndrop===0,'atlanan nesne yok ('+r.ndrop+')');
  chk(r.ins===N,'ağaçlar blok yerleşimi olarak kaldı: '+r.ins+' / '+N);
  chk(r.lines===M,'düz çizgiler tam: '+r.lines+' / '+M);
  chk(r.ex===N*152&&r.exH===N,'blokların içi tam: '+r.ex+' nesne ('+N+'×152), tarama '+r.exH);
  chk(r.ins+r.lines+r.ex>=want,'çizilen toplam '+(r.lines+r.ex)+' ≥ '+want);
  chk(r.dmax<1e-9,'blok örneklemesi açılmış nesnelerle aynı (dönmüş/aynalı, en büyük fark '+r.dmax+')');
  chk(errs.length===0,'sayfa hatası yok'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  log(`SONUÇ ${ok}/${ok+bad}`);
}
