async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  if(!window.loadPyodide)await new Promise((r,j)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=r;sc.onerror=j;document.head.appendChild(sc);});
  const py=await loadPyodide();await py.loadPackage(['micropip']);await py.pyimport('micropip').install(['ezdxf']);
  W.__dx=py.runPython(`
import ezdxf, io
doc=ezdxf.new('R2018');m=doc.modelspace()
a=doc.blocks.new('F1');a.add_line((0,0),(5,0));a.add_circle((1,1),1)
b=doc.blocks.new('F2');b.add_line((0,0),(0,5));b.add_blockref('F1',(2,2),dxfattribs={'rotation':90})
c=doc.blocks.new('F3');c.add_text('X',height=2);c.add_lwpolyline([(0,0,0,0,0.5),(20,0,0,0,-0.3),(25,10,0,0,0)],format='xyseb')
h=c.add_hatch(color=3);h.paths.add_polyline_path([(2,2),(14,2),(14,8),(2,8)],is_closed=True);h.set_pattern_fill('ANSI31',scale=0.5)
c.add_open_spline([(0,0),(5,8),(12,3),(18,9),(24,2)],degree=3);c.add_point((7,7));c.add_ellipse((10,5),major_axis=(5,2),ratio=0.4,start_param=0.3,end_param=4)
for i,n in enumerate(['F1','F2','F3']):m.add_blockref(n,(100*i,0),dxfattribs={'xscale':2,'yscale':2,'zscale':-2,'layer':n})
s=io.StringIO();doc.write(s);s.getvalue()`);
  log(JSON.stringify(ev(`(()=>{const res=importRaw(parseDXF(__dx),'p');return res.doc.entities.map(e=>e.t+':'+(res.doc.layers.find(l=>l.id===e.l)||{}).name);})()`)));
  log('SONUÇ 0/0 TAMAM');}
