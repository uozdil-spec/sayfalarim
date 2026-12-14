/* eski sürümle kaydedilmiş örnek açılınca yeniden kur önerisi; çim bina oturumunda delinir; OCC üçgen yönü düzeltmesi */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  /* boş yeni çizimde gerçekçi görünüm (gökyüzü, ızgarasız) açılmaz */
  const b0=ev(`(()=>{loadDoc(newDoc());S.real=true;const a=REAL();lookSync();const r={real:a,grid:gridGroup.visible,bg:!!scene.background};S.real=false;return r;})()`);
  log('boş çizim '+JSON.stringify(b0));if(b0.real||!b0.grid||b0.bg)throw new Error('boş çizimde gökyüzü');
  const r=ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek betonarme apartman',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);
    const o={};delete doc.smp;smpCheck();return {n:doc.entities.length,name:doc.name};})()`);
  log(JSON.stringify(r));await new Promise(r=>setTimeout(r,800));
  /* örnek kurulunca Proje Seti penceresi kendiliğinden açılmaz (paftalar kayıtlı kalır) */
  const ps=ev(`({set:!!document.querySelector('#modal.on #ssPre'),n:(doc.sheets||[]).length})`);log('proje seti '+JSON.stringify(ps));if(ps.set||!ps.n)throw new Error('proje seti kendiliğinden açıldı ya da pafta yok');
  /* normal 3B: kat yazıları, mahal adları ve ölçüler gizli; planda görünür; seçili elemanın yazısı görünür */
  const an=ev(`(()=>{const L2=doc.entities.filter(e=>e.klb!=null),R2=doc.entities.filter(e=>e.t==='text'&&e.klb==null&&e.kat!=null);S.p2d=false;sel.clear();const h3=L2.filter(offKat).length,r3=R2.filter(offKat).length;
    const k=doc.entities.find(e=>e.st&&e.st.k==='kolon'&&L2.some(q=>String(q.text).split(' ')[0]===e.ad));sel.add(k.id);const vk=L2.filter(q=>String(q.text).split(' ')[0]===k.ad&&!offKat(q)).length;sel.clear();
    S.lbl=Object.assign(lblS(),{d3:true});const d3=L2.filter(offKat).length;delete S.lbl;S.p2d=true;const pl=L2.filter(q=>q.klb===doc.bld.ak&&offKat(q)).length,plA=L2.filter(q=>q.klb===doc.bld.ak).length;
    return {n:L2.length,gizli3B:h3,mahal:R2.length,mahalGizli:r3,seciliGorunur:vk,acikken:d3,planGizli:pl,planToplam:plA};})()`);
  log('yazılar '+JSON.stringify(an));if(!an.n||an.gizli3B!==an.n||an.mahalGizli!==an.mahal||!an.seciliGorunur||an.acikken||an.planGizli||!an.planToplam)throw new Error('3B yazı gizleme');
  /* sonuçlar gizli hazır: küçük şerit, renk yok */
  const rh=ev(`(()=>{RESV={R:null,cs:'GQ',q:'use',sc:1,stale:false,lab:[],hid:true};resBar();const t=document.querySelector('#resBar').innerText;const g=!!document.querySelector('#rsShow');resOff();return {t:t.slice(0,40),g};})()`);
  log('sonuç şeridi '+JSON.stringify(rh));if(!rh.g||!/hazır|HAZIR/.test(rh.t))throw new Error('gizli sonuç şeridi');
  const m=ev(`(()=>{const t=document.querySelector('#modal.on h3,#modal.on .mh,#modal.on');return document.querySelector('#modal').classList.contains('on')?document.querySelector('#modal').innerText.slice(0,160):'yok';})()`);
  log('modal: '+m);if(!/eski sürüm/.test(m.toLocaleLowerCase('tr')))throw new Error('öneri çıkmadı');
  ev(`closeModal(false)`);
  const r2=ev(`(()=>{doc.smp={k:'rc',v:SMPV};smpCheck();return 1;})()`);await new Promise(r=>setTimeout(r,600));
  const m2=ev(`document.querySelector('#modal').classList.contains('on')?'açık':'kapalı'`);log('güncel örnekte: '+m2);if(m2!=='kapalı')throw new Error('güncelde öneri çıkmamalı');
  /* çim: bodrumlu binada oturum alanı delik */
  const g=ev(`(()=>{const b=extents(),q=b.getBoundingSphere(new THREE.Sphere());sphC={x:q.center.x,y:q.center.y,z:q.center.z,r:q.radius};REALON=true;S.real=true;REALG.userData.k='';realGround();
    const P=REALG.geometry.attributes.position.array,ks=doc.bld.k.slice().sort((a,b)=>a.kot-b.kot);
    /* bina ortası ve merdiven/kuyu bölgesi çimde mi? */
    const bb=new THREE.Box3();for(const e of doc.entities){const o=objMap.get(e.id);if(o&&o.userData.bb&&e.st&&e.st.k==='kolon'){o.updateMatrixWorld(true);bb.union(o.userData.bb.clone().applyMatrix4(o.matrixWorld));}}
    const inG=(x,y)=>{for(let i=0;i<P.length;i+=9){const ax=P[i],ay=P[i+1],bx=P[i+3],by=P[i+4],cx=P[i+6],cy=P[i+7];const d=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(d)<1e-12)continue;const u=((bx-x)*(cy-y)-(by-y)*(cx-x))/d,v=((cx-x)*(ay-y)-(cy-y)*(ax-x))/d;if(u>=-1e-9&&v>=-1e-9&&u+v<=1+1e-9)return true;}return false;};
    const c=bb.getCenter(new THREE.Vector3()),out=[];for(let i=1;i<10;i++)for(let j=1;j<10;j++){const x=bb.min.x+(bb.max.x-bb.min.x)*i/10,y=bb.min.y+(bb.max.y-bb.min.y)*j/10;if(inG(x,y))out.push([i,j]);}
    const dis=inG(bb.min.x-300/1,c.y)||inG(bb.min.x-3/um(),c.y);
    return {vis:REALG.visible,tri:P.length/9,icerde:out.length,disarida:dis,z:REALG.position.z};})()`);
  log('çim '+JSON.stringify(g));if(!g.vis||g.icerde>0||!g.disarida)throw new Error('çim deliği hatalı');
  /* üçgen yönü: düzeltmeden sonra geometrik normal ile yüz normali aynı yönde */
  const w=ev(`(()=>{let bad=0,tot=0,fl=0;for(const e of doc.entities){if(!e.br||!e.nm||!e.v)continue;const I=occWind(e).array,v=e.v,N=e.nm;
      for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;if(I[t+1]!==e.f[t+1])fl++;const ux=v[b]-v[a],uy=v[b+1]-v[a+1],uz=v[b+2]-v[a+2],wx=v[c]-v[a],wy=v[c+1]-v[a+1],wz=v[c+2]-v[a+2];
        const d=(uy*wz-uz*wy)*(N[a]+N[b]+N[c])+(uz*wx-ux*wz)*(N[a+1]+N[b+1]+N[c+1])+(ux*wy-uy*wx)*(N[a+2]+N[b+2]+N[c+2]);tot++;if(d<0)bad++;}}
    return {tot,bad,ters:fl};})()`);
  log('üçgen yönü '+JSON.stringify(w));if(w.bad)throw new Error('yön');
  /* asansör kapısı (paslanmaz) ve merdiven korkulukları (paslanmaz boru) */
  const ak=ev(`(()=>{const A=doc.entities.filter(e=>e.ar&&e.ar.k==='asansor'&&e.ar.kp);let n=0,ix=0;for(const e of A){const g=liftDoor(e);g.traverse(m=>{if(m.isMesh){n++;}});}
    const K=doc.entities.filter(e=>e.ar&&e.ar.k==='korkuluk'&&e.ar.boru),by={};K.forEach(e=>{by[e.ar.tip]=(by[e.ar.tip]||0)+1;});
    const bo=K.find(e=>e.ar.tip==='bosluk'),bb=bo?OK.getBoundingBox(occShape(bo)):null,hz=bb?(bb.min?((bb.max.z??bb.max[2])-(bb.min.z??bb.min[2])):(bb.zmax-bb.zmin))/ucm():0;
    const inox=K.every(e=>e.fin==='inox'&&realKind(e)==='inox'),v=K.map(e=>okVol(e)*Math.pow(um(),3)*1e6/(e.ar.L*100)).filter(x=>x>0);
    return {asansor:A.length,parca:n,korkuluk:K.length,by,bosH:+hz.toFixed(1),inox,cm3m:[Math.min(...v)|0,Math.max(...v)|0]};})()`);
  log('asansör/korkuluk '+JSON.stringify(ak));if(!ak.asansor||ak.parca<ak.asansor*6||!ak.korkuluk||!ak.inox||!ak.by.goz||!ak.by.kupeste||Math.abs(ak.bosH-109)>1)throw new Error('asansör kapısı / boru korkuluk');
  /* gezinti tuşları, sade panel, kısayol listesi, telefon kumanda kolu ileri götürür */
  const wk=ev(`(()=>{wkEnter();const b=document.querySelector('#walkBar'),e0=walkEye();const r={pad:!!b.querySelector('details.wkPad .wk [data-w=f]'),keys:b.querySelectorAll('.wkKeyL kbd').length,tip:(b.querySelector('[data-w=ku]')||{}).title||'',
      map:[WKK.w,WKK.arrowup,WKK.a,WKK.d,WKK.arrowleft,WKK.r,WKK.f,WKK.pageup||null],joy:!!document.querySelector('#wkJoy i'),cross:!!document.querySelector('#wkCross')};
    WALK.joy={x:0,y:-1};WALK.ts=900;wkLoop(1000);cancelAnimationFrame(WALK.raf);WALK.raf=0;WALK.joy=null;const e1=walkEye(),f=[-Math.cos(V.az),-Math.sin(V.az)];
    r.ileri=+(((e1[0]-e0[0])*f[0]+(e1[1]-e0[1])*f[1])/ucm()).toFixed(1);r.yana=+(Math.abs((e1[0]-e0[0])*f[1]-(e1[1]-e0[1])*f[0])/ucm()).toFixed(1);walkStop();return r;})()`);
  log('gezinti '+JSON.stringify(wk));if(!wk.pad||wk.keys<8||!/PgUp/.test(wk.tip)||wk.map.join()!=='f,f,sl,sr,l,lu,ld,'||!wk.joy||!wk.cross||Math.abs(wk.ileri-17)>.5||wk.yana>.5)throw new Error('gezinti kumandası');
  /* yürüyüşün gerçekçi görünümü ayara yazılmaz, çıkınca kapanır */
  const k=ev(`(()=>{S.real=false;WALK={keys:new Set()};wkClean(true);const a=[WKREAL,S.real];wkClean(false);WALK=null;return {ic:a,cik:[WKREAL,S.real]};})()`);
  log('yürüyüş '+JSON.stringify(k));if(!k.ic[0]||k.ic[1]||k.cik[0]||k.cik[1])throw new Error('yürüyüş gerçekçi');
}
