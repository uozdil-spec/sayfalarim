/* görsel bakış: seçilen paftayı ekrana tam boy koyar (?p=0..4) */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));const pi=+((W.parent.location.search.match(/p=(\d+)/)||[])[1]||0),fn=(W.parent.location.search.match(/fn=(\w+)/)||[])[1]||'insSampleHC';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());${fn}();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(500);
  log(ev(`(()=>{closeModal(false);const B=bldDoc(),K=B.k.slice().sort((a,b)=>a.kot-b.kot).find(k=>k.kot>=0);const n0=(doc.sheets||[]).length;pfMake({kat:K.id,tsu:true,tel:true,tsc:true,sc:'50',pa:'A3'});const SH=doc.sheets.slice(n0),PG=setPages(false),s=SH[${pi}],pg=PG.find(q=>q.sh===s);const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff';d.innerHTML=pg.svg;const v=d.querySelector('svg');v.setAttribute('width','100%');v.setAttribute('height','100%');document.body.appendChild(d);return s.t;})()`));
  W.frameElement.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:9999';log('BİTTİ');}
