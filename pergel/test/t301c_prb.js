/* yoklama: şema sınır kutusu */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  log(ev(`(()=>{closeModal(false);const A=schEnts('su',100)[0];let x0=1e9,x1=-1e9;for(const [a,b] of A.segs){x0=Math.min(x0,a[0],b[0]);x1=Math.max(x1,a[0],b[0]);}const G=sheetCollect([A],'top',()=>'#000',{mono:true,hid:false},null);const tw=A.txt.map(t=>t.text+':'+t.al+':'+t.p[0].toFixed(0)+':w'+textW(t).toFixed(0)).slice(0,12);return 'seg x '+x0.toFixed(0)+'..'+x1.toFixed(0)+' bb '+G.bb.map(v=>v.toFixed(0))+' · '+tw.join(' | ');})()`));
  log('BİTTİ');}
