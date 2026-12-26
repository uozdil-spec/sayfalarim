/* görsel: Yeni bina perdeli, ön cepheden 3B (giriş kapısı). Q: &sys=A13&dx=3*5&nk=3 */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const Q=new URLSearchParams(location.search);
  W.frameElement.style.width='1400px';W.frameElement.style.height='900px';await wait(300);
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const c=Object.assign({},BINA0,{sys:'${Q.get('sys')||'A13'}',dx:'${Q.get('dx')||'3*5'}',dy:'2*4.5',nk:${Q.get('nk')||3},nb:0,duv:true,mer:true,pf:false});binaBuild(c);try{closeModal(false);}catch(_){}
    S.p2d=false;try{planBack&&planBack();}catch(_){}zoomFit();render();})()`);await wait(2500);
  ev(`(()=>{try{closeModal(false);}catch(_){}try{V.az=${Q.get('az')||-1.95};V.el=${Q.get('el')||0.28};}catch(_){}zoomFit();render();})()`);await wait(1500);
  log('gl '+ev(`(()=>{try{return !!renderer}catch(e){return 'x'}})()`));log('SONUÇ 1/1');}
