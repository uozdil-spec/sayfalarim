/* 7. aşama 2. adım: ahşap bina hesabı (awRes) — özet, kullanım oranları, örnek satırlar */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const cfg=new URLSearchParams(location.search).get('c')||'{}';
  log('hesap: '+ev(`(()=>{const c=Object.assign({},HCB0,INSAW,{ld:Object.assign({},HCLD0,HCB0.ld||{},INSHC.ld,{rg:+(HCLD0.rg+hcCatW(INSAW.mh)).toFixed(4),wm:+mntW().toFixed(4)})},${cfg});const t0=Date.now();const R=hcbPlan(c);if(R.w&&R.w.length)return 'w '+R.w.join(';');const O=awRes(c,R);const by={};
    for(const m of R.M){const r=m.r;const g=by[m.k]||(by[m.k]={n:0,c:0,u:0,b:0,d:0,arg:''});g.n++;if(r&&r.u!=null&&isFinite(r.u)){g.c++;if(r.u>g.u){g.u=r.u;g.arg=(r.W||[]).reduce((p,x)=>x.v!=null&&(!p||x.v>p.v)?x:p,null);g.arg=g.arg?g.arg.k+' '+(+g.arg.v).toFixed(3):'';}if(r.u>1+1e-9)g.b++;}if(r&&r.d)g.d=Math.max(g.d,r.d);}
    window.__AWR=R;return 'ms '+(Date.now()-t0)+' '+JSON.stringify(by)+' ÖZET '+JSON.stringify(O.rows.map(r=>r.k+' = '+r.v+' | '+r.lim+' | '+r.ok));})()`));
  log('örnek dikme: '+ev(`(()=>{const R=__AWR,m=R.M.filter(m=>m.k==='dikme'&&m.r&&m.r.f==='W').reduce((p,q)=>!p||q.r.u>p.r.u?q:p,null);return JSON.stringify({L:m.r.L,W:m.r.W});})()`));
  log('örnek levha: '+ev(`(()=>{const R=__AWR,m=R.M.filter(m=>m.k==='levha'&&m.r&&m.r.f==='W').reduce((p,q)=>!p||q.r.u>p.r.u?q:p,null);return m?JSON.stringify({L:m.r.L,W:m.r.W}):'yok';})()`));
  log('örnek kiriş: '+ev(`(()=>{const R=__AWR,m=R.M.filter(m=>m.k==='dkiris'&&m.r&&m.r.f==='W').reduce((p,q)=>!p||q.r.u>p.r.u?q:p,null);return JSON.stringify({L:m.r.L,W:m.r.W});})()`));
  log('örnek mertek: '+ev(`(()=>{const R=__AWR,m=R.M.find(m=>m.k==='mertek');return JSON.stringify({L:m.r.L,W:m.r.W});})()`));
  log('örnek bağ: '+ev(`(()=>{const R=__AWR,m=R.M.find(m=>m.k==='bag');return m?JSON.stringify({n:R.M.filter(m=>m.k==='bag').length,L:m.r.L,W:m.r.W}):'yok';})()`));
  log('uç dikme: '+ev(`(()=>{const R=__AWR,m=R.M.filter(m=>m.k==='dikme'&&m.r&&m.r.f==='W'&&/uç dikmesi/.test((m.r.L||[]).join())).reduce((p,q)=>!p||q.r.u>p.r.u?q:p,null);return m?JSON.stringify({ek:R.M.filter(m=>m.ek).length,L:m.r.L.slice(-2),W:m.r.W}):'yok';})()`));
  log('örnek lento: '+ev(`(()=>{const R=__AWR,m=R.M.filter(m=>m.k==='lento'&&m.r&&m.r.f==='W').reduce((p,q)=>!p||q.r.u>p.r.u?q:p,null);return JSON.stringify({L:m.r.L.slice(-1),W:m.r.W});})()`));
  log('hatalar: '+JSON.stringify(errs));}
