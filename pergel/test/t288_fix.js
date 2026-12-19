/* Denetim: dar kapı → Düzelt; hatalı yere git (halka); duvar hacmi formülle */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSample()');
  for(let i=0;i<120;i++){await wait(1000);if(+ev('doc.entities.length')>150&&!ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&/hazırlanıyor/.test(m.textContent)})()`))break;}
  await wait(3000);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}const w=doc.entities.find(e=>e.ar&&e.ar.k==='duvar'&&(e.ar.ac||[]).some(o=>o.k==='kapi'));const ac=w.ar.ac.find(o=>o.k==='kapi');
    const v0=okVol(w),w0=ac.w,h0=ac.h;ac.w=70;wallRebuild(w);const v1=okVol(w);
    const A=archCheck(w.kat),it=A.find(a=>a.ok===false&&a.e===w&&/kapı/.test(a.msg));
    let r='önce '+w0+'×'+h0+' v0 '+v0.toFixed(1)+' · 70 cm v1 '+v1.toFixed(1)+' fark '+(v1-v0).toFixed(1)+' beklenen '+(stCm(w0-70)*stCm(h0)*w.wa.t).toFixed(1)+' · madde '+(it?it.msg.slice(0,120)+' at '+JSON.stringify(it.at&&it.at.map(Math.round))+' fix '+(it.fix&&it.fix.label):'YOK');
    showCheck();const md=document.querySelector('#modal');const fb=[...md.querySelectorAll('[data-f]')];r+=' · Düzelt düğmesi '+fb.length;
    const ab=[...md.querySelectorAll('[data-a]')].find(b=>{const a=A[+b.dataset.a];return a&&a.at;});
    const fbt=fb.find(b=>A[+b.dataset.f]&&A[+b.dataset.f].e===w);if(fbt)fbt.click();const v2=okVol(w);r+=' · sonra '+ac.w+'×'+ac.h+' v2 '+v2.toFixed(1)+' fark(v2-v1) '+(v2-v1).toFixed(1)+' beklenen '+(-stCm(ac.w-70)*stCm(ac.h)*w.wa.t+ -stCm(70)*stCm(ac.h-h0)*w.wa.t).toFixed(1);
    const A2=archCheck(w.kat);r+=' · yeniden: '+A2.filter(a=>a.e===w&&/kapı/.test(a.msg)).map(a=>(a.ok?'✓':'✗')+a.msg.slice(0,60)).join(' | ');
    undo();r+=' · geri al '+byId(w.id).ar.ac.find(o=>o.k==='kapi').w;
    const md2=document.querySelector('#modal');const ab2=[...md2.querySelectorAll('[data-a]')];let ok=0;try{showCheck();const m3=document.querySelector('#modal');const A3=archCheck(null);const b3=[...m3.querySelectorAll('[data-a]')].find(b=>A3[+b.dataset.a]&&A3[+b.dataset.a].at);if(b3){b3.click();ok=CKMK?1:0;}}catch(e){r+=' HATA '+e.message;}
    r+=' · halka '+ok+' toast '+document.querySelector('#toast').textContent.slice(0,80);return r;})()`));
  log('hatalar: '+JSON.stringify(errs));
}
