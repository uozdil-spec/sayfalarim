/* yığma geriye dönük (t194/t195/t200 özü, yeni hesapla): Tablo 11.2/11.3, yük korunumu, kesme toplamı ve yeniden dağılımda korunum, rijitlik, NRd, NEd (NE ile), VRd elle, T, lento = boşluk, çakışma 0, sihirbaz binalarında uyarı 0 */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  let ok=true;const chk=(ad,c,info)=>{ok=ok&&!!c;log((c?'GEÇTİ ':'KALDI ')+ad+(info!==undefined?' '+JSON.stringify(info):''));};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());wsSet('ins');closeModal(false);})()`);
  const fk=ev(`[ygFk({fb:10,fm:5,grp:'I'},'ytugla').v,ygFk({fb:12.5,fm:15,grp:'II'},'ytugla').v,ygFk({fb:7,harc:'ince',grp:'I'},'ygaz').v,ygFvko({fm:5},'ytugla'),ygFvko({fm:10},'ygaz'),ygFvko({harc:'ince'},'ytas')]`);
  const ii=(a,b,f)=>a+(b-a)*f,e1=3.6+(5.3-3.6)*(5-2.5)/6.5,e2=ii(ii(4.5,5.5,.5),ii(6.0,7.4,.5),.5),e3=ii(3.1,5.7,.4);
  chk('Tablo 11.2 ara değer',Math.abs(fk[0]-e1)<1e-9&&Math.abs(fk[1]-e2)<1e-9&&Math.abs(fk[2]-e3)<1e-9,fk.slice(0,3));
  chk('Tablo 11.3 fvko',fk[3]===.2&&fk[4]===.2&&fk[5]==null,fk.slice(3));
  const base=`Object.assign({},BINA0,{nb:0,hz:3,hn:3,dos:'12',bc:'C25',ss:'0.8',s1:'0.25',zs:'ZC',bks:3,duv:true,pf:false,mer:false,ymal:'ytugla',yt:'',quiet:true})`;
  ev(`binaBuild(Object.assign(${base},{sys:'E22',nk:2,dx:'2*5',dy:'4.5'}));closeModal(false);Object.assign(yukDoc().yg=yukDoc().yg||{},{fb:10,fm:5,harc:'genel',grp:'I',gam:18});YGC=null;true`);
  const R=ev(`(()=>{const R=ygCalc();if(R.err)return {err:R.err};const P=R.kat.flatMap(k=>k.piers);
    const Gtot=(()=>{const u3=Math.pow(um(),3),y=yukDoc();let g=0;for(const e of doc.entities){if(e.kat==null)continue;if(isTasW(e))g+=18*okVol(e)*u3;else if(e.st&&e.st.k==='doseme'&&e.st.zt==null){const Pm=e.st.P.map(p=>[p[0]*um(),p[1]*um()]),a=Math.abs(Pm.reduce((s,p,i)=>{const r=Pm[(i+1)%Pm.length];return s+p[0]*r[1]-r[0]*p[1];},0))/2;g+=25*okVol(e)*u3+(+y.g||1.5)*a;}else if((e.st&&e.st.k!=='doseme'&&e.st.k!=='temel'&&e.st.zt==null)||(e.ar&&e.ar.k==='lento'))g+=25*okVol(e)*u3;}return g;})();
    const low=R.kat[0].piers.reduce((a,p)=>a+p.G,0);
    const sumV=R.kat.map(k=>[0,1].map(d=>k.piers.filter(p=>p.dir===d).reduce((a,p)=>a+p.VE,0)));
    const sumD=R.kat.map(k=>[0,1].map(d=>{const q=k.piers.filter(p=>p.dir===d&&p.VEd!=null);return [q.reduce((a,p)=>a+p.VEd,0),q.reduce((a,p)=>a+S4D()*p.VE,0)];}));
    function S4D(){return depSp(yukDoc()).D||2;}
    const pp=P.find(p=>p.VEd!=null&&p.sh&&p.sh.N>0);return {Gtot,low,sumV,sumD,Vk:R.Vk,Vt:R.Vt,Wt:R.Wt,T:R.T,E:R.E,fk:R.fk,fd:R.fd,fvko:R.fvko,gm:R.gm,
      p:{l:pp.l,t:pp.t,H:pp.H,k:pp.k,G:pp.G,Q:pp.Q,lam:pp.lam,NEd:pp.NEd,NRd:pp.NRd,NEa:pp.NEa||0,VEd:pp.VEd,sh:pp.sh,Mx:pp.Mx||0},D:S4D(),dr:R.kat.map(k=>k.dir.map(d=>d.dr)),ok:R.ok,n:P.length,lam:[...new Set(P.map(p=>p.lam))],fnd:(R.fnd||[]).length};})()`);
  if(R.err)chk('hesap çalıştı',false,R.err);else{
    chk('yük korunumu: en alt kat parçalarına inen G = tüm G',Math.abs(R.low-R.Gtot)<1e-6*R.Gtot,[R.low,R.Gtot]);
    chk('her kat ve doğrultuda Σ VE ≥ kat kesmesi',R.sumV.every((k,i)=>k.every(s=>s>=R.Vk[i]-1e-6)),[R.sumV,R.Vk]);
    chk('yeniden dağılım (11.3.6) kat toplamını değiştirmez: Σ VEd = Σ D·VE (fark < %0,5)',R.sumD.every(k=>k.every(([a,b])=>Math.abs(a-b)<=.005*b+1e-6)),R.sumD);
    const p0=R.p,E=R.E,G=.4*E,I=p0.t*p0.l**3/12,A=p0.t*p0.l,k=.5/(p0.H**3/(12*E*I)+p0.H/(1.2*G*A));
    chk('rijitlik Denk. 11.2 × 0,5 elle',Math.abs(k-p0.k)<1e-9*k,[k,p0.k]);
    const r=p0.H/p0.t,lam=r<=6?1:r<=10?.8:.7,NRd=lam*A*R.fd*1e3;
    chk('NRd = λ·A·fk/γm elle',Math.abs(NRd-p0.NRd)<1e-6&&p0.lam===lam,[NRd,p0.NRd,lam]);
    chk('NEd = max(1,4G+1,6Q; G+Q+|NE|)',Math.abs(p0.NEd-Math.max(1.4*p0.G+1.6*p0.Q,p0.G+p0.Q+p0.NEa))<1e-9,[p0.NEd,p0.NEa]);
    const sh=p0.sh,N=sh.N,M=sh.M,e=M/N,lc=Math.max(0,Math.min(p0.l,3*(p0.l/2-e))),sd=lc>0?N/(p0.t*lc)/1e3:0,fvk=Math.min(R.fvko+.4*sd,.10*10),fvd=fvk/R.gm,bb=Math.min(1.5,Math.max(1,p0.H/p0.l)),fvdo=R.fvko/R.gm,
      Va=fvd*1e3*p0.t*lc,Vb=p0.l*p0.t*(1.5*fvdo*1e3/bb)*Math.sqrt(1+N/(1.5*p0.l*p0.t*fvdo*1e3));
    chk('VRd = min(11.5a, 11.5b) elle',Math.abs(Math.min(Va,Vb)-sh.Vr)<1e-6*Math.max(1,sh.Vr),[Math.min(Va,Vb),sh.Vr,Va,Vb]);
    chk('M = VEd·H/2 + D·Mx',Math.abs(M-(p0.VEd*p0.H/2+R.D*p0.Mx))<1e-6*Math.max(1,M),[M,p0.VEd,p0.Mx,R.D]);
    const T1=.07*6**.75;chk('T = 0,07·HN^0,75',Math.abs(R.T-T1)<1e-9,[R.T,T1]);
    chk('öteleme oranları hesaplandı',R.dr.every(k=>k.every(x=>x>0)),R.dr);
    chk('duvar altı temel hesaplandı',R.fnd>0,R.fnd);
    log('bilgi '+JSON.stringify({Wt:R.Wt,Vt:R.Vt,fk:R.fk,ok:R.ok,n:R.n,lam:R.lam}));}
  ev(`yukDoc().yg={};YGC=null;true`);
  const e=ev(`(ygCalc().err||[]).join(' | ')`);chk('veri yoksa EKSİK: fb, fvko, γ',['fb','fvko','γ'].every(x=>e.includes(x)),e);
  const n=ev(`Object.assign(yukDoc().yg,{fb:10,fm:5,gam:18});YGC=null;showSolve();document.querySelectorAll('#modal table tr').length`);chk('Analiz et yığmada hesap penceresini açar',n>5,n);ev(`closeModal(false)`);
  for(const sy of ['E22','E21','E11']){
    ev(`binaBuild(Object.assign(${base},{sys:'${sy}',nk:2,dx:'3*5',dy:'2*4.5',ymal:'ygaz'}));closeModal(false);yukDoc().yg={fb:5,fm:10,harc:'ince',grp:'I',gam:8};YGC=null;true`);
    const a=ev(`(()=>{const R=ygCalc(),W=doc.entities.filter(isTasW),ac=W.reduce((a,e)=>a+(e.ar.ac||[]).length,0),ln=doc.entities.filter(e=>e.ar&&e.ar.k==='lento').length;return {err:R.err,add:R.err?0:R.kat.flatMap(k=>k.piers).filter(p=>p.sh&&p.sh.add>0).length,ac,ln,clash:(clashFind(true)||[]).length,uy:yigmaCheck(null).map(r=>r[1]).slice(0,4),fl:R.err?0:R.kat.flatMap(k=>k.piers).filter(p=>p.fl).length,fnd:R.err?0:(R.fnd||[]).length};})()`);
    chk(sy+': sihirbaz binasında yığma uyarısı yok, lento = boşluk, çakışma 0, temel hesabı',a.uy.length===0&&a.ln===a.ac&&a.clash===0&&a.fnd>0,a);
    if(sy!=='E22')chk(sy+': kesmeye hatıl/donatı katkısı + eğilme hesabı',a.add>0&&a.fl>0,[a.add,a.fl]);}
  chk('hata kaydı boş',!errs.length,errs.slice(0,3));
  log('SONUÇ: '+(ok?'GEÇTİ':'KALDI'));
}
