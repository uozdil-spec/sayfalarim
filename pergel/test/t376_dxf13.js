/* t376: AutoCAD 2013 DXF yazıcısı — çizimi DXF 2013 olarak yaz, Pergel'de yeniden aç; her katman+türde adet, boy, alan, konum aynı olmalı.
   Kaynaklar LibreDWG deney verisinden indirilir (depoya konmaz). DUMP=klasör ile çalıştırılırsa yazılan DXF'ler ezdxf denetimi için kaydedilir. */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');let ok=0,bad=0;const V=cfg.v===18?1:0,VN=V?'2018':'2013',VA=V?'AC1032':'AC1027';const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};window.__dump={};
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
  const files=cfg.ops?[]:cfg.f?[cfg.f]:['veri/t376_kaynak.dxf','example_2018.dxf','example_2018.dwg','2000/TS1.dwg','sample_2018.dxf','example_r14.dxf'];
  for(const f of files){
    let A;try{if(f.endsWith('.dwg')){W.__buf=await (await fetch(RAW+f)).arrayBuffer();A=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'a'));})()`);}
      else{W.__tx=await (await fetch(f.startsWith('veri/')?f:RAW+f)).text();A=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(__tx),'a'));})()`);}}catch(e){chk(false,f+' açılamadı '+e);continue;}
    const R=ev(`(()=>{const s=dxf2013(${V});window.__o13=s;return {n:s.length,x:dxf2013.last||{}};})()`);const out=ev('window.__o13');window.__dump[f.replace(/[\/.]/g,'_')+'.dxf']=out;
    log(f+': DXF '+VN+' '+R.n+' karakter; patlatılarak yazılan '+JSON.stringify(R.x));
    const B=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(window.__o13),'b'));})()`);
    chk(out.slice(0,200).indexOf(VA)>=0,f+': başlık '+VA);cmp(f,A,B,'DXF '+VN,R.x);
  }
  /* taşı / döndür / aynala / ölçekle sonrası da kesin kalmalı (yay kenarlı tarama sınırı, ölçekli bloktaki yaylar) */
  if(!cfg.f||cfg.ops){W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
    for(const op of (cfg.ops&&cfg.ops!==1?cfg.ops:[{k:'r',a:37,b:[3,4,0]},{k:'f',a:[0,0,0],b:[1,2,0]},{k:'s',f:2.5,b:[1,1,0]}])){W.__op=op;log('işlem '+JSON.stringify(op));
      const A=ev(`(()=>{const S=(${W.__sum});loadDoc(importRaw(parseDXF(__tx),'a').doc,true);const op=Object.assign({},__op);for(const e of doc.entities){try{xfEnt(e,op);}catch(_){}}try{rebuildAll();}catch(_){}return S(null);})()`);
      const B=ev(`(()=>{const s=dxf2013(${V});const S=(${W.__sum});return S(importRaw(parseDXF(s),'b'));})()`);cmp('kaynak',A,B,'işlem '+op.k,{});}}
  /* Pergel'in kendi geçiş eğrisi (Bezier, 5. derece): DXF'e tek parçalı eğri olarak yazılır; yeniden açınca boyu ve uçları aynı */
  if(!cfg.f){const R2=ev(`(()=>{const bz=[[0,0,0],[2,3,0],[5,-1,0],[7,4,0],[9,0,0],[12,2,0]],e=addEnt({t:'poly',closed:false,bz,pts:bzPts(bz),l:doc.layers[0].id});const L0=entQty(e).len,s=dxf2013(${V});const r=importRaw(parseDXF(s),'b');const E=r.doc.entities.filter(q=>q.t==='poly'&&q.nb);
    const best=E.map(q=>{const qq=entQty(q);return [Math.abs(qq.len-L0),qq.len,q.pts[0],q.pts[q.pts.length-1]];}).sort((a,b)=>a[0]-b[0])[0];return {L0,ref:bzLen(bz),best};})()`);
    log('Bezier: Pergel boyu '+R2.L0+', bzLen '+R2.ref+', yeniden açılan '+JSON.stringify(R2.best));chk(R2.best&&R2.best[0]<=1e-9*R2.L0,'geçiş eğrisi DXF\'te kesin eğri: boy farkı '+(R2.best?R2.best[0]:'yok'));}
  /* bağımsız okuyucu: ezdxf (MIT, Python; tarayıcıda Pyodide ile) yazılan her dosyayı okur ve denetler (audit): hata 0 olmalı */
  if(cfg.ez){try{if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
    const py=await loadPyodide();await py.loadPackage(['micropip']);const mp=py.pyimport('micropip');await mp.install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
    for(const [k,t] of Object.entries(window.__dump)){log(k+' '+(typeof t)+' '+String(t).length+' '+JSON.stringify(String(t).slice(0,40)));py.globals.set('T',String(t));const r=py.runPython(`
import ezdxf, io
from ezdxf import recover
doc,au=recover.read(io.BytesIO(T.encode('utf8')))
a=doc.audit()
str(doc.dxfversion)+'|'+str(len(a.errors))+'|'+str(len(a.fixes))+'|'+str(len(doc.modelspace()))+'|'+'; '.join(str(e.message)[:90] for e in a.errors[:3])`).split('|');
      chk(r[0]===VA&&r[1]==='0',k+': ezdxf okudu, sürüm '+r[0]+', denetim hatası '+r[1]+', düzeltme '+r[2]+', model nesnesi '+r[3]+(r[4]?' · '+r[4]:''));}}catch(er){chk(false,'ezdxf denetimi çalışmadı: '+er);}}
  log('SONUÇ '+ok+'/'+(ok+bad));
}
