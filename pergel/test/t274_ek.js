/* B-3b: kolon ekleri — ek yeri, hacim formülle, OCC çakışma, hata kaydı */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('modal: '+ev(`(document.querySelector('#modal')||{}).textContent.slice(0,900)`));
  log('ekler: '+ev(`(()=>{const I=STSPL||[];return JSON.stringify({n:I.length,same:I.filter(q=>q.same).length,list:I.filter(q=>!q.same).map(q=>q.L.ad+'('+q.L.stl.n+')→'+q.U.ad+'('+q.U.stl.n+') z0 '+q.z0+' zs '+q.zs+' Hc '+(+q.Hc).toFixed(2)+' '+q.why.join('+'))});})()`));
  log('hacim: '+ev(`(()=>{const u=1/um(),u3=um()**3,v1=(n,sw)=>Math.abs(OK.getVolume(stlSolidAlong(stlGet(n),[0,0,0],[0,0,u],!!sw)))*u3,out=[];for(const q of (STSPL||[]).filter(q=>!q.same)){
      const zb=Math.min(q.L.stl.cl[0][2],q.L.stl.cl[1][2]),zt=Math.max(q.U.stl.cl[0][2],q.U.stl.cl[1][2]),eL=v1(q.L.stl.n,q.L.stl.sw)*(q.zs-zb),eU=v1(q.U.stl.n,q.U.stl.sw)*(zt-q.zs),vL=okVol(q.L)*u3,vU=okVol(q.U)*u3;
      out.push(q.L.ad+' '+((vL/eL-1)*100).toFixed(3)+'% '+q.U.ad+' '+((vU/eU-1)*100).toFixed(3)+'%');}return out.join(' ; ');})()`));
  log('üst kolon alt kotu: '+ev(`(()=>(STSPL||[]).filter(q=>!q.same).map(q=>{const b=occBB(q.U),a=occBB(q.L);return q.U.ad+' '+(b.z[0]*um()).toFixed(3)+'/'+q.zs+' '+q.L.ad+' üst '+(a.z[1]*um()).toFixed(3);}).join(' | '))()`));
  log('çakışma: '+ev(`(()=>{const m={},ex=[];const u3=um()**3;for(const c of (STSPL||[]).filter(q=>!q.same).flatMap(q=>[q.L,q.U])){for(const q of doc.entities){if(q===c||!(q.br||q.t==='mesh'))continue;const k=q.bir?'bir:'+q.bir.k:q.ar?'ar:'+q.ar.k:q.stl?'stl:'+q.stl.k:q.st?'st:'+q.st.k:(LM.get(q.l)||{}).name;let ok=false;try{ok=stlOvl(q,c);}catch(_){}if(!ok)continue;let v=0;try{v=Math.abs(OK.getVolume(OK.common(occShape(c),occShape(q))))*u3;}catch(er){v=-1;}if(v>1e-9||v<0){m[k]=(m[k]||0)+1;ex.length<10&&ex.push(c.ad+' × '+(q.ad||'?')+' '+k+' '+(v*1e6).toFixed(2)+'cm³');}}}return JSON.stringify({m,ex});})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
