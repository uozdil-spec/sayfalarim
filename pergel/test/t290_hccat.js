/* hafif çelik ev çatı takımı: buhar kesici, taş yünü, su yalıtım örtüsü, kiremit, oluk, iniş borusu — hacim formülle (OCC'den bağımsız alan formülü + kesilen hacim = kesicilerin kesişimi), çakışma, metraj */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleHC()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}const u=um(),s=1/u,m3=v=>v*u*u*u,R=HCLAST.R,RF=R.roof,c=Object.assign({},HCB0,INSHC),h=+c.h,zR=2*h,D=+c.mh/1000,tn=RF.tn,cs=Math.cos(Math.atan(tn)),zt0=zR+D/cs,sb=+c.sb/1000,V0=RF.V0,V1=RF.V1,Vm=RF.Vm,zrt=RF.zrt,te=.12,X1=R.xs[R.nx],UY=YON.uyg;
    const N=doc.entities.filter(e=>e.ar&&(e.ar.yer==='hc'||e.ar.yer==='cephe')||(e.ar&&(e.ar.k==='oluk'||(e.ar.k==='inis'&&e.ar.hcr))));const by={};for(const e of N){const k=e.ar.k+':'+(e.ar.tip||'');by[k]=by[k]||{n:0,v:0};by[k].n++;by[k].v+=m3(okVol(e)||0);}
    const one=t=>N.find(e=>e.ar.tip===t&&e.ar.hcr),tU=.0006,dd=tU/cs,tB=.0002,db=tB/cs,rg=UY.hcOl/200,tg=UY.hcOlT/100,ri=UY.hcIn/200,ovh=mntT()/100+.01+rg,zb1=zrt-D/cs,zE=zt0-ovh*tn;
    /* alan formülleri (m²), boy ile hacim */
    const fU=(2*(Vm-sb-V0+ovh)*dd+2*sb*tU)*X1,fT=(2*(Vm-sb-V0+ovh)*(.04/cs)+2*sb*(.04/cs)+sb*sb*tn)*X1,gI=(2*(Vm-sb-V0)*(D/cs)+2*sb*(zrt-zb1))*(X1-2*te),gB=(2*(Vm-sb-V0)*db+2*sb*tB)*(X1-2*te);
    const fO=Math.PI*(rg*rg-(rg-tg)*(rg-tg))/2*X1,ip=N.filter(e=>e.ar.k==='inis'),fP=ip.reduce((a,e)=>a+Math.PI*ri*ri*e.ar.L,0);
    const vol=e=>e?m3(okVol(e)):0,ol=N.filter(e=>e.ar.k==='oluk');
    const out=['örtü '+vol(one('su')).toFixed(6)+'/'+fU.toFixed(6),'kiremit '+vol(one('cat')).toFixed(5)+'/'+fT.toFixed(5),'oluk '+ol.reduce((a,e)=>a+vol(e),0).toFixed(6)+'/'+(2*fO).toFixed(6),'iniş '+ip.reduce((a,e)=>a+vol(e),0).toFixed(6)+'/'+fP.toFixed(6)];
    /* taş yünü ve buhar kesici: brüt prizma − kesilen; kesilen = brüt ∩ (tüm katılar birleşimi) */
    const pl=(Q,x0,x1)=>{let pts=Q.map(q=>V3([x0*s,q[0]*s,q[1]*s]));const n=Q.reduce((a,q,i)=>{const r=Q[(i+1)%Q.length];return a+(q[0]-r[0])*(q[1]+r[1]);},0);if(n<0)pts=pts.reverse();const E=pts.map((q,i)=>OK.makeLineEdge(q,pts[(i+1)%pts.length]));return OK.extrude(OK.makeFace(OK.makeWire(E)),(x1-x0)*s,0,0);};
    const chk=(nm,e,G,gf)=>{const gv=m3(OK.getVolume(G));let U=null;for(const q of doc.entities){if(q.ar&&q.ar.hcr)continue;const sh=occShape(q);if(!sh)continue;const b=occBB(q);if(!b)continue;try{const cc=OK.common(G,sh);if(cc&&OK.getSubShapes(cc,'solid').length&&Math.abs(OK.getVolume(cc))>1e-9)U=U?OK.fuse(U,cc):cc;}catch(_){}}
      const cutv=U?m3(Math.abs(OK.getVolume(U))):0;out.push(nm+' brüt '+gv.toFixed(5)+'/'+gf.toFixed(5)+' net '+vol(e).toFixed(5)+' = brüt − kesilen '+(gv-cutv).toFixed(5));};
    chk('taş yünü',one('tasy'),pl([[V0,zR],[Vm-sb,zb1],[Vm+sb,zb1],[V1,zR],[V1,zt0],[Vm+sb,zrt],[Vm-sb,zrt],[V0,zt0]],te,X1-te),gI);
    chk('buhar',one('buhar'),pl([[V0,zR-db],[Vm-sb,zb1-db],[Vm-sb,zb1-tB],[Vm+sb,zb1-tB],[Vm+sb,zb1-db],[V1,zR-db],[V1,zR],[Vm+sb,zb1],[Vm-sb,zb1],[V0,zR]],te,X1-te),gB);
    /* çakışma: tüm hafif çelik kaplama/katman nesneleri × tüm katılar */
    let cl=[],nt=0;const all=doc.entities.filter(e=>e.t==='mesh'||e.br);for(const a of N){const ba=occBB(a),ha=occShape(a);if(!ba||!ha)continue;const ax=ba.P.map(p=>p[0]),ay=ba.P.map(p=>p[1]);
      for(const b of all){if(b===a)continue;const bq=occBB(b);if(!bq)continue;const bx=bq.P.map(p=>p[0]),by2=bq.P.map(p=>p[1]);if(Math.max(...bx)<Math.min(...ax)||Math.min(...bx)>Math.max(...ax)||Math.max(...by2)<Math.min(...ay)||Math.min(...by2)>Math.max(...ay))continue;if(bq.z&&ba.z&&(bq.z[1]<ba.z[0]||bq.z[0]>ba.z[1]))continue;
        const hb=occShape(b);if(!hb)continue;nt++;try{const cc=OK.common(ha,hb),v=cc?Math.abs(OK.getVolume(cc)):0;if(m3(v)>1e-7)cl.push((a.ad||a.ar.tip||a.ar.k)+'×'+(b.ad||(b.ar&&(b.ar.tip||b.ar.k))||(b.hcs&&b.hcs.k)||b.l)+' '+(m3(v)*1e6).toFixed(1)+'cm³');}catch(_){}}}
    const q=insQ(doc.entities.filter(e=>e.ar||e.st)).filter(r=>/EPS|Yapıştırma|Donatılı|ince sıva|parke|Seramik|tavan|Zemin betonu|Kiremit|Kalkan|Saçak|yünü|Buhar|örtü|oluk|boru/i.test(r.type)).map(r=>r.type+' '+(r.area?fmt(+r.area.toFixed(2))+' m² ':'')+(r.vol?fmt(+r.vol.toFixed(3))+' m³ ':'')+(r.len?fmt(+r.len.toFixed(2))+' m ':'')+(r.n?r.n+' ad':''));
    let nU=0,nB=0,uM=0;for(const mm of R.M){const r=mm.r;if(!r||r.u==null||!isFinite(r.u))continue;nU++;uM=Math.max(uM,r.u);if(r.u>1+1e-9||r.bad)nB++;}
    return JSON.stringify(by)+' ·· '+out.join(' | ')+' ·· çakışma '+cl.length+'/'+nt+': '+cl.slice(0,12).join(', ')+' ·· metraj: '+q.join(' | ')+' ·· eleman '+nU+' yetmeyen '+nB+' en büyük '+uM.toFixed(3)+' ·· rg '+HCLAST.c?.ld?.rg+' ·· U '+envU().map(r=>r.el+' '+r.U.toFixed(4)+' ['+r.ly.map(q=>q[1]+'/'+q[2]).join(',')+']').join(' ; ')+' ·· mimari yetmeyen '+archCheck().filter(x=>x.ok===false).length+' ·· clashFind '+clashFind().length;})()`));
  log('hatalar: '+JSON.stringify(errs));
}
