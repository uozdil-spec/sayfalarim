/* Taslak 1. adım: XY / XZ / eğik yüz düzlemi, görünüm düzleme dik, çizimler düzlemde, e.sk etiketi, şerit, ağaç, geri al, kaydet-aç */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));
  ev(`window.CP=(x,y)=>{const r=getPoint(x,y);cur.p=r.p;cur.snap=r.snap;cur.has=true;return r.p;};`);
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.osnap=true;S.snOnly=false;S.ortho=false;S.gridSnap=false;S.elev=0;setView('iso');})()`);await wait(500);
  /* A: XY düzlemi, kot 200 */
  let q=J(`setTool('sketch');tool.setOpt('xy');tool.point([5,7,200]);return {sk:doc.sk.length,a:SKA,el:S.elev,bar:!$('#skBar').hidden,txt:$('#skBar').textContent,tool:tool&&tool.name};`);
  chk('XY taslak: kot 200, şerit görünür, araç kapanır',q.sk===1&&q.a===1&&q.el===200&&q.bar&&/Taslak 1/.test(q.txt)&&!q.tool,JSON.stringify(q));
  await wait(400);q=J(`return {az:V.az,el:V.el};`);chk('görünüm üstten (düzleme dik)',Math.abs(q.az+Math.PI/2)<1e-6&&q.el>1.5,JSON.stringify(q));
  q=J(`setTool('rect');const s=[800,500];CP(800,500);tool.point([0,0,200]);tool.point([40,30,200]);const e=doc.entities[doc.entities.length-1];return {t:e.t,sk:e.sk,z:(e.pts||[]).map(p=>p[2])};`);
  chk('dikdörtgen taslağa ait (e.sk = 1), kot 200',q.sk===1&&q.z.length>=4&&q.z.every(z=>z===200),JSON.stringify(q));
  q=J(`setTool('line');const r=getPoint(700,420);return {z:r.p[2]};`);chk('ekrandan tıklanan nokta kot 200',q.z===200,JSON.stringify(q));
  q=J(`setTool(null);skExit(true);return {a:SKA,el:S.elev,bar:$('#skBar').hidden};`);chk('taslaktan çık: kot geri 0, şerit gizli',q.a===null&&q.el===0&&q.bar,JSON.stringify(q));
  q=J(`addEnt({t:'line',p1:[0,0,0],p2:[9,9,0]});return doc.entities[doc.entities.length-1].sk===undefined;`);chk('taslak dışındaki çizim taslağa eklenmez',q);
  /* B: XZ düzlemi, y = −50 */
  q=J(`setTool('sketch');tool.setOpt('xz');tool.point([3,-50,8]);const k=doc.sk[1];return {n:k.n,o:k.o,u:k.u,v:k.v,el:S.elev};`);
  chk('XZ taslak: n (0,−1,0), başlangıç (0,−50,0), u X, v Z',q.n.join()==='0,-1,0'&&q.o.join()==='0,-50,0'&&q.u[0]===1&&Math.abs(q.v[2]-1)<1e-12,JSON.stringify(q));
  await wait(400);q=J(`return {az:V.az,el:V.el};`);chk('görünüm önden (az −90°, el 0)',Math.abs(q.az+Math.PI/2)<1e-6&&Math.abs(q.el)<1e-6,JSON.stringify(q));
  q=J(`setTool('line');const a=getPoint(700,400).p,b=getPoint(900,460).p;tool.point(a);tool.point(b);const e=doc.entities[doc.entities.length-1];setTool(null);return {a:e.p1,b:e.p2,sk:e.sk};`);
  chk('ekrandan çizilen çizgi y = −50 düzleminde, e.sk = 2',q.a[1]===-50&&q.b[1]===-50&&q.sk===2,JSON.stringify(q));
  q=J(`setTool('circle');tool.setOpt('cr');CP(800,450);cur.has=true;toolPoint();CP(840,450);toolPoint();const e=doc.entities[doc.entities.length-1];setTool(null);return {t:e.t,n:e.n,c:e.c,sk:e.sk};`);
  chk('daire düzlemde: merkez y = −50, normal ±Y',q.t==='circle'&&q.c[1]===-50&&q.n&&Math.abs(Math.abs(q.n[1])-1)<1e-9&&q.sk===2,JSON.stringify(q));
  /* C: eğik yüz (kama) */
  q=J(`skExit(true);const w=primSolid('wedge',{a:[0,0,0],b:[100,40,0],h:60});const e=addEnt(w);rebuildAll();let F=null;for(let i=0;i<(e.ffi?e.ffi.length:30);i++){const I=faceInfo(e,i);if(I&&I.n&&Math.abs(I.n[0])>.1&&Math.abs(I.n[2])>.1){F=I;break;}}return F?{n:F.n,p:F.p||F.c,id:e.id}:null;`);
  chk('kamanın eğik yüzü bulunur',q&&Math.abs(Math.hypot(...q.n)-1)<1e-9,JSON.stringify(q));
  const FN=q;
  q=J(`const n=${JSON.stringify(FN.n)},p=${JSON.stringify(FN.p)};skNew(skFrame(n,p),{t:'face',e:${FN.id}});const k=skGet();return {n:k.n,o:k.o,u:k.u,v:k.v,du:k.u[0]*k.n[0]+k.u[1]*k.n[1]+k.u[2]*k.n[2],dv:k.v[0]*k.n[0]+k.v[1]*k.n[1]+k.v[2]*k.n[2],uz:k.u[2],off:(p[0]-k.o[0])*k.n[0]+(p[1]-k.o[1])*k.n[1]+(p[2]-k.o[2])*k.n[2]};`);
  chk('eğik taslak çerçevesi: u ⊥ n, v ⊥ n, u yatay, yüz noktası düzlemde',Math.abs(q.du)<1e-12&&Math.abs(q.dv)<1e-12&&Math.abs(q.uz)<1e-12&&Math.abs(q.off)<1e-9,JSON.stringify(q));
  await wait(400);q=J(`const k=skGet();const d=[Math.cos(V.el)*Math.cos(V.az),Math.cos(V.el)*Math.sin(V.az),Math.sin(V.el)];return d[0]*k.n[0]+d[1]*k.n[1]+d[2]*k.n[2];`);chk('görünüm eğik yüze dik (bakış yönü · n = 1)',Math.abs(q-1)<1e-9,q);
  const onPl=pts=>`(()=>{const k=skGet();return ${pts}.map(p=>Math.abs((p[0]-k.o[0])*k.n[0]+(p[1]-k.o[1])*k.n[1]+(p[2]-k.o[2])*k.n[2]));})()`;
  q=J(`setTool('line');const a=getPoint(760,430).p,b=getPoint(880,520).p;tool.point(a);tool.point(b);const e=doc.entities[doc.entities.length-1];setTool(null);return {sk:e.sk,d:${onPl('[e.p1,e.p2]')}};`);
  chk('eğik düzlemde ekrandan çizgi: iki uç düzlemde (sapma < 1e-9)',q.sk===3&&q.d.every(x=>x<1e-9),JSON.stringify(q));
  q=J(`setTool('rect');CP(760,430);cur.has=true;toolPoint();CP(860,500);toolPoint();const e=doc.entities[doc.entities.length-1];setTool(null);return {t:e.t,sk:e.sk,d:${onPl('e.pts')},m:e.pts.length};`);
  chk('eğik düzlemde dikdörtgen: dört köşe düzlemde',q.sk===3&&q.m>=4&&q.d.every(x=>x<1e-9),JSON.stringify(q));
  q=J(`setTool('circle');CP(800,470);cur.has=true;toolPoint();CP(840,470);toolPoint();const e=doc.entities[doc.entities.length-1];setTool(null);const k=skGet();return {t:e.t,sk:e.sk,d:${onPl('[e.c]')},nn:e.n?Math.abs(e.n[0]*k.n[0]+e.n[1]*k.n[1]+e.n[2]*k.n[2]):null};`);
  chk('eğik düzlemde daire: merkez düzlemde, normal = düzlem normali',q.t==='circle'&&q.sk===3&&q.d[0]<1e-9&&Math.abs(q.nn-1)<1e-9,JSON.stringify(q));
  q=J(`setTool('arc');tool.setOpt('3p');for(const [x,y] of [[760,470],[800,430],[840,470]]){CP(x,y).p;cur.has=true;toolPoint();}const e=doc.entities[doc.entities.length-1];setTool(null);const k=skGet();return {t:e.t,sk:e.sk,d:${onPl('[e.c]')},nn:e.n?Math.abs(e.n[0]*k.n[0]+e.n[1]*k.n[1]+e.n[2]*k.n[2]):null};`);
  chk('eğik düzlemde 3 noktalı yay: merkez düzlemde, normal = düzlem normali',q.t==='arc'&&q.sk===3&&q.d[0]<1e-9&&Math.abs(q.nn-1)<1e-9,JSON.stringify(q));
  q=J(`setTool('hatch');return {t:tool?tool.name:null,a:SKA};`);chk('eğik taslakta düzlemde kesin çizemeyen araç açılmaz (uyarı verir)',q.t===null&&q.a===3,JSON.stringify(q));
  q=J(`setTool('move');const t=tool&&tool.name;setTool(null);return t;`);chk('seçme/taşıma gibi araçlar açılır',q==='move',q);
  /* D: ağaç, çift tık, geri al, kaydet-aç */
  q=J(`$('#treeSec').open=true;uiTree();const r=[...document.querySelectorAll('#tree .trSk')];return {n:r.length,act:r.filter(x=>x.classList.contains('sel')).length,txt:r.map(x=>x.textContent.trim().slice(0,30))};`);
  chk('Ağaç’ta 3 taslak, etkin olan işaretli',q.n===3&&q.act===1,JSON.stringify(q));
  q=J(`document.querySelector('#tree .trSk[data-sk="2"] [data-t=ske]').click();return {a:SKA,bar:$('#skBar').textContent.includes('Taslak 2')};`);chk('Ağaç’ta Düzenle: Taslak 2 açılır',q.a===2&&q.bar,JSON.stringify(q));
  q=J(`skExit(true);escAction&&0;const c=doc.entities.length;undo();return {sk:(doc.sk||[]).length,c0:c,c1:doc.entities.length};`);
  chk('geri al: son çizim geri alınır, taslaklar korunur',q.sk===3&&q.c1===q.c0-1,JSON.stringify(q));
  q=J(`const d=JSON.parse(JSON.stringify(cleanDoc?cleanDoc(doc):doc));loadDoc(d);return {sk:doc.sk.length,nm:doc.sk.map(x=>x.nm),a:SKA,es:doc.entities.filter(e=>e.sk!=null).length};`);
  chk('kaydet-aç: taslaklar ve çizgileri kalır, açılışta taslak kapalı',q.sk===3&&q.a===null&&q.es>=5,JSON.stringify(q));
  q=J(`skEnter(1);const s=S.elev;skExit(true);return {s,e:S.elev};`);chk('yeniden açınca kot yine 200, çıkınca eski kot',q.s===200&&q.e===0,JSON.stringify(q));
  q=J(`const n0=doc.sk.length;pushUndo();doc.sk=doc.sk.filter(x=>x.id!==2);undo();return {n0,n:doc.sk.length};`);chk('taslak silme geri alınır',q.n===q.n0,JSON.stringify(q));
  /* E: Esc ile çık, EN */
  q=J(`skEnter(2);setTool(null);sel.clear();escAction();return SKA;`);chk('Esc ile taslaktan çıkılır',q===null,q);
  q=J(`S.lang='en';skEnter(2);const t=$('#skBar').textContent;skExit(true);S.lang='tr';return t;`);chk('İngilizce şerit',/Exit sketch/.test(q)&&/Look square on/.test(q),q);
  ev(`delete S.snOnly`);log(`SONUÇ ${ok}/${n}`);return ok===n;}
