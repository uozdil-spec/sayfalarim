/* hafif çelik örnek: yetmeyen elemanlar (tür, profil, oran, belirleyici) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleHC()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  log(ev(`(()=>{const R=HCLAST.R,o=[];for(const m of R.M){const r=m.r;if(!r||r.u==null)continue;if(r.u>.97)o.push(m.k+' '+(m.p||m.pr||'')+' u '+r.u.toFixed(3)+' f '+r.f+' len '+(+m.len).toFixed(2)+' A '+JSON.stringify(m.A).slice(0,40));}return o.join(' | ')+' ·· c '+JSON.stringify({vs:HCLAST.c.vs,vp:HCLAST.c.vp,kw:HCLAST.c.kw,ld:HCLAST.c.ld});})()`));}
