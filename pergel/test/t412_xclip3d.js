/* t412: kırpılmış blok (AutoCAD XCLIP) ön/yan paftada, eğik pafta penceresinde ve 3B katılarda (2 Ocak 2027).
   Bağımsız kaynak: ezdxf (MIT, Pyodide) bloğu ve kırpmayı yazar, yerleşimi dünyaya açar; beklenen boy ve alan shapely (BSD) ile hesaplanır, kutu için elle.
   Denetim: önden görünüşte 3B çizgiler sınırın dik prizmasına kesilir (boy shapely ile aynı), düşey yüz ekranda kırpılır (alan), yazı ve taramanın düzlemindeki kırpma halkaları
   (yatay ve düşey düzlem) shapely ile aynı, kesin katı (kutu) düz, L biçimli, dönük ve ters kırpmada kapaksız kesilir (yüzey alanı elle/shapely ile aynı; ekrandaki ağ da aynı),
   kesit çizgileri yalnız görünen kısımda, pafta SVG'sinde kırpma yolu, üstten görünüş eskisi gibi. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip','shapely']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json
from ezdxf import xclip
doc=ezdxf.new('R2018');doc.header['$XCLIPFRAME']=0;msp=doc.modelspace()
for n,c in [('A',1),('B',3),('F',5)]:doc.layers.add(n,color=c)
W=doc.blocks.new('W',base_point=(0,0))
W.add_line((10,10,0),(10,10,50));W.add_line((0,0,0),(40,30,20));W.add_line((0,30,20),(40,0,20));W.add_line((-5,15,5),(45,15,35))
W.add_polyline3d([(0,0,0),(40,0,10),(40,30,30),(0,30,40)],close=True)
F=doc.blocks.new('F');F.add_3dface([(0,5,0),(40,5,0),(40,5,20),(0,5,20)],dxfattribs={'layer':'F'})
out={}
iA=msp.add_blockref('W',(100,50),dxfattribs={'layer':'A','rotation':30})
x=xclip.XClip(iA);x.set_wcs_clipping_path([(95,45),(125,45),(125,60),(110,60),(110,90),(95,90)]);out['A']=[list(v) for v in x.get_wcs_clipping_path().vertices]
iB=msp.add_blockref('W',(300,50),dxfattribs={'layer':'B'})
x=xclip.XClip(iB);x.set_wcs_clipping_path([(310,55),(330,55),(330,70),(310,70)]);x.invert_clipping_path(ignore_acad_compatibility=True)
cp=x.get_wcs_clipping_path();ob=cp.outer_bounds();out['B']={'in':[list(v) for v in cp.inner_polygon()],'out':[list(ob.extmin),[ob.extmax.x,ob.extmin.y],list(ob.extmax),[ob.extmin.x,ob.extmax.y]]}
iF=msp.add_blockref('F',(500,50),dxfattribs={'layer':'F','rotation':20})
x=xclip.XClip(iF);x.set_wcs_clipping_path([(505,40),(525,40),(525,80),(505,80)]);out['F']=[list(v) for v in x.get_wcs_clipping_path().vertices]
seg={}
for ins,k in [(iA,'A'),(iB,'B')]:
    S=[]
    for v in ins.virtual_entities():
        t=v.dxftype()
        if t=='LINE':S.append([list(v.dxf.start),list(v.dxf.end)])
        elif t=='POLYLINE':
            P=[list(q.dxf.location) for q in v.vertices];P.append(P[0])
            for i in range(len(P)-1):S.append([P[i],P[i+1]])
    seg[k]=S
fc=[[list(q) for q in v.wcs_vertices()] for v in iF.virtual_entities() if v.dxftype()=='3DFACE']
s=io.StringIO();doc.write(s)
json.dumps({'dxf':s.getvalue(),'P':out,'seg':seg,'fc':fc})`);
  const D=JSON.parse(G);W.__dx=D.dxf;
  py.runPython(`
from shapely.geometry import Polygon, LineString, Point
import json, math
def reg(P):
    return Polygon(P['out'],[P['in']]) if isinstance(P,dict) else Polygon(P)
def frontlen(S,P):
    R=reg(P);t=0
    for a,b in S:
        dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy)
        if L<1e-12:
            if R.covers(Point(a[0],a[1])):t+=math.hypot(b[0]-a[0],b[2]-a[2])
            continue
        g=LineString([(a[0],a[1]),(b[0],b[1])]).intersection(R)
        parts=[g] if g.geom_type=='LineString' else list(getattr(g,'geoms',[]))
        for q in parts:
            if q.geom_type!='LineString' or q.length==0:continue
            c=list(q.coords);u0=((c[0][0]-a[0])*dx+(c[0][1]-a[1])*dy)/L/L;u1=((c[-1][0]-a[0])*dx+(c[-1][1]-a[1])*dy)/L/L
            p=lambda u:(a[0]+(b[0]-a[0])*u,a[2]+(b[2]-a[2])*u);p0,p1=p(u0),p(u1);t+=math.hypot(p1[0]-p0[0],p1[1]-p0[1])
    return t
def facearea(F,P,h):
    R=reg(P);t=0
    for f in F:
        a,b=f[0],f[1];t+=LineString([(a[0],a[1]),(b[0],b[1])]).intersection(R).length*h
    return t
def boxarea(rect,P,h):
    R=Polygon(rect);C=reg(P)
    return 2*R.intersection(C).area+h*LineString(list(rect)+[rect[0]]).intersection(C).length
def trace(p,H,P):
    g=LineString([(p[0]-1e5*H[0],p[1]-1e5*H[1]),(p[0]+1e5*H[0],p[1]+1e5*H[1])]).intersection(reg(P))
    parts=[g] if g.geom_type=='LineString' else list(getattr(g,'geoms',[]))
    I=[]
    for q in parts:
        if q.geom_type!='LineString' or q.length==0:continue
        c=list(q.coords);s=sorted([(c[0][0]-p[0])*H[0]+(c[0][1]-p[1])*H[1],(c[-1][0]-p[0])*H[0]+(c[-1][1]-p[1])*H[1]]);I.append(s)
    return sorted(I)`);
  const Rj=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t412');finishImport(res,'t412');closeModal(false);rebuildWires();const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,ins=n=>doc.entities.find(e=>e.t==='ins'&&e.l===lyId(n));
    const o={nxc:res.nxc,msg:impNotes(res)};for(const n of ['A','B','F'])o[n]=!!(ins(n)&&ins(n).xc);return o;})()`);
  chk(Rj.nxc===3&&Rj.A&&Rj.B&&Rj.F,'3 kırpılmış yerleşim açıldı (düz L biçimli dönük, ters, düşey yüzlü)');
  /* önden görünüş: çizgiler prizmaya kesilir, boy izdüşümde shapely ile aynı */
  const FR=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={};for(const n of ['A','B']){const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n)),ents=insEnts(e);
      const len=ofs=>{const g=sheetCollect(ofs,'front',(x,ly)=>x.col||ly.color,{mono:false,hid:false},null);let t=0;for(const a of g.paths.values())for(let i=0;i+3<a.length;i+=4)t+=Math.hypot(a[i+2]-a[i],a[i+3]-a[i+1]);return t;};
      o[n]={c:len(ents),u:len(ents.map(c=>Object.assign({},c,{_xp:undefined})))};}return o;})()`);
  for(const n of ['A','B']){py.globals.set('S',JSON.stringify(D.seg[n]));py.globals.set('P',JSON.stringify(n==='A'?D.P.A:D.P.B));const ex=py.runPython(`frontlen(json.loads(S),json.loads(P))`);
    chk(Math.abs(FR[n].c-ex)<1e-7*Math.max(1,ex),n+': önden görünüşte kırpılmış 3B çizgilerin boyu shapely ile aynı: '+FR[n].c.toFixed(9)+' = '+ex.toFixed(9)+' (kırpılmamış '+FR[n].u.toFixed(3)+')');}
  /* sağdan görünüş de aynı prizmayla: A'nın sağ görünüşte boyu */
  const RG=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('A')),g=sheetCollect(insEnts(e),'right',(x,ly)=>x.col||ly.color,{mono:false,hid:false},null);let t=0;for(const a of g.paths.values())for(let i=0;i+3<a.length;i+=4)t+=Math.hypot(a[i+2]-a[i],a[i+3]-a[i+1]);return t;})()`);
  {py.globals.set('S',JSON.stringify(D.seg.A.map(([a,b])=>[[a[1],-a[0],a[2]],[b[1],-b[0],b[2]]])));py.globals.set('P',JSON.stringify(D.P.A.map(q=>[q[1],-q[0]])));const ex=py.runPython(`frontlen(json.loads(S),json.loads(P))`);
    chk(Math.abs(RG-ex)<1e-7*Math.max(1,ex),'A: sağdan görünüşte de boy shapely ile aynı: '+RG.toFixed(9)+' = '+ex.toFixed(9));}
  /* düşey 3B yüz (3DFACE) ekranda: kırpılan alan = izinin sınır içindeki boyu × yükseklik */
  const FA=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('F')),o=objMap.get(e.id),v=new THREE.Vector3();let a=0,n=0;
    if(o){o.updateMatrixWorld(true);o.traverse(m=>{if(!m.isMesh)return;n++;const p=m.geometry.attributes.position,ix=m.geometry.index,k=ix?ix.count:p.count,Wp=i=>v.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(m.matrixWorld).clone();for(let i=0;i+2<k;i+=3){const A=Wp(i),B=Wp(i+1),C=Wp(i+2);a+=B.clone().sub(A).cross(C.clone().sub(A)).length()/2;}});}return {a,n,has:!!o};})()`);
  {py.globals.set('Fc',JSON.stringify(D.fc));py.globals.set('P',JSON.stringify(D.P.F));const ex=py.runPython(`facearea(json.loads(Fc),json.loads(P),20)`);
    chk(FA.has&&Math.abs(FA.a-ex)<1e-4*Math.max(1,ex),'düşey 3B yüz ekranda kırpıldı: alan '+FA.a.toFixed(6)+' = shapely '+ex.toFixed(6)+' (kırpılmamış 800)');}
  /* yazı/dolgu düzlemi ile prizmanın ortak bölgesi: yatay düzlemde sınırın kendisi (görünüşe izdüşülmüş), düşey düzlemde izin aralıkları (şeritler) */
  const XV=ev(`(()=>{const P=[{w:${JSON.stringify(D.P.A)}}],PJ=(x,y,z)=>[x*.7+y*.2,z+x*.1-y*.3],h=xpView(P,{p:[0,0,7],U:[1,0,0],V:[0,1,0]},PJ)[0].w,ex=${JSON.stringify(D.P.A)}.map(q=>PJ(q[0],q[1],7));
    const H=[Math.cos(.4),Math.sin(.4),0],p0=[100,60,3],vr=xpView(P,{p:p0,U:H,V:[0,0,1]},(x,y,z)=>[ (x-p0[0])*H[0]+(y-p0[1])*H[1],z])[0].rg,I=vr.map(r=>[r[0][0],r[1][0]]).sort((a,b)=>a[0]-b[0]);
    const vi=xpView([{w:${JSON.stringify(D.P.B.in)},ow:${JSON.stringify(D.P.B.out)},inv:1}],{p:[320,60,0],U:[1,0,0],V:[0,0,1]},(x,y,z)=>[x,z])[0].rg;
    return {h,ex,I,p0,H,vn:vi.length,vs:vi.map(r=>[r[0][0],r[1][0]])};})()`);
  chk(XV.h.length===XV.ex.length&&XV.h.every((q,i)=>Math.hypot(q[0]-XV.ex[i][0],q[1]-XV.ex[i][1])<1e-9),'yatay düzlemdeki yazı/dolgu: kırpma halkası sınırın o yükseklikteki izdüşümüyle aynı');
  {py.globals.set('P',JSON.stringify(D.P.A));py.globals.set('p0',JSON.stringify(XV.p0));py.globals.set('H',JSON.stringify(XV.H));const ex=JSON.parse(py.runPython(`json.dumps(trace(json.loads(p0),json.loads(H),json.loads(P)))`));
    chk(ex.length===XV.I.length&&ex.every((q,i)=>Math.abs(q[0]-XV.I[i][0])<1e-7&&Math.abs(q[1]-XV.I[i][1])<1e-7),'düşey düzlemdeki yazı/not: kırpma şeritleri L sınırın iziyle shapely ile aynı: '+JSON.stringify(XV.I.map(q=>q.map(x=>+x.toFixed(6))))+' / '+JSON.stringify(ex.map(q=>q.map(x=>+x.toFixed(6)))));}
  chk(XV.vn===2&&Math.abs(Math.min(...XV.vs.map(q=>Math.min(...q)))-D.P.B.out[0][0])<1e-7,'ters kırpmada düşey düzlem: dış ve iç şerit (çift-tek kuralıyla aradaki açık)');
  /* eğik pafta penceresi (AutoCAD gibi yazı ve tarama çizen görünüş): kırpılmış yazı ve tarama yatay düzlemlerinde kırpma halkası taşıyor */
  const LV=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId('A')),B=doc.blocks[e.b];
    B.ents.push({t:'text',p:[5,5,15],h:3,text:'ÜST',rot:0,l:B.ents[0].l},{t:'hatch',pts:[[2,2],[20,2],[20,12],[2,12]],pat:'solid',z:8,l:B.ents[0].l});B.v=(B.v||0)+1;
    const n=[1,-1,1].map(x=>x/Math.sqrt(3)),U=[1/Math.SQRT2,1/Math.SQRT2,0],V=[-1/Math.sqrt(6),1/Math.sqrt(6),2/Math.sqrt(6)],key='lytvT';VIEWDIR[key]=[-n[0],-n[1],-n[2]];VIEWUV[key]=[U,V];VIEWPJ[key]=(x,y,z)=>[x*U[0]+y*U[1]+z*U[2],x*V[0]+y*V[1]+z*V[2]];
    let g;try{g=sheetCollect(insEnts(e),key,(x,ly)=>x.col||ly.color,{mono:false,hid:false},null);}finally{delete VIEWDIR[key];delete VIEWUV[key];}const PJ=VIEWPJ[key];delete VIEWPJ[key];
    const top=xcTop(e),exT=top.w.map(q=>PJ(q[0],q[1],15)),exH=top.w.map(q=>PJ(q[0],q[1],8)),t=g.texts.find(x=>x.t.text==='ÜST'),f=g.fills.find(x=>x.xp);
    const same=(A,B)=>A&&B&&A.length===B.length&&A.every((q,i)=>Math.hypot(q[0]-B[i][0],q[1]-B[i][1])<1e-9);B.ents.splice(-2,2);B.v++;
    return {t:!!t,tx:t&&same(t.xp[0].w,exT),f:!!f,fx:f&&same(f.xp[0].w,exH)};})()`);
  chk(LV.t&&LV.tx,'eğik pafta penceresinde kırpılmış yazı: kırpma halkası yazının yüksekliğinde (z 15) sınırın izdüşümü');
  chk(LV.f&&LV.fx,'eğik pafta penceresinde kırpılmış dolgu: kırpma halkası taramanın yüksekliğinde (z 8) sınırın izdüşümü');
  /* kesin katı (kutu 40 × 30 × 20) kırpılmış blokta: düz, L biçimli dönük, ters kırpma; beklenen kapaksız yüzey alanı elle ve shapely ile */
  const K=await ev(`(async()=>{const L0=doc.layers[0].id;doc.blocks.bx={name:'BX',ents:[{t:'box',p:[0,0,0],sx:40,sy:30,sz:20,l:L0}],v:1};const mk=(p,rot,xc)=>{const e={t:'ins',b:'bx',p,s:1,rot,l:L0,xc};addEnt(e);return e;};
    const h0=occShape(doc.blocks.bx.ents[0]),bb=OK.getBoundingBox(h0);const e1=mk([1000,0,0],0,{p:[[-10,-10],[25,-10],[25,40],[-10,40]]}),e2=mk([1200,0,0],35,{p:[[-5,-5],[30,-5],[30,12],[15,12],[15,40],[-5,40]]}),e3=mk([1400,0,0],0,{p:[[10,8],[28,8],[28,22],[10,22]],inv:1,o:[[-20,-20],[60,-20],[60,50],[-20,50]]});
    rebuildAll();await new Promise(r=>setTimeout(r,50));const v=new THREE.Vector3(),out={bb:[bb.xmin,bb.ymin,bb.zmin,bb.xmax,bb.ymax,bb.zmax]};
    for(const [k,e] of [['k1',e1],['k2',e2],['k3',e3]]){const C=insEnts(e).find(c=>c.t==='box');const h=xpOcc(occShape(C),C._xp,null);out[k]={sa:h!=null?OK.getSurfaceArea(h):null,ns:h!=null?OK.getSubShapes(h,'solid').length:null,w:xcTop(e).w,ow:xcTop(e).ow,rect:[[bb.xmin,bb.ymin],[bb.xmax,bb.ymin],[bb.xmax,bb.ymax],[bb.xmin,bb.ymax]].map(q=>{const m=insM(e);return [m[0]*q[0]+m[1]*q[1]+m[5],m[2]*q[0]+m[3]*q[1]+m[6]];})};
      const o=objMap.get(e.id);let a=0;if(o){o.updateMatrixWorld(true);o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,ix=m.geometry.index,n=ix?ix.count:p.count,Wp=i=>v.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(m.matrixWorld).clone();for(let i=0;i+2<n;i+=3){const A=Wp(i),B=Wp(i+1),Cc=Wp(i+2);a+=B.clone().sub(A).cross(Cc.clone().sub(A)).length()/2;}});}out[k].mesh=a;}
    /* kesit (kutunun ortasından y düzlemi): yalnız görünen kısmın kesit çizgileri */{const C=insEnts(e1).find(c=>c.t==='box'),cut={n:[0,-1,0],k:(bb.ymin+bb.ymax)/2},L=S=>S?S.reduce((t,[a,b])=>t+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),0):0;out.sec=L(occSecSegs(C,cut,xpOcc(occShape(C),C._xp,null)));out.sec0=L(occSecSegs(C,cut));}
    /* önden görünüş paftası (gizli çizgiyle): görünen çizgilerin x aralığı kırpma sınırında */{const g=sheetCollect(insEnts(e1),'front',(x,ly)=>x.col||ly.color,{mono:false},null);let x0=Infinity,x1=-Infinity,n=0;for(const a of g.paths.values())for(let i=0;i<a.length;i+=2){n++;x0=Math.min(x0,a[i]);x1=Math.max(x1,a[i]);}out.fr=[x0,x1,n];}
    window.__t412=[e1.id,e2.id,e3.id];return out;})()`);
  const bx=K.bb,hz=bx[5]-bx[2],x0=bx[0],x1=bx[3],y0=bx[1],y1=bx[4];log('kutu blok içinde '+bx.map(v=>+v.toFixed(9)).join(', '));
  {const ym=(y0+y1)/2,sx=Math.min(x1,25)-Math.max(x0,-10);K.esec=2*sx+hz*((x0>=-10?1:0)+(x1<=25?1:0));K.efr=[1000+Math.max(x0,-10),1000+Math.min(x1,25)];}
  chk(K.k1.ns===0,'kırpılan kutu kapaksız (katı değil, yüzeyler): AutoCAD görünüş kırpması gibi');
  for(const k of ['k1','k2','k3']){py.globals.set('R',JSON.stringify(K[k].rect));py.globals.set('P',JSON.stringify(k==='k3'?{in:K[k].w,out:K[k].ow}:K[k].w));const ex=py.runPython(`boxarea(json.loads(R),json.loads(P),${hz})`);
    chk(K[k].sa!=null&&Math.abs(K[k].sa-ex)<1e-6*Math.max(1,ex),({k1:'düz',k2:'L biçimli, 35° dönük',k3:'ters (ortası delik)'})[k]+' kırpma: kesin yüzey alanı shapely ile aynı: '+(K[k].sa||0).toFixed(9)+' = '+ex.toFixed(9));
    chk(Math.abs(K[k].mesh-ex)<1e-5*Math.max(1,ex),({k1:'düz',k2:'L biçimli',k3:'ters'})[k]+' kırpma: ekrandaki ağ alanı aynı (ekran ağı 32 bit sayı, 1e-5 içinde): '+K[k].mesh.toFixed(6));}
  chk(Math.abs(K.sec-K.esec)<1e-6&&Math.abs(K.sec0-2*(x1-x0)-2*hz)<1e-6,'kesit (kutunun ortasından): kırpılmış katıda yalnız görünen kısmın çizgileri, elle aynı: '+K.sec.toFixed(6)+' = '+K.esec+' (kırpılmamış '+K.sec0.toFixed(6)+')');
  chk(K.fr[2]>0&&Math.abs(K.fr[0]-K.efr[0])<1e-6&&Math.abs(K.fr[1]-K.efr[1])<1e-6,'önden gizli çizgili görünüşte kutu yalnız sınır içinde: x '+K.fr.slice(0,2).map(x=>x.toFixed(6)).join(' .. ')+' = '+K.efr.join(' .. '));
  /* üstten görünüş (t409'daki yol) değişmedi: kutu üstten de kırpılır */
  const TP=ev(`(()=>{const e=byId(window.__t412[0]),g=sheetCollect(insEnts(e),'top',(x,ly)=>x.col||ly.color,{mono:false},null);let x1=-Infinity;for(const a of g.paths.values())for(let i=0;i<a.length;i+=2)x1=Math.max(x1,a[i]);return x1;})()`);
  chk(Math.abs(TP-K.efr[1])<1e-6,'üstten görünüşte de kutu sınırda biter: '+TP.toFixed(6)+' = '+K.efr[1]);
  /* pafta SVG: önden görünüşte çizim var, kırpma kapatılınca kırpılmamış hali */
  const SV=ev(`(()=>{const r=sheetSVG({view:'front',paper:'A3',land:true,scale:'fit',il:false});window.__f1=r&&r.svg;const xs=doc.entities.filter(e=>e.xc);for(const e of xs)e.xc.off=1;XCC.clear();const r0=sheetSVG({view:'front',paper:'A3',land:true,scale:'fit',il:false});window.__f0=r0&&r0.svg;for(const e of xs)delete e.xc.off;XCC.clear();
    const n=[1,-1,1].map(x=>x/Math.sqrt(3)),U=[1/Math.SQRT2,1/Math.SQRT2,0],V=[-1/Math.sqrt(6),1/Math.sqrt(6),2/Math.sqrt(6)];return {a:!!(r&&r.svg),b:!!(r0&&r0.svg),d:r&&r0&&r.svg!==r0.svg};})()`);
  chk(SV.a&&SV.b&&SV.d,'önden görünüş paftası çiziliyor, kırpma açıkken ve kapalıyken farklı');
  /* kaydet-aç: kutu yerleşimleri kırpmalarıyla duruyor */
  const KA=ev(`(()=>{const j=JSON.stringify(cleanDoc());loadDoc(JSON.parse(j),true);return window.__t412.map(id=>{const e=byId(id);return !!(e&&xcTop(e));});})()`);
  chk(KA.every(x=>x),'kaydet-aç sonrası kırpma duruyor');
  /* ?img=1 görsel denetim: her yerleşim önden ve eğik (izometrik, gizli çizgili) görünüşte, kırpma açık / kapalı; kırpma sınırı kesikli kırmızı (yerleşimin yüksekliğinde) */
  if(new URLSearchParams(location.search).get('img')){const V=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,I=n=>doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n));
      const n=[1,-1,1].map(x=>x/Math.sqrt(3)),U=[1/Math.SQRT2,1/Math.SQRT2,0],Vv=[-1/Math.sqrt(6),1/Math.sqrt(6),2/Math.sqrt(6)],key='lytvI';
      const one=(e,view,clip)=>{const ents=insEnts(e).map(c=>clip?c:Object.assign({},c,{_xp:undefined}));let g,PJ;if(view==='iso'){VIEWDIR[key]=[-n[0],-n[1],-n[2]];VIEWUV[key]=[U,Vv];VIEWPJ[key]=PJ=(x,y,z)=>[x*U[0]+y*U[1]+z*U[2],x*Vv[0]+y*Vv[1]+z*Vv[2]];}else PJ=VIEWPJ[view];
        try{g=sheetCollect(ents,view==='iso'?key:view,(x,ly)=>x.col||ly.color||'#000',{mono:false},null);}finally{delete VIEWDIR[key];delete VIEWUV[key];delete VIEWPJ[key];}const L=[];for(const [k,a] of g.paths)for(let i=0;i+3<a.length;i+=4)L.push([a[i],a[i+1],a[i+2],a[i+3],k.split('|')[1]]);
        const X=xcTop(e),fr=[];if(X)for(const W of [X.w].concat(X.ow?[X.ow]:[]))for(let i=0;i<W.length;i++){const p=PJ(W[i][0],W[i][1],e.p[2]||0),q=PJ(W[(i+1)%W.length][0],W[(i+1)%W.length][1],e.p[2]||0);fr.push([p[0],p[1],q[0],q[1]]);}return {L,fr};};
      const out=[];for(const [nm,e] of [['A (çizgiler, L sınır, 30° dönük)',I('A')],['F (düşey yüz)',I('F')],['Kutu, düz',byId(window.__t412[0])],['Kutu, L sınır 35°',byId(window.__t412[1])],['Kutu, ters',byId(window.__t412[2])]])
        for(const v of ['front','iso'])out.push({nm:nm+' · '+(v==='iso'?'izometrik':'önden'),a:one(e,v,1),b:one(e,v,0)});return out;})()`);
    const sv=(g,fr)=>{let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(const l of g.L.concat(fr||[]))for(const k of [0,2]){x0=Math.min(x0,l[k]);x1=Math.max(x1,l[k]);y0=Math.min(y0,l[k+1]);y1=Math.max(y1,l[k+1]);}
      if(!isFinite(x0))return '<svg width="170" height="120"></svg>';const d=Math.max(x1-x0,y1-y0)*.08||1,w=x1-x0+2*d,h=y1-y0+2*d,k=Math.min(170/w,120/h),T=(x,y)=>((x-x0+d)*k).toFixed(2)+','+((y1+d-y)*k).toFixed(2);
      return '<svg width="170" height="120" style="background:#fff;border:1px solid #ccc">'+g.L.map(l=>'<line x1="'+T(l[0],l[1]).split(',')[0]+'" y1="'+T(l[0],l[1]).split(',')[1]+'" x2="'+T(l[2],l[3]).split(',')[0]+'" y2="'+T(l[2],l[3]).split(',')[1]+'" stroke="'+(l[4]==='#ffffff'?'#000':l[4])+'" stroke-width="1"/>').join('')+(fr||[]).map(l=>'<line x1="'+T(l[0],l[1]).split(',')[0]+'" y1="'+T(l[0],l[1]).split(',')[1]+'" x2="'+T(l[2],l[3]).split(',')[0]+'" y2="'+T(l[2],l[3]).split(',')[1]+'" stroke="#e00" stroke-dasharray="3 2" stroke-width=".8"/>').join('')+'</svg>';};
    const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;height:100%;overflow:auto;background:#fff;z-index:9;font:11px sans-serif;display:grid;grid-template-columns:repeat(2,1fr);gap:4px';
    for(const r of V){const d=document.createElement('div');d.innerHTML='<div>'+r.nm+'</div>'+sv(r.a,r.a.fr)+' '+sv(r.b);box.appendChild(d);}document.body.appendChild(box);}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
