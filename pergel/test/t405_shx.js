/* t405: SHX yazı tipindeki (txt, romans…) Türkçe ğ ş ı İ harfleri AutoCAD'de "?" çıkabilir (Autodesk görüntüleyicide 'Döndürülmüş' → 'Döndürülmü?').
   Kayıt stili değiştirmez, DXF/DWG kaydında sayar ve uyarır. veri/t376_kaynak.dxf: txt stilinde 2 yazı (TEXT 'Döndürülmüş', MTEXT 'İkinci satır şğüöçı'). */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t405');finishImport(res,'t405');await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){}
    const tx=doc.entities.filter(e=>e.t==='text').map(e=>[e.fn||'',e.text]);
    const s=dxf2013(1),X=dxf2013.last||{},m=shxTrMsg(X);
    const st=(s.match(/ 7\\r\\nPERGEL_TXT/g)||[]).length;
    loadDoc(newDoc());doc.entities.push({id:'a1',t:'text',p:[0,0,0],h:10,text:'Şişli ığüşöç İĞÜŞÖÇ',l:doc.layers[0].id,rot:0,al:'l'});indexLayers();
    dxf2013(1);const X2=dxf2013.last||{};
    const ix=s.indexOf('Döndür');return {dbg:s.slice(Math.max(0,ix-400),ix+40),keys:Object.keys(X),tx,n:X.shxTr||0,m,st,n2:X2.shxTr||0,m2:shxTrMsg(X2)};})()`);
  log('yazılar '+JSON.stringify(A.tx));log('dbg '+JSON.stringify(A.dbg)+' '+JSON.stringify(A.keys));
  chk(A.n===A.tx.filter(t=>/^(txt|romans|simplex|romand|scripts)$/.test(t[0])&&/[ğĞşŞıİ]/.test(t[1])).length&&A.n>0,'SHX yazı tipinde Türkçe harfli yazılar sayıldı: '+A.n);
  chk(/DİKKAT|NOTE/.test(A.m)&&/değiştirilmedi|not changed/.test(A.m),'kayıt iletisinde uyarı var, stil değiştirilmediği söyleniyor: '+A.m.slice(0,90));
  chk(A.st>0,'yazı stili dosyada korunuyor (PERGEL_TXT, txt): '+A.st);
  chk(A.n2===0&&A.m2==='','Pergel\\u0027in kendi yazısı (Arial, ttf) Türkçe harfli: uyarı yok');
  log('SONUÇ '+ok+'/'+(ok+bad));}
