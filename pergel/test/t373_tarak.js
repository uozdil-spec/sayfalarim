/* eğrilik tarağı: daire, elips, yaylı çoklu çizgi, Bezier, oransal NURBS (çeyrek daire), noktalardan geçen eğri (açık + kapalı periyodik) — kesin formülle */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,240));n++;return {ok:false,m:'hata'};}};const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  /* daire r 10 */
  let q=J(`const e=addEnt({t:'circle',c:[0,0,0],r:10,l:1});const R=curvComb(e,40,1);const d=R.teeth.map(([A,B])=>[Math.hypot(A[0],A[1]),Math.hypot(B[0],B[1])]);return {k0:R.k0,k1:R.k1,n:R.teeth.length,d0:Math.min(...d.map(x=>x[0])),d1:Math.min(...d.map(x=>x[1])),d2:Math.max(...d.map(x=>x[1]))}`);
  chk('daire: eğrilik her yerde 1/10',rel(q.k0,.1)&&rel(q.k1,.1),JSON.stringify(q));
  chk('daire: dişler dışa, hepsi eşit (uç yarıçapı 10 + %20·20√2 sınırında)',q.n>=40&&rel(q.d0,10)&&rel(q.d1,q.d2,1e-9)&&q.d1>10,q.d1);
  /* elips 20 × 10: en büyük rx/ry² = 0,2, en küçük ry/rx² = 0,025 */
  q=J(`const e=addEnt({t:'ellipse',c:[0,0,0],rx:20,ry:10,l:1});const R=curvComb(e,60,1);return {k0:R.k0,k1:R.k1}`);
  chk('elips: en büyük eğrilik rx/ry² = 0,2, en küçük ry/rx² = 0,025',rel(q.k1,.2)&&rel(q.k0,.025),JSON.stringify(q));
  /* yaylı çoklu çizgi: çizgi + çeyrek yay r 10 (teğet) → birleşimde eğrilik 0 → 0,1 sıçrar */
  q=J(`const e={t:'poly',l:1,closed:false};bgSet(e,[[0,0,0],[10,0,0],[20,10,0]],[0,Math.tan(PI/8)]);addEnt(e);const R=curvComb(e,40,1);return {ok:bgOk(e),k0:R.k0,k1:R.k1,j:R.jumps,np:R.np}`.replace(/PI/g,'Math.PI'));
  chk('yaylı çoklu çizgi: 2 parça, yayda eğrilik 1/10',q.ok&&q.np===2&&rel(q.k1,.1)&&q.k0===0,JSON.stringify(q));
  chk('birleşim: teğet sürer ama eğrilik 0 → 0,1 sıçrar',q.j&&q.j.length===1&&q.j[0].g1&&q.j[0].ka===0&&rel(q.j[0].kb,.1),JSON.stringify(q.j));
  /* Bezier (0,0)(1,1)(2,1)(3,0): t = 0'da k = |B′×B″|/|B′|³ = 18/(3√2)³ */
  q=J(`const B=[[0,0,0],[1,1,0],[2,1,0],[3,0,0]],e=addEnt({t:'poly',l:1,closed:false,bz:B,pts:bzPts(B)});const P=curvPieces(e).P[0],a=curvAt(P.f(0)),m=curvAt(P.f(.5));return {ok:bzOk(e),k:a.k,km:m.k,ref:bzCurv(B,0)}`);
  chk('Bezier: t = 0 eğriliği 18/(3√2)³ (mevcut bzCurv ile de aynı)',q.ok&&rel(q.k,18/Math.pow(3*Math.SQRT2,3))&&rel(Math.abs(q.ref),q.k),JSON.stringify(q));
  chk('Bezier: ortada B′ = (3,0), B″ = (0,−6) → k = 18/27',rel(q.km,18/27),q.km);
  /* oransal NURBS çeyrek daire: k = 1/10 her yerde, iç nokta (u = .5) yarıçapta */
  q=J(`const s=Math.SQRT1_2,nb={deg:2,cp:[[10,0,0],[10,10,0],[0,10,0]],kn:[0,0,0,1,1,1],w:[1,s,1]},N={deg:2,U:nb.kn,Q:nb.cp,W:nb.w},pts=[];for(let i=0;i<=32;i++)pts.push(nbDers(N,Math.min(i/32,1-1e-12))[0]);const e=addEnt({t:'poly',l:1,closed:false,nb,pts});const R=curvComb(e,40,1);const c=nbDers(N,.5)[0];return {ok:nbOk(e),k0:R.k0,k1:R.k1,r:Math.hypot(c[0],c[1])}`);
  chk('oransal NURBS çeyrek daire: eğrilik her yerde 1/10, nokta yarıçapta',q.ok&&rel(q.k0,.1)&&rel(q.k1,.1)&&rel(q.r,10),JSON.stringify(q));
  /* noktalardan geçen eğri: OCC'nin kendi eğrisi (açık ve kapalı/periyodik) — konum OCC ile birebir, eğrilik bağımsız sonlu farkla 1e-5 */
  for(const cl of [false,true]){q=J(`const F=[[0,0,0],[10,0,0],[12,8,0],[3,10,0],[-2,5,0]],e=addEnt({t:'poly',l:1,closed:${cl},fit:F,pts:splPts(F,${cl})});const E=OK.interpolatePoints(F.map(V3),${cl}),N=occNbOf(E),pr=OK.curveParameters(E);if(!N)return {ok:false,fit:fitOk(e)};let ep=0,ek=0;
      for(let i=1;i<10;i++){const u=pr.first+(pr.last-pr.first)*i/10,o=A3(OK.curvePointAtParam(E,u)),D=nbDers(N,N.map?N.map(u):u),c=D[0];ep=Math.max(ep,Math.hypot(o[0]-c[0],o[1]-c[1]));
        const h=1e-4*(pr.last-pr.first),P=x=>A3(OK.curvePointAtParam(E,x)),a=P(u-h),b=P(u+h),d1=[(b[0]-a[0])/(2*h),(b[1]-a[1])/(2*h),0],d2=[(b[0]-2*o[0]+a[0])/(h*h),(b[1]-2*o[1]+a[1])/(h*h),0],kf=Math.abs(d1[0]*d2[1]-d1[1]*d2[0])/Math.pow(Math.hypot(d1[0],d1[1]),3);ek=Math.max(ek,Math.abs(curvAt(D).k-kf)/kf);}
      const R=curvComb(e,40,1);return {ok:true,fit:fitOk(e),ep,ek,per:!!N.per,nt:R.teeth.length,nI:R.nI}`);
    chk((cl?'kapalı (periyodik)':'açık')+' noktalardan geçen eğri: kutuplar OCC noktasıyla birebir, eğrilik sonlu farkla aynı',q.ok&&q.fit&&q.ep<1e-9&&q.ek<1e-5&&q.per===cl,JSON.stringify(q));}
  /* çizgi: diş yok; helis: açıklama */
  q=J(`const a=curvComb(addEnt({t:'line',p1:[0,0,0],p2:[5,5,0],l:1}),20,1),h=curvComb({t:'poly',hx:{c:[0,0,0],r1:5,r2:5,h:10,n:3,a0:0,lh:false},pts:[[5,0,0],[0,5,1]]},20,1);return {n:a.teeth.length,k:a.k1}`);
  chk('çizgide eğrilik 0, diş yok',q.n===0&&q.k===0,JSON.stringify(q));
  /* araçla: tarak analiz katmanında, kaydedilmez, başka araçta kalkar */
  q=J(`const e=doc.entities.find(x=>x.t==='ellipse');setTool('curvan');tool.comb(e,true);const nA=doc.entities.filter(x=>x.anl).length,p=tool.panel().map(x=>x.k);const d=JSON.parse(JSON.stringify(doc));const sv=d.entities.filter(x=>x.anl).length;setTool('line');const nB=doc.entities.filter(x=>x.anl).length;setTool(null);return {nA,nB,p,sv}`);
  chk('tarak çiziliyor, yan kutu sıklık + ölçek, başka araçta kalkıyor',q.nA>40&&q.nB===0&&JSON.stringify(q.p)==='["n","s"]',JSON.stringify(q));
  q=J(`const e=doc.entities.find(x=>x.t==='ellipse');setTool('curvan');tool.comb(e);const t=document.querySelector('#modal')?document.querySelector('#modal').innerText:'';closeModal(false);setTool(null);return {a:/0,2|0.2/.test(t),b:/Dönüm/.test(t)}`);
  chk('pencere: en büyük eğrilik ve dönüm noktası satırı',q.a&&q.b,JSON.stringify(q));
  ev(`S.lang='en';buildStatic();`);await wait(200);q=J(`const e=doc.entities.find(x=>x.t==='ellipse');setTool('curvan');tool.comb(e);const t=document.querySelector('#modal')?document.querySelector('#modal').innerText:'';closeModal(false);setTool(null);return {a:/Inflections/.test(t),tr:/[ğışçöüİ]/.test(t)}`);chk('EN pencere, Türkçe harf yok',q.a&&!q.tr,JSON.stringify(q));ev(`S.lang='tr';buildStatic();`);await wait(200);
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`),J(`return (window.__errs||[]).slice(0,3)`));
  log(`SONUÇ: ${ok}/${n}`);}
