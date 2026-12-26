/* Katı 2. grup görüntüsü: dişli mil + iç dişli blok + kaburgalı köşebent + yüz döndürülmüş kutu + değişken yuvarlatma; q: x=1 patlatılmış */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(600);
  log(ev(`(()=>{const A=h=>addEnt(occEnt(h,1));let S1=A(OK.makeCylinder(10,60));S1.col='#868e96';let I=threadInfo(S1,[10,0,30],[1,0,0]);let r=threadCut(S1,I,2.5,40,'end');if(r.ok)S1=solReplace(S1,r.h);
    let N=A(OK.cut(OK.translate(OK.makeBox(40,40,20),-20,-20,70),OK.translate(OK.makeCylinder(8.917,20),0,0,70)));N.col='#e8590c';I=threadInfo(N,[8.917,0,80],[-1,0,0]);r=threadCut(N,I,2.5,20,'beg');if(r.ok)N=solReplace(N,r.h);
    let L=A(OK.translate(OK.fuse(OK.makeBox(100,40,10),OK.makeBox(10,40,100)),60,-20,0));L.col='#2f9e44';const ln=addEnt({t:'line',p1:[160,0,10],p2:[70,0,100]});r=ribMake(ln,L,4,0);if(r.ok)L=solReplace(L,r.h);removeIds([ln.id]);
    let B=addEnt({t:'box',p:[-60,0,0],sx:40,sy:40,sz:30});r=rotFace(B,[-79,0,30],[0,0,1],15,'ic');if(r.ok)B=solReplace(B,r.h);B.col='#1971c2';
    const E=OK.getSubShapes(occShape(B),'edge');let ei=-1,bz=-1;E.forEach((ed,i)=>{const p=OK.curveParameters(ed),a=A3(OK.curvePointAtParam(ed,p.first)),c=A3(OK.curvePointAtParam(ed,p.last));if(Math.abs(a[0]+40)<1e-6&&Math.abs(c[0]+40)<1e-6&&Math.abs(a[1]+20)<1e-6&&Math.abs(c[1]+20)<1e-6)ei=i;});if(ei>=0){r=vfilletEdge(B,ei,1,8);if(r.ok)B=solReplace(B,r.h);}
    sel.clear();rebuildAll();setView('iso');zoomFit(false);return JSON.stringify(doc.entities.map(e=>e.t));})()`));await wait(900);
  if(q.get('x'))ev(`explodeSet(doc.entities.filter(isSolid).map(e=>e.id),.8)`);
  ev(`tweenView({az:-0.75,el:.5},false)`);await wait(900);ev(`zoomFit(false)`);await wait(900);return true;}
