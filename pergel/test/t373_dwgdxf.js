/* t373: aynı çizimin DWG'si ve AutoCAD'in yazdığı DXF'i iki yoldan açılır; her katman+türde adet, boy, alan, açık/kapalı ve konum karşılaştırılır.
   Dosyalar LibreDWG deney verisinden açılışta indirilir (depoya konmaz). kosu.html?s=t373_dwgdxf.js&c={"f":"example_2000","v":1}  v: ayrıntılı fark listesi */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__sum=`(res)=>{const d=res.doc;loadDoc(d,true);const out=[];const kind=e=>e.t==='line'&&(e.xl||e.ray)?(e.xl?'sonsuz çizgi ':'ışın ')+e._a+'°':e.t==='poly'?(e.closed?'poly·kapalı':'poly·açık')+(e.nb?'·eğri':'')+(e.bv?'·yaylı':'')+(e.ea?'·elips':''):e.t==='hatch'?'hatch·'+(e.pat||'')+(e.wo?'·örtü':''):e.t==='text'?'text':e.t;
    const put=(e,lay)=>{let q={len:0,area:0};try{q=entQty(e);}catch(_){}if(e.t==='mesh'&&e.v){let A=0;const v=e.v,f=e.f||[];for(let i=0;i+2<f.length;i+=3){const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3,u=[v[b]-v[a],v[b+1]-v[a+1],v[b+2]-v[a+2]],w=[v[c]-v[a],v[c+1]-v[a+1],v[c+2]-v[a+2]];A+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2;}q={len:f.length/3,area:A};}/* sonsuz çizgi ve ışın: boy yok; konum = taban noktası (ışında başlangıç, sonsuz çizgide ortası) + yön */if(e.t==='line'&&(e.xl||e.ray)){const d=[e.p2[0]-e.p1[0],e.p2[1]-e.p1[1]],l=Math.hypot(...d)||1,ang=Math.round(((Math.atan2(d[1],d[0])*180/Math.PI)%(e.xl?180:360)+360)%(e.xl?180:360)*1e6)/1e6;q={len:0,area:0};e={t:'line',xl:e.xl,ray:e.ray,p1:e.ray?e.p1:[(e.p1[0]+e.p2[0])/2,(e.p1[1]+e.p2[1])/2,0],p2:e.ray?e.p1:[(e.p1[0]+e.p2[0])/2,(e.p1[1]+e.p2[1])/2,0],l:e.l,_a:ang};}let c=[0,0];try{const b=new THREE.Box3();const P=e.pts||(e.p1?[e.p1,e.p2]:e.c?[e.c]:e.p?[e.p]:[]);for(const p of P)b.expandByPoint(new THREE.Vector3(p[0],p[1],p[2]||0));if(!b.isEmpty())c=[(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2];}catch(_){}out.push({k:(lay||'')+'|'+kind(e),len:q.len||0,area:q.area||0,qa:q.qa?1:0,c,n:e.t==='text'?String(e.text).slice(0,30):''});};
    const lname=id=>{const l=d.layers.find(x=>x.id===id);return l?l.name:'?';};
    const walk=(e,lay,dep)=>{if(e.t==='ins'&&dep<8){for(const c of insEnts(e,dep))walk(c,c.l!=null&&c.l!==e.l?lname(c.l):lay,dep+1);return;}put(e,lay);};
    for(const e of d.entities)walk(e,lname(e.l),0);return {u:d.units,n:out.length,E:out,sk:res.skipped||[],apx:res.apx||[],pxy:res.pxy||{}};}`;
  const files=cfg.f?[cfg.f]:['example_r14','example_2000','example_2004','example_2007','example_2010','example_2013','example_2018','sample_2018','2000/TS1'];
  for(const f of files){
    let bd,tx;try{bd=await (await fetch(RAW+f+'.dwg')).arrayBuffer();tx=await (await fetch(RAW+f+'.dxf')).text();}catch(e){chk(false,f+' indirilemedi');continue;}
    W.__buf=bd;W.__tx=tx;
    const A=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'a'));})()`);
    const B=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(__tx),'b'));})()`);
    const g=X=>{const m={};for(const e of X.E){const r=m[e.k]||(m[e.k]={n:0,len:0,area:0,qa:0});r.n++;r.len+=e.len;r.area+=e.area;r.qa+=e.qa;}return m;};
    const ga=g(A),gb=g(B),keys=[...new Set([...Object.keys(ga),...Object.keys(gb)])].sort();let diff=[];
    for(const k of keys){const a=ga[k]||{n:0,len:0,area:0},b=gb[k]||{n:0,len:0,area:0},rl=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(1,Math.abs(x),Math.abs(y));if(a.n!==b.n||!rl(a.len,b.len)||!rl(a.area,b.area))diff.push([k,a.n,b.n,+a.len.toPrecision(10),+b.len.toPrecision(10),+a.area.toPrecision(10),+b.area.toPrecision(10)]);}
    if(f==='example_r14')chk(B.pxy.MULTILEADER===1,'R14 DXF: başka sürümün nesnesi (çok oklu açıklama) AutoCAD’in sakladığı görüntüyle çizildi '+JSON.stringify(B.pxy));
    log(f+': DWG '+A.n+' nesne ('+A.u+'), DXF '+B.n+' nesne ('+B.u+'); atlanan DWG '+JSON.stringify(A.sk)+' DXF '+JSON.stringify(B.sk));
    /* bilinen fark: DWG'de yalnız geçtiği noktaları ve toleransı kayıtlı eğri (AutoCAD'in yöntemi yayımlanmamış) — DWG'de YAKLAŞIK işaretliyse ve adet aynıysa kabul */
    const kn=diff.filter(d=>{const a=ga[d[0]],b=gb[d[0]];return a&&b&&a.n===b.n&&a.qa===a.n&&!b.qa&&Math.abs(a.len-b.len)<=.01*Math.max(a.len,b.len);});
    for(const d of kn)log('   bilinen fark (DWG tarafı YAKLAŞIK işaretli) '+JSON.stringify(d));diff=diff.filter(d=>!kn.includes(d));
    for(const d of diff)log('   fark '+JSON.stringify(d));
    if(cfg.v){for(const d of diff.slice(0,6)){const k=d[0],ea=A.E.filter(e=>e.k===k),eb=B.E.filter(e=>e.k===k);const un=(P,Q)=>P.filter(p=>!Q.some(q=>Math.hypot(p.c[0]-q.c[0],p.c[1]-q.c[1])<1e-6*(1+Math.abs(p.c[0]))&&Math.abs(p.len-q.len)<=1e-9*Math.max(1,p.len)&&Math.abs(p.area-q.area)<=1e-9*Math.max(1,p.area)));
      log('     '+k+' yalnız DWG: '+JSON.stringify(un(ea,eb).slice(0,4))+' yalnız DXF: '+JSON.stringify(un(eb,ea).slice(0,4)));}}
    /* konum: farksız gruplarda her nesne öbür yolda aynı yerde, aynı boy ve alanla bulunur */
    let pos=0;const pk=[];for(const k of keys){if(diff.some(d=>d[0]===k)||kn.some(d=>d[0]===k))continue;const ea=A.E.filter(e=>e.k===k),eb=B.E.filter(e=>e.k===k).slice();for(const p of ea){const j=eb.findIndex(q=>Math.hypot(p.c[0]-q.c[0],p.c[1]-q.c[1])<=1e-7*(1+Math.hypot(p.c[0],p.c[1]))&&Math.abs(p.len-q.len)<=1e-9*Math.max(1,p.len)&&Math.abs(p.area-q.area)<=1e-9*Math.max(1,p.area));if(j<0){pos++;if(pk.length<4)pk.push([k,p.c,p.len]);}else eb.splice(j,1);}}
    if(pos)log('   konum farkı '+pos+' '+JSON.stringify(pk));
    chk(A.u===B.u&&diff.length===0&&!pos,f+': DWG ve DXF her katman ve türde aynı ('+keys.length+' grup, fark '+diff.length+', bilinen '+kn.length+')');
  }
  /* kafes ağ: 3×4, açık / N yönünde kapalı (32) / iki yönde kapalı (1+32) → 12 / 16 / 24 üçgen */
  const mg=ev(`(()=>{const P=[];for(let a=0;a<3;a++)for(let b=0;b<4;b++)P.push([b,a,0]);return [0,32,33].map(f=>meshGrid(P,3,4,f).f.length/3);})()`);
  chk(JSON.stringify(mg)==='[12,16,24]','kafes ağ kapalı yönler: '+JSON.stringify(mg));
  log('SONUÇ '+ok+'/'+(ok+bad));
}
