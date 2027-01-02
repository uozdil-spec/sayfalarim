/* t414 yoklama: kirişe oturan betonarme kiriş (ikincil kiriş) analizde ana kirişe bağlanıyor mu? 6×6 m tek göz, ortada ikincil kiriş. */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());S.ws='gen';wsSet('ins');})()`);await wait(300);
  for(const c of [{t:'iki ucu kirişte',b:[[3,0],[3,6]]},{t:'bir ucu kolonda',b:[[0,0],[6,3]]},{t:'ikincil yok',b:null}]){
    log('--- '+c.t);
    log(ev(`(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');const m=1/um(),K=strKat().k,c=${JSON.stringify(c)},P=(x,y)=>[x*m,y*m,K.kot*m];
      const oc=Object.assign({},strSet('kolon'),{ks:'40/40',up:false}),ob=Object.assign({},strSet('kiris'),{ks:'25/50',al:0});
      const L=[[0,0],[6,0],[6,6],[0,6]].map(q=>strKolon(P(...q),oc)).filter(Boolean);
      for(const [a,b] of [[[0,0],[6,0]],[[6,0],[6,6]],[[0,6],[6,6]],[[0,0],[0,6]]].concat(c.b?[c.b]:[])){const e=strBar('kiris',P(...a),P(...b),ob);if(e)L.push(e);}
      strCommit(L);const M=anaModel();let R=null,er='';try{R=feSolve(M,yukDoc(),{});}catch(x){er=x.message;}
      const z=j=>M.J[j-1],bm=M.F.filter(f=>f.k==='kiris');
      return JSON.stringify({J:M.J.length,F:M.F.length,kir:bm.map(f=>[f.e.ad,f.i,f.j]),er,app:R&&R.stat.applied,R:R&&R.stat.R.z,dz:R&&R.stat.dz,
        kesit:R&&M.F.map((f,k)=>{const r=resEl(R,R.EL.find(q=>q.f===f||q.f.id===f.id),resCases(R)[0]);const g=q=>r[q]&&[+(Math.min(...r[q])).toFixed(2),+(Math.max(...r[q])).toFixed(2)];return [f.e.ad,{M:g('M3'),V:g('V2')}];})});})()`));
  }
}
