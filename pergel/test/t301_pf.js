/* tesisat paftaları: plan (sıhhi + elektrik) yazıları, kolon şemaları; sheetSVG çizer; şema kolon sayısı = düşey grup sayısı, elektrik TP kutusu = bölüm sayısı; pafta penceresi, EN, telefon */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm,ui)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const B=bldDoc(),K=B.k.slice().sort((a,b)=>a.kot-b.kot).find(k=>k.kot>=0)||B.k[0];const n0=(doc.sheets||[]).length,t0=performance.now();
      pfMake({kat:K.id,kal:false,ap:false,tem:false,mer:false,det:false,tsu:true,tel:true,tsc:true,sc:'50',pa:'A3'});const dt=performance.now()-t0;const SH=(doc.sheets||[]).slice(n0);const c=ucm();
      const out=[],t1=performance.now(),PG=setPages(false),dtp=performance.now()-t1;out.push('tüm pafta çizimi '+Math.round(dtp)+' ms');for(const s of SH){const pg=PG.find(q=>q.sh===s);const svg=pg&&!/ssEmptySh|boş/.test(pg.den||'')?pg.svg:null;const nT=svg?(svg.match(/<text/g)||[]).length:0,nP=svg?(svg.match(/<path|<line|<polyline/g)||[]).length:0;out.push(s.t+' svg '+(svg?Math.round(svg.length/1000)+'k':'YOK')+' yazı '+nT+' çizgi '+nP+' ölçek '+(pg&&pg.den)+' '+s.o.paper);}
      /* şema denetimi */
      const sc=k=>{const A=schEnts(k)[0];return A?A:null;};const su=sc('su'),pi=sc('pis'),el=sc('el');
      const vg=k=>{const G=new Set();for(const e of doc.entities){const t=e.tes;if(!t||!t.a||(k==='su'?t.k!=='su':t.k!=='pis'))continue;if(Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])>1*c)continue;const n=t.k==='su'?t.n:'p';G.add(n+'|'+Math.round(t.a[0]/(10*c))+','+Math.round(t.a[1]/(10*c)));}return G.size;};
      const tit=(A,re)=>A?A.txt.filter(t=>re.test(t.text)).length:0;const RE=doc.tes&&doc.tes.el&&doc.tes.el.res;
      const lb=doc.entities.filter(e=>e.klk==='tsu'||e.klk==='tel');
      return 'pafta '+SH.length+' ('+Math.round(dt)+' ms) · '+out.join(' | ')+' · şema su kolon '+tit(su,/^S[SC]-/)+' (düşey grup '+vg('su')+', 80 cm altı süzülür) · pis kolon '+tit(pi,/^PS-/)+' (düşey grup '+vg('pis')+') · el TP '+tit(el,/^(TP|SB)$/)+' (bölüm '+(RE?RE.nu:0)+(bldDoc().tek?', müstakil: ana pano bölümü kutusuz':'')+') · yazı '+lb.length+' (su '+lb.filter(e=>e.klk==='tsu').length+', el '+lb.filter(e=>e.klk==='tel').length+') · örnek yazılar '+lb.slice(0,8).map(e=>e.text).join(' / ');})()`));
    if(ui){log('pencere: '+ev(`(()=>{showPafta();const t=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ');closeModal(false);S.lang='en';showPafta();const t2=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ');closeModal(false);S.lang='tr';return t.slice(0,400)+' || EN '+t2.slice(0,400);})()`));
      log('tekrar + geri al: '+ev(`(()=>{const B=bldDoc(),K=B.k.slice().sort((a,b)=>a.kot-b.kot).find(k=>k.kot>=0);const n1=doc.entities.filter(e=>e.klk==='tsu'||e.klk==='tel').length,s1=doc.sheets.length;pfMake({kat:K.id,tsu:true,tel:true,tsc:true,sc:'50',pa:'A3'});const n2=doc.entities.filter(e=>e.klk==='tsu'||e.klk==='tel').length,s2=doc.sheets.length;undo();return 'yazı '+n1+'→'+n2+' pafta '+s1+'→'+s2+' geri al pafta '+doc.sheets.length;})()`));
      W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
      log('telefon: '+ev(`(()=>{showPafta();const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');const r='dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth;closeModal(false);return r;})()`));
      W.frameElement.style.width='';W.frameElement.style.height='';await wait(800);}};
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev',1);
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
