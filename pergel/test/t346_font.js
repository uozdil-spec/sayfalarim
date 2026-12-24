/* t346: DWG/DXF yazı tipleri — stil tablosu (SHX/TTF), genişlik çarpanı, eğiklik, hizalı/sığdır TEXT, MTEXT \f, satır kaydırma,
   AutoCAD'in DWG'ye kaydettiği MTEXT genişlikleriyle (extentsWidth) karşılaştırma, Hershey harf genişlikleri, Türkçe harfler, pafta SVG.
   Yerel deneme: yazı tipleri (Arimo/Tinos/Cousine/Carlito, SIL OFL) yerel dosyadan yönlendirilir; canlıda Google Fonts'tan iner.
   kosu.html?s=t346_font.js&c={"draw":1}   draw: örnek yazıları ekrana koy (görsel karşılaştırma) */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  await ev(`fontsLoad(['arimo','tinos','cousine','carlito'])`);
  /* 1. yazı tipi eşleştirme */
  const FK=[['txt','','txt',1],['txt.shx','','txt',1],['romans.shx','','romans',0],['SIMPLEX.SHX','','simplex',0],['romanc.shx','','romand',1],['arial.ttf','','arimo',0],['','Arial','arimo',0],['times.ttf','','tinos',0],['cour.ttf','','cousine',0],
    ['calibri.ttf','','carlito',0],['tahoma.ttf','','arimo',1],['isocp.shx','','simplex',1],['C:\\\\Fonts\\\\ARIAL.TTF','','arimo',0]];
  W.__fk=FK;const fk=ev('__fk.map(q=>fontKey(q[0],q[1]))');FK.forEach((q,i)=>chk(fk[i].k===q[2]&&!!fk[i].ap===!!q[3],'yazı tipi '+JSON.stringify(q[0]||q[1])+' → '+fk[i].k+(fk[i].ap?' (yaklaşık)':'')));
  /* 2. Hershey harf genişlikleri (veriden: R−L, büyük harf 21 birim) */
  const hs=ev(`(()=>{const G=hsParse('simplex'),R=hsParse('romans');return {H:G['H'].R-G['H'].L,i:G['i'].R-G['i'].L,sp:G[' '].R-G[' '].L,w:hsW('HiH','simplex'),rH:R['H'].R-R['H'].L,tr:'çğışöüİÇĞŞÖÜ°²³±Ø'.split('').filter(c=>!G[c]).join(''),dot:G['ı'].S.length<G['i'].S.length}})()`);
  chk(hs.H===22&&hs.i===8&&hs.sp===16,'simplex H 22, i 8, boşluk 16 birim (Hershey verisi)');
  chk(Math.abs(hs.w-(22+8+22)/21)<1e-12,'simplex "HiH" genişliği (22+8+22)/21·h = '+hs.w.toFixed(4)+'·h');
  chk(hs.tr==='','Türkçe harfler ve °²³±Ø Hershey\'de var'+(hs.tr?' — eksik: '+hs.tr:''));chk(hs.dot,'ı noktasız');
  /* 3. txt kalıbı ↔ AutoCAD'in kaydettiği genişlikler (DWG MTEXT extentsWidth), sınır 1/6 yükseklik */
  const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
  for(const fn of ['example_2018.dwg','2000/TS1.dwg']){
    let buf;try{buf=await (await fetch(RAW+fn)).arrayBuffer();}catch(e){chk(false,fn+' indirilemedi');continue;}W.__buf=buf;
    const R=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
        const raw=dwgToRaw(db),M=[];const walk=L=>{for(const r of L||[]){if(r.type==='MTEXT'&&r.aw>0)M.push(r);if(r.items)walk(r.items);}};walk(raw.ents);for(const b of Object.values(raw.blocks||{}))walk(b.ents);
        const out=[];for(const r of M){const S2=rawStyle(raw,r),h=mtLead(r.text,S2,r.h),ls=mtextLines(r.text,h,r.w||0,{fn:S2.fn});const w=Math.max(...ls.map(x=>textW({text:x,h,fn:S2.fn})));
          out.push([mtextPlain(r.text),h,r.aw,w,ls.length,S2.fn]);}
        const res=importRaw(raw,'t346');return {sty:raw.styles,out,fap:res.fap,tx:res.doc.entities.filter(e=>e.t==='text').slice(0,3).map(e=>[e.text,e.fn,e.wf||1])};})()`);
    chk(R.out.length>0&&R.out.every(q=>q[5]==='txt'),fn+': '+R.out.length+' MTEXT, stil txt');
    let mx=0,mr=0;for(const q of R.out){const d=Math.abs(q[3]-q[2])/q[1];mx=Math.max(mx,d);mr=Math.max(mr,Math.abs(q[3]-q[2])/q[2]);}
    chk(mx<=1/6+1e-9,fn+': genişlik farkı en çok '+mx.toFixed(3)+'·h ≤ 1/6 (göreli en çok %'+(mr*100).toFixed(1)+'; ör. '+R.out.slice(0,3).map(q=>JSON.stringify(q[0])+' '+q[3].toFixed(3)+'/'+q[2].toFixed(3)).join(', ')+')');
    chk(R.fap.includes('txt'),fn+': açılış iletisinde "yaklaşık yazı tipi: txt"');
  }
  /* 4. DXF: STYLE tablosu, genişlik çarpanı, eğiklik, sığdır/hizalı TEXT, MTEXT \f */
  const dx=['0','SECTION','2','TABLES','0','TABLE','2','STYLE',
    '0','STYLE','2','Standard','3','txt','4','','40','0','41','1','50','0',
    '0','STYLE','2','DAR','3','romans.shx','40','0','41','0.8','50','15',
    '0','STYLE','2','YAZI','3','arial.ttf','40','0','41','1','50','0',
    '0','STYLE','2','TNR','3','','41','1','50','0','1001','ACAD','1000','Times New Roman',
    '0','ENDTAB','0','ENDSEC','0','SECTION','2','ENTITIES',
    '0','TEXT','8','0','10','0','20','0','30','0','40','2','1','Peyzaj HiH','7','DAR',
    '0','TEXT','8','0','10','0','20','10','30','0','40','2','1','Arial yazı','7','YAZI',
    '0','TEXT','8','0','10','0','20','20','30','0','40','2','1','HiH','7','DAR','41','1.25','51','-10',
    '0','TEXT','8','0','10','0','20','30','30','0','40','2','1','HiH','7','DAR','72','5','11','30','21','30','31','0',
    '0','TEXT','8','0','10','0','20','40','30','0','40','2','1','HiH','7','DAR','72','3','11','20','21','40','31','0',
    '0','MTEXT','8','0','10','0','20','60','30','0','40','2.5','41','0','71','1','1','{\\fArial|b1|i0|c162|p34;Kalın Arial}','7','Standard',
    '0','MTEXT','8','0','10','0','20','70','30','0','40','2.5','41','0','71','1','1','Times yazı','7','TNR',
    '0','ENDSEC','0','EOF'].join('\n');
  W.__dx=dx;const dr=await ev(`(async()=>{const R=parseDXF(__dx);await fontsLoad(rawFonts(R));const res=importRaw(R,'t346dx');const T=res.doc.entities.filter(e=>e.t==='text');
      const H=hsW('Peyzaj HiH','romans'),HH=hsW('HiH','romans');mctx.font='400 100px "Arimo"';const ar=mctx.measureText('Arial yazı').width/(100*ttCap('arimo'));
      return {T:T.map(e=>({x:e.text,fn:e.fn,wf:e.wf||1,ob:e.ob||0,h:e.h,rot:e.rot,w:textW(e),bo:e.bo||0,p:e.p})),H,HH,ar,cap:ttCap('arimo'),capT:ttCap('tinos'),fl:document.fonts.check('400 100px "Arimo"'),fap:res.fap,rf:rawFonts(R)};})()`);
  const g=x=>dr.T.find(e=>e.x===x&&(x!=='HiH'||true));const T0=dr.T[0],T1=dr.T[1];
  chk(dr.fl,'Arimo yüklendi (yerelde yönlendirilmiş SIL OFL dosyası)');
  chk(dr.cap===.7163&&dr.capT===.6621,'büyük harf oranı asıl yazı tipinden: Arial '+dr.cap.toFixed(4)+', Times '+dr.capT.toFixed(4));
  chk(T0&&T0.fn==='romans'&&Math.abs(T0.wf-.8)<1e-12&&Math.abs(T0.ob-15)<1e-12,'DAR stili: romans, genişlik .8, eğiklik 15°');
  chk(T0&&Math.abs(T0.w-dr.H*2*.8)<1e-9,'romans genişliği Σ(R−L)/21·h·0,8 = '+(dr.H*2*.8).toFixed(4));
  chk(T1&&T1.fn==='arimo'&&Math.abs(T1.w-dr.ar*2)<1e-9,'arial.ttf → Arimo, genişlik '+T1.w.toFixed(4)+' (Arial ile harf genişlikleri aynı)');
  const t2=dr.T.filter(e=>e.x==='HiH');
  chk(t2[0]&&Math.abs(t2[0].wf-1.25)<1e-12&&Math.abs(t2[0].ob+10)<1e-12,'yazının kendi genişliği 1,25 ve eğikliği −10° stilden önce gelir');
  chk(t2[1]&&Math.abs(t2[1].w-30)<1e-9&&Math.abs(t2[1].h-2)<1e-12,'sığdır: genişlik 30 (başlangıç–bitiş), yükseklik 2 kaldı (wf '+(t2[1]?t2[1].wf.toFixed(4):'')+')');
  chk(t2[2]&&Math.abs(t2[2].w-20)<1e-9&&Math.abs(t2[2].h-2*20/(dr.HH*2*.8))<1e-9,'hizalı: genişlik 20, yükseklik oranla '+(t2[2]?t2[2].h.toFixed(4):''));
  const m1=dr.T.find(e=>e.x==='Kalın Arial'),m2=dr.T.find(e=>e.x==='Times yazı');
  chk(m1&&m1.fn==='arimo'&&m1.bo===1,'MTEXT \\fArial|b1 → Arimo kalın');chk(m2&&m2.fn==='tinos','Times New Roman (stil adı) → Tinos');
  chk(!dr.fap.includes('romans')&&!dr.fap.includes('arial'),'romans/Arial yaklaşık sayılmadı, yalnız txt: '+JSON.stringify(dr.fap));
  /* 5. satır kaydırma gerçek harf genişliğiyle */
  W.__lt='Bitkisel toprağın temini kazılması ve kullanılması yapılan bitkisel toprak hesaplamasında alan içindeki tüm yeşil alanlar';
  const wr=ev(`(()=>{const h=2.5,w=40,o={fn:'romans',wf:.8},L=mtextLines(__lt,h,w,o),M=x=>textW(Object.assign({text:x,h},o));return {L,ws:L.map(M),nx:L.slice(0,-1).map((l,i)=>M(l+' '+L[i+1].split(' ')[0])),L0:mtextLines(__lt,h,w).length};})()`);
  chk(wr.L.length>1&&wr.ws.every(x=>x<=40*1.001)&&wr.nx.every(x=>x>40),'romans ×0,8 kaydırma: '+wr.L.length+' satır (eski tek yazı tipiyle '+wr.L0+'), her satır ≤ 40, sonraki sözcük sığmaz');
  /* 6. pafta SVG: Hershey çizgi yolu + TrueType textLength */
  const sv=ev(`(()=>{const d=newDoc();d.name='t346pf';d.units='m';const E=[{t:'text',l:1,id:1,p:[0,0,0],h:2,rot:0,al:'l',text:'HiH',fn:'romans',wf:.8,ob:15},{t:'text',l:1,id:2,p:[0,10,0],h:2,rot:0,al:'l',text:'Arial',fn:'arimo'},{t:'line',l:1,id:3,p1:[-5,-5,0],p2:[40,20,0]}];d.entities=E;d.nextId=4;loadDoc(d,true);
      const t=doc.entities[0],u=doc.entities[1];return {a:txSvg(t,0,0,2,'#000'),b:txSvg(u,0,0,2,'#000'),W:textW(u)};})()`);
  chk(/^<path[^>]*skewX\(-15(\.0+)?\)[^>]*d="M/.test(sv.a),'paftada romans çizgi yolu (eğiklik skewX)');
  const tl=+(sv.b.match(/textLength="([\d.]+)"/)||[])[1];chk(/font-family="Arimo/.test(sv.b)&&Math.abs(tl-sv.W)<2e-3,'paftada Arimo, textLength = ekran genişliği '+sv.W.toFixed(3));
  /* 7. ekran: hata yok, çizim */
  const dw=await ev(`(async()=>{const R=parseDXF(__dx);await fontsLoad(rawFonts(R));const res=importRaw(R,'t346ek');finishImport(res,'t346.dxf');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
      V.az=-Math.PI/2;V.el=ELMAX;updCam();zoomFit(false);updCam();requestRender();await new Promise(r=>setTimeout(r,500));return {n:doc.entities.filter(e=>e.t==='text'&&e.fn).length};})()`);
  chk(dw.n===7,'ekrana '+dw.n+' yazı (stil yazı tipiyle)');
  if(cfg.draw)await new Promise(r=>setTimeout(r,800));
  chk(errs.length===0,'sayfa hatası yok'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  log(`SONUÇ ${ok}/${ok+bad}`);
}
