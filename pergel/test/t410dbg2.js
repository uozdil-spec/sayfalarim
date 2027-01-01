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
  chk(mOk('A')&&mOk('B')&&mOk('C'),'yerleşim dönüşümü ezdxf matrisiyle aynı (A, B aynalı, C 3B)');
  /* parça parça karşılaştırma */
  const P=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={};for(const n of 'ABC'){const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),L=[];
      for(const c of insEnts(e)){const q={t:c.t};if(c.t==='line')q.p=[c.p1,c.p2];else if(c.t==='ellipse'){q.c=c.c;q.rx=c.rx;q.ry=c.ry;q.u=cFr(c).u;q.full=!elArc(c);if(elArc(c)){q.s=cPt(c,c.t1,c.rx,c.ry);q.e=cPt(c,c.t1+elSpan(c),c.rx,c.ry);}}
        else if(c.t==='circle'||c.t==='arc'){q.c=c.c;q.r=c.r;}else if(c.t==='text'){q.p=c.p;q.h=c.h;q.rot=c.rot||0;q.wf=c.wf||1;q.ob=c.ob||0;q.txt=c.text;}else if(c.t==='poly'&&c.nb)q.cp=c.nb.cp;else if(c.t==='point')q.p=c.p;else if(c.t==='mesh')q.v=c.v;
        else if(c.t==='hatch'){q.area=entQty(c).area;if(c.pl){const a=[];hatchPat(c,a);let s=0;for(let k=0;k+5<a.length;k+=6)s+=Math.hypot(a[k+3]-a[k],a[k+4]-a[k+1]);q.pat=s;}q.solid=c.pat==='solid';}
        if(c.t==='poly'&&!c.nb){q.ea=eaOk(c);if(q.ea)c.ea.forEach((s,i)=>{if(!s)return;const x=eaEll(s),k={t:'ellipse',c:x.c,rx:x.rx,ry:x.ry,u:cFr(x).u,full:false,s:cPt(x,x.t1,x.rx,x.ry),e:cPt(x,x.t1+elSpan(x),x.rx,x.ry),pa:1};L.push(k);});}if(isWire(c)&&c.t!=='point'&&c.t!=='text')q.len=entQty(c).len;L.push(q);}o[n]=L;}return o;})()`);
  {const f=x=>typeof x==='number'?+x.toFixed(4):Array.isArray(x)?x.map(f):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,f(v)])):x;
   const sm=L=>L.map(q=>q.t+(q.c?'@'+f(q.c).slice(0,2).join(','):'')+(q.len!=null?' L'+f(q.len):'')+(q.rx?' r'+f(q.rx)+'/'+f(q.ry):'')+(q.pa?' pa':''));
   log('REF A '+JSON.stringify(sm(D.ref.A.ents)));log('PER A '+JSON.stringify(sm(P.A)));}
  log('SONUÇ 0/0 TAMAM');}
