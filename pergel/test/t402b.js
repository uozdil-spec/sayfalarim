/* t402b: büyük çizimde ACadSharp DWG yazma süresi (tarayıcı, WebAssembly yorumlayıcı). c={"n":100000} çizgi sayısı */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),N=cfg.n||100000;
  const {dotnet}=await import(new URL('../acs/_framework/dotnet.js',location.href).href);const rt=await dotnet.create();const X=(await rt.getAssemblyExports(rt.getConfig().mainAssemblyName)).Acs;
  let q=performance.now();const L=ev(`(()=>{loadDoc(newDoc());const l=doc.layers[0].id;for(let i=0;i<${N};i++)doc.entities.push({id:'g'+i,t:'line',p1:[i,0,0],p2:[i,500,0],l});const s=dxf2013(1);window.__o18=s;return s.length;})()`);
  log('Pergel DXF 2018: '+N+' çizgi, '+L+' karakter, '+((performance.now()-q)/1000).toFixed(1)+' s');
  q=performance.now();const by=X.DxfToDwg(new TextEncoder().encode(ev('window.__o18')),'AC1032');const t=(performance.now()-q)/1000;
  log('ACadSharp DWG 2018: '+by.length+' bayt, '+t.toFixed(1)+' s, nesne başına '+(t*1e6/N).toFixed(0)+' µs');
  W.__buf=by.buffer.slice(by.byteOffset,by.byteOffset+by.byteLength);
  q=performance.now();const n=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const r=importRaw(dwgToRaw(db),'b');let c=0,len=0;for(const e of r.doc.entities)if(e.t==='line'){c++;len+=Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1]);}return [c,len];})()`);
  log((n[0]===N&&Math.abs(n[1]-N*500)<1e-6*N*500?'✓ ':'✗ ')+'LibreDWG ile geri açıldı: '+n[0]+' çizgi, toplam boy '+n[1]+' (beklenen '+N*500+'), '+((performance.now()-q)/1000).toFixed(1)+' s');}
