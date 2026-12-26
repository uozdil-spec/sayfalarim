/* katı araçları 2. grup: hacimler formülle (OCC kesin) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,200));n++;return {ok:false,m:'hata'};}};const rel=(a,b,t=1e-6)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  const vol=id=>J(`const e=byId(${id});return e?OK.getVolume(occShape(e)):null`);const add=o=>J(`return addEnt(${JSON.stringify(o)}).id`);
  const ent=code=>J(`const h=(()=>{${code}})();const e=occEnt(h,doc.active);return e?addEnt(e).id:null`);
  /* 1 değişken yuvarlatma: kutunun düşey kenarı r1=1, r2=3 → hacim kaybı ∫(1−π/4)r² dz, r doğrusal: (1−π/4)·h·(r1²+r1r2+r2²)/3 */
  let b=add({t:'box',p:[0,0,0],sx:20,sy:20,sz:10});
  let r=J(`const e=byId(${b}),h=occShape(e),E=OK.getSubShapes(h,'edge');let ei=-1;E.forEach((ed,i)=>{const p=OK.curveParameters(ed),a=A3(OK.curvePointAtParam(ed,p.first)),c=A3(OK.curvePointAtParam(ed,p.last));if(Math.abs(a[0]-10)<1e-6&&Math.abs(a[1]-10)<1e-6&&Math.abs(c[0]-10)<1e-6&&Math.abs(c[1]-10)<1e-6&&Math.abs(a[2]-c[2])>1)ei=i;});
    const p=OK.curveParameters(E[ei]),z0=A3(OK.curvePointAtParam(E[ei],p.first))[2];const q=vfilletEdge(e,ei,1,3);if(!q.ok)return {ok:false,m:q.msg};const V0=OK.getVolume(h);pushUndo();const a=solReplace(e,q.h);return {ok:true,dv:V0-OK.getVolume(occShape(a)),z0}`);
  chk('değişken yuvarlatma yapıldı',r.ok,r.m);if(r.ok){const exp=(1-Math.PI/4)*10*(1+3+9)/3;chk('kayıp hacim, dik kesit formülü (1−π/4)·h·(r1²+r1r2+r2²)/3 = '+exp.toFixed(5)+' ile %3 içinde (değişken yarıçapta yuvarlatma kesiti kenara dik değil, formül yaklaşık)',Math.abs(r.dv-exp)/exp<.03,r.dv);}
  /* 2 yüz sil: kutu − delik, deliğin yüzü silinince tam kutu */
  b=ent(`return OK.cut(OK.makeBox(20,20,10),OK.translate(OK.makeCylinder(3,10),10,10,0))`);
  chk('delikli kutu hacmi 4000 − 90π',rel(vol(b),4000-90*Math.PI,1e-9),vol(b));
  r=J(`const e=byId(${b}),q=delFaces(e,[{p:[13,10,5],n:[-1,0,0]}]);if(!q.ok)return {ok:false,m:q.msg};return {ok:true,id:solReplace(e,q.h).id}`);chk('delik yüzü silindi',r.ok,r.m);b=r.id;chk('onarılmış hacim = 4000 (tam kutu)',rel(vol(b),4000,1e-9),vol(b));
  r=J(`const e=byId(${b});return OK.getSubShapes(occShape(e),'face').length`);chk('yüz sayısı 6',r===6,r);
  /* 3 yüz döndür: üst yüz x=0 kenarı çevresinde 10° içe → kayıp 20·20·20·tan10/2 */
  b=add({t:'box',p:[10,10,0],sx:20,sy:20,sz:10});
  r=J(`const e=byId(${b}),V0=OK.getVolume(occShape(e)),q=rotFace(e,[1,10,10],[0,0,1],10,'ic');if(!q.ok)return {ok:false,m:q.msg};const a=solReplace(e,q.h);return {ok:true,id:a.id,dv:V0-OK.getVolume(occShape(a)),hg:q.hinge.a.concat(q.hinge.b)}`);b=r.id;
  chk('yüz döndürüldü',r.ok,r.m);if(r.ok){const exp=20*20*20*Math.tan(10*Math.PI/180)/2;chk('menteşe x=0 kenarı',r.hg&&Math.abs(r.hg[0])<1e-9&&Math.abs(r.hg[3])<1e-9,JSON.stringify(r.hg));chk('kayıp hacim 20³·tan10°/2 = '+exp.toFixed(5),rel(r.dv,exp,1e-6),r.dv);}
  r=J(`const B=OK.getBoundingBox(occShape(byId(${b})));return [B.zmax,B.xmax]`);chk('döndürülen yüz menteşede 10, karşı uçta 10 − 20·tan10',rel(r[0],10,1e-6),JSON.stringify(r));
  /* 4 kaburga: L köşebent, çizgi (100,20,10)-(10,20,100), t 4 → 4050·4 = 16200 */
  b=ent(`return OK.fuse(OK.makeBox(100,40,10),OK.makeBox(10,40,100))`);const V0=vol(b);
  const ln=add({t:'line',p1:[100,20,10],p2:[10,20,100]});
  r=J(`const q=ribMake(byId(${ln}),byId(${b}),4,0);if(!q.ok)return {ok:false,m:q.msg};return {ok:true,dv:q.dv,id:solReplace(byId(${b}),q.h).id}`);b=r.id;chk('kaburga eklendi',r.ok,r.m);chk('kaburga hacmi ½·90·90·4 = 16200',rel(vol(b)-V0,16200,1e-9),vol(b)-V0);
  r=J(`const B=OK.getBoundingBox(occShape(byId(${b})));return [B.xmin,B.xmax,B.ymin,B.ymax,B.zmin,B.zmax]`);chk('kaburga dış ölçüyü aşmaz',JSON.stringify(r.map(x=>+x.toFixed(6)))==='[0,100,0,40,0,100]',JSON.stringify(r));
  /* 5 diş: Ø20 mil, P 2.5, boy 30 (cm değil, birim fark etmez): kaldırılan = oluk ∩ mil; oluk profili ISO 68-1 */
  b=ent(`return OK.makeCylinder(10,40)`);
  r=J(`const e=byId(${b}),I=threadInfo(e,[10,0,20],[1,0,0]);if(!I)return {ok:false,m:'bilgi yok'};const q=threadCut(e,I,2.5,30,'beg');if(!q.ok)return {ok:false,m:q.msg};return {ok:true,id:solReplace(e,q.h).id,ext:I.ext,L:I.L,dv:q.dv,gv:q.gv,g:q.g}`);b=r.id;
  chk('dış diş açıldı (mil)',r.ok&&r.ext,r.m);
  if(r.ok){const P=2.5,H=Math.sqrt(3)/2*P,d=5*H/8,A=(7*P/8+P/4)/2*d,rc=10-d*(2*(7*P/16)+(P/8))/(3*(7*P/16+P/8))*1;/* trapez ağırlık merkezi: dış (r) kenarından h(2b+a)/(3(a+b)) içerde, a=üst 7P/8 b=alt P/4 */
    const yc=d*(7*P/8+2*P/4)/(3*(7*P/8+P/4)),rbar=10-yc,pap=A*2*Math.PI*rbar*30/P;
    chk('oluk tümüyle milin içinde: kaldırılan = oluk hacmi',rel(r.dv,r.gv,1e-6),r.dv+' / '+r.gv);
    chk('Pappus A·2πr̄·L/P = '+pap.toFixed(4)+' (uçlarda helis yarım tur fark eder, %3 sınır)',Math.abs(r.dv-pap)/pap<.03,r.dv);
    chk('diş derinliği 5H/8 = 0,54127P',rel(r.g.coverRadius-r.g.rootRadius,0.5412658773652741*P,1e-12));}
  r=J(`const B=OK.getBoundingBox(occShape(byId(${b})));return [B.xmax,B.zmax]`);chk('dış çap ve boy değişmez',rel(r[0],10,1e-6)&&rel(r[1],40,1e-6),JSON.stringify(r));
  /* iç diş: delikte */
  b=ent(`return OK.cut(OK.makeBox(40,40,20),OK.translate(OK.makeCylinder(8.917,20),20,20,0))`);
  r=J(`const e=byId(${b}),I=threadInfo(e,[28.917,20,10],[-1,0,0]);if(!I)return {ok:false};const q=threadCut(e,I,2.5,20,'beg');return {ok:q.ok,ext:I.ext,m:q.msg,dv:q.dv,gv:q.gv,in:isoPitchIn(2*8.917)}`);
  chk('iç diş açıldı (delik)',r.ok&&r.ext===false,r.m);chk('delik çapı 17,834 → M20 × 2,5 (D1 = D − 1,0825P)',r.in&&r.in[0]===20&&r.in[1]===2.5,JSON.stringify(r.in));if(r.ok)chk('iç dişte kaldırılan = oluk hacmi',rel(r.dv,r.gv,1e-6),r.dv+' / '+r.gv);
  chk('ISO kaba adım M10 = 1,5 · M24 = 3',J(`return isoPitch(10)[1]===1.5&&isoPitch(24)[1]===3`));
  /* 6 yüzey: kare eğriden yüzey alanı; küpün 6 yüzünü kopyala, dik → katı a³ */
  const sq=add({t:'poly',pts:[[0,0,0],[30,0,0],[30,20,0],[0,20,0]],closed:true});
  r=J(`const q=surfFromCurve(byId(${sq}));return {ok:q.ok,A:q.A}`);chk('kapalı dikdörtgenden yüzey alanı 600',r.ok&&rel(r.A,600,1e-9),r.A);
  b=add({t:'box',p:[205,205,0],sx:10,sy:10,sz:10});
  r=J(`const e=byId(${b}),h=occShape(e),F=OK.getSubShapes(h,'face'),ids=F.map(f=>{const s=occEntS(f,doc.active);return addEnt(s).id;});const q=surfKnit(ids.map(byId));return {ok:q.ok,solid:q.solid,V:q.V,n:ids.length,sf:ids.every(i=>byId(i).sf===1)}`);
  chk('6 yüzey nesnesi (katı değil)',r.n===6&&r.sf,JSON.stringify(r));chk('dikince katı olur, hacim 1000',r.ok&&r.solid&&rel(r.V,1000,1e-9),r.V);
  /* 7 çakışma: iki kutu 10×10×10, 4 kayık → ortak 6·6·10 = 360 */
  ev(`loadDoc(newDoc())`);await wait(200);
  const c1=add({t:'box',p:[5,5,0],sx:10,sy:10,sz:10}),c2=add({t:'box',p:[9,9,0],sx:10,sy:10,sz:10}),c3=add({t:'box',p:[50,50,0],sx:10,sy:10,sz:10});
  r=J(`const R=interfFind([byId(${c1}),byId(${c2}),byId(${c3})]);return R.map(x=>[x.a,x.b,x.v])`);chk('yalnız 1 çakışan çift',r.length===1,JSON.stringify(r));chk('ortak hacim 6·6·10 = 360',r.length&&rel(r[0][2],360,1e-9),r[0]&&r[0][2]);
  ev(`showInterf([byId(${c1}),byId(${c2}),byId(${c3})])`);await wait(200);chk('çakışma penceresi açıldı',J(`return !!document.querySelector('#modal.on [data-if]')`));
  ev(`document.getElementById('ifAdd').click()`);await wait(300);r=J(`const e=doc.entities[doc.entities.length-1];return e.t==='mesh'?OK.getVolume(occShape(e)):null`);chk('çakışan hacim katı olarak eklendi (360)',rel(r,360,1e-9),r);ev(`undo()`);await wait(100);
  /* 8 patlatılmış görünüm: yalnız görüntü */
  r=J(`explodeSet([${c1},${c2},${c3}],1);const o=objMap.get(${c3});const p=o?[o.position.x,o.position.y]:null;const g=byId(${c3}).p.slice();explodeSet(null,0);const o2=objMap.get(${c3});return {p,g,back:o2?[o2.position.x,o2.position.y]:null}`);
  const cx=(5+9+50)/3;chk('patlatılınca uzak kutu merkezden (c−C)·1 kayar',r.p&&rel(r.p[0],50-cx,1e-9),JSON.stringify(r.p));chk('geometri değişmez',JSON.stringify(r.g)==='[50,50,0]');chk('kapatınca yerine döner',r.back&&r.back[0]===0&&r.back[1]===0,JSON.stringify(r.back));
  /* 9 parça listesi: 3 kutu aynı → 1 satır 3 adet, kütle 1000·1e-6 m³·7850 */
  r=J(`const R=bomRows([byId(${c1}),byId(${c2}),byId(${c3})]);return R.map(x=>({n:x.n,V:x.V,kg:x.kg,d:x.d}))`);chk('aynı parçalar tek satır, 3 adet',r.length===1&&r[0].n===3,JSON.stringify(r));
  const kg=1000*Math.pow(J(`return um()`),3)*7850;chk('tek parça kütlesi V·u³·7850 = '+kg.toFixed(6)+' kg',r.length&&rel(r[0].kg,kg,1e-9),r[0]&&r[0].kg);
  ev(`showBom([byId(${c1}),byId(${c2}),byId(${c3})])`);await wait(200);ev(`document.querySelector('#modal.on .acts button[data-i="0"]').click()`);await wait(300);
  r=J(`const e=doc.entities[doc.entities.length-1];return e.t==='table'?{rows:e.c.length,q:e.c[1][2]}:null`);chk('parça listesi çizime tablo olarak eklendi (başlık + 1 satır, adet 3)',r&&r.rows===2&&r.q==='3',JSON.stringify(r));
  /* 10 eksene göre ölçek: 2, 1, 0,5 → V·1 */
  r=J(`const e=byId(${c3}),q=axisScale(e,[2,1,.5],[45,45,0]);if(!q.ok)return {ok:false};const a=solReplace(e,q.h),B=OK.getBoundingBox(occShape(a));return {ok:true,V:OK.getVolume(occShape(a)),B:[B.xmin,B.xmax,B.ymin,B.ymax,B.zmin,B.zmax]}`);
  chk('eksene göre ölçek: hacim 1000·2·1·0,5 = 1000',r.ok&&rel(r.V,1000,1e-9),r.V);chk('alt köşe sabit, ölçüler 20×10×5',r.B&&JSON.stringify(r.B.map(x=>+x.toFixed(5)+0))==='[45,65,45,55,0,5]',JSON.stringify(r.B));
  /* araçlar ve yan kutular */
  for(const t of ['vfillet','delface','rotface','rib','thread','surf','interf','exview','bom','ascale'])chk('araç '+t+' menüde ve kartta',J(`return !!document.querySelector('[data-tool="${t}"]')&&!!HOWTO.${t}&&!!L('t_${t}')&&L('t_${t}')!=='t_${t}'`));
  ev(`setTool('vfillet')`);await wait(100);chk('değişken yuvarlatma yan kutusu r1, r2',J(`return ['sp_r1','sp_r2'].every(k=>!!document.getElementById(k))`));ev(`setTool(null)`);
  ev(`setTool('thread')`);await wait(100);chk('diş yan kutusu adım, boy, uç',J(`return ['sp_p','sp_l','sp_f'].every(k=>!!document.getElementById(k))`));ev(`setTool(null)`);
  ev(`S.lang='en';buildStatic();`);await wait(200);chk('EN adlar',J(`return L('t_thread')==='Thread'&&L('t_bom')==='Bill of materials'`));ev(`S.lang='tr';buildStatic();`);await wait(200);
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`));
  log(`SONUÇ: ${ok}/${n}`);}
