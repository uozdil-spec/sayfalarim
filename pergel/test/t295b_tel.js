/* detay paftası telefon görünümü: birleşim listesi ve pafta penceresi düğmeleri */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`window.TT={vol:e=>okVol(e)*um()**3*1e9,com:(a,b)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),occShape(b))))*um()**3*1e9;}catch(e){return -1;}},
    st:()=>doc.entities.filter(e=>e.stl),bir:()=>doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]),
    sum:a=>a.reduce((s,e)=>s+TT.vol(e),0),
    clash:()=>{const A=TT.st().concat(TT.bir()),o=[];let n=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const p=A[i],q=A[j];if(p.bir&&q.bir)continue;if(!stlOvl(p,q))continue;n++;const v=TT.com(p,q);if(v>1e-3)o.push([p.ad,q.ad,+v.toFixed(3)]);}return {cift:n,cakisma:o.slice(0,8),adet:o.length};},
    kur:()=>{stConnMine();const m=document.querySelector('#modal');const b=[...m.querySelectorAll('button')].find(x=>x.textContent.trim()===TRE('Kur','Build'));if(!b)return 'Kur YOK: '+m.textContent.slice(0,300);window.MT=m.textContent;b.click();return 'ok';}};`);
  const run=async nm=>{const t0=Date.now();const r=ev(`TT.kur()`);if(r!=='ok'){log(nm+' '+r);return false;}
    for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&!m.hidden&&m.textContent||''})()`);if(/kuruldu|built/.test(s)&&!/kuruluyor|Building/.test(s.slice(0,60)))break;if(i>6&&!s)break;}
    log(nm+' süre '+(Date.now()-t0)+' ms · onay metni: '+ev(`MT.slice(0,420)`));log(nm+' sonuç: '+ev(`(()=>{const m=document.querySelector('#modal');const t=m.textContent;closeModal(false);return t.slice(0,600);})()`));return true;};
  /* 1) genel çalışma alanı, Çelik yapı tasarımı varsayılanı (3×6 m, 2×5 m, 2 kat 3,5 m, X çapraz) */
  log('kur: '+ev(`(()=>{loadDoc(newDoc());const n=stlBuild(Object.assign({},STL0));const y=yukDoc();Object.assign(y,{ss:'1.2',s1:'0.35',zs:'ZC',sys:'cerceve'});window.V0=TT.sum(TT.st());return JSON.stringify({n,ws:S.ws,kat:bldDoc().k,fl:stMineFl(stMineList()).ok,lv:stMineLv(stMineList())});})()`));
  if(!await run('kurma'))return;
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  ev(`(()=>{pfDetail(false);showBirList();})()`);await wait(1500);
  log('liste düğmeleri: '+ev(`[...document.querySelectorAll('#modal button')].map(b=>b.textContent.trim()+':'+Math.round(b.getBoundingClientRect().right)).join(' | ')+' · genişlik '+innerWidth`));
  W.parent.document.title='LISTE';await wait(25000);
  ev(`(()=>{closeModal(false);const i=doc.sheets.findIndex(s=>s.o.det);showSheet(i);})()`);await wait(4000);
  log('pafta düğmeleri: '+ev(`[...document.querySelectorAll('#modal button')].map(b=>b.textContent.trim()+':'+Math.round(b.getBoundingClientRect().right)).join(' | ')`));
  W.parent.document.title='PAFTA';
}
