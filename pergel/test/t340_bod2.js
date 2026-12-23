/* t340: bodrumlu binada iki aşamalı göreli kat ötelemesi + mod birleştirmede iki aşama (TBDY 4.8.5) + zımbalama çirozu metrajı (7.11.10–11).
   Bağımsız denetimler (Pergel'in kendi yolunu kullanmadan):
   (a) 4.9.1.1: öteleme yükü kd = mt·SaR(T1)/VtE;
   (b) ELF iki aşamalı öteleme: yoğuşturulmuş rijitlik (stat.Kc) ile kendi çözümümüz + rijit diyafram kinematiği, eleman başına δ = (R/I)(|Δ0|+|Δt|) [+ 2,5(|Δ0₂|+|Δt₂|) bodrumda];
   (c) modal: esneklik matrisi (Kc⁻¹) alt kümesiyle kendi özdeğer çözümümüz (Jacobi), kendi CQC; Vtx, β, 2. durum V, E1 taban kesmesi (Kc·U), modal öteleme;
   (d) çiroz: ρ, adet/m², aralık, bölge, metraj kg = adet·boy·πØ²/4·7850;
   (e) arayüz TR/EN, telefon */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));let nOk=0,nNo=0;const ok=(c,t)=>{if(c)nOk++;else{nNo++;log('✗ '+t);}};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev('insSampleRC()');let ms='';for(let i=0;i<600;i++){await wait(500);ms=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(ms)&&!/hazırlanıyor/.test(ms))break;}
  ev('closeModal(false)');
  /* ortak yardımcılar sayfaya */
  ev(`window.__H={
    solve(K,b){const n=b.length,A=K.map((r,i)=>Array.from(r).concat([b[i]]));for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;[A[k],A[p]]=[A[p],A[k]];for(let i=0;i<n;i++){if(i===k)continue;const f=A[i][k]/A[k][k];if(!f)continue;for(let j=k;j<=n;j++)A[i][j]-=f*A[k][j];}}return A.map((r,i)=>r[n]/r[i]);},
    inv(K){const n=K.length,out=Array.from({length:n},()=>new Float64Array(n));for(let c=0;c<n;c++){const e=new Float64Array(n);e[c]=1;const x=this.solve(K,e);for(let r=0;r<n;r++)out[r][c]=x[r];}return out;},
    jac(A){const n=A.length,a=A.map(r=>Float64Array.from(r)),V=Array.from({length:n},(_,i)=>{const r=new Float64Array(n);r[i]=1;return r;});for(let sw=0;sw<100;sw++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)off+=a[p][q]*a[p][q];if(off<1e-30)break;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(Math.abs(a[p][q])<1e-300)continue;const th=(a[q][q]-a[p][p])/(2*a[p][q]),t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),s=t*c;for(let k=0;k<n;k++){const akp=a[k][p],akq=a[k][q];a[k][p]=c*akp-s*akq;a[k][q]=s*akp+c*akq;}for(let k=0;k<n;k++){const apk=a[p][k],aqk=a[q][k];a[p][k]=c*apk-s*aqk;a[q][k]=s*apk+c*aqk;}for(let k=0;k<n;k++){const vkp=V[k][p],vkq=V[k][q];V[k][p]=c*vkp-s*vkq;V[k][q]=s*vkp+c*vkq;}}}return {val:a.map((r,i)=>r[i]),vec:V};},
    /* eleman uç yer değiştirmesi (ci doğrultusu) ana düğüm vektöründen: rijit diyafram ux = Ux − (y−yc)Rz, uy = Uy + (x−xc)Rz; diyaframda olmayan düğüm (mesnet) 0 */
    jd(R,U,j,ci){const P=R.M.J[j-1];for(let i=0;i<R.masters.length;i++){const m=R.masters[i];if(m.d.js.includes(j))return ci?U[i*3+1]+(P.x-m.xc)*U[i*3+2]:U[i*3]-(P.y-m.yc)*U[i*3+2];}return 0;},
    cols(R){const out=[];for(const el of R.EL){if(el.f.k!=='kolon'&&el.f.k!=='perde')continue;const a=R.M.J[el.f.i-1],b=R.M.J[el.f.j-1],h=Math.abs(b.z-a.z);if(h<1e-6)continue;const zt=Math.max(a.z,b.z);let mi=-1,bd=Infinity;R.masters.forEach((m,i)=>{const d=Math.abs(m.z-zt);if(d<bd){bd=d;mi=i;}});if(mi<0||bd>.05*h)continue;out.push({el,mi,h,zt,ad:el.f.e&&el.f.e.ad||''});}return out;}
  };'ok'`);
  /* (a) */
  const a=JSON.parse(ev(`JSON.stringify((()=>{const R=RESV.R,g=DEP2.g,o={};for(const d of ['X','Y']){const e=R.elf[d],mt=R.mass.reduce((s,v)=>s+v,0),kd=mt*R.sp.SaR(e.T1)*g/e.V;o[d]={kd:e.kd,el:kd,T1:e.T1,Tp:e.Tp,V:e.V,V0:e.V0,Vmin:e.Vmin};}return o;})())`));
  log('(a) 4.9.1.1 kd: '+JSON.stringify(a));for(const d of ['X','Y'])ok(Math.abs(a[d].kd-a[d].el)<=1e-12*Math.max(1,a[d].el),'(a) kd '+d);
  /* (b) ELF iki aşamalı öteleme */
  const b=JSON.parse(ev(`JSON.stringify((()=>{const R=RESV.R,b=R.bod,H=__H;if(!(b&&b.on&&b.dr))return {off:true,b:!!b};const Kc=R.stat.Kc,nm=Kc.length,sp=R.sp,g=DEP2.g,low=new Set(),up=[];R.masters.forEach((m,i)=>{if(m.z<=b.zG+.05)low.add(i);else up.push(i);});const lowA=[...low],out={};
    for(const [d,ci] of [['X',0],['Y',1]]){const c1=b.c1[d],c2=b.c2[d],mtU=up.reduce((s,i)=>s+R.mass[i],0),kd1=mtU*sp.SaR(b.Tup[d])*g/c1.V;
      const sol=(Fi,ids,k,tor)=>{const F=new Float64Array(nm);ids.forEach((i,j)=>{const f=Fi[j]*k,m=R.masters[i];if(tor)F[i*3+2]+=f*.05*(ci?m.Lx:m.Ly);else F[i*3+ci]+=f;});return H.solve(Kc,F);};
      const U0=sol(c1.Fi,up,kd1,0),Ut=sol(c1.Fi,up,kd1,1),U02=sol(c2.Fi,lowA,1,0),Ut2=sol(c2.Fi,lowA,1,1),fl=R.masters.map(()=>null);
      for(const c of H.cols(R)){const dd=U=>H.jd(R,U,c.el.f.j,ci)-H.jd(R,U,c.el.f.i,ci),lo=c.zt<=b.zG+.05,red=Math.abs(dd(U0))+Math.abs(dd(Ut));let del=sp.R/sp.I*red;if(lo)del+=YON.tbdy.bodRI*(Math.abs(dd(U02))+Math.abs(dd(Ut2)));const r=del/c.h,q=fl[c.mi]||(fl[c.mi]={r:-1,s:0,n:0});if(r>q.r){q.r=r;q.del=del;q.ad=c.ad;}q.s+=red;q.n++;}
      const D=b.dr[d],cmp=fl.map((q,i)=>q&&D.fl[i]?{i,lo:low.has(i),ad:q.ad,adP:D.fl[i].ad,el:q.del,pg:D.fl[i].del,rel:Math.abs(q.del-D.fl[i].del)/Math.max(1e-12,q.del)}:null).filter(Boolean);
      /* θII 1. durum: Δort Σw/(V h) */const Hs=R.masters.map(m=>m.z-b.zG),th=up.map(i=>{const q=fl[i];if(!q)return null;const V=up.filter(k=>k>=i).reduce((s,k)=>s+c1.Fi[up.indexOf(k)]*kd1,0),Wt=R.mass.slice(i).reduce((s,v)=>s+v,0)*g,h=Hs[i]-(i?Math.max(0,Hs[i-1]):0),t=q.s/q.n*Wt/(V*h),tp=b.th[d].th[i];return {i,t,tp,rel:Math.abs(t-tp)/Math.max(1e-12,t)};}).filter(Boolean);
      out[d]={kd1,cmp,maxRel:Math.max(...cmp.map(x=>x.rel)),adSame:cmp.every(x=>x.ad===x.adP),th,thRel:Math.max(...th.map(x=>x.rel)),lam:D.lam,lim:D.lim,ok:D.fl.every(q=>!q||q.ok),bII:b.th[d].bII,tmax:b.th[d].tmax};}
    /* tek aşamalı (bilgi) ile karşılaştır: aynı katta */out.single=R.elf.X.dEl.fl.map((q,i)=>q?+(q.r).toFixed(6):null);out.two=b.dr.X.fl.map(q=>q?+q.r.toFixed(6):null);return out;})())`));
  if(b.off){log('(b) bodrum iki aşama yok: '+JSON.stringify(b));ok(false,'(b) bod');}
  else for(const d of ['X','Y']){const q=b[d];log('(b) '+d+' kd1 '+q.kd1.toFixed(4)+' · öteleme en büyük göreli fark '+q.maxRel.toExponential(2)+' · ad aynı '+q.adSame+' · θ fark '+q.thRel.toExponential(2)+' · λ '+(q.lam!=null?q.lam.toFixed(3):'—')+' · sınır geçti '+q.ok+' · θmax '+q.tmax.toFixed(4)+' βII '+q.bII.toFixed(3));
    log('    katlar: '+q.cmp.map(x=>(x.lo?'alt ':'üst ')+x.ad+' '+(x.el*1000).toFixed(2)+'/'+(x.pg*1000).toFixed(2)+' mm').join(' · '));ok(q.maxRel<1e-6,'(b) öteleme '+d);ok(q.thRel<1e-6,'(b) θ '+d);}
  if(!b.off)log('(b) tek aşamalı δ/h '+JSON.stringify(b.single)+' · iki aşamalı '+JSON.stringify(b.two));
  /* (c) modal iki aşama */
  ev(`(()=>{const y=Object.assign({},yukDoc(),{met:'mod'}),t0=performance.now();window.__R2=feSolve(anaModel(),y,{});window.__t2=performance.now()-t0;})()`);await wait(200);
  const c=JSON.parse(ev(`JSON.stringify((()=>{const R=__R2,b=R.bod,H=__H;if(!(b&&b.on&&b.m1))return {off:true,on:b&&b.on,met:b&&b.met};const Kc=R.stat.Kc,nm=Kc.length,Fx=H.inv(Kc),sp=R.sp,g=DEP2.g,Tb=YON.tbdy,xi=Tb.modXi,low=new Set(),up=[];R.masters.forEach((m,i)=>{if(m.z<=b.zG+.05)low.add(i);else up.push(i);});
    const Mi=d=>{const i=Math.floor(d/3),m=R.masters[i];return d%3<2?R.mass[i]:(R.mass[i]*(m.Lx*m.Lx+m.Ly*m.Ly)/12||R.mass[i]);};
    const modesOf=set=>{const D=[];set.forEach(i=>{for(let c=0;c<3;c++)D.push(i*3+c);});const sq=D.map(d=>Math.sqrt(Mi(d))),A=D.map((r,a)=>D.map((c,bb)=>sq[a]*Fx[r][c]*sq[bb])),eg=H.jac(A);
      return eg.val.map((lam,k)=>{const v=eg.vec.map(r=>r[k]),pu=v.map((x,a)=>x/sq[a]),w2=1/lam;/* tüm ana düğümlerde biçim: φ = ω²·F[:,D]·M_D·φ_D */const phi=new Float64Array(nm);for(let r=0;r<nm;r++){let s=0;D.forEach((c,a)=>s+=Fx[r][c]*Mi(c)*pu[a]);phi[r]=w2*s;}return {T:2*Math.PI*Math.sqrt(lam),w:Math.sqrt(w2),phi};}).sort((p,q)=>q.T-p.T);};
    const rho=(p,q)=>{const B=q.T/p.T;return 8*xi*xi*(1+B)*B**1.5/((1-B*B)**2+4*xi*xi*B*(1+B)**2);},cqc=(ms,v)=>{let s=0;for(let i=0;i<v.length;i++)for(let j=0;j<v.length;j++)s+=v[i]*rho(ms[i],ms[j])*v[j];return Math.sqrt(Math.max(0,s));};
    const ra2=t=>t>sp.TB?2.5:1.5+(2.5-1.5)*t/sp.TB,SaR2=t=>sp.Sae(t)/ra2(t),gE=yukDoc().duzA===false?Tb.modGE0:Tb.modGE1,M1=modesOf(up),M2=modesOf([...low]),out={T1:M1.slice(0,3).map(m=>+m.T.toFixed(5)),T2:M2.slice(0,2).map(m=>+m.T.toFixed(5))};
    for(const [d,ci] of [['X',0],['Y',1]]){const shear=(ms,mA,SaR)=>{const amp=ms.map(m=>{let G=0;R.masters.forEach((_,i)=>G+=mA[i]*m.phi[i*3+ci]);return {G,Sa:SaR(m.T)*g,m};});const V=R.masters.map((_,i)=>cqc(ms,amp.map(q=>{let s=0;for(let k=i;k<R.masters.length;k++)s+=mA[k]*q.m.phi[k*3+ci]*q.G*q.Sa;return s;})));return {amp,V};};
      const mU=R.mass.map((m,i)=>low.has(i)?0:m),mL=R.mass.map((m,i)=>low.has(i)?m:0),s1=shear(M1,mU,sp.SaR),s2=shear(M2,mL,SaR2),Vtx=s1.V[up[0]],c1=b.c1[d],beta=Math.max(1,gE*c1.V/Vtx),mtU=up.reduce((s,i)=>s+R.mass[i],0),betaD=Math.max(1,gE*mtU*sp.SaR(b.Tup[d])*g/Vtx),V2=s2.V[0],m1=b.m1[d],m2=b.m2[d];
      /* E1 taban kesmesi: Kc·U (ana düğüm kuvvetleri) toplamı */const U=R.uC['E1'+d].slice(0,nm),Fm=Kc.map(r=>r.reduce((s,v,j)=>s+v*U[j],0)),bs=R.masters.reduce((s,_,i)=>s+Fm[i*3+ci],0)/(b.bII&&b.bII[d]||1);
      const U2=R.uC['E2'+d].slice(0,nm),F2=Kc.map(r=>r.reduce((s,v,j)=>s+v*U2[j],0)),bs2=R.masters.reduce((s,_,i)=>s+F2[i*3+ci],0);
      /* modal öteleme: d0 = βD·CQC(k·Δφ), torsiyon kat kuvvetinden; alt bölümde + 2,5 × (2. durum) */
      const Fi1=s1.V.map((v,i)=>v-(i<s1.V.length-1?s1.V[i+1]:0)),Fi2=s2.V.map((v,i)=>v-(i<s2.V.length-1?s2.V[i+1]:0)),tor=(Fi,k)=>{const F=new Float64Array(nm);Fi.forEach((f,i)=>{const m=R.masters[i];F[i*3+2]+=f*k*.05*(ci?m.Lx:m.Ly);});return H.solve(Kc,F);},Ut1=tor(Fi1,betaD),Ut2=tor(Fi2,1),fl=R.masters.map(()=>null);
      for(const cc of H.cols(R)){const dd=Ux=>H.jd(R,Ux,cc.el.f.j,ci)-H.jd(R,Ux,cc.el.f.i,ci),lo=cc.zt<=b.zG+.05,d1=betaD*cqc(M1,s1.amp.map(q=>q.G*q.Sa/(q.m.w*q.m.w)*dd(q.m.phi))),d2=cqc(M2,s2.amp.map(q=>q.G*q.Sa/(q.m.w*q.m.w)*dd(q.m.phi)));let del=sp.R/sp.I*(d1+Math.abs(dd(Ut1)));if(lo)del+=2.5*(d2+Math.abs(dd(Ut2)));const q=fl[cc.mi];if(!q||del/cc.h>q.r)fl[cc.mi]={r:del/cc.h,del,ad:cc.ad};}
      const D=b.dr[d],cmp=fl.map((q,i)=>q&&D.fl[i]?{ad:q.ad,adP:D.fl[i].ad,el:q.del,pg:D.fl[i].del,rel:Math.abs(q.del-D.fl[i].del)/Math.max(1e-12,q.del)}:null).filter(Boolean);
      out[d]={Vtx,VtxP:m1.Vtx,beta,betaP:m1.beta,betaD,betaDP:m1.betaD,V2,V2P:m2.V,meff1:m1.meff,meff2:m2.meff,n1:m1.nmod,n2:m2.nmod,bs,bsExp:m1.V,bs2,cmp,drRel:Math.max(...cmp.map(x=>x.rel)),adSame:cmp.every(x=>x.ad===x.adP),c1V:c1.V,c2V:b.c2[d].V};}
    return out;})())`));
  log('(c) modal çözüm '+ev('(__t2/1000).toFixed(1)')+' s');
  if(c.off){log('(c) modal iki aşama yok '+JSON.stringify(c));ok(false,'(c) m1');}
  else{log('(c) 1. durum periyotlar '+c.T1.join(', ')+' s · 2. durum '+c.T2.join(', ')+' s');
    for(const d of ['X','Y']){const q=c[d],rl=(x,y)=>Math.abs(x-y)/Math.max(1e-9,Math.abs(x));log('(c) '+d+': Vtx '+q.Vtx.toFixed(2)+'/'+q.VtxP.toFixed(2)+' kN · β '+q.beta.toFixed(4)+'/'+q.betaP.toFixed(4)+' · βD '+q.betaD.toFixed(4)+'/'+q.betaDP.toFixed(4)+' · ELF 1. durum '+q.c1V.toFixed(1)+' · 2. durum V '+q.V2.toFixed(2)+'/'+q.V2P.toFixed(2)+' (ELF '+q.c2V.toFixed(1)+') · E1 taban '+q.bs.toFixed(2)+'/'+q.bsExp.toFixed(2)+' · E2 taban '+q.bs2.toFixed(2)+' · kütle %'+(q.meff1*100).toFixed(2)+'/%'+(q.meff2*100).toFixed(2)+' · mod '+q.n1+'/'+q.n2+' · öteleme fark '+q.drRel.toExponential(2)+' ad '+q.adSame);
      ok(rl(q.Vtx,q.VtxP)<1e-6,'(c) Vtx '+d);ok(rl(q.beta,q.betaP)<1e-6,'(c) β '+d);ok(rl(q.betaD,q.betaDP)<1e-6,'(c) βD '+d);ok(rl(q.V2,q.V2P)<1e-6,'(c) V2 '+d);ok(rl(q.bs,q.bsExp)<1e-5,'(c) E1 taban '+d);ok(rl(q.bs2,q.V2)<1e-5,'(c) E2 taban '+d);ok(q.meff1>.95&&q.meff2>.95,'(c) kütle '+d);ok(q.drRel<1e-5,'(c) öteleme '+d);}}
  /* (d) çiroz: radye 0,9 m'ye inceltilerek (geçici, sonra geri) */
  const z=JSON.parse(ev(`JSON.stringify((()=>{const R=RESV.R,e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye'),h0=e.h,mU=um();e.h=h0*0.9/(h0*mU);try{const o=fndOpt(S.don||RCDEF),r=rcAllRaft(R,null,o).find(x=>x.e===e),m=r.m,Tb=YON.tbdy,T=YON.ts500,H=r.H,d=H-T.temCc-20,fct=m.fctd*1000;
      const ws=(r.p7||[]).filter(x=>x.wall&&x.r>1),rows=ws.map(x=>{const rho=Math.max(x.tau-.5*fct,fct)/(m.fyd*1000),zc=x.zone||{},rb=x.reb||{},A1=Math.PI*rb.ph*rb.ph/4/1e6,s=rb.s/1000,ph=rb.ph,len=H-2*T.temCc+2*(Math.max(Tb.hookK*ph,Tb.hookMin)+Tb.hookBend*ph),q=d/4000,ring=(x.L+2*zc.c)*(x.t+2*zc.c)-(x.L+2*q)*(x.t+2*q);
        return {ad:x.ad,r:+x.r.toFixed(3),tau:x.tau,rho,rhoP:x.rho,big:x.big,thin:x.thin,ph,n:rb.n,s:rb.s,sOK:rb.s<=d/2+1e-9,nOK:rb.n>=4&&1e6/(rb.s*rb.s)>=rb.n-1e-9,rhoOK:A1/(s*s)>=rho-1e-12,steel:A1/(s*s)*m.fyd*1000>=fct-1e-9,max:.5*fct+A1/(s*s)*m.fyd*1000,c0:zc.c0,c:zc.c,cnt:zc.n,len:zc.len,lenEl:len,ring,grid:ring/(s*s),L:x.L,t:x.t,fail:zc.fail};});
      const o2=Object.assign({},o);const orig=rcAllRaft;rcAllRaft=(...a)=>orig(...a).map(q=>Object.assign(q,{ok:true}));let qty=null;try{qty=rcQty(R,Object.assign({cc:25},fndOpt(Object.assign({},RCDEF,S.don||{}))));}finally{rcAllRaft=orig;}
      const kgEl=(r.punRebs||[]).reduce((s,x)=>s+x.cnt*x.len/1000*Math.PI*x.ph*x.ph/4*1e-6*7850,0),kgP=Object.values((qty&&qty.by.zc)||{}).reduce((s,v)=>s+v,0);
      return {H,d,fct,ok:r.ok,punWok:r.punWok,nW:ws.length,nReb:(r.punRebs||[]).length,rows,kgEl,kgP,rhoKg:T.rho,warn:(r.w||[]).filter(x=>/ımbalam/.test(x))};}finally{e.h=h0;}})())`));
  log('(d) H '+z.H+' mm · d '+z.d+' · fctd '+z.fct.toFixed(0)+' kN/m² · 7.11.7 yetmeyen perde '+z.nW+' · çirozlu '+z.nReb+' · zımbalama yeterli '+z.punWok+' · metraj '+z.kgP.toFixed(2)+' kg (elle '+z.kgEl.toFixed(2)+', ρ '+z.rhoKg+')');
  for(const q of z.rows){log('    '+q.ad+' oran '+q.r+' · ρ '+(q.rho*1e4).toFixed(2)+'/'+(q.rhoP!=null?(q.rhoP*1e4).toFixed(2):'—')+(q.big?' (τ>1,5fctd)':'')+' cm²/m² · Ø'+q.ph+' '+q.n+'/m² s '+q.s+' · τpr,max '+(q.max!=null?q.max.toFixed(0):'—')+' ≥ τ '+q.tau.toFixed(0)+' · c0 '+(q.c0||0).toFixed(3)+' c '+(q.c||0).toFixed(3)+' m · '+q.cnt+' adet (halka/s² '+(q.grid!=null?q.grid.toFixed(1):'—')+') · boy '+q.len+'/'+q.lenEl+' · '+q.L.toFixed(2)+'×'+q.t.toFixed(2));
    if(q.big||q.thin)continue;ok(Math.abs(q.rho-q.rhoP)<1e-12,'(d) ρ '+q.ad);ok(q.sOK&&q.nOK&&q.rhoOK&&q.steel,'(d) seçim '+q.ad);ok(q.max>=q.tau-1e-6,'(d) τpr ≥ τ '+q.ad);ok(Math.abs(q.len-q.lenEl)<1e-9,'(d) boy '+q.ad);ok(!q.fail&&q.cnt>0,'(d) bölge '+q.ad);}
  if(z.nW)ok(Math.abs(z.kgP-z.kgEl)<1e-6*Math.max(1,z.kgEl),'(d) metraj');else log('(d) 0,9 m radyede de çiroz gerekmedi');
  log('(d) uyarılar: '+z.warn.join(' | ').slice(0,600));
  /* (e) arayüz */
  const an=ev(`(()=>{S.lang='tr';const y=yukDoc(),m0=y.met;y.met='mod';try{showSolve();}catch(e){y.met=m0;return 'showSolve '+e.message}const t=document.querySelector('#modal').textContent;closeModal(false);y.met=m0;const i=t.indexOf('Bodrumlu bina');return i<0?'YOK':t.slice(i,i+1600);})()`);
  log('(e) analiz penceresi: '+an.slice(0,900));ok(/Mod birleştirme 1\. durum/.test(an)&&/İki aşamalı göreli kat ötelemesi/.test(an),'(e) TR bölüm');
  const en=ev(`(()=>{S.lang='en';const y=yukDoc(),m0=y.met;y.met='mod';try{showSolve();}catch(e){y.met=m0;S.lang='tr';return 'x'}const t=document.querySelector('#modal').textContent;closeModal(false);y.met=m0;S.lang='tr';const i=t.indexOf('Building with basement');const s=i<0?'':t.slice(i,i+3000);return JSON.stringify({has:i>=0&&/Modal case 1/.test(s)&&/Two-stage storey drift/.test(s),tr:[...new Set((s.match(/[çğıöşüÇĞİÖŞÜ]\\w*/g)||[]))].slice(0,10)});})()`);
  log('(e) EN '+en);const E=JSON.parse(en);ok(E.has&&!E.tr.length,'(e) EN');
  const qt=ev(`(()=>{S.lang='tr';const q=rcQty(RESV.R,Object.assign({cc:25},fndOpt(Object.assign({},RCDEF,S.don||{}))));return JSON.stringify({zc:q.by.zc||null,kg:q.kg});})()`);log('(e) örnek radye metrajı (1,5 m): '+qt);
  for(const lg of ['tr','en']){const t=ev(`(()=>{S.lang='${lg}';const y=yukDoc(),m0=y.met;y.met='mod';showSolve();y.met=m0;const m=document.querySelector('#modal'),d=m.querySelector('.box,.dlg,[role=dialog]')||m.firstElementChild,r=d.getBoundingClientRect();const o=JSON.stringify({vw:innerWidth,dlg:[Math.round(r.left),Math.round(r.right)],yatayKay:document.documentElement.scrollWidth>innerWidth});closeModal(false);return o;})()`);log('(e) telefon '+lg+': '+t);const j=JSON.parse(t);ok(!j.yatayKay&&j.dlg[1]<=j.vw+1,'(e) telefon '+lg);}
  ev(`S.lang='tr'`);
  log('hata: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));ok(!errs.length,'hata yok');
  log('SONUÇ: '+nOk+' geçti, '+nNo+' kaldı · hata: '+errs.length);
}
