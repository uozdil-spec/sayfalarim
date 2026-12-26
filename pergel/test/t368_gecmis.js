/* Geçmiş ağacı: katının işlemleri (taslaktan Yükselt/Kes, Delik) sırayla; değiştir, bastır, sil → baştan kurma; hacimler formülle; geçmiş dışı değişiklik korunur */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');S.snOnly=false;setView('iso');window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));})()`);await wait(500);
  let q=J(`skNew(skFrame([0,0,1],[0,0,0]),{t:'xy'});const r=addEnt({t:'poly',pts:[[0,0,0],[40,0,0],[40,30,0],[0,30,0]],closed:true,l:1});const f=skFeat({sk:1,pr:[r.id],m:'add',d:20});skExit(true);
    skNew(skFrame([0,0,1],[0,0,20]),{t:'face',e:f.tg[0].id});const c=addEnt({t:'circle',c:[20,15,20],r:5,l:1});skFeat({sk:2,pr:[c.id],m:'cut',d:8});skExit(true);
    const e=byId(f.tg[0].id),rr=holeCut(e,[8,8,20],[0,0,1],{ty:'d',d:4,dp:0});const h=hfHole(e,[8,8,20],[0,0,1],{ty:'d',d:4,dp:0},rr);return {id:e.id,v:VOL(e.id),same:h.tg[0].id===e.id,n:hfChain(e.id).length};`);
  const S=q.id,V0=24000-PI*25*8-PI*4*20;chk('Yükselt 20 → Kes r5 8 → Delik Ø4 boydan boya: 3 işlem, katı aynı',q.n===3&&q.same&&rel(q.v,V0),JSON.stringify(q));
  q=J(`$('#treeSec').open=true;uiTree();return [...document.querySelectorAll('#tree .trH')].map(x=>x.textContent.replace(/[✎⏸▶×]/g,'').trim());`);
  chk('Ağaç’ta katının altında Geçmiş: 3 satır, sırayla',q.length===3&&/^1\. Yükselt · 20/.test(q[0])&&/^2\. Kes · 8/.test(q[1])&&/^3\. Delik Ø4/.test(q[2]),JSON.stringify(q));
  q=J(`const f=hfChain(${S})[1];hfApply(f,()=>{f.d=12;});return VOL(${S});`);chk('Kes derinliği 8 → 12: 24000 − π·25·12 − π·4·20',rel(q,24000-PI*25*12-PI*4*20),q);
  q=J(`const f=hfChain(${S})[1];hfApply(f,()=>{f.off=true;});const v=VOL(${S});uiTree();const t=document.querySelector('#tree .trH.off')&&document.querySelector('#tree .trH.off').textContent;hfApply(f,()=>{f.off=false;});return {v,t,v2:VOL(${S})};`);
  chk('Kes bastırılınca yalnız delik kalır, açınca geri gelir',rel(q.v,24000-PI*4*20)&&/bastırıldı/.test(q.t)&&rel(q.v2,24000-PI*25*12-PI*4*20),JSON.stringify(q));
  q=J(`const f=hfChain(${S})[2];hfApply(f,()=>{f.V=Object.assign({},f.V,{d:6});});return VOL(${S});`);chk('Delik Ø4 → Ø6',rel(q,24000-PI*25*12-PI*9*20),q);
  q=J(`const f=hfChain(${S})[2];hfAct(f,'hfd',${S});const v=VOL(${S}),n1=hfChain(${S}).length;undo();return {v,n1,n2:hfChain(${S}).length,v2:VOL(${S})};`);
  chk('Deliği sil (n 2), geri al (n 3)',rel(q.v,24000-PI*25*12)&&q.n1===2&&q.n2===3&&rel(q.v2,24000-PI*25*12-PI*9*20),JSON.stringify(q));
  q=J(`const f=hfChain(${S})[0],n0=undoStack.length;hfAct(f,'hfo',${S});hfAct(f,'hfd',${S});return {off:!!f.off,n:hfChain(${S}).length,u:undoStack.length===n0};`);chk('katıyı oluşturan Yükselt bastırılmaz/silinmez',!q.off&&q.n===3&&q.u,JSON.stringify(q));
  /* yuvarlatma geçmişin üstünde kalır */
  q=J(`const e=byId(${S}),h=occShape(e),E=OK.getSubShapes(h,'edge');let best=-1,bz=-1;E.forEach((ed,i)=>{const b=OK.getBoundingBox(ed);if(Math.abs(b.xmin-40)<1e-6&&Math.abs(b.xmax-40)<1e-6&&Math.abs(b.ymin-30)<1e-6&&Math.abs(b.ymax-30)<1e-6)best=i;});const en=occEdgeOp(e,[best],'r',2);window.S2=en.id;
    const v=VOL(en.id),n=hfChain(en.id).length;const f=hfChain(en.id)[1];hfApply(f,()=>{f.d=5;});const e2=byId(window.S2);return {best,v,n,fe:e2.fe&&e2.fe.length,v2:VOL(window.S2)};`);
  const VF=(4-PI)*4*20;chk('köşe yuvarlatma r2 sonrası Kes 12 → 5: yuvarlatma kalır (hacim formülle)',q.best>=0&&q.n===3&&q.fe===1&&rel(q.v,24000-PI*25*12-PI*9*20-VF/4*1,1e-7)&&rel(q.v2,24000-PI*25*5-PI*9*20-VF/4,1e-7),JSON.stringify(q));
  q=J(`return window.S2;`);const S2=q;
  /* taslağı değiştir → geçmiş baştan */
  q=J(`skEnter(1);const p=doc.entities.find(e=>e.sk===1&&e.t==='poly');p.pts[1][0]=50;p.pts[2][0]=50;touch(p);skExit();return {v:VOL(${S2}),fe:(byId(${S2}).fe||[]).length};`);chk('taslak 40 → 50 genişlik: tüm geçmiş yeniden (30000 − ...), köşe (40,30) artık yok → yuvarlatma uyarıyla kalkar ya da yeni köşeye',rel(q.v,30000-PI*25*5-PI*9*20)||rel(q.v,30000-PI*25*5-PI*9*20-(4-PI)*20,1e-7),JSON.stringify(q));
  /* geçmiş dışı değişiklik korunur */
  q=J(`const e=byId(${S2});const h=OK.translate(occShape(e),0,0,100);e.br=b64e(OK.toBREPBinary(h));delete e.fe;delete e.fb;touch(e);const v0=VOL(${S2}),bb0=OK.getBoundingBox(occShape(e)).zmin;const f=hfChain(${S2})[1];const r=hfApply(f,()=>{f.d=3;});return {r,d:f.d,v:VOL(${S2}),v0,z:OK.getBoundingBox(occShape(e)).zmin,bb0};`);
  chk('geçmiş dışı taşıma sonrası düzenleme reddedilir, katı ve değer olduğu gibi',q.r===false&&q.d===5&&rel(q.v,q.v0)&&rel(q.z,100),JSON.stringify(q));
  /* kutu (ilkel) üstünde delik geçmişe girer */
  q=J(`const b=addEnt({t:'box',l:1,p:[200,0,0],sx:10,sy:10,sz:10,rot:0});rebuildAll();const B=OK.getBoundingBox(occShape(b)),P=[(B.xmin+B.xmax)/2,(B.ymin+B.ymax)/2,B.zmax];const r=holeCut(b,P,[0,0,1],{ty:'d',d:2,dp:5});const f=hfHole(b,P,[0,0,1],{ty:'d',d:2,dp:5},r);const id=f.tg[0].id;const v=VOL(id);hfApply(f,()=>{f.V=Object.assign({},f.V,{dp:8});});return {gone:!byId(b.id),v,v2:VOL(id),t:byId(id).t};`);
  chk('kutuda delik: kesin katıya döner, derinlik 5 → 8 düzenlenir',q.gone&&q.t==='mesh'&&rel(q.v,1000-PI*5,1e-7)&&rel(q.v2,1000-PI*8,1e-7),JSON.stringify(q));
  /* kaydet-aç */
  q=J(`const d=JSON.parse(JSON.stringify(cleanDoc()));loadDoc(d);const id=doc.skF.find(f=>f.k==='hole'&&f.V.d===2).tg[0].id;const f=hfChain(id)[0];hfApply(f,()=>{f.V=Object.assign({},f.V,{d:4});});return {v:VOL(id),n:doc.skF.length};`);
  chk('kaydet-aç sonrası geçmiş düzenlenir',rel(q.v,1000-PI*4*8,1e-7)&&q.n===4,JSON.stringify(q));
  q=J(`S.lang='en';$('#treeSec').open=true;uiTree();const t=[...document.querySelectorAll('#tree .trHT,#tree .trH')].map(x=>x.textContent.trim()).join('|');S.lang='tr';uiTree();return t;`);chk('İngilizce: History / Hole',/History/.test(q)&&/Hole Ø4/.test(q),q);
  ev(`(()=>{S.howHide=false;S.howOpen=true;S.sidePin=false;delete S.howOff;sel.clear();selChanged();try{sideMinSync();}catch(_){}setTool('skext');})()`);await wait(500);ev(`(()=>{sel.add(doc.entities.find(e=>e.t==='mesh').id);selChanged();try{sideMinSync();}catch(_){}})()`);await wait(900);
  q=J(`const c=$('#howC'),sd=$('#side'),a=c&&c.getBoundingClientRect(),R=sd.getBoundingClientRect();setTool(null);S.howHide=true;return {fly:document.body.classList.contains('sideFly'),vis:!!(a&&a.width),a:a&&[a.left,a.right,a.top,a.bottom].map(Math.round),R:[R.left,R.right,R.top,R.bottom].map(Math.round),ov:!!(a&&a.width&&a.right>R.left&&a.left<R.right&&a.bottom>R.top&&a.top<R.bottom)};`);
  chk('Nasıl kullanılır kartı açılan Özellikler paneline binmez',q.fly&&q.vis&&!q.ov,JSON.stringify(q));
  log(`SONUÇ ${ok}/${n}`);return ok===n;}
