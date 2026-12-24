/* t343: kazıklı radye oturması — seçenek taraması (örnek apartman). Her seçenekte kazıklar gerçekten yeniden yerleştirilir
   (kzRaft), taşıma gücü örnek zeminden (kzSmpCap + Broms) kurulur, rcAllPile ile kazık hesabı ve kzSettle ile oturma çalışır.
   Radye kenarı taşırma: aynı Terzaghi–Peck formülü daha büyük blok + taşan radye ağırlığıyla (elle, kzSettle ile aynı bağıntı). */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev('insSampleRC()');let ms='';for(let i=0;i<900;i++){await wait(500);ms=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(ms)&&!/hazırlanıyor/.test(ms))break;}
  ev('closeModal(false)');
  const V=[[80,32.5,2.5],[80,40,2.5],[80,32.5,3],[100,32.5,2.5],[100,40,2.5],[120,40,2.5],[120,40,3]];
  for(const [D,L,sp] of V){const r=ev(`(()=>{try{const R=RESV.R,o=Object.assign(fndOpt(Object.assign({},RCDEF,S.don||{})),{p7:false}),e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye'),K=KZSMP,U=YON.uyg,d=${D}/100;
      removeIds(doc.entities.filter(q=>q.st&&q.st.k==='kazik'&&q.st.raft===e.id).map(q=>q.id));const ps=kzRaft(e,{ks:'${D} ${L}',kzT:'daire',kzS:${sp}*${D},bc:e.st.bc,sc:e.st.sc});strCommit(ps);kzMove(e);
      let c=kzSmpCap(${D},${L});const so=kzSmpSoil(),set=(Qty)=>kzSet({t:{[kzKey(ps[0])]:{Qks:c.Qks,Qku:c.Qku,Qty,smp:1}},kh:c.kh,smp:K.ref,soil:so});set(1e9);
      let pr=rcAllPile(R,null,o).find(x=>x.e===e);const q=pr.pr[0],m=pr.m,My=kzSecMr(m,${D}*10,false,kzBars(${D}*10,false,q.bar.n,q.bar.ph,U.kzCc,q.sp.ph,0),0),B=kzBroms(d,${L},K.cu,My);set(Math.floor(B.Hu/K.FSy));
      pr=rcAllPile(R,null,o).find(x=>x.e===e);const s=pr.set;
      return JSON.stringify({D:${D},L:${L},sp:${sp},n:ps.length,H:e.h*um(),u:pr.worst&&+pr.worst.u.toFixed(3),Pmax:Math.round(pr.Pmax),max:+s.max.toFixed(1),er:+s.er.s.toFixed(1),sc:+s.er.sc.toFixed(1),zc:+s.er.zc.toFixed(2),ds0:+s.er.ds0.toFixed(1),d1:+s.er.d1.toFixed(2),Bx:+s.er.Bx.toFixed(2),By:+s.er.By.toFixed(2),Q:Math.round(s.er.Q),vg:+s.vg.s.toFixed(1),one:+s.one.sBar.toFixed(2),dist:s.dist?Math.round(1/s.dist.r):null,dom:+s.dom.max.toFixed(2),gov:s.gov,vol:+(ps.length*Math.PI*d*d/4*${L}).toFixed(0)});}catch(er){return JSON.stringify({D:${D},L:${L},sp:${sp},err:String(er)});}})()`);log(r);}
  /* radye kenarını taşırma: aynı eşdeğer radye bağıntısı, blok her yanda +x, taşan radye ağırlığı Q'ya eklenir (kazıklar da taşan bölgeye konur varsayımı) */
  const ex=ev(`(()=>{const R=RESV.R,o=Object.assign(fndOpt(Object.assign({},RCDEF,S.don||{})),{p7:false}),e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye');
    removeIds(doc.entities.filter(q=>q.st&&q.st.k==='kazik'&&q.st.raft===e.id).map(q=>q.id));const ps=kzRaft(e,{ks:'80 32.5',kzT:'daire',kzS:200,bc:e.st.bc,sc:e.st.sc});strCommit(ps);kzMove(e);
    const c=kzSmpCap(80,32.5);kzSet({t:{[kzKey(ps[0])]:{Qks:c.Qks,Qku:c.Qku,Qty:1e9,smp:1}},kh:c.kh,soil:kzSmpSoil()});const s=rcAllPile(R,null,o).find(x=>x.e===e).set,SL=kzDoc().soil,mv=SL.mv/1000,gs=SL.gs,H=e.h*um(),out=[];
    for(const x of [0,1,2,3,4]){const a0=Math.min(s.er.Bx,s.er.By)+2*x,b0=Math.max(s.er.Bx,s.er.By)+2*x,Q=s.er.Q+25*H*(a0*b0-s.er.Bx*s.er.By),d1=s.er.d1,ds=z=>Q/((a0+z)*(b0+z)),f=z=>ds(z)-KZST.cut*gs*(d1+z);let zc=0;if(f(0)>0){let lo=0,hi=1;while(f(hi)>0)hi*=2;for(let k=0;k<200;k++){const m=(lo+hi)/2;if(f(m)>0)lo=m;else hi=m;}zc=(lo+hi)/2;}
      const I=Math.log(b0*(a0+zc)/(a0*(b0+zc)))/(b0-a0),sc=Q*mv*I*1000;out.push({x,a:+a0.toFixed(2),b:+b0.toFixed(2),Q:Math.round(Q),ds0:+ds(0).toFixed(1),zc:+zc.toFixed(2),sc:+sc.toFixed(1),er:+(sc+s.er.sh).toFixed(1)});}
    /* zemin duyarlılığı: mv yarı / dörtte bir (daha sert kil) */const so=kzDoc().soil,r2=[];for(const k of [.5,.25]){kzSet({soil:Object.assign({},so,{mv:so.mv*k})});const t=rcAllPile(R,null,o).find(x=>x.e===e).set;r2.push({k,max:+t.max.toFixed(1),er:+t.er.s.toFixed(1)});}kzSet({soil:so});
    return JSON.stringify({sp2:{n:ps.length,max:+s.max.toFixed(1),er:+s.er.s.toFixed(1)},ext:out,soil:r2});})()`);log('ext '+ex);
  log('hata: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));log('SONUÇ: yoklama');}
