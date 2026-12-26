/* t391: ACIS küre yüzü. Gerçek dosya: AutoCAD'in yazdığı SAT (ASM 228, "Autodesk AutoCAD 20"), kaynağı ASM-FAU/Haptic-Feedback-Armband (MIT), cq-acis deneme derleminden.
   Bağımsız denetim: aynı dosyanın hacmi cq-acis (ayrı bir program) derlem tablosunda 3018.60255 mm³; dört köşe yuvarlatmasının her biri sekizde bir küre (alan πr²/2). Dosya depoya konmaz. */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 const RAW='https://raw.githubusercontent.com/monozukuri-ai/cq-acis/main/corpus/data/public/asm-fau-haptic-feedback-armband/sub-cover.sat';
 let r=await fetch('cqd/sub-cover.sat').catch(()=>null);if(!r||!r.ok)r=await fetch(RAW);W.__tx=await r.text();
 const A=await ev(`(()=>{const A=acisRead(__tx);const S=acisShape(A);const F=OK.getSubShapes(S.h,'face');const sph=F.filter(f=>OK.surfaceType(f)==='sphere').map(f=>OK.getSurfaceArea(f));
   const R=A.recs.filter(q=>q.n==='sphere-surface').map(q=>Math.abs(q.d.filter(t=>typeof t==='number')[3]));
   /* aynı dosya DXF içinde açılınca (Pergel'in açılış yolu) */
   return {ver:A.ver,solid:S.solid,valid:OK.isValid(S.h),V:OK.getVolume(S.h),sph,R,nsph:R.length};})()`);
 log(JSON.stringify(A));
 chk(A.solid&&A.valid,'katı kapalı ve geçerli');
 chk(Math.abs(A.V-3018.60255)<1e-5*3018.6,'hacim, ayrı bir programın (cq-acis) sonucuyla aynı: '+A.V+' / 3018.60255');
 const r0=A.R[0],oct=Math.PI*r0*r0/2,tot=A.sph.reduce((a,b)=>a+b,0);
 chk(A.nsph===4&&Math.abs(tot-4*oct)<1e-7*tot,'(OCC alan tümlevi 1e-7 içinde) dört küre köşesinin toplam alanı 4 · πr²/2 (sekizde bir küre): '+tot+' / '+4*oct);
 log('SONUÇ '+ok+'/'+n);}
