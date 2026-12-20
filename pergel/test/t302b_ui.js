/* yığma örnek: metraj satırları + bağımsız toplamlar, EN, telefon 390 (Yığma hesabı, Hesap adımları, sonuç şeridi) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleYG();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);ev(`closeModal(false)`);
  log('metraj: '+ev(`(()=>{const u3=Math.pow(um(),3),R=insQ(doc.entities),o=R.map(r=>r.type+' n'+r.n+' L'+(+r.len).toFixed(2)+' A'+(+r.area).toFixed(2)+' V'+(+r.vol).toFixed(3)+(r.kg?' kg'+(+r.kg).toFixed(1):'')+(r.pz?' ['+r.pz+']':''));
    const W=doc.entities.filter(e=>e.ar&&e.ar.k==='duvar'),vw={};W.forEach(e=>{const k=e.ar.tip+' '+e.ar.t;vw[k]=(vw[k]||0)+okVol(e)*u3;});
    const vl=doc.entities.filter(e=>e.ar&&e.ar.k==='lento').reduce((a,e)=>a+okVol(e)*u3,0);
    const vp=doc.entities.filter(e=>e.ar&&e.ar.k==='parapet').map(e=>e.ar.tip+' '+(okVol(e)*u3).toFixed(3));
    return JSON.stringify({rows:o,duvarOCC:Object.fromEntries(Object.entries(vw).map(([k,v])=>[k,+v.toFixed(3)])),lentoOCC:+vl.toFixed(3),parapet:vp},null,1);})()`));
  log('EN: '+ev(`(()=>{S.lang='en';const o={};showYigma();o.yig=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ').slice(0,900);closeModal(false);
    const w=doc.entities.find(e=>e.ad==='YD104');showYgCalc(w);o.card=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ').slice(0,1400);closeModal(false);
    const f=doc.entities.find(e=>e.st&&e.st.k==='temel');showYgCalc(f);o.fc=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ').slice(0,700);closeModal(false);
    ygResOn();o.bar=document.querySelector('#resBar').textContent.replace(/\\s+/g,' ');S.lang='tr';return JSON.stringify(o,null,1);})()`));
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  const ph=w=>`(()=>{${w};const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');const tb=[...m.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ');const r='dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth+' tablolar '+tb+' düğmeler '+[...m.querySelectorAll('.acts button')].map(x=>x.textContent+':'+Math.round(x.getBoundingClientRect().left)+'-'+Math.round(x.getBoundingClientRect().right)).join(' ');closeModal(false);return r;})()`;
  log('telefon yığma: '+ev(ph('showYigma()')));
  log('telefon kart: '+ev(ph(`showYgCalc(doc.entities.find(e=>e.ad==='YD104'))`)));
  log('telefon şerit: '+ev(`(()=>{ygResOn();const b=document.querySelector('#resBar').getBoundingClientRect();return Math.round(b.left)+'-'+Math.round(b.right)+' / '+W.innerWidth;})()`.replace('W.innerWidth','innerWidth')));
  log('hatalar: '+JSON.stringify(errs));
}
