/* 5. aşama: çözücüde çelik eleman — mafsallı kiriş, kafes çapraz, kolon yönü (elle formül) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const mk=(L,y)=>`(()=>{loadDoc(newDoc());S.ws='ins';wsApply&&wsApply();const B=bldDoc();B.k=[{id:1,ad:'Zemin',kot:0,h:3.5}];B.ak=1;doc.yuk=Object.assign(${JSON.stringify(y||{})},{g:0,q:0});
    const L=${JSON.stringify(L)},es=[];for(const m of L){const e=stlEnt(m);if(!e)return 'yok '+m.n;e.kat=1;if(m.pin===false)e.stl.pin=false;es.push(e);}commit(es);return es.length;})()`;
  /* 1) portal: HE 260 B kolonlar, IPE 330 mafsallı kiriş 6 m, G 10 kN/m */
  log('1 kur: '+ev(mk([{k:'kolon',n:'HE 260 B',A:[0,0,0],B:[0,0,3.5]},{k:'kolon',n:'HE 260 B',A:[6,0,0],B:[6,0,3.5]},{k:'kiris',n:'IPE 330',A:[0,0,3.5],B:[6,0,3.5]}])));
  const r1=ev(`(()=>{const y=yukDoc(),M=anaModel();const bm=M.F.find(f=>f.k==='kiris');M.LD.push({f:bm.id,pat:'G',ra:0,rb:1,wa:10,wb:10});const R=feSolve(M,y,{});
    const U={u:R.uC.G,f:{G:1}},uf=R.full(U.u),o={};for(const el of R.EL){const r=resEl(R,el,uf,U.f),n=r.M3.length;o[el.f.k+el.f.id]={M3:[r.M3[0],r.M3[(n-1)/2],r.M3[n-1]].map(v=>+v.toFixed(3)),M2:[r.M2[0],r.M2[n-1]].map(v=>+v.toFixed(3)),N:[r.N[0],r.N[n-1]].map(v=>+v.toFixed(3)),V2:[r.V2[0],r.V2[n-1]].map(v=>+v.toFixed(3))};}
    o.sec=[...M.SEC.values()].map(s=>s.nm+' A'+s.pr.A.toExponential(3)+' I3 '+s.pr.I3.toExponential(3)+' I2 '+s.pr.I2.toExponential(3)+' J '+s.pr.J.toExponential(3));o.Wself=+M.W.self.toFixed(3);return o;})()`);
  log('1 sonuç: '+JSON.stringify(r1));
  /* 2) tek göz X çapraz: IPE 330 kolon (sw=0 → derinlik Y), Boru 114.3x4 çapraz; k = 2EA cos²θ/Lb + 2·3E·I2/h³ */
  log('2 kur: '+ev(mk([{k:'kolon',n:'IPE 330',A:[0,0,0],B:[0,0,3.5]},{k:'kolon',n:'IPE 330',A:[6,0,0],B:[6,0,3.5]},{k:'kiris',n:'IPE 330',A:[0,0,3.5],B:[6,0,3.5]},
    {k:'capraz',n:'Boru 114.3x4',A:[0,0,0],B:[6,0,3.5]},{k:'capraz',n:'Boru 114.3x4',A:[6,0,0],B:[0,0,3.5]}])));
  const r2=ev(`(()=>{const y=yukDoc(),M=anaModel(),R=feSolve(M,y,{});const md=R.modes.find(q=>q.mx>.9),mt=R.mass.reduce((a,b)=>a+b,0),k=mt*(2*Math.PI/md.T)**2;
    const pb=stlFeP(stlGet('Boru 114.3x4')),pc=stlFeP(stlGet('IPE 330')),Lb=Math.hypot(6,3.5),c=6/Lb,t=3.5/6,kA=1/(Lb/(2*pb.E*pb.A*c*c)+2*(t/2)**2*3.5/(pc.E*pc.A))+2*3*pc.E*pc.I2/3.5**3;
    const col=doc.entities.find(e=>e.stl&&e.stl.k==='kolon'),b=occBB(col),P=b.P,ext=i=>Math.max(...P.map(p=>p[i]))-Math.min(...P.map(p=>p[i]));
    return {T:md.T,mx:md.mx,mt,k:+k.toFixed(1),kA:+kA.toFixed(1),fark:+((k/kA-1)*100).toFixed(4)+' %',ang:M.F.filter(f=>f.k==='kolon').map(f=>f.ang),bb:[ext(0),ext(1)].map(v=>+(v*um()).toFixed(4)),modes:R.modes.map(q=>[+q.T.toFixed(4),+q.mx.toFixed(3),+q.my.toFixed(3)])};})()`);
  log('2 sonuç: '+JSON.stringify(r2));
  /* 3) C13 deprem listesinde, Ct */
  log('3 C13: '+ev(`JSON.stringify([DEP.sys.C13,DEP2.Ct.C13,DEP2.Ct.C11,DEP2.Ct.C31])`));
  /* 4) ana kiriş (Y) ortasına tali kiriş: tali G 10 kN/m 6 m → mesnet 30 kN → ana kiriş ortası M = 30·6/4 = 45 kNm, uçlar 0 */
  log('4 kur: '+ev(mk([{k:'kolon',n:'HE 240 B',A:[0,0,0],B:[0,0,3.5]},{k:'kolon',n:'HE 240 B',A:[0,6,0],B:[0,6,3.5]},{k:'kolon',n:'HE 240 B',A:[6,3,0],B:[6,3,3.5]},
    {k:'kiris',n:'IPE 330',A:[0,0,3.5],B:[0,6,3.5]},{k:'kiris',n:'IPE 270',A:[0,3,3.5],B:[6,3,3.5]}])));
  const r4=ev(`(()=>{const y=yukDoc(),M=anaModel();const sb=M.F.filter(f=>f.k==='kiris'&&Math.abs(f.A[1]-f.B[1])<1e-6);const bm=sb[0];M.LD.push({f:bm.id,pat:'G',ra:0,rb:1,wa:10,wb:10});const R=feSolve(M,y,{});
    const U={u:R.uC.G,f:{G:1}},uf=R.full(U.u),o={n:M.F.filter(f=>f.k==='kiris').length,rel:M.F.filter(f=>f.k==='kiris').map(f=>f.rel+'/'+f.seg2)};for(const el of R.EL){if(el.f.k!=='kiris')continue;const r=resEl(R,el,uf,U.f),n=r.M3.length;o[el.f.id]=[r.M3[0],r.M3[(n-1)/2],r.M3[n-1]].map(v=>+v.toFixed(3));}
    o.denge=+(R.stat?R.stat.Rz||0:0).toFixed(3);return o;})()`);
  log('4 sonuç: '+JSON.stringify(r4));
  log('hatalar: '+JSON.stringify(errs));
}
