/* kenar flanşı görüntüsü: L sac + iki uca flanş (dış sanal köşe, iç sanal köşe) + açınımı */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(600);
  log(ev(`(()=>{const P=[[0,0,0],[100,0,0],[100,0,50]],N=k3Plane(P),R=smBuild(P,N,2,3,40,false);let e=addEnt(occEnt(R.h,1));e.shm={pts:P,N,t:2,r:3,w:40,mid:false};
    let k=smFlPick(e.shm,[120,0,60]);e=smFlangeApply(e,k.end,90,30,'out',k.sg).e;k=smFlPick(e.shm,[-10,0,-10]);e=smFlangeApply(e,k.end,90,20,'in',k.sg).e;e.col='#4dabf7';
    for(const o of smFlatEnts(e,'din',[0,80,0]).ents){o.l=1;addEnt(o);}sel.clear();rebuildAll();setView('iso');zoomFit(false);return doc.entities.length;})()`));await wait(900);
  ev(`tweenView({az:-0.9,el:.45},false)`);await wait(900);ev(`zoomFit(false)`);await wait(900);return true;}
