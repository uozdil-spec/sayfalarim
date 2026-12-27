/* geçici: example_2018 ölçü yazıları DXF 2018 → DWG → geri */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__buf=await (await fetch(RAW+'example_2018.dwg')).arrayBuffer();
  W.__rd=`async b=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);return db;}`;
  const R=await ev(`(async()=>{const db=await (${W.__rd})(__buf);const res=importRaw(dwgToRaw(db),'a');loadDoc(res.doc,true);
    const pick=d=>{const out=[];const ln=id=>(d.layers.find(x=>x.id===id)||{}).name;const walk=(e,dep)=>{if(e.t==='ins'&&dep<8){for(const c of insEnts(e,dep))walk(c,dep+1);return;}if(e.t==='text'&&Math.abs(e.p[0]-830)<60&&Math.abs(e.p[1]-10749)<60)out.push(JSON.stringify({p:e.p,h:e.h,al:e.al,ml:e.ml,mw:e.mw,mat:e.mat,mhr:e.mhr,ls:e.ls,t:e.text,mtr:e.mtr,rot:e.rot,fn:e.fn,wf:e.wf}));};for(const e of d.entities)walk(e,0);return out;};
    const a=pick(doc);const s=dxf2013(1);const i=s.indexOf('1504');const mt=s.slice(Math.max(0,s.lastIndexOf('MTEXT',i)-10),i+400);
    const c=importRaw(parseDXF(s),'c').doc;const pc=pick(c);loadDoc(res.doc,true);window.__o18b=dxf2013(1);const r=await dwg2018();const db2=await (${W.__rd})(r.b);
    const all=[...db2.entities];for(const b of ((db2.tables||{}).BLOCK_RECORD||{}).entries||[])all.push(...(b.entities||[]));const m=all.filter(e=>e.type==='MTEXT'&&/1504/.test(e.text)).map(e=>JSON.stringify(Object.fromEntries(Object.entries(e).filter(([k])=>!/andle|Id|xdata/.test(k)))));
    const b=importRaw(dwgToRaw(db2),'b').doc;const pb=pick(b);return {a,pc,pb,mt,m};})()`);
  for(const k in R)log(k+': '+(Array.isArray(R[k])?R[k].join('\n  '):R[k]));
  log('SONUÇ 0/0');
}
