/* t416: Z eksenine dik olmayan (eğik) düzlemdeki tek satırlı yazı (TEXT 210 doğrultu, 50 açı, 11 hizalama noktası) (2 Ocak 2027).
   Bağımsız kaynak: ezdxf (MIT, Pyodide) yazıları yazar; beklenen çerçeve ezdxf'in OCS'sinden (keyfi eksen kuralı): nokta = OCS → dünya (10, ortalı/sağda 11),
   yön = OCS'de 50 açısındaki birim vektör dünyada, yukarı = doğrultu × yön. Ters (71 = 2) yazıda yön, baş aşağı (71 = 4) yazıda yukarı tersine döner (harflerin 3B yeri aynı).
   Sığdır (72 = 5) ve hizalı (72 = 3): yön başlangıçtan bitişe, boy iki nokta arası. Blok içindeki yazı yerleşim matrisiyle (Matrix44) dünyaya taşınır.
   Denetim: açılış, dörtgen düzlemde, sığdır/hizalı boyu, farklı ölçekli blokta uyarı, DXF 2013 ve R12 (ezdxf geri okur), DWG (LibreDWG geri açar), döndür/taşı, kaydet-aç, üstten pafta, ?img=1 görsel. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json, math
from ezdxf.math import Vec3, Matrix44, OCS
from ezdxf.enums import TextEntityAlignment
doc=ezdxf.new('R2018');msp=doc.modelspace()
for n,c in [('A1',1),('A2',2),('A3',3),('A4',4),('A5',5),('A6',6),('I1',1),('I3',3)]:doc.layers.add(n,color=c)
E={}
def tx(lay,s,ins,ext,h,rot=0,where=msp,**kw):
    a={'layer':lay,'height':h,'insert':ins,'extrusion':ext,'rotation':rot};a.update(kw)
    return where.add_text(s,dxfattribs=a)
tx('A1','Egik tek satir',(10,20,30),(1,1,1),5,40)
tx('A2','Ortali',(5,6,7),(0,-1,0.2),4,25,halign=1,align_point=(5,6,7))
tx('A3','Ters yazi',(120,40,-10),(0.3,0.4,0.8660254037844386),5,-15,text_generation_flag=2)
tx('A4','Bas asagi',(0,80,0),(0,-1,0),3,0,text_generation_flag=4)
tx('A5','Sigdir',(0,0,0),(1,0,1),3,0,halign=5,align_point=(40,10,0))
tx('A6','Hizali',(0,0,20),(0,1,1),3,0,halign=3,align_point=(30,0,20))
B=doc.blocks.new('TB',base_point=(0,0,0));tx('0','Blok tek satir',(5,0,2),(1,0,1),2,20,where=B)
ia=msp.add_blockref('TB',(200,0,0),dxfattribs={'layer':'I1','rotation':30,'xscale':2,'yscale':2,'zscale':2})
ic=msp.add_blockref('TB',(400,0,0),dxfattribs={'layer':'I3','xscale':1,'yscale':2,'zscale':1})
def fr(e):
    o=OCS(e.dxf.extrusion);g=e.dxf.get('text_generation_flag',0);N=Vec3(e.dxf.extrusion).normalize();U=o.to_wcs(Vec3.from_deg_angle(e.dxf.rotation)).normalize();V=N.cross(U).normalize()
    ha=e.dxf.get('halign',0);p=o.to_wcs(e.dxf.insert)
    r={'n':list(N),'h':e.dxf.height,'ha':ha}
    if ha in (3,5):
        p1=o.to_wcs(e.dxf.insert);p2=o.to_wcs(e.dxf.align_point);d=(p2-p1);r['d']=d.magnitude;U=d.normalize();V=N.cross(U).normalize();p=p1
    elif ha in (1,2,4):p=o.to_wcs(e.dxf.align_point)
    if g&2:U=-U
    if g&4:V=-V
    r.update({'p':list(p),'u':list(U),'v':list(V)});return r
for e in msp.query('TEXT'):E[e.dxf.layer]=fr(e)
bt=B.query('TEXT')[0];b=fr(bt);M=ia.matrix44()
U=M.transform_direction(Vec3(b['u']));V=M.transform_direction(Vec3(b['v']))
E['I1']={'p':list(M.transform(Vec3(b['p']))),'u':list(U.normalize()),'v':list(V.normalize()),'n':list(U.cross(V).normalize()),'h':b['h']*V.magnitude,'ha':0}
s=io.StringIO();doc.write(s)
json.dumps({'dxf':s.getvalue(),'E':E})
`);
  const D=JSON.parse(G),E=D.E;W.__dx=D.dxf;const K=['A1','A2','A3','A4','A5','A6'];
  const d3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),nv=(a,b)=>Math.hypot(...sub(a,b)),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sc=a=>Math.max(1,Math.hypot(...a));
  const P=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t416');finishImport(res,'t416');closeModal(false);rebuildWires();const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={msg:impNotes(res),t:{}},f=e=>e&&{p:e.p.slice(),u:e.u,v:e.v,h:e.h,gm:e.gm||0,al:e.al,q:textQuad(e).map(c=>c.slice())};
    for(const n of ['A1','A2','A3','A4','A5','A6'])o.t[n]=f(doc.entities.find(q=>q.t==='text'&&q.l===lyId(n)));
    {const I=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('I1'));o.t.I1=f(I&&insEnts(I).find(c=>c.t==='text'));}
    o.i3=doc.entities.some(q=>q.t==='ins'&&q.l===lyId('I3'));const e3=doc.entities.find(q=>q.t==='text'&&q.l===lyId('I3'));o.t3=e3&&{u:e3.u,v:e3.v};return o;})()`);
  for(const k of K.concat(['I1'])){const p=P.t[k],e=E[k];if(!p){chk(false,k+': yazı yok');continue;}
    const fit=e.ha===3||e.ha===5,okF=p.u&&nv(p.u,e.u)<1e-9&&nv(p.v,e.v)<1e-9&&nv(p.p,e.p)<1e-9*sc(e.p)&&(e.ha===3||Math.abs(p.h-e.h)<1e-9*e.h)&&!p.gm;
    chk(okF,k+': açılışta nokta, yön, yukarı, yükseklik ezdxf ile aynı (u '+(p.u||[]).map(v=>v.toFixed(6))+' = '+e.u.map(v=>v.toFixed(6))+'; v '+(p.v||[]).map(v=>v.toFixed(6))+' = '+e.v.map(v=>v.toFixed(6))+'; h '+p.h+')');
    const dq=Math.max(...p.q.map(q=>Math.abs(d3(sub(q,e.p),e.n))));chk(dq<1e-9*sc(e.p),k+': yazı dörtgeni yazının düzleminde (en büyük sapma '+dq.toExponential(2)+')');
    if(fit){const w=nv(p.q[1],p.q[0]),du=d3(sub(p.q[1],p.q[0]),e.u)/w;chk(Math.abs(w-e.d)<1e-9*e.d&&Math.abs(du-1)<1e-12&&nv(p.q[0],e.p)<1e-9*sc(e.p),k+': '+(e.ha===5?'sığdır':'hizalı')+' yazı iki nokta arasında: boy '+w.toFixed(9)+' = '+e.d.toFixed(9)+(e.ha===3?' (yükseklik orantılı '+p.h.toFixed(6)+')':' (yükseklik aynı)'));}}
  {const a=P.t.A3,b=P.t.A4,nA=cr(a.u,a.v),nB=cr(b.u,b.v);chk(Math.abs(d3(nA,E.A3.n)+1)<1e-9&&Math.abs(d3(nB,E.A4.n)+1)<1e-9,'ters (A3) ve baş aşağı (A4) yazı: harfler AutoCAD gibi aynalı, çerçeve yazının doğrultusunun tersine bakar');}
  chk(!P.i3&&P.t3&&Math.abs(d3(P.t3.u,P.t3.v))<1e-12&&/tek satırlı yazı eğiliyor|single-line text on a tilted plane/.test(P.msg),'I3 (Y ölçeği 2): eğilen yazı yüzünden blok açıldı, yazı dik çerçeveyle çizildi ve açılış iletisi söylüyor (YAKLAŞIK uyarısı)');
  /* DXF 2013 ve R12 kaydı → ezdxf: geri okunan çerçeve Pergel'in çerçevesiyle aynı (ters/baş aşağı bayrağı çerçeveye katıldığı için kayıtta bayraksız ve doğrultu u × v) */
  const RB=src=>{py.globals.set('T',src);return JSON.parse(py.runPython(`
from ezdxf import recover
d2,au=recover.read(io.BytesIO(T.encode('utf8')));R={}
for e in d2.modelspace().query('TEXT'):R[e.dxf.layer]=fr(e)
for ins in d2.modelspace().query('INSERT'):
    b2=d2.blocks.get(ins.dxf.name);q=b2.query('TEXT') if b2 else []
    if q:
        M=ins.matrix44();b=fr(q[0]);U=M.transform_direction(Vec3(b['u']));V=M.transform_direction(Vec3(b['v']));R[ins.dxf.layer]={'p':list(M.transform(Vec3(b['p']))),'u':list(U.normalize()),'v':list(V.normalize()),'h':b['h']*V.magnitude,'ha':0}
json.dumps({'R':R,'err':len(au.errors)})`));};
  for(const [nm,src] of [['DXF 2013',ev(`dxf2013(1)`)],['R12',ev(`dxfString()`)]]){const R=RB(src);
    for(const k of K.concat(['I1'])){const r=R.R[k],p=P.t[k];chk(r&&nv(r.p,p.p)<1e-7*sc(p.p)&&nv(r.u,p.u)<1e-9&&nv(r.v,p.v)<1e-9&&Math.abs(r.h-p.h)<1e-7*p.h,k+': '+nm+' kaydı ezdxf ile geri okununca nokta, yön, yukarı, yükseklik aynı'+(r?'':' (yok)'));}
    chk(R.err===0,nm+': ezdxf onarım hatası yok');}
  /* DWG kaydı (LibreDWG geri açar) */
  const DW=await ev(`(async()=>{const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);const res=importRaw(dwgToRaw(db),'b');const lyId=n=>(res.doc.layers.find(l=>l.name===n)||{}).id,o={};
    for(const n of ['A1','A2','A3','A4','A5','A6']){const e=res.doc.entities.find(q=>q.t==='text'&&q.l===lyId(n));o[n]=e&&{p:e.p,u:e.u,v:e.v,h:e.h,q:textQuad(e).map(c=>c.slice())};}return o;})()`);
  for(const k of K){const d=DW[k],p=P.t[k];chk(d&&d.u&&nv(d.u,p.u)<1e-9&&nv(d.v,p.v)<1e-9&&nv(d.p,p.p)<1e-7*sc(p.p)&&Math.abs(d.h-p.h)<1e-7*p.h&&d.q.every((q,i)=>nv(q,p.q[i])<1e-6*sc(p.p)),k+': DWG kaydı LibreDWG ile geri açılınca aynı (dörtgen de)'+(d?'':' (yok)'));}
  /* döndür 90° ve taşı */
  const X=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='text'&&q.l===lyId('A1')),a=JSON.parse(JSON.stringify([e.p,e.u,e.v]));xfEnt(e,{k:'r',b:[0,0,0],a:90});const b=JSON.parse(JSON.stringify([e.p,e.u,e.v]));xfEnt(e,{k:'m',d:[1,2,3]});const c=JSON.parse(JSON.stringify([e.p,e.u,e.v]));xfEnt(e,{k:'m',d:[-1,-2,-3]});xfEnt(e,{k:'r',b:[0,0,0],a:-90});return {a,b,c,d:[e.p,e.u,e.v]};})()`);
  {const R90=v=>[-v[1],v[0],v[2]];chk(nv(X.b[0],R90(X.a[0]))<1e-9&&nv(X.b[1],R90(X.a[1]))<1e-12&&nv(X.b[2],R90(X.a[2]))<1e-12&&nv(X.c[0],X.b[0].map((v,i)=>v+[1,2,3][i]))<1e-9&&nv(X.c[1],X.b[1])<1e-15&&nv(X.d[0],X.a[0])<1e-9&&nv(X.d[1],X.a[1])<1e-12,'döndür 90°: nokta, yön ve yukarı birlikte döner; taşı: yalnız nokta; geri dönünce aynı');}
  const KA=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,g=()=>JSON.stringify(['A1','A2','A3','A4','A5','A6'].map(n=>{const e=doc.entities.find(q=>q.t==='text'&&q.l===lyId(n));return e&&[e.p,e.u,e.v,e.h,e.wf||1,e.al];}));const a=g();loadDoc(JSON.parse(JSON.stringify(cleanDoc())),true);return [a,g()];})()`);
  chk(KA[0]===KA[1]&&!/null/.test(KA[0]),'kaydet-aç sonrası eğik yazılar aynı');
  /* üstten pafta: eğik yazılar düzlemin izdüşümüyle eğilmiş (matrix); dik duvardaki A4 üstten kenardan görünür, atlanır */
  const SV=ev(`(()=>{const T=doc.entities.filter(e=>e.t==='text'),g=sheetCollect(T,'top',(x,ly)=>x.col||ly.color,{mono:false,hid:false},null),lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,a1=g.texts.find(x=>x.t.l===lyId('A1')||(x.e&&x.e.l===lyId('A1')));return {n:g.texts.length,mm:g.texts.filter(x=>x.t._m).length,m:g.texts.map(x=>x.t._m||null)};})()`);
  {const u=[E.A1.u[0],E.A1.u[1]],v=[E.A1.v[0],E.A1.v[1]],lu=Math.hypot(...u),M1=[lu,(v[0]*u[0]+v[1]*u[1])/lu,(u[0]*v[1]-u[1]*v[0])/lu],got=SV.m.find(m=>m&&Math.abs(m[0]-M1[0])<1e-9);
    chk(SV.n===6&&SV.mm===6,'pafta üstten: 6 eğik yazı matrisli (A1, A2, A3, A5, A6, açılan I3), dik duvardaki A4 kenardan görünür, atlandı ('+SV.n+'/'+SV.mm+')');
    chk(!!got&&Math.abs(got[1]-M1[1])<1e-9&&Math.abs(got[2]-M1[2])<1e-9,'A1 üstten izdüşüm matrisi elle aynı: '+M1.map(x=>x.toFixed(9)).join(' '));}
  if(new URLSearchParams(location.search).get('img')){const U=[1/Math.SQRT2,1/Math.SQRT2,0],V=[-1/Math.sqrt(6),1/Math.sqrt(6),2/Math.sqrt(6)];
    const views=[['izometrik',q=>[d3(q,U),d3(q,V)]],['önden',q=>[q[0],q[2]]],['üstten',q=>[q[0],q[1]]]],box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;height:100%;overflow:auto;background:#fff;z-index:9;font:11px sans-serif';
    for(const [nm,pj] of views){let s='';const all=[];for(const k in P.t){const p=P.t[k];if(p)for(const q of p.q)all.push(pj(q));}const xs=all.map(a=>a[0]),ys=all.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),dd=Math.max(x1-x0,y1-y0)*.08,kk=Math.min(740/(x1-x0+2*dd),300/(y1-y0+2*dd)),T2=a=>[((a[0]-x0+dd)*kk).toFixed(1),((y1+dd-a[1])*kk).toFixed(1)];
      for(const k in P.t){const p=P.t[k];if(!p)continue;const Q=p.q.map(pj).map(T2);s+='<polygon points="'+Q.map(a=>a.join(',')).join(' ')+'" fill="rgba(255,0,0,.12)" stroke="#d00"/>';const e=E[k],a=T2(pj(p.p)),b=T2(pj(p.p.map((v,i)=>v+e.n[i]*e.h*3))),c=T2(pj(p.q[1]));s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#0a0"/><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+c[0]+'" y2="'+c[1]+'" stroke="#06c" stroke-width="2"/><text x="'+a[0]+'" y="'+a[1]+'">'+k+'</text>';}
      const d=document.createElement('div');d.innerHTML='<div>'+nm+' (kırmızı: yazı dörtgeni, mavi: okuma yönü, yeşil: düzlem normali)</div><svg width="760" height="320" style="border:1px solid #ccc">'+s+'</svg>';box.appendChild(d);}
    const d=document.createElement('div');d.innerHTML='<div>üstten pafta</div>'+ev(`(sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false})||{svg:''}).svg`).replace(/<svg /,'<svg style="width:740px;height:auto;border:1px solid #ccc" ');box.appendChild(d);document.body.appendChild(box);}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
