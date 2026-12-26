/* eğrilik tarağı görüntüsü: noktalardan geçen kapalı eğri (üstten) */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(600);
  log(ev(`(()=>{const F=[[0,0,0],[100,0,0],[120,80,0],[30,100,0],[-20,50,0]],e=addEnt({t:'poly',l:1,closed:true,fit:F,pts:splPts(F,true)});const e2={t:'poly',l:1,closed:false};bgSet(e2,[[160,0,0],[200,0,0],[240,40,0]],[0,Math.tan(Math.PI/8)]);addEnt(e2);
    setTool('curvan');tool.comb(e,true);const keep=ANL.ids.slice();ANL=null;tool.comb(e2,true);ANL.ids.push(...keep);sel.clear();rebuildAll();setView('top');zoomFit(false);return doc.entities.length;})()`));await wait(1200);return true;}
