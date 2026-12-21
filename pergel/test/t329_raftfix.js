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
  log('modal: '+ev(`(()=>{const m=document.querySelector('#modal');const s=m&&m.textContent||'';const i=s.indexOf('Radye');return i<0?'radye cümlesi yok':s.slice(i,i+330)})()`));
  ev(`closeModal(false)`);
  log('b2 betonarme radye: '+ev(`(()=>{const R=RESV&&RESV.R;if(!R)return 'R yok';const z0=Object.assign({},zemDoc()),o=Object.assign({cc:25,pe:8},fndOpt({}));const f=r=>r.ad+' '+(r.fe?'FE':'rijit')+' '+(r.W||0).toFixed(2)+'x'+(r.Hh||0).toFixed(2)+'x'+((r.H||0)/1000).toFixed(2)+' ok '+r.ok+' M '+(r.M?[r.M.bx,r.M.by,r.M.tx,r.M.ty].map(v=>v.toFixed(0)).join('/'):'-')+' pun '+(r.pun||0).toFixed(2)+' V '+(r.shear?r.shear.Vd.toFixed(0)+'/'+r.shear.Vcr.toFixed(0):'-')+' qo '+(r.qo||0).toFixed(0)+' şerit−/çekme '+(r.sNeg||0)+'/'+(r.sSep||0)+' '+(r.w||[]).slice(0,3).join('; ');
    const a=rcAllRaft(R,null,Object.assign({},o,{zm:'rijit'})).map(f);zemSet({mode:'qt',v:250,ks:14000});const b=rcAllRaft(R,null,Object.assign({},o,fndOpt({}))).map(f);zemSet(z0);return 'zemin '+JSON.stringify({m:z0.mode,v:z0.v,ks:z0.ks})+' || rijit: '+a.join(' ; ')+' || ks 14000: '+b.join(' ; ')})()`));
  log('b3 kalınlık: '+ev(`(()=>{const R=RESV.R,mU=um(),z=zemDoc(),e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye');if(!e)return 'radye yok';const o=fndOpt(S.don||{}),r=rcAllRaft(R,null,o).find(x=>x.e===e);let v=null;try{v=okVol(e);}catch(er){v='occ '+er.message;}const A=polyArea(e.pts)*mU*mU,H=e.h*mU;
    const md=document.querySelector('#modal');return 'tip '+e.t+' z '+(e.z*mU).toFixed(3)+' üst '+((e.z+e.h)*mU).toFixed(3)+' H '+H.toFixed(2)+' st.h '+e.st.h+' zemin '+z.v+'/'+z.ks+' ok '+(r&&r.ok)+' V '+(r&&r.shear?r.shear.Vd.toFixed(0)+'/'+r.shear.Vcr.toFixed(0):'')+' pun '+(r&&r.pun!=null?r.pun.toFixed(2):'')+' M '+(r&&r.M?[r.M.bx,r.M.tx,r.M.by,r.M.ty].map(x=>x.toFixed(0)).join('/'):'')+' qo '+(r&&r.qo!=null?r.qo.toFixed(0):'')+' uyarı '+(r?r.w.join(' ¦ '):'')+' | hacim OCC '+(typeof v==='number'?(v*mU*mU*mU).toFixed(3):v)+' A·H '+(A*H).toFixed(3)})()`));
  log('b4 çakışma: '+ev(`(()=>{try{const c=clashFind(true);return c.length+' '+c.slice(0,3).map(x=>x.msg||x.t||'').join(' | ');}catch(er){return 'clash '+er.message}})()`));
  log('hata: '+errs.length+' '+errs.slice(0,3).join(' | '));
}
