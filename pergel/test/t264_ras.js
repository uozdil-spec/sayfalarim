/* Gerçekçi görünüm denetimi (WebGL'siz tarayıcı için): sahne üçgenleri JS ile yazılımsal çizilir.
   Gölge (güneş derinlik haritası), aynı düzlemde üst üste binen yüzler (z-fighting: mor), çim düzlemi. ?s=t264_ras.js&v=on|ic|cati */
async function T(ev,log,W){
  const q=new URLSearchParams(location.search),only=q.get('v')||'';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const r=ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);S.real=true;REALON=true;rebuildAll();
    return {ents:doc.entities.length,u:um(),O:O.slice()};})()`);
  log(JSON.stringify(r));
  /* sahne: dünya koordinatında üçgenler + tür rengi */
  const D=ev(`(()=>{objGroup.updateMatrixWorld(true);const P=[],C=[],M=[],v=new THREE.Vector3();let id=0;
    const vis=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;};
    const col=m=>{const c=m&&m.color?m.color.clone():new THREE.Color(1,0,0);if(m&&m.map)c.multiplyScalar(.92);return [c.r,c.g,c.b,m&&m.transparent?m.opacity:1];};
    const add=(o)=>{if(!o.isMesh||!vis(o))return;const g=o.geometry,pa=g.attributes.position,ix=g.index,mt=[].concat(o.material)[0];if(!pa)return;const cc=col(mt);id++;
      const n=ix?ix.count:pa.count;for(let i=0;i<n;i++){const k=ix?ix.getX(i):i;v.fromBufferAttribute(pa,k).applyMatrix4(o.matrixWorld);P.push(v.x,v.y,v.z);}
      for(let i=0;i<n/3;i++){C.push(...cc);M.push(id);}};
    objGroup.traverse(add);try{realGround();if(REALG.visible){REALG.updateMatrixWorld(true);add(REALG);}}catch(e){}
    const zg=REALG.userData.z;
    return {P:new Float32Array(P),C:new Float32Array(C),M:new Int32Array(M),sun:[SUN.x,SUN.y,SUN.z],zg:zg!=null?zg-O[2]:null,u:1/um(),O:O.slice(),gv:REALG.visible};})()`);
  log('üçgen '+D.M.length+' güneş '+D.sun.map(v=>v.toFixed(2))+' zg '+D.zg+' çim '+D.gv);
  const P=D.P,C=D.C,MI=D.M,nT=MI.length,u=D.u;
  let bb=[1e30,1e30,1e30,-1e30,-1e30,-1e30];for(let i=0;i<P.length;i+=3)for(let k=0;k<3;k++){bb[k]=Math.min(bb[k],P[i+k]);bb[k+3]=Math.max(bb[k+3],P[i+k]);}
  log('kutu '+bb.map(v=>v.toFixed(0)));
  const cx=(bb[0]+bb[3])/2,cy=(bb[1]+bb[4])/2,cz=(bb[2]+bb[5])/2;
  /* vektör yardımcıları */
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nz=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l);};
  const L=nz(D.sun);
  /* güneş gölge haritası (dik izdüşüm) */
  const SM=1024,sx=nz(cr([0,0,1],L).every(x=>Math.abs(x)<1e-9)?[1,0,0]:cr([0,0,1],L)),sy=cr(L,sx);
  let smin=[1e30,1e30],smax=[-1e30,-1e30];for(let i=0;i<P.length;i+=3){if(D.zg!=null&&Math.abs(P[i+2]-D.zg)<1e-6)continue;const p=[P[i]-cx,P[i+1]-cy,P[i+2]-cz],a=dt(p,sx),b=dt(p,sy);smin=[Math.min(smin[0],a),Math.min(smin[1],b)];smax=[Math.max(smax[0],a),Math.max(smax[1],b)];}
  const sw=Math.max(smax[0]-smin[0],smax[1]-smin[1])*1.05,sD=new Float32Array(SM*SM).fill(-1e30);
  const toS=p=>{const q=[p[0]-cx,p[1]-cy,p[2]-cz];return [(dt(q,sx)-smin[0])/sw*SM,(dt(q,sy)-smin[1])/sw*SM,dt(q,L)];};
  const tri=(A,B,Cc,w,h,fn)=>{const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],Cc[0]))),x1=Math.min(w-1,Math.ceil(Math.max(A[0],B[0],Cc[0]))),y0=Math.max(0,Math.floor(Math.min(A[1],B[1],Cc[1]))),y1=Math.min(h-1,Math.ceil(Math.max(A[1],B[1],Cc[1])));
    const ar=(B[0]-A[0])*(Cc[1]-A[1])-(B[1]-A[1])*(Cc[0]-A[0]);if(Math.abs(ar)<1e-12||x1<x0||y1<y0)return;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5,w0=((B[0]-px)*(Cc[1]-py)-(B[1]-py)*(Cc[0]-px))/ar,w1=((Cc[0]-px)*(A[1]-py)-(Cc[1]-py)*(A[0]-px))/ar,w2=1-w0-w1;
      if(w0<-1e-7||w1<-1e-7||w2<-1e-7)continue;fn(x,y,w0,w1,w2);}};
  for(let t=0;t<nT;t++){if(C[t*4+3]<.99)continue;const i=t*9,A=toS([P[i],P[i+1],P[i+2]]),B=toS([P[i+3],P[i+4],P[i+5]]),Cc=toS([P[i+6],P[i+7],P[i+8]]);
    if(D.zg!=null&&Math.abs(P[i+2]-D.zg)<1e-6&&Math.abs(P[i+5]-D.zg)<1e-6)continue;
    tri(A,B,Cc,SM,SM,(x,y,a,b,c)=>{const z=a*A[2]+b*B[2]+c*Cc[2],k=y*SM+x;if(z>sD[k])sD[k]=z;});}
  const views={
    on:{e:[cx-bb[3]*.25,bb[1]-(bb[4]-bb[1])*2.2,cz+(bb[5]-bb[2])*.15],t:[cx,cy,cz]},
    ic:{e:[cx-120*u,cy-150*u,(D.zg!=null?D.zg:bb[2])+165*u],t:[cx+120*u,cy+250*u,(D.zg!=null?D.zg:bb[2])-80*u]},
    cati:{e:[cx-(bb[3]-bb[0])*.7,cy-(bb[4]-bb[1])*1.0,bb[5]+(bb[5]-bb[2])*.9],t:[cx,cy,bb[5]-100*u]}};
  const qv=q.get('e'),qt=q.get('t');if(qv&&qt)views.x={e:qv.split(',').map((v,i)=>[cx,cy,D.zg||0][i]+(+v)*u),t:qt.split(',').map((v,i)=>[cx,cy,D.zg||0][i]+(+v)*u)};
  for(const [nm,V] of Object.entries(views)){if(only&&nm!==only)continue;
    const Wd=900,Hd=560,f=Hd/2/Math.tan(30*Math.PI/180),fw=nz(sub(V.t,V.e)),rt=nz(cr(fw,[0,0,1])),up=cr(rt,fw),near=5*u;
    const zb=new Float32Array(Wd*Hd).fill(1e30),mb=new Int32Array(Wd*Hd).fill(-1),cb=new Float32Array(Wd*Hd*3),zf=new Uint8Array(Wd*Hd);
    for(let k=0;k<Wd*Hd;k++){const yy=Math.floor(k/Wd)/Hd;cb[k*3]=.62+.2*yy;cb[k*3+1]=.74+.15*yy;cb[k*3+2]=.9;}
    let nzf=0;
    const tp=(t,pass)=>{const i=t*9,W3=[[P[i],P[i+1],P[i+2]],[P[i+3],P[i+4],P[i+5]],[P[i+6],P[i+7],P[i+8]]],cam=W3.map(p=>{const d=sub(p,V.e);return [dt(d,rt),dt(d,up),dt(d,fw)];});
      if(cam.some(c=>c[2]<near))return;const S2=cam.map(c=>[Wd/2+c[0]/c[2]*f,Hd/2-c[1]/c[2]*f,c[2]]);
      let n=nz(cr(sub(W3[1],W3[0]),sub(W3[2],W3[0])));if(dt(n,sub(V.e,W3[0]))<0)n=n.map(x=>-x);
      const al=C[t*4+3],lam=Math.max(0,dt(n,L)),base=[C[t*4],C[t*4+1],C[t*4+2]];
      tri(S2[0],S2[1],S2[2],Wd,Hd,(x,y,a,b,c)=>{const iz=a/S2[0][2]+b/S2[1][2]+c/S2[2][2],z=1/iz,k=y*Wd+x;
        if(pass===0){const ez=zb[k];if(z<ez-z*2e-4){zb[k]=z;mb[k]=MI[t];zf[k]=0;const wp=[0,1,2].map(j=>(a*W3[0][j]/S2[0][2]+b*W3[1][j]/S2[1][2]+c*W3[2][j]/S2[2][2])*z);
            const s=toS(wp),sk=Math.floor(s[1])*SM+Math.floor(s[0]);let lit=1;if(s[0]>=0&&s[0]<SM&&s[1]>=0&&s[1]<SM&&sD[sk]>s[2]+Math.max(2*u,sw/SM*1.5))lit=0;
            const sh=.38+.62*lam*lit;for(let j=0;j<3;j++)cb[k*3+j]=Math.min(1,base[j]*sh);}
          else if(Math.abs(z-ez)<=z*2e-4&&mb[k]!==MI[t]){zf[k]=1;}}
        else{if(z<zb[k]-1e-6){for(let j=0;j<3;j++)cb[k*3+j]=cb[k*3+j]*(1-al)+base[j]*al*(.55+.45*lam);}}});};
    for(let t=0;t<nT;t++)if(C[t*4+3]>=.99)tp(t,0);
    for(let t=0;t<nT;t++)if(C[t*4+3]<.99)tp(t,1);
    const cv=document.createElement('canvas');cv.width=Wd;cv.height=Hd;cv.style.cssText='position:fixed;left:0;top:0;z-index:20;border:2px solid #000';const g=cv.getContext('2d'),im=g.createImageData(Wd,Hd);
    for(let k=0;k<Wd*Hd;k++){const z=zf[k];if(z)nzf++;im.data[k*4]=z?255:cb[k*3]*255;im.data[k*4+1]=z?0:cb[k*3+1]*255;im.data[k*4+2]=z?255:cb[k*3+2]*255;im.data[k*4+3]=255;}
    g.putImageData(im,0,0);g.fillStyle='#000';g.font='16px monospace';g.fillText(nm+' z-fight px '+nzf,8,20);document.body.appendChild(cv);
    log(nm+': z-fighting piksel '+nzf);
    /* z-fighting yapan nesne çiftleri */
    if(nzf){const pr={};for(let k=0;k<Wd*Hd;k++)if(zf[k]){const m=mb[k];pr[m]=(pr[m]||0)+1;}log(' mesh: '+JSON.stringify(Object.entries(pr).sort((a,b)=>b[1]-a[1]).slice(0,10)));}
  }
}
