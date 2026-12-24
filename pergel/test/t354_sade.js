/* Sade form görünümü (ui6) bilgi silmez: her pencerede ui6 açık ve kapalıyken yazı, kutu/seçim/düğme sayısı ve görünür denetim sayısı aynı olmalı */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const q=new URLSearchParams(W.parent.location.search);
  W.frameElement.style.width=(q.get('w')||'1920')+'px';W.frameElement.style.height=(q.get('h')||'1080')+'px';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;loadDoc(newDoc());closeModal(false);})()`);
  const fl=(q.get('f')||'showBina,showAna,showHakedis,showSettings,showCelik,showAhsap,showHcBina,showYigma,showTes,showIst,showPafta,showUnits,showDonati,showFloors,showSnaps,showDimStyle,showExport').split(',');
  const snap=`(()=>{const B=document.querySelector('#modal.on .body');if(!B)return null;B.querySelectorAll('details').forEach(d=>d.open=true);const c=[...B.querySelectorAll('input:not([type=hidden]),select,textarea,button')];
    return JSON.stringify({t:B.textContent.replace(/\\s+/g,' ').trim(),n:c.length,v:c.filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0;}).length});})()`;
  let ok=0,n=0;
  for(const f of fl){ev(`(()=>{try{closeModal(false);}catch(e){}document.getElementById('ui6').disabled=false;try{${f}();}catch(e){}})()`);await wait(700);
    const a=ev(snap);if(!a){log('· '+f+' açılmadı');continue;}ev(`document.getElementById('ui6').disabled=true`);await wait(200);const b=ev(snap);ev(`document.getElementById('ui6').disabled=false`);
    const A=JSON.parse(a),Bq=JSON.parse(b);n++;const same=A.t===Bq.t&&A.n===Bq.n&&A.v>=Bq.v;if(same)ok++;
    log((same?'✓ ':'✗ ')+f+' yazı '+A.t.length+' harf '+(A.t===Bq.t?'aynı':'FARKLI')+' · denetim '+A.n+'/'+Bq.n+' · görünür '+A.v+'/'+Bq.v);}
  ev(`closeModal(false)`);log(`SONUÇ: ${ok}/${n} pencerede bilgi aynen duruyor`);}
