/* arayüz 3: renkli simgeler + yer: çizim alanı payı, sağ panel şerit/açılır/iğne, adım çubuğu aynı satırda, renk ayarı simgeye geçer, koyu tema açık renk */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'YETMEDİ ')+a+(x!==undefined?' '+x:''));};
  W.frameElement.style.width='1920px';W.frameElement.style.height='1080px';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;delete S.sidePin;sideMinSync();loadDoc(newDoc());closeModal(false);insSample();})()`);
  for(let i=0;i<150;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
  await wait(1000);ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}katBar();stpBar();railTab('gTas');sel.clear();selChanged();uiProps();})()`);await wait(1200);
  const R=s=>ev(`(()=>{const b=document.querySelector('${s}').getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)];})()`);
  const v=R('#view');const pay=Math.round(100*v[2]*v[3]/(1920*1080));chk('çizim alanı ≥ %75 (önce %64)',pay>=75,pay+'%');
  chk('sağ panel şerit 40',R('#side')[2]===40);
  chk('üst çubuk ≤ 40, alt ≤ 78',R('header')[3]<=40&&R('#foot')[3]<=78,R('header')[3]+' / '+R('#foot')[3]);
  const k=R('#katBar'),p=R('#stpBar');chk('adım çubuğu kat çubuğuyla aynı satırda',Math.abs((p[1]+p[3]/2)-(k[1]+k[3]/2))<=3&&p[0]>k[0]+k[2],JSON.stringify([k,p]));
  /* renkler */
  const col=t=>ev(`getComputedStyle(document.querySelector('#rail [data-tool="${t}"] svg.i')).color`);
  const hx=c=>'#'+c.match(/\d+/g).slice(0,3).map(x=>(+x).toString(16).padStart(2,'0')).join('');
  chk('kolon simgesi = kolon rengi',hx(col('kolon'))===ev(`tcAdj(insCol('kolon'),0)`),hx(col('kolon')));
  chk('kiriş simgesi = kiriş rengi',hx(col('kiris'))===ev(`tcAdj(insCol('kiris'),0)`));
  chk('döşeme (soluk) açık temada koyulaşır',ev(`tcLum(tcAdj(insCol('doseme'),0))<=.3`));
  chk('farklı araçlar farklı renk',new Set(['kolon','kiris','perde','doseme','temel'].map(col)).size===5);
  ev(`(()=>{(S.insCol=S.insCol||{}).kolon='#00aa55';tcCss();})()`);await wait(200);
  chk('renk ayarı simgeye geçer',hx(col('kolon'))===ev(`tcAdj('#00aa55',0)`));ev(`(()=>{delete S.insCol.kolon;tcCss();})()`);
  ev(`document.documentElement.dataset.theme='dark'`);await wait(200);
  chk('koyu temada simge açılır',ev(`tcLum(tcAdj(insCol('kolon'),1))>tcLum(tcAdj(insCol('kolon'),0))`)&&hx(col('kolon'))===ev(`tcAdj(insCol('kolon'),1)`));
  ev(`document.documentElement.dataset.theme='light'`);
  chk('tüm şerit araçları renkli',ev(`[...document.querySelectorAll('#rail [data-tool]')].every(b=>getComputedStyle(b).getPropertyValue('--tc').trim())`));
  /* sağ panel: seçimde çizimin üstünde açılır, çizim kaymaz */
  const v0=R('#view');ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();})()`);await wait(400);
  chk('seçimde panel açılır (Özellikler)',ev(`document.body.classList.contains('sideFly')&&document.querySelector('#props').offsetParent!==null&&SIDET==='props'`));
  chk('çizim alanı kaymaz',JSON.stringify(R('#view'))===JSON.stringify(v0));
  ev(`(()=>{sel.clear();selChanged();uiProps();})()`);await wait(300);
  chk('seçim kalkınca kapanır',ev(`!document.body.classList.contains('sideFly')&&document.body.classList.contains('sideMin')`));
  ev(`document.querySelector('#sideTabs [data-stb=lay]').click()`);await wait(300);
  chk('şeritte simgeye basınca açılır + iğnelenir',ev(`S.sidePin===true&&!document.body.classList.contains('sideMin')&&SIDET==='lay'`)&&R('#side')[2]===252);
  ev(`document.querySelector('#sideTabs .stc').click()`);await wait(300);
  chk('daralt düğmesi',ev(`!S.sidePin&&document.body.classList.contains('sideMin')`));
  ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();})()`);await wait(300);
  ev(`document.querySelector('#sideTabs .stc').click()`);await wait(300);
  chk('seçim varken daralt → kapalı kalır',ev(`!document.body.classList.contains('sideFly')`));
  ev(`(()=>{sel.clear();selChanged();uiProps();})()`);
  chk('Varsayılana dön sidePin siler',/delete S\.sidePin/.test(ev(`document.documentElement.innerHTML`).slice(0,2e7)));
  log('hatalar: '+JSON.stringify(ev('(window.__errs||[]).slice(0,5)')));log((ok===n?'TAMAM ':'SONUÇ ')+ok+'/'+n);}
