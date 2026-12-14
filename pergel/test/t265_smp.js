/* eski sürümle kaydedilmiş örnek açılınca yeniden kur önerisi; çim bina oturumunda delinir; OCC üçgen yönü düzeltmesi */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  /* boş yeni çizimde gerçekçi görünüm (gökyüzü, ızgarasız) açılmaz */
  const b0=ev(`(()=>{loadDoc(newDoc());S.real=true;const a=REAL();lookSync();const r={real:a,grid:gridGroup.visible,bg:!!scene.background};S.real=false;return r;})()`);
  log('boş çizim '+JSON.stringify(b0));if(b0.real||!b0.grid||b0.bg)throw new Error('boş çizimde gökyüzü');
  const r=ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek betonarme apartman',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);
    const o={};delete doc.smp;smpCheck();return {n:doc.entities.length,name:doc.name};})()`);
  log(JSON.stringify(r));await W(800);
  const m=ev(`(()=>{const t=document.querySelector('#modal.on h3,#modal.on .mh,#modal.on');return document.querySelector('#modal').classList.contains('on')?document.querySelector('#modal').innerText.slice(0,160):'yok';})()`);
  log('modal: '+m);if(!/eski sürüm/.test(m))throw new Error('öneri çıkmadı');
  ev(`closeModal(false)`);
  const r2=ev(`(()=>{doc.smp={k:'rc',v:SMPV};smpCheck();return 1;})()`);await W(600);
  const m2=ev(`document.querySelector('#modal').classList.contains('on')?'açık':'kapalı'`);log('güncel örnekte: '+m2);if(m2!=='kapalı')throw new Error('güncelde öneri çıkmamalı');
  /* çim: bodrumlu binada oturum alanı delik */
  const g=ev(`(()=>{const b=extents(),q=b.getBoundingSphere(new THREE.Sphere());sphC={x:q.center.x,y:q.center.y,z:q.center.z,r:q.radius};REALON=true;S.real=true;REALG.userData.k='';realGround();
    const P=REALG.geometry.attributes.position.array,ks=doc.bld.k.slice().sort((a,b)=>a.kot-b.kot);
    /* bina ortası ve merdiven/kuyu bölgesi çimde mi? */
    const bb=new THREE.Box3();for(const e of doc.entities){const o=objMap.get(e.id);if(o&&o.userData.bb&&e.st&&e.st.k==='kolon')bb.union(o.userData.bb);}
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
  /* yürüyüşün gerçekçi görünümü ayara yazılmaz, çıkınca kapanır */
  const k=ev(`(()=>{S.real=false;wkClean(true);const a=[WKREAL,S.real];wkClean(false);return {ic:a,cik:[WKREAL,S.real]};})()`);
  log('yürüyüş '+JSON.stringify(k));if(!k.ic[0]||k.ic[1]||k.cik[0]||k.cik[1])throw new Error('yürüyüş gerçekçi');
}
