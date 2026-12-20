/* detay paftası: kendi çizilen çelik binada (Birleşimleri kur) — Paftalar penceresi, tüm paftalar, taşma, ölçü = hesap, geri al, EN */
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
  /* detay paftaları: Paftalar penceresi yolu (pfMake det) + tümünü çiz, taşma, süre, geri al */
  log('paftalar: '+ev(`(()=>{const B=bldDoc(),n0=(doc.sheets||[]).length;pfMake({kat:B.ak,kal:false,ap:false,tem:false,mer:false,det:true,sc:'50',pa:'A3'});const D=doc.sheets.filter(s=>s.o.det);let t=0,over=[],emp=[],dxf=0;
      for(const sh of D){const t0=performance.now();const R=sheetSVG(sh.o);t+=performance.now()-t0;if(!R)emp.push(sh.t);else{if(R.over)over.push(sh.t.slice(0,24));dxf+=svgDxf(R.svg).length;}}
      const G=detGroups();return JSON.stringify({birlesim:TT.bir().length,grup:G.length,pafta:D.length,once:n0,tur:[...new Set(G.map(g=>g.k))],sure:Math.round(t),tasan:over,bos:emp,dxfKB:Math.round(dxf/1024),olcek:D.map(s=>s.o.scale).join(',')});})()`));
  log('ölçü denetimi (kayma levhası): '+ev(`(()=>{const out=[];for(const c of TT.bir().filter(e=>e.bir.k==='fin').slice(0,3)){const b=c.bir,PT=detParts({id:c.id}),pl=PT.pl.slice().sort((x,y)=>y.V-x.V)[0],r=Math.round,D=pl.D.map(r).sort((x,y)=>x-y),E=[b.tp,b.Lp,b.hp].sort((x,y)=>x-y);
      out.push(c.ad+' levha '+D.join('×')+' hesap '+E.join('×')+(D.join()===E.join()?' ✓':' ✗')+' bulon '+PT.bo.length+'/'+b.nr+(PT.bo.length===b.nr?' ✓':' ✗'));}return out.join(' · ');})()`));
  log('geri al: '+ev(`(()=>{undo();return 'detay pafta '+(doc.sheets||[]).filter(s=>s.o&&s.o.det).length;})()`));
  log('EN: '+ev(`(()=>{S.lang='en';const sh=null;pfDetail(false);const t=doc.sheets.filter(s=>s.o.det).map(s=>s.t)[0];S.lang='tr';return t;})()`));
  log('hatalar: '+JSON.stringify(errs));
}
