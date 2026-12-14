/* tanı: kararsız sistem — bağlantısız düğüm / yüzen bileşen */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);})()`);
  const r=ev(`(()=>{const M=anaModel(),J=M.J,n=J.length,sup=new Set(M.sup),deg=new Array(n+1).fill(0),adj=Array.from({length:n+1},()=>[]);
    for(const f of M.F){deg[f.i]++;deg[f.j]++;adj[f.i].push(f.j);adj[f.j].push(f.i);}
    for(const e of (M.SH||[]))for(const a of e.n){deg[a]++;for(const b of e.n)if(a!==b)adj[a].push(b);}
    const dia=new Map();(M.dia||[]).forEach((d,s)=>d.js.forEach(j=>dia.set(j,s)));
    const iso=[];for(let j=1;j<=n;j++)if(!deg[j]&&!sup.has(j))iso.push(j+':'+[J[j-1].x,J[j-1].y,J[j-1].z].map(v=>Math.round(v*100)/100).join(','));
    /* bileşenler: üye + diyafram */
    const comp=new Array(n+1).fill(-1);let nc=0;const dj=new Map();(M.dia||[]).forEach((d,s)=>dj.set(s,d.js));
    for(let s=1;s<=n;s++){if(comp[s]>=0)continue;const st=[s];comp[s]=nc;while(st.length){const a=st.pop();const nb=adj[a].slice();if(dia.has(a))nb.push(...dj.get(dia.get(a)));for(const b of nb)if(comp[b]<0){comp[b]=nc;st.push(b);}}nc++;}
    const cs=[];for(let c=0;c<nc;c++){const js=[];for(let j=1;j<=n;j++)if(comp[j]===c)js.push(j);const hasS=js.some(j=>sup.has(j));if(!hasS)cs.push({n:js.length,p:js.slice(0,6).map(j=>[J[j-1].x,J[j-1].y,J[j-1].z].map(v=>Math.round(v*100)/100).join(','))});}
    /* tek üyeli ve diyaframsız uç düğümler (sarkan kolon vb.) */
    const one=[];for(let j=1;j<=n;j++)if(deg[j]===1&&!sup.has(j)&&!dia.has(j)){const f=M.F.find(f=>f.i===j||f.j===j);one.push((f&&f.k)+' '+[J[j-1].x,J[j-1].y,J[j-1].z].map(v=>Math.round(v*100)/100).join(','));}
    const ks={};for(const f of M.F)ks[f.k]=(ks[f.k]||0)+1;
    return {nJ:n,nF:M.F.length,ks,sh:(M.SH||[]).length,dia:(M.dia||[]).length,sup:M.sup.length,iso:iso.slice(0,20),nIso:iso.length,floating:cs.slice(0,10),one:one.slice(0,30),nOne:one.length};})()`);
  log(JSON.stringify(r));
  const z=ev(`(()=>{const M=anaModel();const y=yukDoc();const o=skyFact;let info=null;skyFact=function(S){try{return o(S);}catch(e){const {n,fc,off,a}=S;info={n};throw e;}};try{feSolve(M,y,{});return 'ok';}catch(e){return e.message+' '+JSON.stringify(info);}finally{skyFact=o;}})()`);
  log('çözüm: '+z);
  log('hatalar: []');
}
