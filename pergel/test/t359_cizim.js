/* 1. grup çizim araçları: daire (2 nokta, 3 nokta, merkez-çap, teğet-teğet-yarıçap), yay (başlangıç-merkez-bitiş/açı, başlangıç-bitiş-yarıçap, devam), seçenek düğmeleri ve yazarak seçme; değerler elle hesapla */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;delete S.tmode;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  const last=()=>J(`const e=doc.entities[doc.entities.length-1];return e?{t:e.t,c:e.c,r:e.r,a1:e.a1,a2:e.a2,p1:e.p1,p2:e.p2}:null`);
  const run=(m,cmds)=>{ev(`(()=>{setTool('${m[0]}');tool.setOpt('${m[1]}');${cmds}})()`);};
  /* daire */
  run(['circle','2p'],`tool.point([0,0,0]);tool.point([10,0,0]);`);let e=last();chk('daire 2 nokta: merkez (5,0) r 5',e.t==='circle'&&near(e.c[0],5)&&near(e.c[1],0)&&near(e.r,5),JSON.stringify(e));
  run(['circle','3p'],`tool.point([0,0,0]);tool.point([10,0,0]);tool.point([5,5,0]);`);e=last();chk('daire 3 nokta: merkez (5,0) r 5',near(e.c[0],5,1e-9)&&near(e.c[1],0,1e-9)&&near(e.r,5,1e-9),JSON.stringify(e));
  run(['circle','3p'],`tool.point([1,2,0]);tool.point([7,-3,0]);tool.point([4,9,0]);`);e=last();{const d=q=>Math.hypot(q[0]-e.c[0],q[1]-e.c[1]);chk('daire 3 nokta (genel): üç nokta da üstünde',[[1,2],[7,-3],[4,9]].every(q=>near(d(q),e.r,1e-9)));}
  run(['circle','cd'],`tool.point([3,3,0]);tool.number(8);`);e=last();chk('daire merkez-çap: çap 8 → r 4',near(e.r,4)&&near(e.c[0],3));
  /* teğet-teğet-yarıçap */
  const ttr=(g1,g2,r)=>J(`const a=${JSON.stringify(g1)},b=${JSON.stringify(g2)};return tanCircle(a,b,${r});`);
  let X=ttr({k:'L',a:[0,0],b:[20,0],p:[3,0]},{k:'L',a:[0,0],b:[0,20],p:[0,3]},2);chk('teğet: iki dik çizgi, r 2 → merkez (2,2)',near(X[0],2)&&near(X[1],2),JSON.stringify(X));
  X=ttr({k:'L',a:[0,0],b:[20,0],p:[6,0]},{k:'C',c:[10,5],r:3,p:[7.5,3.5]},2);chk('teğet: çizgi + daire, r 2 → (6,2)',near(X[0],6,1e-9)&&near(X[1],2,1e-9),JSON.stringify(X));
  X=ttr({k:'C',c:[0,0],r:3,p:[3,0]},{k:'C',c:[10,0],r:3,p:[7,0]},2);chk('teğet: iki daire arası, r 2 → (5,0)',near(X[0],5,1e-7)&&near(Math.abs(X[1]),0,1e-6),JSON.stringify(X));
  X=ttr({k:'L',a:[0,0],b:[20,0],p:[3,0]},{k:'L',a:[0,0],b:[20,20],p:[3,3]},1);{const d1=Math.abs(X[1]),d2=Math.abs(X[0]-X[1])/Math.SQRT2;chk('teğet: 45° çizgiler, iki çizgiye uzaklık = r',near(d1,1,1e-9)&&near(d2,1,1e-9),JSON.stringify(X));}
  ev(`(()=>{setTool('circle');tool.setOpt('ttr');tool.tg=[tanGeo({t:'line',p1:[0,0,0],p2:[20,0,0]},[3,0,0]),tanGeo({t:'line',p1:[0,0,0],p2:[0,20,0]},[0,3,0])];tool.number(2);})()`);e=last();chk('teğet aracıyla daire çizilir',e.t==='circle'&&near(e.c[0],2)&&near(e.c[1],2)&&near(e.r,2),JSON.stringify(e));
  /* yay */
  run(['arc','sce'],`tool.point([10,0,0]);tool.point([0,0,0]);tool.point([0,10,0]);`);e=last();chk('yay başlangıç-merkez-bitiş: r 10, 0°→90°',e.t==='arc'&&near(e.r,10)&&near(e.a1,0)&&near(e.a2,90),JSON.stringify(e));
  run(['arc','sca'],`tool.point([10,0,0]);tool.point([0,0,0]);tool.number(-90);`);e=last();chk('yay başlangıç-merkez-açı −90: −90°→0°',near(e.a1,-90)&&near(e.a2,0),JSON.stringify(e));
  run(['arc','ser'],`tool.point([10,0,0]);tool.point([0,10,0]);tool.number(10);`);e=last();chk('yay başlangıç-bitiş-yarıçap 10: merkez (0,0) küçük yay',near(e.c[0],0,1e-9)&&near(e.c[1],0,1e-9)&&near(((e.a2-e.a1)%360+360)%360,90,1e-9),JSON.stringify(e));
  run(['arc','ser'],`tool.point([10,0,0]);tool.point([0,10,0]);tool.number(-10);`);e=last();chk('yarıçap −10: büyük yay 270°, merkez (10,10)',near(e.c[0],10,1e-9)&&near(e.c[1],10,1e-9)&&near(((e.a2-e.a1)%360+360)%360,270,1e-9),JSON.stringify(e));
  ev(`(()=>{setTool('line');tool.point([0,0,0]);tool.point([10,0,0]);setTool(null);})()`);run(['arc','dv'],`tool.point([10,10,0]);`);e=last();chk('yay devam: çizgi ucundan teğet yarım daire, merkez (10,5) r 5',near(e.c[0],10,1e-9)&&near(e.c[1],5,1e-9)&&near(e.r,5,1e-9)&&near(e.a1,-90,1e-9)&&near(e.a2,90,1e-9),JSON.stringify(e));
  run(['arc','dv'],`tool.point([5,15,0]);`);e=last();{const s=Math.hypot(10-e.c[0],10-e.c[1]),t=Math.hypot(5-e.c[0],15-e.c[1]);chk('ikinci devam: önceki yayın ucundan teğet (merkez x = 10, iki uç üstünde)',near(e.c[0],10,1e-9)&&near(s,e.r,1e-9)&&near(t,e.r,1e-9),JSON.stringify(e));}
  run(['arc','3p'],`tool.point([0,0,0]);tool.point([5,5,0]);tool.point([10,0,0]);`);e=last();chk('yay 3 nokta yine çalışır',near(e.c[0],5)&&near(e.r,5));
  /* seçenek düğmesi ve yazarak */
  ev(`setTool('circle')`);await wait(150);const ch=J(`return [...document.querySelectorAll('#hint .topt button')].map(b=>[b.dataset.topt,b.getAttribute('aria-pressed')])`);chk('ipucu kutusunda 6 yol düğmesi (teğet-teğet-teğet dahil), son seçilen basılı',ch.length===6&&ch.find(q=>q[1]==='true')[0]==='ttr',JSON.stringify(ch));
  ev(`document.querySelector('#hint .topt [data-topt="3p"]').click()`);await wait(100);chk('düğmeye basınca yol değişir',ev(`tool.mode`)==='3p'&&/3 nokta/.test(ev(`document.getElementById('prompt').textContent`)));
  ev(`submitCmd('2p')`);await wait(100);chk('alttaki satıra "2p" yazınca 2 nokta',ev(`tool.mode`)==='2p');
  ev(`submitCmd('teğet')`);await wait(100);chk('"teğet" yazınca teğet-teğet-yarıçap',ev(`tool.mode`)==='ttr');
  ev(`(()=>{S.hints=false;uiHint();})()`);await wait(50);chk('ipuçları kapalıyken de yol düğmeleri görünür',J(`return document.getElementById('hint').classList.contains('on')&&document.querySelectorAll('#hint .topt button').length===6`));ev(`(()=>{S.hints=true;setTool(null);})()`);
  ev(`(()=>{undo();})()`);await wait(100);chk('geri al çalışır',ev(`doc.entities.length`)>0);
  /* boy değiştir */
  const mk=o=>J(`const e=addEnt(${JSON.stringify(o)});return e.id`);
  const G=id=>J(`const e=byId(${id});return e?{p1:e.p1,p2:e.p2,a1:e.a1,a2:e.a2,r:e.r,pts:e.pts}:null`);
  let id=mk({t:'line',p1:[0,0,0],p2:[30,40,0]});
  ev(`(()=>{const e=byId(${id});lenApply(e,[30,40],{d:10});})()`);e=G(id);chk('boy değiştir fark 10: 50 → 60, doğrultu korunur',near(e.p2[0],36,1e-9)&&near(e.p2[1],48,1e-9),JSON.stringify(e.p2));
  ev(`(()=>{const e=byId(${id});lenApply(e,[0,0],{pc:50});})()`);e=G(id);chk('yüzde 50, başlangıç ucunda: uzunluk 30',near(Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1]),30,1e-9)&&near(e.p2[0],36,1e-9),JSON.stringify(e));
  ev(`(()=>{const e=byId(${id});lenApply(e,[36,48],{tot:100});})()`);e=G(id);chk('toplam 100',near(Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1]),100,1e-9));
  chk('fazla kısaltma reddedilir',J(`return lenApply(byId(${id}),[0,0],{d:-200})`)===false);
  id=mk({t:'arc',c:[0,0,0],r:10,a1:0,a2:90});ev(`lenApply(byId(${id}),[0,10],{d:Math.PI*10/2})`);e=G(id);chk('yay fark π·r/2: 90° → 180°',near(e.a1,0)&&near(e.a2,180,1e-9),JSON.stringify(e));
  ev(`lenApply(byId(${id}),[10,0],{tot:Math.PI*10})`);e=G(id);chk('yay toplam π·r (başlangıç ucunda): açıklık 180°',near(((e.a2-e.a1)%360+360)%360,180,1e-9)&&near(e.a2,180,1e-9));
  id=mk({t:'poly',pts:[[0,0,0],[10,0,0],[10,10,0]]});ev(`lenApply(byId(${id}),[10,10],{tot:25})`);e=G(id);chk('çoklu çizgi toplam 25: uç parça 15',near(e.pts[2][1],15,1e-9));
  chk('sürükle: çizgide izdüşüm boyu',near(J(`return lenDyn({t:'line',p1:[0,0,0],p2:[10,0,0]},[10,0],[17,5,0])`),17,1e-9));
  /* eşit böl / aralıkla böl */
  const DP=(o,q)=>J(`return divPts(${JSON.stringify(o)},${JSON.stringify(q)})`);
  let P=DP({t:'line',p1:[0,0,0],p2:[10,0,0]},{n:4});chk('çizgi 4 parça: 3 nokta 2,5 / 5 / 7,5',P.length===3&&near(P[0][0],2.5)&&near(P[2][0],7.5));
  P=DP({t:'circle',c:[0,0,0],r:5},{n:4});chk('daire 4 parça: 4 nokta, ilki 0°',P.length===4&&near(P[0][0],5)&&near(P[1][1],5,1e-9),JSON.stringify(P));
  P=DP({t:'poly',pts:[[0,0,0],[10,0,0],[10,10,0]]},{n:4});chk('çoklu çizgi 20 boy, 4 parça: köşe (10,0) ve (10,5)',P.length===3&&near(P[1][0],10)&&near(P[1][1],0,1e-9)&&near(P[2][1],5,1e-9));
  P=DP({t:'line',p1:[0,0,0],p2:[10,0,0]},{d:3,q:[0,0]});chk('aralık 3: 3 / 6 / 9',P.length===3&&near(P[2][0],9));
  P=DP({t:'line',p1:[0,0,0],p2:[10,0,0]},{d:3,q:[10,0]});chk('öbür uçtan: 7 / 4 / 1',P.length===3&&near(P[0][0],7)&&near(P[2][0],1));
  P=DP({t:'line',p1:[0,0,0],p2:[9,0,0]},{d:3,q:[0,0]});chk('tam katta uç noktası konmaz: 2 nokta',P.length===2);
  P=DP({t:'arc',c:[0,0,0],r:10,a1:0,a2:90},{n:3});chk('yay 3 parça: 30° ve 60°',P.length===2&&near(P[0][0],10*Math.cos(Math.PI/6),1e-9));
  const n0=J(`return doc.entities.filter(e=>e.t==='point').length`);id=mk({t:'line',p1:[0,20,0],p2:[12,20,0]});
  ev(`(()=>{setTool('divide');S.divV.n=3;const e=byId(${id}),pk=pickAt;pickAt=()=>e.id;try{tool.point([6,20,0]);}finally{pickAt=pk;}setTool(null);})()`);
  const pts=J(`return doc.entities.filter(e=>e.t==='point').slice(-2).map(e=>[e.p,e.name])`);chk('Eşit böl aracı: 2 nokta, adları sıralı',J(`return doc.entities.filter(e=>e.t==='point').length`)===n0+2&&near(pts[0][0][0],4)&&near(pts[1][0][0],8)&&(+pts[1][1])===(+pts[0][1])+1,JSON.stringify(pts));
  /* döndürme referansı */
  id=mk({t:'line',p1:[0,0,0],p2:[10,0,0]});ev(`(()=>{sel=new Set([${id}]);setTool('rotate');tool.setOpt('ref');tool.point([0,0,0]);tool.point([0,0,0]);tool.point([10,0,0]);tool.number(30);})()`);e=G(id);
  chk('döndür referans 0° → 30°: uç (8,66; 5)',near(e.p2[0],10*Math.cos(Math.PI/6),1e-9)&&near(e.p2[1],5,1e-9),JSON.stringify(e.p2));
  ev(`(()=>{sel=new Set([${id}]);setTool('rotate');tool.setOpt('ref');tool.point([0,0,0]);tool.number(30);tool.point([0,10,0]);})()`);e=G(id);chk('referans yazarak 30, yeni açı tıkla 90°: çizgi dik',near(e.p2[0],0,1e-9)&&near(e.p2[1],10,1e-9),JSON.stringify(e.p2));
  /* ölçüler */
  const DG=o=>J(`const g=dimGeom(${JSON.stringify(o)});return {txt:g.txt&&g.txt.text,n:g.segs.length}`);
  let d=DG({t:'dim',k:'arcl',c:[0,0,0],r:10,a1:0,a2:90,rr:12,h:1});chk('yay boyu ölçüsü: 10·π/2 = 15,71',d.txt==='15.71'&&d.n>10,JSON.stringify(d));
  d=DG({t:'dim',k:'ord',ax:'x',c:[35,12,0],d:[37,30,0],h:1});chk('koordinat X: 35',d.txt==='35',JSON.stringify(d));
  d=DG({t:'dim',k:'ord',ax:'y',c:[35,-12,0],d:[50,-14,0],h:1});chk('koordinat Y: |−12| = 12',d.txt==='12',JSON.stringify(d));
  id=mk({t:'arc',c:[100,0,0],r:10,a1:0,a2:90});ev(`(()=>{setTool('dimarc');const pk=pickAt;pickAt=()=>${id};try{tool.point([100,10,0]);}finally{pickAt=pk;}tool.point([100,15,0]);setTool(null);})()`);
  e=J(`const e=doc.entities[doc.entities.length-1];return {k:e.k,rr:e.rr,lc:e.lc}`);chk('Yay boyu aracı: ölçü yaya bağlı, rr 15',e.k==='arcl'&&near(e.rr,15,1e-9)&&e.lc===id);
  ev(`(()=>{const a=byId(${id});a.a2=180;touch(a);dimSync();})()`);chk('yay uzayınca ölçü izler: 10π = 31,42',J(`const e=doc.entities[doc.entities.length-1];return dimGeom(e).txt.text`)==='31.42');
  ev(`(()=>{const e=doc.entities[doc.entities.length-1];xfEnt(e,{k:'m',d:[5,5,0]});})()`);chk('yay boyu ölçüsü taşınır',J(`const e=doc.entities[doc.entities.length-1];return e.c[0]===105&&e.c[1]===5`));
  ev(`(()=>{setTool('dimbase');tool.point([0,0,0]);tool.point([10,0,0]);tool.point([5,-5,0]);tool.point([20,0,0]);tool.point([30,0,0]);setTool(null);})()`);
  const B=J(`return doc.entities.slice(-3).map(e=>({a:e.a,b:e.b,d:e.d,ax:e.ax}))`);const sp=J(`return S.dimBsp>0?S.dimBsp:dimHNow()*1.5`);
  chk('taban çizgisi: 3 ölçü aynı başlangıçtan, aralık dışarı',B.every(q=>q.a[0]===0&&q.ax==='h')&&near(B[1].d[1],-5-sp,1e-9)&&near(B[2].d[1],-5-2*sp,1e-9)&&B[2].b[0]===30,JSON.stringify(B));
  ev(`(()=>{setTool('dimord');tool.setOpt('auto');tool.point([40,10,0]);tool.point([42,25,0]);setTool(null);})()`);chk('koordinat ölçüsü kendiliğinden: düşey kılavuz → X',J(`const e=doc.entities[doc.entities.length-1];return e.k==='ord'&&e.ax==='x'`));
  /* akıllı ölçü */
  id=mk({t:'line',p1:[0,50,0],p2:[20,50,0]});ev(`(()=>{setTool('dimak');const pk=pickAt;pickAt=()=>${id};try{tool.point([10,50,0]);}finally{pickAt=pk;}pickAt=()=>null;try{tool.point([10,55,0]);}finally{pickAt=pk;}setTool(null);})()`);
  e=J(`const e=doc.entities[doc.entities.length-1];return {k:e.k,ax:e.ax,t:dimGeom(e).txt.text}`);chk('akıllı ölçü çizgide: yatay boy 20',e.k==='lin'&&e.ax==='h'&&e.t==='20',JSON.stringify(e));
  const c1=mk({t:'circle',c:[60,60,0],r:4});ev(`(()=>{setTool('dimak');const pk=pickAt;pickAt=()=>${c1};try{tool.point([64,60,0]);tool.point([70,62,0]);}finally{pickAt=pk;}setTool(null);})()`);
  e=J(`const e=doc.entities[doc.entities.length-1];return {k:e.k,t:dimGeom(e).txt.text}`);chk('akıllı ölçü dairede: çap Ø8',e.k==='dia'&&e.t==='Ø8',JSON.stringify(e));
  const l1=mk({t:'line',p1:[0,100,0],p2:[20,100,0]}),l2=mk({t:'line',p1:[0,100,0],p2:[10,110,0]});
  ev(`(()=>{setTool('dimak');const pk=pickAt;try{pickAt=()=>${l1};tool.point([15,100,0]);pickAt=()=>${l2};tool.point([5,105,0]);pickAt=()=>null;tool.point([8,103,0]);}finally{pickAt=pk;}setTool(null);})()`);
  e=J(`const e=doc.entities[doc.entities.length-1];return {k:e.k,t:dimGeom(e).txt.text}`);chk('akıllı ölçü iki çizgide: açı 45°',e.k==='ang'&&e.t==='45°',JSON.stringify(e));
  /* hızlı ölçü */
  const r1=mk({t:'poly',closed:true,pts:[[0,200,0],[10,200,0],[10,205,0],[25,205,0],[25,210,0],[0,210,0]]});
  ev(`(()=>{sel=new Set([${r1}]);setTool('qdim');tool.setOpt('zc');tool.point([12,195,0]);})()`);
  const Q=J(`return doc.entities.filter(e=>e.t==='dim'&&e.k==='lin'&&e.a[1]>=199&&e.ax==='h').map(e=>dimGeom(e).txt.text)`);chk('hızlı ölçü zincir: 10 + 15 = 25 (ayrı x değerleri 0,10,25)',Q.join(',')==='10,15',JSON.stringify(Q));
  ev(`(()=>{sel=new Set([${r1}]);setTool('qdim');tool.setOpt('tb');tool.point([30,205,0]);})()`);
  const Q2=J(`return doc.entities.filter(e=>e.t==='dim'&&e.k==='lin'&&e.ax==='v'&&e.a[1]>=199).map(e=>dimGeom(e).txt.text)`);chk('hızlı ölçü taban, düşey: 5 ve 10',Q2.join(',')==='5,10',JSON.stringify(Q2));
  log(`SONUÇ: ${ok}/${n}`);}
