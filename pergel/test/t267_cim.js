/* bodrumlu binada çim deliği: realFoot tanı */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{loadDoc(newDoc());wsSet('ins');binaBuild(Object.assign({},BINA0,{nb:1,nk:2,duv:false,pf:false}));return 1;})()`);
  await new Promise(r=>setTimeout(r,1500));
  const g=ev(`(()=>{const b=extents(),q=b.getBoundingSphere(new THREE.Sphere());sphC={x:q.center.x,y:q.center.y,z:q.center.z,r:q.radius};REALON=true;S.real=true;REALG.userData.k='';realGround();
    const zg=REALG.userData.z,zl=zg-O[2],bs=realFoot(zl);let nB=0,nObj=0,zr=[1e9,-1e9];for(const e of doc.entities){const o=objMap.get(e.id),b0=o&&o.userData.bb;if(!b0||b0.isEmpty())continue;o.updateMatrixWorld(true);const bb=b0.clone().applyMatrix4(o.matrixWorld);nObj++;zr[0]=Math.min(zr[0],bb.min.z);zr[1]=Math.max(zr[1],bb.max.z);if(bb.min.z<zl-ucm()&&bb.max.z>zl+ucm())nB++;}
    const P=REALG.geometry.attributes.position.array;
    const bb=new THREE.Box3();for(const e of doc.entities){const o=objMap.get(e.id);if(o&&o.userData.bb&&e.st&&e.st.k==='kolon'){o.updateMatrixWorld(true);bb.union(o.userData.bb.clone().applyMatrix4(o.matrixWorld));}}
    const inG=(x,y)=>{for(let i=0;i<P.length;i+=9){const ax=P[i],ay=P[i+1],bx=P[i+3],by=P[i+4],cx=P[i+6],cy=P[i+7];const d=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(d)<1e-12)continue;const u=((bx-x)*(cy-y)-(by-y)*(cx-x))/d,v=((cx-x)*(ay-y)-(cy-y)*(ax-x))/d;if(u>=-1e-9&&v>=-1e-9&&u+v<=1+1e-9)return true;}return false;};
    let n=0;for(let i=1;i<10;i++)for(let j=1;j<10;j++){if(inG(bb.min.x+(bb.max.x-bb.min.x)*i/10,bb.min.y+(bb.max.y-bb.min.y)*j/10))n++;}
    const ks=doc.bld.k.map(k=>k.kot);
    return {O,zg,zl,ks,um:um(),ucm:ucm(),nObj,nB,zr,bs:bs?{nx:bs.nx,ny:bs.ny,c:bs.c,x0:bs.x0}:null,tri:P.length/9,icerde:n,bb:[bb.min.x,bb.min.y,bb.max.x,bb.max.y],sph:sphC};})()`);
  log(JSON.stringify(g));if(g.icerde)throw new Error('çim içeride');
}
