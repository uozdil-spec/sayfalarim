/* TBDY 16.8.4 radye kayması: betonarme örnek apartman + örnek çelik bina. Bağımsız: ΣN, ΣHx, ΣHy yeniden toplanır; Ptv = ΣN + duvar + g·W; Rth = Ptv·tanδ/1,1; düşey yükte ΣH ≈ 0 (denge). */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const run=async fn=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(fn+'()');for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}const s=ev(`(()=>{const m=document.querySelector('#modal');const s=m&&m.textContent||'';const i=s.indexOf('Radye');return i<0?'':s.slice(i,i+200)})()`);ev(`closeModal(false)`);return s;};
  const chk=`(()=>{const R=RESV.R,mU=um(),e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye');const r=rcAllRaft(R,null,fndOpt(S.don||{})).find(x=>x.e===e);const s=r&&r.sl;if(!s)return 'sl yok '+(r?r.w.join('|'):'');
    /* bağımsız toplam */
    const P=e.pts.map(p=>[p[0]*mU,p[1]*mU]),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);let G=[],Wr=0;
    if(e.st.stf){const cs=stfCols(R,x0,x1,y0,y1);G=cs.map(c=>c.F.cs);Wr=25*polyArea(e.pts)*mU*mU*e.h*mU;}else{const sp=new Set(R.M.sup),els=R.EL.filter(el=>{const lo=sp.has(el.f.i)?el.f.i:sp.has(el.f.j)?el.f.j:0;if(!lo)return false;const J=R.M.J[lo-1];return J.x>=x0-.05&&J.x<=x1+.05&&J.y>=y0-.05&&J.y<=y1+.05;});G=els.map(el=>colBaseG(R,el));Wr=25*r.vol;const kc=temKolList(R),gi=rcCombos().findIndex(c=>c.gq);let nk=0,np=0,Nk=0,Np=0;els.forEach((el,i)=>{if(el.f.k==='perde'){np++;Np+=G[i][gi].N;}else{nk++;Nk+=G[i][gi].N;}});window.__pr='mesnette '+els.length+' eleman (kolon '+nk+' ΣN(G+Q) '+Nk.toFixed(0)+', perde '+np+' ΣN '+Np.toFixed(0)+'), temKolList '+kc.length+' kolon';}
    const WP=stfWP(x0,x1,y0,y1);let best=null,gq=0,eqMax=0;const cmb=rcCombos();
    for(let i=0;i<G[0].length;i++){let N=0,Hx=0,Hy=0;for(const a of G){N+=a[i].N;Hx+=a[i].Hx;Hy+=a[i].Hy;}const f=cmb[i].f||{},g=f.G||1,q=f.Q||0;for(const p of WP)N+=p.g*g+p.q*q;const Pt=N+g*Wr,V=Math.hypot(Hx,Hy),Rt=Pt*s.td/1.1,u=V/Rt;if(!cmb[i].eq)gq=Math.max(gq,V);else eqMax=Math.max(eqMax,V);if(!best||u>best.u)best={u,n:cmb[i].n,Pt,V,Rt};}
    return r.ad+' H '+(e.h*mU).toFixed(2)+' ok '+r.ok+' | sl: '+s.n+' Vth '+s.Vth.toFixed(1)+' Ptv '+s.Ptv.toFixed(1)+' Rth '+s.Rth.toFixed(1)+' u '+s.u.toFixed(3)+' tanδ '+s.td+(s.def?' (varsayılan)':'')+' | bağımsız: '+best.n+' Vth '+best.V.toFixed(1)+' Ptv '+best.Pt.toFixed(1)+' Rth '+best.Rt.toFixed(1)+' u '+best.u.toFixed(3)+' fark u '+Math.abs(best.u-s.u).toExponential(1)+' | düşey yükte |ΣH| en çok '+gq.toFixed(3)+' kN, depremde '+eqMax.toFixed(0)+' kN | uyarı: '+r.w.join(' ¦ ')})()`;
  const only=new URLSearchParams(location.search).get('o')||'';
  if(only!=='st'){log('rc modal: '+await run('insSampleRC'));log('rc: '+ev(chk));
  log('rc tanδ 0,6 seçimi: '+ev(`(()=>{const z0=zemDoc();zemSet({td:.6,tdk:0});const e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye'),r=rcAllRaft(RESV.R,null,fndOpt(S.don||{})).find(x=>x.e===e);const o=r.sl.u.toFixed(3)+' def '+r.sl.def+' Rth '+r.sl.Rth.toFixed(0);zemSet({td:z0.td,tdk:z0.tdk});return o;})()`));
  log('rc ekran: '+ev(`(()=>{S.don=Object.assign(S.don||{},{t:'temel'});try{showDonati();}catch(e){return 'showDonati '+e.message}const m=document.querySelector('#modal');const s=m&&m.textContent||'';const i=s.indexOf('Tabanda kayma');const sel=!!document.querySelector('#zmTd');closeModal(false);return (i<0?'kayma satırı yok':s.slice(i,i+260))+' | seçim kutusu '+sel})()`));
  }
  if(only!=='rc'){log('st modal: '+await run('insSampleST'));log('st: '+ev(chk));
  log('st kart: '+ev(`(()=>{const e=doc.entities.find(q=>q.st&&q.st.stf);try{showStfCalc(e);}catch(er){return 'showStfCalc '+er.message}const m=document.querySelector('#modal');const s=m&&m.textContent||'';const i=s.indexOf('Tabanda kayma');closeModal(false);return i<0?'yok':s.slice(i,i+180)})()`));
  }
  log('hata: '+errs.length+' '+errs.slice(0,3).join(' | '));
}
