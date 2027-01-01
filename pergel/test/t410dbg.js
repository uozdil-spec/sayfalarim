/* geçici yoklama: Pergel DXF 2013 kaydı ezdxf.read (recover olmadan) ile modelspace'e bağlanıyor mu */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);
  const src=py.runPython(`
import ezdxf,io
d=ezdxf.new('R2018');m=d.modelspace();m.add_line((0,0),(10,0));m.add_circle((5,5),2)
b=d.blocks.new('BB');b.add_line((0,0),(1,1));m.add_blockref('BB',(3,3),dxfattribs={'xscale':2,'yscale':1})
s=io.StringIO();d.write(s);s.getvalue()`);W.__src=src;
  const dx=ev(`(()=>{const res=importRaw(parseDXF(__src),'dd');finishImport(res,'dd');closeModal(false);return dxf2013(1);})()`);
  py.globals.set('T',dx);
  log(py.runPython(`
import ezdxf,io
from ezdxf import recover
d=ezdxf.read(io.StringIO(T));m=d.modelspace()
d2,au=recover.read(io.BytesIO(T.encode('utf8')))
'read: '+str([e.dxftype() for e in m])+' recover: '+str([e.dxftype() for e in d2.modelspace()])+' fixes: '+str(len(au.fixes))+' '+str([f.message for f in au.fixes][:8])`));
  W.__dx=dx;log('LEN '+dx.length);
  const k=dx.indexOf('BLOCKS');log('BLOCKS: '+dx.slice(k,dx.indexOf('ENDSEC',k)).replace(/\n/g,'|'));
  log(py.runPython(`
import logging,io as _io
buf=_io.StringIO();h=logging.StreamHandler(buf);logging.getLogger('ezdxf').addHandler(h);logging.getLogger('ezdxf').setLevel(logging.DEBUG)
d=ezdxf.read(io.StringIO(T));logging.getLogger('ezdxf').removeHandler(h)
'LOG: '+buf.getvalue()[:3000]+' | layouts: '+str([ (l.name,len(l)) for l in d.layouts])+' db '+str(len(d.entitydb))`));
  const i=dx.indexOf('ENTITIES');log(dx.slice(i,i+600).replace(/\n/g,'|'));
  const j=dx.indexOf('*Model_Space');log(dx.slice(Math.max(0,j-300),j+200).replace(/\n/g,'|'));
  log('BİTTİ');}
