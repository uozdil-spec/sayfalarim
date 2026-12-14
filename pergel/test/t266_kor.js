/* boru korkuluk: tek merdivende süre, parça sayısı, hacim (boru hacimleri toplamı), yükseklik */
async function T(ev,log,W){
  ev(`window.__bb=b=>b.min?[b.min.x??b.min[0],b.min.y??b.min[1],b.min.z??b.min[2],b.max.x??b.max[0],b.max.y??b.max[1],b.max.z??b.max[2]]:[b.xmin,b.ymin,b.zmin,b.xmax,b.ymax,b.zmax]`);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const r=ev(`(()=>{loadDoc(newDoc());doc.bld={k:[{id:'k1',ad:'Z',kot:0,h:3},{id:'k2',ad:'1',kot:3,h:3}],ak:'k1',nk:2};const K=doc.bld.k[0],d=stairDesign(3,{slab:15});
    const t0=performance.now();const R=stairRail(K,[0,0],[1,0],[0,1],d,{fl:true,hole:true});const t1=performance.now();
    const o=R.map(e=>{const h=occShape(e),n=OK.getSubShapes(h,'solid').length,b=OK.getBoundingBox(h);return {tip:e.ar.tip,n,V:+(okVol(e)*Math.pow(um(),3)*1e6).toFixed(0),hz:+((__bb(b)[5]-__bb(b)[2])/ucm()).toFixed(1)};});
    /* parçalar üst üste binmiyor: her parça çifti için ortak hacim */
    let ov=0,pairs=0;const top=[];const g=occShape(R[0]),S2=OK.getSubShapes(g,'solid');for(let i=0;i<S2.length;i++)for(let j=i+1;j<S2.length;j++){const a=OK.getBoundingBox(S2[i]),b=OK.getBoundingBox(S2[j]);const A=__bb(a),B=__bb(b);
      if(A[0]>B[3]||B[0]>A[3]||A[1]>B[4]||B[1]>A[4]||A[2]>B[5]||B[2]>A[5])continue;pairs++;try{const q=OK.getVolume(OK.common(S2[i],S2[j]));ov+=q;if(q*Math.pow(um(),3)*1e6>.05)top.push([i,j,+(q*Math.pow(um(),3)*1e6).toFixed(2),A.map(v=>Math.round(v/ucm())),B.map(v=>Math.round(v/ucm()))]);}catch(e){}}
    return {ms:Math.round(t1-t0),n:R.length,o,ov:+(ov*Math.pow(um(),3)*1e6).toFixed(2),pairs,top:top.sort((a,b)=>b[2]-a[2]).slice(0,6),d:{n1:d.n1,n2:d.n2,a:+d.a.toFixed(1),b:d.b,w:d.w,goz:d.goz}};})()`);
  log(JSON.stringify(r));if(r.ms>20000||!r.n||r.ov>1)throw new Error('korkuluk');
}
