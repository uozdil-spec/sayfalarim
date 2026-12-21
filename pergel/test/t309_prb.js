async function T(ev,log,W){
  log(ev(`(()=>{const c=Object.assign({},HCB0,INSAW,{ld:Object.assign({},HCLD0,HCB0.ld||{},INSHC.ld)});const R=hcbPlan(c);const O=awRes(c,R);const o={};
   for(const m of R.M){if(!m.A||!m.B)continue;const z0=Math.min(m.A[2],m.B[2]);if(z0>.4)continue;const k=m.k+(m.ek?'*':'');(o[k]=o[k]||[]).push([m.A.map(v=>+v.toFixed(3)),m.B.map(v=>+v.toFixed(3)),m.len&&+m.len.toFixed(3)]);}
   const AW=R.AW,ch=AW.cand.filter(q=>q.g.k===0&&AW.ch.has(q.key)).map(q=>({key:q.key,g:q.g,a:+q.a.toFixed(3),b:+q.b.toFixed(3),l:+q.l.toFixed(3),F:+q.F.toFixed(2),T:O.hold[q.key]&&+O.hold[q.key].toFixed(2)}));
   return JSON.stringify({W:R.W,hw:R.hw,h:R.h,xs:R.xs,ys:R.ys,P:Object.keys(R.P),ray:o.ray,n:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.length])),dk:(o.dkiris||[]).slice(0,2),ek:(o['dikme*']||[]).slice(0,6),ch,Pray:R.P.ray&&{n:R.P.ray.n,G:R.P.ray.G.G}});})()`));}
