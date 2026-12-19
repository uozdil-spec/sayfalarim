/* yönetmelik denetimi: dört örnek binada merdiven başı/sonu serbest alanı + tüm yetmeyen mimari maddeler */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const run=async(fn,nm,quick)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    let em=0;for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;em=s?0:em+1;if(quick&&em>=4&&+ev('doc.entities.length')>0)break;}
    await wait(500);
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const R=archCheck();const mer=R.filter(x=>/serbest derinlik/.test(x.msg));const bad=R.filter(x=>x.ok===false);
      const ST=doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').map(e=>{const A=e.ar,b=+A.g,r1=(A.n1-1)*b,r2=(A.n2-1)*b;return (e.ad||'')+'@'+((katOf(e.kat)||{}).ad||'')+' tip '+A.tip+' kw '+A.kw+' goz '+A.goz+' W '+A.w+' n '+A.n1+'/'+A.n2+' b '+b+' run '+r1.toFixed(0)+'/'+r2.toFixed(0)+' dH '+A.dH+' L '+A.L+' La '+A.La;}).join(' ; ');return 'nesne '+doc.entities.length+' · '+ST+' · merdiven satırı '+mer.length+' · '+mer.map(x=>(x.ok?'✓ ':'✗ ')+x.kn+': '+x.msg.slice(0,140)).join(' | ')+' ·· yetmeyen '+bad.length+': '+bad.slice(0,12).map(x=>x.kn+': '+x.msg.slice(0,120)).join(' | ');})()`));};
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  if(on('ks'))await run('insSample','küçük betonarme',1);
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev');
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs.slice(0,5)));
}
