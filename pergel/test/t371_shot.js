/* 3. grup görüntüsü: kaynaklı kutu profil çerçeve (gönye + T), U sac + açınımı, ayırma çizgisi analizi (q: a=1) */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(600);
  log(ev(`(()=>{const segs=wSegs([{t:'poly',pts:[[0,0,0],[100,0,0],[100,0,60],[0,0,60]],closed:true},{t:'line',p1:[50,0,0],p2:[50,0,60]},{t:'line',p1:[0,0,0],p2:[0,80,0]},{t:'line',p1:[100,0,0],p2:[100,80,0]}]);const pr={k:'kutu',b:4,h:4,t:.4};for(const m of wBuild(segs,pr)){const e=addEnt(occEnt(m.h,1));e.col='#868e96';}
    const P=[[150,0,0],[150,0,40],[190,0,40],[190,0,0]],R=smBuild(P,k3Plane(P),1,1.5,30,false);const s=addEnt(occEnt(R.h,1));s.col='#4dabf7';s.shm={pts:P,N:k3Plane(P),t:1,r:1.5,w:30};for(const o of smFlatEnts(s,'din',[150,60,0]).ents){o.l=1;addEnt(o);}
    const y=addEnt(primSolid('pyramid',{c:[60,140,0],R:Math.SQRT2*20,h:20,n:4,t:Math.SQRT2*12,a0:Math.PI/4}));if(${q.get('a')?1:0}){const D=draftAnalysis(y,[0,0,1],1);anlShow('dr',y,D.faces.map(q=>({f:q.f,col:DRC[q.c]})));}
    sel.clear();rebuildAll();setView('iso');zoomFit(false);return doc.entities.length;})()`));await wait(900);
  ev(`tweenView({az:-0.8,el:.55},false)`);await wait(900);ev(`zoomFit(false)`);await wait(900);return true;}
