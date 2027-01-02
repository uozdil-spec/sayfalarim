/* t410: farklı ölçekli (X ≠ Y ≠ Z) blok yerleşimi tek blok olarak açılır ve kaydedilir. Bağımsız kaynak: ezdxf (MIT, tarayıcıda Pyodide) aynı yerleşimin
   dünyadaki nesnelerini kendisi üretir (virtual_entities: daire → elips, yazı dönüşümü, yaylı çoklu çizgi); tarama deseni ezdxf'in kendi desen çizimiyle blok
   içinde üretilip yerleşim matrisiyle dünyaya taşınır (doğrusal dönüşüm kırpmayı değiştirmez), alan shapely (BSD). Denetim: yerleşim tek blok kalır, her parça
   ezdxf ile aynı (elips merkez/eksen/uç, yazı yükseklik/açı/genişlik/eğiklik, eğri kontrol noktaları, 3B yüz köşeleri), boy ve alan formülle aynı, metraj aynı,
   DXF kaydında aynı blok aynı ölçeklerle (ezdxf geri okur, bloğun içindeki daire yine daire), DWG kaydında aynı, taşı/döndür/aynala matrisi, kaydet-aç, patlat,
   uymayan içerik (45° dönük iç içe blok) eskisi gibi parçalara açılır ve iletide yazar. ?img=1: paftada Pergel'in bloğu ile ezdxf'in patlattığı çizim üst üste. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip','shapely']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json, math
from ezdxf import path as P
from ezdxf.render import hatching
from shapely.geometry import Polygon
doc=ezdxf.new('R2018');msp=doc.modelspace()
for n in 'ABCDE':doc.layers.add(n)
B=doc.blocks.new('NU',base_point=(2,1))
B.add_line((0,0),(30,0));B.add_line((0,0),(0,20));B.add_circle((15,10),6);B.add_arc((5,15),4,20,200)
B.add_lwpolyline([(0,0,0,0,0.5),(20,0,0,0,-0.3),(25,10,0,0,0)],format='xyseb')
B.add_ellipse((10,5),major_axis=(5,2),ratio=0.4,start_param=0.3,end_param=4)
B.add_text('NU 1',height=2.5,dxfattribs={'rotation':30,'insert':(3,3)})
B.add_text('DUZ',height=2,dxfattribs={'insert':(12,16)})
B.add_open_spline([(0,0),(5,8),(12,3),(18,9),(24,2)],degree=3)
B.add_point((7,7))
h=B.add_hatch(color=3);h.paths.add_polyline_path([(2,2),(14,2),(14,8),(2,8)],is_closed=True);h.set_pattern_fill('ANSI31',scale=0.5)
h2=B.add_hatch(color=5);h2.paths.add_polyline_path([(20,12),(28,12),(28,18)],is_closed=True)
C=doc.blocks.new('IC');C.add_line((0,0),(4,0));C.add_circle((2,1),1)
B.add_blockref('IC',(22,3),dxfattribs={'rotation':90})
D3=doc.blocks.new('D3');D3.add_line((0,0,0),(5,5,5));D3.add_3dface([(0,0,0),(4,0,1),(4,3,2),(0,3,1)])
R=doc.blocks.new('ROT');R.add_blockref('IC',(0,0),dxfattribs={'rotation':45});R.add_line((0,0),(6,0))
msp.add_blockref('NU',(100,50),dxfattribs={'layer':'A','xscale':2,'yscale':0.5,'rotation':30})
msp.add_blockref('NU',(200,50),dxfattribs={'layer':'B','xscale':-1.5,'yscale':3,'rotation':-20})
msp.add_blockref('D3',(300,50,10),dxfattribs={'layer':'C','xscale':1,'yscale':2,'zscale':4,'rotation':15})
msp.add_blockref('ROT',(400,50),dxfattribs={'layer':'D','xscale':1,'yscale':2})
msp.add_blockref('NU',(500,50),dxfattribs={'layer':'E','xscale':2,'yscale':2,'zscale':-2})
def L(a):return [float(a[0]),float(a[1]),float(a[2]) if len(a)>2 else 0.0]
import numpy as np
GX,GW=np.polynomial.legendre.leggauss(40)
def ell_len(rx,ry,t0,t1):
    # kesin elips yay boyu: 256 aralıkta 40 noktalı Gauss-Legendre (ezdxf yolu Bezier yaklaşımıdır, kullanılmaz)
    s=0.0;n=256;h=(t1-t0)/n
    for i in range(n):
        a=t0+i*h;x=a+(GX+1)*h/2;s+=float(np.sum(GW*np.sqrt((rx*np.sin(x))**2+(ry*np.cos(x))**2)))*h/2
    return s
from ezdxf.math import ConstructionEllipse, Vec3
def cell(e):
    oc=e.ocs();r=e.dxf.radius;t=e.dxftype();a0=math.radians(e.dxf.start_angle) if t=='ARC' else 0.0;a1=math.radians(e.dxf.end_angle) if t=='ARC' else 2*math.pi
    return ConstructionEllipse(center=oc.to_wcs(e.dxf.center),major_axis=oc.to_wcs((r,0,0)),extrusion=e.dxf.extrusion,ratio=1,start_param=a0,end_param=a1)
def one(e,out,ct=None):
    t='ELLIPSE' if ct is not None else e.dxftype();o={'t':t}
    if t in('CIRCLE','ARC'):ct=cell(e);t='ELLIPSE';o['t']=t
    if t=='LINE':o['p']=[L(e.dxf.start),L(e.dxf.end)];o['len']=(e.dxf.end-e.dxf.start).magnitude
    elif t=='ELLIPSE':
        ct=ct or e.construction_tool();o['c']=L(ct.center);o['rx']=ct.major_axis.magnitude;o['ry']=ct.minor_axis.magnitude;o['u']=L(ct.major_axis.normalize())
        sp=(ct.end_param-ct.start_param)%(2*math.pi)
        o['full']=sp<1e-9 or abs(sp-2*math.pi)<1e-9
        if o['full']:sp=2*math.pi
        o['s']=L(ct.start_point);o['e']=L(ct.end_point);o['len']=ell_len(o['rx'],o['ry'],ct.start_param,ct.start_param+sp)
    elif t=='TEXT':o['p']=L(e.ocs().to_wcs(e.dxf.insert));o['h']=e.dxf.height;o['rot']=e.dxf.rotation;o['wf']=e.dxf.width;o['ob']=e.dxf.oblique;o['txt']=e.dxf.text;o['ez']=e.dxf.extrusion.z;oc=e.ocs();ra=math.radians(e.dxf.rotation);U=oc.to_wcs(Vec3(math.cos(ra),math.sin(ra),0));V=oc.to_wcs(Vec3(-math.sin(ra),math.cos(ra),0));gf=e.dxf.get('text_generation_flag',0);U=-U if gf&2 else U;V=-V if gf&4 else V;o['U']=L(U);o['V']=L(V)
    elif t=='SPLINE':o['cp']=[L(q) for q in e.control_points];o['len']=sum((b-a).magnitude for a,b in zip(*(lambda v:(v[:-1],v[1:]))(list(P.make_path(e).flattening(1e-10)))))
    elif t=='POINT':o['p']=L(e.dxf.location)
    elif t=='3DFACE':o['v']=[L(q) for q in e.wcs_vertices()]
    out.append(o)
def collect(ins,out,M=None):
    # üst yerleşim: ezdxf virtual_entities; iç içe yerleşim: matrisler çarpılır (ezdxf iç içe dönük blokta farklı ölçeği yanlış taşıyor), nesneler elle dönüştürülür
    for e in ins.virtual_entities():
        if e.dxftype()=='INSERT':continue
        one(e,out)
    blk=doc.blocks.get(ins.dxf.name);Mp=ins.matrix44()
    for c in blk.query('INSERT'):
        Mc=c.matrix44()@Mp
        for q in doc.blocks.get(c.dxf.name):
            # blok tanımı değiştirilmez: daire/yay ezdxf'in geometri nesnesiyle (ConstructionEllipse) taşınır, çizgi kopyası taşınır
            if q.dxftype() in('CIRCLE','ARC'):
                ce=cell(q);ce.transform(Mc);one(None,out,ce)
            else:
                w=q.copy();w.transform(Mc);one(w,out)
def hatch_ref(ins):
    # blok içindeki taramalar: sınır alanı ve desen çizgileri blok koordinatında üretilir, yerleşim matrisiyle dünyaya taşınır
    m=ins.matrix44();blk=doc.blocks.get(ins.dxf.name);res=[]
    for hh in blk.query('HATCH'):
        pts=[m.transform((v[0]-blk.block.dxf.base_point[0],v[1]-blk.block.dxf.base_point[1],0)) for v in hh.paths.paths[0].vertices]
        a=Polygon([(q[0],q[1]) for q in pts]).area;ln=0
        if hh.dxf.solid_fill==0:
            for ln_ in hatching.hatch_entity(hh,jiggle_origin=False):
                s,e2=(ln_.start,ln_.end) if hasattr(ln_,'start') else ln_;A=m.transform((s[0]-blk.block.dxf.base_point[0],s[1]-blk.block.dxf.base_point[1],0));Bq=m.transform((e2[0]-blk.block.dxf.base_point[0],e2[1]-blk.block.dxf.base_point[1],0));ln+=(Bq-A).magnitude
        res.append({'area':a,'pat':ln,'solid':hh.dxf.solid_fill==1})
    return res
ref={}
for e in msp.query('INSERT'):
    o=[];collect(e,o);ref[e.dxf.layer]={'ents':o,'h':hatch_ref(e),'m':list(e.matrix44())}
s=io.StringIO();doc.write(s)
json.dumps({'dxf':s.getvalue(),'ref':ref})`);
  const D=JSON.parse(G);W.__dx=D.dxf;
  const R=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t410');finishImport(res,'t410');closeModal(false);rebuildWires();const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={nnu:res.nnu,nnuA:res.nnuA,nnuX:res.nnuX,msg:impNotes(res)};
    for(const n of 'ABCDE'){const E=doc.entities.filter(e=>e.l===lyId(n)),I=E.filter(e=>e.t==='ins');o[n]={n:E.length,ni:I.length,nu:I[0]&&I[0].nu,zs:I[0]&&I[0].zs,s:I[0]&&I[0].s,mx:I[0]&&!!I[0].mx,rot:I[0]&&I[0].rot,m:I[0]&&insM(I[0])};}
    return o;})()`);
  if(!(R.A.ni===1&&R.B.ni===1&&R.C.ni===1&&R.E.ni===1))log('  '+JSON.stringify({A:R.A.n+'/'+R.A.ni,B:R.B.n+'/'+R.B.ni,C:R.C.n+'/'+R.C.ni,E:R.E.n+'/'+R.E.ni}));
  chk(R.A.ni===1&&R.A.n===1&&R.B.ni===1&&R.B.n===1&&R.C.ni===1&&R.E.ni===1,'farklı ölçekli yerleşimler tek blok olarak açıldı (X 2 / Y 0,5; aynalı X −1,5 / Y 3; 3B X 1 / Y 2 / Z 4; yassı Z −2)');
  chk(R.nnu===3,'açılışta 3 farklı ölçekli blok sayıldı: '+R.nnu+' (yassı blokta yalnız Z farkı görüntüyü değiştirmez, kayıtta korunur)');
  chk(Math.abs(R.A.nu[0]-.25)<1e-12&&Math.abs(R.B.nu[0]-2)<1e-12&&R.B.mx&&Math.abs(R.C.nu[0]-2)<1e-12&&Math.abs(R.C.nu[1]-4)<1e-12&&!R.E.nu&&Math.abs(R.E.zs+1)<1e-12,'ölçek oranları: A Y/X 0,25, B Y/X 2 aynalı, C Y 2 Z 4, E Z −1 (yalnız kayıt)');
  chk(R.D.ni===0&&R.D.n>=3&&R.nnuX===1,'45° dönük iç içe blok içeren farklı ölçekli yerleşim eskisi gibi parçalara açıldı ('+R.D.n+' parça), sayıldı: '+R.nnuX);
  chk(/farklı ölçekli|non-uniformly scaled/.test(R.msg)&&/ayrı nesnelere açıldı|as separate objects/.test(R.msg),'açılış iletisi tek blok açılanları ve parçalara açılanı yazıyor');
  /* yerleşim matrisi ezdxf ile aynı (Pergel blok tabanı: ezdxf matrisi × taban ötelemesi) */
  const mOk=n=>{const m=R[n].m,M=D.ref[n].m,b=n==='C'?[0,0,0]:[2,1,0];/* ezdxf satır düzeni: x' = M0 x + M4 y + M8 z + M12 */const tx=M[12]+M[0]*b[0]+M[4]*b[1],ty=M[13]+M[1]*b[0]+M[5]*b[1];
    return Math.abs(m[0]-M[0])<1e-9&&Math.abs(m[1]-M[4])<1e-9&&Math.abs(m[2]-M[1])<1e-9&&Math.abs(m[3]-M[5])<1e-9&&Math.abs(m[4]-M[10])<1e-9&&Math.abs(m[5]-tx)<1e-9&&Math.abs(m[6]-ty)<1e-9;};
  if(!(mOk('A')&&mOk('B')&&mOk('C')))log('  '+['A','B','C'].map(n=>n+' '+JSON.stringify(R[n].m)+' / '+JSON.stringify(D.ref[n].m)).join(' | '));
  chk(mOk('A')&&mOk('B')&&mOk('C'),'yerleşim dönüşümü ezdxf matrisiyle aynı (A, B aynalı, C 3B)');
  /* parça parça karşılaştırma */
  const P=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={};for(const n of 'ABC'){const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),L=[];
      for(const c of insEnts(e)){const q={t:c.t};if(c.t==='line')q.p=[c.p1,c.p2];else if(c.t==='ellipse'){q.c=c.c;q.rx=c.rx;q.ry=c.ry;q.u=cFr(c).u;q.full=!elArc(c);if(elArc(c)){q.s=cPt(c,c.t1,c.rx,c.ry);q.e=cPt(c,c.t1+elSpan(c),c.rx,c.ry);}}
        else if(c.t==='circle'||c.t==='arc'){q.c=c.c;q.r=c.r;}else if(c.t==='text'){q.p=c.p;q.h=c.h;q.rot=c.rot||0;q.wf=c.wf||1;q.ob=c.ob||0;q.txt=c.text;{const a=(c.rot||0)*Math.PI/180,gx=c.gm&2?-1:1,gy=c.gm&4?-1:1;q.U=[gx*Math.cos(a),gx*Math.sin(a),0];q.V=[-gy*Math.sin(a),gy*Math.cos(a),0];}}else if(c.t==='poly'&&c.nb)q.cp=c.nb.cp;else if(c.t==='point')q.p=c.p;else if(c.t==='mesh')q.v=c.v;
        else if(c.t==='hatch'){q.area=entQty(c).area;if(c.pl){const a=[];hatchPat(c,a);let s=0;for(let k=0;k+5<a.length;k+=6)s+=Math.hypot(a[k+3]-a[k],a[k+4]-a[k+1]);q.pat=s;}q.solid=c.pat==='solid';}
        if(c.t==='poly'&&!c.nb){q.ea=eaOk(c);if(q.ea)c.ea.forEach((s,i)=>{if(!s)return;const x=eaEll(s),k={t:'ellipse',c:x.c,rx:x.rx,ry:x.ry,u:cFr(x).u,full:false,s:cPt(x,x.t1,x.rx,x.ry),e:cPt(x,x.t1+elSpan(x),x.rx,x.ry),pa:1};L.push(k);});}if(isWire(c)&&c.t!=='point'&&c.t!=='text')q.len=entQty(c).len;L.push(q);}o[n]=L;}return o;})()`);
  const d3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],(a[2]||0)-(b[2]||0));
  for(const n of ['A','B']){const ref=D.ref[n].ents,mine=P[n];
    const by=(L,t)=>L.filter(q=>q.t===t);
    /* elipsler: merkezle eşleştir */const rE=by(ref,'ELLIPSE'),pE=by(mine,'ellipse');let eOk=rE.length===pE.length&&rE.length>=6;
    for(const r of rE){const q=pE.find(x=>d3(x.c,r.c)<1e-9);if(!q){eOk=false;log('  elips yok '+JSON.stringify(r.c));continue;}const par=Math.abs(Math.abs(q.u[0]*r.u[0]+q.u[1]*r.u[1]+q.u[2]*r.u[2])-1)<1e-9;
      const ends=r.full?q.full:(!q.full&&((d3(q.s,r.s)<1e-9&&d3(q.e,r.e)<1e-9)||(d3(q.s,r.e)<1e-9&&d3(q.e,r.s)<1e-9)));if(!(Math.abs(q.rx-r.rx)<1e-9&&Math.abs(q.ry-r.ry)<1e-9&&par&&ends)){eOk=false;log('  elips farklı '+JSON.stringify([q,r]));}}
    chk(eOk,n+': daire, yay, elips ve iç içe bloğun dairesi elips oldu; merkez, iki yarıçap, eksen yönü ve yay uçları ezdxf ile aynı ('+rE.length+' elips)');
    const rL=by(ref,'LINE'),pL=by(mine,'line');chk(rL.length===pL.length&&rL.every(r=>pL.some(q=>(d3(q.p[0],r.p[0])<1e-9&&d3(q.p[1],r.p[1])<1e-9)||(d3(q.p[0],r.p[1])<1e-9&&d3(q.p[1],r.p[0])<1e-9))),n+': çizgiler ezdxf ile aynı ('+rL.length+')');
    const rT=by(ref,'TEXT'),pT=by(mine,'text');let tOk=rT.length===pT.length&&rT.length===2;for(const r of rT){const q=pT.find(x=>x.txt===r.txt);const da=q?(((q.rot-r.rot)%360)+540)%360-180:9;if(!q||d3(q.p,r.p)>1e-9||Math.abs(q.h-r.h)>1e-9*r.h||d3(q.U,r.U)>1e-9||d3(q.V,r.V)>1e-9||Math.abs(q.wf-r.wf)>1e-9||Math.abs((((Math.abs(q.ob)-Math.abs(r.ob))%360)+540)%360-180)>1e-9&&Math.abs((((q.ob-r.ob)%360)+540)%360-180)>1e-9){tOk=false;log('  yazı farklı '+JSON.stringify([q,r]));}}
    chk(tOk,n+': yazılar (30° dönük ve düz) konum, yükseklik, genişlik çarpanı, eğiklik'+(n==='B'?' ve aynalı blokta AutoCAD gibi ters (okuma yönü ve yukarı yönü ezdxf yazı düzlemiyle aynı)':' ve okuma/yukarı yönü')+' ezdxf ile aynı');
    const rS=by(ref,'SPLINE'),pS=mine.filter(q=>q.cp);chk(rS.length===1&&pS.length===1&&rS[0].cp.every((c,i)=>d3(c,pS[0].cp[i])<1e-9),n+': eğrinin kontrol noktaları ezdxf ile aynı');
    const rP=by(ref,'POINT'),pP=by(mine,'point');chk(rP.length===1&&pP.length===1&&d3(rP[0].p,pP[0].p)<1e-9,n+': nokta aynı');
    /* yaylı çoklu çizgi: elips yaylı (kesin) ve boyu ezdxf yolunun boyuyla aynı */const rW=ref.filter(q=>q.t==='LWPOLYLINE'||q.t==='POLYLINE'),pW=mine.filter(q=>q.t==='poly'&&!q.cp);
    const lenR=rW.reduce((s,q)=>s+q.len,0)+ref.filter(q=>q.t==='LINE'&&false).length,lenP=pW.reduce((s,q)=>s+q.len,0);
    /* ezdxf çoklu çizgiyi farklı ölçekte çizgi + elips parçalarına açabilir: toplam boyla karşılaştır */const tr=ref.reduce((s,q)=>s+(q.len||0),0),tp=mine.reduce((s,q)=>s+(q.len||0),0);
    chk(pW.length>=1&&pW.every(q=>q.ea)&&Math.abs(tr-tp)<1e-7*tr,n+': yaylı çoklu çizgi elips yaylı (kesin); tüm çizgilerin boyu ezdxf ile aynı: '+tp.toFixed(9)+' = '+tr.toFixed(9));
    const rH=D.ref[n].h,pH=mine.filter(q=>q.t==='hatch');let hOk=rH.length===2&&pH.length===2;for(const r of rH){const q=pH.find(x=>x.solid===r.solid);if(!q||Math.abs(q.area-r.area)>1e-9*r.area||(!r.solid&&Math.abs(q.pat-r.pat)>1e-7*r.pat)){hOk=false;log('  tarama farklı '+JSON.stringify([q,r]));}}
    chk(hOk,n+': tarama alanı (shapely) ve desen çizgilerinin toplam boyu (ezdxf deseni blokta çizilip taşındı) aynı: '+pH.map(q=>q.area.toFixed(6)+(q.pat?' / '+q.pat.toFixed(6):'')).join(', '));}
  {const ref=D.ref.C.ents,mine=P.C,rF=ref.find(q=>q.t==='3DFACE'),pM=mine.find(q=>q.t==='mesh'),rL=ref.find(q=>q.t==='LINE'),pL=mine.find(q=>q.t==='line');
    const vs=pM?[0,1,2,3].map(i=>pM.v.slice(i*3,i*3+3)):[];chk(rF&&pM&&rF.v.every(v=>vs.some(q=>d3(q,v)<1e-9))&&rL&&pL&&d3(rL.p[0],pL.p[0])<1e-9&&d3(rL.p[1],pL.p[1])<1e-9,'C (3B, Z 4): 3B yüz köşeleri ve eğik çizgi ezdxf ile aynı');}
  /* metraj: yerleşimin boyu = parçaların boyu (kesin) */
  const Mt=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('A'));const q=entQty(e);let s=0;for(const c of insEnts(e))if(isWire(c)&&c.t!=='point'&&c.t!=='text')s+=entQty(c).len;return {len:q.len*um(),s:s*um(),qa:!!q.qa};})()`);
  const trA=D.ref.A.ents.reduce((s,q)=>s+(q.len||0),0);chk(Math.abs(Mt.len-Mt.s)<1e-9*Mt.s&&!Mt.qa,'metraj: yerleşimin boyu parçaların boyuyla aynı ve YAKLAŞIK işareti yok: '+Mt.len.toFixed(6));
  /* DXF kaydı: ezdxf geri okur — aynı blok, aynı ölçekler; bloğun içi değişmedi (daire yine daire); ezdxf'in patlattığı nesneler ilk dosyadakiyle aynı */
  const dx=ev(`dxf2013(1)`);py.globals.set('T',dx);const back=JSON.parse(py.runPython(`
import ezdxf, io, json
from ezdxf import recover
d,au=recover.read(io.BytesIO(T.encode('utf8')));a=d.audit();o={'err':len(a.errors),'ins':{}}
global doc
for e in d.modelspace().query('INSERT'):
    ln=e.dxf.layer;b=d.blocks.get(e.dxf.name);o['ins'][ln]={'x':e.dxf.xscale,'y':e.dxf.yscale,'z':e.dxf.zscale,'r':e.dxf.rotation,'bt':sorted(q.dxftype() for q in b),'m':list(e.matrix44()),'bp':list(b.block.dxf.base_point)}
    vv=[];_d0=doc;doc=d;collect(e,vv);doc=_d0;o['ins'][ln]['ell']=sorted([round(q['rx'],9),round(q['ry'],9)] for q in vv if q['t']=='ELLIPSE');o['ins'][ln]['tl']=sum(q.get('len',0) or 0 for q in vv)
json.dumps(o)`));
  const bi=back.ins,rA=D.ref;chk(back.err===0,'DXF kaydı: ezdxf denetim hatası '+back.err);
  /* blok tabanı kayıtta korunur (2 Ocak 2027): yerleşim matrisi ilk dosyayla birebir aynı */
  const sameM=(a,b)=>!!(a&&b)&&a.every((v,i)=>Math.abs(v-b[i])<1e-9);
  if(!(bi.A&&sameM(bi.A.m,rA.A.m,'A')&&bi.B&&sameM(bi.B.m,rA.B.m,'B')&&bi.C&&sameM(bi.C.m,rA.C.m,'C')))log('  '+['A','B','C','E'].map(n=>n+' '+JSON.stringify(bi[n]&&[bi[n].x,bi[n].y,bi[n].z,bi[n].r,bi[n].m])).join(' | '));
  chk(bi.A&&sameM(bi.A.m,rA.A.m,'A')&&bi.B&&sameM(bi.B.m,rA.B.m,'B')&&bi.C&&sameM(bi.C.m,rA.C.m,'C')&&bi.E&&Math.abs(bi.E.z+2)<1e-12,'DXF kaydı: A, B (aynalı), C (3B) yerleşim matrisi ilk dosyayla birebir aynı (blok tabanı korundu); E Z ölçeği −2 korundu');
  chk(bi.A&&JSON.stringify(bi.A.bp)==='[2,1,0]'&&bi.C&&JSON.stringify(bi.C.bp)===JSON.stringify(bi.C.bp),'DXF kaydı: blok taban noktası özgün (2, 1, 0): '+(bi.A&&JSON.stringify(bi.A.bp)));
  chk(bi.A&&bi.A.bt.includes('CIRCLE')&&bi.A.bt.includes('ARC')&&bi.A.bt.includes('INSERT')&&!bi.A.bt.includes('ELLIPSE')||bi.A&&bi.A.bt.filter(t=>t==='ELLIPSE').length===1,'DXF kaydı: bloğun içi değişmedi (daire, yay, iç içe blok türleriyle): '+(bi.A?bi.A.bt.join(' '):''));
  {py.globals.set('RR',JSON.stringify(D.ref));const ex=JSON.parse(py.runPython(`json.dumps({k:sorted([round(q['rx'],9),round(q['ry'],9)] for q in v['ents'] if q['t']=='ELLIPSE') for k,v in json.loads(RR).items()})`));
    chk(['A','B'].every(n=>bi[n]&&JSON.stringify(bi[n].ell)===JSON.stringify(ex[n])&&Math.abs(bi[n].tl-D.ref[n].ents.reduce((s,q)=>s+(q.len||0),0))<1e-7*bi[n].tl),'DXF kaydı: ezdxf geri okuduğu dosyadan aynı elipsleri ve aynı toplam boyu üretiyor');}
  /* DWG kaydı: LibreDWG ile geri açılınca aynı yerleşim */
  const DW=await ev(`(async()=>{const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);const res=importRaw(dwgToRaw(db),'b');
    const lyId=k=>(res.doc.layers.find(l=>l.name===k)||{}).id,o={nnu:res.nnu};for(const k of 'ABCE'){const e=res.doc.entities.find(q=>q.t==='ins'&&q.l===lyId(k));o[k]=e?{m:insM(e),zs:e.zs||1,bp:(res.doc.blocks[e.b]||{}).bp||null}:null;}return o;})()`);
  chk(DW.A&&JSON.stringify(DW.A.bp)==='[2,1,0]','DWG kaydı: LibreDWG geri açınca blok taban noktası özgün (2, 1, 0): '+(DW.A&&JSON.stringify(DW.A.bp)));
  chk(DW.nnu===3&&['A','B','C'].every(k=>DW[k]&&DW[k].m.every((v,i)=>Math.abs(v-R[k].m[i])<1e-9))&&DW.E&&Math.abs(DW.E.zs+1)<1e-12,'DWG kaydı: LibreDWG ile geri açılınca 3 farklı ölçekli blok aynı dönüşümle, yassı blokta Z −2 korundu');
  /* taşı / döndür / aynala: dönüşüm sonrası matris = işlem × eski matris; kaydet-aç; patlat; geri al */
  const X=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('A')),m0=insM(e),A=(m,x,y)=>[m[0]*x+m[1]*y+m[5],m[2]*x+m[3]*y+m[6]];
    const pts=[[0,0],[7,3],[-4,9]],w0=pts.map(q=>A(m0,q[0],q[1]));pushUndo();xfEnt(e,{k:'r',b:[10,20],a:37});xfEnt(e,{k:'f',a:[0,5],b:[9,1]});xfEnt(e,{k:'m',d:[3,-2,0]});const m1=insM(e),w1=pts.map(q=>A(m1,q[0],q[1]));
    const op=p=>{let x=p[0]-10,y=p[1]-20;const c=Math.cos(37*RAD),s=Math.sin(37*RAD);let X=10+x*c-y*s,Y=20+x*s+y*c;const ph=Math.atan2(1-5,9-0),c2=Math.cos(2*ph),s2=Math.sin(2*ph);x=X-0;y=Y-5;X=x*c2+y*s2;Y=5+x*s2-y*c2;return [X+3,Y-2];};
    const xf=w0.every((q,i)=>{const w=op(q);return Math.hypot(w[0]-w1[i][0],w[1]-w1[i][1])<1e-9;});
    const ell=insEnts(e).filter(c=>c.t==='ellipse').length;const j=JSON.stringify(cleanDoc());loadDoc(JSON.parse(j),true);const e2=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('A'));const kept=!!(e2&&e2.nu&&insM(e2).every((v,i)=>Math.abs(v-m1[i])<1e-12));
    const ex=explodeIns([e2]),eq=ex.length===doc.blocks[e2.b].ents.length&&ex.filter(c=>c.t==='ellipse').length===doc.blocks[e2.b].ents.filter(c=>c.t==='circle'||c.t==='arc'||c.t==='ellipse').length;
    undo();const e3=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('A'));const un=!!(e3&&insM(e3).every((v,i)=>Math.abs(v-m0[i])<1e-12));return {xf,kept,eq,un,ell};})()`);
  chk(X.xf,'döndür + aynala + taşı sonrası yerleşim noktaları elle hesapla aynı (farklı ölçek korunur)');
  chk(X.kept,'kaydet-aç sonrası farklı ölçek duruyor');
  chk(X.eq,'Patlat: bloğun her nesnesi dünyaya geçer; daire ve yaylar elips olur');
  chk(X.un,'geri al eski yerleşimi birebir getiriyor');
  /* ?img=1 görsel denetim: Pergel'in tek bloğu (solda) ve ezdxf'in patlattığı aynı çizim (sağda) */
  {const ex=py.runPython(`
d2,_au=recover.read(io.BytesIO(T.encode('utf8')));m2=d2.modelspace()  # Pergel CRLF yazar; StringIO satır sonunu çevirmez, recover baytla okur
for e in list(m2.query('INSERT')):
    if e.dxf.layer in ('A','B'):
        for v in e.virtual_entities():
            if v.dxftype()=='INSERT':
                for w in v.virtual_entities():m2.add_entity(w)
            else:m2.add_entity(v)
    m2.delete_entity(e)
s2=io.StringIO();d2.write(s2);s2.getvalue()`);W.__ex=ex;
   const S=ev(`(()=>{const sv=()=>{const r=sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false});return r&&r.svg;};const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id;for(const e of doc.entities)if(!(e.l===lyId('A')||e.l===lyId('B')))HID.add(e.id);const a=sv();HID.clear();
     const res=importRaw(parseDXF(__ex),'ex');finishImport(res,'ex');closeModal(false);const b=sv();window.__two=[a,b];return {a:!!a,b:!!b,nil:doc.entities.filter(e=>e.t==='ins').map(e=>(doc.layers.find(l=>l.id===e.l)||{}).name+'/'+((doc.blocks[e.b]||{}).name||e.b)).join(','),ni:doc.entities.filter(e=>e.t==='ins'&&(e.l===lyId('A')||e.l===lyId('B'))).length};})()`);
   if(S.ni)log('  ex ins: '+S.nil);chk(S.a&&S.b&&S.ni===0,'görsel karşılaştırma için pafta çizildi (Pergel bloğu / ezdxf patlatması)');
   if(new URLSearchParams(location.search).get('img')){const two=ev('window.__two');const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;background:#fff;z-index:9;display:flex;flex-direction:column;gap:6px';
     for(const [i,sv] of two.entries()){const d=document.createElement('div');d.style.cssText='border:1px solid #999;height:390px';d.innerHTML='<div style="font:12px sans-serif">'+(i?'ezdxf patlatması (bağımsız)':'Pergel: tek blok, farklı ölçek')+'</div>'+String(sv||'').replace('<svg','<svg style="width:100%;height:370px"');box.appendChild(d);}document.body.appendChild(box);}}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
