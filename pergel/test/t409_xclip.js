/* t409: kırpılmış blok ve dış başvuru (AutoCAD XCLIP). Bağımsız kaynak: ezdxf (MIT, tarayıcıda Pyodide) kırpılmış yerleşimleri yazar ve sınırı dünyada verir;
   görünen boy ve alan shapely (BSD) ile bağımsız hesaplanır. Denetim: sınır ezdxf ile aynı, ekrandaki çizgi boyu ve dolgu alanı shapely ile aynı (düz, ters, iç içe),
   yazı ve nokta yalnız görünen kısımda, paftada kırpma yolu, DXF (ezdxf geri okur) ve DWG (LibreDWG) kaydında sınır aynı, dış başvuru bağlanınca kırpılır,
   taşı/kapat/kaydet-aç, metraj bloğun tamamını sayar ve bunu yazar, farklı ölçekli kırpılmış blok da kırpılır (1 Ocak 2027). */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip','shapely']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json
from ezdxf import xclip
def mk():
    doc=ezdxf.new('R2018');msp=doc.modelspace()
    for n,c in [('L1',1),('L2',3),('L3',5),('L4',6)]:doc.layers.add(n,color=c)
    B=doc.blocks.new('B',base_point=(5,5))
    B.add_line((0,0),(40,0));B.add_line((0,0),(0,30));B.add_lwpolyline([(0,0),(40,0),(40,30),(0,30)],close=True);B.add_circle((20,15),10)
    t=B.add_text('KIRPMA',height=3);t.dxf.insert=(2,25)
    B.add_point((35,25));B.add_point((2,2))
    h=B.add_hatch(color=256);h.paths.add_polyline_path([(10,5),(30,5),(30,12),(10,12)],is_closed=True)
    out={}
    i1=msp.add_blockref('B',(100,50),dxfattribs={'layer':'L1','rotation':30,'xscale':2,'yscale':2,'zscale':2})
    x=xclip.XClip(i1);x.set_wcs_clipping_path([(80,40),(150,40),(150,80),(115,80),(115,140),(80,140)]);out['L1']=[list(v) for v in x.get_wcs_clipping_path().vertices]
    i2=msp.add_blockref('B',(300,50),dxfattribs={'layer':'L2'})
    x=xclip.XClip(i2);x.set_wcs_clipping_path([(305,55),(325,55),(325,70),(305,70)]);x.invert_clipping_path(ignore_acad_compatibility=True)
    cp=x.get_wcs_clipping_path();ob=cp.outer_bounds();out['L2']={'in':[list(v) for v in cp.inner_polygon()],'out':[list(ob.extmin),[ob.extmax.x,ob.extmin.y],list(ob.extmax),[ob.extmin.x,ob.extmax.y]],'inv':x.is_inverted_clip}
    i3=msp.add_blockref('B',(500,300),dxfattribs={'layer':'L3','xscale':2,'yscale':1})
    x3=xclip.XClip(i3);x3.set_wcs_clipping_path([(495,295),(520,295),(520,310),(495,310)]);out['L3']=[list(v) for v in x3.get_wcs_clipping_path().vertices]
    C=doc.blocks.new('C')
    ib=C.add_blockref('B',(0,0))
    xc=xclip.XClip(ib);xc.set_wcs_clipping_path([(-5,-5),(15,-5),(15,12),(-5,12)])
    i4=msp.add_blockref('C',(500,50),dxfattribs={'layer':'L4','rotation':90})
    m=i4.matrix44();out['L4']=[[v.x,v.y] for v in m.transform_vertices(xc.get_wcs_clipping_path().vertices)]
    s=io.StringIO();doc.write(s);return s.getvalue(),out
def mkx():
    X=ezdxf.new('R2018');m=X.modelspace();m.add_line((0,0),(60,0));m.add_line((0,0),(0,40));m.add_circle((30,20),15)
    s=io.StringIO();X.write(s);xt=s.getvalue()
    H=ezdxf.new('R2018');H.add_xref_def('xr.dxf','XR');i=H.modelspace().add_blockref('XR',(1000,0),dxfattribs={'rotation':45})
    x=xclip.XClip(i);x.set_wcs_clipping_path([(990,-10),(1030,-10),(1030,30),(990,30)]);p=[list(v) for v in x.get_wcs_clipping_path().vertices]
    s=io.StringIO();H.write(s);return xt,s.getvalue(),p
a,b=mk();xt,ht,xp=mkx()
json.dumps({'dxf':a,'P':b,'xt':xt,'ht':ht,'xp':xp})`);
  const D=JSON.parse(G);W.__dx=D.dxf;
  py.runPython(`
from shapely.geometry import Polygon, LineString, MultiLineString
def region(L):
    r=None
    for P in L:
        g=Polygon(P['ow'],[P['w']]) if P.get('inv') else Polygon(P['w'])
        r=g if r is None else r.intersection(g)
    return r
def clen(items):
    t=0
    for it in items:
        R=region(it['xp']);s=it['s']
        for k in range(0,len(s),4):
            l=LineString([(s[k],s[k+1]),(s[k+2],s[k+3])])
            t+=l.intersection(R).length if R is not None else l.length
    return t
def carea(items):
    t=0
    for it in items:
        R=region(it['xp']);tr=it['t']
        for k in range(0,len(tr),6):
            g=Polygon([(tr[k],tr[k+1]),(tr[k+2],tr[k+3]),(tr[k+4],tr[k+5])])
            t+=g.intersection(R).area if R is not None else g.area
    return t`);
  const near=(A,B,t)=>{if(!A||!B||A.length!==B.length)return false;/* aynı köşeler (başlangıç ve yön fark edebilir) */const n=A.length;for(let s=0;s<n;s++)for(const d of [1,-1]){let okk=true;for(let i=0;i<n&&okk;i++){const a=A[i],b=B[((s+d*i)%n+n)%n];if(Math.hypot(a[0]-b[0],a[1]-b[1])>t)okk=false;}if(okk)return true;}return false;};
  const R=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t409');finishImport(res,'t409');closeModal(false);rebuildWires();
    const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,ins=n=>doc.entities.find(e=>e.t==='ins'&&e.l===lyId(n));const o={nxc:res.nxc,nxcx:res.nxcx,msg:impNotes(res)};
    for(const n of ['L1','L2','L3','L4']){const e=ins(n);const X=e?xcTop(e):null;o[n]={has:!!(e&&e.xc),w:X&&X.w,ow:X&&X.ow,inv:X&&X.inv};}
    const e4=ins('L4');o.L4n=e4?insEnts(e4).filter(c=>c._xp).map(c=>c._xp.length):[];o.L4w=e4?(insEnts(e4).find(c=>c._xp)||{_xp:[{w:null}]})._xp[0].w:null;
    return o;})()`);
  chk(R.nxc===4&&R.nxcx===0,'kırpılmış yerleşim: 4 kırpıldı (düz, ters, iç içe, farklı ölçekli X 2 / Y 1), EKSİK yok: '+R.nxc+', '+R.nxcx);
  chk(/kırpılmış gösteriliyor|shown clipped/.test(R.msg)&&!/kırpılmadan çizildi|drawn unclipped/.test(R.msg)&&/metraj kırpmadan etkilenmez|quantities are not affected/.test(R.msg),'açılış iletisi kırpmayı ve metrajın etkilenmediğini yazıyor');
  chk(R.L1.has&&near(R.L1.w,D.P.L1,1e-9),'düz kırpma: sınır dünyada ezdxf ile aynı (L biçimli, dışbükey değil; dönük, ölçekli yerleşim)');
  chk(R.L2.inv&&near(R.L2.w,D.P.L2.in,1e-9)&&near(R.L2.ow,D.P.L2.out,1e-9),'ters kırpma: iç ve dış sınır ezdxf ile aynı');
  chk(R.L3.has&&near(R.L3.w,D.P.L3,1e-9),'farklı ölçekli (X 2 / Y 1) kırpılmış yerleşim: sınır dünyada ezdxf ile aynı');
  chk(R.L4n.length>0&&R.L4n.every(n=>n===1)&&near(R.L4w,D.P.L4,1e-9),'iç içe kırpma (bloğun içindeki kırpılmış blok): sınır dünyada ezdxf ile aynı');
  /* ekranda çizilen boy ve alan: çizgi grubu yerleşimin katman rengine göre toplanır; beklenen shapely ile kırpılmamış parçalardan */
  const M=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,out={};
    const segLen=(o,acc)=>{const g=o.geometry;if(g.attributes.instanceStart){const a=g.attributes.instanceStart,b=g.attributes.instanceEnd;for(let i=0;i<a.count;i++)acc.s+=Math.hypot(a.getX(i)-b.getX(i),a.getY(i)-b.getY(i));}else{const p=g.attributes.position;for(let i=0;i+1<p.count;i+=2)acc.s+=Math.hypot(p.getX(i)-p.getX(i+1),p.getY(i)-p.getY(i+1));}};
    const v=new THREE.Vector3(),triA=(o,acc)=>{if(!o.visible)return;o.updateMatrixWorld(true);const p=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:p.count,W=i=>v.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(o.matrixWorld).clone();for(let i=0;i+2<n;i+=3){const a=W(i),b=W(i+1),c=W(i+2);acc.a+=Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/2;}};
    for(const n of ['L1','L2','L3','L4']){const ly=LM.get(lyId(n)),col=new THREE.Color(disp(ly.color)).getHex(),acc={s:0,a:0},e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n));
      wireGroup.traverse(o=>{if(!o.material||!o.material.color||o.material.color.getHex()!==col)return;if(o.isLineSegments||o.isLineSegments2)segLen(o,acc);else if(o.isMesh)triA(o,acc);});
      const oi=objMap.get(e.id);if(oi)oi.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===col)triA(o,acc);});
      /* beklenen: bloğun kendi koordinatındaki parçalar (ekrandaki ile aynı bölme), yerleşimin dönüşümüyle dünyaya; sınırlar: iç içe olanlar (çocukta) + yerleşimin kendisi */
      const m=insM(e),T=(x,y)=>[m[0]*x+m[1]*y+m[5],m[2]*x+m[3]*y+m[6]],TP=P=>({w:P.w.map(q=>T(q[0],q[1])),inv:P.inv,ow:P.ow?P.ow.map(q=>T(q[0],q[1])):null}),top=xcTop(e),f=Object.assign({},e,{p:[0,0,0],rot:0,s:1,mx:false,xc:undefined,nu:undefined,zs:undefined}),items=[],tris=[];
      for(const c of insEnts(f,0,1)){if(c.t==='point'||c.t==='text')continue;const xp=(c._xp||[]).map(TP).concat(top?[{w:top.w,inv:top.inv,ow:top.ow}]:[]);
        if(isWire(c)){const w=wirePts(c),a=w.a,n2=a.length/3,s=[],P=k=>T(a[k],a[k+1]);const sp=(i,j)=>{const A=P(i),B=P(j);s.push(A[0],A[1],B[0],B[1]);};
          if(w.pairs)for(let k=0;k+5<a.length;k+=6)sp(k,k+3);else for(let i=0;i+1<n2||(w.closed&&i<n2&&n2>2);i++)sp(i*3,((i+1)%n2)*3);items.push({s,xp});
          if(w.tri&&w.tri.length){const t=[];for(let k=0;k+8<w.tri.length;k+=3){const q=T(w.tri[k],w.tri[k+1]);t.push(q[0],q[1]);}tris.push({t,xp});}}
        else if(c.t==='hatch'&&c.pts){const Q=c.pts.map(q=>T(q[0],q[1]));const t=[];for(let i=1;i+1<Q.length;i++)t.push(Q[0][0],Q[0][1],Q[i][0],Q[i][1],Q[i+1][0],Q[i+1][1]);tris.push({t,xp});}}
      let full=0;for(const it of items)for(let k=0;k+3<it.s.length;k+=4)full+=Math.hypot(it.s[k+2]-it.s[k],it.s[k+3]-it.s[k+1]);
      out[n]={len:acc.s,area:acc.a,items:JSON.stringify(items),tris:JSON.stringify(tris),full};}
    return out;})()`);
  for(const n of ['L1','L2','L3','L4']){py.globals.set('IT',M[n].items);py.globals.set('TR',M[n].tris);const ex=JSON.parse(py.runPython(`import json;json.dumps([clen(json.loads(IT)),carea(json.loads(TR))])`));
    /* çizgide sınır çizgisi (XCLIPFRAME) de aynı renkte çizilir: beklenene sınırın çevresi eklenir */
    const per=n==='L4'?0:(()=>{const ring=Q=>Q.reduce((s,q,i)=>{const r=Q[(i+1)%Q.length];return s+Math.hypot(r[0]-q[0],r[1]-q[1]);},0);return n==='L1'||n==='L3'?ring(D.P[n]):ring(D.P.L2.in)+ring(D.P.L2.out);})();
    const tl=1e-6*Math.max(1,ex[0]);chk(Math.abs(M[n].len-(ex[0]+per))<tl,n+': ekranda çizilen çizgi boyu shapely ile aynı: '+M[n].len.toFixed(9)+' = '+(ex[0]+per).toFixed(9)+' (kırpılmamış '+M[n].full.toFixed(3)+')');
    chk(Math.abs(M[n].area-ex[1])<1e-6*Math.max(1,ex[1]),n+': ekranda dolgu alanı shapely ile aynı: '+M[n].area.toFixed(9)+' = '+ex[1].toFixed(9));}
  /* yazı ve nokta yalnız görünen kısımda: yazının kırpma bilgisi, noktaların kırpılması, yakalama */
  const Y=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('L1')),C=insEnts(e),t=C.find(c=>c.t==='text'),P=C.filter(c=>c.t==='point');
    return {tx:!!(t&&t._xp&&t._xp.length),pts:P.map(p=>xpInAll(p._xp,p.p[0],p.p[1])),ext:(()=>{const b=extents();return [b.min.x,b.min.y,b.max.x,b.max.y];})()};})()`);
  chk(Y.tx,'yazı yerleşimin sınırını taşıyor (ekranda ve paftada sınırla kırpılır)');
  chk(Y.pts.length===2&&Y.pts.includes(true)&&Y.pts.includes(false),'noktalardan biri sınır içinde, biri dışında (dışındaki çizilmez, yakalanmaz): '+JSON.stringify(Y.pts));
  /* pafta (SVG): dolgu ve yazı kırpma yoluyla */
  const S=ev(`(()=>{const r=sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false}),s=r&&r.svg;window.__svg=s;{const xs=doc.entities.filter(e=>e.xc);for(const e of xs)e.xc.off=1;XCC.clear();const r0=sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false});window.__svg0=r0&&r0.svg;for(const e of xs)delete e.xc.off;XCC.clear();}return s?{n:(s.match(/<clipPath id="pgX/g)||[]).length,inv:(s.match(/clip-rule="evenodd"/g)||[]).length}:null;})()`);
  chk(S&&S.n>=4&&S.inv>=1,'paftada kırpılmış dolgu ve yazı kırpma yoluyla çiziliyor (ters kırpmada çift-tek kuralı): '+JSON.stringify(S));
  /* DXF kaydı: ezdxf geri okur, sınır aynı */
  const dx=ev(`dxf2013(1)`);py.globals.set('T',dx);const back=JSON.parse(py.runPython(`
import ezdxf, io, json
from ezdxf import recover, xclip
d,au=recover.read(io.BytesIO(T.encode('utf8')));a=d.audit();o={'err':len(a.errors)}
for e in d.modelspace().query('INSERT'):
    x=xclip.XClip(e)
    if not x.has_clipping_path: continue
    cp=x.get_wcs_clipping_path();ln=e.dxf.layer
    o[ln]={'w':[list(v) for v in (cp.inner_polygon() if x.is_inverted_clip else cp.vertices)],'inv':x.is_inverted_clip,'on':x.is_clipping_enabled}
    if x.is_inverted_clip:
        ob=cp.outer_bounds();o[ln]['out']=[list(ob.extmin),[ob.extmax.x,ob.extmin.y],list(ob.extmax),[ob.extmax.x if False else ob.extmin.x,ob.extmax.y]]
json.dumps(o)`));
  chk(back.err===0,'DXF kaydı: ezdxf denetim hatası '+back.err);
  chk(back.L1&&back.L1.on&&near(back.L1.w,D.P.L1,1e-9),'DXF kaydı: düz kırpmanın sınırı ezdxf ile geri okununca aynı');
  chk(back.L2&&back.L2.inv&&near(back.L2.w,D.P.L2.in,1e-9)&&near(back.L2.out,D.P.L2.out,1e-9),'DXF kaydı: ters kırpma ezdxf ile geri okununca aynı');
  chk(back.L3&&back.L3.on&&near(back.L3.w,D.P.L3,1e-9),'DXF kaydı: farklı ölçekli kırpılmış yerleşimin sınırı ezdxf ile geri okununca aynı');
  /* DWG kaydı: LibreDWG ile geri açılır, Pergel aynı sınırı okur */
  const DW=await ev(`(async()=>{window.__o18b=dxf2013(1);const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);
    const n=((db.objects||{}).SPATIAL_FILTER||[]).length,res=importRaw(dwgToRaw(db),'b');const lyId=k=>(res.doc.layers.find(l=>l.name===k)||{}).id,o={n,nxc:res.nxc,sf:((db.objects||{}).SPATIAL_FILTER||[]).map(q=>({v:q.vertices,m:q.invertBlockMatrix,t:q.matrix}))};
    for(const k of ['L1','L2','L3','L4']){const e=res.doc.entities.find(q=>q.t==='ins'&&q.l===lyId(k));if(!e)continue;if(k==='L4'){const d0=doc;doc=res.doc;try{o.L4=(insEnts(e).find(c=>c._xp)||{_xp:[{}]})._xp[0].w;}finally{doc=d0;}continue;}const P=xcPoly(e);o[k]={w:P.w,ow:P.ow,inv:P.inv};}return o;})()`);
  chk(DW.n>=4&&DW.nxc===4,'DWG kaydı: kırpma nesneleri yazıldı ve geri okundu: '+DW.n+' SPATIAL_FILTER, '+DW.nxc+' kırpılmış yerleşim');
  if(window.__dbg)log('DWG L1 '+JSON.stringify(DW.L1)+' / '+JSON.stringify(D.P.L1)+' SF '+JSON.stringify(DW.sf));
  chk(DW.L1&&near(DW.L1.w,D.P.L1,1e-9),'DWG kaydı: düz kırpmanın sınırı aynı');
  chk(DW.L2&&DW.L2.inv&&near(DW.L2.w,D.P.L2.in,1e-9)&&near(DW.L2.ow,D.P.L2.out,1e-9),'DWG kaydı: ters kırpma aynı');
  chk(near(DW.L4,D.P.L4,1e-9),'DWG kaydı: iç içe kırpma aynı');
  chk(DW.L3&&near(DW.L3.w,D.P.L3,1e-9),'DWG kaydı: farklı ölçekli kırpılmış yerleşimin sınırı aynı');
  /* taşı, kapat, kaydet-aç, metraj */
  const Q=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('L1')),w0=xcTop(e).w.map(q=>q.slice());
    xfEnt(e,{k:'m',d:[10,-5,0]});const w1=xcTop(e).w;const mv=w0.every((q,i)=>Math.abs(w1[i][0]-q[0]-10)<1e-9&&Math.abs(w1[i][1]-q[1]+5)<1e-9);xfEnt(e,{k:'m',d:[-10,5,0]});
    const rows=()=>takeoffRows().rows.filter(r=>!r.sum&&r.layer==='L1').map(r=>[r.type,r.n,+(+r.len||0).toFixed(9)]);const q1=JSON.stringify(rows());e.xc.off=1;const q2=JSON.stringify(rows());const off=!xcTop(e);delete e.xc.off;
    const j=JSON.stringify(cleanDoc());loadDoc(JSON.parse(j),true);const e2=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('L1'));
    let full=0;for(const c of insEnts(e2)){if(!isWire(c)||c.t==='point')continue;full+=entQty(c).len||0;}
    showTakeoff();const mt=$('#modal').textContent;window.__mt=mt;closeModal(false);
    return {mv,off,same:q1===q2,keep:!!(e2&&xcTop(e2)),q1,full,note:/kırpmadan etkilenmez|not affected by clipping/.test(mt)};})()`);
  chk(Q.mv,'yerleşim taşınınca sınır da taşınıyor');
  chk(Q.off,'kırpma kapatılınca (Özellikler › Kırpma) kırpılmıyor');
  chk(Q.same,'metraj kırpma açıkken ve kapalıyken aynı (bloğun tamamı): '+Q.q1);
  chk(Q.keep,'kaydet-aç sonrası kırpma duruyor');
  if(!Q.note)log('metraj penceresi: '+ev('String(window.__mt).slice(-600)'));
  chk(Q.note,'Metraj penceresi kırpmanın metrajı etkilemediğini yazıyor');
  /* dış başvuru: ana çizimde yer tutucu, dosya bağlanınca kırpılmış olarak çizilir */
  W.__ht=D.ht;W.__xt=D.xt;const X=await ev(`(async()=>{const res=importRaw(parseDXF(__ht),'host');finishImport(res,'host');closeModal(false);const n=await xrefLinkFiles([new File([__xt],'xr.dxf')],true);
    const e=doc.entities.find(q=>q.t==='ins');return {n,has:!!(e&&e.xc),w:e&&xcTop(e)?xcTop(e).w:null};})()`);
  chk(X.has&&near(X.w,D.xp,1e-9),'kırpılmış dış başvuru bağlanınca sınır ezdxf ile aynı: '+JSON.stringify(X.w));
  /* ?img=1 görsel denetim: aynı paftanın kırpmalı (solda, AutoCAD gibi) ve kırpma kapalı (sağda) çizimi */
  if(new URLSearchParams(location.search).get('img')){const two=ev('[window.__svg,window.__svg0]');
    const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;background:#fff;z-index:9;display:flex;flex-direction:column;gap:6px';for(const [i,sv] of two.entries()){const d=document.createElement('div');d.style.cssText='border:1px solid #999;height:390px';d.innerHTML='<div style="font:12px sans-serif">'+(i?'kırpma kapalı':'kırpma açık (AutoCAD gibi)')+'</div>'+String(sv||'').replace('<svg','<svg style="width:100%;height:370px"');box.appendChild(d);}document.body.appendChild(box);}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
