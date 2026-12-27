async function T(ev,log,W){
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  const r=ev(`(()=>{const R=importRaw(parseDXF(__tx),'a');loadDoc(R.doc,true);const xs=doc.entities.filter(e=>e.xc).map(e=>[e.t,e.nm||e.name,JSON.stringify(e.xc).slice(0,200)]);const bx=[];for(const k in (doc.blocks||{})){for(const e of (doc.blocks[k].ents||doc.blocks[k].entities||[]))if(e.xc)bx.push([k,e.t,JSON.stringify(e.xc).slice(0,200)]);}
    const s=dxf2013(1);const ins=[];let i=0;while((i=s.indexOf('\\nINSERT\\r\\n',i+1))>0&&ins.length<6)ins.push(s.slice(i,i+400));const bad=(s.match(/undefined|NaN/g)||[]).length;const xd=(s.match(/ACAD_XDICTIONARY/g)||[]).length;
    let j=s.indexOf('\\nSPATIAL_FILTER');return {xs,bx,bad,xd,ins,sf:j>0?s.slice(j-300,j+500):''};})()`);
  log(JSON.stringify(r,null,1));
  const R=await ev(`(async()=>{try{const r=await dwg2018();return {n:r.b.length,notes:r.notes};}catch(e){return 'ERR '+e+' '+(e.stack||'')}})()`);log(JSON.stringify(R).slice(0,3000));
}
