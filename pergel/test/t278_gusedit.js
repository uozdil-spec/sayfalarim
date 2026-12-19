/* 5b-1d: düğüm levhasını elle düzenleme — otomatik ve aynı değerlerle yeniden kurulum aynı hacim, çakışma 0, geri al, kart */
async function T(ev,log0,W){
  localStorage.setItem('T278','');const log=x=>{log0(x);try{localStorage.setItem('T278',localStorage.getItem('T278')+'\n'+x);}catch(e){}};
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  ev(`window.TT={vol:e=>okVol(e)*um()**3*1e9,com:(a,b)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),occShape(b))))*um()**3*1e9;}catch(e){return -1;}},
    grp:c=>{const br=doc.entities.find(q=>q.stl&&q.stl.k==='capraz'&&q.ad===c.bir.br),G=doc.entities.filter(q=>q.bir&&q.bir.k==='gus'&&q.bir.br===c.bir.br),S=doc.entities.filter(q=>q.st&&q.st.k==='doseme'&&(stlOvl(q,br)||G.some(g=>stlOvl(q,g))));return {br,G,S};},
    snap:g=>({br:TT.vol(g.br),G:g.G.map(TT.vol),S:g.S.map(TT.vol)}),diff:(a,b)=>JSON.stringify({br:+(b.br-a.br).toFixed(3),G:b.G.map((v,i)=>+(v-a.G[i]).toFixed(3)),S:b.S.map((v,i)=>+(v-a.S[i]).toFixed(3))}),
    clash:(c,g)=>{const o={};for(const q of doc.entities){if(q===c||!(q.stl||q.bir||q.wa||q.st))continue;if(q===g.br&&c.bir)continue;if(!stlOvl(q,c))continue;const v=TT.com(q,c);if(v>1e-3)o[q.ad||q.id]=+v.toFixed(3);}return o;}};`);
  for(const [nm,f] of [['kiriş-kolon','b=>b.sup!=="taban"'],['taban','b=>b.sup==="taban"']]){
    log(nm+' seçilen: '+ev(`(()=>{const c=doc.entities.find(e=>e.bir&&e.bir.k==='gus'&&(${f})(e.bir));if(!c)return 'YOK';window.C=c;window.GR=TT.grp(c);window.V0=TT.snap(GR);const b=c.bir;return JSON.stringify({ad:c.ad,br:b.br,sup:b.sup,supAd:b.supAd,tg:b.tg,aw:b.aw,Lw:b.Lw,sc:b.sc,u:b.u,G:GR.G.map(q=>q.ad),S:GR.S.length});})()`));
    log(nm+' otomatik (aynı olmalı): '+ev(`(()=>{const R=stGusEdit(C,null);if(R.err)return R.err;return TT.diff(V0,TT.snap(GR))+' u '+C.bir.u;})()`));
    log(nm+' aynı değerler elle (aynı olmalı): '+ev(`(()=>{const b=C.bir;const R=stGusEdit(C,{tg:b.tg,aw:b.aw,Lw:b.Lw});if(R.err)return R.err;return TT.diff(V0,TT.snap(GR))+' sc '+C.bir.sc+' u '+C.bir.u+' fit '+JSON.stringify((C.bir.fit||[]).map(f=>f.ok));})()`));
    log(nm+' kalın levha +kaynak boyu: '+ev(`(()=>{const b=C.bir,Y=YON_GUS,t2=Y.tg[Math.min(Y.tg.length-1,Y.tg.indexOf(b.tg)+1)];const R=stGusEdit(C,{tg:t2,aw:b.aw,Lw:b.Lw+50});if(R.err)return R.err;
      return JSON.stringify({tg:C.bir.tg,Lw:C.bir.Lw,sc:C.bir.sc,u:C.bir.u,ok:C.bir.ok,fit:(C.bir.fit||[]).map(f=>[f.k.slice(0,30),f.ok,f.d]),cakLevha:TT.clash(C,GR),cakCapraz:TT.clash(GR.br,{br:null}),d:TT.diff(V0,TT.snap(GR))});})()`));
    log(nm+' geri al ×3: '+ev(`(()=>{undo();undo();undo();window.C=doc.entities.find(q=>q.ad===C.ad&&q.bir);GR.br=byId(GR.br.id);GR.G=GR.G.map(q=>byId(q.id));GR.S=GR.S.map(q=>byId(q.id));return TT.diff(V0,TT.snap(GR))+' ov '+!!C.bir.ov;})()`));}
  log('kart: '+ev(`(()=>{showBirCalc(C);const m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('bgEd'))return 'panel YOK';g('bgL').value=C.bir.Lw+25;g('bgL').oninput();const s1=g('bgSz').textContent,r1=g('bgRes').textContent.slice(0,80);
    g('bgAp').click();const L1=C.bir.Lw,ov=!!C.bir.ov;document.querySelector('#modal #bgAu').click();const L2=C.bir.Lw,ov2=!!C.bir.ov;closeModal(false);return JSON.stringify({s1,r1,L1,ov,L2,ov2,d:TT.diff(V0,TT.snap(GR))});})()`));
  log('X kesişim kartında panel yok: '+ev(`(()=>{const x=doc.entities.find(e=>e.bir&&e.bir.k==='xk');if(!x)return 'xk yok';showBirCalc(x);const r=!!document.querySelector('#modal #bgEd');closeModal(false);return r;})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
