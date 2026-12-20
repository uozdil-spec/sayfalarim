/* tesisat metrajı: örnek binalar — boru boyu geometriden, ek parçalar bağımsız düğüm sayımından, kat sütunları toplamı = toplam, elektrik sayıları sonuçla, ekran */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm,ui)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const u=um();const T=doc.entities.filter(e=>tesQEnt(e)&&layerOn(e));const R=tesRows(T),g=k=>R.filter(r=>r.type.includes(k)),sn=(a,f)=>a.reduce((s,r)=>s+r[f],0);
      const P=doc.entities.filter(e=>e.tes&&e.tes.a),geo=P.reduce((s,e)=>s+Math.hypot(e.tes.b[0]-e.tes.a[0],e.tes.b[1]-e.tes.a[1],e.tes.b[2]-e.tes.a[2])*u,0);
      const pipeRows=R.filter(r=>/PP-R|PVC/.test(r.type)),lenRows=sn(pipeRows,'len'),nRows=sn(pipeRows,'n');
      /* su sonucu ile: res.len (k/s + Ø) */
      const RS=doc.tes&&doc.tes.su&&doc.tes.su.res,RP=doc.tes&&doc.tes.pis&&doc.tes.pis.res;let dRes=0;if(RS)for(const k in RS.len){const nn=k[0],od=k.slice(1),r=R.find(r=>r.type.includes(nn==='k'?'(soğuk)':'(sıcak)')&&r.type.includes('Ø'+od+' '));dRes=Math.max(dRes,Math.abs((r?r.len:0)-RS.len[k]));}
      if(RP)for(const k in RP.len){const v=k[0]==='v',od=k.slice(1),r=R.find(r=>r.type.startsWith(v?'PVC havalandırma':'PVC pis su')&&r.type.includes('Ø'+od+' '));dRes=Math.max(dRes,Math.abs((r?r.len:0)-RP.len[k]));}
      /* bağımsız düğüm sayımı: uç anahtarı 1 mm'ye yuvarlanmış, ağ ayrı */
      const M=new Map();for(const e of P){const t=e.tes,net=t.k==='su'?t.n:t.vent?'v':'p';for(const [p,q] of [[t.a,t.b],[t.b,t.a]]){const k=net+'|'+p.map(v=>Math.round(v*10)).join(',');if(!M.has(k))M.set(k,[]);const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],L=Math.hypot(...d);M.get(k).push({od:t.od,d:d.map(v=>v/L)});}}
      let end=0,bend=0,red=0,tee=0,sdeg=0;for(const E of M.values()){sdeg+=E.length;if(E.length===1)end++;else if(E.length===2){const dt=E[0].d[0]*E[1].d[0]+E[0].d[1]*E[1].d[1]+E[0].d[2]*E[1].d[2];if(dt>-Math.cos(5*Math.PI/180))bend++;if(E[0].od!==E[1].od)red++;}else tee+=E.length-2;}
      const fEnd=sn(R.filter(r=>/uç bağlantısı|şapkası/i.test(r.type)),'n'),fBend=sn(g('Dirsek'),'n'),fRed=sn(g('İndirgeme'),'n'),fTee=sn(R.filter(r=>/^T parçası|^Çatal/.test(r.type)),'n');
      /* kat sütunları toplamı = toplam */
      const ks=bldDoc().k;let kBad=0;const kEx=[];const per=ks.map(k=>tesRows(T.filter(e=>e.kat===k.id)));const noK=tesRows(T.filter(e=>!ks.some(k=>k.id===e.kat)));for(const r of R){let n=0,l=0;for(const Pk of per.concat([noK])){const x=Pk.find(y=>y.type===r.type);if(x){n+=x.n;l+=x.len;}}if(Math.abs(n-r.n)>1e-9||Math.abs(l-r.len)>1e-6){kBad++;kEx.push(r.type+' '+n+'/'+r.n+' '+l.toFixed(3)+'/'+r.len.toFixed(3));}}
      /* elektrik */
      const RE=doc.tes&&doc.tes.el&&doc.tes.el.res,E=doc.entities.filter(e=>e.el&&e.el.k==='linye'&&e.t==='poly'),cabE=E.concat(doc.entities.filter(e=>e.el&&(e.el.k==='kolon'||e.el.k==='ana')&&e.t==='poly')).reduce((s,e)=>{let L=0;for(let i=1;i<e.pts.length;i++)L+=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1],e.pts[i][2]-e.pts[i-1][2]);return s+L*u;},0);
      const cabR=sn(R.filter(r=>/kablosu|Kolon hattı|bağlantı hattı/.test(r.type)),'len'),mcbL=sn(R.filter(r=>/\\(linye\\)/.test(r.type)),'n'),lamp=sn(g('Aydınlatma sortisi'),'n'),prz=sn(g('Priz sortisi'),'n'),oz=sn(g('Özel hat priz'),'n'),sw=sn(R.filter(r=>r.type==='Anahtar'),'n'),met=sn(g('Elektrik sayacı'),'n');
      const nlRes=RE?RE.nl:0,nu=RE?RE.nu:0,gen=E.some(e=>e.el.u==='G');
      return 'satır '+R.length+' · boru boyu satırlar '+lenRows.toFixed(3)+' geometri '+geo.toFixed(3)+' fark '+Math.abs(lenRows-geo).toExponential(1)+' · boru adedi '+nRows+'/'+P.length+' · sonuç tablosuyla en büyük fark '+dRes.toExponential(1)+' m · ek parça uç '+fEnd+'/'+end+' dirsek '+fBend+'/'+bend+' indirgeme '+fRed+'/'+red+' T '+fTee+'/'+tee+' · Σderece '+sdeg+' = 2×boru '+(2*P.length)+' · kat sütunu ≠ toplam satır '+kBad+(kEx.length?' ['+kEx.slice(0,4).join('; ')+']':'')+' · kablo satırlar '+cabR.toFixed(3)+' geometri '+cabE.toFixed(3)+' · linye sigortası '+mcbL+' / sonuç linye '+nlRes+' · lamba '+lamp+'/'+(RE?RE.nL:0)+' priz '+prz+'/'+(RE?RE.nP:0)+' özel '+oz+'/'+(RE?RE.nO:0)+' anahtar '+sw+'/'+(RE?RE.nA:0)+' · sayaç '+met+' (bölüm '+nu+(gen?' + ortak':'')+(bldDoc().tek?', müstakil: 1 beklenir':'')+')'+' · örnek: '+R.slice(0,60).map(r=>r.type+' '+r.n+(r.len?' '+r.len.toFixed(2)+'m':'')).join(' | ').slice(0,900);})()`));
    if(ui){log('ekran: '+ev(`(()=>{showInsQ();const t=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ');const i=t.indexOf('PP-R');const o=i<0?'YOK':t.slice(i,i+300);closeModal(false);showTakeoff();const t2=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ');const j=t2.indexOf('Tesisat');const o2=j<0?'YOK':t2.slice(j,j+300);closeModal(false);S.lang='en';showInsQ();const t3=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' ');const k=t3.indexOf('PP-R');const o3=k<0?'YOK':t3.slice(k,k+200);closeModal(false);S.lang='tr';return o+' || '+o2+' || EN '+o3;})()`));
      W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
      log('telefon: '+ev(`(()=>{showInsQ();const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');const r='dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth;closeModal(false);return r;})()`));
      W.frameElement.style.width='';W.frameElement.style.height='';await wait(800);}};
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev',1);
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
