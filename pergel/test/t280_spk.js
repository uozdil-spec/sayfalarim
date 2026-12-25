/* 5b-2b: köşe kaynaklı kolon eki — hesap, 3B hacmi formülle, kolon delikleri kapanır, çakışma 0, bulonluya geri birebir, geri al, kart, metraj */
async function T(ev,log0,W){
  localStorage.setItem('T280','');const log=x=>{log0(x);try{localStorage.setItem('T280',localStorage.getItem('T280')+'\n'+x);}catch(e){}};
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  ev(`window.TQ={vol:e=>okVol(e)*um()**3*1e9,vs:h=>Math.abs(OK.getVolume(h))*um()**3*1e9,com:(a,h)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),h)))*um()**3*1e9;}catch(e){return -1;}},
    ex:o=>{const G=stSpkGeoP(o),Y=YON_SPLK,g0=Y.g0,t=G.tfil>.1?G.tfil:0,tw=G.twfil>.2?G.twfil:0;let v=2*G.bp*o.tp*(2*g0+2*o.Lw)+(t?2*G.bfi*t*(g0+o.Lw+(G.big?Y.ext:0)):0)+2*G.hw*o.tpw*(2*g0+2*o.Lww)+(tw?2*G.hw*tw*(g0+o.Lww):0);
      v+=4*G.lg**2/2*o.Lw;v+=G.big?4*G.lg**2/2*o.Lw+4*G.lgf**2/2*G.Lwf:4*(G.lg+t)**2/2*o.Lw;v+=4*G.lw**2/2*o.Lww+4*(G.lw+tw)**2/2*o.Lww;return v;}};`);
  log('tüm ekler kaynaklı tasarım: '+ev(`(()=>{const L=doc.entities.filter(e=>e.bir&&e.bir.k==='ek'),out=[];let n=0,mx=0;for(const e of L){const S=stSpkDesign(stSpkBase(e.bir));if(S){n++;mx=Math.max(mx,S.r.u);}else out.push(e.ad);}
    const tf=L.map(e=>e.bir.tfil);return JSON.stringify({ek:L.length,yeterli:n,enBuyukOran:+mx.toFixed(3),yok:out.slice(0,5),dolgular:[...new Set(tf)]});})()`));
  for(const [nm,sel] of [['kalın dolgu','b.tfil>=6'],['ince ya da dolgusuz','b.tfil<6']]){
    const s=ev(`(()=>{const c=doc.entities.find(e=>{const b=e.bir;return b&&b.k==='ek'&&(${sel});});if(!c)return 'YOK';window.E=c;const b=c.bir,A=a=>doc.entities.find(q=>q.stl&&q.stl.k==='kolon'&&q.ad===a);window.EL=A(b.L);window.EU=A(b.U);
      window.W0={c:TQ.vol(c),L:TQ.vol(EL),U:TQ.vol(EU),fL:TQ.vs(stColFresh(EL)),fU:TQ.vs(stColFresh(EU))};return JSON.stringify({ad:c.ad,nL:b.nL,nU:b.nU,tfil:b.tfil,twfil:b.twfil,nb:b.nb,u:b.u,V:W0});})()`);
    log(nm+' seçilen: '+s);if(s==='YOK')continue;
    const ka=ev(`(()=>{const R=stSplEdit(E,{ty:'kk',auto:true});if(R.err)return R.err;const b=E.bir,o=b.o,v=TQ.vol(E),e=TQ.ex(o),r=stSpkCalc(o);
      return JSON.stringify({ty:b.ty,tp:b.tp,aw:b.aw,Lw:b.Lw,tpw:b.tpw,aww:b.aww,Lww:b.Lww,bp:b.bp,bfi:b.bfi,hw:b.hw,u:b.u,ok:b.ok,nb:b.nb,kg:b.kg,bad:r.rows.filter(x=>x.ok===false).map(x=>String(x.k).slice(0,80)),
        ek:[+v.toFixed(1),+e.toFixed(1),+((v-e)/e*100).toFixed(5)+'%'],altKolon:[+TQ.vol(EL).toFixed(1),+W0.fL.toFixed(1)],ustKolon:[+TQ.vol(EU).toFixed(1),+W0.fU.toFixed(1)],cakL:+TQ.com(E,occShape(EL)).toFixed(3),cakU:+TQ.com(E,occShape(EU)).toFixed(3)});})()`);log(nm+' kaynaklı (otomatik): '+ka);if(ka[0]!=='{')continue;
    log(nm+' çakışma (diğer): '+ev(`(()=>{const o={};for(const q of doc.entities){if(q===E||q===EL||q===EU||!(q.stl||q.bir||q.wa||q.st))continue;if(!stlOvl(q,E))continue;const v=TQ.com(q,occShape(E));if(v>1e-3)o[q.ad||q.id]=+v.toFixed(3);}return JSON.stringify(o);})()`));
    log(nm+' elle (Lw +50, a +1): '+ev(`(()=>{const b=E.bir,K=YON_SPLK,i=K.aws.indexOf(b.aw),ov={ty:'kk',tp:b.tp,aw:K.aws[Math.min(K.aws.length-1,i+1)],Lw:b.Lw+50,tpw:b.tpw,aww:b.aww,Lww:b.Lww};const R=stSplEdit(E,ov);if(R.err)return R.err;const o=E.bir.o,v=TQ.vol(E),e=TQ.ex(o);
      return JSON.stringify({aw:E.bir.aw,Lw:E.bir.Lw,u:E.bir.u,ok:E.bir.ok,ovK:!!E.bir.ov,fit:(E.bir.fit||[]).map(f=>f.ok),ek:[+v.toFixed(1),+e.toFixed(1),+((v-e)/e*100).toFixed(5)+'%'],cakL:+TQ.com(E,occShape(EL)).toFixed(3),cakU:+TQ.com(E,occShape(EU)).toFixed(3)});})()`));
    log(nm+' metraj: '+ev(`(()=>JSON.stringify(birRows([E]).map(r=>[r.type.slice(0,40),r.n,+r.len.toFixed(3),+r.ton.toFixed(4)])))()`));
    log(nm+' bulonluya geri (birebir olmalı): '+ev(`(()=>{const R=stSplEdit(E,null);if(R.err)return R.err;return JSON.stringify({ty:E.bir.ty||'bul',nb:E.bir.nb,dc:+(TQ.vol(E)-W0.c).toFixed(3),dL:+(TQ.vol(EL)-W0.L).toFixed(3),dU:+(TQ.vol(EU)-W0.U).toFixed(3),u:E.bir.u});})()`));
    log(nm+' geri al ×3: '+ev(`(()=>{const ad=[E.ad,EL.ad,EU.ad];undo();undo();const f=a=>doc.entities.find(q=>q.ad===a&&(q.bir||q.stl));window.E=f(ad[0]);window.EL=f(ad[1]);window.EU=f(ad[2]);window.EL=f(EL.ad);window.EU=f(EU.ad);const k1=E.bir.ty;undo();window.E=f(ad[0]);window.EL=f(ad[1]);window.EU=f(ad[2]);
      return JSON.stringify({ara:k1,ty:E.bir.ty||'bul',dc:+(TQ.vol(E)-W0.c).toFixed(3),dL:+(TQ.vol(EL)-W0.L).toFixed(3),dU:+(TQ.vol(EU)-W0.U).toFixed(3)});})()`));}
  log('kart: '+ev(`(()=>{showBirCalc(E);let m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('bsEd'))return 'panel YOK';g('bsK').value='kk';g('bsK').onchange();const has=!!g('bsA'),s1=g('bsSz').textContent.slice(0,120),r1=g('bsRes').textContent.slice(0,80);
    g('bsAp').click();const ty1=E.bir.ty,ov1=!!E.bir.ov;m=document.querySelector('#modal');const t2=m.textContent.slice(0,120),k2=m.querySelector('#bsK')&&m.querySelector('#bsK').value;m.querySelector('#bsAu').click();const ty2=E.bir.ty,ov2=!!E.bir.ov;
    m=document.querySelector('#modal');m.querySelector('#bsK').value='bul';m.querySelector('#bsK').onchange();m.querySelector('#bsAu').click();const ty3=E.bir.ty||'bul';closeModal(false);
    return JSON.stringify({has,s1,r1,ty1,ov1,t2,k2,ty2,ov2,ty3,dc:+(TQ.vol(E)-W0.c).toFixed(3),dL:+(TQ.vol(EL)-W0.L).toFixed(3)});})()`));
  log('Özellikler: '+ev(`(()=>{stSplEdit(E,{ty:'kk',auto:true});sel=new Set([E.id]);selChanged();const t=document.querySelector('#props')?document.querySelector('#props').textContent.slice(0,260):'';return t;})()`));
  log('EN: '+ev(`(()=>{S.lang='en';showBirCalc(E);const t=document.querySelector('#modal').textContent;closeModal(false);S.lang='tr';undo();return t.slice(0,160)+' … '+(/[ğüşıçö]/.test(t.slice(0,400))?'TR KALDI':'ok');})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
