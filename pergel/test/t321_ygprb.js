/* yığma örnek ev yüksek depremde: hangi denetimler yetmiyor, neden; seçenek denemeleri (malzeme, sistem) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleYG()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('örnek '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  const SUM=`(lab)=>{YGC=null;dirtyN++;const R=ygCache();if(R.err)return lab+' HATA '+R.err.join(';');let n=0,b=0,um=0;const why={},worst=[];for(const k of R.kat)for(const p of k.piers){n++;const uV=p.VEd/(p.sh?p.sh.Vr:Infinity)||0,uN=p.NEd/p.NRd||0,uM=p.fl?p.fl.u:0,u=Math.max(uV,uN,uM);um=Math.max(um,u);
      if(!(p.okV&&p.okN&&p.okM!==false)){b++;const r=(!p.okV?'V':'')+(!p.okN?'N':'')+(p.okM===false?'M':'');why[r]=(why[r]||0)+1;}worst.push({u:+u.toFixed(2),uV:+uV.toFixed(2),uN:+uN.toFixed(2),uM:+uM.toFixed(2),L:p.L!=null?+(+p.L).toFixed(2):p.l});}
    worst.sort((a,b)=>b.u-a.u);const F=R.fnd||[],y=yukDoc(),chk=yigmaCheck();
    return lab+': '+JSON.stringify({ss:y.ss,s1:y.s1,sys:y.sys,T:+R.T.toFixed(3),Vt:Math.round(R.Vt),n,b,um:+um.toFixed(2),why,worst:worst.slice(0,6),fnd:[F.length,F.filter(f=>!f.ok).length],kural:chk.length,kurallar:[...new Set(chk.map(x=>x[1].slice(0,110)))].slice(0,8),uyari:(R.warn||[]).slice(0,4)});}`;
  log(ev(`(${SUM})('SS 0,3 örnek')`));
  log(ev(`(()=>{Object.assign(yukDoc(),{ss:'1.2',s1:'0.35'});return (${SUM})('SS 1,2');})()`));
  log(ev(`(()=>{Object.assign(yukDoc(),{ss:'0.8',s1:'0.22'});return (${SUM})('SS 0,8');})()`));
  log(ev(`(()=>{Object.assign(yukDoc(),{ss:'1.2',s1:'0.35'});const o=ygDoc(),k={fb:o.fb,fm:o.fm,harc:o.harc};Object.assign(o,{fb:25,fm:15});const r=(${SUM})('SS 1,2 fb25 fm15');Object.assign(o,k);return r+' | ygDoc '+JSON.stringify(k);})()`));
  log(ev(`(()=>{const y=yukDoc(),s0=y.sys;y.sys='E11';const r=(${SUM})('SS 1,2 E11 donatılı');y.sys=s0;return r;})()`));
  for(const rh of [.001,.002,.003])log(ev(`(()=>{const y=yukDoc(),o=ygDoc(),s0=y.sys;y.sys='E11';o.rh=${rh};const r=(${SUM})('SS 1,2 E11 ρh ${rh}');y.sys=s0;delete o.rh;return r;})()`));
  log(ev(`(()=>{const R=(YGC=null,dirtyN++,ygCache());const p=R.kat[0].piers.reduce((a,p)=>!a||p.VEd/p.sh.Vr>a.VEd/a.sh.Vr?p:a,null);return 'en kötü parça: '+JSON.stringify({l:p.l,t:p.t,H:p.H,VEd:p.VEd,Vr:p.sh&&p.sh.Vr,sh:p.sh,NEd:p.NEd});})()`));
  log('ygDoc: '+ev(`JSON.stringify(ygDoc())`)+' yuk: '+ev(`(()=>{const y=yukDoc();return JSON.stringify({sys:y.sys,ss:y.ss,s1:y.s1,zs:y.zs,bks:y.bks,R:y.R,D:y.D})})()`));
  log('hatalar: '+JSON.stringify(errs));}
