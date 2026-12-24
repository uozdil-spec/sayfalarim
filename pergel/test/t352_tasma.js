/* Pencere taşma denetimi: her pencereyi (ve sekmelerini) aç; pencere gövdesinin dışında kalan kutu/seçim/düğme ve yatay kaydırma gerektiren form tablolarını say.
   q: w,h ekran; o=rc|yg|bos örnek; f=virgüllü işlev listesi (boş = hepsi); th=dark|light; lg=en; shot=ad (tek işlev için ekran görüntüsü) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1920',h=q.get('h')||'1080',o=q.get('o')||'rc';
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';if(q.get('shot'))W.parent.document.getElementById('out').style.display='none';
  if(q.get('th'))ev(`document.documentElement.dataset.theme='${q.get('th')}'`);
  if(q.get('lg'))ev(`(()=>{S.lang='${q.get('lg')}';buildStatic();})()`);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;loadDoc(newDoc());closeModal(false);})()`);
  if(o!=='bos'){ev(`(()=>{const r=${{yg:'insSampleYG()',st:'insSampleST()',hc:'insSampleHC()',aw:'insSampleAW()'}[o]||'insSample()'};if(r&&r.catch)r.catch(e=>window.__se=String(e));})()`);
    for(let i=0;i<900;i++){await wait(1000);if(ev(`(()=>{const t=(document.querySelector('#modal.on')||{}).textContent||'';return /hazır|ready/i.test(t)&&!/hazırlanıyor|preparing|bekleyin/i.test(t);})()`))break;}
    await wait(600);ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}})()`);}
  // hakediş için örnek veri (sözleşme + 1 poz + 1 dönem)
  ev(`(()=>{const h=hkDoc();if(!h.it.length){h.it.push({poz:'15.150.1006',d:'Beton C30',u:'m³',q:10,p:1000});h.pr.push({no:1,tar:'01.12.2026',q:[5],n:{},ks:{}});h.ff.on=true;}})()`);
  const all=ev(`Object.keys(window).length`)&&ev(`JSON.stringify([${'showBlocks showIrrCalc showSlopeMap showAnn showGrade showQSel showCubage showLbl showScenes showPal showRename showGuide showFloors showCheck showFeCalc showSolve showPunCalc showDonati showAna showBina showAhsap showBirList showCelik showCelikLib showHcBina showHafif showYgCalc showYigma showHcCalc showHcRep showStCalc showBirCalc showEpCalc showSplCalc showSpkCalc showTabCalc showGusCalc showStfCalc showTes showSamples showIst showPafta showRecent showLayer showPtList showPlantPick showTB showTarif showShare showClaude showSet showSheet showInsQ showHakedis showPozLib showMtab showTakeoff showDimStyle showSettings showSnaps showUnits showHelp showPNG showExport showImp3'.split(' ').map(s=>"'"+s+"'").join(',')}])`);
  let fl=JSON.parse(all);if(q.get('f'))fl=q.get('f').split(',');
  const EX={rc:["showFeCalc(doc.entities.find(e=>e.st&&e.st.k==='kolon'))","showFeCalc(doc.entities.find(e=>e.st&&e.st.k==='kiris'))","showPunCalc(doc.entities.find(e=>e.st&&e.st.k==='temel'))"],
    st:["showStCalc(doc.entities.find(e=>e.stl&&e.stl.k==='kolon'))","showStCalc(doc.entities.find(e=>e.stl&&e.stl.k==='kiris'))","showStCalc(doc.entities.find(e=>e.stl&&e.stl.k==='capraz'))","showBirList()","showStfCalc(doc.entities.find(e=>e.st&&e.st.k==='temel'))"].concat(['fin','ep','gus','xk','taban','spl','kk'].map(k=>"showBirCalc(doc.entities.find(e=>e.bir&&(e.bir.k==='"+k+"'||e.bir.ty==='"+k+"')))")),
    yg:["showYgCalc(doc.entities.find(e=>e.ad==='YD104'))","showYgCalc(doc.entities.find(e=>e.st&&e.st.k==='temel'))","showYigma()"],hc:["showHcCalc(doc.entities.find(e=>e.hcs))","showHcRep()"],aw:["showHcRep(1)"]}[o]||[];
  if(q.get('x')==='1'){fl=EX;}
  const meas=`(()=>{const m=document.querySelector('#modal.on');if(!m)return null;const B=m.querySelector('.body'),D=m.querySelector('.dlg');if(!B)return null;
    B.querySelectorAll('details').forEach(d=>d.open=true);
    const br=B.getBoundingClientRect(),dr=D.getBoundingClientRect(),out=[];const vw=innerWidth,vh=innerHeight;
    for(const x of B.querySelectorAll('input:not([type=hidden]),select,textarea,button')){const r=x.getBoundingClientRect();if(!r.width||!r.height)continue;
      if(r.right>br.right+2||r.left<br.left-2){let l='';const tr=x.closest('tr');if(tr)l=(tr.cells[0]||{}).textContent||'';if(!l){const p=x.closest('label,.row,div');l=p?p.textContent:'';}out.push((x.dataset.k||x.id||x.tagName)+':'+String(l).trim().slice(0,40));}}
    const wide=[];for(const t of B.querySelectorAll('table')){const p=t.parentElement;if(t.getBoundingClientRect().width>br.width+2&&t.querySelector('input,select'))wide.push((t.className||'tablo')+' '+Math.round(t.getBoundingClientRect().width)+'px');}
    let wx='';if(B.scrollWidth>B.clientWidth+4){let mx=0;for(const e of B.querySelectorAll('*')){const r=e.getBoundingClientRect();if(r.right-br.right>mx&&!e.closest('[style*=overflow]')){mx=r.right-br.right;wx=e.tagName+'.'+(e.className||'')+' '+(e.textContent||'').trim().slice(0,40);}}}const ttl=(m.querySelector('h2')||{}).textContent;return JSON.stringify({ttl,wx,bw:Math.round(br.width),sx:B.scrollWidth>B.clientWidth+4,dlgOut:dr.right>vw+1||dr.left<-1||dr.bottom>vh+1,out,wide});})()`;
  let bad=0,tot=0;const rep=(nm,r)=>{if(!r){return;}tot++;const x=JSON.parse(r);const b=x.out.length||x.wide.length||x.dlgOut||x.sx;if(b)bad++;log((b?'✗ ':'✓ ')+nm+' «'+x.ttl+'» '+(x.sx?'yana kaydırma ['+x.wx+'] ':'')+(x.dlgOut?'pencere ekran dışında ':'')+(x.wide.length?'geniş form tablosu '+x.wide.join(';')+' ':'')+(x.out.length?x.out.length+' kutu dışarıda: '+x.out.slice(0,6).join(' | '):''));};
  for(const nm of fl){ev(`(()=>{window.__er='';try{closeModal(false);}catch(e){}try{const r=${/\(/.test(nm)?nm:nm+'()'};if(r&&r.catch)r.catch(e=>window.__er=String(e));}catch(e){window.__er=String(e);}})()`);await wait(900);
    const er=ev(`window.__er`);let r=ev(meas);if(!r){log('· '+nm+' pencere açılmadı'+(er?' ('+er.slice(0,80)+')':''));continue;}
    rep(nm,r);
    const tabs=ev(`(()=>{const B=document.querySelector('#modal.on .body');return B?[...B.querySelectorAll('[data-tab],[data-t],[data-mt]')].length:0;})()`);
    if(q.get('tb')!=null){ev(`(()=>{const b=[...document.querySelectorAll('#modal.on .body [data-tab],#modal.on .body [data-t],#modal.on .body [data-mt]')][${+q.get('tb')}];if(b)b.click();})()`);await wait(800);rep(nm+' sekme '+q.get('tb'),ev(meas));break;}
    for(let i=0;i<Math.min(tabs,12);i++){const lb=ev(`(()=>{const b=[...document.querySelectorAll('#modal.on .body [data-tab],#modal.on .body [data-t],#modal.on .body [data-mt]')][${i}];if(!b)return '';const t=b.textContent.trim();b.click();return t;})()`);if(!lb)continue;await wait(700);const r2=ev(meas);if(r2)rep(nm+' › '+lb.slice(0,24),r2);}
    if(q.get('shot')){await wait(500);break;}}
  log(`SONUÇ: ${tot-bad}/${tot} temiz, ${bad} sorunlu`);}
