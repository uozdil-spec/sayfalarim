/* denetim: merdiven sahanlığına açılan kapı kanadı (Yangın 41/5) ve baş yüksekliği (41/6) — dört örnek + bilerek bozulmuş durum + Düzelt */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
    await wait(800);
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const t0=performance.now(),A=archCheck(),dt=performance.now()-t0;const sw=A.filter(x=>/kanadı/.test(x.msg)),hd=A.filter(x=>/baş yüksekliği/.test(x.msg));
      const sm=a=>a.map(x=>(x.ok===true?'✓':x.ok===false?'✗':'?')+' '+x.msg.slice(0,150)).join(' | ');
      let o='süre '+dt.toFixed(0)+' ms · yetmeyen '+A.filter(x=>x.ok===false).length+' · kanat '+sw.length+' ['+sm(sw.slice(0,3))+'] · baş '+hd.length+' ['+sm(hd.slice(0,4))+']';
      /* bozulmuş: merdiven boşluğunu 60 cm kısalt (başlangıcı ileri al) */
      const B=bldDoc(),st=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven'&&e.ar.a&&e.ar.b&&B.k.some(k=>Math.abs(k.kot-((katOf(e.kat)||{}).kot+(katOf(e.kat)||{}).h))<.02));
      if(st){const a0=st.ar.a.slice(),L0=st.ar.L,du=[st.ar.b[0]-st.ar.a[0],st.ar.b[1]-st.ar.a[1]],n=Math.hypot(...du);st.ar.a=[a0[0]+du[0]/n*stCm(60),a0[1]+du[1]/n*stCm(60)];st.ar.b=[st.ar.b[0]+du[0]/n*stCm(60),st.ar.b[1]+du[1]/n*stCm(60)];st.ar.L=+(L0-.6).toFixed(3);
        const sl=doc.entities.filter(q=>q.kat===st.kat&&q.st&&q.st.k==='doseme');for(const q of sl)memRebuild(q);
        let h=archCheck(st.kat).filter(x=>x.e===st&&/baş yüksekliği/.test(x.msg));{const A=st.ar,f=(archHead(st,210).fails||[]),F=archStairFrame(st),r=v=>v==null?v:(Array.isArray(v)?v.map(r):+(v*um()).toFixed(3));o+=' DBG a '+JSON.stringify(r(A.a))+' b '+JSON.stringify(r(A.b))+' sa '+JSON.stringify(r(A.sa))+' sb '+JSON.stringify(r(A.sb))+' L '+A.L+' dH '+A.dH+' kw '+A.kw+' goz '+A.goz+' w '+A.w+' S0 '+JSON.stringify(F&&r(F.S0))+' du '+JSON.stringify(F&&F.du)+' dv '+JSON.stringify(F&&F.dv)+' fu '+JSON.stringify(f.map(x=>[x.u,x.b,Math.round(x.cl)]).filter((x,i,A)=>i===0||x[0]!==A[i-1][0]||x[1]!==A[i-1][1]).slice(0,20));}if(!(archHead(st,210).fails||[]).length){const bS=occBB(st),X=bS.P.map(p=>p[0]),Y=bS.P.map(p=>p[1]);o+=' PRB st z '+JSON.stringify(bS.z.map(v=>+(v*um()).toFixed(2)))+' '+JSON.stringify(doc.entities.filter(q=>q!==st&&!q.cg).map(q=>{let b=null;try{b=occBB(q);}catch(_){}return [q,b];}).filter(([q,b])=>b&&b.z&&!(Math.max(...b.P.map(p=>p[0]))<Math.min(...X)||Math.min(...b.P.map(p=>p[0]))>Math.max(...X)||Math.max(...b.P.map(p=>p[1]))<Math.min(...Y)||Math.min(...b.P.map(p=>p[1]))>Math.max(...Y))&&b.z[0]<bS.z[1]+stCm(400)&&b.z[1]>bS.z[0]).slice(0,25).map(([q,b])=>(q.ad||'?')+':'+q.t+':'+(q.br?1:0)+':'+(q.st&&q.st.k||q.ar&&q.ar.k||'')+':'+q.kat+':'+b.z.map(v=>(v*um()).toFixed(2)).join('-')));}o+=' ·· boşluk kısaltıldı: '+sm(h)+' fix '+!!(h[0]&&h[0].fix)+' st.kat '+st.kat+' by '+JSON.stringify([...new Set((archHead(st,210).fails||[]).map(f=>f.by?(f.by.ad+'/'+f.by.kat+'/'+(f.by.st&&f.by.st.k)+'/'+f.b):'-'))]);
        if(h[0]&&h[0].fix){const v0=sl.reduce((a,q)=>a+okVol(q),0);h[0].fix.fn();const v1=sl.reduce((a,q)=>a+okVol(q),0);h=archCheck(st.kat).filter(x=>x.e===st&&/baş yüksekliği/.test(x.msg));o+=' → düzeltildi: '+sm(h)+' döşemeden çıkan '+((v0-v1)*Math.pow(um(),3)).toFixed(4)+' m³ hx '+JSON.stringify((st.ar.hx||[]).map(P=>P.map(p=>p.map(v=>+(v*um()).toFixed(3)))));}}
      /* bozulmuş: sahanlığa bakan bir kapıyı sahanlığa doğru aç */
      let done=false;for(const K of B.k){if(done)break;const R=archRooms(K.id);if(!R.length)continue;const LR=archLandRooms(K,R);for(const D of R.doors||[]){const sw=D.ac.sw===-1?-1:1,oR=sw>0?D.b:D.a;if(oR&&oR!=='out'&&LR.includes(oR)){D.ac.sw=-sw;D.ac.w=150;D.ac.dk=false;try{wallRebuild(D.e);}catch(er){o+=' rebuild hata '+er.message;}
          let it=archCheck(K.id).filter(x=>/kanadı/.test(x.msg)&&x.e===D.e&&x.msg.indexOf(D.ac.ad||'§')>=0);o+=' ·· kapı ters: '+sm(it)+' fix '+!!(it[0]&&it[0].fix);if(it[0]&&it[0].fix){it[0].fix.fn();it=archCheck(K.id).filter(x=>/kanadı/.test(x.msg)&&x.e===D.e&&x.msg.indexOf(D.ac.ad||'§')>=0);o+=' → '+sm(it)+' sw '+D.ac.sw;}done=true;break;}}}
      return o;})()`));};
  if(on('ks'))await run('insSample','küçük betonarme');
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev');
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
