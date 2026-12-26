/* t349: DWG aslına uygunluk — çizgi kalınlığı, dosyanın kendi çizgi tipleri, yaylı çoklu çizgi (şişkinlik), elips, eğri tanımı korunur.
   LibreDWG deney dosyaları GitHub'dan indirilir (depoya konmaz). kosu.html?s=t349_dwgsadik.js */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
  for(const fn of ['2018/Dynblocks.dwg','example_2018.dwg']){
    let buf;try{const r=await fetch(RAW+fn);buf=await r.arrayBuffer();}catch(e){chk(false,fn+' indirilemedi');continue;}W.__buf=buf;
    const R=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
      const T=db.tables||{},src=[];const walk=(es,b)=>{for(const e of es||[])if(e.isVisible!==false)src.push([e,b]);};walk(db.entities,'');for(const b of ((T.BLOCK_RECORD||{}).entries||[]))if(!/^\\*(model|paper)_space/i.test(b.name))walk(b.entities,b.name);
      const sb=src.filter(([e])=>(e.type==='LWPOLYLINE'||e.type==='POLYLINE2D')&&(e.vertices||[]).some(v=>v.bulge));const se=src.filter(([e])=>e.type==='ELLIPSE');const ss=src.filter(([e])=>e.type==='SPLINE'&&(e.controlPoints||[]).length>(e.degree||3)&&(e.knots||[]).length);
      /* analytic arc length of each bulge polyline: chord·θ/(2 sin(θ/2)), θ = 4·atan(bulge) */
      const arcL=e=>{const V=e.vertices,n=V.length,cl=!!(e.flag&0x200)||!!(e.flag&1);let L=0;for(let i=0;i<(cl?n:n-1);i++){const a=V[i],b=V[(i+1)%n],c=Math.hypot(b.x-a.x,b.y-a.y),bl=a.bulge||0;if(Math.abs(bl)<1e-12){L+=c;continue;}const th=4*Math.atan(Math.abs(bl));L+=c*th/(2*Math.sin(th/2));}return L;};
      const res=importRaw(dwgToRaw(db),'t349');finishImport(res,'${fn.replace('/','_')}');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
      const own=[...doc.entities];for(const B of Object.values(doc.blocks||{}))own.push(...(B.ents||[]));
      const pb=own.filter(e=>e.t==='poly'&&bgOk(e)),pe=own.filter(e=>e.t==='ellipse'),pn=own.filter(e=>e.t==='poly'&&e.nb);
      const Ls=sb.map(([e])=>arcL(e)).sort((a,b)=>a-b),Lp=pb.map(e=>bgQty(e).len).sort((a,b)=>a-b);
      let dL=0;for(let i=0;i<Math.min(Ls.length,Lp.length);i++)dL=Math.max(dL,Math.abs(Ls[i]-Lp[i])/Math.max(1,Ls[i]));
      /* ellipse: AutoCAD point c + mj cos t + (N×mj)·ratio sin t at three t's against Pergel's cPt */
      let dE=0;for(const [s] of se){const c=s.center,m=s.majorAxisEndPoint,R=Math.hypot(m.x,m.y,m.z||0);const p=pe.find(e=>Math.hypot(e.c[0]-c.x,e.c[1]-c.y)<1e-6&&Math.abs(e.rx-R)<1e-6*Math.max(1,R));if(!p){dE=1e9;break;}
        for(const t of [.3,1.7,4]){const q=cPt(p,t,p.rx,p.ry),x=c.x+m.x*Math.cos(t)-m.y*s.axisRatio*Math.sin(t),y=c.y+m.y*Math.cos(t)+m.x*s.axisRatio*Math.sin(t);dE=Math.max(dE,Math.hypot(q[0]-x,q[1]-y)/Math.max(1,R));}}
      const lwS=src.filter(([e])=>e.lineweight>0&&e.lineweight<24).length,lwP=own.filter(e=>e.lw>0).length;
      const lys=doc.layers.filter(l=>l.lw>0).map(l=>[l.name,l.lw]),lts=Object.keys(doc.ltd||{}),ltE=own.filter(e=>e.lt&&e.lt.startsWith('L:')).length+doc.layers.filter(l=>l.lt&&l.lt.startsWith('L:')).length,ltsE=own.filter(e=>e.lts&&e.lts!==1).length;
      /* fat lines drawn when lineweights are shown */
      doc.lwd=1;wiresDirty=true;rebuildWires();let fat=0,thin=0;wireGroup.traverse(o=>{if(o.type==='LineSegments2')fat++;else if(o.isLineSegments)thin++;});doc.lwd=0;wiresDirty=true;rebuildWires();let fat0=0;wireGroup.traverse(o=>{if(o.type==='LineSegments2')fat0++;});
      /* dashed lines really dashed: segments of a dashed layer polyline > its vertex count */
      const dl=own.find(e=>e.t==='line'&&(e.lt||(LM.get(e.l)||{}).lt||'').startsWith('L:'));let dsh=-1;if(dl){const a=[];pushSegs(a,dl,dl.lt||LM.get(dl.l).lt,[0,0,0]);dsh=a.length/6;}
      /* save and open again keeps everything */
      const js=JSON.stringify(cleanDoc()),d2=JSON.parse(js);const own2=[...d2.entities];for(const B of Object.values(d2.blocks||{}))own2.push(...(B.ents||[]));
      return {sb:sb.length,pb:pb.length,se:se.length,pe:pe.length,ss:ss.length,pn:pn.length,dL,dE,lwS,lwP,lys:lys.slice(0,6),lts,ltd:doc.ltd,ltE,ltsE,fat,fat0,thin,dsh,dlLen:dl?Math.hypot(dl.p2[0]-dl.p1[0],dl.p2[1]-dl.p1[1]):0,
        rt:[own2.filter(e=>e.t==='ellipse').length,own2.filter(e=>e.bv).length,own2.filter(e=>e.nb).length,!!d2.ltd,d2.lwd],sk:res.skipped};})()`);
    log(fn+': '+JSON.stringify(R).slice(0,900));
    chk(R.pb>=R.sb,fn+': yaylı çoklu çizgiler yay olarak kaldı '+R.pb+' / '+R.sb);
    chk(R.sb===0||R.dL<1e-9,fn+': yaylı çoklu çizgi boyu formülle aynı (en büyük göreli fark '+R.dL.toExponential(2)+')');
    chk(R.pe>=R.se,fn+': elipsler elips olarak kaldı '+R.pe+' / '+R.se);
    chk(R.se===0||R.dE<1e-9,fn+': elips noktaları AutoCAD tanımıyla aynı (fark '+R.dE.toExponential(2)+')');
    chk(R.pn>=R.ss,fn+': eğrilerin tanımı (düğüm + kontrol noktası) saklandı '+R.pn+' / '+R.ss);
    chk(R.lwS===0||R.lwP>0||R.lys.length>0,fn+': çizgi kalınlıkları okundu (nesne '+R.lwP+', katman '+JSON.stringify(R.lys)+')');
    if(fn.includes('Dynblocks')){chk(R.lts.includes('DASHED')&&R.ltd.DASHED.length===2,'Dynblocks: DASHED çizgi tipi dosyanın kendi deseniyle '+JSON.stringify(R.ltd&&R.ltd.DASHED));chk(R.ltE>0,'Dynblocks: çizgi tipi kullanan nesne/katman '+R.ltE);
      chk(R.fat>0&&R.fat0===0,'Dynblocks: kalınlık açıkken kalın çizgi '+R.fat+', kapalıyken '+R.fat0);chk(R.lys.some(l=>l[0]==='COLUMN'&&Math.abs(l[1]-.5)<1e-9),'Dynblocks: COLUMN katmanı 0,50 mm (dizin 11)');}
    chk(R.rt[0]===R.pe&&R.rt[1]===R.pb&&R.rt[2]===R.pn,fn+': kaydet-aç sonrası elips/yay/eğri aynı '+JSON.stringify(R.rt));
  }

  /* DXF: kendi çizgi tipi (LTYPE), LTSCALE, nesne ölçeği (48), LWDISPLAY, blok içinde yaylı çoklu çizgi + elips, ölçekli ve döndürülmüş yerleşim */
  {const L=[],P=(...a)=>{for(const x of a)L.push(String(x));};
   P('0','SECTION','2','HEADER','9','$LTSCALE','40','2','9','$LWDISPLAY','290','1','0','ENDSEC');
   P('0','SECTION','2','TABLES','0','TABLE','2','LTYPE','0','LTYPE','2','KESIK','70','0','3','__ . __','72','65','73','4','40','10','49','5','49','-2.5','49','0','49','-2.5','0','ENDTAB',
     '0','TABLE','2','LAYER','0','LAYER','2','L1','70','0','62','1','6','KESIK','370','50','0','ENDTAB','0','ENDSEC');
   P('0','SECTION','2','BLOCKS','0','BLOCK','8','0','2','B1','70','0','10','0','20','0','30','0',
     '0','LWPOLYLINE','8','0','90','3','70','0','10','0','20','0','42','1','10','10','20','0','42','0','10','10','20','5',
     '0','ELLIPSE','8','0','10','20','20','0','30','0','11','6','21','0','31','0','40','0.5','41','0','42','6.283185307179586',
     '0','LINE','8','L1','10','0','20','-5','30','0','11','40','21','-5','31','0','0','ENDBLK','8','0','0','ENDSEC');
   P('0','SECTION','2','ENTITIES','0','LINE','8','L1','48','0.5','10','0','20','0','30','0','11','100','21','0','31','0',
     '0','INSERT','8','0','2','B1','10','200','20','50','30','0','41','2','42','2','43','2','50','30','0','ENDSEC','0','EOF');
   W.__dxf=L.join('\n');
   const R=await ev(`(async()=>{const res=importRaw(parseDXF(__dxf),'d');finishImport(res,'t349.dxf');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
     const ln=doc.entities.find(e=>e.t==='line'),a=[];pushSegs(a,ln,LM.get(ln.l).lt,[0,0,0]);const segs=[];for(let k=0;k<a.length;k+=6)segs.push(+Math.hypot(a[k+3]-a[k],a[k+4]-a[k+1]).toFixed(4));
     const ins=doc.entities.find(e=>e.t==='ins'),ch=insEnts(ins),el=ch.find(e=>e.t==='ellipse'),pb=ch.find(e=>e.t==='poly'&&bgOk(e)),ln2=ch.find(e=>e.t==='line');
     const lo=insLocal(ins),dash=lo.g.reduce((s,g)=>s+g.a.length/6,0);
     return {lt:LM.get(ln.l).lt,ltd:doc.ltd,ltsc:doc.ltsc,lwd:doc.lwd,lw:LM.get(ln.l).lw,lts:ln.lts,n:segs.length,s0:segs.slice(0,4),el:el&&[el.rx,el.ry,el.u.map(x=>+x.toFixed(6))],pbL:pb&&bgQty(pb).len,ln2lts:ln2&&ln2.lts,dash};})()`);
   log('DXF: '+JSON.stringify(R));
   chk(R.lt==='L:KESIK'&&JSON.stringify(R.ltd.KESIK)==='[5,-2.5,0,-2.5]','DXF: çizgi tipi dosyanın kendi deseniyle');
   chk(R.ltsc===2&&R.lwd===1&&Math.abs(R.lw-.5)<1e-12&&R.lts===.5,'DXF: LTSCALE 2, LWDISPLAY açık, katman 0,50 mm, nesne ölçeği 0,5');
   /* desen birimi 2×0,5 = 1: 10 birimlik dönem, 100 birimde 10 dönem → 5 birimlik çizgi + nokta = 20 parça */
   chk(R.n===20&&Math.abs(R.s0[0]-5)<1e-9,'DXF: 100 birimlik çizgi 20 parça, ilk çizgi 5 birim ('+R.n+', '+JSON.stringify(R.s0)+')');
   chk(R.el&&Math.abs(R.el[0]-12)<1e-9&&Math.abs(R.el[1]-6)<1e-9&&Math.abs(R.el[2][0]-Math.cos(Math.PI/6))<1e-6,'DXF: blok içindeki elips ×2 ölçek, 30° dönmüş gerçek elips '+JSON.stringify(R.el));
   /* bulge 1 = yarım daire, kiriş 10 → r 5, yay 5π; ×2 ölçekte 10π + düz 2×5 */
   chk(R.pbL!=null&&Math.abs(R.pbL-(10*Math.PI+10))<1e-9,'DXF: blok içindeki yaylı çoklu çizgi boyu 10π+10 = '+(R.pbL||0).toFixed(9));
   chk(Math.abs(R.ln2lts-2)<1e-12&&R.dash>3,'DXF: ×2 yerleşimde çizgi tipi deseni de büyür (ölçek '+R.ln2lts+'), blok çiziminde kesik parça '+R.dash);
  }

  /* renk geçişi, kalın çoklu çizgi, ışın / sonsuz çizgi, çoklu çizgi (MLINE), eski not (LEADER) */
  const get=async fn=>{try{const r=await fetch(RAW+fn);if(!r.ok)return null;return fn.endsWith('.dxf')?await r.text():await r.arrayBuffer();}catch(e){return null;}};
  const open=async(fn,body)=>{W.__f=await get(fn);if(W.__f==null){chk(false,fn+' indirilemedi');return null;}return ev(`(async()=>{const raw=typeof __f==='string'?parseDXF(__f):(await (async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__f,0);return dwgToRaw(inst.convert(dwg));})());const res=importRaw(raw,'p');finishImport(res,'${fn.replace(/\//g,'_')}');await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){};const own=[...doc.entities];for(const B of Object.values(doc.blocks||{}))own.push(...(B.ents||[]));${body}})()`);};
  {const R=await open('2004/HatchG.dwg',`const h=own.filter(e=>e.t==='hatch');return {n:h.length,g:h.map(e=>[e.pat,e.gr]),op:h.map(e=>e.op)};`);
   if(R){log('HatchG: '+JSON.stringify(R));chk(R.n===2&&R.g.every(x=>x[0]==='grad'),'HatchG.dwg: iki tarama renk geçişli');chk(R.g.some(x=>x[1]&&[x[1].c1,x[1].c2].includes('#0000ff')),'HatchG.dwg: renkler dosyadaki gibi (mavi + sarı/geçiş) '+JSON.stringify(R.g.map(x=>x[1])));}}
  {const R=await open('2000/PlineWidths.dxf',`const w=own.filter(e=>e.t==='poly'&&(e.pw>0||e.pwv));let dA=0,nc=0;for(const e of w){if(!(e.pw>0)||e.bv)continue;const T=wirePts(e).tri;let A=0;for(let k=0;k+8<T.length;k+=9)A+=Math.abs((T[k+3]-T[k])*(T[k+7]-T[k+1])-(T[k+6]-T[k])*(T[k+4]-T[k+1]))/2;const a=wirePts(e).a,nn=a.length/3;let L=0;for(let i=0;i<(e.closed?nn:nn-1);i++){const j=(i+1)%nn;L+=Math.hypot(a[j*3]-a[i*3],a[j*3+1]-a[i*3+1]);}dA=Math.max(dA,Math.abs(A-L*e.pw)/(L*e.pw));nc++;}return {n:w.length,nc,dA,tri:w.map(e=>wirePts(e).tri.length),dbg:w.filter(e=>e.pw>0&&!e.bv).map(e=>{const T=wirePts(e).tri;let A=0;for(let k=0;k+8<T.length;k+=9)A+=Math.abs((T[k+3]-T[k])*(T[k+7]-T[k+1])-(T[k+6]-T[k])*(T[k+4]-T[k+1]))/2;return [e.pts.length,!!e.closed,e.pw,+polyLen(e).toFixed(4),+A.toFixed(4),e.pts.map(q=>q.slice(0,2).map(x=>+x.toFixed(2)))];})};`);
   if(R){log('PlineWidths: '+JSON.stringify(R).slice(0,300));chk(R.n>0&&R.tri.every(x=>x>0),'PlineWidths.dxf: kalın çoklu çizgiler dolu şerit olarak çiziliyor ('+R.n+')');chk(R.nc===0||R.dA<1e-9,'PlineWidths.dxf: sabit kalınlıkta şerit alanı = boy × kalınlık (fark '+R.dA.toExponential(2)+', '+R.nc+' çizgi)');}}
  for(const fn of ['2000/RAY.dwg','2000/ConstructionLine.dwg']){const R=await open(fn,`const l=own.filter(e=>e.t==='line'&&(e.ray||e.xl));return l.map(e=>[e.ray?1:0,e.xl?1:0,e.cg,+((e.p2[0]-e.p1[0])/Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1])).toFixed(6),+((e.p2[1]-e.p1[1])/Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1])).toFixed(6),Math.round(Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1]))]);`);
    if(R){log(fn+': '+JSON.stringify(R));chk(R.length===1&&R[0][2]===1&&R[0][5]>=1000,fn+': '+(fn.includes('RAY')?'ışın':'sonsuz çizgi')+' yardımcı çizgi olarak çizildi');}}
  {const R=await open('2000/Multiline.dwg',`const p=own.filter(e=>e.t==='poly');return {n:p.length,v:p.map(e=>e.pts.length),d:p.length===2?Math.hypot(p[1].pts[1][0]-p[0].pts[1][0],p[1].pts[1][1]-p[0].pts[1][1]):-1};`);
   if(R){log('Multiline: '+JSON.stringify(R));chk(R.n===2&&R.v[0]===6&&Math.abs(R.d-1.153700119057325)<1e-9,'Multiline.dwg: iki çizgi, 6 köşe, 2. köşede aralık dosyadaki 1,1537');}}
  {const R=await open('2000/Leader.dwg',`const p=own.filter(e=>e.t==='poly'&&e.pts.length===3);return {n:p.length,sk:[]}`);if(R){chk(R.n>=1,'Leader.dwg: eski tip not çizgisi çizildi');}}
  chk(!errs.length,'sayfa hatası yok '+JSON.stringify(errs.slice(0,3)));
  log('SONUÇ '+ok+'/'+(ok+bad));}
