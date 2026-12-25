/* 5b-3: kendi çizdiğin çelik binada tek düğmeyle birleşimler — katlar, analiz, birleşimler, çakışma 0, yeniden kurma birebir, geri al, depremsiz, ins çalışma alanı, EN */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`window.TQ={vol:e=>okVol(e)*um()**3*1e9,com:(a,b)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),occShape(b))))*um()**3*1e9;}catch(e){return -1;}},
    st:()=>doc.entities.filter(e=>e.stl),bir:()=>doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]),
    sum:a=>a.reduce((s,e)=>s+TQ.vol(e),0),
    clash:()=>{const A=TQ.st().concat(TQ.bir()),o=[];let n=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const p=A[i],q=A[j];if(p.bir&&q.bir)continue;if(!stlOvl(p,q))continue;n++;const v=TQ.com(p,q);if(v>1e-3)o.push([p.ad,q.ad,+v.toFixed(3)]);}return {cift:n,cakisma:o.slice(0,8),adet:o.length};},
    kur:()=>{stConnMine();const m=document.querySelector('#modal');const b=[...m.querySelectorAll('button')].find(x=>x.textContent.trim()===TRE('Kur','Build'));if(!b)return 'Kur YOK: '+m.textContent.slice(0,300);window.MT=m.textContent;b.click();return 'ok';}};`);
  const run=async nm=>{const t0=Date.now();const r=ev(`TQ.kur()`);if(r!=='ok'){log(nm+' '+r);return false;}
    for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&!m.hidden&&m.textContent||''})()`);if(/kuruldu|built/.test(s)&&!/kuruluyor|Building/.test(s.slice(0,60)))break;if(i>6&&!s)break;}
    log(nm+' süre '+(Date.now()-t0)+' ms · onay metni: '+ev(`MT.slice(0,420)`));log(nm+' sonuç: '+ev(`(()=>{const m=document.querySelector('#modal');const t=m.textContent;closeModal(false);return t.slice(0,600);})()`));return true;};
  /* 1) genel çalışma alanı, Çelik yapı tasarımı varsayılanı (3×6 m, 2×5 m, 2 kat 3,5 m, X çapraz) */
  log('kur: '+ev(`(()=>{loadDoc(newDoc());const n=stlBuild(Object.assign({},STL0));const y=yukDoc();Object.assign(y,{ss:'1.2',s1:'0.35',zs:'ZC',sys:'cerceve'});window.V0=TQ.sum(TQ.st());return JSON.stringify({n,ws:S.ws,kat:bldDoc().k,fl:stMineFl(stMineList()).ok,lv:stMineLv(stMineList())});})()`));
  if(!await run('1. kurma'))return;
  log('katlar ve eleman katları: '+ev(`(()=>{const B=bldDoc(),c={};for(const e of stMineList()){const k=e.stl.k+'@'+e.kat;c[k]=(c[k]||0)+1;}return JSON.stringify({k:B.k.map(k=>[k.id,k.ad,k.kot,k.h]),c,sys:yukDoc().sys});})()`));
  log('birleşimler: '+ev(`(()=>{const o={};for(const e of TQ.bir()){const k=e.bir.k,r=o[k]||(o[k]={n:0,ok:0,mx:0});r.n++;if(e.bir.ok)r.ok++;r.mx=Math.max(r.mx,+e.bir.u||0);}return JSON.stringify(o);})()`));
  log('çapraz K ve sistem: '+ev(`JSON.stringify({sys:yukDoc().sys,K:[...new Set(stMineList().filter(e=>e.stl.k==='capraz').map(e=>e.stl.ck.Kx))],r9:stMineList().filter(e=>e.stl.k==='capraz').slice(0,1).map(e=>{const o=stlUseParts(e);return o&&o.r9&&o.r9.rows?o.r9.rows.filter(r=>r.ok===false).map(r=>String(r.k).slice(0,90)):o&&o.r9;})})`));
  log('elemanlar: '+ev(`(()=>{let n=0,b=0,m=0;for(const e of stMineList()){const o=stlUseParts(e);if(!o)continue;n++;m=Math.max(m,o.u);if(o.u>1)b++;}const a=stMineList().map(e=>e.ad);return JSON.stringify({n,b,m:+m.toFixed(3),adlarTekil:new Set(a).size===a.length,ck:stMineList()[0].stl.ck.kl,P:stMineList().filter(e=>e.stl.k==='kolon').map(e=>e.stl.ck.P).slice(0,4)});})()`));
  log('çakışma (eleman + levha): '+ev(`JSON.stringify(TQ.clash())`));
  ev(`window.V1={s:TQ.sum(TQ.st()),b:TQ.sum(TQ.bir()),n:TQ.bir().length,u:TQ.bir().map(e=>e.bir.u).join(',')}`);
  /* 2) yeniden kur: birebir aynı */
  if(!await run('2. yeniden kurma'))return;
  log('yeniden kurma farkı (0 olmalı): '+ev(`JSON.stringify({ds:+(TQ.sum(TQ.st())-V1.s).toFixed(3),db:+(TQ.sum(TQ.bir())-V1.b).toFixed(3),n:TQ.bir().length-V1.n,u:TQ.bir().map(e=>e.bir.u).join(',')===V1.u})`));
  log('geri al ×1 (1. kurma sonrası): '+ev(`(()=>{undo();return JSON.stringify({ds:+(TQ.sum(TQ.st())-V1.s).toFixed(3),db:+(TQ.sum(TQ.bir())-V1.b).toFixed(3),n:TQ.bir().length-V1.n});})()`));
  log('geri al ×2 (kurmadan önce): '+ev(`(()=>{undo();return JSON.stringify({ds:+(TQ.sum(TQ.st())-V0).toFixed(3),bir:TQ.bir().length,kat:bldDoc().k.length});})()`));
  /* 3) depremsiz */
  ev(`(()=>{const y=yukDoc();y.ss='';y.s1='';})()`);
  if(!await run('3. depremsiz'))return;
  log('depremsiz birleşimler: '+ev(`(()=>{const o={};for(const e of TQ.bir()){const k=e.bir.k,r=o[k]||(o[k]={n:0,ok:0,mx:0});r.n++;if(e.bir.ok)r.ok++;r.mx=Math.max(r.mx,+e.bir.u||0);}return JSON.stringify(o);})()`));
  /* 4) başka yapı elemanı varken kat uyuşmazlığı: değiştirilmez */
  log('başka eleman varken: '+ev(`(()=>{bldDoc().k=[{id:1,ad:'Z',kot:0,h:3}];doc.entities.push({id:987654,t:'box',p:[0,0,0],sx:.1,sy:.1,sz:.1,st:{k:'kolon',b:30,h:30}});const F=stMineFl(stMineList());stConnMine();const t=document.querySelector('#modal').textContent;closeModal(false);doc.entities=doc.entities.filter(e=>e.id!==987654);return JSON.stringify({ok:F.ok,can:F.can})+' · '+t.slice(0,200);})()`));
  /* 5) inşaat çalışma alanı, sanayi yapısı (çatı kirişi + aşık atlanır) */
  log('ins + sanayi kur: '+ev(`(()=>{loadDoc(newDoc());wsSet('ins');const n=stlBuild(Object.assign({},STL0,{tur:'sanayi',L:12}));const y=yukDoc();Object.assign(y,{ss:'1.0',s1:'0.3',zs:'ZC'});return JSON.stringify({n,ws:S.ws,kat:[...new Set(TQ.st().map(e=>e.kat))]});})()`));
  log('sanayi engeli: '+ev(`(()=>{stConnMine();const t=document.querySelector('#modal').textContent;closeModal(false);return t.slice(0,260)+' · birleşim '+TQ.bir().length;})()`));
  ev(`(()=>{loadDoc(newDoc());stlBuild(Object.assign({},STL0));Object.assign(yukDoc(),{ss:'1.2',s1:'0.35',zs:'ZC'});})()`);
  log('EN: '+ev(`(()=>{S.lang='en';stConnMine();const t=document.querySelector('#modal').textContent;closeModal(false);S.lang='tr';return t.slice(0,240)+' … '+(/[ğüşıçö]/.test(t)?'TR KALDI':'ok');})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
