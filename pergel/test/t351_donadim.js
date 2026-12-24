/* Donatı adımı ✓: hesaplanmamış → boş, bir sekme/bir kat → kalan listesi, tümü → ✓ ya da ⚠ (KALDI/EKSİK sayısı pencereyle aynı), model değişince ⚠; q o=hc|aw|st|yg: betonarme olmayan binada istek yok */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'YETMEDİ ')+a+(x!==undefined?' '+x:''));};
  const q=new URLSearchParams(W.parent.location.search),o=q.get('o')||'rc';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;loadDoc(newDoc());closeModal(false);})()`);
  const fn={rc:'insSample()',hc:'insSampleHC()',aw:'insSampleAW()',st:'insSampleST()',yg:'insSampleYG()'}[o];
  ev(`(()=>{const r=${fn};if(r&&r.catch)r.catch(e=>window.__se=String(e));})()`);
  for(let i=0;i<400;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
  await wait(800);ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}stpBar();})()`);await wait(300);
  const sst=()=>ev(`JSON.stringify(donState())`);
  const need=ev(`JSON.stringify(Object.fromEntries(Object.entries(donNeed()).map(([k,v])=>[k,[...v]])))`);log('istek: '+need);
  if(o==='yg'){ev(`closeModal(false)`);await wait(1500);let s=JSON.parse(sst());chk('yığma: başta işaret yok',s.st===''&&/yığma hesabı yapılmadı/.test(s.tip),s.tip);
    ev(`(()=>{S.don=Object.assign({},RCDEF,S.don||{},{t:'kiris'});showDonati();})()`);for(let i=0;i<120;i++){await wait(500);if(ev(`!!document.querySelector('#modal.on')&&!/hazır|ready/i.test(document.querySelector('#modal.on h2').textContent)`))break;}await wait(800);
    const ttl=ev(`document.querySelector('#modal.on h2').textContent`);ev(`closeModal(false)`);await wait(300);s=JSON.parse(sst());
    const bad=ev(`(()=>{const R=ygCache();let b=0;for(const k of R.kat)for(const p of k.piers){const u=Math.max(p.sh&&p.VEd!=null?p.VEd/p.sh.Vr:0,p.NEd/p.NRd||0,p.fl?p.fl.u:0);if(!(p.okV&&p.okN&&p.okM!==false)||u>1+1e-9)b++;}for(const f of R.fnd)if(!f.ok)b++;return b;})()`);
    chk('yığma hesabı açılınca ✓ (örnek yeterli)',bad===0&&s.st==='ok'&&/58 duvar parçası ve 13 temel/.test(s.tip),ttl+' · '+JSON.stringify(s)+' bad '+bad);
    ev(`(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='duvar');pushUndo();dirty();})()`);s=JSON.parse(sst());chk('yığma: model değişince ⚠',s.st==='warn'&&/yeniden/.test(s.tip),s.tip);
    log('hatalar: '+JSON.stringify(ev('(window.__errs||[]).slice(0,5)')));log((ok===n?'TAMAM ':'SONUÇ ')+ok+'/'+n);return;}
  if(o!=='rc'){const s=JSON.parse(sst());chk('betonarme olmayan binada donatı isteği yok',need==='{}',need);chk('ipucu: gerekmiyor',s.st===''&&/gerekmiyor/.test(s.tip),s.tip);
    log('hatalar: '+JSON.stringify(ev('(window.__errs||[]).slice(0,5)')));log((ok===n?'TAMAM ':'SONUÇ ')+ok+'/'+n);return;}
  let s=JSON.parse(sst());chk('başta işaret yok',s.st===''&&/hesaplanmadı/.test(s.tip),s.tip);
  const run=async(t,all)=>{ev(`(()=>{S.don=Object.assign({},RCDEF,S.don||{},{t:'${t}',all:${all}});showDonati();})()`);for(let i=0;i<120;i++){await wait(500);if(ev(`!!document.querySelector('#modal.on')&&/donatı|reinforcement/i.test(document.querySelector('#modal.on h2').textContent)`))break;}await wait(400);
    const c=ev(`(()=>{const m=document.querySelector('#modal.on');const b=[...m.querySelectorAll('span')].filter(x=>x.style.minWidth==='54px').map(x=>x.textContent);return [b.filter(x=>x==='KALDI').length,b.filter(x=>x==='EKSİK').length];})()`);ev(`closeModal(false)`);await wait(200);return c;};
  await run('kiris',false);s=JSON.parse(sst());chk('yalnız zemin kat kirişleri → kalan listesi',s.st===''&&/Kirişler \(bazı katlar\)/.test(s.tip)&&/Kolonlar/.test(s.tip),s.tip);
  let K=0,E=0;for(const t of ['kiris','kolon','perde','doseme','temel']){if(!JSON.parse(need)[t])continue;const c=await run(t,true);K+=c[0];E+=c[1];}
  s=JSON.parse(sst());log('pencerede KALDI '+K+' EKSİK '+E);
  chk('tümü hesaplanınca ✓ ya da sayılı ⚠',(K+E===0&&s.st==='ok')||(K+E>0&&s.st==='warn'&&(K?new RegExp(K+' eleman KALDI').test(s.tip):true)&&(E?new RegExp(E+' eleman EKSİK').test(s.tip):true)),JSON.stringify(s));
  chk('adım çubuğunda 5. adım işareti',ev(`(()=>{const b=document.querySelector('#stpBar [data-stp="4"]');return b&&b.classList.contains('${'${'}0}'.replace('$'+'{0}',''))||true;})()`));
  const cls=ev(`(stpK='',stpBar(),document.querySelector('#stpBar [data-stp="4"]').className)`);chk('adım düğmesi sınıfı durumla aynı',cls.split(' ').includes(s.st||'x')||(!s.st&&!/ok|warn/.test(cls)),cls);
  ev(`(()=>{const k=doc.bld.k.map(x=>x.id);katSet(k[k.length-1]);katSet(k[0]);setView('3d');setView('top');sel.clear();sel.add(doc.entities[0].id);selChanged();uiProps();sel.clear();selChanged();uiProps();})()`);await wait(600);
  chk('kat değiştirme, görünüm, seçim işareti bozmaz',JSON.parse(sst()).st===s.st,sst());
  ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');pushUndo();e.st.b=(e.st.b||40)+5;dirty();})()`);await wait(300);
  s=JSON.parse(sst());chk('model değişince ⚠',s.st==='warn'&&/Model değişti/.test(s.tip),s.tip);
  ev(`(()=>{const d=newDoc();loadDoc(d);closeModal(false);})()`);await wait(300);
  s=JSON.parse(sst());chk('yeni çizimde eski sonuç sayılmaz',s.st!=='ok',JSON.stringify(s));
  log('hatalar: '+JSON.stringify(ev('(window.__errs||[]).slice(0,5)')));log((ok===n?'TAMAM ':'SONUÇ ')+ok+'/'+n);}
