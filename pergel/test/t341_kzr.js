/* t341: kazıklı radye (örnek apartman). Bağımsız denetimler: (a) ızgara çözümünde düşey denge ΣRkazık = Σyük (kolon+perde+duvar+radye ağırlığı) her birleşimde;
   (b) rijit radye kabulüyle (kzDist) karşılaştırma (bilgi); (c) kazık taşıma gücü Qtv = Qks/γRsb + Qku/γRu, Qtc, Qty elle; örnek Qks/Qku α yöntemi elle;
   (d) kazık başı zımbalaması π(D+d)·d·fctd elle; (e) metraj: kazık betonu n·πD²/4·L = OCC hacmi; (f) arayüz TR/EN, telefon */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));let nOk=0,nNo=0;const ok=(c,t)=>{if(c)nOk++;else{nNo++;log('✗ '+t);}};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev('insSampleRC()');let ms='';for(let i=0;i<900;i++){await wait(500);ms=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(ms)&&!/hazırlanıyor/.test(ms))break;}
  log('özet: '+(ms.match(/Radye[^]*?Reinforcement|Radye[^]*?Temeller\)\.[^]*?girin\./)||[ms.slice(0,1500)])[0].slice(0,1400));ev('closeModal(false)');
  const a=JSON.parse(ev(`JSON.stringify((()=>{const R=RESV.R,o=fndOpt(Object.assign({},RCDEF,S.don||{})),e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye'),mU=um(),ks=doc.entities.filter(q=>q.st&&q.st.k==='kazik');
    if(!ks.length)return {none:true};const r=rcAllRaft(R,null,o).find(x=>x.e===e),c=KZFE.get(e.id),F=c.F,cmb=F.cmb;
    /* (a) denge: yükler (ızgara yük vektörü toplamı yerine bağımsız): kolon/perde N (colBaseG) + duvar çizgi yükü + radye ağırlığı */
    const items=temKolList(R).filter(el=>{const F2=planFoot(el.f.e);if(!F2)return false;const cc=F2.reduce((s,p)=>[s[0]+p[0]*mU/F2.length,s[1]+p[1]*mU/F2.length],[0,0]);return ptInPoly(cc,e.pts.map(p=>[p[0]*mU,p[1]*mU]));}),WI=temWallItems(R),walls=gWalls().filter(W=>ptInPoly([(W.a[0]+W.b[0])/2,(W.a[1]+W.b[1])/2],e.pts.map(p=>[p[0]*mU,p[1]*mU])));
    const A=F.G.A,H=r.H/1000,eq=cmb.map((c0,k)=>{const gF=(c0.f&&c0.f.G)||1,qF=(c0.f&&c0.f.Q)||0;let N=0;for(const el of items){const f=colBaseG(R,el).find(x=>x.n===c0.n);N+=f.N;}for(const w of WI){const f=w.cs.find(x=>x.n===c0.n);if(f)N+=f.N;}for(const W of walls)N+=(W.w*gF+(W.q||0)*qF)*W.L;N+=gF*25*H*A;const S=F.sol[k];return {n:c0.n,N,R:S.rp.reduce((s,v)=>s+v,0),ok:S.ok};});
    const dmax=Math.max(...eq.map(x=>Math.abs(x.N-x.R)/Math.max(1,x.N)));
    const pr=rcAllPile(R,null,o).find(x=>x.e===e),key=pr.keys[0],C=pr.cap[key],kz=kzDoc(),v=kz.t[key],G=YON.tbdy.kzGR.n,K=KZSMP,D=ks[0].st.D/100,L=ks[0].st.L;
    const q0=pr.pr[0],My=kzSecMr(pr.m,D*1000,false,kzBars(D*1000,false,q0.bar.n,q0.bar.ph,YON.uyg.kzCc,q0.sp.ph,0),0),aa=1/(18*K.cu*D),bb=1.5*D,Hl=(-bb+Math.sqrt(bb*bb+8*aa*My))/(2*aa),Hs=9*K.cu*D*(L-1.5*D),QtyEl=Math.floor(Math.min(Hl,Hs)/K.FSy),QksEl=Math.round(K.al*K.cu*Math.PI*D*L),QkuEl=Math.round(K.Nc*K.cub*Math.PI*D*D/4),QtvEl=QksEl/G.sb+QkuEl/G.u,QtcEl=QksEl/G.sc;
    /* rijit dağıtım (bilgi): kzDist ile en büyük */
    /* (d) kazık başı zımbalama elle: en kötü kazık */const wp=r.piled.wp,dm=(r.H-YON.ts500.temCc-20)/1000,VprEl=wp?r.m.fctd*1000*Math.PI*(wp.D+dm)*wp.frac*dm:null;
    /* (e) hacim */const vO=ks.reduce((s,q)=>s+okVol(q)*mU**3,0),vF=ks.reduce((s,q)=>s+Math.PI*(q.st.D/100)**2/4*q.st.L,0);
    const qty=rcQty(R,Object.assign({cc:25},o)),zb=Object.values(qty.by.zb||{}).reduce((s,v)=>s+v,0),zs=Object.values(qty.by.zs||{}).reduce((s,v)=>s+v,0);
    return {n:ks.length,D,L,H:r.H,raftOk:r.ok,w:r.w.slice(0,14),pun:r.pun,p7W:r.p7W&&{ad:r.p7W.ad,r:r.p7W.r},dmax,eq:eq.slice(0,3),
      cap:{Qks:v.Qks,QksEl,Qku:v.Qku,QkuEl,Qtv:C.Qtv,QtvEl,Qtc:C.Qtc,QtcEl,Qty:C.Qty,QtyEl,My,Hl,Hs,kh:kz.kh},worst:pr.worst&&{u:pr.worst.u,ad:pr.worst.ad,c:pr.worst.c,P:pr.worst.P,H:pr.worst.H},Pmax:pr.Pmax,Pmin:pr.Pmin,Hmax:pr.Hmax,fe:pr.fe,pw:pr.w.slice(0,10),
      pr0:pr.pr&&pr.pr.map(q=>({k:q.k,bar:q.bar,n2:q.n2,Lt:q.Lt,w:q.w})),lat:pr.lat&&{kh:pr.lat.kh,p:pr.lat.p.map(q=>({lamL:q.lamL,u:q.w&&q.w.u,Md:q.w&&q.w.Md,Vmax:q.Vmax,Vr:q.Vr,fit:q.fit})),w:pr.lat.w},
      pp:wp&&{ad:wp.ad,R:wp.R,up:wp.up,frac:wp.frac,Vpr:wp.Vpr,VprEl,r:wp.r},nUnder:r.piled.PP.filter(q=>q.under!=null).length,vO,vF,zb,zs,okR:pr.rOk,ok:pr.ok,blk:pr.blk,sp:e.st.kz&&e.st.kz.s};})())`));
  log('(a–e) '+JSON.stringify(a).slice(0,6000));
  if(!a.none){ok(a.dmax<1e-6,'(a) denge');ok(Math.abs(a.cap.Qks-a.cap.QksEl)<1e-9&&Math.abs(a.cap.Qku-a.cap.QkuEl)<1e-9,'(c) örnek Qks/Qku');ok(Math.abs(a.cap.Qtv-a.cap.QtvEl)<1e-6&&Math.abs(a.cap.Qtc-a.cap.QtcEl)<1e-6,'(c) Qtv/Qtc');ok(a.fe,'(b) ızgara tepkisi kullanıldı');ok(a.cap.Qty===a.cap.QtyEl,'(c) Qty Broms');if(a.blk){const b=a.blk,G={sb:1.5,u:2},Qb=2*(b.Bx+b.By)*b.L*75/G.sb+9*120*b.Bx*b.By/G.u;ok(Math.abs(Qb-b.Qb)<1e-6*Qb&&b.u<=1,'(c) blok');}else ok(false,'(c) blok yok');ok(a.worst&&a.worst.u<=1+1e-9,'(c) kazık yeterli');
    if(a.pp)ok(Math.abs(a.pp.Vpr-a.pp.VprEl)<1e-6*a.pp.Vpr,'(d) zımbalama Vpr');ok(Math.abs(a.vO-a.vF)<1e-6*a.vF,'(e) hacim');ok(a.zb>0&&a.zs>0,'(e) metraj');}
  /* (f) arayüz: Donatı › Temeller TR/EN, telefon */
  for(const lg of ['tr','en']){const t=ev(`(()=>{S.lang='${lg}';S.don=Object.assign(S.don||{},{t:'temel'});showDonati();const m=document.querySelector('#modal');m.querySelectorAll('details').forEach(d=>d.open=true);const tx=m.textContent,d=m.querySelector('.box,.dlg,[role=dialog]')||m.firstElementChild,r=d.getBoundingClientRect();const o=JSON.stringify({vw:innerWidth,dlg:[Math.round(r.left),Math.round(r.right)],yatayKay:document.documentElement.scrollWidth>innerWidth,has:/${lg==='tr'?'Kazıklı':'Piled'}/.test(tx)&&/${lg==='tr'?'blok':'block'}/.test(tx),smp:/${lg==='tr'?'ÖRNEK DEĞERLER':'SAMPLE VALUES'}/.test(tx),tr:${lg==='en'}?[...new Set((tx.match(/[çğıöşüÇĞİÖŞÜ]\\w*/g)||[]))].slice(0,8):[]});closeModal(false);return o;})()`);log('(f) '+lg+': '+t);const j=JSON.parse(t);ok(j.has&&j.smp,'(f) içerik '+lg);ok(!j.yatayKay&&j.dlg[1]<=j.vw+1,'(f) sığma '+lg);if(lg==='en')ok(!j.tr.length,'(f) EN TR harfi');}
  ev(`S.lang='tr'`);
  log('hata: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));ok(!errs.length,'hata yok');
  log('SONUÇ: '+nOk+' geçti, '+nNo+' kaldı · hata: '+errs.length);
}
