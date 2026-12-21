/* gerçek hatalar (21.12.2026): (1) wkPt/wkPut/wkLine statik eşdeğer dağıtım — ΣP ve Σx·P, Σy·P birebir; (2) betonarme örnek apartman radyesi: rijit (şerit dengesi stripEq) ve elastik zemin sonuçları, hata yok. */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  log('b1 dağıtım: '+ev(`(()=>{const P=[[0,0],[10.3,0],[10.3,7.1],[0,7.1]],G=wkGrid(P,[1,0],.6,1,3e7,.2,[]),out=[];
    const chk=(nm,f,x,y,v)=>{const Pn=new Float64Array(G.nodes.length);f(Pn);let s=0,sx=0,sy=0;G.nodes.forEach((n,i)=>{s+=Pn[i];sx+=Pn[i]*n.x;sy+=Pn[i]*n.y;});out.push(nm+' Σ '+(s-v).toExponential(1)+' x '+(sx/s-x).toExponential(1)+' y '+(sy/s-y).toExponential(1));};
    chk('nokta',Pn=>wkPt(G,Pn,3.37,2.91,100),3.37,2.91,100);chk('ayak izi 0,85×1,3',Pn=>wkPut(G,Pn,[[4.0,3.0],[4.85,3.0],[4.85,4.3],[4.0,4.3]],500),4.425,3.65,500);
    chk('çizgi',Pn=>wkLine(G,Pn,{a:[1.1,0.4],b:[7.7,5.9]},12),4.4,3.15,12*Math.hypot(6.6,5.5));chk('kenar çizgisi',Pn=>wkLine(G,Pn,{a:[10.3,0],b:[10.3,7.1]},5),10.3,3.55,35.5);return out.join(' | ')})()`));
  ev(`insSampleRC()`);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log('b2 betonarme radye: '+ev(`(()=>{const R=RESV&&RESV.R;if(!R)return 'R yok';const z0=Object.assign({},zemDoc()),o=Object.assign({cc:25,pe:8},fndOpt({}));const f=r=>r.ad+' '+(r.fe?'FE':'rijit')+' '+(r.W||0).toFixed(2)+'x'+(r.Hh||0).toFixed(2)+'x'+((r.H||0)/1000).toFixed(2)+' ok '+r.ok+' M '+(r.M?[r.M.bx,r.M.by,r.M.tx,r.M.ty].map(v=>v.toFixed(0)).join('/'):'-')+' pun '+(r.pun||0).toFixed(2)+' V '+(r.shear?r.shear.Vd.toFixed(0)+'/'+r.shear.Vcr.toFixed(0):'-')+' qo '+(r.qo||0).toFixed(0)+' şerit−/çekme '+(r.sNeg||0)+'/'+(r.sSep||0)+' '+(r.w||[]).slice(0,3).join('; ');
    const a=rcAllRaft(R,null,Object.assign({},o,{zm:'rijit'})).map(f);zemSet({mode:'qt',v:250,ks:14000});const b=rcAllRaft(R,null,Object.assign({},o,fndOpt({}))).map(f);zemSet(z0);return 'zemin '+JSON.stringify({m:z0.mode,v:z0.v,ks:z0.ks})+' || rijit: '+a.join(' ; ')+' || ks 14000: '+b.join(' ; ')})()`));
  log('hata: '+errs.length+' '+errs.slice(0,3).join(' | '));
}
