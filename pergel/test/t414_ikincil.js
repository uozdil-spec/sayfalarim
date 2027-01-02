/* t414: kirişe oturan kiriş / kolon (beamJoin, beamSplit). Bağımsız çözüm: t414_bagimsiz.py (numpy, Pergel kodu kullanmaz) — aynı w ile karşılaştırılır.
   ?s=t414_ikincil.js ; eski sürümle karşılaştırma için ix= kullan (son satır: örnek bina imzası) */
async function T(ev,log,W){
  try{W.frameElement.setAttribute('aria-hidden','true');ev("S.lang='tr'");}catch(e){}
  const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,n=0;const chk=(a,t)=>{n++;if(a)ok++;log((a?'  ✓ ':'  ✗ ')+t);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());S.ws='gen';wsSet('ins');})()`);await wait(300);
  const CS=[{t:'iki ucu kirişte',b:[[[3,0],[3,6]]]},{t:'bir ucu kolonda',b:[[[0,0],[6,3]]]},{t:'kesişen',b:[[[3,0],[3,6]],[[0,2],[6,2]]]},{t:'ikincil yok',b:[]}];
  for(const c of CS){
    const o=JSON.parse(ev(`(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');const m=1/um(),K=strKat().k,c=${JSON.stringify(c)},P=(x,y)=>[x*m,y*m,K.kot*m];
      const oc=Object.assign({},strSet('kolon'),{ks:'40/40',up:false}),ob=Object.assign({},strSet('kiris'),{ks:'25/50',al:0});
      const L=[[0,0],[6,0],[6,6],[0,6]].map(q=>strKolon(P(...q),oc)).filter(Boolean);
      for(const [a,b] of [[[0,0],[6,0]],[[6,0],[6,6]],[[0,6],[6,6]],[[0,0],[0,6]]].concat(c.b)){const e=strBar('kiris',P(...a),P(...b),ob);if(e)L.push(e);}
      strCommit(L);const M=anaModel();let R=null,er='';try{R=feSolve(M,yukDoc(),{});}catch(x){return JSON.stringify({er:x.message});}
      const uf=R.full(R.uC.D),z=j=>M.J[j-1];
      return JSON.stringify({h:K.h,app:R.stat.applied,Rz:R.stat.R.z,dz:R.stat.dz*1000,k:R.EL.filter(e=>e.f.k==='kiris').map(el=>{const r=resEl(R,el,uf,{D:1}),f=el.f;return {ad:f.e.ad,A:[f.A[0]*um(),f.A[1]*um()],B:[f.B[0]*um(),f.B[1]*um()],w:25*f.e.st.b*f.e.st.h/1e4*(f.wf||1),s:el.vb?el.vb.length:1,M:[Math.min(...r.M3),Math.max(...r.M3)],V:[r.V2[0],r.V2[40]]};}),kol:M.F.filter(f=>f.k==='kolon').map(f=>25*.16*(f.wf||1))});})()`));
    log('--- '+c.t+(o.er?' HATA '+o.er:''));if(o.er){chk(false,'çözülmeliydi');continue;}
    log(JSON.stringify({h:o.h,kol:o.kol[0],k:o.k}));chk(Math.abs(o.app-o.Rz)<1e-6*o.app,'yük = tepki '+o.app.toFixed(4));chk(Math.abs(o.dz)<1.5,'en büyük düşey yer değiştirme '+o.dz.toFixed(4)+' mm');
    const dn=JSON.parse(ev(`(()=>{const R=feSolve(anaModel(),Object.assign(yukDoc(),{ss:1,s1:.3}),{});let e='',q=[];try{q=rcAll(R,null,{cc:30,pe:10}).map(r=>[r.ad,r.ok,r.ln,(r.w||[]).length,r.tor&&+r.tor.T1.toFixed(3),(r.ask||[]).map(a=>a.n+'Ø'+a.ph+' '+a.P.toFixed(3))]);}catch(x){e=x.message;}return JSON.stringify({e,q});})()`));log(JSON.stringify(dn.q));chk(!dn.e&&dn.q.every(r=>r[1]),'donatı hesabı hatasız '+dn.e);
  }
  /* kirişe oturan kolon + uyarılar */
  const w=JSON.parse(ev(`(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');const m=1/um(),O={};strKat();if(doc.bld.k.length<2)doc.bld.k.push({id:'kt2',ad:'1. kat',kot:doc.bld.k[0].kot+doc.bld.k[0].h,h:3});
    const run=(u)=>{doc.entities.length=0;const mk=(i)=>{katSet(doc.bld.k[i].id);const K=strKat().k,P=(x,y)=>[x*m,y*m,K.kot*m];return {k:(x,y)=>strKolon(P(x,y),Object.assign({},strSet('kolon'),{ks:'40/40',up:false})),b:(a,b)=>strBar('kiris',P(...a),P(...b),Object.assign({},strSet('kiris'),{ks:'25/50',al:0}))};};
      for(const i of [0,1]){const q=mk(i),L=[[0,0],[6,0],[6,6],[0,6]].map(c=>q.k(...c));for(const [a,b] of [[[0,0],[6,0]],[[6,0],[6,6]],[[0,6],[6,6]],[[0,0],[0,6]]])L.push(q.b(a,b));if(i===1){L.push(q.k(...u));}strCommit(L.filter(Boolean));}
      try{const M=anaModel(),y=Object.assign(yukDoc(),{ss:1,s1:.3}),R=feSolve(M,y,{});return {t:M.trans.map(t=>t.c.e.ad+'→'+t.b.map(f=>f.e.ad)+(t.uc?' uç':'')),ez:ezHtml(R),rs:solveStat(R).replace(/<[^>]+>/g,' ').slice(0,400),app:R.stat.applied,Rz:R.stat.R.z};}catch(x){return {er:x.message};}};
    O.a=run([3,0]);O.b=run([3,3]);return JSON.stringify(O);})()`));log(JSON.stringify(w));
  chk(w.a.t&&w.a.t.length===1&&/S/.test(w.a.t[0]),'kirişe oturan kolon bulundu');chk(w.a.ez&&/kirişe oturan kolon/.test(w.a.ez),'düşey deprem uyarısı');chk(/boşta/.test(w.b.er||''),'boştaki kolon adıyla söylendi: '+w.b.er);
  /* elle yük: penceresi, okları, sonucu */
  const k=JSON.parse(ev(`(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');const m=1/um(),K=strKat().k,P=(x,y)=>[x*m,y*m,K.kot*m];const L=[[0,0],[6,0],[6,6],[0,6]].map(q=>strKolon(P(...q),Object.assign({},strSet('kolon'),{ks:'40/40',up:false})));const B=[];for(const [a,b] of [[[0,0],[6,0]],[[6,0],[6,6]],[[0,6],[6,6]],[[0,0],[0,6]]])B.push(strBar('kiris',P(...a),P(...b),Object.assign({},strSet('kiris'),{ks:'30/60',al:0})));strCommit(L.concat(B).filter(Boolean));
    const top=()=>feSolve(anaModel(),yukDoc(),{}).stat.applied,t0=top();sel.clear();sel.add(B[0].id);setTool('yuk');const M=$('#modal'),o={acik:M.classList.contains('on'),metin:M.innerText.replace(/\\s+/g,' ').slice(0,700)};
    const set=(k,v,i)=>{const n=[...M.querySelectorAll('#ykT [data-k='+k+']')][i||0];n.value=v;n.dispatchEvent(new Event('input'));};set('P','50');set('x','2,3');M.querySelector('[data-a=q]').click();set('w','10');set('w2','20');set('a','1');set('b','9');const bt=[...M.querySelectorAll('.acts .btn')].pop();bt.click();o.hata=M.querySelector('#ykE')&&M.querySelector('#ykE').textContent;set('b','4');[...M.querySelectorAll('.acts .btn')].pop().click();
    o.kapandi=!M.classList.contains('on');o.yk=B[0].st.yk;o.fark=top()-t0;undo();const b0=byId(B[0].id);o.geri=!(b0.st.yk&&b0.st.yk.length);redo();o.ileri=(byId(B[0].id).st.yk||[]).length;const j=JSON.parse(JSON.stringify(cleanDoc()));loadDoc(j);o.ac=(byId(B[0].id).st.yk||[]).length;o.fark2=top()-t0;zoomFit();drawOverlay();let e='';try{ykDraw();}catch(x){e=x.message;}o.ciz=e;setTool('yuk');o.liste=$('#modal').innerText.replace(/\\s+/g,' ').slice(0,500);closeModal(false);return JSON.stringify(o);})()`));log(JSON.stringify(k));
  chk(k.acik&&k.kapandi,'Yük ekle penceresi açılıp uygulandı');chk(/arasında/.test(k.hata||''),'boy dışı yük uyarısı');chk(Math.abs(k.fark-95)<1e-6&&Math.abs(k.fark2-95)<1e-6,'toplam yük 50 + 45 = 95 kN arttı: '+k.fark);chk(k.geri&&k.ileri===2&&k.ac===2,'geri al, yinele, kaydet-aç');chk(!k.ciz,'oklar çizildi '+k.ciz);
  /* örnek bina imzası: eski sürümle aynı olmalı */
  const g=ev(`(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');const c=Object.assign({},BINA0);binaBuild(c);const O=[];for(const op of [{},{kab:true}]){const M=anaModel(),y=Object.assign(yukDoc(),{ss:1,s1:.3}),R=feSolve(M,y,op);let s=0;for(const el of R.EL){const r=resEl(R,el,R.full(R.uC.G),{G:1});s+=Math.max(...r.M3.map(Math.abs))+Math.max(...r.V2.map(Math.abs));}
    O.push({J:M.J.length,F:M.F.length,vb:(M.VBS||[]).length,app:R.stat.applied.toFixed(4),Rz:R.stat.R.z.toFixed(4),T:(R.modes||[]).slice(0,3).map(q=>(q.T||0).toFixed(5)),s:s.toFixed(4)});}return JSON.stringify(O);})()`);
  log('BİNA '+g);log('SONUÇ '+ok+'/'+n);
}
