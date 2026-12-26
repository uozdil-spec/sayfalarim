/* nesne izleme (F11) ve kutupsal (F10) katı yüzünde ve eğik taslakta: Uğur örneğinin 3B karşılığı birebir */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,240));n++;return {};}};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.osnap=true;S.ortho=false;S.trk=true;S.otrack=true;delete S.polInc;delete S.polX;delete S.polRel;delete S.otAll;delete S.otOwn;S.gridSnap=false;S.sn=S.sn.map(()=>true);})()`);await wait(500);
  const at=(x,y,z,dx,dy)=>`(()=>{const o={x:0,y:0};toScr(${x},${y},${z},o);return [o.x+${dx||0},o.y+${dy||0}];})()`;
  /* A: kutunun ön yüzü (y = 0) üstünde çizgi */
  ev(`(()=>{const b=addEnt(occEnt(OK.makeBox(100,100,100),1));S.persp=false;setView('iso');zoomFit(false);render();})()`);await wait(500);
  const pick=(x,y,z,dx,dy)=>`const s=${at(x,y,z,dx,dy)};const r=getPoint(s[0],s[1]);`;
  let q=J(`setTool('line');${pick(20,0,30)}cur.p=r.p;cur.snap=r.snap;cur.has=true;toolPoint();${pick(80,0,30,2,0).replace('const s','const s2').replace('const r','const r2').replace(/s\[/g,'s2[')}cur.p=r2.p;cur.snap=r2.snap;toolPoint();tool.pts[0]=[20,0,30];tool.pts[1]=[80,0,30];return {wp:!!tool.wp,n:tool.wp&&tool.wp.n,p:tool.pts}`);
  chk('ön yüzde iki nokta alındı, yüz düzlemi y = 0',q.wp&&q.n&&Math.abs(Math.abs(q.n[1])-1)<1e-9&&q.p&&q.p.length===2&&q.p.every(p=>Math.abs(p[1])<1e-9),JSON.stringify(q));
  q=J(`render();${pick(80,0,70,3,2)}return {p:r&&r.p,snap:r&&r.snap,src:TRK&&TRK.L&&TRK.L.map(l=>l.src),ax:TRK&&TRK.L&&TRK.L.map(l=>otAx(l))}`);
  chk('yukarı kutupsal izleme: x = 80, y = 0 birebir, dikey (Z)',q.p&&q.p[0]===80&&q.p[1]===0&&q.snap===9&&q.ax&&q.ax[0]==='z',JSON.stringify(q));
  q=J(`const r0=getPoint(...${at(80,0,70,3,2)});cur.p=[80,0,70];cur.snap=9;toolPoint();render();${pick(20,0,70,-3,3)}return {p:r&&r.p,snap:r&&r.snap,src:TRK&&TRK.L&&TRK.L.map(l=>l.src)}`);
  chk('ilk noktanın tam üstü: yatay kutupsal × ilk noktadan dikey izleme = (20, 0, 70) birebir',q.p&&q.p[0]===20&&q.p[1]===0&&q.p[2]===70&&q.snap===10&&q.src.includes('ot')&&q.src.includes('pol'),JSON.stringify(q));
  q=J(`cur.p=getPoint(...${at(20,0,70,-3,3)}).p;cur.snap=10;toolPoint();const e=doc.entities.filter(x=>x.t==='line').pop();setTool(null);return {a:e&&e.p1,b:e&&e.p2}`);
  chk('çizgi (80,0,70) → (20,0,70) biter, yüzde kalır',q.b&&q.b[0]===20&&q.b[2]===70&&q.b[1]===0&&q.a[0]===80,JSON.stringify(q));
  /* B: alınan nokta (köşeye 0,4 sn bekleyince) yan yüzde izlenir: kutunun sağ yüzü x = 100 */
  q=J(`setTool('line');${pick(100,40,20)}cur.p=r.p;cur.snap=r.snap;cur.has=true;toolPoint();tool.pts[0]=[100,40,20];OTA.push({p:[100,0,60]});render();${pick(100,40,60,0,3).replace('const s','const s2').replace('const r','const r2').replace(/s\[/g,'s2[')}const out={wp:tool.wp&&tool.wp.n,p:r2&&r2.p,snap:r2&&r2.snap,src:TRK&&TRK.L&&TRK.L.map(l=>l.src)};setTool(null);OTA.length=0;return out;`);
  chk('sağ yüzde: alınan köşe (100,0,60) yatay izleme × yukarı kutupsal = (100, 40, 60) birebir',q.p&&q.p[0]===100&&q.p[1]===40&&q.p[2]===60&&q.snap===10&&q.src&&q.src.includes('ot'),JSON.stringify(q));
  /* C: eğik taslak (30° yatık düzlem) — kutupsal + kendi noktasından izleme, düzlemde kalır */
  q=J(`const c=Math.cos(Math.PI/6),s=Math.sin(Math.PI/6),k=skNew(skFrame([0,-s,c],[0,0,200]),{t:'xy'});setTool('line');const P=(a,b)=>[0,1,2].map(i=>k.o[i]+k.u[i]*a+k.v[i]*b);
    const A=P(10,10),B=P(60,10),C=P(60,40),D=P(10,40);const g=(X,dx,dy)=>{const o={x:0,y:0};toScr(X[0],X[1],X[2],o);return getPoint(o.x+dx,o.y+dy);};
    tool.point(A);tool.point(B);tool.point(C);render();const r=g(D,-3,3);const off=r&&r.p?(r.p[0]-k.o[0])*k.n[0]+(r.p[1]-k.o[1])*k.n[1]+(r.p[2]-k.o[2])*k.n[2]:9;const e=r&&r.p?Math.hypot(r.p[0]-D[0],r.p[1]-D[1],r.p[2]-D[2]):9;setTool(null);skExit();return {snap:r&&r.snap,off,e,src:TRK&&TRK.L&&TRK.L.map(l=>l.src),u:k.u,v:k.v}`);
  chk('eğik taslakta (10,40) noktası: iki izleme kesişimi, düzlemde, 1e-9 içinde',q.snap===10&&Math.abs(q.off)<1e-9&&q.e<1e-9,JSON.stringify(q));
  /* D: F11 kapalıyken kendi noktasından izleme yok, yalnız kutupsal */
  q=J(`S.otrack=false;setTool('line');${pick(20,0,30)}cur.p=r.p;cur.snap=r.snap;cur.has=true;toolPoint();${pick(80,0,30,2,0).replace('const s','const s2').replace('const r','const r2').replace(/s\[/g,'s2[')}cur.p=r2.p;toolPoint();tool.pts[0]=[20,0,30];tool.pts[1]=[80,0,30];${pick(80,0,70,3,2).replace('const s','const s3').replace('const r','const r3').replace(/s\[/g,'s3[')}cur.p=r3.p;toolPoint();render();const s4=${at(20,0,70,-3,3)};const r4=getPoint(s4[0],s4[1]);const out={snap:r4&&r4.snap,src:TRK&&TRK.L?TRK.L.map(l=>l.src):[]};setTool(null);S.otrack=true;return out;`);
  chk('F11 kapalı: ilk noktadan izleme çizgisi çıkmaz',!(q.src||[]).includes('ot'),JSON.stringify(q));
  /* düz çizim aynı kaldı (eski Uğur örneği) */
  ev(`(()=>{loadDoc(newDoc());addEnt({t:'point',p:[-400,-900,0]});addEnt({t:'point',p:[1400,400,0]});setView('top');zoomFit(false);render();})()`);await wait(400);
  q=J(`setTool('line');tool.point([0,0,0]);tool.point([1000,0,0]);tool.point([1000,-500,0]);render();const s=${at(0,-500,0,3,4)};const r=getPoint(s[0],s[1]);setTool(null);return {p:r&&r.p,snap:r&&r.snap}`);
  chk('düz çizimde eski örnek: (0, −500) birebir',q.p&&q.p[0]===0&&q.p[1]===-500&&q.snap===10,JSON.stringify(q));
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`),JSON.stringify(J(`return (window.__errs||[]).slice(0,3)`)));
  log(`SONUÇ: ${ok}/${n}`);}
