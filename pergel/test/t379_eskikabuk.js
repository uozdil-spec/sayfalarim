/* 20261226-1526'da Kabuk aracıyla kaydedilmiş çizim (geçmişte 'Çıkar' + iç katı B): açılınca ölçü değişirse ne olur */
async function T(ev,log,W){let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));})()`);
  /* eski yol: hfShellRec olmadan */
  let q=J(`const b=addEnt({t:'box',p:[0,0,0],sx:80,sy:50,sz:30,rot:0,l:1});const inn=shellInner(b,5);const r=boolRun('s',b,[{occ:occShape(inn)}]);const d=JSON.parse(JSON.stringify(cleanDoc(doc)));loadDoc(d);const e=doc.entities.find(x=>x.br);const C=hfChain(e.id);return {id:e.id,k:C.map(f=>f.k+(f.op||'')),v:VOL(e.id)}`);
  chk('Eski kayıt açıldı: Kutu + Çıkar, hacim 120000 − 70·40·25',q.k.join()==='prim,ops'&&Math.abs(q.v-50000)<1e-6,JSON.stringify(q));
  q=J(`const f=hfChain(${q.id})[0];hfApply(f,()=>{f.P.sx=100;});const e=doc.entities.find(x=>x.br);return {v:VOL(e.id),k:hfChain(e.id).map(f=>f.k+(f.op||''))}`);
  log('Eski kayıtta kutu X 80 → 100: hacim '+q.v+' (doğrusu 150000 − 90·40·25 = 60000; eski iç katı kalırsa 150000 − 70·40·25 = 80000) '+JSON.stringify(q.k));
  log('SONUÇ: '+ok+'/'+n);}
