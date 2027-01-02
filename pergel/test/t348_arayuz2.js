/* arayüz 2 (24.12.2026, Uğur 'Kalan önerilere geç'): Dosya menüsü, yakalama listesi, aramada yer, kütüphane, katman klasörleri, sağ panel sekmeleri, büyük/küçük + Daha fazla, ipucu + soluk araç, sonuç kartları, favoriler */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,bad=0;const chk=(n,c,x)=>{if(c)ok++;else{bad++;log('YETMEDİ '+n+' '+(x||''));}};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());closeModal(false);wsSet('gen');closeModal(false);})()`);
  /* 12 Dosya menüsü */
  const fb=ev(`[...document.querySelectorAll('#fileBtns button:not(#railTogB)')].map(b=>b.dataset.act||'dosya').join(',')`);log('üst çubuk: '+fb);chk('üstte Yazdır/Kapat yok',fb==='dosya,new,open,save,dxf');
  chk('Ayarlar üstte',ev(`!!document.querySelector('#topMore [data-act=settings]')`));
  const fm=ev(`(()=>{document.querySelector('#fileBtns .fmenu').click();const m=document.querySelector('#popm');const t=m?[...m.querySelectorAll('.pi span')].map(s=>s.textContent).join('|'):'';return t;})()`);log('Dosya menüsü: '+fm);chk('menüde Yazdır ve Kapat',/Yazdır/.test(fm)&&/Kapat/.test(fm)&&/Ayarlar/.test(fm));
  chk('Esc menüyü kapatır',ev(`(()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return !document.querySelector('#popm');})()`));
  chk('menüden Ayarlar açılır',ev(`(()=>{document.querySelector('#fileBtns .fmenu').click();const b=[...document.querySelectorAll('#popm .pi')].find(x=>/Ayarlar/.test(x.textContent));b.click();const o=document.querySelector('#modal').classList.contains('on');closeModal(false);return o;})()`));
  /* 13 yakalama listesi */
  const sp=ev(`(()=>{document.querySelector('#status [data-snp]').click();const m=document.querySelector('#popm');const n=m?m.querySelectorAll('input[type=checkbox]').length:0;const c=m&&m.querySelector('input[data-pi]');const v0=S.sn.slice();if(c){c.click();}const ch=JSON.stringify(v0)!==JSON.stringify(S.sn);if(c)c.click();popClose();return n+' '+ch+' '+(JSON.stringify(v0)===JSON.stringify(S.sn));})()`);log('yakalama listesi: '+sp);chk('13 tür + 1 seçenek, tık değiştirir, geri alınır',sp==='14 true true');
  chk('durum düğmelerinde simge (Izgara, Yakala, Dik, Kutupsal, İzleme)',ev(`document.querySelectorAll('#status button.cell[data-tg] svg').length`)===5);
  /* 10 aramada yer + parlama */
  const pl=ev(`(()=>{showPal();const i=document.querySelector('#palIn');i.value='kolon';i.oninput();const li=document.querySelector('#palL li');const r=li?li.textContent:'';document.querySelector('#pal').classList.remove('on');document.querySelector('#pal').innerHTML='';return r;})()`);log('arama: '+pl);chk('arama yeri yazar',/İnşaat › Taşıyıcı › Düşey/.test(pl));
  ev(`(()=>{wsSet('ins');closeModal(false);railTab('gDraw');setTool('kolon');setTool(null);railFlash('kolon');})()`);chk('parlama',ev(`!!document.querySelector('#rail [data-tool=kolon].stpHi')`));
  /* 9 kütüphane */
  const lb=ev(`[...document.querySelectorAll('#lib .chip')].length+' '+document.querySelectorAll('#lib [data-lib]').length+' '+!!document.querySelector('#lib [data-lib=tree]')`);log('İnşaat kütüphanesi: '+lb);chk('İnşaat kütüphanesi kesitler, peyzaj yok',/^2\d /.test(lb)&&/false$/.test(lb));
  chk('kesit çipi aracı o kesitle açar',ev(`(()=>{document.querySelector('#lib [data-lks="kiris|40/60"]').click();const v=document.querySelector('#stKs')&&document.querySelector('#stKs').value;const t=tool&&tool.name;setTool(null);return t+' '+v;})()`)==='kiris 40/60');
  chk('Genel kütüphane peyzaj',ev(`(()=>{wsSet('gen');return !!document.querySelector('#lib [data-lib=tree]')&&!document.querySelector('#lib .chip');})()`));
  /* 15 soluk araç + ipucu */
  ev(`(()=>{wsSet('ins');closeModal(false);loadDoc(newDoc());closeModal(false);wsSet('ins');closeModal(false);toolDim();})()`);
  chk('boş çizimde Analiz soluk',ev(`document.querySelector('#rail [data-tool=analiz]').classList.contains('dim')`));
  chk('soluk araca tık neden yazar, pencere açmaz',ev(`(()=>{document.querySelector('#rail [data-tool=analiz]').click();return !document.querySelector('#modal').classList.contains('on')&&/bina kur/.test(document.querySelector('#toast').textContent);})()`));
  const tt=ev(`(()=>{ttShow(document.querySelector('#rail [data-tool=kolon]'));const d=document.querySelector('#ttip');const r=d.hidden?'':d.textContent;ttHide();return r;})()`);log('ipucu: '+tt.slice(0,160));chk('ipucu adı, yeri ve adımları',/Kolon/.test(tt)&&/Taşıyıcı/.test(tt)&&/aks/i.test(tt));
  chk('rail düğmesinde title yok (çift ipucu yok)',ev(`!document.querySelector('#rail .rg [data-tool=kolon]').title||document.querySelector('#rrec [data-tool]')&&document.querySelector('#rrec [data-tool]').title`));
  /* 6 büyük/küçük + daha fazla */
  const rm=ev(`(()=>{railTab('gEdit');const p=document.querySelector('#rail .rg[data-g=gEdit]');const sm=p.querySelectorAll('.tool.sm').length,big=p.querySelectorAll('.tool:not(.sm)').length,mo=p.querySelector('.rmore'),vis=getComputedStyle(mo).display;p.querySelector('.rmoreB').click();const vis2=getComputedStyle(mo).display;railTab('gDraw');railTab('gEdit');const vis3=getComputedStyle(mo).display;p.querySelector('.rpin').click();railTab('gDraw');railTab('gEdit');const vis4=getComputedStyle(mo).display;p.querySelector('.rpin').click();return [big,sm,vis,vis2,vis3,vis4].join(' ');})()`);
  log('Düzenle sekmesi büyük/küçük/daha fazla: '+rm);const mobW=ev(`innerWidth<=820`);chk(mobW?'telefon genişliğinde (≤820 px) tüm araçlar açık, Daha fazla düğmesi yok':'daha fazla kapalı → açık → sekme değişince kapanır → iğneyle açık kalır',mobW?/( contents){4}$/.test(rm):/ none grid none grid$/.test(rm));
  chk('her araç şeritte bir kez',ev(`(()=>{const all=TOOLS.flatMap(q=>q[1]);const dom=[...document.querySelectorAll('#rail .rg .tool')].map(b=>b.dataset.tool);return all.every(t=>dom.filter(x=>x===t).length===1);})()`));
  /* 7 sağ panel sekmeleri + 8 katman klasörleri (örnek bina) */
  await wait(300);ev(`(()=>{closeModal(false);loadDoc(newDoc());closeModal(false);insSample();})()`);for(let i=0;i<150;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
  await wait(800);
  const card=ev(`(()=>{const b=document.querySelector('#modal .body');return b?[b.querySelectorAll('.sc').length,b.querySelectorAll('.scr li').length,!!b.querySelector('details.sdt'),!!b.querySelector(':scope>p[style*="e67e22"]')].join(' '):'';})()`);log('örnek sonuç kartı: '+card);chk('kartlar + satır + ayrıntı + uyarı açıkta',card==='4 1 true true');
  ev(`closeModal(false)`);await wait(300);
  const ly=ev(`(()=>{sideTab('lay',true);uiLayers();return doc.layers.length+' katman, klasör '+[...document.querySelectorAll('#layers .lyf')].map(f=>f.dataset.g+':'+f.querySelector('small').textContent).join(',');})()`);log(ly);
  chk('katmanlar klasörlerde',/klasör tas:\d+.*tem:\d+.*mim:\d+/.test(ly));
  chk('her katman bir kez',ev(`document.querySelectorAll('#layers .layer').length===doc.layers.length`));
  chk('klasör kapanır',ev(`(()=>{document.querySelector('#layers .lyf[data-g=tas] .lyfT').click();const h=document.querySelector('#layers .lyf[data-g=tas]').nextElementSibling.hidden;document.querySelector('#layers .lyf[data-g=tas] .lyfT').click();return h&&!document.querySelector('#layers .lyf[data-g=tas]').nextElementSibling.hidden;})()`));
  chk('klasör gözü hepsini gizler, geri alınır',ev(`(()=>{const ids=[...document.querySelector('#layers .lyf[data-g=tem]').nextElementSibling.querySelectorAll('.layer')].map(r=>+r.dataset.id);document.querySelector('#layers .lyf[data-g=tem] [data-a=fon]').click();const off=ids.every(i=>!doc.layers.find(l=>l.id===i).on);undo();const on=ids.every(i=>doc.layers.find(l=>l.id===i).on);return off&&on;})()`));
  const st=ev(`(()=>{const r=[];r.push(document.querySelector('#side .sec.on').dataset.st);const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();r.push(document.querySelector('#side .sec.on[data-st]').dataset.st);sel.clear();selChanged();uiProps();r.push(document.querySelector('#side .sec.on[data-st]').dataset.st);return r.join('>');})()`);log('sağ panel: '+st);chk('seçimde Özellikler, bırakınca Katmanlar',st==='lay>props>lay');
  chk('Kütüphane sekmesinde Diğer de var',ev(`(()=>{sideTab('lib',true);const r=[...document.querySelectorAll('#side .sec.on')].length;sideTab('lay',true);return r;})()`)===2);
  /* 11 favoriler */
  const fv=ev(`(()=>{favOpen(500,400);const n=document.querySelectorAll('#favBar [data-fv]').length;const t=[...document.querySelectorAll('#favBar [data-fv]')].map(b=>b.dataset.fv).slice(0,3).join(',');document.querySelector('#favBar [data-fv=duvar]').click();const tn=tool&&tool.name;setTool(null);return n+' '+t+' '+tn+' '+!document.querySelector('#favBar');})()`);log('favoriler: '+fv);chk('İnşaat favorileri, tık aracı açar',fv==='12 kolon,kiris,perde duvar true');
  chk('Shift+Boşluk açar, Esc kapatır',ev(`(()=>{document.body.dispatchEvent(new KeyboardEvent('keydown',{key:' ',shiftKey:true,bubbles:true}));const a=!!document.querySelector('#favBar');document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return a&&!document.querySelector('#favBar');})()`));
  chk('favori düzenle 12 sınırı ve kayıt',ev(`(()=>{favEdit();const C=[...document.querySelectorAll('#modal [data-fe]')];C.filter(c=>c.checked)[0].click();const t=C.find(c=>!c.checked&&c.dataset.fe==='aks');t.click();const n=document.querySelectorAll('#modal [data-fe]:checked').length;const x=C.find(c=>!c.checked);x.click();const n2=document.querySelectorAll('#modal [data-fe]:checked').length;[...document.querySelectorAll('#modal .acts .btn')].find(b=>b.classList.contains('pri')).click();const L2=favList();S.fav={};saveSet();return n+' '+n2+' '+L2.includes('aks');})()`)==='12 12 true');
  /* ctx menüsünde favoriler */
  chk('sağ tık menüsünde Favori araçlar',ev(`(()=>{const v=viewEl.getBoundingClientRect();/* boş yere sağ tık: köşelerden nesnesiz olanı */for(const [x,y] of [[20,20],[v.width-20,20],[20,v.height-20],[v.width-20,v.height-20]]){ctxOpen(x,y,true);const t=document.querySelector('#ctx').textContent;ctxClose();if(/Favori araçlar/.test(t))return true;}return false;})()`));
  /* EN */
  ev(`(()=>{S.lang='en';buildStatic();})()`);await wait(300);
  const en=ev(`(()=>{const tx=[...document.querySelectorAll('#sideTabs button,#fileBtns .fmenu span,#rail .rmoreB span')].map(b=>b.textContent);const o=[...document.querySelectorAll('#sideTabs button')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent);return tx.slice(0,6).join('|')+' taşan:'+o.join(',');})()`);log('EN: '+en);chk('EN sekmeler taşmıyor',/taşan:$/.test(en));
  ev(`(()=>{S.lang='tr';buildStatic();})()`);
  chk('hata yok',!errs.length,errs.join(' / '));
  log((bad?'KALDI ':'TAMAM ')+ok+'/'+(ok+bad));
}
