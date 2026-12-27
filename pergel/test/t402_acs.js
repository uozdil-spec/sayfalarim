/* t402: DWG olarak kaydetme denemesi (yalnız deneme, canlıda yok): Pergel çizimi DXF 2018 olarak yazılır, ACadSharp (MIT, .NET; tarayıcıda
   WebAssembly) bunu DWG 2018'e (AC1032) çevirir, DWG Pergel'in kendi DWG okuyucusuyla (LibreDWG, ACadSharp'tan bağımsız) geri açılır.
   Karşılaştırma: DWG'den açılan ↔ aynı DXF'in Pergel'de yeniden açılmışı (DXF yolu t376'da denetli). LibreDWG deney dosyaları indirilir, depoya konmaz. */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__sum=`(res,keep)=>{const d=res?res.doc:doc;if(res)loadDoc(d,true);const out=[];const kind=e=>e.t==='line'&&(e.xl||e.ray)?(e.xl?'sonsuz çizgi ':'ışın ')+e._a+'°':e.t==='poly'?(e.closed?'poly·kapalı':'poly·açık')+(e.nb?'·eğri':'')+(e.bv?'·yaylı':'')+(e.ea?'·elips':''):e.t==='hatch'?'hatch·'+(e.pat||'')+(e.wo?'·örtü':''):e.t==='text'?'text':e.t;
    const put=(e,lay)=>{let q={len:0,area:0};try{q=entQty(e);}catch(_){}if(e.t==='mesh'&&e.v){let A=0;const v=e.v,f=e.f||[];for(let i=0;i+2<f.length;i+=3){const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3,u=[v[b]-v[a],v[b+1]-v[a+1],v[b+2]-v[a+2]],w=[v[c]-v[a],v[c+1]-v[a+1],v[c+2]-v[a+2]];A+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2;}q={len:f.length/3,area:A};}/* sonsuz çizgi ve ışın: boy yok; konum = taban noktası (ışında başlangıç, sonsuz çizgide ortası) + yön */if(e.t==='line'&&(e.xl||e.ray)){const d=[e.p2[0]-e.p1[0],e.p2[1]-e.p1[1]],l=Math.hypot(...d)||1,ang=Math.round(((Math.atan2(d[1],d[0])*180/Math.PI)%(e.xl?180:360)+360)%(e.xl?180:360)*1e6)/1e6;q={len:0,area:0};e={t:'line',xl:e.xl,ray:e.ray,p1:e.ray?e.p1:[(e.p1[0]+e.p2[0])/2,(e.p1[1]+e.p2[1])/2,0],p2:e.ray?e.p1:[(e.p1[0]+e.p2[0])/2,(e.p1[1]+e.p2[1])/2,0],l:e.l,_a:ang};}let c=[0,0];try{const b=new THREE.Box3();const P=e.pts||(e.p1?[e.p1,e.p2]:e.c?[e.c]:e.p?[e.p]:[]);for(const p of P)b.expandByPoint(new THREE.Vector3(p[0],p[1],p[2]||0));if(!b.isEmpty())c=[(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2];}catch(_){}out.push({k:(lay||'')+'|'+kind(e),len:q.len||0,area:q.area||0,qa:q.qa?1:0,c,n:e.t==='text'?String(e.text).slice(0,30):''});};
    const lname=id=>{const l=d.layers.find(x=>x.id===id);return l?l.name:'?';};
    const walk=(e,lay,dep)=>{if(e.t==='ins'&&dep<8){for(const c of insEnts(e,dep))walk(c,c.l!=null&&c.l!==e.l?lname(c.l):lay,dep+1);return;}put(e,lay);};
    for(const e of d.entities)walk(e,lname(e.l),0);return {u:d.units,n:out.length,E:out,sk:(res&&res.skipped)||[],apx:(res&&res.apx)||[],pxy:(res&&res.pxy)||{}};}`;
  const cmp=(f,A,B,tag,X)=>{const g=X=>{const m={};for(const e of X.E){const r=m[e.k]||(m[e.k]={n:0,len:0,area:0,qa:0});r.n++;r.len+=e.len;r.area+=e.area;r.qa+=e.qa;}return m;};
    const ga=g(A),gb=g(B),keys=[...new Set([...Object.keys(ga),...Object.keys(gb)])].sort();let diff=[];
    for(const k of keys){const a=ga[k]||{n:0,len:0,area:0},b=gb[k]||{n:0,len:0,area:0},rl=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(1,Math.abs(x),Math.abs(y));if(a.n!==b.n||!rl(a.len,b.len)||!rl(a.area,b.area))diff.push([k,a.n,b.n,+a.len.toPrecision(12),+b.len.toPrecision(12),+a.area.toPrecision(12),+b.area.toPrecision(12)]);}
    /* bilinen: DXF'in taşıyamadığı gömülü resim (OLE) çerçeve olarak yazılır ve kullanıcıya söylenir */const kn=diff.filter(d=>X&&X.img&&/\|img$/.test(d[0]));for(const d of kn)log('   bilinen (gömülü resim DXF\'te taşınamaz, açılış iletisinde söylenir) '+JSON.stringify(d));diff=diff.filter(d=>!kn.includes(d));
    for(const d of diff)log('   fark '+JSON.stringify(d));
    let pos=0;const pk=[];for(const k of keys){if(diff.some(d=>d[0]===k)||kn.some(d=>d[0]===k))continue;const ea=A.E.filter(e=>e.k===k),eb=B.E.filter(e=>e.k===k).slice();for(const p of ea){const j=eb.findIndex(q=>Math.hypot(p.c[0]-q.c[0],p.c[1]-q.c[1])<=1e-7*(1+Math.hypot(p.c[0],p.c[1]))&&Math.abs(p.len-q.len)<=1e-9*Math.max(1,p.len)&&Math.abs(p.area-q.area)<=1e-9*Math.max(1,p.area));if(j<0){pos++;if(pk.length<4)pk.push([k,p.c,p.len]);}else eb.splice(j,1);}}
    if(pos)log('   konum farkı '+pos+' '+JSON.stringify(pk));
    chk(A.u===B.u&&!diff.length&&!pos,f+' '+tag+': yazıp yeniden açınca her katman ve türde aynı ('+keys.length+' grup, '+A.n+' nesne, fark '+diff.length+')');};
  
  const t0=performance.now();const {dotnet}=await import(new URL('../acs/_framework/dotnet.js',location.href).href);const rt=await dotnet.create();const X=(await rt.getAssemblyExports(rt.getConfig().mainAssemblyName)).Acs;
  const tl=performance.now()-t0;log('ACadSharp WebAssembly yüklendi '+(tl/1000).toFixed(2)+' s');W.__tload=tl;
  /* Pergel'in kendi çizimi: katılar (BREP), yaylı/eğri çizgiler, yazı, tarama, ölçü */
  const own=`kutu 2 x 1 x 0.5 konum 0,0 ad k1
silindir çap 0.6 yükseklik 2 konum 1,0.5 ad d
çıkar k1 d
küre çap 1 konum 9,0
koni çap 1 yükseklik 1.5 konum 6,0
simit çap 1.2 kalınlık 0.2 konum 0,4
daire çap 2 konum 5,5
yay merkez 0,0 yarıçap 2 0 90`;
  const files=cfg.f?[cfg.f]:['pergel:katılar','veri/t376_kaynak.dxf','veri/t388_3b.dxf','veri/t383_eksik.dxf','example_2018.dwg','2000/TS1.dwg','sample_2018.dxf','example_r14.dxf'];
  const vis={};
  for(const f of files){
    let A;try{if(f==='pergel:katılar'){W.__own=own;A=ev(`(()=>{loadDoc(newDoc());const r=tfRun(__own);if(!r.ok)throw new Error(r.msg);try{rebuildAll();}catch(_){}const S=(${W.__sum});return S(null);})()`);}
      else if(f.endsWith('.dwg')){W.__buf=await (await fetch(RAW+f)).arrayBuffer();A=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'a'));})()`);}
      else{W.__tx=await (await fetch(f.startsWith('veri/')?f:RAW+f)).text();A=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(__tx),'a'));})()`);}}catch(e){chk(false,f+' açılamadı '+e);continue;}
    const s=ev(`(()=>{window.__o18=dxf2013(1);return window.__o18;})()`);
    const C=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(window.__o18),'c'));})()`);
    let bytes,ms;try{const b=new TextEncoder().encode(s);const q=performance.now();bytes=X.DxfToDwg(b,'AC1032');ms=performance.now()-q;}catch(e){chk(false,f+': ACadSharp DWG yazamadı '+String(e).slice(0,200));continue;}
    const notes=X.Notes().split('\n').filter(Boolean);const nk={};for(const n of notes){const k=n.replace(/[0-9]+/g,'#').slice(0,90);nk[k]=(nk[k]||0)+1;}
    if(notes.some(n=>/^Fix: ACAD_PLOTSTYLENAME/.test(n)))log('   düzeltme: çizim stili sözlüğüne Normal geri kondu (ACadSharp hata 1544)');log(f+': DXF '+s.length+' karakter → DWG '+bytes.length+' bayt, '+(ms/1000).toFixed(2)+' s; uyarılar '+JSON.stringify(nk).slice(0,700));
    const hd=String.fromCharCode(...bytes.slice(0,6));chk(hd==='AC1032',f+': dosya başı '+hd+' (AutoCAD 2018 biçimi AC1032)');
    W.__buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);let B;
    try{B=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);if(!dwg)throw new Error('okunamadı');const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'b'));})()`);}catch(e){chk(false,f+': yazılan DWG LibreDWG ile açılamadı '+e);continue;}
    cmp(f,C,B,'DWG 2018 (ACadSharp) ↔ DXF 2018',{});
    if(f!=='pergel:katılar')cmp(f,A,B,'DWG 2018 (ACadSharp) ↔ özgün',{});
  }
  log('SONUÇ '+ok+'/'+(ok+bad));
}