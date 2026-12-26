/* t393: cq-acis derlemindeki (github monozukuri-ai/cq-acis, açık lisanslı gerçek SAT/SAB dosyaları) tüm dosyalar Pergel ACIS okuyucusuyla açılır;
   hacim, derlemin ayrı bir programla ölçtüğü değerle (bench.jsonl volume_mm3) karşılaştırılır. Dosyalar depoya konmaz (yerelde cqall/, yoksa GitHub). */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 const RAW='https://raw.githubusercontent.com/monozukuri-ai/cq-acis/main/';
 const gt=async(l,r)=>{let x=await fetch(l).catch(()=>null);if(!x||!x.ok)x=await fetch(r);return x;};
 const jl=t=>t.split('\n').filter(s=>s.trim()).map(s=>JSON.parse(s));
 const M=jl(await (await gt('cqall/_manifest.jsonl',RAW+'corpus/manifest.jsonl')).text()),B={};
 for(const b of jl(await (await gt('cqall/_bench.jsonl',RAW+'corpus/bench.jsonl')).text()))B[b.id]=b;
 const only=(new URLSearchParams(location.search)).get('f');const R=[];
 for(const m of M){if(only&&m.id.indexOf(only)<0)continue;const ext=m.path.slice(m.path.lastIndexOf('.'));const fn=m.id+ext;
  const x=await gt('cqall/'+fn,RAW+m.path.split('/').map(encodeURIComponent).join('/'));const bin=ext==='.sab';
  W.__acx=bin?new Uint8Array(await x.arrayBuffer()):await x.text();
  const r=await ev(`(()=>{const t0=performance.now();try{const A=acisRead(__acx);const S=acisShape(A);let V=null,val=null,nf=0,mm=A.mm||1;if(S&&S.h){if(S.solid)try{V=Math.abs(OK.getVolume(S.h))*mm*mm*mm;}catch(e){}try{val=OK.isValid(S.h);}catch(e){}try{nf=OK.getSubShapes(S.h,'face').length;}catch(e){}}
   return {V,val,mm,np:S&&S.np,solid:S&&S.solid,nf,miss:S?Object.keys(S.miss||{}):[],xf:S&&S.xf?S.xf.n:0,ms:Math.round(performance.now()-t0)};}catch(e){return {err:String(e&&e.message||e).slice(0,120),ms:Math.round(performance.now()-t0)};}})()`);
  const b=B[m.id]||{},bv=b.volume_mm3;r.id=m.id;r.bv=bv;r.bs=b.solids;r.bf=b.failures||null;R.push(r);
  const rel=(r.V!=null&&bv)?Math.abs(r.V-bv)/bv:null;r.rel=rel;
  log((rel!=null&&rel<1e-6?'= ':'≠ ')+m.id+' V '+r.V+' / '+bv+(rel!=null?' fark '+rel.toExponential(2):'')+' geçerli '+r.val+' katı '+r.solid+' yüz '+r.nf+' gövde '+r.np+(r.mm!==1?' birim '+r.mm+' mm':'')+(r.miss.length?' EKSİK '+r.miss.join(','):'')+(r.err?' HATA '+r.err:'')+' '+r.ms+' ms');}
 W.__R=R;const wb=R.filter(r=>r.bv);
 const good=wb.filter(r=>r.rel!=null&&r.rel<1e-6);
 log('hacmi bilinen '+wb.length+' dosyanın '+good.length+' tanesi aynı');
 chk(R.every(r=>!r.err),'hiçbir dosyada program hatası yok');
 const bad=wb.filter(r=>!(r.rel!=null&&r.rel<1e-6)&&!(r.miss.length||r.val===false||r.V==null)&&!r.bf);
 chk(!bad.length,'hacmi tutmayan her dosyada ya Pergel eksik/geçersiz diyor ya da öbür program bir gövdeyi kuramamış (sessiz yanlış hacim yok)'+(bad.length?': '+bad.map(r=>r.id).join(', '):''));
 for(const r of wb.filter(r=>r.bf&&r.V!=null))log('  bilgi: '+r.id+' öbür program kuramadığını yazıyor ('+JSON.stringify(r.bf)+', '+r.bs+' katı sayıyor), Pergel '+r.np+' gövdenin hepsini kurdu');
 chk(good.length>=46,'hacmi bilinen dosyalardan en az 46 tanesi aynı (önce 26): '+good.length);
 log('SONUÇ '+ok+'/'+n);}
