/* ahşap ev göreli kat ötelemesi (awRes O.drift): bağımsız yeniden hesap + elle tek panel */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const run=extra=>ev(`(()=>{const c=Object.assign({},HCB0,INSAW,{ld:Object.assign({},HCLD0,HCB0.ld||{},INSHC.ld,{rg:+(HCLD0.rg+hcCatW(INSAW.mh)).toFixed(4),wm:+mntW().toFixed(4)})},${extra});const R=hcbPlan(c);const O=awRes(c,R);const D=O.drift;if(!D)return 'drift yok';
    /* bağımsız: Kser, panel terimleri, hat toplamı */
    const rho=420,rm=Math.sqrt(rho*550),Ks=Math.pow(rm,1.5)*Math.pow(3.1,.8)/30,E=11000,A=(+c.kd)*45*145,H=R.hw*1000,s=+c.ns,t=+c.lkt,G=1080,AW=R.AW,L={};
    for(const q of AW.cand){if(!AW.ch.has(q.key)||!(q.l>0)||!(q.F>=0))continue;const b=q.l*1000,c1=2*H*H*H/(3*E*A*b*b),c2=2*s*(b+H)/(Ks*b*b),c3=H/(G*t*b);const k=q.g.k+(q.g.x?'X':'Y')+q.g.ln;const z=L[k]=L[k]||{F:0,a:0,e:0};z.F+=q.F;z.a+=1/(c1+c2);z.e+=1/(c1+c2+c3);}
    let me=0;const out=[];for(const r of D.rows){let mY=0,mE=0;for(const k in L){if(!k.startsWith(r.k+r.d))continue;mY=Math.max(mY,L[k].F*1000/L[k].a);mE=Math.max(mE,L[k].F*1000/L[k].e);}
      me=Math.max(me,Math.abs(mY/r.DY-1),Math.abs(mE/r.DE-1),Math.abs(D.lamU*D.RI*mY/3000/r.vY-1));out.push((r.k+1)+r.d+' Δ '+r.DY.toFixed(3)+'/'+r.DE.toFixed(3)+' λδ/h '+r.vY.toFixed(5)+'/'+r.vE.toFixed(5)+' '+r.okY+'/'+r.okE);}
    const q=AW.cand.find(q=>AW.ch.has(q.key)&&q.df);
    return 'Ks '+D.Ks.toFixed(2)+' (bağımsız '+Ks.toFixed(2)+') λ '+D.lam+' λu '+D.lamU+' sınır '+D.lim+' R/I '+D.RI+' en büyük göreli hata '+me.toExponential(2)+' | '+out.join(' ; ')+' | panel b '+q.l+' F '+q.F.toFixed(3)+' fc '+q.df.fc.toExponential(4)+' fn '+q.df.fn.toExponential(4)+' fs '+q.df.fs.toExponential(4)+' | satırlar '+O.rows.filter(r=>/ötele|drift/i.test(r.k)).length+' yetersiz '+O.rows.filter(r=>r.ok===false).map(r=>r.k).join(','));})()`);
  log('örnek (DD-3 yok): '+run('{}'));
  log('DD-3 girildi (SS .3 S1 .08): '+run('{ss3:".3",s13:".08"}'));
  log('hatalar: '+JSON.stringify(errs));}
