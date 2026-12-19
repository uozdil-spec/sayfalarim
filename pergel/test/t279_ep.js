/* 5b-2a: kiriş ucunda kayma levhası ↔ mafsallı alın levhası — hacimler formülle, kolon delikleri, geri dönüş birebir, çakışma, kart, metraj */
async function T(ev,log0,W){
  localStorage.setItem('T279','');const log=x=>{log0(x);try{localStorage.setItem('T279',localStorage.getItem('T279')+'\n'+x);}catch(e){}};
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  ev(`window.TT={vol:e=>okVol(e)*um()**3*1e9,com:(a,b)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),occShape(b))))*um()**3*1e9;}catch(e){return -1;}},
    bolt:(d,tp,ts)=>{const iso=YON_FIN.iso[d],A=Math.sqrt(3)/2*iso[0]**2,r=d/2;return A*(iso[1]+iso[2])+Math.PI*r*r*(tp+ts+3);},hole:d=>Math.PI*(((stcHole(d,'std')||[d+2])[0])/2)**2};`);
  log('seçilen: '+ev(`(()=>{let c=null;for(const q of doc.entities.filter(e=>e.bir&&e.bir.k==='fin'&&e.bir.sup==='kf')){const X=stFinCtx(q);if(X&&X.pairs.length===2){c=q;break;}}window.C=c;const X=stFinCtx(c);window.BM=X.beam;window.COL=X.me.E.sup.e;window.O=X.pairs.find(p=>p.q!==c).q;
    window.V0={b:TT.vol(BM),c:TT.vol(C),col:TT.vol(COL),o:TT.vol(O)};window.F0=JSON.parse(JSON.stringify(C.bir));return JSON.stringify({ad:c.ad,bm:c.bir.bm,col:COL.ad,nr:c.bir.nr,d:c.bir.d,tp:c.bir.tp,V:c.bir.V,P:c.bir.P,u:c.bir.u});})()`));
  log('alın levhasına (otomatik): '+ev(`(()=>{const R=stEndEdit(C,'ep',null);if(R.err)return 'HATA '+R.err;const b=C.bir,p=stlGet(BM.stl.n),cp=stlGet(COL.stl.n),fr=stFinFresh(BM),A=Math.abs(OK.getVolume(fr))*um()**3*1e9/(BM.stl.len*1000),lg=b.aw*Math.SQRT2;
    const eC=b.tp*b.hp*b.bp-2*b.nr*TT.hole(b.d)*b.tp+2*lg*lg/2*b.hp+2*b.nr*TT.bolt(b.d,b.tp,cp.tf),eCol=V0.col-2*b.nr*TT.hole(b.d)*cp.tf,eB=V0.b+F0.nr*TT.hole(F0.d)*p.tw+A*(YON_FIN.g-b.tp),
      vC=TT.vol(C),vCol=TT.vol(COL),vB=TT.vol(BM),pc=(v,e)=>[+v.toFixed(1),+e.toFixed(1),+((v-e)/e*100).toFixed(5)+'%'];
    return JSON.stringify({k:b.k,tp:b.tp,hp:b.hp,bp:b.bp,g:b.g,nr:b.nr,d:b.d,aw:b.aw,u:b.u,ok:b.ok,levha:pc(vC,eC),kolon:pc(vCol,eCol),kiris:pc(vB,eB),diger:+(TT.vol(O)-V0.o).toFixed(3),cakKolon:+TT.com(C,COL).toFixed(3),cakKiris:+TT.com(C,BM).toFixed(3),
      kirisKolon:+TT.com(BM,COL).toFixed(3),bad:b.o?stEpCalc(b.o).rows.filter(x=>x.ok===false).map(x=>String(x.k).slice(0,60)):[]});})()`));
  log('çakışma (diğer): '+ev(`(()=>{const o={};for(const q of doc.entities){if(q===C||q===BM||q===COL||!(q.stl||q.bir||q.wa||q.st))continue;if(!stlOvl(q,C))continue;const v=TT.com(q,C);if(v>1e-3)o[q.ad||q.id]=+v.toFixed(3);}return JSON.stringify(o);})()`));
  log('metraj: '+ev(`(()=>{const E=doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]);return JSON.stringify(birRows(E).filter(r=>/Alın|End plate|Bulon/.test(r.type)).map(r=>[r.type,r.n,+r.len.toFixed(2),+r.ton.toFixed(4)]));})()`));
  log('elle (bir sıra fazla, 10 mm): '+ev(`(()=>{const b=C.bir;const R=stEndEdit(C,'ep',{d:b.d,nr:b.nr+1,s:b.s,e1:b.e1,g:b.g,tp:10,aw:b.aw});if(R.err)return 'HATA '+R.err;const cp=stlGet(COL.stl.n),eCol=V0.col-2*C.bir.nr*TT.hole(C.bir.d)*cp.tf;return JSON.stringify({nr:C.bir.nr,hp:C.bir.hp,u:C.bir.u,ok:C.bir.ok,ov:!!C.bir.ov,kolon:[+TT.vol(COL).toFixed(1),+eCol.toFixed(1)]});})()`));
  log('kayma levhasına geri (birebir olmalı): '+ev(`(()=>{const R=stEndEdit(C,'fin',null);if(R.err)return 'HATA '+R.err;return JSON.stringify({k:C.bir.k,nr:C.bir.nr,db:+(TT.vol(BM)-V0.b).toFixed(3),dc:+(TT.vol(C)-V0.c).toFixed(3),dcol:+(TT.vol(COL)-V0.col).toFixed(3),do:+(TT.vol(O)-V0.o).toFixed(3),u:C.bir.u});})()`));
  log('geri al ×3: '+ev(`(()=>{undo();undo();undo();const f=a=>doc.entities.find(q=>q.ad===a&&(q.bir||q.stl));window.C=f(C.ad);window.BM=f(BM.ad);window.COL=f(COL.ad);return JSON.stringify({k:C.bir.k,db:+(TT.vol(BM)-V0.b).toFixed(3),dc:+(TT.vol(C)-V0.c).toFixed(3),dcol:+(TT.vol(COL)-V0.col).toFixed(3)});})()`));
  log('kart: '+ev(`(()=>{showBirCalc(C);const m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('bfK'))return 'tür YOK';g('bfK').value='ep';g('bfK').onchange();const s1=g('bfSz').textContent.slice(0,120),r1=g('bfRes').textContent.slice(0,60);g('bfAp').click();
    const m2=document.querySelector('#modal'),t2=m2.textContent.slice(0,140),hasEp=!!m2.querySelector('#beEd');const g2=id=>m2.querySelector('#'+id);g2('beN').value=C.bir.nr+1;g2('beN').oninput();const s2=g2('beSz').textContent.slice(0,90);
    g2('beK').value='fin';g2('beK').onchange();g2('beAp').click();const k3=C.bir.k;closeModal(false);return JSON.stringify({s1,r1,t2,hasEp,s2,k3,db:+(TT.vol(BM)-V0.b).toFixed(3),dcol:+(TT.vol(COL)-V0.col).toFixed(3)});})()`));
  log('Özellikler: '+ev(`(()=>{stEndEdit(C,'ep',null);sel=new Set([C.id]);selChanged();const t=document.querySelector('#props')?document.querySelector('#props').textContent.slice(0,200):'';undo();return t;})()`));
  log('kolon gövdesine bağlı (ep olmamalı): '+ev(`(()=>{const q=doc.entities.find(e=>e.bir&&e.bir.k==='fin'&&e.bir.sup==='kw');if(!q)return 'yok';const R=stEndEdit(q,'ep',null);return R.err||'kurdu?!';})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
