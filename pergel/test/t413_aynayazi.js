/* t413: aynalı bloktaki yazı AutoCAD gibi ters (2 Ocak 2027).
   Bağımsız kaynak: ezdxf (MIT, Pyodide) bloğu, aynalı yerleşimleri, ters/baş aşağı yazıları ve −Z yönlü yazıları yazar, yerleşimleri dünyaya açar.
   Her yazının görünen çerçevesi (başlangıç noktası, okuma yönü U, yukarı yönü V) ezdxf'in yazı düzleminden (OCS, dönüş, üretim bayrağı 71) hesaplanır;
   Pergel'in çerçevesi (rot, gm) ile karşılaştırılır. Sığdır/hizalı yazıda kutunun iki ucu başlangıç–bitiş noktalarıyla aynı olmalı.
   Denetim: açılış, Patlat (dünyaya açılan yazı da ters kalır), Pergel'in kendi Aynala aracı (okunur kalır, eskisi gibi), DXF 2013 ve R12 kaydı (ezdxf geri okur),
   DWG kaydı (LibreDWG geri açar), kaydet-aç, pafta SVG'sinde ayna dönüşümü, ?img=1 görsel denetim. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  py.runPython(`
import ezdxf, io, json, math
from ezdxf import recover
from ezdxf.math import Vec3
from ezdxf.enums import TextEntityAlignment as TA
def L(v):return [float(v[0]),float(v[1]),float(v[2])]
def frame(e):
    # görünen yazı çerçevesi: yerleşim noktası (dünya), okuma yönü U, yukarı yönü V (dünya)
    t=e.dxftype();o={'t':t}
    if t in ('TEXT','ATTRIB'):
        oc=e.ocs();ra=math.radians(e.dxf.rotation);al=e.get_align_enum()
        U=oc.to_wcs(Vec3(math.cos(ra),math.sin(ra),0));V=oc.to_wcs(Vec3(-math.sin(ra),math.cos(ra),0));g=e.dxf.get('text_generation_flag',0)
        if al in (TA.ALIGNED,TA.FIT):
            a=oc.to_wcs(e.dxf.insert);b=oc.to_wcs(e.dxf.align_point);d=(b-a).normalize();U=-d if g&2 else d
            # hizalı/sığdır: taban çizgisi a→b, yukarı yönü OCS z × taban (OCS'de saat yönünün tersi); ters bayrak yalnız harfleri aynalar
            z=Vec3(e.dxf.extrusion).normalize();V=z.cross(d).normalize()
            if g&4:V=-V
            o.update(fit=1,a=L(a),b=L(b),U=L(U),V=L(V),bw=1 if g&2 else 0)
        else:
            if g&2:U=-U
            if g&4:V=-V
            p=e.dxf.insert if al in (TA.LEFT,) else e.dxf.align_point
            o.update(p=L(oc.to_wcs(p)),U=L(U),V=L(V),al=al.name)
        o['h']=e.dxf.height;o['txt']=e.dxf.text
    elif t=='MTEXT':
        z=Vec3(e.dxf.extrusion).normalize();U=Vec3(e.dxf.text_direction).normalize() if e.dxf.hasattr('text_direction') else e.ucs().ux
        if not e.dxf.hasattr('text_direction'):
            ra=math.radians(e.dxf.get('rotation',0));U=e.ocs().to_wcs(Vec3(math.cos(ra),math.sin(ra),0))
        V=z.cross(U).normalize();o.update(p=L(e.dxf.insert),U=L(U),V=L(V),h=e.dxf.char_height,txt=e.plain_text(),att=e.dxf.attachment_point)
    return o
`);
  const G=py.runPython(`
doc=ezdxf.new('R2018');msp=doc.modelspace()
for n,c in [('A',1),('B',3),('C',5),('D',2),('M',6)]:doc.layers.add(n,color=c)
B=doc.blocks.new('T',base_point=(0,0))
B.add_text('SOLA',height=10,rotation=30,dxfattribs={'insert':(5,2)})
B.add_text('SAGA',height=8,dxfattribs={'insert':(60,0)}).set_placement((60,0),align=TA.RIGHT)
B.add_text('ORTA',height=6,dxfattribs={'insert':(30,-20)}).set_placement((30,-20),align=TA.CENTER)
B.add_text('SIGDIR',height=7,dxfattribs={'insert':(0,-40)}).set_placement((0,-40),(70,-40),align=TA.FIT)
B.add_mtext('UST SOL\\\\PIKINCI',dxfattribs={'insert':(0,30),'char_height':5,'width':60,'attachment_point':1})
msp.add_blockref('T',(0,0),dxfattribs={'layer':'A'})
msp.add_blockref('T',(200,0),dxfattribs={'layer':'B','xscale':-1})
msp.add_blockref('T',(400,0),dxfattribs={'layer':'C','yscale':-1,'rotation':40})
# dosyada ters / baş aşağı / iki bayraklı ve −Z yönlü tek yazılar
for i,g in enumerate([2,4,6]):msp.add_text('BAYRAK'+str(g),height=9,rotation=15,dxfattribs={'insert':(0,-120-25*i),'layer':'D','text_generation_flag':g})
msp.add_text('TERSZ',height=9,rotation=20,dxfattribs={'insert':(-50,-220,0),'extrusion':(0,0,-1),'layer':'D'})
msp.add_text('TERSSIG',height=7,dxfattribs={'insert':(100,-220),'layer':'D','text_generation_flag':2}).set_placement((100,-220),(170,-200),align=TA.FIT)
msp.add_mtext('MZ\\\\PIKI',dxfattribs={'insert':(300,-220),'char_height':6,'width':50,'attachment_point':1,'extrusion':(0,0,-1),'text_direction':(1,1,0),'layer':'M'})
s=io.StringIO();doc.write(s)
R={}
for e in msp:
    ly=e.dxf.layer
    if e.dxftype()=='INSERT':R[ly]=[frame(v) for v in e.virtual_entities()]
    else:R.setdefault(ly,[]).append(frame(e))
json.dumps({'dxf':s.getvalue(),'R':R})`);
  const D=JSON.parse(G);W.__dx=D.dxf;
  /* Pergel yazı çerçevesi: başlangıç (hizalı/sığdır) ya da yerleşim noktası, U = gx·(cos, sin), V = gy·(−sin, cos) */
  const FR=`const fr=c=>{const a=(c.rot||0)*RAD,gx=c.gm&2?-1:1,gy=c.gm&4?-1:1,U=[gx*Math.cos(a),gx*Math.sin(a),0],V=[-gy*Math.sin(a),gy*Math.cos(a),0],w=textW(c);
      const x0=c.al==='c'?-w/2:c.al==='r'?-w:0;return {p:c.p.slice(),U,V,al:c.al||'l',ml:!!c.ml,w,a:[c.p[0]+U[0]*x0,c.p[1]+U[1]*x0,c.p[2]||0],b:[c.p[0]+U[0]*(x0+w),c.p[1]+U[1]*(x0+w),c.p[2]||0],txt:c.text,h:c.h,gm:c.gm||0};};`;
  const Rj=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t413');finishImport(res,'t413');closeModal(false);rebuildWires();${FR}const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={};
    for(const n of 'ABCDM'){const L=[];for(const e of doc.entities.filter(q=>q.l===lyId(n))){if(e.t==='ins'){for(const c of insEnts(e))if(c.t==='text')L.push(fr(c));}else if(e.t==='text')L.push(fr(e));}o[n]=L;}
    o.nIns=doc.entities.filter(e=>e.t==='ins').length;return o;})()`);
  chk(Rj.nIns===3,'3 yerleşim blok olarak açıldı (düz, X −1 aynalı, Y −1 aynalı + 40°)');
  const d3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],(a[2]||0)-(b[2]||0));
  const same=(P,R,lab)=>{let okk=P.length===R.length&&R.length>0,bad1='';for(const r of R){const q=P.find(x=>x.txt.replace(/\n/g,' ')===String(r.txt).replace(/\n/g,' '));if(!q){okk=false;bad1+=' yok:'+r.txt;continue;}
      let e=d3(q.U,r.U)+d3(q.V,r.V)+Math.abs(q.h-r.h);
      if(r.fit){/* kutu iki nokta arasında: Pergel taban çizgisinin uçları {a, b} */e+=Math.min(d3(q.a,r.a)+d3(q.b,r.b),d3(q.a,r.b)+d3(q.b,r.a));}
      else if(r.t==='MTEXT'){/* sol üst köşe yerleşimi (1): Pergel köşesi e.p */e+=d3(q.p,r.p);}
      else{e+=d3(q.p,r.p);const al={LEFT:'l',RIGHT:'r',CENTER:'c'}[r.al];if(al&&al!==q.al)e+=1;}
      if(!(e<1e-9)){okk=false;bad1+=' '+r.txt+' fark '+e.toExponential(2)+' '+JSON.stringify({q:[q.p,q.U,q.V,q.gm,q.a,q.b],r:[r.p||r.a,r.U,r.V,r.b]});}}
    if(!okk)log('  '+lab+':'+bad1);return okk;};
  chk(same(Rj.A,D.R.A,'A'),'A (aynasız): 5 yazının yeri, okuma ve yukarı yönü ezdxf ile aynı (sol, sağ, orta, sığdır, çok satırlı)');
  chk(same(Rj.B,D.R.B,'B'),'B (X −1 aynalı): yazılar AutoCAD gibi ters; okuma/yukarı yönü ve yeri ezdxf ile aynı');
  chk(same(Rj.C,D.R.C,'C'),'C (Y −1 aynalı, 40° dönük): yazılar ters, baş aşağı eşdeğeri; ezdxf ile aynı');
  chk(same(Rj.D,D.R.D,'D'),'dosyada ters (2), baş aşağı (4), iki bayraklı (6), −Z yönlü ve ters sığdır yazılar ezdxf ile aynı');
  chk(same(Rj.M,D.R.M,'M'),'−Z yönlü çok satırlı yazı (MTEXT) ters; köşe ve yönler ezdxf ile aynı');
  chk(Rj.B.every(q=>q.gm===2)&&Rj.A.every(q=>!q.gm),'aynalı blokta yazıların hepsi ters bayraklı, aynasızda hiçbiri');
  /* Patlat: dünyaya açılan kopyalar aynı çerçevede (ters kalır) */
  const XP=ev(`(()=>{${FR}const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,o={};for(const n of 'BC'){const e=doc.entities.find(q=>q.t==='ins'&&q.l===lyId(n));o[n]=explodeIns([e]).filter(c=>c.t==='text').map(fr);}return o;})()`);
  chk(same(XP.B,D.R.B,'XB')&&same(XP.C,D.R.C,'XC'),'Patlat: aynalı bloktan çıkan yazılar ters kalıyor (AutoCAD gibi), yer ve yön ezdxf ile aynı');
  /* Pergel'in kendi Aynala aracı eskisi gibi okunur bırakır (AutoCAD MIRRTEXT 0) */
  const MR=ev(`(()=>{const e={t:'text',p:[10,0,0],h:5,text:'OK',al:'l',rot:0};xfEnt(e,{k:'f',a:[0,0],b:[0,1]});return {gm:e.gm||0,al:e.al,p:e.p,rot:e.rot};})()`);
  chk(!MR.gm&&MR.al==='r'&&Math.abs(MR.p[0]+10)<1e-12,'Pergel Aynala aracı yazıyı okunur bırakır (ters bayrak yok, hizalama sağa döner)');
  /* pafta SVG'sinde ters yazı scale(-1 1) ile */
  const SV=ev(`(()=>{const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id;for(const e of doc.entities)if(e.l!==lyId('D'))HID.add(e.id);const r=sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false});HID.clear();const s=r&&r.svg||'';return {n2:(s.match(/scale\\(-1 1\\)/g)||[]).length,n4:(s.match(/scale\\(1 -1\\)/g)||[]).length,n6:(s.match(/scale\\(-1 -1\\)/g)||[]).length};})()`);
  chk(SV.n2>=1&&SV.n4>=1&&SV.n6>=1,'paftada ters yazı aynalı çizilir (ters '+SV.n2+', baş aşağı '+SV.n4+', iki bayrak '+SV.n6+')');
  /* DXF 2013 + R12 kaydı: ezdxf geri okur; yerleşimler açılınca çerçeve aynı */
  W.__o13=ev(`dxf2013(1)`);W.__o12=ev(`dxfString()`);
  for(const [k,lab] of [['__o13','DXF 2013'],['__o12','DXF R12']]){py.globals.set('T',W[k]);
    const back=JSON.parse(py.runPython(`
d2,au=recover.read(io.BytesIO(T.encode('utf8')));m2=d2.modelspace();R2={}
for e in m2:
    ly=e.dxf.layer
    if e.dxftype()=='INSERT':
        for v in e.virtual_entities():
            if v.dxftype() in ('TEXT','MTEXT'):R2.setdefault(ly,[]).append(frame(v))
    elif e.dxftype() in ('TEXT','MTEXT'):R2.setdefault(ly,[]).append(frame(e))
json.dumps({'R':R2,'err':len(au.errors)})`));
    const fx=L=>(L||[]).map(r=>r.fit?Object.assign({},r,{p:r.a}):r);
    /* kayıtta Pergel sığdır yazıyı düz yazı olarak yazar (genişlik çarpanıyla): kutu uçları karşılaştırılır */
    const P2=ev(`(()=>{${FR}const o={};const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id;for(const n of 'ABCDM'){const L=[];for(const e of doc.entities.filter(q=>q.l===lyId(n))){if(e.t==='ins'){for(const c of insEnts(e))if(c.t==='text')L.push(fr(c));}else if(e.t==='text')L.push(fr(e));}o[n]=L;}return o;})()`);
    let okk=back.err===0;const cmp=(n)=>{const R=back.R[n]||[],P=P2[n];/* R12'de çok satırlı yazı satır satır TEXT olur: yalnız tek satırlılar */const P1=lab==='DXF R12'?P.filter(q=>!q.ml):P,R1=lab==='DXF R12'?R.filter(r=>r.t!=='MTEXT'&&!/IKINCI|IKI$|UST SOL|^MZ/.test(r.txt)):R;
      for(const r of R1){const q=P1.find(x=>x.txt===r.txt);if(!q){okk=false;log('  '+lab+' '+n+' yok '+r.txt);continue;}
        const rp=r.fit?null:r.p;let e=d3(q.U,r.U)+d3(q.V,r.V);if(rp){if(r.al&&r.al!=='LEFT'){e+=d3(q.p,rp);}else e+=Math.min(d3(q.p,rp),d3(q.a,rp));}
        if(!(e<1e-9)){okk=false;log('  '+lab+' '+n+' '+r.txt+' '+e.toExponential(2)+' '+JSON.stringify([q.p,q.U,q.V,r.p,r.U,r.V]));}}};
    for(const n of 'ABCDM')cmp(n);
    chk(okk,lab+' kaydı: ezdxf geri okuyunca her yazının yeri, okuma ve yukarı yönü aynı (ters bayrak 71, −Z yönlü çok satırlı yazı)');}
  /* DWG kaydı: LibreDWG ile geri açılınca Pergel çerçeveleri aynı */
  const DW=await ev(`(async()=>{${FR}const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);const res=importRaw(dwgToRaw(db),'b');
    const lyA=k=>(res.doc.layers.find(l=>l.name===k)||{}).id,lyB=k=>(doc.layers.find(l=>l.name===k)||{}).id,o={ok:true,n:0,bad:[]};const ents=(d,id)=>{const L=[];for(const e of d.entities.filter(q=>q.l===id)){if(e.t==='ins'){const old=doc;try{doc=d;for(const c of insEnts(e))if(c.t==='text')L.push(fr(c));}finally{doc=old;}}else if(e.t==='text')L.push(fr(e));}return L;};
    for(const k of 'ABCDM'){const A=ents(res.doc,lyA(k)),B=ents(doc,lyB(k));for(const q of B){const z=A.find(x=>x.txt===q.txt);o.n++;if(!z){o.ok=false;o.bad.push(k+' yok '+q.txt);continue;}const e=Math.hypot(...z.U.map((v,i)=>v-q.U[i]))+Math.hypot(...z.V.map((v,i)=>v-q.V[i]))+Math.hypot(...[0,1].map(i=>z.a[i]-q.a[i]));if(!(e<1e-7)){o.ok=false;o.bad.push(k+' '+q.txt+' '+e.toExponential(2));}}}return o;})()`);
  if(!DW.ok)log('  '+DW.bad.join(' | '));chk(DW.ok&&DW.n>=20,'DWG kaydı: LibreDWG geri açınca '+DW.n+' yazının okuma/yukarı yönü ve yeri aynı');
  /* kaydet-aç */
  const KA=ev(`(()=>{${FR}const lyId=n=>(doc.layers.find(l=>l.name===n)||{}).id,g=()=>doc.entities.filter(e=>e.t==='text').map(fr).concat(...doc.entities.filter(e=>e.t==='ins').map(e=>insEnts(e).filter(c=>c.t==='text').map(fr)));const a=JSON.stringify(g());loadDoc(JSON.parse(JSON.stringify(cleanDoc())),true);return a===JSON.stringify(g());})()`);
  chk(KA,'kaydet-aç sonrası yazılar birebir aynı');
  /* ?img=1: Pergel paftası; üstüne ezdxf'in (bağımsız) çerçeveleri: kırmızı ok okuma yönü U, yeşil ok yukarı yönü V (yazı harfleri bu oklara göre durmalı) */
  if(new URLSearchParams(location.search).get('img')){W.__R=D.R;const sv=ev(`(()=>{const add=[],ln=(a,b,c)=>{const e={t:'line',p1:a,p2:b,l:doc.layers[0].id,col:c};doc.entities.push(e);add.push(e);};
      for(const k in __R)for(const r of __R[k]){const p=r.fit?r.a:r.p,h=r.h;ln(p,[p[0]+r.U[0]*h*2,p[1]+r.U[1]*h*2,0],'#e00000');ln(p,[p[0]+r.V[0]*h*1.2,p[1]+r.V[1]*h*1.2,0],'#00a000');}
      const r=sheetSVG({view:'top',paper:'A3',land:true,scale:'fit',il:false});for(const e of add)doc.entities.splice(doc.entities.indexOf(e),1);return r&&r.svg;})()`);
    const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:760px;height:560px;background:#fff;z-index:9;border:1px solid #999';
    box.innerHTML='<div style="font:12px sans-serif">Pergel paftası · ezdxf çerçeveleri: kırmızı okuma yönü, yeşil yukarı</div>'+String(sv||'').replace('<svg','<svg style="width:100%;height:535px"');document.body.appendChild(box);}
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
