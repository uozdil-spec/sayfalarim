/* tanı 2: kararsız serbestliğin düğümü */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);})()`);
  const r=ev(`(()=>{
    skyFact=eval("("+skyFact.toString().replace("if(!(s>1e-12))throw new Error(","if(!(s>1e-12))throw window.__fi=i,new Error(")+")");
    window.__dgf=(P,map,nr,nm,J,M,sup,dmap,slv)=>{const fi=window.__fi;let rr=-1;for(let q=0;q<nr;q++)if(P[q]===fi)rr=q;const hits=[];for(let k=0;k<map.length;k++)if(map[k]&&map[k].some(t=>t[0]===rr&&t[1]))hits.push(k);window.__dg={fi,rr,nr,nm,hits:hits.slice(0,10).map(k=>{const j=Math.floor(k/6)+1,P0=J[j-1];return {j,c:k%6,p:[P0.x,P0.y,P0.z].map(v=>Math.round(v*1000)/1000),F:M.F.filter(f=>f.i===j||f.j===j).map(f=>[f.k,f.i,f.j,f.sec,f.ang||0].join(" ")),sup:sup.has(j),dia:dmap.get(j),slv:slv.has(j)};})};};
    const src=feSolve.toString().replace('TM.asm=performance.now();skyFact(SK);','TM.asm=performance.now();try{skyFact(SK);}catch(er){window.__dgf(P,map,nr,nm,J,M,sup,dmap,slv);throw er;}');
    feSolve=eval('('+src+')');
    const M=anaModel();let msg='ok';try{feSolve(M,yukDoc(),{});}catch(e){msg=e.message;}
    const bad=M.F.filter(f=>{const A=M.J[f.i-1],B=M.J[f.j-1];return Math.hypot(A.x-B.x,A.y-B.y,A.z-B.z)<1e-6;}).length;
    const secs=[...M.SEC.entries()].filter(([k,s])=>!(s.t2>0&&s.t3>0)).map(([k,s])=>k+JSON.stringify(s));
    return {fi:window.__fi,msg,dg:window.__dg,zeroL:bad,badSec:secs};})()`);
  log(JSON.stringify(r));
  log('hatalar: []');
}
