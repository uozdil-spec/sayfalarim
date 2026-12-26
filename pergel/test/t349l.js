async function T(ev,log,W){const out=[];
  for(const d of ['','2000','2004','2007','2010','2013','2018','r14','r13']){try{const r=await fetch('https://api.github.com/repos/LibreDWG/libredwg/contents/test/test-data'+(d?'/'+d:''));const j=await r.json();out.push(d+': '+(Array.isArray(j)?j.filter(x=>/\.(dwg|dxf)$/i.test(x.name)).map(x=>x.name).join(' '):JSON.stringify(j).slice(0,100)));}catch(e){out.push(d+' ERR '+e.message);}}
  log(out.join('\n'));log('BİTTİ');}
