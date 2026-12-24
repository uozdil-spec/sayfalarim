async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1360px';W.frameElement.style.height='900px';
 ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howOff={};loadDoc(newDoc());closeModal(false);insSample();})()`);
 for(let i=0;i<300;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
 await wait(500);ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}setTool('takeoff');})()`);
 for(const t of [100,700,2000]){await wait(t);log(ev(`(()=>{const c=document.getElementById('howC');const a=c.getBoundingClientRect(),v=viewEl.getBoundingClientRect(),d=document.querySelector('#modal .dlg').getBoundingClientRect();return JSON.stringify({c:[a.left,a.top,a.width,a.height],v:[v.left,v.top,v.width,v.height],d:[d.left,d.top,d.width,d.height],st:c.getAttribute('style'),cl:c.className});})()`));}
 ev(`howPlace()`);log(ev(`document.getElementById('howC').getAttribute('style')`));}
