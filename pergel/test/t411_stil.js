/* t411: yazı stillerinin özgün adları kayıtta korunur. Bağımsız kaynak: ezdxf (MIT, Pyodide) stilleri yazar ve Pergel'in kaydettiği DXF'i geri okur.
   Denetim: her yazı kendi stil adıyla (Türkçe adlı stil dahil) kaydedilir; STYLE tablosunda yazı tipi dosyası, büyük yazı tipi, sabit yükseklik, genişlik, eğiklik,
   TrueType aile adı aynı; kullanılmayan stil de kalır; Standard dosyadaki değerleriyle; yazı tipi Pergel'de değiştirilen yazı PERGEL_<yazı tipi> stiline geçer;
   DWG (LibreDWG ile geri açılır) ve eski DXF (R12, ASCII ad) kaydı; kaydet-aç; SHX yazı tipli Türkçe yazı uyarısı özgün yazı tipine göre. */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);log('ezdxf '+py.runPython('import ezdxf; ezdxf.__version__'));
  const G=py.runPython(`
import ezdxf, io, json
doc=ezdxf.new('R2018');msp=doc.modelspace()
st=doc.styles
s1=st.new('Başlık',dxfattribs={'font':'arial.ttf','width':0.8,'oblique':10})
s2=st.new('ROMANS_S',dxfattribs={'font':'romans.shx','height':0})
s3=st.new('ISOCP',dxfattribs={'font':'isocp.shx','bigfont':'bigfont.shx','height':2.5})
s4=st.new('KULLANILMAYAN',dxfattribs={'font':'simplex.shx','width':1.1})
s5=st.new('AILE',dxfattribs={'font':''});s5.set_extended_font_data('Calibri',italic=True,bold=False)
std=st.get('Standard');std.dxf.font='txt';std.dxf.width=1.2
msp.add_text('BAŞLIK',height=5,dxfattribs={'style':'Başlık','insert':(0,0),'width':0.8,'oblique':10})
msp.add_text('ağaç işçi',height=2,dxfattribs={'style':'ROMANS_S','insert':(0,10)})
msp.add_mtext('ÇOK SATIR\\\\PİKİNCİ',dxfattribs={'style':'ISOCP','insert':(0,20),'char_height':2.5})
msp.add_text('STD',height=2,dxfattribs={'insert':(0,30),'width':1.2})
msp.add_text('AİLE YAZISI',height=2,dxfattribs={'style':'AILE','insert':(0,40)})
msp.add_text('DEGISECEK',height=2,dxfattribs={'style':'ROMANS_S','insert':(0,50)})
s=io.StringIO();doc.write(s)
def sty(d):
    o={}
    for x in d.styles:
        ff=x.get_extended_font_data() if x.has_extended_font_data else None
        o[x.dxf.name]={'f':x.dxf.font,'bf':x.dxf.bigfont,'h':x.dxf.height,'w':x.dxf.width,'ob':x.dxf.oblique,'fam':ff[0] if ff else ''}
    return o
json.dumps({'dxf':s.getvalue(),'sty':sty(doc)})`);
  const D=JSON.parse(G);W.__dx=D.dxf;
  const R=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t411');finishImport(res,'t411');closeModal(false);const T=doc.entities.filter(e=>e.t==='text');const d=T.find(e=>e.text==='DEGISECEK');if(d)d.fn='arimo';
    return {sty:Object.values(doc.sty||{}).map(q=>q.n),sn:T.map(e=>[e.text.split('\\n')[0],e.sn||'',e.fn])};})()`);
  chk(['Başlık','ROMANS_S','ISOCP','KULLANILMAYAN','AILE','Standard'].every(n=>R.sty.some(x=>x.toLowerCase()===n.toLowerCase())),'açılışta dosyadaki stiller saklandı: '+R.sty.join(', '));
  chk(R.sn.length===6&&R.sn.every(q=>q[1]),'her yazı özgün stil adını taşıyor: '+R.sn.map(q=>q[0]+'→'+q[1]).join(' · '));
  const dx=ev(`dxf2013(1)`);const X=ev(`(dxf2013.last||{}).shxTr||0`);py.globals.set('T',dx);
  const back=JSON.parse(py.runPython(`
from ezdxf import recover
d,au=recover.read(io.BytesIO(T.encode('utf8')));a=d.audit();o={'err':len(a.errors),'sty':sty(d),'tx':{}}
for e in d.modelspace().query('TEXT MTEXT'):
    k=(e.dxf.text if e.dxftype()=='TEXT' else e.text).split('\\n')[0].split('\\\\P')[0]
    o['tx'][k]=e.dxf.style
json.dumps(o)`));
  chk(back.err===0,'DXF kaydı: ezdxf denetim hatası '+back.err);
  const want={'BAŞLIK':'Başlık','ağaç işçi':'ROMANS_S','ÇOK SATIR':'ISOCP','STD':'Standard','AİLE YAZISI':'AILE'};
  chk(Object.entries(want).every(([k,v])=>back.tx[k]&&back.tx[k].toLowerCase()===v.toLowerCase()),'DXF kaydı: her yazı özgün stil adıyla (Türkçe adlı stil dahil): '+JSON.stringify(back.tx));
  chk(back.tx['DEGISECEK']==='PERGEL_ARIMO','yazı tipi Pergel\'de değiştirilen yazı PERGEL_ARIMO stiline geçti: '+back.tx['DEGISECEK']);
  const same=n=>{const a=D.sty[n],b=back.sty[n];return a&&b&&a.f===b.f&&a.bf===b.bf&&Math.abs(a.h-b.h)<1e-12&&Math.abs(a.w-b.w)<1e-12&&Math.abs(a.ob-b.ob)<1e-12&&a.fam===b.fam;};
  chk(['Başlık','ROMANS_S','ISOCP','KULLANILMAYAN','AILE','Standard'].every(same),'STYLE tablosu: yazı tipi dosyası, büyük yazı tipi, sabit yükseklik, genişlik, eğiklik ve TrueType aile adı ilk dosyayla aynı; kullanılmayan stil de kaldı');
  if(!['Başlık','ROMANS_S','ISOCP','KULLANILMAYAN','AILE','Standard'].every(same))log('  ilk '+JSON.stringify(D.sty)+' / kayıt '+JSON.stringify(back.sty));
  chk(X===2,'SHX yazı tipli Türkçe harfli yazı uyarısı özgün yazı tipine göre: ağaç işçi (romans.shx) ve İKİNCİ (isocp.shx) = 2; Arial ve Calibri ailesi sayılmaz: '+X);
  /* DWG */
  const DW=await ev(`(async()=>{const r=await dwg2018();const {lib,inst}=await loadDwgLib();const g=inst.dwg_read_data(r.b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(g);const res=importRaw(dwgToRaw(db),'b');
    return {sty:Object.values(res.doc.sty||{}).map(q=>[q.n,q.f,+(q.wf||1).toFixed(9),+(q.ob||0).toFixed(9)]),sn:res.doc.entities.filter(e=>e.t==='text').map(e=>[e.text.split('\\n')[0],e.sn||''])};})()`);
  chk(Object.entries(want).every(([k,v])=>DW.sn.some(q=>q[0]===k&&q[1].toLowerCase()===v.toLowerCase()))&&DW.sn.some(q=>q[0]==='DEGISECEK'&&q[1]==='PERGEL_ARIMO'),'DWG kaydı: LibreDWG ile geri açılınca yazıların stil adları aynı: '+DW.sn.map(q=>q[0]+'→'+q[1]).join(' · '));
  chk(DW.sty.some(q=>q[0]==='Başlık'&&/arial/i.test(q[1])&&Math.abs(q[2]-.8)<1e-9&&Math.abs(q[3]-10)<1e-9)&&DW.sty.some(q=>q[0]==='KULLANILMAYAN'),'DWG kaydı: stil tablosu (Başlık: arial, genişlik 0,8, eğiklik 10°; kullanılmayan stil) aynı');
  /* eski DXF (R12): ASCII adlar */
  const r12=ev(`dxfString()`);py.globals.set('T12',r12);const b12=JSON.parse(py.runPython(`
d,au=recover.read(io.BytesIO(T12.encode('cp1252','replace')));o={'sty':[x.dxf.name for x in d.styles],'tx':{e.dxf.text:e.dxf.style for e in d.modelspace().query('TEXT')}}
json.dumps(o)`));
  chk(b12.sty.some(n=>n.toUpperCase()==='BASLIK')&&Object.values(b12.tx).some(v=>v.toUpperCase()==='BASLIK'),'eski DXF (R12): Türkçe adlı stil ASCII adla (BASLIK) yazıldı, yazı ona bağlı: '+JSON.stringify(b12.tx));
  /* kaydet-aç */
  const K=ev(`(()=>{const j=JSON.stringify(cleanDoc());loadDoc(JSON.parse(j),true);return {n:Object.keys(doc.sty||{}).length,sn:doc.entities.filter(e=>e.t==='text'&&e.sn).length};})()`);
  chk(K.n>=6&&K.sn===6,'kaydet-aç sonrası stiller ve yazıların stil adları duruyor: '+JSON.stringify(K));
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
