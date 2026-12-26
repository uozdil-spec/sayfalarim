/* t372: DWG/DXF eğri ve elips yayı kesinliği (26.12.2026, Uğur: "Yaklaşık sonuç olmaz, kesin olmalı").
   1) Yalnız geçtiği noktaları kayıtlı DWG eğrisi AutoCAD yöntemiyle kurulur: AutoCAD'in aynı çizimi DXF'e yazarken koyduğu kontrol noktalarıyla karşılaştırılır.
   2) Uç teğeti olmayan eğri: ezdxf'in (fit_points_to_cad_cv) bağımsız sonucuyla karşılaştırılır.
   3) DWG eğrileri kapalı sanılmıyor (eski hata: splineflags 9 → kapalı).
   4) X ve Y'de farklı ölçekli bloktaki yaylı çoklu çizgi: elips yayı, alan ve boy kapalı formül / seriyle.
   Deney dosyaları LibreDWG deney verisinden açılışta indirilir (depoya konmaz) (example_2018.dwg, example_2000.dxf AutoCAD çıktısı, 2018/Spline.dwg). */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/',MAPF={'dl_example_2018.dwg':'example_2018.dwg','dl_2018_Spline.dwg':'2018/Spline.dwg'};
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const dwg=async fn=>{W.__buf=await (await fetch(RAW+(MAPF[fn]||fn))).arrayBuffer();return await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
      const res=importRaw(dwgToRaw(db),'t372');return {apx:Array.isArray(res.apx)?res.apx:Object.keys(res.apx||{}),P:res.doc.entities.filter(e=>e.t==='poly'&&e.nb).map(e=>({cl:!!e.closed,qa:e.qa||0,qr:e.qr||'',nb:e.nb,f0:e.pts[0],q:entQty(e)}))};})()`);};
  /* 1 */
  const D=await dwg('dl_example_2018.dwg');W.__dx=await (await fetch(RAW+'example_2000.dxf')).text();
  const X=ev(`(()=>{const raw=parseDXF(__dx),S=[];const walk=L=>{for(const r of L||[])if(r.type==='SPLINE')S.push(r);};walk(raw.ents||raw.entities||raw);for(const b of Object.values(raw.blocks||{}))walk(b.ents||b.entities);
      const res=importRaw(raw,'t372x');return {S:S.map(r=>({kn:r.knots,cp:r.ctrl,nf:r.fit.length})),Q:res.doc.entities.filter(e=>e.t==='poly'&&e.nb).map(e=>({q:entQty(e),f0:e.pts[0]}))};})()`);
  const a16=D.P.find(p=>p.nb.cp.length===8),x16=X.S.find(s=>s.nf===6);
  if(a16&&x16){const dk=Math.max(...a16.nb.kn.map((k,i)=>Math.abs(k-x16.kn[i]))),dc=Math.max(...a16.nb.cp.map((p,i)=>Math.hypot(p[0]-x16.cp[i][0],p[1]-x16.cp[i][1])));
    chk(dk<1e-9&&dc<1e-9,'DWG eğrisi (6 nokta, iki uç teğeti) AutoCAD\'in DXF kontrol noktalarıyla aynı: düğüm farkı '+dk.toExponential(1)+', nokta farkı '+dc.toExponential(1)+' (çizim boyu ~900)');
    const xq=X.Q.find(q=>Math.hypot(q.f0[0]-a16.f0[0],q.f0[1]-a16.f0[1])<1e-6);chk(xq&&Math.abs(xq.q.len-a16.q.len)<1e-9*a16.q.len,'aynı eğrinin boyu DWG ve DXF yolundan aynı: '+a16.q.len.toFixed(9)+' = '+(xq?xq.q.len.toFixed(9):'?'));
    chk(!a16.qa,'bu eğri metrajda kesin (YAKLAŞIK değil)');}else chk(false,'eğriler bulunamadı '+JSON.stringify([!!a16,!!x16]));
  chk(D.P.every(p=>!p.cl),'DWG eğrileri kapalı sanılmıyor (eskiden kapalı şekil olarak çiziliyordu)');
  const a89=D.P.find(p=>p.nb.cp.length===7);chk(a89&&a89.qa&&a89.qr==='spt'&&D.apx.includes('spt'),'uydurma toleransı 1,0 olan eğri YAKLAŞIK, nedeni yazılı (AutoCAD yöntemi yayımlanmamış; DXF olarak kaydedilirse kesin)');
  /* 2 ezdxf karşılaştırması: uç teğeti yok (doğal uç) */
  const D2=await dwg('dl_2018_Spline.dwg');const ez={cp:[[28.059004438447758,8.806772793885495],[33.96431483861347,7.721284870772318],[46.51003383959534,5.415186539013982],[33.26775469751687,6.138427445558031],[26.2586590607834,6.5212365245674775]],kn:[0,0,0,0,0.47070322551489857,1,1,1,1]};
  const p2=D2.P[0];if(p2){const L=p2.nb.kn[p2.nb.kn.length-1],dk=Math.max(...p2.nb.kn.map((k,i)=>Math.abs(k/L-ez.kn[i]))),dc=Math.max(...p2.nb.cp.map((p,i)=>Math.hypot(p[0]-ez.cp[i][0],p[1]-ez.cp[i][1])));
    chk(dk<1e-12&&dc<1e-9,'uç teğeti olmayan eğri (doğal uç, C″=0) ezdxf ile aynı: düğüm '+dk.toExponential(1)+', nokta '+dc.toExponential(1));chk(!p2.qa&&!p2.cl,'bu eğri açık ve kesin');}else chk(false,'2018/Spline.dwg eğrisi yok');
  /* iki noktalı eğri: doğal uçta düz çizgi; teğetli: noktalardan geçer */
  const two=ev(`(()=>{const a=fitSpl([[0,0,0],[3,4,0]],null,null,0),b=fitSpl([[0,0,0],[10,0,0]],[0,1,0],[0,-1,0],0);return {la:nbQty({deg:3,kn:a.kn,cp:a.cp}).len,ea:bspline(3,b.kn,b.cp,b.kn[b.kn.length-1]-1e-12),s:bspline(3,b.kn,b.cp,0)};})()`);
  chk(Math.abs(two.la-5)<1e-12,'iki noktalı, teğetsiz eğri = düz çizgi, boy 5 ('+two.la+')');chk(Math.hypot(two.ea[0]-10,two.ea[1])<1e-9&&Math.hypot(two.s[0],two.s[1])<1e-12,'iki noktalı teğetli eğri uç noktalardan geçer');
  /* 3 farklı ölçekli blok: yaylı çoklu çizgi → elips yayı */
  const per=(a,b)=>{const h=((a-b)/(a+b))**2;let s=1,c=1;for(let n=1;n<60;n++){c*=((0.5-n+1)/n);s+=c*c*h**n;}return Math.PI*(a+b)*s;};
  const blk=(sx,sy,rot,body)=>['0','SECTION','2','BLOCKS','0','BLOCK','8','0','2','B','70','0','10','0','20','0','30','0',...body,'0','ENDBLK','8','0','0','ENDSEC','0','SECTION','2','ENTITIES','0','INSERT','8','0','2','B','10','5','20','7','30','0','41',String(sx),'42',String(sy),'43','1','50',String(rot),'0','ENDSEC','0','EOF'].join('\n');
  const circ=['0','LWPOLYLINE','8','0','90','2','70','1','10','-1','20','0','42','1','10','1','20','0','42','1'];
  const slot=['0','LWPOLYLINE','8','0','90','4','70','1','10','0','20','0','10','4','20','0','42','1','10','4','20','2','10','0','20','2','42','1'];/* 4×2 dikdörtgen + iki yarım daire uç: alan 8 + π, çevre 8 + 2π */
  const run=(sx,sy,rot,body)=>{W.__dx2=blk(sx,sy,rot,body);return ev(`(()=>{const res=importRaw(parseDXF(__dx2),'t372b');const E=res.doc.entities.filter(e=>e.t==='poly');return E.map(e=>({ok:eaOk(e),qa:e.qa||entQty(e).qa||0,q:eaOk(e)?eaQty(e):{len:-1,area:-1},apx:Array.isArray(res.apx)?res.apx:Object.keys(res.apx||{})}));})()`);};
  let r=run(2,1,0,circ)[0];chk(r&&r.ok&&!r.qa&&Math.abs(r.q.area-2*Math.PI)<1e-12,'(2,1) blokta daire biçimli çoklu çizgi: alan 2π kesin ('+(r&&r.q.area)+')');
  chk(r&&Math.abs(r.q.len-per(2,1))<1e-12,'(2,1): çevre elips çevresi 9,688448220547676 (Gauss–Kummer serisi) = '+(r&&r.q.len.toFixed(15)));
  r=run(-3,1.5,30,slot)[0];const e2=4.5;chk(r&&r.ok&&Math.abs(r.q.area-e2*(8+Math.PI))<1e-11,'(−3;1,5) aynalı, 30° döndürülmüş blokta yaylı dikdörtgen: alan 4,5·(8+π) = '+(r&&r.q.area));
  chk(r&&Math.abs(r.q.len-(2*12+per(3,1.5)))<1e-11,'aynı şeklin çevresi 24 + elips(3; 1,5) = '+(r&&r.q.len.toFixed(12)));
  chk(r&&!(r.apx||[]).includes('nub'),'açılış iletisinde artık yaklaşık uyarısı yok');
  /* taşı/döndür/aynala sonrası kesin kalır, patlatınca gerçek elips yayları */
  W.__dx2=blk(2,1,0,circ);const t=ev(`(()=>{const d=newDoc();const res=importRaw(parseDXF(__dx2),'t372c');d.entities=res.doc.entities.map((e,i)=>Object.assign(e,{id:i+1,l:1}));d.nextId=d.entities.length+1;d.units='m';loadDoc(d,true);
      const e=doc.entities.find(x=>x.t==='poly');const q0=eaQty(e);
      xfEnt(e,{k:'r',a:40,b:[1,2,0]});xfEnt(e,{k:'m',d:[3,-2,0]});const q1=eaQty(e),ok1=eaOk(e);
      xfEnt(e,{k:'f',a:[0,0,0],b:[1,1,0]});const q2=eaQty(e),ok2=eaOk(e);const ex=explodeOne(e),L=ex.reduce((z,x)=>z+elLen(x.rx,x.ry,x.t1,x.t1+elSpan(x)),0),A0=ex.map(x=>x.t);
      const on=ex.every(x=>{const n=24;for(let k=0;k<=n;k++){const u=x.t1+(elSpan(x))*k/n,p=cPt(x,u,x.rx,x.ry);let best=1e9;for(const q of e.ea)if(q)for(let j=0;j<=2000;j++){const pp=eaAt(q,q[9]+(q[10]-q[9])*j/2000);best=Math.min(best,Math.hypot(pp[0]-p[0],pp[1]-p[1]));}if(best>2e-3){window.__bad=[x,u,p,best];return false;}}return true;});
      return {q0,q1,q2,ok1,ok2,L,A0,on,bad:window.__bad||null};})()`);
  chk(t.ok1&&Math.abs(t.q1.len-t.q0.len)<1e-12&&Math.abs(t.q1.area-t.q0.area)<1e-12,'taşı + döndür sonrası boy/alan aynı, kesin tanım korunur');
  chk(t.ok2&&Math.abs(t.q2.len-t.q0.len)<1e-12&&Math.abs(t.q2.area-t.q0.area)<1e-12,'aynala sonrası boy/alan aynı');
  chk(t.A0.every(x=>x==='ellipse')&&Math.abs(t.L-t.q0.len)<1e-11&&t.on,'Patlat: '+t.A0.length+' gerçek elips yayı, toplam boy aynı ('+t.L.toFixed(12)+'), eğri üstünde');
  /* metraj penceresinde YAKLAŞIK yok */
  chk(errs.length===0,'sayfa hatası yok '+JSON.stringify(errs.slice(0,3)));
  log('SONUÇ '+ok+'/'+(ok+bad));
}
