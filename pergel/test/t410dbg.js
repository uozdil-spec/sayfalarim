/* geçici yoklama: Pergel DXF 2013 kaydı ezdxf.read (recover olmadan) ile modelspace'e bağlanıyor mu */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);
  const dx=ev(`(()=>{newDoc&&newDoc();const e={id:uid(),t:'line',a:[0,0,0],b:[10,0,0],l:doc.layers[0].id};addEnt(e);const c={id:uid(),t:'circle',c:[5,5,0],r:2,l:doc.layers[0].id};addEnt(c);return dxf2013(1);})()`);
  py.globals.set('T',dx);
  log(py.runPython(`
import ezdxf,io
from ezdxf import recover
d=ezdxf.read(io.StringIO(T));m=d.modelspace()
d2,au=recover.read(io.BytesIO(T.encode('utf8')))
'read: '+str([e.dxftype() for e in m])+' recover: '+str([e.dxftype() for e in d2.modelspace()])+' fixes: '+str(len(au.fixes))+' '+str([f.message for f in au.fixes][:8])`));
  const i=dx.indexOf('ENTITIES');log(dx.slice(i,i+600).replace(/\n/g,'|'));
  const j=dx.indexOf('*Model_Space');log(dx.slice(Math.max(0,j-300),j+200).replace(/\n/g,'|'));
  log('BİTTİ');}
