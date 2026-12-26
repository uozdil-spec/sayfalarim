async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='730px';W.frameElement.style.height='820px';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');
    const b=addEnt({t:'box',p:[50,30,0],sx:100,sy:60,sz:40,rot:0,l:1}),c=addEnt({t:'cyl',c:[50,30,0],r:10,h:60,l:1});const en=boolRunExact('u',b,[c]);const sh=occShellTop(byId(en.id),4);
    $('#treeSec').open=true;sideTab&&sideTab('tree');uiTree();setView('iso');sel.clear();zoomFit();})()`);await wait(1500);log('SONUÇ çekildi');}
