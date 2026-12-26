/* t395: dış başvuru (xref) bağlama. Ev sahibi DXF (mm) ve başvuru DXF'leri (cm) bu denemede yazılır.
   AutoCAD kuralı: başvuru içeriği = yerleşim dönüşümü × birim oranı × (nokta − başvurunun $INSBASE'i); katmanlar "AD|katman", 0 katmanı aynı kalır;
   iç içe başvuru kendi adıyla ("Detay|..."), iç içe üst üste bindirilmiş (overlay) başvuru gösterilmez.
   Beklenen konumlar bu denemenin kendi matris hesabıyla bulunur (Pergel işlevi kullanılmaz). */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 const dxf=(hd,layers,blocks,ents)=>{const o=[];const w=(c,v)=>o.push(String(c),String(v));
   w(0,'SECTION');w(2,'HEADER');for(const [k,v] of hd){w(9,k);if(Array.isArray(v)){w(10,v[0]);w(20,v[1]);w(30,v[2]);}else w(70,v);}w(0,'ENDSEC');
   w(0,'SECTION');w(2,'TABLES');w(0,'TABLE');w(2,'LAYER');for(const [nm,c] of layers){w(0,'LAYER');w(2,nm);w(70,0);w(62,c);w(6,'CONTINUOUS');}w(0,'ENDTAB');w(0,'ENDSEC');
   w(0,'SECTION');w(2,'BLOCKS');for(const b of blocks){w(0,'BLOCK');w(8,'0');w(2,b.n);w(70,b.f||0);w(10,b.b[0]);w(20,b.b[1]);w(30,0);if(b.p)w(1,b.p);for(const e of b.e)for(const q of e)w(q[0],q[1]);w(0,'ENDBLK');w(8,'0');}w(0,'ENDSEC');
   w(0,'SECTION');w(2,'ENTITIES');for(const e of ents)for(const q of e)w(q[0],q[1]);w(0,'ENDSEC');w(0,'EOF');return o.join('\n')+'\n';};
 const LN=(ly,a,b)=>[[0,'LINE'],[8,ly],[10,a[0]],[20,a[1]],[30,0],[11,b[0]],[21,b[1]],[31,0]];
 const CI=(ly,c,r)=>[[0,'CIRCLE'],[8,ly],[10,c[0]],[20,c[1]],[30,0],[40,r]];
 const IN=(ly,nm,p,rot,sx,sy)=>[[0,'INSERT'],[8,ly],[2,nm],[10,p[0]],[20,p[1]],[30,0],[41,sx],[42,sy],[43,Math.abs(sx)],[50,rot]];
 /* ev sahibi: mm; PLAN başvurusu 5 yerde: üstte 30° ×2, aynalı, eşit olmayan ölçek; GRP bloğunda öteleme, GEN bloğunda eşit olmayan ölçek */
 const H=dxf([['$INSUNITS',4]],[['0',7],['DUVAR',1]],[{n:'PLAN',f:4,b:[0,0],p:'..\\ortak\\Plan-A.dwg',e:[]},{n:'GRP',b:[0,0],e:[IN('0','PLAN',[10,0],0,1,1),LN('0',[0,0],[1,1])]},{n:'GEN',b:[0,0],e:[IN('0','PLAN',[0,0],0,2,1),LN('0',[0,0],[1,1])]}],
   [IN('DUVAR','PLAN',[1000,500],30,2,2),IN('DUVAR','PLAN',[0,-2000],0,-1,1),IN('DUVAR','PLAN',[3000,0],0,1,3),IN('0','GRP',[0,5000],0,1,1),IN('0','GEN',[5000,5000],0,1,1),LN('0',[0,0],[100,0])]);
 /* başvuru: cm, taban (10,20); iç blok KAPI, iç içe başvuru Detay, iç içe overlay Ovl */
 const P=dxf([['$INSUNITS',5],['$INSBASE',[10,20,0]]],[['0',7],['Duvar',3],['Pencere',5]],[{n:'KAPI',b:[0,0],e:[LN('Duvar',[0,0],[0,9])]},{n:'Detay',f:4,b:[0,0],p:'Detay.dwg',e:[]},{n:'Ovl',f:12,b:[0,0],p:'Ovl.dwg',e:[]}],
   [LN('Duvar',[10,20],[110,20]),CI('Pencere',[60,70],25),IN('Duvar','KAPI',[30,20],90,1,1),IN('0','Detay',[0,0],0,1,1),IN('0','Ovl',[0,0],0,1,1)]);
 const Dt=dxf([['$INSUNITS',5]],[['0',7],['L1',4]],[],[LN('L1',[0,0],[5,5])]);
 W.__h=H;W.__p=P;W.__dt=Dt;
 await ev(`(async()=>{await openFile(new File([__h],'host.dxf'));await new Promise(r=>setTimeout(r,1500));try{closeModal(false);}catch(e){}return 1;})()`);
 const A=await ev(`(()=>{const M=xrMarks();return {n:M.length,top:M.filter(q=>!q.box).length,box:M.filter(q=>q.box).map(q=>q.box).sort(),txt:M.map(q=>q.e.text),log:document.getElementById('log').textContent.slice(-3000)};})()`);
 log(JSON.stringify(A).slice(0,600));
 chk(A.n===5&&A.top===3&&A.box.join()==='dx_GEN,dx_GRP','açılışta 5 dış başvuru yer tutucusu (3 üstte, GRP ve GEN bloklarında birer)');
 chk(A.txt.every(t=>t.indexOf('PLAN')>=0&&t.indexOf('Plan-A.dwg')>=0),'yer tutucular adı ve yolu yazıyor');
 chk(/dış başvurunun \(xref\) dosyası çizimin içinde değil|external reference\(s\) \(xref\) are not stored/.test(A.log),'açılış iletisi dış başvuruyu ve dosya seçimini söylüyor');
 /* dünya nesneleri: blok yerleşimleri açılır (Pergel'in açma işleviyle) */
 const FLAT=`const flat=()=>{let L=doc.entities.slice();for(let k=0;k<8;k++){const I=L.filter(e=>e.t==='ins');if(!I.length)break;L=L.filter(e=>e.t!=='ins').concat(explodeIns(I));}return L;};const lyN=id=>(doc.layers.find(q=>q.id===id)||{}).name;`;
 const B=await ev(`(async()=>{const k=await xrefLinkFiles([new File([__p],'PLAN-A.dxf')]);${FLAT}const L=flat();
   return {k,left:xrMarks().map(q=>q.e.xf.n),ly:doc.layers.map(l=>[l.name,l.color]),
     dl:L.filter(e=>e.t==='line'&&lyN(e.l)==='PLAN|Duvar').map(e=>[e.p1,e.p2]),ci:L.filter(e=>(e.t==='circle'||e.t==='ellipse')&&lyN(e.l)==='PLAN|Pencere').map(e=>e.t==='circle'?{t:'c',c:e.c,r:e.r}:{t:'e',c:e.c,rx:e.rx,ry:e.ry}),
     undo:undoStack.length,log:document.getElementById('log').textContent.slice(-1500)};})()`);
 log(JSON.stringify(B).slice(0,1500));
 chk(B.k===5,'5 yerleşimin beşi de yerine kondu (dosya adı büyük/küçük harf ve uzantı farkıyla eşleşti)');
 const lyc=Object.fromEntries(B.ly);chk(lyc['PLAN|Duvar']==='#00ff00'&&lyc['PLAN|Pencere']==='#0000ff','katmanlar AutoCAD gibi "PLAN|Duvar", "PLAN|Pencere", renkleri başvurudaki gibi');
 /* beklenen: E = T(p)·Rz·S(sx,sy) [· blok yerleşimi] · S(10) · T(−taban) */
 const mk=(p,rot,sx,sy)=>{const c=Math.cos(rot*Math.PI/180),s=Math.sin(rot*Math.PI/180);return q=>[p[0]+c*sx*q[0]-s*sy*q[1],p[1]+s*sx*q[0]+c*sy*q[1]];};
 const pl=[mk([1000,500],30,2,2),mk([0,-2000],0,-1,1),mk([3000,0],0,1,3),q=>{const a=mk([10,0],0,1,1)(q);return [a[0],a[1]+5000];},q=>{const a=mk([0,0],0,2,1)(q);return [a[0]+5000,a[1]+5000];}];
 const xr=q=>[10*(q[0]-10),10*(q[1]-20)];
 const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<1e-9*Math.max(1,Math.hypot(b[0],b[1]));
 let mt=0;const want=[];for(const f of pl){const a=f(xr([10,20])),b=f(xr([110,20]));want.push([a,b]);if(B.dl.some(l=>near(l[0],a)&&near(l[1],b)||near(l[0],b)&&near(l[1],a)))mt++;}
 chk(mt===5,'duvar çizgisi 5 yerin beşinde de kendi hesabımla aynı yerde (taban noktası, birim oranı ×10, döndürme, aynalama, eşit olmayan ölçek): '+mt+'/5');
 let kd=0;for(const f of pl){const a=f(xr([30,20])),b=f(xr([21,20]));if(B.dl.some(l=>near(l[0],a)&&near(l[1],b)||near(l[0],b)&&near(l[1],a)))kd++;}
 chk(kd===5,'başvurunun içindeki blok (KAPI, 90°) 5 yerde de doğru: '+kd+'/5');
 const c0=pl[0](xr([60,70])),cc=B.ci.find(c=>c.t==='c'&&near(c.c,c0));chk(cc&&Math.abs(cc.r-25*20)<1e-9,'daire 30° ×2 yerleşimde yarıçap 25 cm → 500 mm (×2) doğru');
 const e0=pl[2](xr([60,70])),ee=B.ci.find(c=>c.t==='e'&&near(c.c,e0));chk(ee&&Math.abs(Math.max(ee.rx,ee.ry)-750)<1e-9&&Math.abs(Math.min(ee.rx,ee.ry)-250)<1e-9,'eşit olmayan ölçekte daire elips olur: 250 × 750 mm (kesin)');
 chk(B.left.length===3&&B.left.every(nm=>/Detay$/.test(nm)),'iç içe Detay başvurusu yer tutucu olarak kaldı (PLAN bloğunda 1 — 3 benzer yerleşim bunu paylaşır — ve açılan 2 yerleşimde birer), overlay (Ovl) gösterilmedi: '+B.left.join(','));
 chk(/(5 dış başvuru yerine kondu|Placed 5 external)/.test(B.log)&&/(birim farkı ölçeklendi|unit difference scaled) \(mm>cm\)/.test(B.log),'ileti: yerine kondu + birim farkı');
 chk(/overlay[^·]*: Ovl/.test(B.log)&&(B.log.match(/PLAN: /g)||[]).length===1,'ileti iç içe overlay başvurunun (Ovl) çizilmediğini bir kez söylüyor');
 /* iç içe başvuru */
 const C=await ev(`(async()=>{const k=await xrefLinkFiles([new File([__dt],'Detay.dxf')]);${FLAT}const L=flat();return {k,left:xrMarks().length,d:L.filter(e=>e.t==='line'&&lyN(e.l)==='Detay|L1').map(e=>[e.p1,e.p2])};})()`);
 log(JSON.stringify(C).slice(0,600));
 /* Detay tabanı (0,0), Plan içinde (0,0)'da: Plan içi koordinat = q (cm) → aynı xr ile */
 let dm=0;for(const f of pl){const a=f(xr([0,0])),b=f(xr([5,5]));if(C.d.some(l=>near(l[0],a)&&near(l[1],b)||near(l[0],b)&&near(l[1],a)))dm++;}
 chk(C.k===3&&C.left===0&&dm===5,'iç içe Detay 5 yerde de doğru, yer tutucu kalmadı: '+dm+'/5');
 if(/shot=1/.test(location.search)){const sv=await ev(`(sheetSVG({paper:'A3',land:true})||{}).svg||''`);const im=document.createElement('img');im.src='data:image/svg+xml,'+encodeURIComponent(sv);im.style.cssText='position:fixed;left:0;top:0;width:54%;background:#fff;z-index:20';document.body.appendChild(im);log('pafta SVG '+sv.length+' karakter');}
 const U=await ev(`(()=>{undo();const a=xrMarks().length;redo();return {a,b:xrMarks().length};})()`);
 chk(U.a===3&&U.b===0,'geri al: Detay yer tutucuları geri gelir, yinele: gider');
 const S=await ev(`(()=>{const d=JSON.parse(JSON.stringify(cleanDoc?cleanDoc(doc):doc));${FLAT}const n0=flat().length;loadDoc(d,true);return {n0,n1:flat().length};})()`);
 chk(S.n0===S.n1&&S.n0>0,'kaydet-aç: nesne sayısı aynı ('+S.n0+')');
 /* birim yoksa ölçek yok */
 const H2=H.replace('$INSUNITS\n70\n4','$INSUNITS\n70\n0');W.__h2=H2;
 const D=await ev(`(async()=>{await openFile(new File([__h2],'host2.dxf'));await new Promise(r=>setTimeout(r,1500));try{closeModal(false);}catch(e){}const k=await xrefLinkFiles([new File([__p],'Plan-A.dxf')]);${FLAT}const L=flat();return {k,dl:L.filter(e=>e.t==='line'&&lyN(e.l)==='PLAN|Duvar').map(e=>[e.p1,e.p2])};})()`);
 const a1=pl[0]([0,0]),b1=pl[0]([100,0]);chk(D.k===5&&D.dl.some(l=>near(l[0],a1)&&near(l[1],b1)||near(l[0],b1)&&near(l[1],a1)),'ev sahibinde birim yoksa AutoCAD gibi ölçeklenmez');
 const E=await ev(`(async()=>{const k=await xrefLinkFiles([new File(['x'],'Baska.dxf')],true);return k;})()`);
 chk(E===0,'adı eşleşmeyen dosya hiçbir şey değiştirmez');
 log(ok+'/'+n);
}
