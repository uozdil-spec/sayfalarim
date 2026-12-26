/* Taslak 3. adım: taslaktan katı (Yükselt / Kes), hacimler formülle (OCC kesin), taslak değişince yeniden kurma, geri al, kaydet-aç */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.snOnly=false;setView('iso');window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));window.SOL=()=>doc.entities.filter(e=>e.t==='mesh'&&e.br);})()`);await wait(500);
  /* A: XY taslak, dikdörtgen 40 × 30, Yükselt 20 → yeni katı */
  let q=J(`skNew(skFrame([0,0,1],[0,0,0]),{t:'xy'});const r=addEnt({t:'poly',pts:[[0,0,0],[40,0,0],[40,30,0],[0,30,0]],closed:true,l:1});const f=skFeat({sk:1,pr:[r.id],m:'add',d:20});return {f:f&&f.tg,v:f&&VOL(f.tg[0].id),n:SOL().length};`);
  chk('Yükselt 20: yeni katı 40·30·20 = 24000',q.n===1&&q.f[0].b0===null&&rel(q.v,24000),JSON.stringify(q));
  const S1=q.f[0].id;
  /* B: üst yüzde taslak: daire r5 Kes 8, daire r3 boydan boya */
  q=J(`skExit(true);skNew(skFrame([0,0,1],[0,0,20]),{t:'face',e:${S1}});const c1=addEnt({t:'circle',c:[20,15,20],r:5,l:1}),c2=addEnt({t:'circle',c:[6,6,20],r:3,l:1});const f2=skFeat({sk:2,pr:[c1.id],m:'cut',d:8}),f3=skFeat({sk:2,pr:[c2.id],m:'cut',thru:true});return {v:VOL(${S1}),same:f2.tg[0].id===${S1}&&f3.tg[0].id===${S1},c1:c1.id,c2:c2.id};`);
  const V2=24000-PI*25*8-PI*9*20;chk('Kes 8 (r5) + boydan boya (r3): 24000 − π·25·8 − π·9·20, katının kimliği aynı',q.same&&rel(q.v,V2),JSON.stringify(q)+' '+V2);
  const C1=q.c1;
  /* C: taslak değişince güncelle */
  q=J(`const c=byId(${C1});c.r=6;touch(c);skBar();const st=skStale(2),btn=!!$('#skBar [data-sk=re]');skRebuild(2,true);return {st,btn,v:VOL(${S1}),st2:skStale(2)};`);
  chk('daire r5 → r6: şeritte Katıyı güncelle, yeniden kurulunca 24000 − π·36·8 − π·9·20',q.st&&q.btn&&!q.st2&&rel(q.v,24000-PI*36*8-PI*9*20),JSON.stringify(q));
  q=J(`skExit(true);skEnter(1);const p=doc.entities.find(e=>e.sk===1&&e.t==='poly');p.pts[1][0]=50;p.pts[2][0]=50;touch(p);skExit();return {v:VOL(${S1}),st:skStale(1)};`);
  chk('ilk taslakta genişlik 40 → 50, taslaktan çıkınca kendiliğinden: 50·30·20 − iki delik',!q.st&&rel(q.v,30000-PI*36*8-PI*9*20),JSON.stringify(q));
  q=J(`const h=skEnts(2).every(e=>HID.has(e.id)),bar=$('#hidBar').classList.contains('on');skEnter(2);const v=skEnts(2).every(e=>!HID.has(e.id));skExit(true);const h2=skEnts(2).every(e=>HID.has(e.id));return {h,bar,v,h2};`);
  chk('katıya dönüşen taslak kapalıyken gizli (gizli şeridi çıkmaz), açınca görünür',q.h&&!q.bar&&q.v&&q.h2,JSON.stringify(q));
  q=J(`skEnter(2);const c=addEnt({t:'circle',c:[80,80,20],r:2,l:1});const n0=doc.skF.length,u0=undoStack.length,f=skFeat({sk:2,pr:[c.id],m:'cut',d:3});const r={f:!!f,n:doc.skF.length===n0,u:undoStack.length===u0};removeIds([c.id]);skExit(true);return r;`);
  chk('katıya değmeyen Kes uyarır, hiçbir şey değişmez',!q.f&&q.n&&q.u,JSON.stringify(q));
  /* D: iç içe şekil delik */
  q=J(`skNew(skFrame([0,0,1],[0,0,100]),{t:'xy'});const a=addEnt({t:'poly',pts:[[0,0,100],[20,0,100],[20,20,100],[0,20,100]],closed:true,l:1}),b=addEnt({t:'circle',c:[10,10,100],r:4,l:1});const f=skFeat({sk:3,pr:[a.id,b.id],m:'add',d:10});skExit(true);return {v:VOL(f.tg[0].id),id:f.tg[0].id};`);
  chk('iç içe: 20×20 içinde r4 daire delik olur: 4000 − π·16·10',rel(q.v,4000-PI*16*10),JSON.stringify(q));
  /* E: iki yöne ve ters yön */
  q=J(`skNew(skFrame([0,0,1],[0,0,200]),{t:'xy'});const a=addEnt({t:'poly',pts:[[0,0,200],[10,0,200],[10,10,200],[0,10,200]],closed:true,l:1});const f=skFeat({sk:4,pr:[a.id],m:'add',d:6,two:true});const b=occShape(byId(f.tg[0].id)),bb=OK.getBoundingBox(b);
    const a2=addEnt({t:'poly',pts:[[30,0,200],[40,0,200],[40,10,200],[30,10,200]],closed:true,l:1});const f2=skFeat({sk:4,pr:[a2.id],m:'add',d:6,rev:true});const bb2=OK.getBoundingBox(occShape(byId(f2.tg[0].id)));skExit(true);return {z0:bb.zmin,z1:bb.zmax,v:VOL(f.tg[0].id),r0:bb2.zmin,r1:bb2.zmax};`);
  chk('iki yöne 6: z 197…203; ters yön: z 194…200',rel(q.z0,197)&&rel(q.z1,203)&&rel(q.v,600)&&rel(q.r0,194)&&rel(q.r1,200),JSON.stringify(q));
  /* F: eğik yüz: kama yüzüne 10×10 iki yöne 6 → kamaya 10·10·3 eklenir */
  q=J(`const w=addEnt(primSolid('wedge',{a:[300,0,0],b:[400,40,0],h:60}));rebuildAll();let F=null;for(let i=0;i<12&&!F;i++){try{const I=faceInfo(w,i);if(I&&I.n&&(I.p||I.c)&&Math.abs(I.n[0])>.1&&Math.abs(I.n[2])>.1)F=I;}catch(_){}}const V0=VOL(w.id);const s=skNew(skFrame(F.n,F.p||F.c),{t:'face',e:w.id});
    const c=cnLoc(s,F.p||F.c),A=(x,y)=>cnWld(s,c[0]+x,c[1]+y);setTool('rect');tool.wp=skWp(s);tool.point(A(-5,-5));tool.point(A(5,5));setTool(null);const r=doc.entities[doc.entities.length-1];
    const f=skFeat({sk:s.id,pr:[r.id],m:'add',d:6,two:true});const id=f.tg[0].id;const f2=(()=>{const c2=addEnt({t:'circle',c:A(0,20),r:2,n:s.n.slice(),u:s.u.slice(),l:1});return skFeat({sk:s.id,pr:[c2.id],m:'cut',d:4});})();skExit(true);return {V0,v:VOL(id),r:r.sk,same:f.tg[0].id===f2.tg[0].id};`);
  chk('eğik yüzde iki yöne Yükselt: V + 10·10·3, sonra Kes r2 derinlik 4: − π·4·4',q.r!=null&&q.same&&rel(q.v,q.V0+300-PI*4*4,1e-8),JSON.stringify(q));
  /* G: araçla: taslak açıkken şekiller seçili gelir, derinliği yazınca uygular */
  q=J(`skNew(skFrame([0,0,1],[0,0,300]),{t:'xy'});addEnt({t:'circle',c:[0,0,300],r:2,l:1});addEnt({t:'poly',pts:[[10,0,300],[14,0,300],[14,4,300],[10,4,300]],closed:true,l:1});setTool('skext');tool.setOpt('add');const pk=tool.pk.size;tool.number(5);const f=doc.skF[doc.skF.length-1];return {pk,t:tool&&tool.name,m:f.m,d:f.d,n:f.pr.length,v:VOL(f.tg[0].id)};`);
  chk('araç: 2 şekil seçili başlar, 5 yazınca Yükselt (tek katı: π·4·5 + 4·4·5)',q.pk===2&&!q.t&&q.m==='add'&&q.d===5&&q.n===2&&rel(q.v,PI*4*5+80),JSON.stringify(q));
  q=J(`return [...document.querySelectorAll('#tree [data-skf]')].length;`);
  q=J(`$('#treeSec').open=true;uiTree();return [...document.querySelectorAll('#tree [data-skf]')].length;`);chk('Ağaç’ta taslak altında özellik satırları (9)',q===9,q);
  /* H: geri al + kaydet-aç + yükleme sonrası güncelleme */
  q=J(`const n0=doc.skF.length,v0=VOL(${S1});undo();const n1=doc.skF.length;redo();const n2=doc.skF.length;const d=JSON.parse(JSON.stringify(cleanDoc()));loadDoc(d);const p=doc.entities.find(e=>e.sk===1&&e.t==='poly');p.pts[2][1]=40;p.pts[3][1]=40;touch(p);const ok=skRebuild(1,true);return {n0,n1,n2,ok,v:VOL(${S1}),v0};`);
  chk('geri al: son özellik gider, yinele gelir; kaydet-aç sonrası taslak değişince yeniden kurulur (50·40·20 − delikler)',q.n1===q.n0-1&&q.n2===q.n0&&q.ok&&rel(q.v,40000-PI*36*8-PI*9*20),JSON.stringify(q));
  q=J(`const f=doc.skF.find(f=>f.sk===2&&f.m==='cut'&&!f.thru);pushUndo();f.d=12;skRebuild(2,true,true);const v=VOL(${S1});undo();return {v,v2:VOL(${S1}),d:doc.skF.find(f=>f.sk===2&&f.m==='cut'&&!f.thru).d};`);
  chk('derinlik 8 → 12 (Ağaç’taki ✎ gibi) ve geri al',rel(q.v,40000-PI*36*12-PI*9*20)&&rel(q.v2,40000-PI*36*8-PI*9*20)&&q.d===8,JSON.stringify(q));
  q=J(`setTool(null);submitCmd('yukselt');const a=tool&&tool.name;setTool(null);submitCmd('taslaktankati');const b=tool&&tool.name;setTool(null);return [a,b];`);chk('komut: yukselt → eski Yükselt, taslaktankati → Taslaktan katı',q[0]==='extrude'&&q[1]==='skext',JSON.stringify(q));
  log(`SONUÇ ${ok}/${n}`);return ok===n;}
