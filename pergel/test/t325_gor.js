/* GÖRSEL DENETİM (WebGL yok): örnek binayı kurar, sahnedeki üçgenleri yazılımla (ressam algoritması) 2B tuvale çizer.
   ?c={"s":"aw|hc|st|yg|rc","v":[{"az":30,"el":25,"clip":[x0,x1,y0,y1,z0,z1] (m),"ly":"regex","t":"başlık"}],"q":"js ifadesi (log)"} */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),wait=ms=>new Promise(r=>setTimeout(r,ms)),errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const fn={aw:'insSampleAW',hc:'insSampleHC',st:'insSampleST',yg:'insSampleYG',rc:'insSampleRC'}[cfg.s||'aw'];
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);const t0=Date.now();if(cfg.pre){ev(cfg.pre);await wait(3000);}else ev(fn+'()');
  for(let i=0;i<(cfg.pre?0:600);i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);log(fn+' '+(Date.now()-t0)+' ms, nesne '+ev('doc.entities.length'));
  if(cfg.q){try{log('q: '+ev(cfg.q));}catch(e){log('q HATA '+e.message);}}
  if(cfg.probe)log('katman özeti: '+ev(`(()=>{const u=um(),S={};for(const e of doc.entities){const L=(doc.layers.find(l=>l.id===e.l)||{}).name||String(e.l);const b=occBB(e);const o=S[L]||(S[L]={n:0,z0:1e9,z1:-1e9,x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,t:{}});o.n++;o.t[e.t]=(o.t[e.t]||0)+1;if(b){o.z0=Math.min(o.z0,b.z[0]*u);o.z1=Math.max(o.z1,b.z[1]*u);o.x0=Math.min(o.x0,b.P[0][0]*u);o.x1=Math.max(o.x1,b.P[2][0]*u);o.y0=Math.min(o.y0,b.P[0][1]*u);o.y1=Math.max(o.y1,b.P[2][1]*u);}}
    return Object.entries(S).map(([k,o])=>k+':'+o.n+' z '+o.z0.toFixed(2)+'..'+o.z1.toFixed(2)+' x '+o.x0.toFixed(2)+'..'+o.x1.toFixed(2)+' y '+o.y0.toFixed(2)+'..'+o.y1.toFixed(2)+' '+JSON.stringify(o.t)).join(String.fromCharCode(10));})()`));
  /* sahne üçgenleri: dünya koordinatı (m) */
  const u=ev('um()'),O=ev('O.slice()'),L=ev('doc.layers.map(l=>[l.id,l.name,l.color])'),LC={},LN={};for(const [i,n,c] of L){LC[n]=c;LN[i]=n;}
  const T3=[];ev(`scene.updateMatrixWorld(true)`);
  const ents=ev('doc.entities');const byId=new Map(ents.map(e=>[e.id,e]));
  ev(`(()=>{window.__tri=[];const v=new THREE.Vector3();scene.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry||!o.geometry.attributes.position)return;let p=o;while(p){if(p.visible===false)return;p=p.parent;}
    const g=o.geometry,P=g.attributes.position,I=g.index?g.index.array:null,n=I?I.length:P.count,m=Array.isArray(o.material)?o.material[0]:o.material,col=m&&m.color?'#'+m.color.getHexString():'#999',eid=(()=>{let q=o;while(q&&(q.userData==null||q.userData.id==null))q=q.parent;return q?q.userData.id:null;})();
    const e=eid!=null?doc.entities.find(x=>x.id===eid):null;const ly=e?(e.l??''):'';const out=[];
    for(let i=0;i<n;i++){const k=I?I[i]:i;v.fromBufferAttribute(P,k).applyMatrix4(o.matrixWorld);out.push((v.x+O[0])*um(),(v.y+O[1])*um(),(v.z+O[2])*um());}
    window.__tri.push({ly,col,eid,p:out});});return __tri.length;})()`);
  const TR=ev('__tri');for(const m of TR)m.ly=LN[m.ly]||String(m.ly);let nt=0;for(const m of TR)nt+=m.p.length/9;log('örgü '+TR.length+', üçgen '+nt);log('katmanlar: '+JSON.stringify([...new Set(TR.map(m=>m.ly))].slice(0,40))+' eid örnek '+JSON.stringify(TR.slice(0,3).map(m=>m.eid)));
  const views=cfg.v||[{az:35,el:30,t:'genel'}];const cv=document.createElement('canvas'),Wd=innerWidth,Hd=innerHeight;cv.width=Wd;cv.height=Hd;cv.style.cssText='position:fixed;left:0;top:0;z-index:20;background:#fff';document.body.appendChild(cv);
  const g=cv.getContext('2d'),nc=views.length>1?2:1,nr=Math.ceil(views.length/nc),cw=Wd/nc,ch=Hd/nr;g.fillStyle='#fff';g.fillRect(0,0,Wd,Hd);
  const hex=s=>{const m=/^#?([0-9a-f]{6})$/i.exec(s||'');const n=m?parseInt(m[1],16):0x999999;return [n>>16&255,n>>8&255,n&255];};
  views.forEach((V,vi)=>{const ox=(vi%nc)*cw,oy=Math.floor(vi/nc)*ch,az=(V.az??35)*Math.PI/180,el=(V.el??30)*Math.PI/180,re=V.ly?new RegExp(V.ly,'i'):null,cl=V.clip;
    const ex=[Math.cos(az),Math.sin(az),0].map(x=>-x),ey=[0,0,0],d=[Math.cos(el)*Math.sin(az),-Math.cos(el)*Math.cos(az),-Math.sin(el)];
    /* kamera: bakış yönü d (aşağı ve içeri), sağ r, yukarı up */
    const r=[Math.cos(az),Math.sin(az),0],up=[-Math.sin(el)*Math.sin(az),Math.sin(el)*Math.cos(az),Math.cos(el)],T=[];let bx=[Infinity,-Infinity,Infinity,-Infinity];
    for(const m of TR){if(re&&!re.test(m.ly))continue;if(V.nly&&new RegExp(V.nly,'i').test(m.ly))continue;const c=hex(V.lc&&LC[m.ly]?LC[m.ly]:m.col),p=m.p;for(let i=0;i<p.length;i+=9){const a=[p[i],p[i+1],p[i+2]],b=[p[i+3],p[i+4],p[i+5]],q=[p[i+6],p[i+7],p[i+8]];
        if(cl){const cx=(a[0]+b[0]+q[0])/3,cy=(a[1]+b[1]+q[1])/3,cz=(a[2]+b[2]+q[2])/3;if(cx<cl[0]||cx>cl[1]||cy<cl[2]||cy>cl[3]||cz<cl[4]||cz>cl[5])continue;}
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=q[0]-a[0],wy=q[1]-a[1],wz=q[2]-a[2];let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const ln=Math.hypot(nx,ny,nz);if(ln<1e-12)continue;nx/=ln;ny/=ln;nz/=ln;
        const pr=P3=>[P3[0]*r[0]+P3[1]*r[1]+P3[2]*r[2],P3[0]*up[0]+P3[1]*up[1]+P3[2]*up[2],P3[0]*d[0]+P3[1]*d[1]+P3[2]*d[2]];const A=pr(a),B=pr(b),C=pr(q);
        for(const s of [A,B,C]){bx[0]=Math.min(bx[0],s[0]);bx[1]=Math.max(bx[1],s[0]);bx[2]=Math.min(bx[2],s[1]);bx[3]=Math.max(bx[3],s[1]);}
        const sh=.45+.55*Math.abs(nx*.35+ny*-.5+nz*.79);T.push([A,B,C,(A[2]+B[2]+C[2])/3,c.map(x=>Math.round(x*sh))]);}}
    T.sort((s,t)=>t[3]-s[3]);const sc=Math.min((cw-20)/(bx[1]-bx[0]||1),(ch-30)/(bx[3]-bx[2]||1)),X=x=>ox+10+(x-bx[0])*sc,Y=y=>oy+20+(bx[3]-y)*sc;
    for(const t of T){g.beginPath();g.moveTo(X(t[0][0]),Y(t[0][1]));g.lineTo(X(t[1][0]),Y(t[1][1]));g.lineTo(X(t[2][0]),Y(t[2][1]));g.closePath();const cs=`rgb(${t[4]})`;g.fillStyle=cs;g.strokeStyle=cs;g.lineWidth=.6;g.fill();g.stroke();}
    g.fillStyle='#000';g.font='13px sans-serif';g.fillText((V.t||'')+' az '+(V.az??35)+' el '+(V.el??30)+' · '+T.length+' üçgen · 1 m = '+sc.toFixed(1)+' px',ox+8,oy+14);g.strokeStyle='#888';g.strokeRect(ox,oy,cw,ch);});
  log('hatalar: '+JSON.stringify(errs));
  /* günlüğü tuvale de yaz; sonra sayfayı ~40 sn meşgul tut (tarayıcı aracı yalnız ekran görüntüsü döndürsün) */
  const lines=document.getElementById('out').textContent.split('\n').flatMap(t=>t.match(/.{1,230}/g)||['']).slice(-(cfg.nl||8));g.fillStyle='rgba(255,255,230,.92)';g.fillRect(0,Hd-14*lines.length-6,Wd,14*lines.length+6);g.fillStyle='#000';g.font='12px monospace';lines.forEach((t,i)=>g.fillText(t.slice(0,220),6,Hd-14*(lines.length-i)+8));
  document.title='BİTTİ';await wait(200);const tb=Date.now();while(Date.now()-tb<(cfg.busy||0)){}}
