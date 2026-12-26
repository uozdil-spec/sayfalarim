/* sınır görüntüsü: dikdörtgen + ada + ay biçimi, kurulan sınırlar kalın mavi */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.elev=0;})()`);await wait(600);
  log(ev(`(()=>{const Ln=(a,b)=>addEnt({t:'line',p1:[a[0],a[1],0],p2:[b[0],b[1],0],l:1});Ln([-5,0],[105,0]);Ln([100,-5],[100,65]);Ln([105,60],[-5,60]);Ln([0,65],[0,-5]);addEnt({t:'circle',c:[50,30,0],r:10,l:1});Ln([100,10],[80,10]);
    addEnt({t:'circle',c:[150,30,0],r:20,l:1});addEnt({t:'circle',c:[170,30,0],r:20,l:1});const ly=cubLayer('Sınır','#1971c2');doc.active=ly;
    setTool('boundary');tool.point([20,40,0]);tool.point([140,30,0]);setTool(null);for(const e of doc.entities)if(e.l===ly)e.lw=1.2;sel.clear();rebuildAll();setView('top');zoomFit(false);return doc.entities.length;})()`));await wait(1000);return true;}
