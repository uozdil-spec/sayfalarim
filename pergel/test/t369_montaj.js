/* Montaj ilişkileri: yüz yüze / hizalı / mesafe / eşmerkezli; sabit parça taşınınca bağlı parça gelir; değiştir, bastır, sil, geri al, kaydet-aç; geçmişli katı taşınınca geçmiş çalışmaya devam eder */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{try{${c}}catch(e){return {ERR:e.message,ST:e.stack.split(String.fromCharCode(10)).slice(0,8).join(' / ')};}})())`));const near=(a,b,t=1e-6)=>Array.isArray(a)&&a.length===b.length&&a.every((q,i)=>Math.abs(q-b[i])<=t);
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.snOnly=false;S.alKeep=true;
    window.MK=(x,y,z,dx,dy,dz)=>addEnt(occEnt(OK.translate(OK.makeBox(dx,dy,dz),x,y,z),1));
    window.BB=id=>{const b=OK.getBoundingBox(occShape(byId(id)));return [b.xmin,b.xmax,b.ymin,b.ymax,b.zmin,b.zmax].map(v=>Math.round(v*1e6)/1e6);};
    window.PL=(id,p,nn)=>({id,k:'p',p,n:nn});window.CY=(id,c,ax)=>({id,k:'c',c,ax,p:c});
    window.MATE=(m,a,b,v,fl)=>{const J={m,a,b,ids:[a.id],flip:!!fl,v};alRun(J,true);return J.mt;};})()`);await wait(300);
  /* 1 yüz yüze: B'nin altı A'nın üstüne */
  let q=J(`const A=MK(0,0,0,100,100,20),B=MK(300,0,0,40,40,30);window.A=A.id;window.B=B.id;MATE('mate',PL(B.id,[320,20,0],[0,0,-1]),PL(A.id,[50,50,20],[0,0,1]));return {b:BB(B.id),fx:doc.mtFix,n:doc.mt.length};`);
  chk('yüz yüze: B 20..50 m yükseklikte, A sabit',q.b[4]===20&&q.b[5]===50&&q.fx.length===1&&q.n===1,JSON.stringify(q));
  q=J(`const b=BB(B);MATE('align',PL(B,[b[0],(b[2]+b[3])/2,(b[4]+b[5])/2],[-1,0,0]),PL(A,[0,50,10],[-1,0,0]));const b2=BB(B);MATE('align',PL(B,[(b2[0]+b2[1])/2,b2[2],(b2[4]+b2[5])/2],[0,-1,0]),PL(A,[50,0,10],[0,-1,0]));return {b:BB(B),n:doc.mt.length};`);
  chk('iki hizalı: B köşeye oturur (0..40, 0..40, 20..50)',near(q.b,[0,40,0,40,20,50])&&q.n===3,JSON.stringify(q));
  /* 2 sabit parça taşınır → B gelir */
  q=J(`pushUndo();xfEnt(byId(A),{k:'m',d:[50,30,10]});mtFlush();return {a:BB(A),b:BB(B)};`);
  chk('A (50,30,10) taşınınca B gelir',near(q.b,[50,90,30,70,30,60]),JSON.stringify(q));
  q=J(`pushUndo();xfEnt(byId(A),{k:'r',a:90,b:[50,30,0]});mtFlush();return {a:BB(A),b:BB(B)};`);
  chk('A 90° döndürülünce B onunla döner (köşe -50..? hizalı)',near(q.b,[10,50,30,70,30,60])&&near(q.a,[-50,50,30,130,10,30]),JSON.stringify(q));
  q=J(`undo();undo();return {a:BB(A),b:BB(B)};`);chk('iki geri al: A ve B ilk yerlerinde',near(q.a,[0,100,0,100,0,20])&&near(q.b,[0,40,0,40,20,50]),JSON.stringify(q));
  /* 3 serbest parça taşınır → ilişkiler yerinde tutar */
  q=J(`pushUndo();xfEnt(byId(B),{k:'m',d:[200,0,0]});const r=mtFlush();return {b:BB(B),r};`);chk('tam bağlı B taşınınca ilişkiler yerinde tutar',near(q.b,[0,40,0,40,20,50]),JSON.stringify(q));
  /* 4 değiştir: yüz yüze → mesafe 15 */
  q=J(`const m=doc.mt[0];pushUndo();m.k='dist';m.v=15;mtSolve();return BB(B);`);chk('yüz yüze → mesafe 15: B 35..65',near(q,[0,40,0,40,35,65]),JSON.stringify(q));
  q=J(`const m=doc.mt[0];pushUndo();m.off=true;mtSolve();pushUndo();xfEnt(byId(A),{k:'m',d:[0,0,7]});mtFlush();return {b:BB(B),a:BB(A)};`);chk('mesafe bastırıldı: A yukarı 7, B yükseklikte yerinde (yalnız yanlar bağlı)',near(q.b,[0,40,0,40,35,65])&&q.a[5]===27,JSON.stringify(q));
  q=J(`undo();undo();const m=doc.mt[0];return {off:!!m.off,b:BB(B)};`);chk('geri al: bastırma kalkar',!q.off&&near(q.b,[0,40,0,40,35,65]),JSON.stringify(q));
  /* 5 eşmerkezli: delikli plaka + pim */
  q=J(`const PP=addEnt(occEnt(OK.cut(OK.translate(OK.makeBox(60,60,10),500,0,0),OK.translate(OK.makeCylinder(5,10),530,30,0)),1)),CC=addEnt(occEnt(OK.translate(OK.makeCylinder(5,40),700,100,50),1));window.P=PP.id;window.C=CC.id;
    MATE('conc',CY(C,[700,100,50],[0,0,1]),CY(P,[530,30,0],[0,0,1]));MATE('align',PL(C,[530,30,50],[0,0,-1]),PL(P,[510,10,0],[0,0,-1]));return {c:BB(C),fx:doc.mtFix};`);
  chk('eşmerkezli + alt hizalı: pim deliğin ekseninde, altı plakanın altında',near(q.c,[525,535,25,35,0,40]),JSON.stringify(q));
  q=J(`pushUndo();xfEnt(byId(P),{k:'r',a:30,b:[500,0,0]});mtFlush();const c=BB(C),x=500+30*Math.cos(Math.PI/6)-30*Math.sin(Math.PI/6),y=30*Math.sin(Math.PI/6)+30*Math.cos(Math.PI/6);return {cx:(c[0]+c[1])/2,cy:(c[2]+c[3])/2,x,y,z:c[4]};`);
  chk('plaka 30° dönünce pim deliğiyle gelir',Math.abs(q.cx-q.x)<1e-6&&Math.abs(q.cy-q.y)<1e-6&&Math.abs(q.z)<1e-6,JSON.stringify(q));
  /* 6 Ağaç */
  q=J(`$('#treeSec').open=true;uiTree();return {m:[...document.querySelectorAll('#tree .trM')].map(x=>x.textContent.replace(/[✎⏸▶×]/g,'').trim()),p:[...document.querySelectorAll('#tree .trP')].length};`);
  chk('Ağaç: İlişkiler 5 satır + parçalar',q.m.length===5&&/Mesafe|mesafe/.test(q.m[0])&&q.p===4,JSON.stringify(q));
  q=J(`const r=[...document.querySelectorAll('#tree .trM')][4];r.querySelector('[data-t=mtd]').click();const n1=doc.mt.length;undo();return {n1,n2:doc.mt.length};`);chk('ilişkiyi sil (4), geri al (5)',q.n1===4&&q.n2===5,JSON.stringify(q));
  q=J(`const r=document.querySelector('#tree .trP[data-mtp="'+C+'"] [data-t=mtf]');r.click();const f1=doc.mtFix.includes(C);undo();return {f1,f2:doc.mtFix.includes(C)};`);chk('sabitle / geri al',q.f1&&!q.f2,JSON.stringify(q));
  /* 7 kaydet-aç */
  q=J(`const d=JSON.parse(JSON.stringify(doc));loadDoc(d);pushUndo();xfEnt(byId(A),{k:'m',d:[0,100,0]});mtFlush();return {b:BB(B),n:doc.mt.length};`);chk('kaydet-aç sonrası ilişkiler çalışır',near(q.b,[0,40,100,140,35,65])&&q.n===5,JSON.stringify(q));
  /* 8 geçmişli katı taşınır/döndürülür, geçmiş düzenlenebilir */
  q=J(`skNew(skFrame([0,0,1],[0,0,0]),{t:'xy'});const r=addEnt({t:'poly',pts:[[2000,0,0],[2040,0,0],[2040,30,0],[2000,30,0]],closed:true,l:1});const f=skFeat({sk:doc.sk[doc.sk.length-1].id,pr:[r.id],m:'add',d:20});skExit(true);const id=f.tg[0].id,e=byId(id);
    const rr=holeCut(e,[2020,15,20],[0,0,1],{ty:'d',d:4,dp:0});hfHole(e,[2020,15,20],[0,0,1],{ty:'d',d:4,dp:0},rr);
    pushUndo();xfEnt(byId(id),{k:'m',d:[100,0,0]});rigidXf(byId(id),[2120,15,10],[1,0,0],Math.PI/2,[0,0,0]);const v0=Math.abs(OK.getVolume(occShape(byId(id))));
    const ok1=hfOk(id),F=hfChain(id)[0],R=hfApply(F,()=>{F.d=30;});const b=BB(id);const v=Math.abs(OK.getVolume(occShape(byId(id))));return {ok1,R,b,v,v0};`);
  chk('geçmişli katı taşınıp döndürülünce geçmiş açık kalır; Yükselt 20 → 30 yerinde',q.ok1&&Math.abs(q.v0-(24000-Math.PI*4*20))<1e-6&&Math.abs(q.v-(36000-Math.PI*4*30))<1e-6&&near(q.b,[2100,2140,-5,25,-5,25]),JSON.stringify(q));
  log(`SONUÇ ${ok}/${n}`);return true;}
