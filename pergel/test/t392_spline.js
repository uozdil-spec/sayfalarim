/* t392: ACIS serbest eğri (kesin NURBS) yüzey ve kesin B-spline kenar. Gerçek dosya: Vectorworks SAT (lkraider/vwx-rosetta, Apache-2.0), cq-acis derleminden; AutoCAD dosyası değil.
   Bağımsız denetim: hacim cq-acis (ayrı bir program) derlem tablosunda 3600 mm³ (ix.spatial); 'ref' ile paylaşılan yüzeyler. Dosya depoya konmaz. */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 const RAW='https://raw.githubusercontent.com/monozukuri-ai/cq-acis/main/corpus/data/public/lkraider-vwx-rosetta/';
 const get=async f=>{let r=await fetch('cqd/'+f).catch(()=>null);if(!r||!r.ok)r=await fetch(RAW+f);return await r.text();};
 W.__tx=await get('ix-spatial-ac39b9ac7ebb.sat');
 const A=await ev(`(()=>{const A=acisRead(__tx);const S=acisShape(A);const F=OK.getSubShapes(S.h,'face');return {solid:S.solid,valid:OK.isValid(S.h),V:Math.abs(OK.getVolume(S.h)),types:F.map(f=>OK.surfaceType(f)),es:OK.getSubShapes(S.h,'edge').map(e=>OK.curveType(e))};})()`);
 log(JSON.stringify(A));
 chk(A.solid&&A.valid,'katı kapalı ve geçerli');
 chk(A.types.every(t=>t==='bspline')&&A.es.every(t=>t==='bspline'),'yüzeyler kesin NURBS, kenarlar kesin B-spline (dosyadaki tanımın kendisi)');
 chk(Math.abs(A.V-3600)<1e-9*3600,'hacim, ayrı bir programın (cq-acis) sonucuyla aynı: '+A.V+' / 3600');
 log('SONUÇ '+ok+'/'+n);}
