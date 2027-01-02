/* t415: Z eksenine dik olmayan (eğik) düzlemdeki çok satırlı yazı (MTEXT 210 doğrultu, 11 yön ya da 50 açı) (2 Ocak 2027).
   Bağımsız kaynak: ezdxf (MIT, Pyodide) yazıları yazar; beklenen çerçeve ezdxf'in MText.ucs() değerinden (yön = ux, yukarı = uy, normal = uz), blok içindekiler için
   yerleşim matrisiyle (Matrix44) dünyaya taşınarak Python'da hesaplanır. Sol üst köşe yerleşimi (ekleme noktası = köşe) ve orta-orta yerleşim (köşe = nokta − W/2·u + (h + (n−1)·5/3·h)/2·v).
   Denetim: açılışta çerçeve/köşe/yükseklik/genişlik, yazı dörtgeni ve satırlar düzlemde, DXF 2013 kaydı (ezdxf geri okur: nokta, doğrultu, yön, yükseklik, genişlik, hizalama aynı),
   R12 kaydı (satır satır TEXT; OCS'den dünyaya düzlemde, yön aynı), DWG kaydı (LibreDWG geri açar), döndür/taşı, kaydet-aç, farklı ölçekli blokta eğilen yazı uyarısı, önden pafta, ?img=1 görsel. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json, math
from ezdxf.math import Vec3, Matrix44
doc=ezdxf.new('R2018');msp=doc.modelspace()
for n,c in [('M1',1),('M2',2),('M3',3),('M4',4),('I1',5),('I2',6),('I3',7)]:doc.layers.add(n,color=c)
E={}
def mt(lay,tx,ins,ext,h,w,att,rot=None,dirv=None,where=msp):
    m=where.add_mtext(tx,dxfattribs={'layer':lay,'char_height':h,'width':w,'attachment_point':att,'insert':ins,'extrusion':ext})
    if dirv is not None:m.dxf.text_direction=Vec3(dirv)
    elif rot is not None:m.dxf.rotation=rot
    return m
# 11 yönüyle: yön, düzlemin OCS x ekseninden 40° dönük vektör (ezdxf'in ucs()'u)
t=mt('M1','Egik yazi',(10,20,30),(1,1,1),5,0,1,rot=40);d=t.ucs().ux;del t.dxf.rotation;t.dxf.text_direction=d
mt('M2','Aci ile',(50,-20,5),(0,-1,0.2),4,0,1,rot=25)
mt('M3','Egik satir\\\\Pikinci satir',(120,40,-10),(0.3,0.4,0.8660254037844386),5,60,5,rot=-15)
mt('M4','Dik duvar',(0,80,0),(0,-1,0),3,0,1,rot=0)
B=doc.blocks.new('TB',base_point=(0,0,0));mt('0','Blok yazi',(5,0,2),(1,0,1),2,0,1,rot=20,where=B)
ia=msp.add_blockref('TB',(200,0,0),dxfattribs={'layer':'I1','rotation':30,'xscale':2,'yscale':2,'zscale':2})
ib=msp.add_blockref('TB',(300,0,0),dxfattribs={'layer':'I2','rotation':10,'xscale':-1,'yscale':1,'zscale':1})
ic=msp.add_blockref('TB',(400,0,0),dxfattribs={'layer':'I3','xscale':1,'yscale':2,'zscale':1})
for e in msp.query('MTEXT'):
    u=e.ucs();E[e.dxf.layer]={'p':list(u.origin),'u':list(u.ux.normalize()),'v':list(u.uy.normalize()),'n':list(u.uz.normalize()),'h':e.dxf.char_height,'w':e.dxf.width,'att':e.dxf.attachment_point}
bt=B.query('MTEXT')[0];bu=bt.ucs()
for ins in (ia,ib):
    M=ins.matrix44();U=M.transform_direction(bu.ux);V=M.transform_direction(bu.uy)
    E[ins.dxf.layer]={'p':list(M.transform(bu.origin)),'u':list(U.normalize()),'v':list(V.normalize()),'n':list(U.cross(V).normalize()),'nb':list(M.transform_direction(bu.uz).normalize()),'h':bt.dxf.char_height*V.magnitude/bu.uy.magnitude,'w':0,'att':1}
s=io.StringIO();doc.write(s)
json.dumps({'dxf':s.getvalue(),'E':E})`);
  const D=JSON.parse(G),E=D.E;W.__dx=D.dxf;
  const d3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),nv=(a,b)=>Math.hypot(...sub(a,b)),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  /* beklenen köşe: orta-orta (5) hizada nokta − W/2·u + (h + (n − 1)·5/3·h)/2·v */
  const corner=k=>{const e=E[k];if(e.att!==5)return e.p;const n=2,dy=(e.h+(n-1)*e.h*5/3)/2;return e.p.map((v,i)=>v-e.w/2*e.u[i]+dy*e.v[i]);};
  const P=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t415');finishImport(res,'t415');closeModal(false);rebuildWires();const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={msg:impNotes(res),t:{}};
    for(const n of ['M1','M2','M3','M4']){const e=doc.entities.find(q=>q.t==='text'&&q.l===lyId(n));o.t[n]=e&&{p:e.p.slice(),u:e.u,v:e.v,h:e.h,mw:e.mw||0,gm:e.gm||0,q:textQuad(e).map(c=>c.slice()),it:textItems(e).map(x=>x.p.slice()),n:textItems(e).length};}
    for(const n of ['I1','I2']){const I=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),e=I&&insEnts(I).find(c=>c.t==='text');o.t[n]=e&&{p:e.p.slice(),u:e.u,v:e.v,h:e.h,mw:e.mw||0,gm:e.gm||0,q:textQuad(e).map(c=>c.slice()),it:textItems(e).map(x=>x.p.slice()),n:1};}
    o.i3=doc.entities.some(q=>q.t==='ins'&&q.l===lyId('I3'));const e3=doc.entities.find(q=>q.t==='text'&&q.l===lyId('I3'));o.t3=e3&&{u:e3.u,v:e3.v};return o;})()`);
  for(const k of ['M1','M2','M3','M4','I1','I2']){const p=P.t[k],e=E[k];if(!p){chk(false,k+': yazı yok');continue;}const c=corner(k);
    const okF=nv(p.u,e.u)<1e-9&&nv(p.v,e.v)<1e-9&&nv(p.p,c)<1e-9*Math.max(1,Math.hypot(...c))&&Math.abs(p.h-e.h)<1e-9*e.h&&Math.abs(p.mw-(e.w*(k==='I1'?2:1)))<1e-9&&!p.gm;
    chk(okF,k+': açılışta yön, yukarı, köşe, yükseklik, genişlik ezdxf ile aynı (u '+p.u.map(v=>v.toFixed(6))+' = '+e.u.map(v=>v.toFixed(6))+'; v '+p.v.map(v=>v.toFixed(6))+' = '+e.v.map(v=>v.toFixed(6))+'; h '+p.h+')');
    const n=e.n,dq=Math.max(...p.q.map(q=>Math.abs(d3(sub(q,p.p),n)))),di=Math.max(...p.it.map(q=>Math.abs(d3(sub(q,p.p),n))));chk(dq<1e-9&&di<1e-9,k+': yazı dörtgeni ve '+p.n+' satırı yazının düzleminde (en büyük sapma '+Math.max(dq,di).toExponential(2)+')');}
  chk(Math.abs(d3(cr(P.t.I2.u,P.t.I2.v),E.I2.nb)+1)<1e-9&&Math.abs(d3(cr(P.t.I1.u,P.t.I1.v),E.I1.nb)-1)<1e-9,'I2 (aynalı blok): çerçeve AutoCAD gibi aynalandı (u × v, blok normalinin yerleşimle taşınmışının tersi); I1 (aynasız) sağ elli');
  chk(!P.i3&&P.t3&&Math.abs(d3(P.t3.u,P.t3.v))<1e-12&&/eğiliyor|skewed/.test(P.msg),'I3 (Y ölçeği 2): eğilen yazı yüzünden blok açıldı, yazı dik çerçeveyle çizildi ve açılış iletisi söylüyor (YAKLAŞIK uyarısı)');
  /* DXF 2013 kaydı → ezdxf */
  W.__o13=ev(`dxf2013(1)`);py.globals.set('T',W.__o13);
  const R13=JSON.parse(py.runPython(`
from ezdxf import recover
d2,au=recover.read(io.BytesIO(T.encode('utf8')));R={}
for e in d2.modelspace().query('MTEXT'):
    u=e.ucs();R[e.dxf.layer]={'p':list(u.origin),'u':list(u.ux.normalize()),'v':list(u.uy.normalize()),'n':list(u.uz.normalize()),'h':e.dxf.char_height,'w':e.dxf.width,'att':e.dxf.attachment_point}
bl={}
for ins in d2.modelspace().query('INSERT'):
    b=d2.blocks.get(ins.dxf.name);q=b.query('MTEXT') if b else []
    if q:
        M=ins.matrix44();bu=q[0].ucs();U=M.transform_direction(bu.ux);V=M.transform_direction(bu.uy);bl[ins.dxf.layer]={'p':list(M.transform(bu.origin)),'u':list(U.normalize()),'v':list(V.normalize())}
json.dumps({'R':R,'bl':bl,'err':len(au.errors)})`));
  for(const k of ['M1','M2','M3','M4']){const r=R13.R[k],e=E[k];chk(r&&nv(r.p,e.p)<1e-7*Math.max(1,Math.hypot(...e.p))&&nv(r.u,e.u)<1e-9&&nv(r.v,e.v)<1e-9&&nv(r.n,e.n)<1e-9&&Math.abs(r.h-e.h)<1e-9&&Math.abs(r.w-e.w)<1e-9&&r.att===e.att,
    k+': DXF 2013 kaydı ezdxf ile geri okununca nokta, doğrultu, yön, yükseklik, genişlik, hizalama aynı'+(r?'':' (yok)'));}
  for(const k of ['I1','I2']){const r=R13.bl[k],e=E[k];chk(r&&nv(r.p,e.p)<1e-7*Math.max(1,Math.hypot(...e.p))&&nv(r.u,e.u)<1e-9&&nv(r.v,e.v)<1e-9,k+': DXF 2013 kaydında blok içindeki eğik yazı aynı yerde ve aynı çerçevede');}
  chk(R13.err===0,'DXF 2013: ezdxf onarım hatası yok');
  /* R12 kaydı: çok satırlı yazı R12'de yok → satır başına TEXT; OCS (210) düzlemin normali, nokta düzlemde, yön aynı */
  W.__o12=ev(`dxfString()`);py.globals.set('T',W.__o12);
  const R12=JSON.parse(py.runPython(`
d3,au=recover.read(io.BytesIO(T.encode('utf8')));R={}
for e in d3.modelspace().query('TEXT'):
    o=e.ocs();p=o.to_wcs(e.dxf.insert);a=math.radians(e.dxf.rotation);dr=o.to_wcs(Vec3(math.cos(a),math.sin(a),0))
    R.setdefault(e.dxf.layer,[]).append({'p':list(p),'d':list(dr.normalize()),'n':list(Vec3(e.dxf.extrusion).normalize()),'h':e.dxf.height})
json.dumps({'R':R,'err':len(au.errors)})`));
  for(const k of ['M1','M2','M3','M4']){const L=R12.R[k]||[],e=E[k],c=corner(k);const okk=L.length===(k==='M3'?2:1)&&L.every(t=>nv(t.n,e.n)<1e-9&&Math.abs(d3(sub(t.p,c),e.n))<1e-7&&nv(t.d,e.u)<1e-9&&Math.abs(t.h-e.h)<1e-9);
    chk(okk,k+': R12 kaydında '+L.length+' satır TEXT, doğrultu düzlemin normali, nokta düzlemde, yön ve yükseklik aynı');}
  /* DWG kaydı (LibreDWG geri açar) */
  const DW=await ev(`(async()=>{const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);const res=importRaw(dwgToRaw(db),'b');const lyId=n=>(res.doc.layers.find(l=>l.name===n)||{}).id,o={};
    for(const n of ['M1','M2','M3','M4']){const e=res.doc.entities.find(q=>q.t==='text'&&q.l===lyId(n));o[n]=e&&{p:e.p,u:e.u,v:e.v,h:e.h,mw:e.mw||0};}return o;})()`);
  for(const k of ['M1','M2','M3','M4']){const d=DW[k],p=P.t[k];chk(d&&d.u&&nv(d.u,p.u)<1e-9&&nv(d.v,p.v)<1e-9&&nv(d.p,p.p)<1e-7*Math.max(1,Math.hypot(...p.p))&&Math.abs(d.h-p.h)<1e-9&&Math.abs(d.mw-p.mw)<1e-9,k+': DWG kaydı LibreDWG ile geri açılınca aynı'+(d?'':' (yok)'));}
  /* döndür 90° (z ekseni) ve taşı: çerçeve döner, düzlem yazıyla birlikte gider */
  const X=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='text'&&q.l===lyId('M1')),a=JSON.parse(JSON.stringify([e.p,e.u,e.v]));xfEnt(e,{k:'r',b:[0,0,0],a:90});const b=JSON.parse(JSON.stringify([e.p,e.u,e.v]));xfEnt(e,{k:'m',d:[1,2,3]});const c=JSON.parse(JSON.stringify([e.p,e.u,e.v]));xfEnt(e,{k:'m',d:[-1,-2,-3]});xfEnt(e,{k:'r',b:[0,0,0],a:-90});return {a,b,c,q:textQuad(e).map(x=>x.slice()),d:[e.p,e.u,e.v]};})()`);
  {const R90=v=>[-v[1],v[0],v[2]];chk(nv(X.b[0],R90(X.a[0]))<1e-9&&nv(X.b[1],R90(X.a[1]))<1e-12&&nv(X.b[2],R90(X.a[2]))<1e-12&&nv(X.c[0],X.b[0].map((v,i)=>v+[1,2,3][i]))<1e-9&&nv(X.c[1],X.b[1])<1e-15&&nv(X.d[0],X.a[0])<1e-9&&nv(X.d[1],X.a[1])<1e-12,'döndür 90°: nokta, yön ve yukarı birlikte döner; taşı: yalnız nokta; geri dönünce aynı');}
  /* kaydet-aç */
  const KA=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,g=()=>JSON.stringify(['M1','M2','M3','M4'].map(n=>{const e=doc.entities.find(q=>q.t==='text'&&q.l===lyId(n));return e&&[e.p,e.u,e.v,e.h,e.mw||0];}));const a=g();loadDoc(JSON.parse(JSON.stringify(cleanDoc())),true);return [a,g()];})()`);
  chk(KA[0]===KA[1]&&!/null/.test(KA[0]),'kaydet-aç sonrası eğik yazılar aynı');
  /* önden paftada eğik yazı: düzlem izdüşümüyle eğilmiş (matrix) yazı olarak çizilir; düzleme yandan bakılan (kenardan görünen) yazı çizilmez */
  /* pafta: üstten görünüşte ve AutoCAD paftasının önden penceresinde (lytv) eğik yazı, düzlemin izdüşümüyle eğilmiş (matrix) yazı olarak; Pergel'in kendi önden görünüşü yazı çizmez (eskisi gibi) */
  const SV=ev(`(()=>{const k='lytvF';VIEWDIR[k]=VIEWDIR.front;VIEWUV[k]=VIEWUV.front;VIEWPJ[k]=VIEWPJ.front;const T=doc.entities.filter(e=>e.t==='text'),o={};
    try{for(const v of ['top',k]){const g=sheetCollect(T,v,(x,ly)=>x.col||ly.color,{mono:false,hid:false},null);o[v]={n:g.texts.length,mm:g.texts.filter(x=>x.t._m).length,m:g.texts.map(x=>x.t._m||null)};}}finally{delete VIEWDIR[k];delete VIEWUV[k];delete VIEWPJ[k];}
    const r=sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false});o.svg=r?r.svg.split('matrix(').length-1:0;return o;})()`);
  /* beklenen: üstten u' = (ux,uy), v' = (vx,vy) → lu = |u'|, c = v'·u'/lu, d = (u' × v')/lu */
  const em=(P,k)=>{const u=P(E[k].u),v=P(E[k].v),lu=Math.hypot(...u);return [lu,(v[0]*u[0]+v[1]*u[1])/lu,(u[0]*v[1]-u[1]*v[0])/lu];};
  {const top=SV.top,fr=SV.lytvF;/* M4 dik duvarda: üstten kenardan görünür (atlanır), önden düz (matrissiz) */
    const ok1=top.n===5&&top.mm===5,ok2=fr.n===5&&fr.mm===4;chk(ok1&&ok2&&SV.svg>=5,'pafta: üstten 5 eğik satır matrisli (M1, M2, M3 iki satır, açılan I3; dik duvardaki M4 kenardan görünür, atlandı), önden pencerede 5 satır (4 matrisli, duvardaki düz; açılan I3 düzlemi Y eksenini içerir → önden kenardan görünür, atlandı); SVG içinde '+SV.svg+' matris (üstten '+top.n+'/'+top.mm+', önden '+fr.n+'/'+fr.mm+')');
    const M1t=em(q=>[q[0],q[1]],'M1'),got=top.m.find(m=>m&&Math.abs(m[0]-M1t[0])<1e-9);chk(!!got&&Math.abs(got[1]-M1t[1])<1e-9&&Math.abs(got[2]-M1t[2])<1e-9,'M1 üstten izdüşüm matrisi elle aynı: '+M1t.map(v=>v.toFixed(9)).join(' '));}
  /* ?img=1 görsel denetim: izometrik ve önden, her yazının dörtgeni (kırmızı), satır başları (mavi nokta) ve düzlem normali (yeşil) */
  if(new URLSearchParams(location.search).get('img')){const n=[1,-1,1].map(x=>x/Math.sqrt(3)),U=[1/Math.SQRT2,1/Math.SQRT2,0],V=[-1/Math.sqrt(6),1/Math.sqrt(6),2/Math.sqrt(6)];
    const views=[['izometrik',q=>[d3(q,U),d3(q,V)]],['önden',q=>[q[0],q[2]]],['üstten',q=>[q[0],q[1]]]],box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;height:100%;overflow:auto;background:#fff;z-index:9;font:11px sans-serif';
    for(const [nm,pj] of views){let s='';const all=[];for(const k in P.t){const p=P.t[k];if(!p)continue;for(const q of p.q)all.push(pj(q));}const xs=all.map(a=>a[0]),ys=all.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),dd=Math.max(x1-x0,y1-y0)*.08,kk=Math.min(740/(x1-x0+2*dd),300/(y1-y0+2*dd)),T2=a=>[((a[0]-x0+dd)*kk).toFixed(1),((y1+dd-a[1])*kk).toFixed(1)];
      for(const k in P.t){const p=P.t[k];if(!p)continue;const Q=p.q.map(pj).map(T2);s+='<polygon points="'+Q.map(a=>a.join(',')).join(' ')+'" fill="rgba(255,0,0,.12)" stroke="#d00"/>';for(const it of p.it){const a=T2(pj(it));s+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="2" fill="#06c"/>';}
        const e=E[k],a=T2(pj(p.p)),b=T2(pj(p.p.map((v,i)=>v+e.n[i]*e.h*3)));s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#0a0"/><text x="'+a[0]+'" y="'+a[1]+'">'+k+'</text>';}
      const d=document.createElement('div');d.innerHTML='<div>'+nm+'</div><svg width="760" height="320" style="border:1px solid #ccc">'+s+'</svg>';box.appendChild(d);}
    const d=document.createElement('div');d.innerHTML='<div>üstten pafta</div>'+ev(`(sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false})||{svg:''}).svg`).replace(/<svg /,'<svg style="width:740px;height:auto;border:1px solid #ccc" ');box.appendChild(d);document.body.appendChild(box);}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
