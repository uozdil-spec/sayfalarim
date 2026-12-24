/* t339: sürekli temelde (perdeli bina) kolon + perde zımbalaması — rijit şerit (TS 500 8.3.1, perdede YORUM) ve elastik zemin (TBDY 7.11.7);
   bodrumsuz binada iki aşama kapalı (bod.on false → tasarım tek aşamalı, kuvvetler değişmez); elle: rijit kolon Vpr = γ·fctd·up·d */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));let nOk=0,nNo=0;const ok=(c,t)=>{if(c)nOk++;else{nNo++;log('✗ '+t);}};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());S.ws='gen';wsSet('ins');const c=Object.assign({},BINA0,{nk:3,nb:0,sys:'A15',tem:'surekli',temk:'120/80',ss:'1.2',s1:'.35'});binaBuild(c);closeModal(false);})()`);await wait(3000);
  log('bina: '+ev(`(()=>{const n=k=>doc.entities.filter(e=>e.st&&e.st.k===k).length;return 'kolon '+n('kolon')+' perde '+n('perde')+' temel '+n('temel');})()`));
  ev(`(()=>{const z=zemDoc();zemSet({mode:'qt',v:250,ks:null});const y=yukDoc();window.__R=feSolve(anaModel(),y,{crack:true});})()`);await wait(300);
  const rg=JSON.parse(ev(`JSON.stringify((()=>{const R=__R,o=Object.assign({},fndOpt(S.don||RCDEF),{zm:'rijit'}),L=rcAllStrip(R,null,o),m0=L.filter(r=>r.punPw&&r.punPw.pu);const bod=R.bod;
    const one=m0.sort((a,b)=>b.pun-a.pun)[0];let hand=null;if(one){const pu=one.punPw.pu,m=one.m,d=(one.H-YON.ts500.temCc-20)/1000;hand={ad:one.punAd,Vpr:pu.Vpr,VprE:pu.g*m.fctd*1000*pu.up*d,eda:pu.eda,up:pu.up,g:pu.g};}
    const w=L.filter(r=>r.tW&&r.tW.length);return {n:L.length,nPun:m0.length,bod:bod?{on:bod.on}:null,hand,walls:w.length,wMax:Math.max(0,...L.map(r=>r.punW||0)),cMax:Math.max(0,...L.map(r=>r.pun||0)),ok:L.filter(r=>r.ok).length,warn:[...new Set(L.flatMap(r=>r.w.filter(x=>/ımbalam/.test(x))))].slice(0,4)};})())`));
  log('rijit şerit: '+JSON.stringify(rg));ok(rg.nPun>0,'rijit şeritte kolon zımbalaması var');if(rg.hand)ok(Math.abs(rg.hand.Vpr-rg.hand.VprE)<1e-6*Math.max(1,rg.hand.Vpr),'rijit şerit kolon Vpr elle');ok(rg.walls>0,'rijit şeritte perde zımbalaması (TS 500, YORUM)');
  ev(`zemSet({ks:14000})`);await wait(200);
  const fe=JSON.parse(ev(`JSON.stringify((()=>{const R=__R,o=fndOpt(S.don||RCDEF),t0=performance.now(),L=rcAllStrip(R,null,o),t1=performance.now();return {n:L.length,fe:L.filter(r=>r.fe).length,p7:L.reduce((a,r)=>a+(r.p7||[]).length,0),wMax:Math.max(0,...L.map(r=>r.punW||0)),wAd:(L.slice().sort((a,b)=>(b.punW||0)-(a.punW||0))[0]||{}).punWAd,cMax:Math.max(0,...L.map(r=>r.pun||0)),c7:Math.max(0,...L.map(r=>r.p7C?r.p7C.r:0)),t:(t1-t0)/1000,ok:L.filter(r=>r.ok).length};})())`));
  log('elastik şerit: '+JSON.stringify(fe));ok(fe.fe>0&&fe.p7===0&&fe.wMax>0,'elastik şeritte 7.11.7 yok (kirişsiz plak temel değil), perdede TS 500');
  log('iki aşama kapalı: '+ev(`(()=>{const R=__R;return 'bod '+(R.bod?JSON.stringify({on:R.bod.on,a:R.bod.a}):'yok')+' · bodF aynen '+(bodF(R,R.EL[0],{EX:1,EY:.3})&&bodF(R,R.EL[0],{EX:1,EY:.3}).E1X==null);})()`));
  log('SONUÇ: '+nOk+' geçti, '+nNo+' kaldı · hata: '+errs.length+' '+errs.slice(0,3).join(' | '));
}
