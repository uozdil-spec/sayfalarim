async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='730px';W.frameElement.style.height='820px';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');
    const P=[[0,0,0],[100,0,0],[100,0,50]],N=k3Plane(P),R=smBuild(P,N,2,3,40,false);let e=addEnt(occEnt(R.h,1));e.shm={pts:P,N,t:2,r:3,w:40,mid:false};
    e=smFlAdd(e,{k:'end',end:'e',sg:1,a:90,L:30,ref:'out',o1:10,o2:5,rw:1}).e;e=smFlAdd(e,{k:'side',seg:0,sd:1,bs:1,a:90,L:20,ref:'out',g:2}).e;
    const F=smFlatEnts(e,'mid',[0,120,0]);for(const x of F.ents)addEnt(Object.assign({l:1},x));
    if(window.SIDEOFF)sideToggle&&sideToggle();setView('iso');sel.clear();zoomFit();})()`);await wait(1500);log('SONUÇ çekildi');}
