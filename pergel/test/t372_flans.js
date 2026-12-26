/* kenar flanşı (SolidWorks Edge Flange): hazır sacın ucuna büküm + parça — hacim, sanal köşe ölçüsü, açınım, taşı/aynala sonrası, geri al */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(er){log('✗ HATA '+String(er.message||er).slice(0,240));n++;return {ok:false,m:'hata'};}};const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));window.BB=id=>{const B=OK.getBoundingBox(occShape(byId(id)));return [B.xmin,B.xmax,B.ymin,B.ymax,B.zmin,B.zmax].map(x=>+x.toFixed(6));};})()`);await wait(500);
  /* L sac: XZ düzleminde, t 2, r 3, w 40 */
  let q=J(`const P=[[0,0,0],[100,0,0],[100,0,50]],N=k3Plane(P),R=smBuild(P,N,2,3,40,false);const e=addEnt(occEnt(R.h,1));e.shm={pts:P,N,t:2,r:3,w:40,mid:false};e.ad='Sac';return {id:e.id,V:VOL(e.id),N}`);
  const Vx0=2*40*(96+46+PI/2*4);chk('L sac hacmi 2·40·(142+2π)',rel(q.V,Vx0),q.V);const N=q.N;
  /* uca yakın ve sağa (+x) tıkla: uç e, flanş +x'e */
  q=J(`const e=byId(${q.id});const k=smFlPick(e.shm,[120,0,60]);const R=smFlangePts(e.shm,k.end,90,30,'out',k.sg);return {k,p:R.pts[R.pts.length-1],Lm:R.Lm}`);
  chk('tıklanan uç ve yan seçildi (son uç)',q.k&&q.k.end==='e',JSON.stringify(q.k));
  chk('dış sanal köşe: Lm = 30 − (t/2)·tan45 = 29, yeni nokta (129, 0, 50)',rel(q.Lm,29)&&rel(q.p[0],129)&&Math.abs(q.p[1])<1e-9&&rel(q.p[2],50),JSON.stringify(q.p));
  q=J(`const e=doc.entities.find(x=>x.shm);const k=smFlPick(e.shm,[120,0,60]);const r=smFlangeApply(e,k.end,90,30,'out',k.sg);return {ok:r.ok,m:r.msg,id:r.e&&r.e.id,nb:r.nb,V:r.e?VOL(r.e.id):0,B:r.e?BB(r.e.id):0,np:r.e?r.e.shm.pts.length:0,old:!!doc.entities.find(x=>x.id===e.id)}`);
  const Vx1=2*40*(96+42+25+2*PI/2*4);
  chk('flanş eklendi: 2 büküm, eski katı yerine yenisi',q.ok&&q.nb===2&&!q.old&&q.np===4,q.m);
  chk('hacim 2·40·(96 + 42 + 25 + 4π) formülle',rel(q.V,Vx1),q.V+' / '+Vx1);
  chk('dış yüz z = 51, flanş ucu x = 129: dış sanal köşeden (x 99) 30',q.B&&rel(q.B[5],51)&&rel(q.B[1],129),JSON.stringify(q.B));
  let id=q.id;
  /* açınım: orta çizgi K .5 → düzler + Σ |θ|(r + t/2) */
  q=J(`const e=byId(${id}),m=smFlat(e.shm,'mid'),a=smFlat(e.shm,'din');return {m:m.L,a:a.L,kD:a.kD,n:m.n}`);
  chk('açınım orta çizgi = 163 + 2·(π/2)·4',rel(q.m,163+4*PI),q.m);
  const kD=(.65+.5*Math.log10(3/2))/2;chk('açınım DIN 6935 = 163 + 2·(π/2)·(3 + K·2), K = k/2',rel(q.a,163+PI*(3+kD*2)),q.a);
  /* baş uçta iç sanal köşe, aşağı (−z): L 20 → Lm 21, yeni nokta (0,0,−21) */
  q=J(`const e=byId(${id});const k=smFlPick(e.shm,[-10,0,-10]);const r=smFlangeApply(e,k.end,90,20,'in',k.sg);return {k,ok:r.ok,m:r.msg,id:r.e&&r.e.id,p:r.e&&r.e.shm.pts[0],V:r.e?VOL(r.e.id):0,B:r.e?BB(r.e.id):0}`);
  chk('baş uç, aşağı yan',q.k&&q.k.end==='s',JSON.stringify(q.k));
  chk('iç sanal köşe: Lm = 20 + 1 = 21, yeni nokta (0, 0, −21)',q.p&&Math.abs(q.p[0])<1e-9&&rel(q.p[2],-21),JSON.stringify(q.p));
  const Vx2=2*40*((100-8)+42+25+(21-4)+3*PI/2*4);chk('hacim 3 büküm formülle',rel(q.V,Vx2),q.V+' / '+Vx2);
  chk('alt flanşın dış yüzü x = −1, alt uç z = −21',q.B&&rel(q.B[4],-21)&&rel(q.B[0],-1),JSON.stringify(q.B));
  id=q.id;
  /* 45° ve orta çizgi */
  q=J(`const P=[[0,0,0],[100,0,0]],e=addEnt(occEnt(smBuild(P,[0,1,0],2,3,40,false).h,1));e.shm={pts:P,N:[0,1,0],t:2,r:3,w:40,mid:false};const k=smFlPick(e.shm,[110,0,5]);const r=smFlangeApply(e,k.end,45,30,'mid',k.sg);const p=r.e.shm.pts[2];return {k,p,V:VOL(r.e.id),id:r.e.id}`);
  const c45=Math.cos(PI/4),T45=4*Math.tan(PI/8);chk('45° orta çizgi: yeni nokta (100 + 30cos45, 0, ±30sin45)',q.p&&rel(q.p[0],100+30*c45)&&rel(Math.abs(q.p[2]),30*c45),JSON.stringify(q.p));
  chk('45° hacim 2·40·(100 − T + 30 − T + (π/4)·4), T = 4tan22,5°',rel(q.V,2*40*(100-T45+30-T45+PI/4*4)),q.V);
  ev(`removeIds([${q.id}]);`);
  /* taşı: orta çizgi verisi de taşınır, taşındıktan sonra flanş yerinde */
  q=J(`const e=byId(${id});pushUndo();xfEnt(e,{k:'m',d:[10,20,30]});const B0=BB(e.id);const k=smFlPick(e.shm,[140,20,90]);const r=smFlangeApply(e,k.end,90,10,'out',k.sg);return {p0:e.shm.pts[0],ok:r.ok,B0,B:BB(r.e.id),id:r.e.id}`);
  chk('taşınınca orta çizgi de taşındı (0,0,−21) → (10,20,9)',q.p0&&rel(q.p0[0],10)&&rel(q.p0[1],20)&&rel(q.p0[2],9),JSON.stringify(q.p0));
  chk('taşıdıktan sonra flanş eski katının yerinde (y aralığı ve x alt sınırı aynı)',q.ok&&rel(q.B[2],q.B0[2])&&rel(q.B[3],q.B0[3])&&rel(q.B[0],q.B0[0]),JSON.stringify([q.B0,q.B]));
  id=q.id;
  /* aynala: N ve noktalar aynalanır, açınım boyu aynı kalır */
  q=J(`const e=byId(${id}),L0=smFlat(e.shm,'mid').L,V0=VOL(e.id);xfEnt(e,{k:'f',a:[0,0,0],b:[0,1,0]});const e2=byId(${id});const L1=smFlat(e2.shm,'mid').L;const k=smFlPick(e2.shm,e2.shm.pts[e2.shm.pts.length-1].map((x,i)=>x+(i===2?5:0)));const r=smFlangePts(e2.shm,k.end,90,10,'out',k.sg);const R=smBuild(r.pts,e2.shm.N,e2.shm.t,e2.shm.r,e2.shm.w,false);return {L0,L1,V0,V1:VOL(e2.id),ok:R.ok}`);
  chk('aynaladıktan sonra açınım boyu ve hacim aynı, sac yeniden kurulabiliyor',rel(q.L0,q.L1)&&rel(q.V0,q.V1,1e-7)&&q.ok,JSON.stringify(q));
  /* taşınan/aynalanan/döndürülen sacın verisi katıyla aynı yerde: veriden yeniden kurulan sac aynı kutuyu verir */
  q=J(`const e=byId(${id});xfEnt(e,{k:'r',b:[5,5,0],a:30});const s=e.shm,R=smBuild(s.pts,s.N,s.t,s.r,s.w,s.mid),B=OK.getBoundingBox(R.h),A=BB(e.id),C=[B.xmin,B.xmax,B.ymin,B.ymax,B.zmin,B.zmax].map(x=>+x.toFixed(6));return {A,C}`);
  chk('aynala + 30° döndür sonrası veriden kurulan sac katıyla aynı kutuda',JSON.stringify(q.A)===JSON.stringify(q.C),JSON.stringify(q));
  /* geri al */
  q=J(`const n0=doc.entities.filter(x=>x.shm).length;undo();const e=doc.entities.find(x=>x.shm);return {n0,np:e&&e.shm.pts.length,V:e?VOL(e.id):0}`);
  chk('geri al: bir önceki sac (4 nokta → 4 nokta, taşınmamış)',q.V>0&&q.np>=4,JSON.stringify(q));
  /* uyarılar */
  q=J(`const P=[[0,0,0],[100,0,0]],sm={pts:P,N:[0,1,0],t:2,r:3,w:40,mid:false};const a=smFlangePts(sm,'e',90,0.5,'out',1),b=smFlangePts(sm,'e',180,10,'out',1);const c=smFlangePts(sm,'e',90,3,'mid',1);const R=smBuild(c.pts,[0,1,0],2,3,40,false);return {a:a.ok,b:b.ok,c:R.ok,m:R.msg}`);
  chk('çok kısa / 180° / büküme sığmayan flanş uyarı verir',!q.a&&!q.b&&!q.c,JSON.stringify(q));
  /* eski kayıt: e.sm nesnesi e.shm'e taşınır */
  q=J(`const d=JSON.parse(JSON.stringify(doc));const s=d.entities.find(x=>x.shm);s.sm=s.shm;delete s.shm;loadDoc(d);const e=doc.entities.find(x=>x.shm);return {ok:!!e&&!doc.entities.some(x=>x.sm&&typeof x.sm==='object')}`);
  chk('eski kayıttaki sac verisi yeni adına taşınır',q.ok);
  /* Özellikler'de sac bilgisi */
  q=J(`const e=doc.entities.find(x=>x.shm);sel=new Set([e.id]);selChanged();uiProps();const t=document.querySelector('#props')?document.querySelector('#props').innerText:document.body.innerText;return {a:/Açınım boyu/.test(t),b:/DIN 6935/.test(t),c:/YABANCI STANDART/.test(t),d:/Orta çizgi/.test(t)}`);
  chk('Özellikler: açınım boyu DIN 6935 (YABANCI STANDART) ve orta çizgi satırı',q.a&&q.b&&q.c&&q.d,JSON.stringify(q));
  /* araç */
  chk('araç menüde, kartta, adlı',J(`return !!document.querySelector('[data-tool="smflange"]')&&!!HOWTO.smflange&&L('t_smflange')==='Kenar flanşı'`));
  q=J(`setTool('smflange');const p=tool.panel().map(x=>x.k);setTool(null);return p`);chk('yan kutu: uzunluk, açı, ölçü yeri, genişlik',JSON.stringify(q)==='["L","a","ref","gn"]',JSON.stringify(q));
  ev(`S.lang='en';buildStatic();`);await wait(200);chk('EN ad',J(`return L('t_smflange')==='Edge flange'`));ev(`S.lang='tr';buildStatic();`);await wait(200);
  chk('hata kaydı boş',J(`return (window.__errs||[]).length===0`),J(`return (window.__errs||[]).slice(0,3)`));
  log(`SONUÇ: ${ok}/${n}`);}
