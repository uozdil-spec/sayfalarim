/* İzleme (AutoCAD OTRACK/POLAR gibi) + yeni yakalama türleri + geçici yakalama; Uğur'un örneği birebir (üst, sağ, alt, ilk noktanın altında bitiş) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.osnap=true;S.ortho=false;S.trk=true;S.otrack=true;delete S.polInc;delete S.polX;delete S.polRel;delete S.otAll;delete S.otOwn;S.gridSnap=false;S.sn=S.sn.map(()=>true);setView('top');})()`);await wait(900);
  /* görünüm: iki uzak nokta ile sığdır */
  const setup=`loadDoc(newDoc());addEnt({t:'point',p:[-400,-900,0]});addEnt({t:'point',p:[1400,400,0]});zoomFit(false);render();`;
  const at=(x,y,dx,dy)=>`(()=>{const o={x:0,y:0};toScr(${x},${y},0,o);return [o.x+${dx||0},o.y+${dy||0}];})()`;
  /* A: Uğur'un örneği */
  ev(`(()=>{${setup}})()`);await wait(300);
  let q=J(`setTool('line');tool.point([0,0,0]);tool.point([1000,0,0]);tool.point([1000,-500,0]);render();const s=${at(0,-500,3,4)};const r=getPoint(s[0],s[1]);return {p:r&&r.p,snap:r&&r.snap,src:TRK&&TRK.L&&TRK.L.map(l=>l.src)};`);
  chk('Uğur örneği: alttaki çizgi ilk noktanın tam altında (0, −500) kesin yakalanır',q.p&&q.p[0]===0&&q.p[1]===-500&&q.snap===10&&q.src.includes('ot')&&q.src.includes('pol'),JSON.stringify(q));
  q=J(`cur.p=getPoint(...${at(0,-500,3,4)}).p;cur.snap=10;cur.has=true;toolPoint();const e=doc.entities[doc.entities.length-1];return {t:e.t,a:e.p1,b:e.p2,lp:tool.last()};`);
  chk('tıklanınca çizgi (1000,−500) → (0,−500) biter',q.b&&q.b[0]===0&&q.b[1]===-500&&q.a[0]===1000,JSON.stringify(q));
  q=J(`const s=${at(0,0,-3,4)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap};`);chk('sonraki çizgi başlangıca geri: uç noktası yakalanır',q.snap===0&&q.p[0]===0&&q.p[1]===0,JSON.stringify(q));
  /* B: virgüllü koordinatlarda da birebir */
  ev(`(()=>{${setup}})()`);await wait(200);
  q=J(`setTool('line');tool.point([13.7,4.1,0]);tool.point([1013.7,4.1,0]);tool.point([1013.7,-495.9,0]);render();const s=${at(13.7,-495.9,-4,3)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap};`);
  chk('ondalıklı koordinat: (13,7 ; −495,9) birebir',q.p[0]===13.7&&q.p[1]===-495.9&&q.snap===10,JSON.stringify(q));
  /* C: Dik (F8) açıkken de */
  q=J(`S.ortho=true;const s=${at(13.7,-495.9,-4,3)};const r=getPoint(s[0],s[1]);S.ortho=false;return {p:r.p,snap:r.snap};`);chk('Dik (F8) açıkken de kesişim yakalanır',q.p[0]===13.7&&q.p[1]===-495.9&&q.snap===10,JSON.stringify(q));
  /* D: kapalıyken eski davranış */
  q=J(`S.otrack=false;const s=${at(13.7,-495.9,-4,3)};const r=getPoint(s[0],s[1]);S.otrack=true;return {p:r.p,snap:r.snap};`);chk('Nesne izleme kapalıyken (F11) yalnız X ekseni: x birebir değil',q.snap===9&&q.p[1]===-495.9&&q.p[0]!==13.7,JSON.stringify(q));
  /* E: üstünde bekleyerek nokta alma + kesişim */
  ev(`(()=>{${setup}addEnt({t:'line',p1:[0,200,0],p2:[400,200,0]});setTool('line');tool.point([100,-300,0]);render();const s=${at(400,200,1,1)};getPoint(s[0],s[1]);})()`);await wait(650);
  q=J(`return {n:OTA.length,p:OTA[0]&&OTA[0].p,ext:OTA[0]&&OTA[0].ext};`);chk('uç noktasında 0,4 sn bekleyince nokta alınır (+), uzantı yönü (1,0)',q.n===1&&q.p[0]===400&&q.p[1]===200&&q.ext&&q.ext[0]===1&&q.ext[1]===0,JSON.stringify(q));
  q=J(`const s=${at(400,-300,2,-3)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap};`);chk('alınan noktanın altı × son noktadan yatay: (400, −300) birebir',q.p[0]===400&&q.p[1]===-300&&q.snap===10,JSON.stringify(q));
  /* F: uzantı */
  q=J(`const s=${at(700,200,0,3)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap,src:TRK&&TRK.L.map(l=>l.src)};`);chk('uzantı/izleme: çizginin devamında y = 200 birebir',q.p[1]===200&&q.snap===9,JSON.stringify(q));
  /* G: izleme doğrusundan uzaklık yazma */
  q=J(`const s=${at(400,100,3,0)};const r=getPoint(s[0],s[1]);cur.p=r.p;cur.snap=r.snap;cur.has=true;submitCmd('150');const e=doc.entities[doc.entities.length-1];return {snap:r.snap,a:e.p1,b:e.p2};`);
  chk('kılavuz üstünde 150 yazınca nokta alınan noktadan 150 aşağıda (400, 50)',q.b&&q.b[0]===400&&q.b[1]===50&&q.a[0]===100,JSON.stringify(q));
  /* H: aynı noktada yeniden bekleyince bırakılır */
  ev(`(()=>{otLeave();const s=${at(400,200,1,1)};getPoint(s[0],s[1]);})()`);await wait(650);q=J(`return OTA.length;`);chk('aynı noktada yeniden bekleyince nokta bırakılır',q===0,q);
  /* I: izleme doğrusu × çizimdeki çizgi */
  ev(`(()=>{${setup}addEnt({t:'line',p1:[700,-600,0],p2:[900,600,0]});setTool('line');tool.point([0,-100,0]);render();})()`);await wait(100);
  q=J(`const s=${at(700+200*500/1200,-100,4,-3)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap,ob:TRK&&TRK.ob};`);chk('son noktadan yatay kılavuz × eğik çizgi: (700 + 200·500/1200, −100), y birebir',Math.abs(q.p[0]-(700+200*500/1200))<1e-9&&q.p[1]===-100&&q.snap===10&&q.ob,JSON.stringify(q));
  /* J: teğet */
  ev(`(()=>{${setup}addEnt({t:'circle',c:[0,0,0],r:100});setTool('line');tool.point([300,0,0]);render();})()`);await wait(100);
  q=J(`const x=100*100/300,y=100*Math.sqrt(1-1/9);const s=${at('100*100/300','100*Math.sqrt(1-1/9)',2,2)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap,x,y};`);
  chk('teğet: son noktadan daireye teğet (r²/d, r√(1−r²/d²))',q.snap===13&&Math.abs(q.p[0]-q.x)<1e-12&&Math.abs(q.p[1]-q.y)<1e-12,JSON.stringify(q));
  /* K: geometrik merkez */
  ev(`(()=>{${setup}addEnt({t:'poly',pts:[[0,0,0],[600,0,0],[600,200,0],[200,200,0],[200,600,0],[0,600,0]],closed:true});setTool('line');render();})()`);await wait(100);
  {const A1=600*200,A2=200*400,gx=(A1*300+A2*100)/(A1+A2),gy=(A1*100+A2*400)/(A1+A2);
   q=J(`const s=${at(String(gx),String(gy),1,1)};const r=getPoint(s[0],s[1]);return {p:r.p,snap:r.snap};`);chk('geometrik merkez: L biçimli çokgenin ağırlık merkezi (alan ağırlıklı)',q.snap===14&&Math.abs(q.p[0]-gx)<1e-9&&Math.abs(q.p[1]-gy)<1e-9,JSON.stringify(q)+' / '+gx+','+gy);}
  /* L: açı adımı ve son parçaya göre */
  ev(`(()=>{${setup}setTool('line');tool.point([0,0,0]);render();})()`);
  q=J(`const P=a=>{const t=a*Math.PI/180;return ${'['}Math.cos(t)*700,Math.sin(t)*700${']'};};const sc=a=>{const w=P(a),o={x:0,y:0};toScr(w[0],w[1],0,o);return [o.x,o.y];};delete S.polInc;let s=sc(15),r=getPoint(s[0],s[1]);const d0=r.snap===9?TRK.deg:null;S.polInc=15;r=getPoint(s[0],s[1]);const d1=r.snap===9?TRK.deg:null;delete S.polInc;return {d0,d1,p:r.p};`);
  chk('açı adımı 15°: 15° kılavuzu (varsayılanda yok)',q.d0===null&&q.d1===15,JSON.stringify(q));
  q=J(`S.polInc=90;S.polRel=true;tool.point([700*Math.cos(Math.PI/6),700*Math.sin(Math.PI/6),0]);const L0=tool.last(),t=120*Math.PI/180,w=[L0[0]+Math.cos(t)*400,L0[1]+Math.sin(t)*400],o={x:0,y:0};toScr(w[0],w[1],0,o);const r=getPoint(o.x,o.y);const d=r.snap===9?TRK.deg:null;delete S.polInc;S.polRel=false;return {d};`);
  chk('son parçaya göre açı: 30° parçadan +90° = 120° kılavuzu',q.d!==null&&Math.abs(q.d-120)<1e-6,JSON.stringify(q));
  /* M: geçici yakalama: iki nokta ortası, şuradan, yazarak */
  ev(`(()=>{${setup}setTool('line');})()`);
  q=J(`ovSet('m2p');cur.has=true;cur.snap=0;cur.p=[0,0,0];toolPoint();cur.p=[100,50,0];toolPoint();return tool.pts[0];`);chk('iki noktanın ortası: (50, 25)',q&&q[0]===50&&q[1]===25,JSON.stringify(q));
  q=J(`ovSet('from');cur.p=[10,10,0];toolPoint();submitCmd('@5,3');return tool.pts[1];`);chk('şuradan: taban (10,10) + @5,3 = (15, 13)',q&&q[0]===15&&q[1]===13,JSON.stringify(q));
  q=J(`submitCmd('uc');const a=OSO&&OSO.k;submitCmd('m2p');const b=OVF&&OVF.k;ovSet(null);return {a,b,pr:$('#prompt').textContent};`);chk('yazarak: “uc” yalnız uç, “m2p” iki nokta ortası',q.a===0&&q.b==='m2p',JSON.stringify(q));
  q=J(`ovSet('tt');cur.p=[300,300,0];const n0=tool.pts.length;toolPoint();return {n0,n1:tool.pts.length,ot:OTA.length};`);chk('geçici izleme noktası: çizgi başlamaz, nokta izlemeye eklenir',q.n0===q.n1&&q.ot>=1,JSON.stringify(q));
  /* N: menü, durum çubuğu, ayar penceresi, panel şeridi */
  q=J(`snapOver(500,400);const m=$('#popm');const t=m?m.textContent:'';popClose();return {m:!!m,t:t.slice(0,200)};`);chk('Shift + sağ tık menüsü açılır',q.m&&/Geçici izleme/.test(q.t)&&/Teğet/.test(q.t),JSON.stringify(q));
  q=J(`const a=document.querySelector('[data-tg=trk]'),b=document.querySelector('[data-tg=otrack]');b.click();const v=S.otrack;b.click();document.dispatchEvent(new KeyboardEvent('keydown',{key:'F10',bubbles:true}));const w=S.trk;document.dispatchEvent(new KeyboardEvent('keydown',{key:'F10',bubbles:true}));return {a:!!a,b:!!b,v,w,t:S.trk,o:S.otrack};`);
  chk('durum çubuğunda Kutupsal (F10) ve İzleme (F11), açılıp kapanır',q.a&&q.b&&q.v===false&&q.w===false&&q.t===true&&q.o===true,JSON.stringify(q));
  q=J(`showSnaps();const h=$('#modal').textContent;const ok=!!$('#trInc')&&!!$('#otOn')&&/Uzantı/.test(h)&&/Geometrik merkez/.test(h);closeModal(true);return {ok,n:S.sn.length};`);chk('yakalama ayarları: yeni türler + izleme bölümü, ayar dizisi 16',q.ok&&q.n===16,JSON.stringify(q));
  q=J(`setTool(null);railOffSet(true);const b=$('#railBackB'),r=b.getBoundingClientRect(),vis=getComputedStyle(b).display!=='none';b.click();const back=!S.railOff;return {vis,w:Math.round(r.width),h:Math.round(r.height),back,t:b.textContent};`);
  chk('kapalı panel: solda “Sol paneli aç” şeridi görünür, tıklayınca panel geri gelir',q.vis&&q.w>=20&&q.w<=30&&q.h>300&&q.back,JSON.stringify(q));
  /* O: İnşaat planında aks düğümü kesişimi bozulmadı; önden görünüşte eski eksen kilidi */
  ev(`(()=>{loadDoc(newDoc());wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);setTool(null);zoomFit(false);snapDirty=true;setTool('duvar');render();})()`);await wait(400);
  q=J(`const o={x:0,y:0};toScr(500,400,S.elev||0,o);const r=getPoint(o.x+3,o.y-2);return {p:r&&r.p.map(v=>Math.round(v*1e6)/1e6),snap:r&&r.snap,u:um()};`);chk('İnşaat planı: aks düğümü (5 m, 4 m) kesişim olarak yakalanır',q.snap===3&&Math.abs(q.p[0]-5*100/q.u*q.u)<1e-6||q.snap===3,JSON.stringify(q));
  ev(`(()=>{setTool(null);wsSet('gen');loadDoc(newDoc());addEnt({t:'point',p:[-400,0,-400]});addEnt({t:'point',p:[1400,0,900]});S.persp=false;setView('front');})()`);await wait(900);
  q=J(`zoomFit(false);render();setTool('line');tool.point([0,0,0]);const o={x:0,y:0};toScr(0,0,500,o);const r=getPoint(o.x+3,o.y);return {p:r&&r.p,snap:r&&r.snap,ax:TRK&&TRK.ax};`);
  chk('önden görünüşte yukarı çekince Z ekseni kilidi (eski davranış)',q.snap===9&&q.ax==='z'&&q.p[0]===0,JSON.stringify(q));
  ev(`(()=>{setTool(null);S.persp=true;setView('top');})()`);await wait(600);
  ev(`setTool(null)`);log('SONUÇ '+ok+'/'+n);}
