/* t405: SHX yazı tipindeki (txt, romans…) Türkçe ğ ş ı İ harfleri AutoCAD'de "?" çıkabilir (Autodesk görüntüleyicide 'Döndürülmüş' → 'Döndürülmü?').
   Kayıt stili değiştirmez, DXF/DWG kaydında sayar ve uyarır. veri/t376_kaynak.dxf: txt stilinde 2 yazı (TEXT 'Döndürülmüş', MTEXT 'İkinci satır şğüöçı'). */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t405');finishImport(res,'t405');await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){}
    const tx=doc.entities.filter(e=>e.t==='text').map(e=>[e.fn||'',e.text]);
    const s=dxf2013(1),X=dxf2013.last||{},m=shxTrMsg(X);
    const st=(s.match(/ 7\\r\\nStandard\\r\\n/g)||[]).length,sf=/STYLE\\r\\n(?:(?!ENDTAB)[\\s\\S])*? 2\\r\\nStandard\\r\\n(?:(?!ENDTAB)[\\s\\S])*? 3\\r\\ntxt\\r\\n/.test(s);
    loadDoc(newDoc());doc.entities.push({id:'a1',t:'text',p:[0,0,0],h:10,text:'Şişli ığüşöç İĞÜŞÖÇ',l:doc.layers[0].id,rot:0,al:'l'});indexLayers();
    dxf2013(1);const X2=dxf2013.last||{};
    return {err:X.err||0,tx,n:X.shxTr||0,m,st,sf,n2:X2.shxTr||0,m2:shxTrMsg(X2)};})()`);
  log('yazılar '+JSON.stringify(A.tx));chk(!A.err,'DXF yazılırken hata yok: '+A.err);
  chk(A.n===A.tx.filter(t=>/^(txt|romans|simplex|romand|scripts)$/.test(t[0])&&/[ğĞşŞıİ]/.test(t[1])).length&&A.n>0,'SHX yazı tipinde Türkçe harfli yazılar sayıldı: '+A.n);
  chk(/DİKKAT|NOTE/.test(A.m)&&/değiştirilmedi|not changed/.test(A.m),'kayıt iletisinde uyarı var, stil değiştirilmediği söyleniyor: '+A.m.slice(0,90));
  chk(A.st>=2&&A.sf,'yazı stili dosyada korunuyor: yazılar özgün Standard stiline bağlı, stil tablosunda Standard = txt: '+A.st+', '+A.sf);
  chk(A.n2===0&&A.m2==='','Pergel\\u0027in kendi yazısı (Arial, ttf) Türkçe harfli: uyarı yok');
  log('SONUÇ '+ok+'/'+(ok+bad));}
