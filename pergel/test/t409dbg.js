async function T(ev,log,W){
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  const r=ev(`(()=>{const R=importRaw(parseDXF(__tx),'a');loadDoc(R.doc,true);const s=dxf2013(1);return {n:s.length,bar:s.indexOf('|')>=0,s:s.replace(/\\r\\n/g,'|')};})()`);
  log('N '+r.n+' BAR '+r.bar);log('<<<'+r.s+'>>>');
}
