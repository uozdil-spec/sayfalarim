/* Sihirbaz seçim notları: hafif çelik/ahşap Yeni bina (hbBrSync) ve betonarme Yeni bina (bnWhy); TR + EN; q: w (390 telefon) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1360';
  W.frameElement.style.width=w+'px';W.frameElement.style.height=(w<600?'800':'900')+'px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);})()`);await wait(600);
  for(const lg of ['tr','en']){ev(`(()=>{S.lang='${lg}';buildStatic();})()`);await wait(300);
    ev(`showHcBina({wood:1})`);await wait(400);
    for(const br of ['yok','serit','levha']){const r=JSON.parse(ev(`(()=>{const g=id=>document.querySelector('#modal #'+id),b=g('hbBr');b.value='${br}';b.dispatchEvent(new Event('change',{bubbles:true}));b.dispatchEvent(new Event('input',{bubbles:true}));
      const d=['hbSw','hbSst','hbLk','hbLkt','hbBs','hbKd'].filter(i=>g(i)&&g(i).disabled),N=g('hbBrN'),dl=document.querySelector('#modal .dlg').getBoundingClientRect(),nr=N.getBoundingClientRect();
      return JSON.stringify({d,t:N.textContent,tr:/[ğışçöüİ]/.test(N.textContent),ins:nr.right<=dl.right+1&&nr.left>=dl.left-1,sx:document.querySelector('#modal .dlg').scrollWidth-document.querySelector('#modal .dlg').clientWidth});})()`));
      const exp={yok:['hbSw','hbSst','hbLk','hbLkt','hbBs','hbKd'],serit:['hbLk','hbLkt'],levha:['hbSw','hbSst']}[br];
      chk(`${lg} ${br}: soluk kutular`,JSON.stringify(r.d)===JSON.stringify(exp),JSON.stringify(r.d));
      chk(`${lg} ${br}: not var, pencerede`,r.t.length>20&&r.ins&&r.sx<=1,r.t.slice(0,70));
      if(lg==='en')chk(`en ${br}: Türkçe harf yok`,!r.tr);}
    ev(`closeModal(false)`);await wait(200);
    ev(`showBina()`);await wait(500);
    for(const [tem,sys,want] of [['tekil','A11',0],['radye','A11',2],['surekli','A15',1]]){const r=JSON.parse(ev(`(()=>{const g=id=>document.querySelector('#modal #'+id);g('bnTem').value='${tem}';g('bnSys').value='${sys}';g('bnSys').dispatchEvent(new Event('change',{bubbles:true}));g('bnTem').dispatchEvent(new Event('change',{bubbles:true}));
      const W=g('bnWhy'),dl=document.querySelector('#modal .dlg');return JSON.stringify({t:W.textContent,k:(W.innerHTML.match(/•/g)||[]).length,tr:/[ğışçöüİ]/.test(W.textContent),sx:dl.scrollWidth-dl.clientWidth,pe:getComputedStyle(g('bnPe').closest('.row,label')).opacity});})()`));
      chk(`${lg} ${tem}/${sys}: not sayısı`,r.k>=want,r.k+' '+r.t.slice(0,80));chk(`${lg} ${tem}/${sys}: yatay taşma yok`,r.sx<=1,r.sx);
      if(sys==='A11')chk(`${lg} çerçeve: perde soluk`,+r.pe<.5,r.pe);if(lg==='en')chk(`en ${tem}: Türkçe harf yok`,!r.tr);}
    ev(`closeModal(false)`);await wait(200);}
  ev(`(()=>{S.lang='tr';buildStatic();})()`);log(`SONUÇ: ${ok}/${n}`);}
