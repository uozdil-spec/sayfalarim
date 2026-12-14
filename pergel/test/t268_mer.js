/* gerçekçi görünümde merdiven kaplaması: basamak üstü + rıht mermer, kol altı/yan sıva boya (stairSkin) */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{loadDoc(newDoc());wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:3,duv:false,pf:false}));return 1;})()`);
  await new Promise(r=>setTimeout(r,1500));
  const g=ev(`(()=>{S.real=true;REALON=true;rebuildAll();const out=[];const lim=25*ucm();
    for(const e of doc.entities){if(!(e.ar&&e.ar.k==='merdiven'))continue;const o=objMap.get(e.id);let r=null;
      o.traverse(m=>{if(!m.isMesh||r)return;const G=m.geometry,P=G.attributes.position.array,I=G.index.array,gr=G.groups,mt=[].concat(m.material);
        let bad=0,up=0,ris=0,dn=0,sl=0,aM=0,aP=0;
        for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],w=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n),nz=n[2]/l,zh=Math.max(P[a+2],P[b+2],P[c+2])-Math.min(P[a+2],P[b+2],P[c+2]);
          const inM=gr.length===2&&t<gr[0].count,mar=nz>.9||(Math.abs(nz)<.1&&zh<=lim);if(inM!==mar)bad++;if(inM)aM+=l/2;else aP+=l/2;if(nz>.9)up++;else if(nz<-.9)dn++;else if(Math.abs(nz)<.1&&zh<=lim)ris++;else sl++;}
        r={id:e.id,n:e.ar.n,grp:gr.map(q=>[q.start,q.count,q.materialIndex]),tri:I.length/3,mats:mt.map(x=>x.map&&x.map.image?'tex':'col'),uv:!!G.attributes.uv,bad,up,ris,dn,sl,aM:+(aM*um()*um()).toFixed(2),aP:+(aP*um()*um()).toFixed(2)};});
      out.push(r);}
    S.real=false;REALON=false;rebuildAll();
    let back=null;for(const e of doc.entities)if(e.ar&&e.ar.k==='merdiven'){const o=objMap.get(e.id);o.traverse(m=>{if(m.isMesh&&back===null)back=Array.isArray(m.material);});break;}
    return {out,back};})()`);
  log(JSON.stringify(g));
  if(!g.out.length)throw new Error('merdiven yok');
  for(const r of g.out){if(!r||r.grp.length!==2||r.bad||!r.uv||r.mats.length!==2)throw new Error('grup '+JSON.stringify(r));if(r.up<r.n||r.ris<r.n)throw new Error('basamak/rıht az '+JSON.stringify(r));}
  if(g.back!==false)throw new Error('normal görünümde çoklu malzeme');
}
