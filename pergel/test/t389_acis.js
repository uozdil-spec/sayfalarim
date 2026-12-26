/* t389: AutoCAD bölge ve 3B katıları (ACIS) kesin geometriyle açılır.
   DWG R2000 (SAT metni) ve R2018 (SAB ikili) aynı sonucu verir; alan/hacim bağımsız formülle denetlenir.
   Dosyalar LibreDWG test-data (a18/, depoya konmaz). */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 const R={};
 const G18=async f=>{let r=await fetch('a18/'+f).catch(()=>null);if(!r||!r.ok)r=await fetch('https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/'+f.replace(/^(2000|2018)_/,'$1/'));return await r.arrayBuffer();};/* yoksa LibreDWG deposundan */
 for(const f of ['example_2000.dwg','example_2018.dwg','2000_TS1.dwg']){W.__buf=await G18(f);
  R[f]=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,0);const raw=dwgToRaw(inst.convert(dwg),inst);const res=importRaw(raw,'${f}');
   const E=res.doc.entities.filter(e=>e.acis);return {nacis:res.nacis,sk:res.skipped,E:E.map(e=>{let v=null,a=null,bb=null;try{const s=e.br?OK.fromBREPBinary(b64d(e.br)):null;if(s){try{v=OK.getVolume(s);}catch(_){}a=OK.getSurfaceArea(s);const b=OK.getBoundingBox(s);bb=[b.xmin,b.ymin,b.zmin,b.xmax,b.ymax,b.zmax];}}catch(x){v='HATA '+x;}return {k:e.acis,t:e.t,v,a,bb};})};})()`);
  log(f+' '+JSON.stringify(R[f]).slice(0,600));}
 const A=R['example_2000.dwg'],B=R['example_2018.dwg'],C=R['2000_TS1.dwg'];
 chk(A.E.length===3&&B.E.length===3,'örnek dosyada 3 ACIS nesnesi açıldı (2 bölge + 1 katı): '+A.E.length+' / '+B.E.length);
 chk(A.E.every((e,i)=>B.E[i]&&B.E[i].k===e.k&&Math.abs(B.E[i].a-e.a)<=1e-9*Math.abs(e.a)&&(e.v==null||Math.abs(B.E[i].v-e.v)<=1e-9*Math.abs(e.v))),'R2000 SAT ile R2018 SAB aynı alan/hacim');
 const reg=A.E.find(e=>e.k==='REGION'),rA=3204.289628864232*4029.147771396724;
 chk(reg&&Math.abs(reg.a-rA)<1e-6*rA,'dikdörtgen bölge alanı = a·b ('+(reg&&reg.a)+' / '+rA+')');
 const so=A.E.find(e=>e.k==='3DSOLID');chk(so&&so.v>0,'örnek katı hacmi pozitif: '+(so&&so.v));
 const cs=C.E.find(e=>e.k==='3DSOLID');chk(cs&&cs.v>0,'TS1 katı hacmi pozitif (ters yön düzeltildi): '+(cs&&cs.v));
 if(cs&&cs.bb){const b=cs.bb,V=(b[3]-b[0])*(b[4]-b[1])*(b[5]-b[2]);chk(Math.abs(cs.v-V)<1e-6*V,'TS1 kutu hacmi = en·boy·yükseklik ('+cs.v+' / '+V+')');}

 /* bağımsız denetim: SAT metninden (R2000) köşe noktaları ve kenar sırasıyla, yüzün tüm halkaları (delikler ters yönde); çokgen alan vektörü A = ½Σ pᵢ×pᵢ₊₁, hacim = ⅓ Σ A·p₀ (ıraksama teoremi) — OCC kullanılmaz */
 const ind=async f=>{W.__buf=await G18(f);return await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const db=inst.convert(inst.dwg_read_data(__buf,0));const out=[];
  for(const e of db.entities||[]){if(!/3DSOLID|REGION/.test(e.type)||typeof e.data!=='string')continue;const L=e.data.split('\\n').slice(3).join(' ').split('#').map(x=>x.trim()).filter(Boolean).map(x=>x.split(/\\s+/));
   const P=t=>+t.slice(1),R=L;let V=0,Ar=0,ok=1;
   for(const r of R){if(r[0]!=='face')continue;let F=[0,0,0];for(let li=P(r[3]);li>=0;li=P(R[li][2])){const lp=R[li];let c0=P(lp[3]),c=c0,pts=[],g=0;do{const ce=R[c],ed=R[P(ce[5])],vi=ce[6]==='forward'?P(ed[2]):P(ed[3]),pt=R[P(R[vi][3])];if(R[P(ed[5])][0]!=='straight-curve')ok=0;pts.push([+pt[2],+pt[3],+pt[4]]);c=P(ce[2]);}while(c!==c0&&++g<1000);
    let a=[0,0,0];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a[0]+=(p[1]*q[2]-p[2]*q[1])/2;a[1]+=(p[2]*q[0]-p[0]*q[2])/2;a[2]+=(p[0]*q[1]-p[1]*q[0])/2;}
    V+=(a[0]*pts[0][0]+a[1]*pts[0][1]+a[2]*pts[0][2])/3;F=[F[0]+a[0],F[1]+a[1],F[2]+a[2]];}Ar+=Math.hypot(F[0],F[1],F[2]);}
   out.push({k:e.type,V:Math.abs(V),A:Ar,ok});}return out;})()`);};
 const IA=await ind('example_2000.dwg'),IC=await ind('2000_TS1.dwg');log('bağımsız '+JSON.stringify(IA)+' '+JSON.stringify(IC));
 for(const [nm,I,X] of [['örnek',IA,A],['TS1',IC,C]])I.forEach((q,i)=>{const e=X.E[i];if(!e||!q.ok)return chk(false,nm+' '+q.k+' bağımsız denetim yapılamadı');
  if(q.k==='REGION')chk(Math.abs(e.a-q.A)<=1e-9*q.A,nm+' bölge alanı = köşelerden çokgen alanı ('+e.a+' / '+q.A+')');
  else chk(Math.abs(e.v-q.V)<=1e-9*q.V&&Math.abs(e.a-q.A)<=1e-9*q.A,nm+' katı hacmi ve yüzey alanı = köşelerden ıraksama teoremi ('+e.v+' / '+q.V+', '+e.a+' / '+q.A+')');});

 /* DXF: R2000 (SAT, AutoCAD harf değiştirmesi) ve R2018 (SAB, ACDSDATA bölümü); dosyalar ezdxf ile üretildi (t389_uret.py) */
 const D={};for(const f of ['t389_2000.dxf','t389_2018.dxf']){W.__tx=await (await fetch('veri/'+f)).text();
  D[f]=await ev(`(()=>{const res=importRaw(parseDXF(__tx),'${f}');return {nacis:res.nacis,sk:res.skipped,E:res.doc.entities.filter(e=>e.acis).map(e=>{const s=OK.fromBREPBinary(b64d(e.br));let v=0;try{v=OK.getVolume(s);}catch(_){}const b=OK.getBoundingBox(s);return {k:e.acis,v,a:OK.getSurfaceArea(s),bb:[b.xmin,b.ymin,b.zmin,b.xmax,b.ymax,b.zmax]};})};})()`);log(f+' '+JSON.stringify(D[f]).slice(0,500));}
 for(const f in D){const E=D[f].E,X=[6000,3000,49];chk(E.length===3,f+': 3 ACIS nesnesi açıldı ('+E.length+')');
  if(E.length===3){chk(Math.abs(E[0].v-6000)<1e-9*6000&&Math.abs(E[0].a-2200)<1e-9*2200,f+' kutu 10×20×30: hacim 6000, yüzey 2·(200+300+600) = 2200 ('+E[0].v+', '+E[0].a+')');
   chk(Math.abs(E[0].bb[0])<1e-6&&Math.abs(E[0].bb[5]-30)<1e-6,f+' kutu yerinde (dönüşüm uygulandı; OCC kutusu 1e-7 pay ekler): '+E[0].bb.map(x=>+x.toFixed(9)).join(', '));
   chk(Math.abs(E[1].v-3000)<1e-9*3000,f+' L prizma: (40·10 + 10·20)·5 = 3000 ('+E[1].v+')');
   chk(Math.abs(E[2].a-49)<1e-9*49&&Math.abs(E[2].bb[5]-E[2].bb[2]-4.2)<1e-6,f+' eğik kare bölge 7×7 = 49, yükseklik farkı 7·0,6 = 4,2 ('+E[2].a+')');}}

 /* metraj: açılan katıların hacmi ve bölgenin alanı Özellikler/metraj hesabına girer (entQty) */
 W.__tx=await (await fetch('veri/t389_2018.dxf')).text();
 const MQ=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t389q');finishImport(res,'t389q.dxf');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}return doc.entities.filter(e=>e.acis).map(e=>{const q=entQty(e)||{};return {k:e.acis,v:q.vol,a:q.area};});})()`);
 log('metraj '+JSON.stringify(MQ));
 chk(MQ.length===3&&Math.abs(MQ[0].v-6000)<1e-6&&Math.abs(MQ[1].v-3000)<1e-6,'metrajda katı hacimleri 6000 ve 3000');
 chk(MQ.length===3&&Math.abs(MQ[2].a-49)<1e-6,'metrajda bölge alanı 49');
 /* kaydet-aç: aynı geometri */
 const KA=await ev(`(async()=>{const J=JSON.stringify(cleanDoc());loadDoc(JSON.parse(J));await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}return doc.entities.filter(e=>e.acis).map(e=>{const q=entQty(e)||{};return [e.acis,q.vol,q.area];});})()`);
 chk(JSON.stringify(KA)===JSON.stringify(MQ.map(q=>[q.k,q.v,q.a])),'kaydet-aç sonrası aynı ('+JSON.stringify(KA)+')');

 /* boş bölge (verisi yalnız başlık, gövde yok): AutoCAD'de de görünmez → "boş" sayılır, EKSİK sayılmaz */
 W.__buf=await G18('2018_assocmleaderactionbody.dwg');
 const BE=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const res=importRaw(dwgToRaw(inst.convert(inst.dwg_read_data(__buf,0)),inst),'x');return {e:res.nacisE,sk:res.skipped};})()`);
 chk(BE.e===1&&!BE.sk.some(k=>/REGION|ACIS/.test(k)),'boş bölge boş sayıldı, atlanan listesinde değil ('+JSON.stringify(BE)+')');
 chk(!(A.sk||[]).some(s=>/3DSOLID|REGION/.test(s)),'atlanan listesinde bölge/katı yok');
 log('SONUÇ '+ok+'/'+n);}
