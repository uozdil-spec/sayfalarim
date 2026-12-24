/* Kart taşınır: başlığından sürüklenince yer değişir, pencere yeniden yerleşince (howPlace) yerinde kalır, çift tık yerine döndürür; pencere de başlığından taşınır */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1920px';W.frameElement.style.height='1080px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howOff={};S.howHide=false;loadDoc(newDoc());closeModal(false);setTool('hakedis');})()`);await wait(800);
  const pos=()=>JSON.parse(ev(`(()=>{const a=document.getElementById('howC').getBoundingClientRect();return JSON.stringify([Math.round(a.left),Math.round(a.top)]);})()`));
  const p0=pos();
  ev(`(()=>{const h=document.querySelector('#howC .hcH'),r=h.getBoundingClientRect(),x=r.left+40,y=r.top+8,o={bubbles:true,pointerId:1,button:0};h.dispatchEvent(new PointerEvent('pointerdown',Object.assign({clientX:x,clientY:y},o)));h.dispatchEvent(new PointerEvent('pointermove',Object.assign({clientX:x-600,clientY:y+300},o)));h.dispatchEvent(new PointerEvent('pointerup',Object.assign({clientX:x-600,clientY:y+300},o)));})()`);
  await wait(200);const p1=pos();chk('kart sürüklenince yer değişti',Math.abs(p1[0]-(p0[0]-600))<3&&Math.abs(p1[1]-(p0[1]+300))<3,JSON.stringify([p0,p1]));
  ev(`howPlace()`);await wait(100);const p2=pos();chk('yeniden yerleşimde yerinde kalır',p2[0]===p1[0]&&p2[1]===p1[1],JSON.stringify(p2));
  const z=ev(`getComputedStyle(document.getElementById('howC')).zIndex`);chk('pencerenin üstünde',+z>70,z);
  const cl=ev(`(()=>{const b=document.querySelector('#howC .hcG');const r=b.getBoundingClientRect(),e=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);return b.contains(e);})()`);chk('taşınmış kartta düğme tıklanır',cl);
  ev(`(()=>{const h=document.querySelector('#howC .hcH');h.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));})()`);await wait(100);const p3=pos();chk('çift tık yerine döndürür',Math.abs(p3[0]-p0[0])<3&&Math.abs(p3[1]-p0[1])<3,JSON.stringify(p3));
  const d0=JSON.parse(ev(`(()=>{const a=document.querySelector('#modal .dlg').getBoundingClientRect();return JSON.stringify([a.left,a.top]);})()`));
  ev(`(()=>{const h=document.querySelector('#modal .dlg h2'),r=h.getBoundingClientRect(),x=r.left+60,y=r.top+10,o={bubbles:true,pointerId:2,button:0};h.dispatchEvent(new PointerEvent('pointerdown',Object.assign({clientX:x,clientY:y},o)));h.dispatchEvent(new PointerEvent('pointermove',Object.assign({clientX:x-200,clientY:y+50},o)));h.dispatchEvent(new PointerEvent('pointerup',Object.assign({clientX:x-200,clientY:y+50},o)));})()`);await wait(200);
  const d1=JSON.parse(ev(`(()=>{const a=document.querySelector('#modal .dlg').getBoundingClientRect();return JSON.stringify([a.left,a.top]);})()`));chk('pencere başlığından taşınır',Math.abs(d1[0]-d0[0]+200)<3&&Math.abs(d1[1]-d0[1]-50)<3,JSON.stringify([d0,d1]));
  ev(`(()=>{closeModal(false);setTool('line');})()`);await wait(300);const p4=pos();chk('başka araçta kart kendi yerinde',Math.abs(p4[1]-p0[1])<200,JSON.stringify(p4));
  log(`SONUÇ: ${ok}/${n}`);}
