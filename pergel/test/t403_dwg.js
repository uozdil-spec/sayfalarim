/* t403: Pergel'de DWG (AutoCAD 2018) kaydetme — Dışa aktar › DWG. Yol: dxf2013G (yalın nesneler ayrı) → ACadSharp (acs/, Web Worker) → DWG.
   Denetim: LibreDWG ile geri açılan ↔ DXF 2018 yeniden açılmış (ve özgün); hızlı yol ↔ yalnız DXF yolu alan alan aynı (sıra dahil); metraj; kaydet-aç;
   Türkçe harfler; kayıtlı hata nesneleri yok; kitaplık yalnız ilk kayıtta iner; büyük çizimde süre ve ekran donması. c={"n":100000} yalnız büyük çizim, c={"big":0} büyüksüz. */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const res0=W.performance.getEntriesByType('resource').map(r=>r.name);chk(!res0.some(u=>/acs\/_framework/.test(u)),'açılışta DWG yazıcısı inmedi (yalnız ilk kayıtta iner)');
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
  
  /* LibreDWG çıktısında alan alan karşılaştırma (tutamaçlar hariç) */
  W.__deep=`(a,b)=>{const IG=/andle|Id$|Ids$|^id$|reactors|ownerBlockRecordSoftId|extensionDictionary/;const fl=(o,p,out)=>{if(o&&typeof o==='object'){if(Array.isArray(o))o.forEach((v,i)=>fl(v,p+'['+i+']',out));else for(const k in o){if(IG.test(k))continue;fl(o[k],p+'.'+k,out);}}else out[p]=o;return out;};
    const A=a.entities||[],B=b.entities||[];let n=0,d=0,ex=[];if(A.length!==B.length)return {n:0,d:-1,la:A.length,lb:B.length};
    for(let i=0;i<A.length;i++){const x=fl(A[i],'',{}),y=fl(B[i],'',{});for(const k of new Set([...Object.keys(x),...Object.keys(y)])){n++;const u=x[k],v=y[k];const same=u===v||(typeof u==='number'&&typeof v==='number'&&Math.abs(u-v)<=1e-12*Math.max(1,Math.abs(u)));if(!same){d++;if(ex.length<6)ex.push([i,A[i].type,k,u,v]);}}}return {n,d,ex,len:A.length};}`;
  W.__rd=`async b=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);if(!dwg)throw new Error('okunamadı');const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}return db;}`;
  const own=`kutu 2 x 1 x 0.5 konum 0,0 ad k1
silindir çap 0.6 yükseklik 2 konum 1,0.5 ad d
çıkar k1 d
küre çap 1 konum 4,0
koni çap 1 yükseklik 1.5 konum 6,0
simit çap 1.2 kalınlık 0.2 konum 0,4
daire çap 2 konum 5,5
yay merkez 0,0 yarıçap 2 0 90`;
  const files=cfg.f?[cfg.f]:['pergel:katılar','pergel:türkçe','veri/t376_kaynak.dxf','veri/t388_3b.dxf','veri/t383_eksik.dxf','veri/t384_pafta.dxf','example_2018.dwg','2000/TS1.dwg','sample_2018.dxf','example_r14.dxf'];
  let first=true;
  for(const f of files){if(cfg.n)break;
    let A;try{if(f==='pergel:katılar'){W.__own=own;A=ev(`(()=>{loadDoc(newDoc());const r=tfRun(__own);if(!r.ok)throw new Error(r.msg);try{rebuildAll();}catch(_){}const S=(${W.__sum});return S(null);})()`);}
      else if(f==='pergel:türkçe'){A=ev(`(()=>{loadDoc(newDoc());const L={id:'lyTR',name:'Yeşil Ağaç ÇİZGİ ışğü',color:'#33aa55',on:true};doc.layers.push(L);indexLayers();const l=L.id;
        doc.entities.push({id:'t1',t:'text',p:[0,0,0],h:1,text:'Şişli Göçük ığüşöç İĞÜŞÖÇ — 1.234,56 m²',l,rot:0,al:'l'},{id:'t2',t:'text',p:[0,3,0],h:.8,text:'Ağaç dikimi\\nÇim alanı ığüşöç',l,ml:1,mw:20,rot:0,al:'l'},{id:'l1',t:'line',p1:[0,-1,0],p2:[10,-1,0],l,col:'#d03a2f',lw:.35},{id:'p1',t:'poly',pts:[[0,-3,0],[4,-3,0],[4,-5,0]],closed:false,l,bv:[[0,-3,0],[4,-3,0],[4,-5,0]],bg:[0.4142,0,0]});
        try{rebuildAll();}catch(_){}const S=(${W.__sum});return S(null);})()`);
        const TX=ev(`(()=>{const s=dxf2013(1);return [/Yeşil Ağaç ÇİZGİ ışğü/.test(s),/Şişli Göçük ığüşöç İĞÜŞÖÇ/.test(s)];})()`);log('türkçe DXF içinde: '+JSON.stringify(TX));}
      else if(f.endsWith('.dwg')){W.__buf=await (await fetch(RAW+f)).arrayBuffer();A=await ev(`(async()=>{const db=await (${W.__rd})(__buf);const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'a'));})()`);}
      else{W.__tx=await (await fetch(f.startsWith('veri/')?f:RAW+f)).text();A=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(__tx),'a'));})()`);}}catch(e){chk(false,f+' açılamadı '+e);continue;}
    const D=ev(`(()=>{const s=dxf2013(1);window.__o18=s;return {x:dxf2013.last||{},n:s.length,ml:/\\nMULTILEADER\\r\\n/.test(s),tb:/\\nACAD_TABLE\\r\\n/.test(s),mt90:/\\nMTEXT\\r\\n(?:(?!\\n  0\\r\\n)[\\s\\S])*?\\n 90\\r\\n/.test(s)};})()`);
    const C=ev(`(()=>{const S=(${W.__sum});return S(importRaw(parseDXF(window.__o18),'c'));})()`);
    let R;const q=performance.now();try{R=await ev(`(async()=>{window.__o18b=dxf2013(1);const r=await dwg2018();window.__dw=r.b;return {n:r.b.length,notes:r.notes,t:r.t,nf:r.nf,x:r.x||{},h:String.fromCharCode(...r.b.slice(0,6))};})()`);}catch(e){chk(false,f+': DWG yazılamadı '+e);continue;}
    const ms=performance.now()-q;log(f+': DXF '+D.n+' karakter → DWG '+R.n+' bayt, '+(ms/1000).toFixed(2)+' s (okuma,doğrudan,yazma ms '+R.t+'), doğrudan kurulan '+R.nf+(first?' — ilk kayıt, yazıcı indi':''));first=false;
    chk(R.h==='AC1032',f+': dosya başı AC1032 (AutoCAD 2018)');
    const rk=String(R.notes).split('\n').filter(l=>/^RISK/.test(l));const mi=await ev(`(async()=>{const db=await (${W.__rd})(window.__dw);let m=0;const all=[...db.entities];for(const b of ((db.tables||{}).BLOCK_RECORD||{}).entries||[])all.push(...(b.entities||[]));for(const e of all)if(e.type==='INSERT'&&((e.columnCount||1)>1||(e.rowCount||1)>1))m++;return m;})()`);
    chk(!rk.length&&!D.ml&&!D.tb&&!D.mt90&&!mi,f+': AutoCAD\'ın açmadığı bildirilen nesne yok (çok oklu not, tablo, çerçeveli yazı, çok sıralı blok '+mi+')'+(rk.length?' '+rk.join(';'):''));
    let B;try{B=await ev(`(async()=>{const db=await (${W.__rd})(window.__dw);window.__dbF=db;const S=(${W.__sum});return S(importRaw(dwgToRaw(db),'b'));})()`);}catch(e){chk(false,f+': DWG LibreDWG ile açılamadı '+e);continue;}
    cmp(f,C,B,'DWG ↔ DXF 2018',{});if(f.indexOf('pergel:')!==0)cmp(f,A,B,'DWG ↔ özgün',D.x);else log(f==='pergel:türkçe'?'   (yaylı çoklu çizgi ve çok satırlı yazı DXF 2018 ile aynı biçimde açılır: boy ve alan aynı, yazı satırlara ayrılır)':'   (Pergel katıları DXF 2018 ile DWG içinde aynı biçimde ağ olarak yazılır; yukarıdaki DXF karşılaştırması bunu kapsar)');
    if(f==='pergel:türkçe'){const TT=await ev(`(async()=>{const d=importRaw(dwgToRaw(window.__dbF),'b').doc;return [d.layers.map(l=>l.name).join('|'),d.entities.filter(e=>e.t==='text').map(e=>e.text).join('|')];})()`);
      chk(/Yeşil Ağaç ÇİZGİ ışğü/.test(TT[0])&&/Şişli Göçük ığüşöç İĞÜŞÖÇ — 1\.234,56 m²/.test(TT[1])&&/Çim alanı ığüşöç/.test(TT[1]),'Türkçe harfler DWG\'de aynı: '+JSON.stringify(TT).slice(0,200));}
    /* metraj ve kaydet-aç (DWG'den açılmış çizim Pergel'de kaydedilip açılır) */
    const M=ev(`(()=>{const rows=d=>{loadDoc(d,true);return JSON.stringify(takeoffRows().rows.map(r=>[r.key,r.n,+(+r.len||0).toPrecision(12),+(+r.area||0).toPrecision(12),+(+r.vol||0).toPrecision(12)]));};
      const c=rows(importRaw(parseDXF(window.__o18),'c').doc);const S=(${W.__sum});const b=importRaw(dwgToRaw(window.__dbF),'b').doc;const rb=rows(b);const s1=JSON.stringify(S(null).E.map(e=>[e.k,+e.len.toPrecision(12),+e.area.toPrecision(12)]).sort());
      const j=JSON.stringify(cleanDoc());loadDoc(JSON.parse(j),true);const s2=JSON.stringify(S(null).E.map(e=>[e.k,+e.len.toPrecision(12),+e.area.toPrecision(12)]).sort());return {m:c===rb,k:s1===s2,c:c.slice(0,160),b:rb.slice(0,160)};})()`);
    chk(M.m,f+': metraj tablosu DWG ile DXF 2018 aynı'+(M.m?'':' '+M.c+' | '+M.b));chk(M.k,f+': DWG\'den açılan çizim Pergel\'de kaydedip açınca aynı');
    /* hızlı yol ↔ yalnız DXF yolu: LibreDWG çıktısı alan alan aynı (sıra dahil) */
    const Q=await ev(`(async()=>{const r=await acsWork({dxf:new TextEncoder().encode(window.__o18b),cd:null,ver:'AC1032'});window.__o18b=null;const dbP=await (${W.__rd})(r.b);return (${W.__deep})(dbP,window.__dbF);})()`);
    chk(Q.d===0,f+': doğrudan kurulan nesneler DXF yoluyla alan alan aynı ('+Q.len+' nesne, '+Q.n+' alan, fark '+Q.d+')'+(Q.d?' '+JSON.stringify(Q.ex||Q).slice(0,500):''));
  }
  /* Dışa aktar penceresinde düğme, gerçek kayıt yolu (saveFile yakalanır) */
  if(!cfg.n&&!cfg.f){const U=await ev(`(async()=>{loadDoc(newDoc());doc.entities.push({id:'u1',t:'line',p1:[0,0,0],p2:[5,0,0],l:doc.layers[0].id});const sv=saveFile;let got=null;saveFile=async(n,b)=>{got={n,len:b.length,h:String.fromCharCode(...b.slice(0,6))};};
      try{showExport();const bt=document.querySelector('#modal [data-ex="dwg18"]');const lab=bt?bt.textContent:'';bt.click();for(let i=0;i<400&&!got;i++)await new Promise(r=>setTimeout(r,50));await new Promise(r=>setTimeout(r,200));return {lab,got,toast:(document.querySelector('#toast')||{}).textContent||''};}finally{saveFile=sv;}})()`);
    chk(U.got&&/\.dwg$/.test(U.got.n)&&U.got.h==='AC1032','Dışa aktar › '+String(U.lab).slice(0,70)+' → '+JSON.stringify(U.got)+' · '+String(U.toast).slice(0,90));}
  /* büyük çizim: süre ve ekran donması (en uzun kare aralığı) */
  const N=cfg.n||(cfg.big===0||cfg.f?0:100000);if(N){
    ev(`(()=>{loadDoc(newDoc());const l=doc.layers[0].id;for(let i=0;i<${N};i++)doc.entities.push({id:'g'+i,t:'line',p1:[i,0,0],p2:[i,500,0],l});window.__gap=0;let t=performance.now();const f=()=>{const n=performance.now();window.__gap=Math.max(window.__gap,n-t);t=n;if(!window.__stop)requestAnimationFrame(f);};window.__stop=0;requestAnimationFrame(f);})()`);
    await wait(300);ev('window.__gap=0');const q=performance.now();const R=await ev(`(async()=>{const r=await dwg2018();window.__dw=r.b;return {n:r.b.length,t:r.t,nf:r.nf};})()`);const s=(performance.now()-q)/1000;ev('window.__stop=1');const gap=ev('window.__gap');
    const n=await ev(`(async()=>{const db=await (${W.__rd})(window.__dw);let c=0,len=0;for(const e of db.entities)if(e.type==='LINE'){c++;len+=Math.hypot(e.endPoint.x-e.startPoint.x,e.endPoint.y-e.startPoint.y);}return [c,len];})()`);
    log('büyük çizim: '+N+' çizgi → '+R.n+' bayt, '+s.toFixed(1)+' s (okuma,doğrudan,yazma ms '+R.t+'), en uzun kare aralığı '+Math.round(gap)+' ms');
    chk(n[0]===N&&Math.abs(n[1]-N*500)<=1e-9*N*500,'büyük çizim LibreDWG ile eksiksiz: '+n[0]+' çizgi, toplam boy '+n[1]);chk(gap<400,'kayıt sırasında ekran donmadı (en uzun kare aralığı '+Math.round(gap)+' ms)');}
  log('SONUÇ '+ok+'/'+(ok+bad));
}
