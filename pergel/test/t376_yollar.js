/* daire teğet-teğet-teğet (Apollonius) ve yay yolları SCL, SEA, SED, CSE, CSA, CSL — elle formül */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,240));n++;return {};}};const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.elev=0;})()`);await wait(400);
  /* LLL: 30-40-50 üçgeninin iç teğet dairesi r = (30 + 40 − 50)/2 = 10, merkez (10,10) */
  let q=J(`const L=(a,b,p)=>tanGeo({t:'line',p1:a,p2:b},p);const r=tan3Circle([L([0,0,0],[30,0,0],[15,1]),L([0,0,0],[0,40,0],[1,20]),L([30,0,0],[0,40,0],[14,20])]);return r`);
  chk('üç doğru: iç teğet daire r 10, merkez (10, 10)',q&&rel(q.r,10)&&rel(q.c[0],10)&&rel(q.c[1],10),JSON.stringify(q));
  q=J(`const L=(a,b,p)=>tanGeo({t:'line',p1:a,p2:b},p);const r=tan3Circle([L([0,0,0],[30,0,0],[58,0]),L([0,0,0],[0,40,0],[0,58]),L([30,0,0],[0,40,0],[13,25])]);return r`);
  chk('üç doğru, dış tarafa tıklayınca dış teğet daire (yarıçap s = 60): r = Alan/(s − c) = 600/10 = 60',q&&rel(q.r,60),JSON.stringify(q));
  /* LLC: x = 0, y = 0 ve (50,50) r 10'a dıştan: a = (50√2 − 10)/(√2 + 1) */
  q=J(`const L=(a,b,p)=>tanGeo({t:'line',p1:a,p2:b},p);const r=tan3Circle([L([0,0,0],[100,0,0],[15,0]),L([0,0,0],[0,100,0],[0,15]),tanGeo({t:'circle',c:[50,50,0],r:10},[43,43])]);return r`);
  const a=(50*Math.SQRT2-10)/(Math.SQRT2+1);chk('iki doğru + daire: r = merkez koordinatı = (50√2 − 10)/(√2 + 1)',q&&rel(q.r,a)&&rel(q.c[0],a)&&rel(q.c[1],a),JSON.stringify(q)+' / '+a);
  /* CCC: kenarı 40 eşkenar üçgende üç r 10 daire, aradaki teğet daire r = 40/√3 − 10 */
  q=J(`const C=(x,y,p)=>tanGeo({t:'circle',c:[x,y,0],r:10},p),h=20*Math.sqrt(3);const r=tan3Circle([C(0,0,[8,5]),C(40,0,[32,5]),C(20,h,[20,h-10])]);return r`);
  chk('üç daire: aradaki daire r = 40/√3 − 10, merkez ağırlık merkezinde',q&&rel(q.r,40/Math.sqrt(3)-10)&&rel(q.c[0],20)&&rel(q.c[1],20*Math.sqrt(3)/3),JSON.stringify(q));
  /* araçla TTT */
  q=J(`const e1=addEnt({t:'line',p1:[0,0,0],p2:[30,0,0],l:1}),e2=addEnt({t:'line',p1:[0,0,0],p2:[0,40,0],l:1}),e3=addEnt({t:'line',p1:[30,0,0],p2:[0,40,0],l:1});setView('top');zoomFit(false);render();
    setTool('circle');tool.mode='ttt';const o={x:0,y:0};for(const P of [[15,0],[0,20],[15,20]]){toScr(P[0],P[1],0,o);cur.sx=o.x;cur.sy=o.y;tool.point([P[0],P[1],0]);}setTool(null);const c=doc.entities.filter(x=>x.t==='circle').pop();return c?{c:c.c,r:c.r}:null`);
  chk('araç: teğet-teğet-teğet yolu üç tıkla iç teğet daireyi kurar',q&&rel(q.r,10)&&rel(q.c[0],10)&&rel(q.c[1],10),JSON.stringify(q));
  /* yay yolları */
  const ARC=(m,pts,num)=>J(`setTool('arc');tool.mode='${m}';${pts.map(p=>`tool.point([${p}]);`).join('')}${num!=null?`tool.number(${num});`:''}setTool(null);const a=doc.entities.filter(x=>x.t==='arc').pop();return a?{c:a.c,r:a.r,a1:a.a1,a2:a.a2,id:a.id}:null`);
  const arcOk=(q,c,r,a1,a2)=>q&&rel(q.c[0],c[0])&&rel(q.c[1],c[1])&&rel(q.r,r)&&Math.abs(((q.a1-a1)%360+360)%360)<1e-7&&Math.abs(((q.a2-a2)%360+360)%360)<1e-7;
  q=ARC('scl',['10,0,0','0,0,0'],10);chk('başlangıç, merkez, kiriş 10 → 2·asin(10/20) = 60°',arcOk(q,[0,0],10,0,60),JSON.stringify(q));
  q=ARC('scl',['10,0,0','0,0,0'],-10);chk('eksi kiriş → büyük yay 300°',arcOk(q,[0,0],10,0,300),JSON.stringify(q));
  q=ARC('sea',['10,0,0','0,10,0'],90);chk('başlangıç, bitiş, açı 90° → merkez (0,0) r 10',arcOk(q,[0,0],10,0,90),JSON.stringify(q));
  q=ARC('sea',['10,0,0','0,10,0'],270);chk('açı 270° → merkez (10,10), büyük yay',q&&rel(q.c[0],10)&&rel(q.c[1],10)&&rel(q.r,10)&&Math.abs((((q.a2-q.a1)%360)+360)%360-270)<1e-7,JSON.stringify(q));
  q=ARC('sea',['10,0,0','0,10,0'],-90);chk('açı −90° → saat yönünde, merkez (10,10)',q&&rel(q.c[0],10)&&rel(q.c[1],10)&&Math.abs((((q.a2-q.a1)%360)+360)%360-90)<1e-7,JSON.stringify(q));
  q=ARC('sed',['10,0,0','0,10,0','10,5,0']);chk('başlangıç, bitiş, başlangıçta yukarı yön → merkez (0,0) r 10, 0°..90°',arcOk(q,[0,0],10,0,90),JSON.stringify(q));
  q=ARC('sed',['10,0,0','0,10,0'],90);chk('yön açısı yazınca da aynı',arcOk(q,[0,0],10,0,90),JSON.stringify(q));
  q=ARC('cse',['0,0,0','10,0,0','0,10,0']);chk('merkez, başlangıç, bitiş',arcOk(q,[0,0],10,0,90),JSON.stringify(q));
  q=ARC('csa',['0,0,0','10,0,0'],45);chk('merkez, başlangıç, açı 45°',arcOk(q,[0,0],10,0,45),JSON.stringify(q));
  q=ARC('csl',['0,0,0','10,0,0'],10);chk('merkez, başlangıç, kiriş 10 → 60°',arcOk(q,[0,0],10,0,60),JSON.stringify(q));
  q=J(`const n0=doc.entities.length;setTool('arc');tool.mode='scl';tool.point([10,0,0]);tool.point([0,0,0]);tool.number(30);setTool(null);return {d:doc.entities.length-n0}`);chk('çaptan uzun kiriş: yay yok, uyarı',q.d===0,JSON.stringify(q));
  q=J(`setTool('arc');const o=tool.optL.map(x=>x[0]);setTool(null);return o`);
  chk('yay yolları 11 (AutoCAD gibi)',Array.isArray(q)&&q.length===11,JSON.stringify(q));
  ev(`S.lang='en';buildStatic();`);await wait(200);q=J(`setTool('arc');const t=(document.getElementById('hint')||document.body).innerText;setTool(null);return {a:/Start, centre, length/.test(t),b:/[ğışçöüİ]/.test(t)}`);chk('EN: yeni yol adları ipucunda, Türkçe harf yok',q.a&&!q.b,JSON.stringify(q));ev(`S.lang='tr';buildStatic();`);await wait(200);
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`),JSON.stringify(J(`return (window.__errs||[]).slice(0,3)`)));
  log(`SONUÇ: ${ok}/${n}`);}
