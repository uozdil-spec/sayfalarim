/* t380: AutoCAD 2018 biçimi (AC1032; AutoCAD 2018–2027 aynı biçimi kullanır) örnekleri: LibreDWG deney verisinin 2018 klasöründeki DWG'ler
   (ve varsa aynı adlı DXF) açılır; hata, nesne sayısı, atlanan türler, YAKLAŞIK işaretleri ve DWG–DXF farkı yazılır.
   Dosyalar açılışta indirilir (depoya konmaz). kosu.html?s=t380_a18.js&c={"b":"a18/","l":"Line,Arc"}  b: yerel klasör (yoksa GitHub) */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/2018/';
const L18='Arc,Constraints,ConstructionLine,Donut,Dynblocks,Ellipse,Helix,Leader,Line,LiveSection1,Multiline,Point,PolyLine3D,Polygon,Polyline,RAY,Spline,Text,alignmentparameterentity,assocmleaderactionbody,assocordinatedimactionbody,assocrestoreentitystateactionbody,assocrotateddimactionbody,assocviewrepactionbody,basepointparameterentity,blockpropertiestablegrip,circle,detailboundary,flipgripentity,flipparameterentity,lineargripentity,linearparameterentity,navisworksmodel,pointparameterentity,polargripentity,pspace_attrib,rotationgripentity,rotationparameterentity,rtext,sectionline,visibilitygripentity,visibilityparameterentity,xygripentity,xyparameterentity';
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const url=f=>cfg.b?cfg.b+'2018_'+f:RAW+f;
  W.__sum=`(res)=>{const d=res.doc;const m={};let n=0;const put=(e,lay)=>{let q={len:0,area:0};try{q=entQty(e);}catch(_){}const k=lay+'|'+e.t+(e.closed?'·k':'');const r=m[k]||(m[k]={n:0,len:0,area:0});r.n++;r.len+=q.len||0;r.area+=q.area||0;n++;};
    const lname=id=>{const l=d.layers.find(x=>x.id===id);return l?l.name:'?';};
    const walk=(e,lay,dep)=>{if(e.t==='ins'&&dep<8){for(const c of insEnts(e,dep))walk(c,c.l!=null&&c.l!==e.l?lname(c.l):lay,dep+1);return;}put(e,lay);};
    for(const e of d.entities)walk(e,lname(e.l),0);return {n,m,npap:res.npap||0,sk:Object.entries(res.skc||{}).map(([k,v])=>k+'×'+v),apx:Object.keys(res.apx||{}),pxy:res.pxy||{},msg:res.msg||'',ly:(d.lyts||[]).filter(l=>l.n||l.vps.length).map(l=>l.nm+':'+l.vps.length+'p:'+(l.n||0)).join(','),lye:(d.lyts||[]).filter(l=>!l.n&&!l.vps.length).length};}`;
  const names=(cfg.l||L18).split(',');const SK={},AP={},PX={},ER=[];
  for(const f of names){
    let bd=null,tx=null;try{const r=await fetch(url(f+'.dwg'));if(r.ok)bd=await r.arrayBuffer();}catch(_){}try{const r=await fetch(url(f+'.dxf'));if(r.ok)tx=await r.text();}catch(_){}
    if(!bd){chk(false,f+' DWG indirilemedi');continue;}
    W.__buf=bd;W.__tx=tx;let A,B=null;
    try{A=await ev(`(async()=>{try{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'a'));}catch(e){return {err:String(e&&e.stack||e).slice(0,300)};}})()`);}catch(e){A={err:String(e).slice(0,300)};}
    if(tx)try{B=ev(`(()=>{try{const S=(${W.__sum});return S(importRaw(parseDXF(__tx),'b'));}catch(e){return {err:String(e&&e.stack||e).slice(0,300)};}})()`);}catch(e){B={err:String(e).slice(0,300)};}
    if(A.err){ER.push(f+' DWG');chk(false,f+' DWG açılmadı: '+A.err);continue;}
    if(B&&B.err){ER.push(f+' DXF');chk(false,f+' DXF açılmadı: '+B.err);}
    for(const t of A.sk)(SK[t]=SK[t]||[]).push(f);for(const t of A.apx)(AP[t]=AP[t]||[]).push(f);for(const t in A.pxy)(PX[t]=PX[t]||[]).push(f);
    let dd='';if(B&&!B.err){const keys=[...new Set([...Object.keys(A.m),...Object.keys(B.m)])].sort(),rl=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(1,Math.abs(x),Math.abs(y));
      const diff=keys.filter(k=>{const a=A.m[k]||{n:0,len:0,area:0},b=B.m[k]||{n:0,len:0,area:0};return a.n!==b.n||!rl(a.len,b.len)||!rl(a.area,b.area);});
      dd=diff.length?' DWG–DXF farkı: '+JSON.stringify(diff.map(k=>[k,A.m[k]&&A.m[k].n||0,B.m[k]&&B.m[k].n||0,+(A.m[k]&&A.m[k].len||0).toPrecision(8),+(B.m[k]&&B.m[k].len||0).toPrecision(8)])):' DWG ve DXF aynı';
      if(cfg.k)chk(!diff.length,f+':'+dd);}
    log(f+': DWG '+A.n+' nesne'+(B&&!B.err?', DXF '+B.n+(B.sk.length?' (DXF atlanan '+JSON.stringify(B.sk)+')':''):'')+(A.npap?" · pafta "+A.npap:"")+(A.sk.length?' · atlanan '+JSON.stringify(A.sk):'')+(A.apx.length?' · YAKLAŞIK '+JSON.stringify(A.apx):'')+(Object.keys(A.pxy).length?' · vekil '+JSON.stringify(A.pxy):'')+dd+(A.lye?' · boş pafta '+A.lye:'')+(A.ly||(B&&B.ly)?' · paftalar DWG ['+A.ly+']'+(B&&!B.err?' DXF ['+B.ly+']':''):''));
    if(B&&!B.err&&(A.ly||B.ly))chk(A.ly===B.ly,f+' paftaları DWG ve DXF aynı');
    chk(true,f+' açıldı');
  }
  log('ATLANAN '+JSON.stringify(SK));log('YAKLAŞIK '+JSON.stringify(AP));log('VEKİL '+JSON.stringify(PX));log('HATA '+JSON.stringify(ER));
  log('SONUÇ '+ok+'/'+(ok+bad));
}
