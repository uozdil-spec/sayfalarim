/* t414: kırpılmış blokta AutoCAD'in ön/arka kırpma düzlemi (XCLIP Derinlik) (2 Ocak 2027).
   Bağımsız kaynak: ezdxf (MIT, Pyodide) bloğu, yerleşimleri, kırpma sınırını ve derinliği (SPATIAL_FILTER 72/40/73/41, başlangıç 11, doğrultu 210) yazar; yerleşimleri
   dünyaya açar. Derinliğin anlamı ezdxf belgesindeki gibi: uzaklıklar sınırın başlangıcından doğrultu yönünde işaretli (ObjectARX'ta arka sonsuz = −sonsuz).
   Beklenen dünyadaki yükseklik aralığı Python'da ezdxf'in yerleşim matrisiyle; boy ve alan shapely (BSD) ile.
   Yerleşimler: A blok koordinatında kırpma (ezdxf biçimi, ters dönüşüm birim), 30° dönük, ölçek 2, z 10; B AutoCAD biçimi (köşeler dünyada, ters dönüşüm yerleşimin tersi,
   başlangıç z 12, arka −3); C ters kırpma + derinlik; D farklı Z ölçekli (Z 2); T eğik doğrultulu (EKSİK sayılmalı).
   Denetim: açılış iletisi, dünyadaki aralık, önden/sağdan görünüşte çizgi boyu, ekrandaki düşey yüz alanı, kesin katı (kutu) yüzey alanı, yazı/dolgu düzlemi (xpView),
   nokta/yakalama, DXF 2013 kaydı (ezdxf geri okur), Pergel'in kendi kaydından geri açma, DWG kaydı (LibreDWG geri açar), kaydet-aç, ?img=1 görsel denetim. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip','shapely']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json, math
from ezdxf import xclip
from ezdxf.math import Matrix44, Vec3
doc=ezdxf.new('R2018');doc.header['$XCLIPFRAME']=0;msp=doc.modelspace()
for n,c in [('A',1),('B',3),('C',4),('D',5),('T',6)]:doc.layers.add(n,color=c)
W=doc.blocks.new('W',base_point=(0,0))
W.add_line((10,10,0),(10,10,50));W.add_line((0,0,0),(40,30,40));W.add_line((0,30,20),(40,0,20));W.add_line((-5,15,5),(45,15,35));W.add_line((20,0,-10),(20,30,60))
W.add_polyline3d([(0,0,0),(40,0,10),(40,30,30),(0,30,40)],close=True)
W.add_3dface([(0,5,0),(40,5,0),(40,5,40),(0,5,40)])
out={};Z={}
def depth(ins,front,back,org=(0,0,0),ext=(0,0,1)):
    sf=xclip.XClip(ins).get_spatial_filter()
    sf.dxf.origin=Vec3(org);sf.dxf.extrusion=Vec3(ext)
    if front is not None:sf.dxf.has_front_clipping_plane=1;sf.dxf.front_clipping_plane_distance=front
    if back is not None:sf.dxf.has_back_clipping_plane=1;sf.dxf.back_clipping_plane_distance=back
    return sf
def wz(ins,sf,d):
    # dünyadaki yükseklik: kırpma anındaki nokta P, n·(P−başlangıç)=d düzlemi; blok koordinatı = im·P, dünya = yerleşim matrisi · blok
    n=Vec3(sf.dxf.extrusion).normalize();o=Vec3(sf.dxf.origin);P=o+n*d;B=sf.inverse_insert_matrix.transform(P);return ins.matrix44().transform(B).z
iA=msp.add_blockref('W',(100,50,10),dxfattribs={'layer':'A','rotation':30,'xscale':2,'yscale':2,'zscale':2})
x=xclip.XClip(iA);x.set_block_clipping_path([(-5,-5),(30,-5),(30,12),(15,12),(15,40),(-5,40)]);s=depth(iA,30,5)
out['A']={'w':[list(v) for v in x.get_wcs_clipping_path().vertices]};Z['A']=sorted([wz(iA,s,5),wz(iA,s,30)])
iB=msp.add_blockref('W',(300,50,0),dxfattribs={'layer':'B','xscale':1.5,'yscale':1.5,'zscale':1.5})
x=xclip.XClip(iB);wp=[(295,45),(345,45),(345,70),(295,70)];x.set_wcs_clipping_path(wp);s=xclip.XClip(iB).get_spatial_filter()
s.set_boundary_vertices(wp);m=iB.matrix44();m.inverse();s.set_inverse_insert_matrix(m);s=depth(iB,40,-3,(0,0,12))
out['B']={'w':[list(v) for v in x.get_wcs_clipping_path().vertices]};Z['B']=sorted([wz(iB,s,-3),wz(iB,s,40)])
iC=msp.add_blockref('W',(700,50,0),dxfattribs={'layer':'C'})
x=xclip.XClip(iC);x.set_block_clipping_path([(8,8),(30,8),(30,22),(8,22)]);x.invert_clipping_path(ignore_acad_compatibility=True);s=depth(iC,25,10)
cp=x.get_wcs_clipping_path();ob=cp.outer_bounds();out['C']={'in':[list(v) for v in cp.inner_polygon()],'out':[list(ob.extmin),[ob.extmax.x,ob.extmin.y],list(ob.extmax),[ob.extmin.x,ob.extmax.y]]};Z['C']=sorted([wz(iC,s,10),wz(iC,s,25)])
iD=msp.add_blockref('W',(900,50,0),dxfattribs={'layer':'D','zscale':2})
x=xclip.XClip(iD);x.set_block_clipping_path([(-5,-5),(50,-5),(50,40),(-5,40)]);s=depth(iD,10,0)
out['D']={'w':[list(v) for v in x.get_wcs_clipping_path().vertices]};Z['D']=sorted([wz(iD,s,0),wz(iD,s,10)])
iT=msp.add_blockref('W',(1100,50,0),dxfattribs={'layer':'T'})
x=xclip.XClip(iT);x.set_block_clipping_path([(-5,-5),(50,-5),(50,40),(-5,40)]);s=depth(iT,10,0,(0,0,0),(1,0,1))
seg={};fc={}
for ins,k in [(iA,'A'),(iB,'B'),(iC,'C'),(iD,'D')]:
    S=[];F=[]
    for v in ins.virtual_entities():
        t=v.dxftype()
        if t=='LINE':S.append([list(v.dxf.start),list(v.dxf.end)])
        elif t=='POLYLINE':
            P=[list(q.dxf.location) for q in v.vertices];P.append(P[0])
            for i in range(len(P)-1):S.append([P[i],P[i+1]])
        elif t=='3DFACE':F.append([list(q) for q in v.wcs_vertices()])
    seg[k]=S;fc[k]=F
s=io.StringIO();doc.write(s)
json.dumps({'dxf':s.getvalue(),'P':out,'Z':Z,'seg':seg,'fc':fc})`);
  const D=JSON.parse(G);W.__dx=D.dxf;
  py.runPython(`
from shapely.geometry import Polygon, LineString, Point
import json, math
def reg(P):
    return (Polygon(P['out']),Polygon(P['in'])) if 'in' in P else (Polygon(P['w']),None)
def xyI(a,b,R):
    dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy)
    if L<1e-12:return [(0.0,1.0)] if R.covers(Point(a[0],a[1])) else []
    g=LineString([(a[0],a[1]),(b[0],b[1])]).intersection(R);parts=[g] if g.geom_type=='LineString' else list(getattr(g,'geoms',[]));I=[]
    for q in parts:
        if q.geom_type!='LineString' or q.length==0:continue
        c=list(q.coords);u=sorted([((c[0][0]-a[0])*dx+(c[0][1]-a[1])*dy)/L/L,((c[-1][0]-a[0])*dx+(c[-1][1]-a[1])*dy)/L/L]);I.append(tuple(u))
    return sorted(I)
def zI(a,b,zr):
    lo,hi=zr;dz=b[2]-a[2]
    if abs(dz)<1e-15:return [(0.0,1.0)] if lo<=a[2]<=hi else []
    u0,u1=sorted([(lo-a[2])/dz,(hi-a[2])/dz]);u0=max(0.0,u0);u1=min(1.0,u1)
    return [(u0,u1)] if u1>u0 else []
def inter(A,B):
    R=[]
    for a in A:
        for b in B:
            x,y=max(a[0],b[0]),min(a[1],b[1])
            if y>x:R.append((x,y))
    return sorted(R)
def minus(A,B):
    R=[]
    for a in A:
        cur=[a]
        for b in B:
            nx=[]
            for c in cur:
                if b[1]<=c[0] or b[0]>=c[1]:nx.append(c);continue
                if b[0]>c[0]:nx.append((c[0],b[0]))
                if b[1]<c[1]:nx.append((b[1],c[1]))
            cur=nx
        R+=cur
    return R
def vis(a,b,P,zr):
    O,Iq=reg(P)
    if Iq is None:return inter(xyI(a,b,O),zI(a,b,zr))
    return minus(xyI(a,b,O),inter(xyI(a,b,Iq),zI(a,b,zr)))
def viewlen(S,P,zr,ax):
    t=0
    for a,b in S:
        for u0,u1 in vis(a,b,P,zr):
            d=[b[i]-a[i] for i in range(3)];t+=(u1-u0)*math.hypot(d[ax],d[2])
    return t
def facearea(F,P,zr):
    # düşey yüz: izinin sınır içindeki her parçası × yüzün o parçadaki yükseklik aralığının derinlikle ortak kısmı (yüz düşey dikdörtgen)
    O,Iq=reg(P);t=0
    for f in F:
        zs=[q[2] for q in f];z0,z1=min(zs),max(zs);a,b=f[0],f[1];ln=LineString([(a[0],a[1]),(b[0],b[1])])
        ov=max(0.0,min(z1,zr[1])-max(z0,zr[0]))
        if Iq is None:t+=ln.intersection(O).length*ov
        else:t+=ln.intersection(O).length*(z1-z0)-ln.intersection(Iq).length*ov
    return t`);
  const Rj=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t414');finishImport(res,'t414');closeModal(false);rebuildWires();const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,ins=n=>doc.entities.find(e=>e.t==='ins'&&e.l===lyId(n));
    const o={nxc:res.nxc,nxcz:res.nxcz,nxcfb:res.nxcfb,msg:impNotes(res),z:{}};for(const n of 'ABCDT'){const e=ins(n),P=e&&xcTop(e);o.z[n]=P&&P.z?[P.z.lo,P.z.hi]:null;}return o;})()`);
  chk(Rj.nxc===5&&Rj.nxcz===4&&Rj.nxcfb===1,'5 kırpılmış yerleşim açıldı; 4 ön/arka düzlem uygulandı, eğik doğrultulu 1 EKSİK sayıldı: '+[Rj.nxc,Rj.nxcz,Rj.nxcfb].join(', '));
  chk(/derinlik|depth/.test(Rj.msg)&&/(EKSİK|INCOMPLETE): 1 /.test(Rj.msg),'açılış iletisi uygulananı ve eğik doğrultulu EKSİK olanı yazıyor');
  for(const n of 'ABCD'){const z=Rj.z[n],e=D.Z[n];chk(z&&Math.abs(z[0]-e[0])<1e-9&&Math.abs(z[1]-e[1])<1e-9,n+': dünyadaki kırpma aralığı ezdxf matrisiyle aynı: z '+(z?z.map(v=>+v.toFixed(9)).join(' .. '):'yok')+' = '+e.map(v=>+v.toFixed(9)).join(' .. '));}
  chk(Rj.z.T===null,'T (eğik doğrultu): derinlik uygulanmadı (yalnız sınır), EKSİK olarak yazıldı');
  /* önden ve sağdan görünüş: çizgiler prizma ∩ iki düzlem arasına kesilir */
  const FR=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={};for(const n of 'ABCD'){const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),ents=insEnts(e).filter(c=>c.t!=='mesh');/* yüzler ayrıca ağ alanıyla denetlenir */
      const len=(ofs,v)=>{const g=sheetCollect(ofs,v,(x,ly)=>x.col||ly.color,{mono:false,hid:false},null);let t=0;for(const a of g.paths.values())for(let i=0;i+3<a.length;i+=4)t+=Math.hypot(a[i+2]-a[i],a[i+3]-a[i+1]);return t;};
      o[n]={f:len(ents,'front'),r:len(ents,'right'),u:len(ents.map(c=>Object.assign({},c,{_xp:undefined})),'front')};}return o;})()`);
  for(const n of 'ABCD'){const P=D.P[n];py.globals.set('S',JSON.stringify(D.seg[n]));py.globals.set('P',JSON.stringify(P));py.globals.set('ZR',JSON.stringify(D.Z[n]));
    const ef=py.runPython(`viewlen(json.loads(S),json.loads(P),json.loads(ZR),0)`),er=py.runPython(`viewlen(json.loads(S),json.loads(P),json.loads(ZR),1)`);
    chk(Math.abs(FR[n].f-ef)<1e-7*Math.max(1,ef)&&Math.abs(FR[n].r-er)<1e-7*Math.max(1,er),n+': önden ve sağdan görünüşte boy shapely ile aynı: '+FR[n].f.toFixed(9)+' = '+ef.toFixed(9)+', '+FR[n].r.toFixed(9)+' = '+er.toFixed(9)+' (kırpılmamış önden '+FR[n].u.toFixed(3)+')');}
  /* ekranda düşey 3B yüz: alan = iz × yükseklik aralığının derinlikle ortak kısmı */
  const FA=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,v=new THREE.Vector3(),o={};for(const n of 'ABCD'){const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),ob=objMap.get(e.id);let a=0;
      if(ob){ob.updateMatrixWorld(true);ob.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,ix=m.geometry.index,k=ix?ix.count:p.count,Wp=i=>v.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(m.matrixWorld).clone();for(let i=0;i+2<k;i+=3){const A=Wp(i),B=Wp(i+1),C=Wp(i+2);a+=B.clone().sub(A).cross(C.clone().sub(A)).length()/2;}});}o[n]={a,has:!!ob};}return o;})()`);
  for(const n of 'ABCD'){py.globals.set('Fc',JSON.stringify(D.fc[n]));py.globals.set('P',JSON.stringify(D.P[n]));py.globals.set('ZR',JSON.stringify(D.Z[n]));const ex=py.runPython(`facearea(json.loads(Fc),json.loads(P),json.loads(ZR))`);
    chk(FA[n].has&&Math.abs(FA[n].a-ex)<1e-4*Math.max(1,ex),n+': ekranda düşey yüz derinlikle kırpıldı: alan '+FA[n].a.toFixed(6)+' = shapely '+ex.toFixed(6));}
  /* yazı/dolgu düzlemi: yatay düzlem aralık içinde → sınır, dışında → boş; düşey düzlemde şeritler iki düzlemin arasında; ters kırpmada düzlemlerin dışı görünür */
  const XV=ev(`(()=>{const P=[{w:[[0,0],[10,0],[10,10],[0,10]],z:{lo:5,hi:15}}],I=(x,y,z)=>[x,y,z],h1=xpView(P,{p:[0,0,8],U:[1,0,0],V:[0,1,0]},I)[0],h2=xpView(P,{p:[0,0,20],U:[1,0,0],V:[0,1,0]},I)[0];
    const vr=xpView(P,{p:[0,5,0],U:[1,0,0],V:[0,0,1]},(x,y,z)=>[x,z])[0].rg,tz=vr.map(r=>[Math.min(...r.map(q=>q[1])),Math.max(...r.map(q=>q[1]))]),tx=vr.map(r=>[Math.min(...r.map(q=>q[0])),Math.max(...r.map(q=>q[0]))]);
    const iv=xpView([{w:[[2,2],[8,2],[8,8],[2,8]],ow:[[0,0],[10,0],[10,10],[0,10]],inv:1,z:{lo:5,hi:15}}],{p:[0,5,0],U:[1,0,0],V:[0,0,1]},(x,y,z)=>[x,z])[0].rg;
    const ar=r=>{let a=0;for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];a+=p[0]*q[1]-q[0]*p[1];}return Math.abs(a)/2;};
    /* eğik düzlem (z = x): aralık 5..15 → x 5..15 arasındaki şerit sınırla kesilir → x 5..10 */const tl=xpView(P,{p:[0,0,0],U:[1/Math.SQRT2,0,1/Math.SQRT2],V:[0,1,0]},(x,y,z)=>[x,y])[0].rg;
    return {h1:h1.rg&&h1.rg.length===1?h1.rg[0].map(q=>[q[0],q[1]]):null,h2:h2.rg,tz,tx,n:iv.length,ar:iv.map(ar),tl:tl.map(r=>[Math.min(...r.map(q=>q[0])),Math.max(...r.map(q=>q[0])),Math.min(...r.map(q=>q[1])),Math.max(...r.map(q=>q[1]))])};})()`);
  const sq=[[0,0],[10,0],[10,10],[0,10]];chk(XV.h1&&XV.h1.length===4&&sq.every(q=>XV.h1.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-12))&&Array.isArray(XV.h2)&&XV.h2.length===0,'yatay düzlemde: aralık içindeki yazı (z 8) sınırla, dışındaki (z 20) hiç görünmez');
  chk(XV.tz.length===1&&Math.abs(XV.tz[0][0]-5)<1e-12&&Math.abs(XV.tz[0][1]-15)<1e-12&&Math.abs(XV.tx[0][0])<1e-12&&Math.abs(XV.tx[0][1]-10)<1e-12,'düşey düzlemde şerit iki düzlemin arasında: z '+JSON.stringify(XV.tz)+', x '+JSON.stringify(XV.tx));
  chk(XV.n===4&&Math.abs(XV.ar[0]-2e7*10)<1e-3*2e7&&Math.abs(XV.ar[2]-6*(1e7-15))<1e-3&&Math.abs(XV.ar[3]-6*(5+1e7))<1e-3,'ters kırpmada düşey düzlem: dış şerit, iç şerit ve iç şeridin düzlemler dışındaki iki parçası (çift-tek)');
  chk(XV.tl.length===1&&Math.abs(XV.tl[0][0]-5)<1e-9&&Math.abs(XV.tl[0][1]-10)<1e-9,'eğik düzlemde (z = x) görünen kısım x 5..10 (derinlik ve sınır ortak): '+JSON.stringify(XV.tl));
  /* kesin katı (kutu 40 × 30 × 20) derinlikli kırpılmış blokta: yan yüzler 5..15 arasına kısalır, üst ve alt yüz düzlemlerin dışında → yok; ters kırpmada iç kısmın yalnız aralık içi çıkar */
  const K=await ev(`(async()=>{const L0=doc.layers[0].id;doc.blocks.bz={name:'BZ',ents:[{t:'box',p:[0,0,0],sx:40,sy:30,sz:20,l:L0}],v:1};const mk=(p,xc)=>{const e={t:'ins',b:'bz',p,s:1,rot:0,l:L0,xc};addEnt(e);return e;};
    const h0=occShape(doc.blocks.bz.ents[0]),bb=OK.getBoundingBox(h0);const e1=mk([2000,0,0],{p:[[-10,-10],[25,-10],[25,40],[-10,40]],z:{lo:5,hi:15}}),e2=mk([2200,0,0],{p:[[10,8],[28,8],[28,22],[10,22]],inv:1,o:[[-20,-20],[60,-20],[60,50],[-20,50]],z:{lo:5,hi:15}}),e3=mk([2400,0,0],{p:[[-10,-10],[25,-10],[25,40],[-10,40]],z:{lo:30,hi:50}});
    rebuildAll();await new Promise(r=>setTimeout(r,50));const v=new THREE.Vector3(),out={bb:[bb.xmin,bb.ymin,bb.zmin,bb.xmax,bb.ymax,bb.zmax]};
    for(const [k,e] of [['k1',e1],['k2',e2],['k3',e3]]){const C=insEnts(e).find(c=>c.t==='box');const h=xpOcc(occShape(C),C._xp,null);out[k]={sa:h!=null?OK.getSurfaceArea(h):0};
      const o=objMap.get(e.id);let a=0;if(o){o.updateMatrixWorld(true);o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,ix=m.geometry.index,n=ix?ix.count:p.count,Wp=i=>v.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(m.matrixWorld).clone();for(let i=0;i+2<n;i+=3){const A=Wp(i),B=Wp(i+1),Cc=Wp(i+2);a+=B.clone().sub(A).cross(Cc.clone().sub(A)).length()/2;}});}out[k].mesh=a;}
    window.__t414=[e1.id,e2.id,e3.id];return out;})()`);
  {const b=K.bb,x0=b[0],x1=b[3],y0=b[1],y1=b[4],H=b[5]-b[2],cl=(a,lo,hi)=>Math.max(lo,Math.min(hi,a)),W1=Math.min(x1,25)-Math.max(x0,-10),H1=Math.min(y1,40)-Math.max(y0,-10),per=(x0>=-10?H1:0)+(x1<=25?H1:0)+(y0>=-10?W1:0)+(y1<=40?W1:0),e1=10*per;
    /* ters: iç sınır [10,28]×[8,22]; kutunun x = 20 ve y = 15 yan yüzlerini keser → o yüzlerde iç sınır içinde ve 5..15 arasında kalan parça gizlenir; üst/alt yüz aralık dışında (z 0 ve 20) → görünür */
    const ov=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c)),inX=x=>x>=10&&x<=28,inY=y=>y>=8&&y<=22,cut=10*((inX(x0)?ov(y0,y1,8,22):0)+(inX(x1)?ov(y0,y1,8,22):0)+(inY(y0)?ov(x0,x1,10,28):0)+(inY(y1)?ov(x0,x1,10,28):0)),e2=2*(x1-x0)*(y1-y0)+H*2*((x1-x0)+(y1-y0))-cut;
    chk(Math.abs(K.k1.sa-e1)<1e-6*Math.max(1,e1),'kutu, düz kırpma + derinlik 5..15: kesin yüzey alanı (yalnız yan yüzler, yükseklik 10) elle aynı: '+K.k1.sa.toFixed(9)+' = '+e1.toFixed(9));
    chk(Math.abs(K.k1.mesh-e1)<1e-5*Math.max(1,e1),'kutu, düz kırpma + derinlik: ekrandaki ağ alanı aynı (32 bit, 1e-5): '+K.k1.mesh.toFixed(6));
    chk(Math.abs(K.k2.sa-e2)<1e-6*e2&&Math.abs(K.k2.mesh-e2)<1e-5*e2,'kutu, ters kırpma + derinlik: iç sınırın yan yüzlerde 5..15 arasına düşen parçası gizlenir ('+cut+'), gerisi görünür: '+K.k2.sa.toFixed(6)+' = '+e2.toFixed(6));
    chk(K.k3.sa===0&&K.k3.mesh<1e-9,'kutu, derinlik 30..50 (kutu 0..20): hiç görünmez');}
  /* nokta ve yakalama: aralık dışındaki nokta sayılmaz */
  const PN=ev(`(()=>{const P=[{w:[[0,0],[10,0],[10,10],[0,10]],z:{lo:5,hi:15}}],Q=[{w:[[2,2],[8,2],[8,8],[2,8]],ow:[[0,0],[10,0],[10,10],[0,10]],inv:1,z:{lo:5,hi:15}}];return [xpInAll(P,5,5,8),xpInAll(P,5,5,20),xpInAll(P,5,5),xpInAll(Q,5,5,8),xpInAll(Q,5,5,20),xpInAll(Q,1,1,8)];})()`);
  chk(JSON.stringify(PN)==='[true,false,true,false,true,true]','nokta ve yakalama: içeride aralıkta görünür, aralık dışında gizli; ters kırpmada tersi: '+JSON.stringify(PN));
  /* DXF 2013 kaydı: ezdxf geri okur, bayraklar ve dünyadaki aralık aynı */
  W.__o13=ev(`(()=>{doc.entities=doc.entities.filter(e=>!(window.__t414||[]).includes(e.id));rebuildAll();return dxf2013(1);})()`);py.globals.set('T',W.__o13);
  const BK=JSON.parse(py.runPython(`
from ezdxf import recover, xclip
from ezdxf.math import Vec3
d2,au=recover.read(io.BytesIO(T.encode('utf8')));R={}
L=[q.strip() for q in T.splitlines()];raw={};i=0
while i+1<len(L):
    if L[i]=='0' and L[i+1]=='SPATIAL_FILTER':
        j=i+2;h=None;fd=bd=None;pend=None
        while j+1<len(L) and L[j]!='0':
            c,v=L[j],L[j+1]
            if c=='5':h=v
            elif c=='72':pend='f' if v=='1' else None
            elif c=='40' and pend=='f':fd=float(v);pend=None
            elif c=='41':bd=float(v)
            j+=2
        raw[h]=(fd,bd);i=j
    else:i+=2
for e in d2.modelspace().query('INSERT'):
    x=xclip.XClip(e);sf=x.get_spatial_filter()
    if not sf:continue
    n=Vec3(sf.dxf.extrusion).normalize();o=Vec3(sf.dxf.origin);m=sf.inverse_insert_matrix;M=e.matrix44()
    f=lambda d:M.transform(m.transform(o+n*d)).z
    # ezdxf 1.4.5 okurken ön uzaklık (40) yerine dönüşümün son 40 değerini alıyor (kendi hatası); uzaklıklar ham satırlardan okunur
    fd,bd=raw.get(sf.dxf.handle,(None,None));z=[]
    if sf.dxf.has_back_clipping_plane and bd is not None:z.append(f(bd))
    if sf.dxf.has_front_clipping_plane and fd is not None:z.append(f(fd))
    R[e.dxf.layer]={'z':sorted(z),'ff':sf.dxf.has_front_clipping_plane,'bf':sf.dxf.has_back_clipping_plane,'inv':x.is_inverted_clip}
json.dumps({'R':R,'err':len(au.errors)})`));
  {let okk=BK.err===0;const bad2=[];for(const n of 'ABCD'){const r=BK.R[n],e=D.Z[n];if(!r||!r.ff||!r.bf||r.z.length!==2||Math.abs(r.z[0]-e[0])>1e-7||Math.abs(r.z[1]-e[1])>1e-7){okk=false;bad2.push(n+' '+JSON.stringify(r));}}if(!(BK.R.C&&BK.R.C.inv))okk=false;
    if(bad2.length)log('  '+bad2.join(' | '));chk(okk,'DXF 2013 kaydı: ezdxf geri okuyunca ön/arka bayrağı ve dünyadaki aralık aynı (A, B, C ters, D)');}
  /* Pergel kendi kaydını geri açınca aynı */
  const RB=ev(`(()=>{const res=importRaw(parseDXF(${JSON.stringify(W.__o13)}),'b'),lyId=n=>(res.doc.layers.find(l=>l.name===n)||{}).id,o={};const old=doc;try{doc=res.doc;for(const n of 'ABCD'){const e=res.doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),P=e&&xcPoly(e);o[n]=P&&P.z?[P.z.lo,P.z.hi]:null;}}finally{doc=old;}return o;})()`);
  chk('ABCD'.split('').every(n=>RB[n]&&Math.abs(RB[n][0]-D.Z[n][0])<1e-7&&Math.abs(RB[n][1]-D.Z[n][1])<1e-7),'Pergel kaydı geri açılınca aralıklar aynı: '+JSON.stringify(RB));
  /* DWG kaydı: LibreDWG geri açar */
  const DW=await ev(`(async()=>{const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);const res=importRaw(dwgToRaw(db),'b');
    const lyId=n=>(res.doc.layers.find(l=>l.name===n)||{}).id,o={};const old=doc;try{doc=res.doc;for(const n of 'ABCD'){const e=res.doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),P=e&&e.xc&&xcPoly(e);o[n]=P&&P.z?[P.z.lo,P.z.hi]:null;}}finally{doc=old;}return o;})()`);
  chk('ABCD'.split('').every(n=>DW[n]&&Math.abs(DW[n][0]-D.Z[n][0])<1e-7&&Math.abs(DW[n][1]-D.Z[n][1])<1e-7),'DWG kaydı: LibreDWG geri açınca aralıklar aynı: '+JSON.stringify(DW));
  /* kaydet-aç */
  const KA=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,g=()=>'ABCD'.split('').map(n=>{const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),P=e&&xcTop(e);return P&&P.z?[P.z.lo,P.z.hi]:null;});const a=JSON.stringify(g());loadDoc(JSON.parse(JSON.stringify(cleanDoc())),true);XCC.clear();return [a,JSON.stringify(g())];})()`);
  chk(KA[0]===KA[1]&&KA[0]!=='[null,null,null,null]','kaydet-aç sonrası derinlik duruyor');
  /* pafta SVG: derinlik açıkken ve kırpma kapalıyken önden görünüş farklı */
  const SV=ev(`(()=>{const r=sheetSVG({view:'front',paper:'A3',land:true,scale:'fit',il:false});const xs=doc.entities.filter(e=>e.xc);for(const e of xs)e.xc.off=1;XCC.clear();const r0=sheetSVG({view:'front',paper:'A3',land:true,scale:'fit',il:false});for(const e of xs)delete e.xc.off;XCC.clear();return {a:!!(r&&r.svg),d:r&&r0&&r.svg!==r0.svg};})()`);
  chk(SV.a&&SV.d,'önden görünüş paftası çiziliyor, derinlikli kırpma açıkken ve kapalıyken farklı');
  /* ?img=1 görsel denetim: her yerleşim önden ve izometrik (gizli çizgili), kırpma açık / kapalı; sınır kesikli kırmızı, ön/arka düzlem kesikli mavi */
  if(new URLSearchParams(location.search).get('img')){const V=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,I=n=>doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n));
      const n=[1,-1,1].map(x=>x/Math.sqrt(3)),U=[1/Math.SQRT2,1/Math.SQRT2,0],Vv=[-1/Math.sqrt(6),1/Math.sqrt(6),2/Math.sqrt(6)],key='lytvI';
      const one=(e,view,clip)=>{const ents=insEnts(e).map(c=>clip?c:Object.assign({},c,{_xp:undefined}));let g,PJ;if(view==='iso'){VIEWDIR[key]=[-n[0],-n[1],-n[2]];VIEWUV[key]=[U,Vv];VIEWPJ[key]=PJ=(x,y,z)=>[x*U[0]+y*U[1]+z*U[2],x*Vv[0]+y*Vv[1]+z*Vv[2]];}else PJ=VIEWPJ[view];
        try{g=sheetCollect(ents,view==='iso'?key:view,(x,ly)=>x.col||ly.color||'#000',{mono:false},null);}finally{delete VIEWDIR[key];delete VIEWUV[key];delete VIEWPJ[key];}const L=[];for(const [k,a] of g.paths)for(let i=0;i+3<a.length;i+=4)L.push([a[i],a[i+1],a[i+2],a[i+3],k.split('|')[1]]);
        const X=xcTop(e),fr=[],zp=[];if(X){const zs=X.z?[X.z.lo,X.z.hi].filter(v=>v!=null):[];for(const W of [X.w].concat(X.ow?[X.ow]:[]))for(let i=0;i<W.length;i++){for(const z of [e.p[2]||0].concat(zs)){const p=PJ(W[i][0],W[i][1],z),q=PJ(W[(i+1)%W.length][0],W[(i+1)%W.length][1],z);(z===(e.p[2]||0)&&!zs.includes(z)?fr:zp).push([p[0],p[1],q[0],q[1]]);}}}return {L,fr,zp};};
      const out=[];for(const [nm,e] of [['A (dönük, ölçek 2, 20..70)',I('A')],['B (AutoCAD biçimi, 9..52)',I('B')],['C (ters, 10..25)',I('C')],['D (Z ölçeği 2, 0..20)',I('D')],['Kutu 5..15',byId((window.__t414||[])[0])]])if(e)
        for(const v of ['front','iso'])out.push({nm:nm+' · '+(v==='iso'?'izometrik':'önden'),a:one(e,v,1),b:one(e,v,0)});return out;})()`);
    const sv=(g,fr,zp)=>{let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(const l of g.L.concat(fr||[],zp||[]))for(const k of [0,2]){x0=Math.min(x0,l[k]);x1=Math.max(x1,l[k]);y0=Math.min(y0,l[k+1]);y1=Math.max(y1,l[k+1]);}
      if(!isFinite(x0))return '<svg width="170" height="120"></svg>';const d=Math.max(x1-x0,y1-y0)*.08||1,w=x1-x0+2*d,h=y1-y0+2*d,k=Math.min(170/w,120/h),T=(x,y)=>[((x-x0+d)*k).toFixed(2),((y1+d-y)*k).toFixed(2)];
      const ln=(l,st)=>{const a=T(l[0],l[1]),b=T(l[2],l[3]);return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" '+st+'/>';};
      return '<svg width="170" height="120" style="background:#fff;border:1px solid #ccc">'+g.L.map(l=>ln(l,'stroke="'+(l[4]==='#ffffff'?'#000':l[4])+'" stroke-width="1"')).join('')+(fr||[]).map(l=>ln(l,'stroke="#e00" stroke-dasharray="3 2" stroke-width=".8"')).join('')+(zp||[]).map(l=>ln(l,'stroke="#06c" stroke-dasharray="2 2" stroke-width=".8"')).join('')+'</svg>';};
    const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;height:100%;overflow:auto;background:#fff;z-index:9;font:11px sans-serif;display:grid;grid-template-columns:repeat(2,1fr);gap:4px';
    for(const r of V){const d=document.createElement('div');d.innerHTML='<div>'+r.nm+'</div>'+sv(r.a,r.a.fr,r.a.zp)+' '+sv(r.b);box.appendChild(d);}document.body.appendChild(box);}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
