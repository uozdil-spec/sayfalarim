/* "Nasıl kullanılır" kartı: her araçta kart açılınca düğmeleri tıklanabilir mi (elementFromPoint), açık pencerenin altında / üstünde mi, × kapatıyor mu. q: w,h, o=rc|bos, sel=1 (bir eleman seçili: sağ panel açık) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1920',h=q.get('h')||'1080',o=q.get('o')||'rc';
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';if(q.get('shot'))W.parent.document.getElementById('out').style.display='none';
  if(q.get('th'))ev(`document.documentElement.dataset.theme='${q.get('th')}'`);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;S.howOff={};S.howHide=false;S.howOpen=true;loadDoc(newDoc());closeModal(false);})()`);
  if(o!=='bos'){ev(`(()=>{const r=insSample();if(r&&r.catch)r.catch(e=>window.__se=String(e));})()`);
    for(let i=0;i<300;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
    await wait(600);ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}})()`);}
  let tl=JSON.parse(ev(`JSON.stringify(Object.keys(HOWTO))`));if(q.get('f'))tl=q.get('f').split(',');
  const probe=`(()=>{const c=document.getElementById('howC');if(!c)return JSON.stringify({no:1});const cs=getComputedStyle(c);if(cs.display==='none')return JSON.stringify({hid:1,modal:!!document.querySelector('#modal.on')});
    const bs=[...c.querySelectorAll('button')];const bad=[];for(const b of bs){b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();if(!r.width)continue;const x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;const e=document.elementFromPoint(x,y);if(!e||!b.contains(e))bad.push(b.className+'→'+(e?(e.id||e.className||e.tagName):'yok'));
      if(r.right>innerWidth||r.bottom>innerHeight||r.left<0||r.top<0)bad.push(b.className+' ekran dışı');}
    let ov='';const m=document.querySelector('#modal.on:not(.float) .dlg');if(m){const a=c.getBoundingClientRect(),d=m.getBoundingClientRect();if(a.left<d.right-1&&d.left<a.right-1&&a.top<d.bottom-1&&d.top<a.bottom-1)ov='pencereyle üst üste';}
    return JSON.stringify({min:c.classList.contains('min'),n:bs.length,bad,ov,modal:!!document.querySelector('#modal.on')});})()`;
  let ok=0,n=0,cl=0;
  for(const t of tl){ev(`(()=>{try{closeModal(false);}catch(e){}try{setTool(null);}catch(e){}window.__er='';try{${q.get('sel')?"sel.clear();const e=doc.entities.find(x=>x.st&&x.st.k==='kolon');if(e){sel.add(e.id);selChanged();}":""}setTool('${t}');}catch(e){window.__er=String(e);}})()`);await wait(700);
    const r=JSON.parse(ev(probe));if(r.no){log('· '+t+' kart yok'+(ev('window.__er')?' ('+ev('window.__er').slice(0,60)+')':''));continue;}n++;
    if(r.hid){const y=ev(`(()=>{const b=document.querySelector('#modal .hcInD');if(!b)return 'pencerede ? düğmesi yok';const rr=b.getBoundingClientRect(),e=document.elementFromPoint((rr.left+rr.right)/2,(rr.top+rr.bottom)/2);if(!e||!b.contains(e))return '? düğmesi örtülü';e.click();return 'tık';})()`);await wait(300);
      if(y!=='tık'){r.bad=[y];r.hid=false;}else{const r2=JSON.parse(ev(probe));if(r2.hid||r2.no){r.bad=['? basınca kart açılmadı'];r.hid=false;}else{r.bad=r2.bad;r.hid=false;r.min=r2.min;r.viaQ=1;}}}
    const b=r.hid?false:(r.bad.length||r.ov);if(!b)ok++;else if(q.get('fshot')){log('İLK HATA '+t+' '+JSON.stringify(r)+' '+ev(`(()=>{const c=document.getElementById('howC'),a=c.getBoundingClientRect(),v=viewEl.getBoundingClientRect();return JSON.stringify({c:[a.left,a.top,a.width,a.height],v:[v.left,v.top,v.width,v.height],st:c.getAttribute('style'),ih:innerHeight});})()`));return;}log((b?'✗ ':'✓ ')+t+(r.modal?' [pencere açık]':'')+(r.viaQ?' pencere ekranı kaplıyor: ? düğmesiyle açıldı':'')+(r.min?' küçük':'')+(r.bad&&r.bad.length?' tıklanmıyor: '+r.bad.join(', '):'')+(r.ov?' '+r.ov:''));
    if(q.get('shot')&&tl.length===1){await wait(300);return;}
    // × ya da ? Nasıl
    if(!r.hid){const x=ev(`(()=>{const c=document.getElementById('howC');const b=c&&(c.querySelector('.hcX')||c.querySelector('.hcO'));if(!b)return 'yok';const k=b.className;const rr=b.getBoundingClientRect();const e=document.elementFromPoint((rr.left+rr.right)/2,(rr.top+rr.bottom)/2);if(e&&b.contains(e))e.click();else return 'örtülü';const c2=document.getElementById('howC');return k==='hcX'?(!c2||c2.classList.contains('min')?'kapandı':'kapanmadı'):(c2&&!c2.classList.contains('min')?'açıldı':'açılmadı');})()`);if(/kapandı|açıldı/.test(x))cl++;else log('   '+t+' × / ? sonucu: '+x);}
    if(q.get('shot')&&tl.length===1){await wait(300);return;}}
  ev(`(()=>{try{closeModal(false);}catch(e){}try{setTool(null);}catch(e){}})()`);
  log(`SONUÇ: ${ok}/${n} kart tıklanabilir, × / ? çalıştı ${cl}`);}
