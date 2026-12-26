/* t394 görsel: düğme dosyası (helis + döndürme yüzeyi) Pergel içe aktarmasıyla 3B görünüşte; ekran görüntüsünü dışarıdan al */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 let r=await fetch('cqd/3429-mini-arcade-button.smt').catch(()=>null);if(!r||!r.ok)r=await fetch('https://raw.githubusercontent.com/monozukuri-ai/cq-acis/main/corpus/data/public/adafruit-adafruit-cad-parts/3429-mini-arcade-button.smt');W.__tx=await r.text();
 W.__dx=await (await fetch('veri/t389_2018.dxf')).text();
 log(await ev(`(()=>{const raw=parseDXF(__dx);const a=raw.ents.filter(e=>e.type==='ACIS');a[0].acis=__tx;a[0].k='3DSOLID';raw.ents=raw.ents.filter(e=>e.type!=='ACIS'||e===a[0]);const res=importRaw(raw,'dugme');res.doc.units='mm';finishImport(res,'dugme.dxf');try{closeModal(false);}catch(e){}return (document.getElementById('toast')||{}).innerText||'';})()`));
 await new Promise(r=>setTimeout(r,1500));
 const v=new URLSearchParams(location.search).get('w')||'iso';
 log(await ev(`(()=>{if(doc.d2)try{d2Set(false);}catch(e){}tweenView(VIEWS['${v}']||VIEWS.iso);return 'ok';})()`));
 await new Promise(r=>setTimeout(r,1500));ev(`zoomFit()`);await new Promise(r=>setTimeout(r,2500));log('SONUÇ 1/1');}
