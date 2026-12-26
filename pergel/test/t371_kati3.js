/* katı araçları 3. grup: sac metal + açınım, kaynaklı profil, ayırma çizgisi, eğrilik, 3B taslak, yapılandırma — formülle */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,240));n++;return {ok:false,m:'hata'};}};const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.snOnly=false;window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));})()`);await wait(500);
  /* 1 SAC: L, t 2, r 3, w 40 */
  let q=J(`const P=[[0,0,0],[100,0,0],[100,0,50]],N=k3Plane(P),R=smBuild(P,N,2,3,40,false);if(!R.ok)return {ok:false,m:R.msg};const e=addEnt(occEnt(R.h,1));e.shm={pts:P,N,t:2,r:3,w:40,mid:false};
    const rad=OK.getSubShapes(R.h,'face').map(f=>{const d=OK.surfaceData(f);return d.kind==='cylinder'?+d.radius.toFixed(9):null;}).filter(x=>x!=null).sort();const B=OK.getBoundingBox(R.h);return {ok:true,id:e.id,V:R.V,N,rad,B:[B.xmin,B.xmax,B.ymin,B.ymax,B.zmin,B.zmax].map(x=>+x.toFixed(6)),nb:R.bends.length}`);
  chk('L sac kuruldu, 1 büküm',q.ok&&q.nb===1,q.m||JSON.stringify(q.N));
  if(q.ok){const Vx=2*40*(96+46+PI/2*4);chk('sac hacmi t·w·(düz + θ·(r+t/2)) = 2·40·(142+2π) = '+Vx.toFixed(6),rel(q.V,Vx,1e-9),q.V);chk('büküm yüzleri iç 3, dış 5',JSON.stringify(q.rad)==='[3,5]',JSON.stringify(q.rad));chk('dış ölçü: x −1..101, z −1..50',JSON.stringify([q.B[0],q.B[1],q.B[4],q.B[5]])==='[0,101,-1,50]',JSON.stringify(q.B));}
  const SM=q.id;
  q=J(`const e=byId(${SM}),a=smFlat(e.shm,'din'),m=smFlat(e.shm,'mid');return {a:a.L,k:a.kD,m:m.L,bands:a.bands}`);
  {const k=.65+.5*Math.log10(1.5),La=142+PI/2*(3+k/2*2),Lm=142+PI/2*4;chk('DIN 6935 k = 0,65 + 0,5·log(r/s) = '+k.toFixed(6),rel(q.k*2,k,1e-12),q.k*2);chk('açınım DIN: 142 + π/2·(3 + k·2/2) = '+La.toFixed(6),rel(q.a,La,1e-12),q.a);chk('açınım orta çizgi (yerli kuralsız): 142 + 2π = '+Lm.toFixed(6),rel(q.m,Lm,1e-12),q.m);chk('büküm bandı 96 … 96 + BA',q.bands&&rel(q.bands[0][0],96,1e-12)&&rel(q.bands[0][1]-q.bands[0][0],La-142,1e-12),JSON.stringify(q.bands));}
  q=J(`const R=smFlatEnts(byId(${SM}),'din',[0,200,0]);const r=R.ents[0];return {L:r.pts[1][0]-r.pts[0][0],W:r.pts[2][1]-r.pts[1][1],n:R.ents.length}`);chk('açınım levhası L × 40, büküm çizgileri + yazı',q.W===40&&q.n===5,JSON.stringify(q));
  q=J(`const e=byId(${SM});showSmFlat(e);const t=document.querySelector('#modal.on .body').textContent;closeModal(false);return t`);chk('açınım penceresinde YABANCI STANDART + YERLİ satır + fark',/YABANCI STANDART/.test(q)&&/YERLİ/.test(q)&&/Fark/.test(q));
  /* Z sac: iki ters büküm */
  q=J(`const P=[[0,0,0],[50,0,0],[50,0,30],[100,0,30]],R=smBuild(P,k3Plane(P),1.5,2,20,true);return R.ok?{V:R.V,nb:R.bends.length,B:(()=>{const B=OK.getBoundingBox(R.h);return [B.ymin,B.ymax]})()}:{m:R.msg}`);
  {const Rm=2.75,T=Rm,Vx=1.5*20*((50-T)+(30-2*T)+(50-T)+2*PI/2*Rm);chk('Z sac, iki büküm, hacim formülle = '+Vx.toFixed(6),q.nb===2&&rel(q.V,Vx,1e-9),q.V);chk('iki yöne (simetrik): y −10..10',q.B&&rel(q.B[0],-10,1e-6)&&rel(q.B[1],10,1e-6),JSON.stringify(q.B));}
  q=J(`const P=[[0,0,0],[5,0,0],[5,0,30]],R=smBuild(P,k3Plane(P),2,8,20,false);return {ok:R.ok,m:R.msg}`);chk('büküm yarıçapı sığmazsa uyarı',!q.ok&&/sığmıyor/.test(q.m),q.m);
  /* 2 KAYNAKLI PROFİL: 1000 kare, kutu 40×40×3, ortada T çubuk */
  ev(`loadDoc(newDoc())`);await wait(200);
  q=J(`const segs=wSegs([{t:'poly',pts:[[0,0,0],[1000,0,0],[1000,1000,0],[0,1000,0]],closed:true},{t:'line',p1:[500,0,0],p2:[500,1000,0]}]);const pr={k:'kutu',b:40,h:40,t:3},M=wBuild(segs,pr),ids=[];for(const m of M){const e=addEnt(occEnt(m.h,1));e.wm={nm:wName(pr),A:wProfA(pr),L:m.L,Lmax:m.Lmax,ang:m.ang,pr};ids.push(e.id);}
    return {n:M.length,V:M.map(m=>m.V),Lmax:M.map(m=>+m.Lmax.toFixed(6)),ang:M.map(m=>m.ang.map(a=>+a.toFixed(6))),ids,A:wProfA(pr)}`);
  chk('5 çubuk kuruldu',q.n===5,JSON.stringify(q.ang));
  if(q.n===5){const A=40*40-34*34;chk('profil alanı 40² − 34² = 444',q.A===A);chk('gönyeli 4 çubuk: her biri A·1000 = 444000 (gönye eksen boyunu korur)',q.V.slice(0,4).every(v=>rel(v,A*1000,1e-9)),JSON.stringify(q.V));
    chk('gönye uç açıları 45°',q.ang.slice(0,4).every(a=>a[0]===45&&a[1]===45),JSON.stringify(q.ang));chk('uzun nokta boyu 1000 + 40 = 1040',q.Lmax.slice(0,4).every(x=>x===1040),JSON.stringify(q.Lmax));
    chk('T çubuğu ana çubuklara kırpıldı: A·(1000 − 40) = 426240',rel(q.V[4],A*960,1e-9),q.V[4]);
    const r=J(`return interfFind([${q.ids}].map(byId)).length`);chk('çubuklar birbirine girmiyor (çakışma 0)',r===0,r);
    const c=J(`return wCutRows([${q.ids}].map(byId)).map(g=>[g.n,+g.Lmax.toFixed(6)])`);chk('kesim listesi: 4 × 1040 gönyeli, 1 × 960 dik',JSON.stringify(c)==='[[4,1040],[1,960]]',JSON.stringify(c));}
  q=J(`const segs=wSegs([{t:'line',p1:[0,0,0],p2:[0,0,500]}]),M=wBuild(segs,{k:'boru',D:48.3,t:3.2});return {V:M[0].V}`);{const Vx=PI*(48.3**2-41.9**2)/4*500;chk('düşey boru Ø48,3×3,2 × 500: π(D²−d²)/4·L',rel(q.V,Vx,1e-9),q.V);}
  /* 3 AYIRMA ÇİZGİSİ: kesik piramit (alt 10, üst 4, h 6) */
  q=J(`const e=addEnt(primSolid('pyramid',{c:[300,0,0],R:Math.SQRT2*5,h:6,n:4,t:Math.SQRT2*2,a0:Math.PI/4}));const R=draftAnalysis(e,[0,0,1],1);return {c:R.faces.map(f=>f.c).sort().join(''),pl:R.pl.length,L:R.Lpl,ang:R.faces.map(f=>+f.lo.toFixed(6)).sort((a,b)=>a-b),id:e.id}`);
  {const a=Math.atan(6/3)/PI*180;chk('kesik piramit: 1 ters (alt), 5 çekme yönünde',q.c==='nppppp',q.c);chk('yan yüz eğimi 90 − atan(6/3) = '+(90-a).toFixed(6)+'°',rel(q.ang[1],90-a,1e-7),JSON.stringify(q.ang));chk('ayırma çizgisi alt kenarlar: 4 kenar, 40',q.pl===4&&rel(q.L,40,1e-9),q.L);}
  const PYR=q.id;q=J(`const e=addEnt({t:'box',p:[400,0,0],sx:10,sy:10,sz:5});const R=draftAnalysis(e,[0,0,1],1);return {c:R.faces.map(f=>f.c).sort().join(''),pl:R.pl.length}`);chk('dik duvarlı kutu: 4 yüz eğim istiyor, ayırma çizgisi yok',q.c==='npzzzz'&&q.pl===0,JSON.stringify(q));
  ev(`setTool('parting')`);await wait(100);ev(`(()=>{const e=byId(${PYR});const R=draftAnalysis(e,[0,0,1],1);anlShow('dr',e,R.faces.map(q=>({f:q.f,col:DRC[q.c]})));})()`);await wait(200);
  q=J(`return {n:doc.entities.filter(e=>e.anl).length,hid:HID.has(${PYR})}`);chk('analiz yüzleri eklendi, katı gizli',q.n===6&&q.hid,JSON.stringify(q));ev(`setTool('line')`);await wait(100);q=J(`return {n:doc.entities.filter(e=>e.anl).length,hid:HID.has(${PYR})}`);chk('başka araçta analiz kalkar, katı görünür',q.n===0&&!q.hid,JSON.stringify(q));ev(`setTool(null)`);
  /* 4 EĞRİLİK */
  q=J(`const s=addEnt({t:'sphere',c:[0,0,500],r:10}),c=addEnt({t:'cyl',c:[100,0,500],r:5,h:20});const a=curvFaces(s),b=curvFaces(c);return {s:a.map(f=>[+f.kmin.toFixed(9),+f.kmax.toFixed(9)]),c:b.map(f=>[f.ty,+f.kmin.toFixed(9),+f.kmax.toFixed(9)])}`);
  chk('küre r 10: k = 0,1 her yerde',q.s.length===1&&q.s[0][0]===.1&&q.s[0][1]===.1,JSON.stringify(q.s));chk('silindir r 5: en büyük 0,2, en küçük 0; tabanlar düz',q.c.some(x=>x[1]===0&&x[2]===.2)&&q.c.filter(x=>x[2]===0).length===2,JSON.stringify(q.c));
  /* 5 3B TASLAK */
  ev(`setTool('sk3d')`);await wait(100);ev(`(()=>{tool.point([0,0,0]);tool.point([100,0,0]);tool.key('yz');tool.point([100,50,80]);tool.enter();})()`);await wait(100);
  q=J(`const e=doc.entities[doc.entities.length-1];return {t:e.t,s3:e.s3,pts:e.pts,pl:S.s3P}`);chk('3B taslak: 3 noktalı uzay çoklu çizgisi, düzlem YZ',q.t==='poly'&&q.s3===1&&JSON.stringify(q.pts)==='[[0,0,0],[100,0,0],[100,50,80]]'&&q.pl==='yz',JSON.stringify(q));
  q=J(`S.s3P='zx';const T={pts:[[10,20,30]]};const old=window.tool;return planePt(800,500,[10,20,30],[0,1,0])`);chk('ZX düzleminde nokta son noktanın y = 20 düzleminde',q&&rel(q[1],20,1e-9),JSON.stringify(q));ev(`S.s3P='xy';setTool(null)`);
  /* 6 YAPILANDIRMA */
  ev(`loadDoc(newDoc())`);await wait(200);
  q=J(`skNew(skFrame([0,0,1],[0,0,0]),{t:'xy'});const r=addEnt({t:'poly',pts:[[0,0,0],[40,0,0],[40,30,0],[0,30,0]],closed:true,l:1});const f=skFeat({sk:1,pr:[r.id],m:'add',d:20});skExit(true);const id=f.tg[0].id;window.S0=id;
    const a=cfgSave('Kısa');hfApply(f,()=>{f.d=40;});const b=cfgSave('Uzun');const v1=VOL(id);cfgApply(a.id);const v2=VOL(id);const g=cfgApply(b.id);const v3=VOL(id);return {v1,v2,v3,n:doc.cfg.L.length,act:doc.cfg.act===b.id,g}`);
  chk('yapılandırma: Uzun 48000 → Kısa 24000 → Uzun 48000',rel(q.v1,48000)&&rel(q.v2,24000)&&rel(q.v3,48000)&&q.n===2&&q.act,JSON.stringify(q));
  q=J(`undo();return VOL(window.S0)`);chk('geri al: Kısa yapılandırmaya döner (24000)',rel(q,24000),q);
  ev(`showCfg()`);await wait(100);chk('yapılandırma penceresi: 2 satır, Uygula',J(`return document.querySelectorAll('#modal.on [data-cfa]').length`)===2);ev(`closeModal(false)`);
  q=J(`const s=JSON.stringify(cleanDoc?cleanDoc(doc):doc);return /"cfg"/.test(s)`);chk('yapılandırmalar çizimle kaydedilir',q);
  /* araçlar */
  for(const t of ['sheet','smflat','weld','cutlist','parting','curvan','sk3d','config'])chk('araç '+t+' menüde, kartta, adlı',J(`return !!document.querySelector('[data-tool="${t}"]')&&!!HOWTO.${t}&&L('t_${t}')!=='t_${t}'`));
  ev(`S.lang='en';buildStatic();`);await wait(200);chk('EN adlar',J(`return L('t_sheet')==='Sheet metal'&&L('t_config')==='Configurations'`));ev(`S.lang='tr';buildStatic();`);await wait(200);
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`),J(`return (window.__errs||[]).slice(0,3)`));
  log(`SONUÇ: ${ok}/${n}`);}
