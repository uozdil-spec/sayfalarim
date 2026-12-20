/* pis su: örnekler — kurulum, ÇŞB kuralları, YABANCI TS EN 12056-2 formül denetimi (Qww, kısmen dolu kapasite bağımsız Swamee–Jain), hacim πr²L, yapı ve borularla çakışma */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
    await wait(800);
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const auto=doc.entities.filter(e=>e.tes&&e.tes.k==='pis').length;const t0=performance.now();const R=pisBuild();const dt=performance.now()-t0;if(!R)return 'yok';
      const P=doc.entities.filter(e=>e.tes&&e.tes.k==='pis'),u=um(),c=ucm(),K=R.K;let vb=0,vf=0,bq=0,bc=0,mx=0;
      const cap=(di,J)=>{const d=di/1000,Rh=d/4,nu=1.31e-6,k=.001;let v=1;for(let i=0;i<30;i++){const Re=v*4*Rh/nu,lam=.25/Math.pow(Math.log10(k/(3.7*4*Rh)+5.74/Math.pow(Re,.9)),2);v=Math.sqrt(8*9.81*Rh*J/lam);}return v*Math.PI*d*d/8*1000;};
      for(const e of P){const t=e.tes;vb+=okVol(e)*u*u*u;vf+=Math.PI*Math.pow(t.od/2000,2)*t.L;if(!t.vent&&t.du>0&&t.q+1e-6<K*Math.sqrt(t.du))bq++;if(t.sl!=null&&!t.vent&&t.cap!=null){const cc=cap(t.di,t.sl/100);mx=Math.max(mx,Math.abs(cc-t.cap)/cc);if(t.q>cc*1.02)bc++;}}
      const obs=tesObs().concat(doc.entities.filter(e=>e.st&&e.st.k==='temel').map(e=>{const o=objMap.get(e.id),b=o&&o.userData.bb;return b&&!b.isEmpty()?{e,a:[b.min.x+O[0],b.min.y+O[1],b.min.z+O[2]],b:[b.max.x+O[0],b.max.y+O[1],b.max.z+O[2]]}:null;}).filter(Boolean));
      let hs=0;const hx={};for(const e of P){const t=e.tes;const q=tesHit(t.a,t.b,t.od/20*c-.3*c,obs);if(q){const k=(q.e.st?q.e.st.k:q.e.hcs?'hcs':'x')+':'+(t.stk?'iniş':t.vent?'hava':t.ana?'ana':'dal');hx[k]=(hx[k]||0)+1;if(!(q.e.st&&q.e.st.k==='perde')&&!q.e.hcs)hs++;}}
      const all=doc.entities.filter(e=>e.tes&&(e.tes.k==='pis'||e.tes.k==='su')&&e.tes.a);
      const sd=(p,q,r,s)=>{let m=Infinity;for(let k=0;k<=20;k++){const x=[p[0]+(q[0]-p[0])*k/20,p[1]+(q[1]-p[1])*k/20,p[2]+(q[2]-p[2])*k/20];const d=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],L2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];let t=L2?((x[0]-r[0])*d[0]+(x[1]-r[1])*d[1]+(x[2]-r[2])*d[2])/L2:0;t=Math.max(0,Math.min(1,t));m=Math.min(m,Math.hypot(x[0]-r[0]-d[0]*t,x[1]-r[1]-d[1]*t,x[2]-r[2]-d[2]*t));}return m;};
      const tch=(A,B)=>[A.a,A.b].some(p=>[B.a,B.b].some(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<1));
      let pp=0,ps=0;const ex=[];for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const A=all[i].tes,B=all[j].tes;if(A.k!=='pis'&&B.k!=='pis')continue;if(A.k===B.k&&tch(A,B))continue;
        let far=false;for(let k=0;k<3;k++)if(Math.max(A.a[k],A.b[k])<Math.min(B.a[k],B.b[k])-12||Math.max(B.a[k],B.b[k])<Math.min(A.a[k],A.b[k])-12)far=true;if(far)continue;
        if(sd(A.a,A.b,B.a,B.b)<(A.od+B.od)/20*c-.05){if(A.k===B.k)pp++;else ps++;if(ex.length<4)ex.push(all[i].ad+' '+A.a.map(v=>v.toFixed(0))+'→'+A.b.map(v=>v.toFixed(0))+' / '+all[j].ad+' '+B.a.map(v=>v.toFixed(0))+'→'+B.b.map(v=>v.toFixed(0)));}}
      const dn=archCheck().filter(x=>/pis su|drain/i.test(x.msg));
      return 'oto '+auto+' · süre '+dt.toFixed(0)+' ms · '+JSON.stringify(R)+' · boru '+P.length+' · hacim fark % '+(100*(vb-vf)/vf).toFixed(3)+' · Qww<K√ΣDU '+bq+' · kapasite bağımsız en büyük fark % '+(100*mx).toFixed(2)+' aşan '+bc+' · yapıyla '+JSON.stringify(hx)+' çakışma '+hs+' · pis-pis '+pp+' pis-su '+ps+' '+ex.join(' ; ')+' · denetim satırı '+dn.length;})()`));};
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev');
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
