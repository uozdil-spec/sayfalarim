/* örnek çelik bina hızlandırma: süreler + hızlı yolların aynı sonucu verdiği (kolon ayağı tasarımı, ek levhası önbelleği) */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}window.PF={};window.TABR=[];window.SPLR=[];window.DRS=new Map();
    const rec=(k,dt)=>{const r=PF[k]||(PF[k]={n:0,t:0});r.n++;r.t+=dt;};
    const W2=(nm,f)=>function(){const t=performance.now();try{return f.apply(this,arguments);}finally{rec(nm,performance.now()-t);}};
    window.PH='-';const WG=(nm,f)=>function*(){const p=PH;PH=nm;const t=performance.now();try{return yield* f.apply(this,arguments);}finally{PH=p;rec('G.'+nm,performance.now()-t);}};
    for(const nm of ['stTabRun','stlBase','stSplGeo','stSplGeoC','stFinGeo','stGusGeo','stEntSwap','occEntC','occEnt','wallRebuild','wallShape','occDress','b64e','stTabGeo','memRebuild','stSlabRe'])try{eval(nm+'=W2(nm,'+nm+')');}catch(e){}
    for(const nm of ['stArchG','stDesignG','stBuildG','stCutG','stSlabG','defFlushG','stConnG','stGusG','stTabG','stSplG'])try{eval(nm+'=WG(nm,'+nm+')');}catch(e){}
    const WO=(k,f)=>function(){const t=performance.now();try{return f.apply(OK,arguments);}finally{const dt=performance.now()-t;rec('OK.'+k,dt);if(k==='cut'||k==='cutAll'||k==='meshShape')rec(PH+'|'+k,dt);}};
    {const pr=Object.getPrototypeOf(OK);const ks=new Set(Object.keys(OK).concat(pr?Object.getOwnPropertyNames(pr):[]));for(const k of ks){if(k==='constructor')continue;try{if(typeof OK[k]==='function')OK[k]=WO(k,OK[k]);}catch(e){}}}
    const od=occDress;occDress=function(e,h){DRS.set(e,(DRS.get(e)||0)+1);return od.apply(this,arguments);};
    const tg=stTabDesignG;stTabDesignG=function*(e,cs,ext){const D=yield* tg(e,cs,ext);TABR.push({e,cs,ext,D});return D;};
    const sg=stSplGeoC;stSplGeoC=function(x,yv,zs,ax,D,GC){const G=sg(x,yv,zs,ax,D,GC);SPLR.push({x,yv,zs,ax,D,G});return G;};
    window.T0=performance.now();insSampleST();})()`);
  let s='';for(let i=0;i<900;i++){await wait(1000);s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('toplam sn: '+ev(`((performance.now()-T0)/1000).toFixed(1)`));
  log('profil (ms, sayı): '+ev(`JSON.stringify(Object.entries(PF).filter(a=>a[1].t>200).sort((a,b)=>b[1].t-a[1].t).map(([k,v])=>[k,Math.round(v.t),v.n]))`));
  log('occDress tekrar: '+ev(`(()=>{let n=0,d=0,mx=0;const by={};for(const [e,c] of DRS){n++;d+=c;mx=Math.max(mx,c);if(c>1){const k=e.stl?e.stl.k:e.ar?e.ar.k:e.st?e.st.k:e.bir?'bir':'?';by[k]=(by[k]||0)+c-1;}}return 'nesne '+n+' çağrı '+d+' en çok '+mx+' fazla '+JSON.stringify(by);})()`));
  /* kolon ayağı: hızlı arama = tam arama */
  log('ayak karşılaştırma: '+ev(`(()=>{let same=0,diff=[];const t=performance.now();for(const q of TABR){const F=drainG(stTabDesignG0(q.e,q.cs,q.ext));const a=JSON.stringify(q.D&&[q.D.o,q.D.kg,q.D.w.u,q.D.w.ok,q.D.w.c]),b=JSON.stringify(F&&[F.o,F.kg,F.w.u,F.w.ok,F.w.c]);if(a===b)same++;else diff.push((q.e.ad||'?')+' '+a.slice(0,200)+' | '+b.slice(0,200));}return same+'/'+TABR.length+' aynı, tam arama '+((performance.now()-t)/1000).toFixed(1)+' sn '+diff.join(' ;; ');})()`));
  /* ek levhası: önbellekten taşınan = doğrudan kurulan */
  log('ek karşılaştırma: '+ev(`(()=>{let same=0,bad=[];const V=h=>h?Math.abs(OK.getVolume(h)):0,B=h=>{if(!h)return [0,0,0,0,0,0];const b=OK.getBoundingBox(h);return [b.xmin,b.ymin,b.zmin,b.xmax,b.ymax,b.zmax];};
    let cmpN=0,cmpOk=0;for(const q of SPLR.slice(0,24)){WCALL=false;const Gs=stSplGeo(q.x,q.yv,q.zs,q.ax,q.D);WCALL=true;if(Gs&&q.G){cmpN++;if(Math.abs(V(Gs.h)-V(q.G.h))/Math.max(V(Gs.h),1e-12)<1e-7)cmpOk++;}}
    for(const q of SPLR){const G0=stSplGeo(q.x,q.yv,q.zs,q.ax,q.D);if(!G0||!q.G){bad.push('yok');continue;}let ok=true,info='';for(const k of ['h','hL','hU']){const v1=V(q.G[k]),v0=V(G0[k]),b1=B(q.G[k]),b0=B(G0[k]),dv=Math.abs(v1-v0)/Math.max(v0,1e-12),db=Math.max(...b1.map((x,i)=>Math.abs(x-b0[i])));if(dv>1e-9||db>1e-6){ok=false;info+=k+' dv '+dv.toExponential(2)+' db '+db.toExponential(2)+' ';}}if(q.G.nb!==G0.nb){ok=false;info+='nb';}if(ok)same++;else bad.push(info);}
    return same+'/'+SPLR.length+' aynı, delikler tek işlem = tek tek: '+cmpOk+'/'+cmpN+' '+bad.slice(0,4).join(' ;; ');})()`));
  log('ertelenen ağ: '+ev(`(()=>{let lz=0,nov=0,n=0;for(const e of doc.entities){if(e.br&&e.br.slice(0,3)==='\u00a7lz')lz++;if(e.t==='mesh'&&e.br){n++;if(!e.v||!e.v.length||!e.ex)nov++;}}return 'kalan geçici '+lz+', ağsız '+nov+' / '+n;})()`));
  log('ek ağı: '+ev(`(()=>{let same=0,bad=[];for(const e of doc.entities){if(!e.bir||e.bir.k!=='ek')continue;const z={};occDress(z,occShape(e));const bb=a=>{const m=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<a.length;i+=3)for(let j=0;j<3;j++){m[j]=Math.min(m[j],a[i+j]);m[j+3]=Math.max(m[j+3],a[i+j]);}return m;};
    const b1=bb(e.v),b0=bb(z.v),db=Math.max(...b1.map((x,i)=>Math.abs(x-b0[i])));if(e.v.length===z.v.length&&e.ex.length===z.ex.length&&e.fi.length===z.fi.length&&db<1e-3)same++;else bad.push(e.v.length+'/'+z.v.length+' '+e.ex.length+'/'+z.ex.length+' db '+db);}return same+' aynı '+bad.slice(0,3).join(' ;; ');})()`));
  log('duvar karşılaştırma: '+ev(`(()=>{let same=0,bad=[],t1=0,t0=0;for(const e of doc.entities){if(!e.wa||!e.ar||e.ar.k!=='duvar')continue;let a=performance.now();WCALL=true;const h1=wallShape(e);t1+=performance.now()-a;a=performance.now();WCALL=false;const h0=wallShape(e);t0+=performance.now()-a;WCALL=true;
    const v1=Math.abs(OK.getVolume(h1)),v0=Math.abs(OK.getVolume(h0)),d=Math.abs(v1-v0)/Math.max(v0,1e-12);if(d<1e-7)same++;else bad.push((e.ad||e.id)+' '+d.toExponential(2));}return same+' aynı, tek işlem '+(t1/1000).toFixed(1)+' sn, tek tek '+(t0/1000).toFixed(1)+' sn '+bad.slice(0,5).join(' ;; ');})()`));
  log('hacim: '+ev(`(()=>{const S={},L=[];for(const e of doc.entities){const k=e.stl?e.stl.k:e.ar?e.ar.k:e.st?e.st.k:e.bir?'bir':null;if(!k)continue;const h=occShape(e);if(!h)continue;const v=Math.abs(OK.getVolume(h));S[k]=S[k]||[0,0];S[k][0]+=v;S[k][1]++;if(e.stl||(e.ar&&e.ar.k==='duvar'))L.push([(e.ad||'')+'@'+(e.kat||''),v]);}
    L.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);let hs=5381;const str=L.map(x=>x[1].toPrecision(7)).join(',');for(let i=0;i<str.length;i++)hs=((hs*33)^str.charCodeAt(i))>>>0;
    return JSON.stringify(Object.fromEntries(Object.entries(S).map(([k,v])=>[k,[+v[0].toPrecision(9),v[1]]])))+' imza '+hs+' | '+str;})()`));
  log('özet: '+ev(`(()=>{const L=doc.entities.filter(e=>e.bir);const c={},u={};for(const e of L){c[e.bir.k]=(c[e.bir.k]||0)+1;if(e.bir.u!=null)u[e.bir.k]=Math.max(u[e.bir.k]||0,e.bir.u);}const bad=L.filter(e=>e.bir.ok===false).length;return JSON.stringify(c)+' en büyük '+JSON.stringify(u)+' yetmeyen '+bad+' ent '+doc.entities.length})()`));
  log('hata: '+ev(`String((window.__errs||[]).length)`));
}
