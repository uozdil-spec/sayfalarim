/* yönetmelik denetimi: dört örnek binada merdiven başı/sonu serbest alanı + tüm yetmeyen mimari maddeler */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const run=async(fn,nm)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    let em=0;for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.offsetParent&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;em=s?0:em+1;if(em>=4&&+ev('doc.entities.length')>0)break;}
    await wait(500);
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const R=archCheck();const mer=R.filter(x=>/serbest derinlik/.test(x.msg));const bad=R.filter(x=>x.ok===false);
      return 'nesne '+doc.entities.length+' · merdiven satırı '+mer.length+' · '+mer.map(x=>(x.ok?'✓ ':'✗ ')+x.kn+': '+x.msg.slice(0,140)).join(' | ')+' ·· yetmeyen '+bad.length+': '+bad.slice(0,12).map(x=>x.kn+': '+x.msg.slice(0,120)).join(' | ');})()`));};
  await run('insSample','küçük betonarme');
  await run('insSampleRC','betonarme apartman');
  await run('insSampleHC','hafif çelik ev');
  await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs.slice(0,5)));
}
