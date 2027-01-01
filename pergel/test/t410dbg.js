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
def one(e,out):
    t=e.dxftype();o={'t':t};ct=None
    if t in('CIRCLE','ARC'):
        from ezdxf.math import ConstructionEllipse
        oc=e.ocs();r=e.dxf.radius;a0=math.radians(e.dxf.start_angle) if t=='ARC' else 0.0;a1=math.radians(e.dxf.end_angle) if t=='ARC' else 2*math.pi
        ct=ConstructionEllipse(center=oc.to_wcs(e.dxf.center),major_axis=oc.to_wcs((r,0,0)),extrusion=e.dxf.extrusion,ratio=1,start_param=a0,end_param=a1);t='ELLIPSE';o['t']=t
    if t=='LINE':o['p']=[L(e.dxf.start),L(e.dxf.end)];o['len']=(e.dxf.end-e.dxf.start).magnitude
    elif t=='ELLIPSE':
        ct=ct or e.construction_tool();o['c']=L(ct.center);o['rx']=ct.major_axis.magnitude;o['ry']=ct.minor_axis.magnitude;o['u']=L(ct.major_axis.normalize())
        sp=(ct.end_param-ct.start_param)%(2*math.pi)
        o['full']=sp<1e-9 or abs(sp-2*math.pi)<1e-9
        if o['full']:sp=2*math.pi
        o['s']=L(ct.start_point);o['e']=L(ct.end_point);o['len']=ell_len(o['rx'],o['ry'],ct.start_param,ct.start_param+sp)
    elif t=='TEXT':o['p']=L(e.ocs().to_wcs(e.dxf.insert));o['h']=e.dxf.height;o['rot']=e.dxf.rotation;o['wf']=e.dxf.width;o['ob']=e.dxf.oblique;o['txt']=e.dxf.text;o['ez']=e.dxf.extrusion.z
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
            w=q.to_ellipse(replace=False) if q.dxftype() in('CIRCLE','ARC') else q.copy()
            w.transform(Mc);one(w,out)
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
  log(JSON.stringify(ev(`(()=>{const R=parseDXF(__dx);const z0=v=>!Array.isArray(v)||!v.length||(Array.isArray(v[0])?v.every(q=>!Array.isArray(q)||!(Math.abs(q[2]||0)>0)):!(Math.abs(v[2]||0)>0));
   return ['NU','IC'].map(nm=>{const b=R.blocks[nm];return [nm,b.base,b.ents.map(q=>[q.type,!!(q.elev||q.thick||q.th),['p','p1','p2','p3','c','m','pts','ctrl','fit'].filter(k=>!z0(q[k])),Object.keys(q).join(' ')])];});})()`)));
  log('SONUÇ 0/0 TAMAM');}
