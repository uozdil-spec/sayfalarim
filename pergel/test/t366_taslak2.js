/* Taslak 2. adım: eğik düzlemde kısıt ve akıllı ölçü (yerel u,v), serbestlik / tam tanımlı, düz çizim kısıtları bozulmadan */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.snOnly=false;setView('iso');})()`);await wait(500);
  /* A: düz XY çizimde kısıtlar eskisi gibi */
  let q=J(`const a=addEnt({t:'line',p1:[0,0,0],p2:[10,.3,0],l:1}),b=addEnt({t:'line',p1:[10,.3,0],p2:[10.2,7,0],l:1});const r1=cnAddCore('hor',[{e:a.id,t:'l'}]),r2=cnAddCore('coin',[{e:a.id,t:'p',k:'p2'},{e:b.id,t:'p',k:'p1'}]),r3=cnAddCore('perp',[{e:a.id,t:'l'},{e:b.id,t:'l'}]),r4=cnAddCore('dim',[{e:a.id,t:'l'}],12);dirty();
    return {r:[r1,r2,r3,r4],a1:a.p1,a2:a.p2,b1:b.p1,b2:b.p2,dim:doc.entities.filter(e=>e.t==='dim').map(e=>e.k)};`);
  chk('XY: yatay + çakışık + dik + ölçü 12 (eski davranış)',q.r.join()==='ok,ok,ok,ok'&&Math.abs(q.a2[1]-q.a1[1])<1e-9&&Math.abs(Math.hypot(q.a2[0]-q.a1[0],q.a2[1]-q.a1[1])-12)<1e-9&&Math.abs(q.b1[0]-q.b2[0])<1e-9&&q.dim.join()==='lin',JSON.stringify(q));
  /* B: kamanın eğik yüzünde taslak */
  q=J(`loadDoc(newDoc());const w=primSolid('wedge',{a:[0,0,0],b:[100,40,0],h:60});const e=addEnt(w);rebuildAll();let F=null;for(let i=0;i<12&&!F;i++){try{const I=faceInfo(e,i);if(I&&I.n&&(I.p||I.c)&&Math.abs(I.n[0])>.1&&Math.abs(I.n[2])>.1)F=I;}catch(_){}}skNew(skFrame(F.n,F.p||F.c),{t:'face',e:e.id});
    window.SK=skGet();window.A=(a,b)=>[SK.o[0]+SK.u[0]*a+SK.v[0]*b,SK.o[1]+SK.u[1]*a+SK.v[1]*b,SK.o[2]+SK.u[2]*a+SK.v[2]*b];window.LC=p=>cnLoc(SK,p);window.OFF=p=>Math.abs((p[0]-SK.o[0])*SK.n[0]+(p[1]-SK.o[1])*SK.n[1]+((p[2]||0)-SK.o[2])*SK.n[2]);return {n:SK.n};`);
  chk('eğik taslak açıldı',Math.abs(q.n[2])>.1&&Math.abs(q.n[2])<.99,JSON.stringify(q));
  q=J(`const a=addEnt({t:'line',p1:A(2,3),p2:A(31,9),l:1});return {sk:a.sk,flat:cnFlat(a),id:a.id};`);chk('eğik düzlemdeki çizgi kısıt çözücüye girer',q.sk===1&&q.flat,JSON.stringify(q));
  const L1=q.id;
  q=J(`const r=cnAddCore('hor',[{e:${L1},t:'l'}]);dirty();const e=byId(${L1});return {r,v1:LC(e.p1)[1],v2:LC(e.p2)[1],o1:OFF(e.p1),o2:OFF(e.p2)};`);
  chk('yatay (taslağın u ekseni boyunca): iki ucun v değeri eşit, uçlar düzlemde',q.r==='ok'&&Math.abs(q.v1-q.v2)<1e-9&&q.o1<1e-9&&q.o2<1e-9,JSON.stringify(q));
  q=J(`const r=cnAddCore('dim',[{e:${L1},t:'l'}],50);dirty();rebuildAll();const e=byId(${L1}),L=Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1],e.p2[2]-e.p1[2]),d=doc.entities.find(x=>x.t==='dim');return {r,L,o2:OFF(e.p2),v:LC(e.p2)[1]-LC(e.p1)[1],dk:d&&d.k,dsk:d&&d.sk,da:d&&d.a,db:d&&d.b,dd:d&&OFF(d.d)};`);
  chk('akıllı ölçü 50: 3B boy tam 50, düzlemde, yatay kalır',q.r==='ok'&&Math.abs(q.L-50)<1e-9&&q.o2<1e-9&&Math.abs(q.v)<1e-9,JSON.stringify(q));
  chk('ölçü yazısı eğik düzlemde (3B ölçü, çizgiye bağlı)',q.dk==='l3'&&q.dsk===1&&q.dd<1e-9,JSON.stringify(q));
  q=J(`const c=doc.cons.find(c=>c.k==='dim');cnSetV(c,75);const e=byId(${L1});return {L:Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1],e.p2[2]-e.p1[2]),o:OFF(e.p2),d:doc.entities.find(x=>x.t==='dim'),la:Math.hypot(...[0,1,2].map(k=>doc.entities.find(x=>x.t==='dim').b[k]-e.p2[k]))};`);
  chk('ölçüyü 75 yap: boy 75, düzlemde, ölçü çizgisi ucu izler',Math.abs(q.L-75)<1e-9&&q.o<1e-9&&q.la<1e-9,JSON.stringify({L:q.L,o:q.o,la:q.la}));
  /* C: dikdörtgen: otomatik kısıt + iki ölçü + sabitle → tam tanımlı */
  q=J(`const p=addEnt({t:'poly',pts:[A(-40,-10),A(-5,-10.4),A(-4.7,15),A(-40.2,15.3)],closed:true,l:1});const n=cnAuto([p],true);dirty();return {id:p.id,n,D:skDof(SK.id)};`);
  const P1=q.id;chk('dikdörtgende otomatik kısıt (2 yatay + 2 dikey)',q.n>=4,JSON.stringify(q));
  q=J(`const r1=cnAddCore('dim',[{e:${P1},t:'l',s:0}],40),r2=cnAddCore('dim',[{e:${P1},t:'l',s:1}],25);dirty();const e=byId(${P1}),l=e.pts.map(LC),D=skDof(SK.id);return {r:[r1,r2],w:Math.hypot(l[1][0]-l[0][0],l[1][1]-l[0][1]),h:Math.hypot(l[2][0]-l[1][0],l[2][1]-l[1][1]),off:Math.max(...e.pts.map(OFF)),dx:Math.abs(l[0][1]-l[1][1]),dy:Math.abs(l[1][0]-l[2][0]),D};`);
  chk('dikdörtgen 40 × 25 (yerel), köşeler düzlemde, kenarlar u/v boyunca',q.r.join()==='ok,ok'&&Math.abs(q.w-40)<1e-9&&Math.abs(q.h-25)<1e-9&&q.off<1e-9&&q.dx<1e-9&&q.dy<1e-9,JSON.stringify(q));
  q=J(`const D0=skDof(SK.id).dof;const r=cnAddCore('fix',[{e:${P1},t:'p',k:'v0'}]);const r2=cnAddCore('fix',[{e:${L1},t:'p',k:'p1'}]);dirty();const D=skDof(SK.id);skBar();return {D0,r,r2,D,bar:$('#skBar').textContent};`);
  chk('serbestlik: dikdörtgen 2 + çizgi 2 → köşe ve uç sabitlenince 0, şeritte Tam tanımlı',q.D0===4&&q.r==='ok'&&q.r2==='ok'&&q.D.dof===0&&/Tam tanımlı/.test(q.bar),JSON.stringify(q));
  /* D: karışık çerçeve reddedilir */
  q=J(`const w=addEnt({t:'line',p1:[0,-80,0],p2:[30,-80,0],l:1});skExit(true);const w2=byId(w.id);delete w2.sk;const r=cnAddCore('par',[{e:${L1},t:'l'},{e:w.id,t:'l'}]);skEnter(SK.id);return r;`);
  chk('taslak çizgisi ile düz çizim çizgisi arasında kısıt kurulmaz',q!=='ok',q);
  /* E: daire, eşmerkez, yarıçap */
  q=J(`setTool('circle');tool.setOpt('cr');tool.wp=skWp(SK);tool.point(A(60,0));tool.point(A(68,0));setTool('arc');tool.setOpt('3p');tool.wp=skWp(SK);tool.point(A(70,1));tool.point(A(75,6));tool.point(A(80,1));setTool(null);const es=doc.entities.filter(e=>e.t==='circle'||e.t==='arc');const c=es.find(e=>e.t==='circle'),a=es.find(e=>e.t==='arc');
    const r1=cnAddCore('conc',[{e:c.id,t:'c'},{e:a.id,t:'c'}]),r2=cnAddCore('dim',[{e:c.id,t:'c'}],7);dirty();const ok3=[c.c,a.c].map(OFF);return {r:[r1,r2],cc:Math.hypot(c.c[0]-a.c[0],c.c[1]-a.c[1],c.c[2]-a.c[2]),r0:c.r,off:Math.max(...ok3),fl:[cnFlat(c),cnFlat(a)]};`);
  chk('eğik düzlemde eşmerkez + yarıçap 7: merkezler aynı, düzlemde',q.r.join()==='ok,ok'&&q.cc<1e-9&&Math.abs(q.r0-7)<1e-12&&q.off<1e-9,JSON.stringify(q));
  q=J(`const c=doc.entities.find(e=>e.t==='circle'&&e.sk===1),d=doc.entities.find(e=>e.t==='dim'&&e.k==='rad'&&e.lc===c.id);if(!d)return null;const cc=doc.cons.find(x=>x.k==='dim'&&x.r[0].e===c.id);cnSetV(cc,9);const g=dimGeom(d),pts=[].concat(...g.segs),t=[].concat(g.txt)[0];
    return {r:d.r,cr:c.r,off:Math.max(...pts.map(OFF)),toff:OFF(t.p),tn:Math.abs(t.u[0]*SK.n[0]+t.u[1]*SK.n[1]+t.u[2]*SK.n[2])+Math.abs(t.v[0]*SK.n[0]+t.v[1]*SK.n[1]+t.v[2]*SK.n[2]),txt:t.text};`);
  chk('eğik taslakta yarıçap ölçüsü yazısıyla düzlemde; 9 yapınca daire ve ölçü izler',q&&q.r===9&&q.cr===9&&q.off<1e-9&&q.toff<1e-9&&q.tn<1e-12&&/R9/.test(q.txt),JSON.stringify(q));
  /* F: kısıtlı köşeyi düzlemde taşı: kısıtlar korunur */
  q=J(`const e=byId(${P1});const p=e.pts[2],l=LC(p);cnPut(SK,p,l[0]+3,l[1]+2);dirty();const L=e.pts.map(LC);return {w:Math.hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]),h:Math.hypot(L[2][0]-L[1][0],L[2][1]-L[1][1]),off:Math.max(...e.pts.map(OFF)),bad:CNBAD};`);
  chk('taşınan köşe geri çekilir (tam tanımlı dikdörtgen bozulmaz)',Math.abs(q.w-40)<1e-9&&Math.abs(q.h-25)<1e-9&&q.off<1e-9,JSON.stringify(q));
  /* G: ekrandan kısıt aracı ile seçim */
  q=J(`render();setTool('cons');const e=byId(${L1}),m=[(e.p1[0]+e.p2[0])/2,(e.p1[1]+e.p2[1])/2,(e.p1[2]+e.p2[2])/2],o={x:0,y:0};toScr(m[0],m[1],m[2],o);const r=cnPick('l',o.x,o.y);setTool(null);return r;`);
  chk('kısıt aracı eğik düzlemdeki çizgiyi ekrandan seçer',q&&q.e===L1&&q.t==='l',JSON.stringify(q));
  /* H: geri al + kaydet-aç */
  q=J(`pushUndo();const c0=doc.cons.length;doc.cons.pop();undo();const d=JSON.parse(JSON.stringify(cleanDoc()));loadDoc(d);dirty();const e=byId(${L1});return {c0,c1:doc.cons.length,L:Math.hypot(e.p2[0]-e.p1[0],e.p2[1]-e.p1[1],e.p2[2]-e.p1[2]),D:skDof(doc.sk[0].id)};`);
  chk('geri al ve kaydet-aç sonrası kısıtlar ve ölçü 75 duruyor; serbestlik 5 (daire merkezi 2 + yayın yarıçapı ve iki açısı 3)',q.c1===q.c0&&Math.abs(q.L-75)<1e-9&&q.D&&q.D.dof===5,JSON.stringify(q));
  q=J(`S.lang='en';skEnter(doc.sk[0].id);const t=$('#skBar').textContent;skExit(true);S.lang='tr';return t;`);chk('İngilizce şerit: 5 degrees of freedom left',/5 degrees of freedom left/.test(q),q);
  log(`SONUÇ ${ok}/${n}`);return ok===n;}
