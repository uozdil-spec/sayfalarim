/* Montaj görüntüsü: delikli plaka + pim (eşmerkezli + hizalı) + blok (yüz yüze + iki hizalı); plaka 30° döndürülür; Ağaç'ta İlişkiler. q: w,h,th */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.snOnly=false;S.alKeep=true;})()`);await wait(600);
  if(q.get('th'))ev(`document.documentElement.dataset.theme='${q.get('th')}'`);
  log(ev(`(()=>{const PL=(id,p,n)=>({id,k:'p',p,n}),CY=(id,c,ax)=>({id,k:'c',c,ax,p:c}),MATE=(m,a,b)=>{const J={m,a,b,ids:[a.id]};alRun(J,true);};
    const P=addEnt(occEnt(OK.cut(OK.makeBox(120,80,10),OK.translate(OK.makeCylinder(6,10),30,40,0)),1)),C=addEnt(occEnt(OK.translate(OK.makeCylinder(6,50),300,0,0),1)),B=addEnt(occEnt(OK.translate(OK.makeBox(40,40,25),400,0,0),1));C.col='#d9480f';B.col='#2f9e44';
    MATE('conc',CY(C.id,[300,0,0],[0,0,1]),CY(P.id,[30,40,0],[0,0,1]));MATE('align',PL(C.id,[30,40,0],[0,0,-1]),PL(P.id,[60,40,0],[0,0,-1]));
    MATE('mate',PL(B.id,[420,20,0],[0,0,-1]),PL(P.id,[60,40,10],[0,0,1]));const b=OK.getBoundingBox(occShape(B));MATE('align',PL(B.id,[b.xmax,(b.ymin+b.ymax)/2,20],[1,0,0]),PL(P.id,[120,40,5],[1,0,0]));const b2=OK.getBoundingBox(occShape(B));MATE('align',PL(B.id,[(b2.xmin+b2.xmax)/2,b2.ymin,20],[0,-1,0]),PL(P.id,[60,0,5],[0,-1,0]));
    pushUndo();xfEnt(P,{k:'r',a:30,b:[0,0,0]});mtFlush();
    S.sidePin=true;try{sideMinSync();}catch(_){}const tb=[...document.querySelectorAll('#sideTabs button')].find(x=>/Ağaç|Tree/.test(x.textContent+x.title+(x.getAttribute('aria-label')||'')));if(tb)tb.click();$('#treeSec').open=true;uiTree();sel.clear();rebuildAll();setView('iso');zoomFit(false);
    return JSON.stringify(doc.mt.map(m=>[m.k,m.err||'']));})()`));await wait(900);
  ev(`tweenView({az:-1.0,el:.55},false)`);await wait(900);ev(`zoomFit(false)`);await wait(900);return true;}
