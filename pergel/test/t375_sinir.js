/* Sınır (AutoCAD BOUNDARY): kesişen çizgiler, ada, yay + çizgi, iki dairenin ortak bölgesi, üst üste çizgi, sarkan çizgi, yaylı çoklu çizgi — alanlar formülle */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,240));n++;return {};}};const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.elev=0;delete S.bdI;
    const Ln=(a,b)=>addEnt({t:'line',p1:[a[0],a[1],0],p2:[b[0],b[1],0],l:1});
    /* dikdörtgen: taşan çizgiler, içinde daire (ada), sağ kenara değen sarkan çizgi */
    Ln([-5,0],[105,0]);Ln([100,-5],[100,65]);Ln([105,60],[-5,60]);Ln([0,65],[0,-5]);addEnt({t:'circle',c:[50,30,0],r:10,l:1});Ln([100,10],[80,10]);
    /* yarım daire: yay + çap */
    addEnt({t:'arc',c:[0,200,0],r:50,a1:0,a2:180,l:1});Ln([-50,200],[50,200]);
    /* alt kenarı iki üst üste çizgi olan dikdörtgen */
    Ln([200,0],[270,0]);Ln([250,0],[300,0]);Ln([300,0],[300,60]);Ln([300,60],[200,60]);Ln([200,60],[200,0]);
    /* iki dairenin ortak bölgesi */
    addEnt({t:'circle',c:[400,0,0],r:10,l:1});addEnt({t:'circle',c:[410,0,0],r:10,l:1});
    /* yaylı kapalı çoklu çizgi (oluk) */
    const e={t:'poly',l:1,closed:true};bgSet(e,[[500,0,0],[540,0,0],[540,20,0],[500,20,0]],[0,1,0,1]);addEnt(e);
    /* açık şekil */
    Ln([600,0],[650,0]);Ln([650,0],[650,40]);
    window.BD=(x,y)=>{const n0=doc.entities.length;setTool('boundary');tool.point([x,y,0]);setTool(null);const N=doc.entities.slice(n0);return {n:N.length,A:N.map(e=>bgOk(e)?Math.abs(bgQty(e).area):Math.abs(polyArea(e.pts))),bg:N.map(e=>bgOk(e)),qa:N.map(e=>!!e.qa),cl:N.map(e=>!!e.closed)};};
    zoomFit(false);})()`);await wait(500);
  let q=J(`return BD(20,40)`);
  chk('dikdörtgen + ada: 2 kapalı çoklu çizgi',q.n===2&&q.cl.every(x=>x),JSON.stringify(q));
  chk('dış sınır 100 × 60 = 6000 (taşan uçlar ve sarkan çizgi dışarıda)',q.A&&rel(Math.max(...q.A),6000),JSON.stringify(q.A));
  chk('ada daire π·10² yay olarak, kesin',q.A&&rel(Math.min(...q.A),PI*100)&&q.bg.some(x=>x),JSON.stringify(q.A));
  q=J(`S.bdI=false;const r=BD(20,40);delete S.bdI;return r`);chk('ada algılama kapalı: yalnız dış sınır',q.n===1&&rel(q.A[0],6000),JSON.stringify(q));
  q=J(`return BD(50,30)`);chk('dairenin içi: π·10²',q.n===1&&rel(q.A[0],PI*100),JSON.stringify(q));
  q=J(`return BD(0,220)`);chk('yay + çap: yarım daire π·50²/2',q.n===1&&rel(q.A[0],PI*2500/2)&&q.bg[0],JSON.stringify(q));
  q=J(`return BD(250,30)`);chk('üst üste iki çizgili kenar: 100 × 60 = 6000',q.n===1&&rel(q.A[0],6000),JSON.stringify(q));
  const lens=2*100*Math.acos(10/20)-5*Math.sqrt(400-100);
  q=J(`return BD(405,0)`);chk('iki dairenin ortak bölgesi 2r²acos(d/2r) − (d/2)√(4r² − d²)',q.n===1&&rel(q.A[0],lens),JSON.stringify(q)+' / '+lens);
  q=J(`return BD(396,0)`);chk('ortak bölgenin dışında kalan ay: πr² − ortak',q.n===1&&rel(q.A[0],PI*100-lens),JSON.stringify(q));
  q=J(`return BD(520,10)`);chk('yaylı oluk: 40·20 + π·10² kesin',q.n===1&&rel(q.A[0],800+PI*100),JSON.stringify(q));
  q=J(`const n0=doc.entities.length;setTool('boundary');tool.point([640,10,0]);setTool(null);return {n:doc.entities.length-n0}`);chk('kapalı olmayan yer: yeni nesne yok, uyarı',q.n===0,JSON.stringify(q));
  /* eğri: noktalardan geçen kapalı eğri → YAKLAŞIK işaretli */
  q=J(`const F=[[700,0,0],[760,0,0],[770,40,0],[720,60,0]];addEnt({t:'poly',l:1,closed:true,fit:F,pts:splPts(F,true)});return BD(735,25)`);chk('eğrinin içi: sınır kuruldu, YAKLAŞIK işaretli',q.n===1&&q.qa[0],JSON.stringify(q));
  /* geri al */
  q=J(`const n0=doc.entities.length;undo();return {d:n0-doc.entities.length}`);chk('geri al: son sınır kalkar',q.d===1,JSON.stringify(q));
  /* araç */
  chk('araç menüde, kartta, adlı',J(`return !!document.querySelector('[data-tool="boundary"]')&&!!HOWTO.boundary&&L('t_boundary')==='Sınır'`));
  ev(`S.lang='en';buildStatic();`);await wait(200);chk('EN ad',J(`return L('t_boundary')==='Boundary'`));ev(`S.lang='tr';buildStatic();`);await wait(200);
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`),JSON.stringify(J(`return (window.__errs||[]).slice(0,3)`)));
  log(`SONUÇ: ${ok}/${n}`);}
