/* Geçmiş ağacı 2: temel katı (kutu) ilk adım, birleştir, kabuk, desen, çıkar geçmişe girer; değiştir/bastır baştan kurar; hacimler formülle; taşıma sonrası yeniden kurma; geri al */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const rel=(a,b,t=1e-7)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');setView('iso');window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));window.LAST=()=>doc.entities.filter(e=>e.t==='mesh').slice(-1)[0];})()`);await wait(500);
  /* 1) kutu 100×60×40 + silindir r10 h60 (üstten çıkar) birleştir */
  let q=J(`const b=addEnt({t:'box',p:[50,30,0],sx:100,sy:60,sz:40,rot:0,l:1}),c=addEnt({t:'cyl',c:[50,30,0],r:10,h:60,l:1});const en=boolRunExact('u',b,[c]);return {id:en.id,v:VOL(en.id),n:hfChain(en.id).length,k:hfChain(en.id).map(f=>f.k+(f.op||''))};`);
  let S=q.id;const V1=240000+PI*100*20;chk('Kutu + silindir birleştir: 2 adım (kutu, birleştir), hacim 240000 + π·100·20',q.n===2&&q.k.join()==='prim,opu'&&rel(q.v,V1),JSON.stringify(q));
  q=J(`$('#treeSec').open=true;uiTree();return [...document.querySelectorAll('#tree .trH')].map(x=>x.textContent.replace(/[✎⏸▶×]/g,'').trim());`);
  chk('Ağaç’ta Geçmiş: 1. Kutu 100 × 60 × 40, 2. Birleştir',q.length===2&&/^1\. Kutu 100 +60 +40/.test(q[0])&&/^2\. Birleştir/.test(q[1]),JSON.stringify(q));
  /* 2) kutu ölçüsünü değiştir: 100 → 120 (silindir aynı yerde, kutu içinde) */
  q=J(`const f=hfChain(${S})[0];const r=hfApply(f,()=>{f.P.sx=120;});return {r,v:VOL(${S})};`);
  chk('Kutu X 100 → 120: 288000 + π·100·20 (silindir kutudan 20 taşar)',q.r&&rel(q.v,288000+PI*100*20),JSON.stringify(q));
  /* 3) birleştir → çıkar */
  q=J(`const f=hfChain(${S})[1];hfApply(f,()=>{f.op='s';});return VOL(${S});`);chk('İşlem Birleştir → Çıkar: 288000 − π·100·40',rel(q,288000-PI*100*40),q);
  q=J(`const f=hfChain(${S})[1];hfApply(f,()=>{f.op='u';});return VOL(${S});`);chk('Geri Birleştir',rel(q,288000+PI*100*20),q);
  /* 4) kabuk: yeni bir kutu 80×50×30, üstü açık, et 5 */
  q=J(`const b=addEnt({t:'box',p:[300,30,0],sx:80,sy:50,sz:30,rot:0,l:1});const en=occShellTop(b,5);return {id:en&&en.id,v:en&&VOL(en.id),k:en?hfChain(en.id).map(f=>f.k+(f.op||'')):null};`);
  const K=q.id,VK=80*50*30-70*40*25;chk('Kabuk üstü açık et 5: 2 adım, hacim 120000 − 70·40·25',q.k&&q.k.join()==='prim,opshell'&&rel(q.v,VK),JSON.stringify(q));
  q=J(`const f=hfChain(${K})[1];hfApply(f,()=>{f.t=8;});return VOL(${K});`);chk('Et 5 → 8: 120000 − 64·34·22',rel(q,120000-64*34*22),q);
  q=J(`const f=hfChain(${K})[0];hfApply(f,()=>{f.P.sz=40;});return VOL(${K});`);chk('Kutu Z 30 → 40 (kabuk yeni üst yüzü bulur): 160000 − 64·34·32',rel(q,160000-64*34*32),q);
  q=J(`const f=hfChain(${K})[1];hfApply(f,()=>{f.off=true;});const v=VOL(${K});hfApply(f,()=>{f.off=false;});return {v,v2:VOL(${K})};`);chk('Kabuk bastır → dolu kutu, aç → geri',rel(q.v,160000)&&rel(q.v2,160000-64*34*32),JSON.stringify(q));
  /* 4b) Kabuk aracı (temel katıda iç katı çıkarılarak): geçmişe 'Kabuk' yazılır, ✎ ile et ve kutu ölçüsü değişir */
  q=J(`const b=addEnt({t:'box',p:[500,30,0],sx:80,sy:50,sz:30,rot:0,l:1});sel=new Set([b.id]);setTool('shell');tool.number(5);const e=byId([...sel][0]);uiTree();const t=[...document.querySelectorAll('#tree .trH')].map(x=>x.textContent.replace(/[✎⏸▶×]/g,'').trim());return {id:e.id,v:VOL(e.id),k:hfChain(e.id).map(f=>f.k+(f.op||'')),t}`);
  const KS=q.id;chk('Kabuk aracı (kutu): geçmiş Kutu + Kabuk 5, hacim 120000 − 70·40·25',q.k.join()==='prim,opshell'&&rel(q.v,VK)&&q.t.some(x=>/Kabuk 5/.test(x)),JSON.stringify(q));
  q=J(`const f=hfChain(${KS})[0];hfApply(f,()=>{f.P.sx=100;});return VOL(${KS});`);chk('Kutu X 80 → 100: et 5 korunur, 150000 − 90·40·25',rel(q,150000-90*40*25),q);
  q=J(`const c=addEnt({t:'cyl',c:[700,0,0],r:20,h:30,l:1});sel=new Set([c.id]);setTool('shell');tool.number(3);const e=byId([...sel][0]);const f=hfChain(e.id)[1];const v=VOL(e.id);hfApply(f,()=>{f.t=4;});return {k:hfChain(e.id).map(f=>f.k+(f.op||'')),v,v2:VOL(e.id)}`);
  chk('Kabuk aracı (silindir r20 h30, et 3 → 4): π(400·30 − 17²·27) → π(400·30 − 16²·26)',q.k.join()==='prim,opshell'&&rel(q.v,PI*(12000-289*27))&&rel(q.v2,PI*(12000-256*26)),JSON.stringify(q));
  /* 5) desen: silindir r5 h10, doğrusal 4 adet aralık 20, tek katı */
  q=J(`const c=addEnt({t:'cyl',c:[0,200,0],r:5,h:10,l:1});sel=new Set([c.id]);setTool('spat');tool.mode='lin';S.spatV.n=4;S.spatV.s=20;S.spatV.r='uni';tool.pts=[[0,200,0],[1,200,0]];tool.go();const e=LAST();return {id:e.id,v:VOL(e.id),k:hfChain(e.id).map(f=>f.k+(f.op||''))};`);
  const P=q.id;chk('Desen 4 × silindir, tek katı: 2 adım, 4·π·25·10',q.k.join()==='prim,oppat'&&rel(q.v,4*PI*250),JSON.stringify(q));
  q=J(`const f=hfChain(${P})[1];hfApply(f,()=>{f.n=6;f.s=8;});return VOL(${P});`);
  /* aralık 8 < çap 10: silindirler üst üste biner; birleşim hacmi = 6 daire alanının birleşimi × 10; iki daire kesişimi alanı A2 = 2r²acos(d/2r) − (d/2)√(4r²−d²) */
  const r=5,d=8,A2=2*r*r*Math.acos(d/(2*r))-(d/2)*Math.sqrt(4*r*r-d*d),A6=6*PI*r*r-5*A2;chk('Desen 6 adet aralık 8 (üst üste): (6πr² − 5·ortak) · 10',rel(q,A6*10,1e-6),q+' / '+A6*10);
  q=J(`const f=hfChain(${P})[0];hfApply(f,()=>{f.P.r=3;});return VOL(${P});`);chk('Silindir r 5 → 3 (desen yeni çapla, ayrık): 6·π·9·10',rel(q,6*PI*90),q);
  /* 6) desenle çıkar (delik deseni) */
  q=J(`const b=addEnt({t:'box',p:[0,400,0],sx:100,sy:40,sz:10,rot:0,l:1}),c=addEnt({t:'cyl',c:[-30,400,0],r:4,h:10,l:1});sel=new Set([c.id]);setTool('spat');tool.mode='lin';S.spatV.n=3;S.spatV.s=30;S.spatV.r='cut';tool.pts=[[-30,400,0],[0,400,0]];tool.go(b);const e=byId(sel.values().next().value);return {id:e.id,v:VOL(e.id),k:hfChain(e.id).map(f=>f.k+(f.op||''))};`);
  const H=q.id;chk('Delik deseni 3 × Ø8 çıkar: 2 adım, 40000 − 3·π·16·10',q.k.join()==='prim,ops'&&rel(q.v,40000-3*PI*160),JSON.stringify(q));
  /* 7) taşı → geçmiş taşır; sonra kutu ölçüsü değişince yeni yerde kurulur */
  q=J(`const e=byId(${S});const bb0=OK.getBoundingBox(occShape(e));pushUndo();xfEnt(e,{k:'m',d:[0,0,100]});rebuildAll();const e2=byId(${S})||LAST();const id=e2.id;const f=hfChain(id)[0];const r=hfApply(f,()=>{f.P.sy=80;});const e3=byId(id);const bb=OK.getBoundingBox(occShape(e3));return {r,v:VOL(id),z:[bb.zmin,bb.zmax],z0:[bb0.zmin,bb0.zmax],n:hfChain(id).length,id};`);
  chk('Taşı 100 yukarı, sonra kutu Y 60 → 80: yeni yerde kurulur, hacim 384000 + π·100·20',q.r&&q.n===2&&rel(q.v,384000+PI*100*20)&&rel(q.z[0],100)&&rel(q.z[1],q.z0[1]+100),JSON.stringify(q));S=q.id;
  /* 8) geri al */
  q=J(`undo();return VOL(${S});`);chk('Geri al → Y 60, hacim 288000 + π·100·20',rel(q,288000+PI*100*20),q);
  /* 9) geçmiş dışı değişiklik: birleşmiş katıya bir kutu daha (geçmişe girer); sonra kaydet-aç */
  q=J(`const d=cleanDoc(doc);const s=JSON.stringify(d);loadDoc(JSON.parse(s));const e=byId(${S});return {v:VOL(${S}),n:hfChain(${S}).length,ok:hfOk(${S})};`);
  chk('Kaydet-aç: geçmiş 2 adım, kurulmaya hazır',q.n===2&&q.ok&&rel(q.v,288000+PI*100*20),JSON.stringify(q));
  q=J(`const f=hfChain(${S})[0];hfApply(f,()=>{f.P.sz=50;});return VOL(${S});`);chk('Açtıktan sonra kutu Z 40 → 50: 360000 + π·100·10',rel(q,360000+PI*100*10),q);
  /* 9b) Ağaç'tan ✎ ile değiştir penceresi */
  q=J(`const f=hfChain(${S})[0];hfAct(f,'hfe',${S});const i=$('#hfKsx');const had=!!i;if(i)i.value='110';const b=document.querySelector('#modal .btn.pri');if(b)b.click();return {had,v:VOL(${S}),sx:f.P.sx};`);
  chk('✎ penceresinde X 120 → 110: 330000 + π·100·10',q.had&&q.sx===110&&rel(q.v,330000+PI*100*10),JSON.stringify(q));
  /* 10) ilk adım silinemez/bastırılamaz */
  q=J(`const f=hfChain(${S})[0];hfAct(f,'hfo',${S});return {off:!!f.off,n:hfChain(${S}).length};`);chk('Kutu adımı bastırılamaz (katıyı oluşturuyor)',!q.off&&q.n===2,JSON.stringify(q));
  q=J(`return document.querySelectorAll('.hfErr').length+'/'+(window.__errs||[]).length;`);chk('Hata işareti yok',q.startsWith('0/'),q);
  log('SONUÇ: '+ok+'/'+n);}
