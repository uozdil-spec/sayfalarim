/* çelik örnek bina temelleri (21.12.2026): her çelik kolona tekil temel + bağ kirişleri; ankrajlar temele gömülü (ortak hacim = na·π·d²/4·(hef + levha + harç payı içinde kalan)),
   temel hacmi = B·L·H, zemin gerilmesi bağımsız formülle, çakışma 0, Donatı › Temeller / metraj, Özellikler hesap penceresi, EN. */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleST()`);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('a0 modal: '+ev(`(()=>{const m=document.querySelector('#modal');const s=m?m.textContent:'';const i=s.indexOf('Temeller:');return i<0?'TEMEL CÜMLESİ YOK':s.slice(i,i+420)})()`));
  ev(`closeModal(false)`);
  log('a1 temeller: '+ev(`(()=>{const R=RESV.R,TI=tieInfo(R),F=doc.entities.filter(e=>e.st&&e.st.stf&&e.st.k==='temel'),B=doc.entities.filter(e=>e.st&&e.st.stf&&e.st.tip==='bag');
    const rs=F.map(e=>stfRes(R,e,TI));return 'temel '+F.length+' bağ '+B.length+' yeterli '+rs.filter(r=>r.ok).length+'\\n'+rs.map(r=>r.ad+' '+r.col.ad+' '+r.B.toFixed(2)+'x'+r.L.toFixed(2)+'x'+(r.H/1000).toFixed(2)+' u'+r.u.toFixed(3)+' qo'+r.qo.toFixed(0)+' lift'+(r.lift?r.lift.N.toFixed(0):'-')+' pun'+r.pun.toFixed(2)+' '+(r.bB&&r.bB.ph)+'/'+(r.bB&&r.bB.s)+(r.top?' top'+r.top.ph+'/'+r.top.s:'')+(r.ok?'':' ✗ '+r.w.join('; '))).join('\\n')})()`));
  log('a2 hacim + ankraj: '+ev(`(()=>{const u=um(),u3=u**3,F=doc.entities.filter(e=>e.st&&e.st.stf&&e.st.k==='temel');let dv=0,da=0,out=[];
    for(const e of F){const v=OK.getVolume(occShape(e))*u3,f=e.sx*e.sy*e.sz*u3;dv=Math.max(dv,Math.abs(v-f)/f);const c=doc.entities.find(q=>q.id===e.st.col),T=doc.entities.find(q=>q.bir&&q.bir.k==='taban'&&q.bir.col===c.ad),o=T.bir.o;
      const com=Math.abs(OK.getVolume(OK.common(occShape(T),occShape(e))))*u3,exp=o.na*Math.PI/4*Math.pow(o.d/1000,2)*(o.hef/1000);da=Math.max(da,Math.abs(com-exp)/exp);
      const zt=(e.p[2]+e.sz)*u,bt=occBB(T);if(Math.abs(zt+(o.tp+o.lG)/1000)>1e-6)out.push(e.ad+' üst '+zt);if(bt.z[0]*u<e.p[2]*u+.05-1e-6)out.push(e.ad+' çubuk ucu temel altına yakın');}
    return 'temel hacmi en büyük fark %'+(dv*100).toFixed(4)+' · gömülü çubuk hacmi (OCC ortak) – na·πd²/4·hef en büyük fark %'+(da*100).toFixed(3)+' · '+(out.join(', ')||'üst yüzler = −(levha + harç), çubuk uçları temel içinde ✓')})()`));
  log('a3 zemin bağımsız: '+ev(`(()=>{const R=RESV.R,TI=tieInfo(R),F=doc.entities.filter(e=>e.st&&e.st.stf&&e.st.k==='temel');let dmax=0;
    for(const e of F){const r=stfRes(R,e,TI),B=r.B,L=r.L,H=r.H/1000,W=25*B*L*H,hz=H+(r.A.zt<0?-r.A.zt:0);let q=0;
      for(const c of r.F){const N=c.N+c.g*(W+r.tW);if(N<=0)continue;const ex=Math.abs(c.My+hz*c.Hx)/N,ey=Math.abs(c.Mx-hz*c.Hy)/N;if(2*ex>=B||2*ey>=L)continue;const qq=6*ex/B+6*ey/L<=1?N/(B*L)*(1+6*ex/B+6*ey/L):N/((B-2*ex)*(L-2*ey));q=Math.max(q,qq);}
      dmax=Math.max(dmax,Math.abs(q-r.qo)/Math.max(q,1e-9));}return 'en büyük fark %'+(dmax*100).toFixed(5)})()`));
  log('a4 çakışma: '+ev(`(()=>{const u3=um()**3,F=doc.entities.filter(e=>e.st&&e.st.stf&&e.st.k==='temel'),O=doc.entities.filter(e=>(e.st&&!F.includes(e)&&(e.st.tip==='bag'||e.st.tip==='zemin'))||(e.stl&&(e.stl.k==='kolon'||e.stl.k==='capraz'))||(e.ar&&e.ar.k==='duvar'));let v=0,n=0,bad=[];
    for(const a of F){const ha=occShape(a),ba=occBB(a);for(const b of O.concat(F.filter(x=>x!==a))){const bb=occBB(b);if(!bb||bb.z[0]>ba.z[1]||bb.z[1]<ba.z[0])continue;const hb=occShape(b);if(!hb)continue;n++;const c=Math.abs(OK.getVolume(OK.common(ha,hb)))*u3;if(c>1e-6){v+=c;bad.push(a.ad+'∩'+(b.ad||b.t)+' '+c.toFixed(4));}}}
    return 'çift '+n+' ortak hacim '+v.toFixed(6)+' m³ '+bad.slice(0,6).join(', ')})()`));
  log('a5 donatı/metraj: '+ev(`(()=>{const R=RESV.R,o=Object.assign({cc:25,pe:8},fndOpt({})),fo=rcAllFoot(R,null,o).filter(r=>r.kind==='stf'),ti=rcAllTie(R,null,{}).filter(r=>r.e.st.stf),Q=rcQty(R,o),tb=Q.rows?Q.rows.filter(r=>r.kind==='tb'||r.kind==='tt'):[];
    const I=insQ(doc.entities.filter(e=>e.st)),c25=I.filter(r=>/C25/.test(r.type)),vf=doc.entities.filter(e=>e.st&&e.st.stf).reduce((a,e)=>a+okVol(e)*um()**3,0);
    return 'rcAllFoot stf '+fo.length+' ok '+fo.filter(r=>r.ok).length+' · bağ '+ti.length+' ok '+ti.filter(r=>r.ok).length+' Nb '+Math.max(...ti.map(r=>r.Nb||0)).toFixed(0)+' '+(ti.find(r=>!r.ok)?ti.find(r=>!r.ok).w.join(';'):'')+' · donatı satırı tb/tt '+tb.length+' kg '+tb.reduce((a,r)=>a+r.kg,0).toFixed(0)+' · insQ C25 '+c25.map(r=>r.type+' '+(+r.vol).toFixed(3)).join(' | ')+' · temel+bağ okVol '+vf.toFixed(3)})()`));
  log('a6 özellikler: '+ev(`(()=>{const e=doc.entities.find(q=>q.st&&q.st.stf&&q.st.k==='temel');sel.clear();sel.add(e.id);uiProps();const s=document.querySelector('#props').textContent;const b=[...document.querySelectorAll('#props button')].find(x=>/Temel hesabı/.test(x.textContent));if(b)b.click();const m=document.querySelector('#modal').textContent;closeModal(false);return (/Çelik kolon temeli/.test(s)?'satır ✓':'satır yok')+' · pencere '+(/Zımbalama/.test(m)&&/TBDY 4.10.3.1/.test(m)?'✓':'✗')+' '+m.length})()`));
  log('a7 EN: '+ev(`(()=>{S.lang='en';const e=doc.entities.find(q=>q.st&&q.st.stf&&q.st.k==='temel');showStfCalc(e);const m=document.querySelector('#modal').textContent;closeModal(false);S.lang='tr';const tr=(m.match(/[çğıöşüÇĞİÖŞÜ]/g)||[]).length;return 'TR harfi '+tr+' · '+m.slice(0,160)})()`));
  log('hata: '+errs.length+' '+errs.slice(0,3).join(' | '));
}
