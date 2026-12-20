/* 6. aşama: yığma örnek ev — kurulum, yığma denetimi, imar denetimi, duvar hesabı, çakışma, eşya yerleşimi */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.message||String(x)).join(' ').slice(0,200));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleYG()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready|⚠/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('modal: '+ev(`(document.querySelector('#modal')||{}).textContent.slice(0,1400)`));
  log('toast: '+ev(`(document.querySelector('#toast')||{}).textContent`));
  const r=ev(`(()=>{const n=f=>doc.entities.filter(f).length;return {ents:doc.entities.length,kat:bldDoc().k.map(k=>k.ad+' '+k.kot+'/'+k.h).join(','),tek:bldDoc().tek,W:n(isTasW),part:n(e=>e.ar&&e.ar.k==='duvar'&&!isTasW(e)),YH:n(e=>e.st&&e.st.k==='kiris'&&e.st.tip==='hatil'),DH:n(e=>e.st&&e.st.k==='kolon'&&e.st.tip==='hatil'),LN:n(e=>e.ar&&e.ar.k==='lento'),
    dos:n(e=>e.st&&e.st.k==='doseme'),tem:n(e=>e.st&&e.st.k==='temel'),mer:n(e=>e.ar&&e.ar.k==='merdiven'),kor:n(e=>e.ar&&e.ar.k==='korkuluk'),pr:n(e=>e.ar&&e.ar.k==='parapet'),fur:n(e=>e.t==='prefab'),ac:doc.entities.flatMap(e=>(e.ar&&e.ar.ac)||[]).length,
    tes:n(e=>e.tes),el:n(e=>e.el),cat:n(e=>e.ar&&/cat/.test(e.ar.k||'')),smp:JSON.stringify(doc.smp)};})()`);
  log(JSON.stringify(r));
  const yc=ev(`(()=>{const L=yigmaCheck(null);return {n:L.length,s:L.slice(0,25).map(q=>(q[0]&&q[0].ad||'?')+': '+q[1])};})()`);log('yığma denetimi: '+JSON.stringify(yc,null,1));
  const ac=ev(`(()=>{const A=archCheck(null);const bad=A.filter(a=>a.ok===false),nul=A.filter(a=>a.ok==null);return {n:A.length,bad:bad.length,nul:nul.length,s:bad.slice(0,25).map(a=>(a.e&&a.e.ad||'')+' '+a.msg),u:nul.slice(0,12).map(a=>a.msg.slice(0,140))};})()`);log('imar denetimi: '+JSON.stringify(ac,null,1));
  const cl=ev(`(()=>{const L=clashFind();const nm=e=>e?(e.ad||(e.ar&&e.ar.k)||(e.st&&e.st.k+'/'+e.st.tip)||e.t):'?';return {n:L.length,s:L.slice(0,25).map(q=>nm(q.a)+' × '+nm(q.b)+' '+(q.v!=null?(+q.v).toFixed(4):'')+' '+(q.m||q.msg||''))};})()`);log('çakışma: '+JSON.stringify(cl));
  const yr=ev(`(()=>{const R=ygCalc();if(R.err)return {err:R.err};const o={ok:R.ok,T:+R.T.toFixed(3),Vt:+R.Vt.toFixed(1),Wt:+R.Wt.toFixed(1),fk:R.fk,warn:R.warn.slice(0,8),kat:[]};
    for(const k of R.kat){const P=k.piers;o.kat.push({K:k.K.ad,dir:k.dir.map(d=>({d:d.d,V:+(d.V||0).toFixed(1),dr:d.dr&&+d.dr.toExponential(2),okD:d.okD,err:d.err})),n:P.length,
      bad:P.filter(p=>!(p.okV&&p.okN)).map(p=>(p.w.ad||'')+' l'+p.l.toFixed(2)+' VEd'+(p.VEd||0).toFixed(1)+' Vr'+(p.sh?p.sh.Vr.toFixed(1):'-')+' N'+(p.NEd||0).toFixed(0)+'/'+(p.NRd||0).toFixed(0)).slice(0,10),
      uV:+Math.max(...P.map(p=>p.sh?p.VEd/p.sh.Vr:0)).toFixed(3),sum:[0,1].map(d=>{const Q=P.filter(p=>p.dir===d);return +(Q.reduce((a,p)=>a+p.VEd,0)-Q.reduce((a,p)=>a+p.VEd0,0)).toFixed(6);}),rd:P.filter(p=>Math.abs(p.rd)>1e-6).map(p=>(p.w.ad||'')+' l'+p.l.toFixed(2)+' '+(p.rd*100).toFixed(1)+'% u'+(p.VEd/p.sh.Vr).toFixed(2)),uN:+Math.max(...P.map(p=>p.NEd/p.NRd)).toFixed(3),uM:+Math.max(...P.map(p=>p.fl?p.fl.u:0)).toFixed(3),flBad:P.filter(p=>p.fl&&!p.fl.ok).map(p=>(p.w.ad||'')+' l'+p.l.toFixed(2)+' M'+p.fl.MEd.toFixed(1)+'/'+p.fl.MRd.toFixed(1)+' duct'+p.fl.duct+' x'+p.fl.x.toFixed(3)+' nAs'+p.fl.nAs).slice(0,8),
      fl:P.slice(0,4).map(p=>p.fl&&{w:p.w.ad,l:+p.l.toFixed(2),M:+p.fl.MEd.toFixed(1),MRd:+p.fl.MRd.toFixed(1),N:+p.fl.N.toFixed(1),x:+p.fl.x.toFixed(3),es:p.fl.es,nAs:p.fl.nAs,NE:+p.NE.toFixed(1),Mx:+p.Mx.toFixed(1),ot:p.ot&&{Mi:+p.ot.Mi.toFixed(1),Ml:+p.ot.Ml.toFixed(1),Mp:+p.ot.Mp.toFixed(1),Mc:+p.ot.Mc.toFixed(1),n:p.ot.n}}),
      NEmax:+Math.max(...P.map(p=>p.NE||0)).toFixed(1)});}return o;})()`);log('yığma hesabı: '+JSON.stringify(yr,null,1));
  /* eşyalar: kutusu taşıyıcı/bölme duvara, hatıla, merdivene girmesin */
  const fu=ev(`(()=>{const out=[];const obs=doc.entities.filter(e=>(e.wa||(e.st&&e.st.k==='kolon')||(e.ar&&(e.ar.k==='merdiven'||e.ar.k==='korkuluk'))));for(const f of doc.entities.filter(e=>e.t==='prefab')){const o=objMap.get(f.id);if(!o)continue;const b=new THREE.Box3().setFromObject(o);b.expandByScalar(-stCm(1));
      for(const q of obs){if(q.kat!==f.kat)continue;const b2=occBB(q);if(!b2)continue;const X=b2.P.map(p=>p[0]),Y=b2.P.map(p=>p[1]);if(b.max.x>Math.min(...X)&&b.min.x<Math.max(...X)&&b.max.y>Math.min(...Y)&&b.min.y<Math.max(...Y)&&b.max.z>b2.z[0]&&b.min.z<b2.z[1]){
        /* duvar kutusu eğik değil: kutu çakışması yeterli */out.push(f.k+'@'+(f.p[0]*um()).toFixed(2)+','+(f.p[1]*um()).toFixed(2)+' ↔ '+(q.ad||q.ar&&q.ar.k||q.st&&q.st.k));}}}return out;})()`);log('eşya çakışması: '+JSON.stringify(fu));
  const pr=ev(`(()=>{const w=doc.entities.find(e=>e.ad==='YD109');if(!w)return 'yok';return {a:w.wa.a,b:w.wa.b,off:w.wa.off,t:w.wa.t,ac:(w.ar.ac||[]).map(o=>[o.k,+o.s.toFixed(2),o.w]),near:doc.entities.filter(q=>isTasW(q)&&q.kat===w.kat&&q!==w).map(q=>q.ad+' '+q.wa.a.map(v=>+v.toFixed(1))+'→'+q.wa.b.map(v=>+v.toFixed(1))+' off'+(+(q.wa.off||0).toFixed(1))).slice(0,40)};})()`);log('YD109: '+JSON.stringify(pr));
  const fd=ev(`(()=>{const R=ygCache();return (R.fnd||[]).map(f=>f.ad+' B'+f.B.toFixed(2)+' L'+f.L.toFixed(2)+' on'+f.on.length+' sS'+f.sS.toFixed(1)+' sD'+f.sD.toFixed(1)+' sE'+f.sE.toFixed(1)+' M'+f.M.toFixed(2)+' '+(f.tr.fail?'FAIL':'Ø'+f.tr.ph+'/'+f.tr.s)+' V'+f.Vd.toFixed(1)+'/'+f.Vc.toFixed(1)+' ok'+f.ok);})()`);log('temeller: '+JSON.stringify(fd,null,1));
  const ui=ev(`(()=>{const o={};o.resv=!!(RESV&&RESV.yg);o.hid=RESV&&RESV.hid;resShow(true);o.bar=(document.querySelector('#resBar')||{}).textContent.slice(0,300);o.leg=JSON.stringify(RESV.leg);
    const w=doc.entities.find(e=>e.ad==='YD104');showYgCalc(w);o.wcard=(document.querySelector('#modal')||{}).textContent.length;o.wtxt=(document.querySelector('#modal')||{}).textContent.slice(0,600);closeModal(false);
    const f=doc.entities.find(e=>e.st&&e.st.k==='temel');showYgCalc(f);o.fcard=(document.querySelector('#modal')||{}).textContent.slice(0,500);closeModal(false);
    showYigma();o.yig=(document.querySelector('#modal')||{}).textContent.length;o.ybtn=[...document.querySelectorAll('#modal button')].map(b=>b.textContent).join('|');closeModal(false);
    sel.clear();sel.add(w.id);uiProps();o.props=(document.querySelector('#props')||document.body).textContent.includes('Hesap adımları');sel.clear();uiProps();return o;})()`);log('arayüz: '+JSON.stringify(ui,null,1));
  const sv=ev(`(()=>{const j=JSON.stringify(cleanDoc(doc));const n=doc.entities.length;loadDoc(JSON.parse(j));YGC=null;const R=ygCache();return {kb:Math.round(j.length/1024),n,n2:doc.entities.length,ok:R.ok,np:R.kat?R.kat.reduce((a,k)=>a+k.piers.length,0):0};})()`);log('kaydet-aç: '+JSON.stringify(sv));
  log('hatalar: '+JSON.stringify(errs.slice(0,10)));
}
