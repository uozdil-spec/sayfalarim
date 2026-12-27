async function T(ev,log,W){
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  const r=ev(`(()=>{const P=parseDXF(__tx);const R=importRaw(P,'a');const o={pxcf:P.xcf,dxcf:R.doc.xcf};loadDoc(R.doc,true);o.doc=doc.xcf;const s=dxf2013(1);const j=s.indexOf('XCLIPFRAME');o.w=JSON.stringify(s.slice(j-5,j+40));return o;})()`);
  log(JSON.stringify(r));
}
