/* t404: internetsiz açılış dosyası (pergel/sw.js): kurulur ve etkinleşir, sürüm sayfanınkiyle aynı, sayfa ve kitaplık önbellekte,
   eski sürümün önbelleği etkinleşince silinir (eski internetsiz kopyası olan tarayıcı yeni sürüme geçer). Canlı sayfada (github.io) çalıştır. */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const ver=ev(`(()=>{const m=document.querySelector('meta[name=surum]');return m?m.content:'';})()`);log('sayfa sürümü '+ver);
  const src=await (await fetch('../sw.js',{cache:'no-store'})).text();
  chk(!/^(<<<<<<<|=======|>>>>>>>)/m.test(src),'sw.js içinde birleştirme işareti yok');
  let parsed=true;try{new Function(src);}catch(e){parsed=false;log('   '+e);}chk(parsed,'sw.js betiği çözümleniyor');
  chk(src.indexOf("var V = 'pg-"+ver+"'")>=0,'sw.js sürümü sayfanın sürümüyle aynı (pg-'+ver+')');
  if(!('serviceWorker' in navigator)){chk(false,'tarayıcıda internetsiz açılış yok');log('SONUÇ '+ok+'/'+(ok+bad));return;}
  /* eski sürümün önbelleği: önceki internetsiz kopya gibi */
  const old='pg-20261226-1707';const oc=await caches.open(old);await oc.put(new URL('../index.html',location.href).href,new Response('eski'));
  const reg=await navigator.serviceWorker.register('../sw.js',{scope:'../'});await reg.update().catch(()=>{});
  let st='';for(let i=0;i<240;i++){const w=reg.active||reg.waiting||reg.installing;st=w?w.state:'';if(reg.active&&reg.active.state==='activated'&&reg.active.scriptURL.endsWith('/pergel/sw.js')&&!reg.installing&&!reg.waiting)break;await wait(250);}
  chk(reg.active&&reg.active.state==='activated','internetsiz açılış kuruldu ve etkin ('+st+', '+(reg.active&&reg.active.scriptURL)+')');
  await wait(1500);const ks=await caches.keys();log('önbellekler '+JSON.stringify(ks));
  chk(ks.includes('pg-'+ver),'yeni sürümün önbelleği var');chk(!ks.includes(old),'eski sürümün önbelleği silindi (eski kopya yeni sürüme geçti)');
  const c=await caches.open('pg-'+ver);const ix=await c.match(new URL('../index.html',location.href).href,{ignoreSearch:true});const tx=ix?await ix.text():'';
  chk(tx.indexOf('content="'+ver+'"')>=0,'önbellekteki sayfa yeni sürüm ('+tx.length+' karakter)');
  const lib=await caches.open('pg-lib');const lk=await lib.keys();const c2=await c.keys();log('kitaplık önbelleği '+lk.length+', sayfa önbelleği '+c2.length+' dosya');
  chk(c2.length>=5,'sayfa dosyaları önbellekte ('+c2.length+')');
  log('SONUÇ '+ok+'/'+(ok+bad));}
