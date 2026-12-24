/* t337: makas düğüm levhası blok kopma / burkulma / denge + ankraj TS EN 1992-4 kenar kopması + kolon başlığı blok kopma — elle formülle */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;const ok=(c,m)=>{if(!c){bad++;log('  ✗ '+m);}else log('  ✓ '+m);};
  const near=(a,b,t)=>Math.abs(a-b)<=(t||1e-6)*Math.max(1,Math.abs(b));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.lang='tr';})()`);
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'makas'}));})()`);await wait(500);
  const N=ev(`(()=>doc.entities.filter(e=>e.ahj&&e.ahj.k==='nd'&&e.ahj.lay).map(e=>({id:e.id,nm:e.ahj.lay.nm,ms:e.ahj.lay.ms.map(q=>({k:q.k,ro:q.ro,t1:q.t1,t2:q.t2,tmin:q.tmin,hw:q.hw,dr:q.dr})),pg:e.ahj.lay.pg.length,dp:e.ahj.lay.dp,tp:e.ahj.lay.tp,eSt:e.ahj.lay.eSt})))()`);
  log('düğüm sayısı: '+N.length+' · '+[...new Set(N.map(n=>n.nm))].join(','));ok(N.length===24&&N.every(n=>n.pg>2&&n.ms.every(q=>q.dr)),'24 düğümde levha çokgeni ve üye doğrultusu var');
  const calc=(id,f)=>ev(`(()=>{const e=doc.entities.find(q=>q.id===${id}),j=e.ahj;const r=ahNdCalc({mal:j.mal,sn:j.sn,lay:j.lay,f:Object.assign({sF:'anlik',nem:'az'},${JSON.stringify(f)})});return {rows:r.rows.map(x=>({k:x.k,v:x.v,d:x.d,ok:x.ok,h:x.h})),uy:r.uy};})()`);
  const [Fy,Fu]=[235,360];
  /* 1) blok kopma: çekmedeki uç üye (mahya: dikme), elle */
  for(const nm of ['mahya','alt','ust','topuk']){const n=N.find(x=>x.nm===nm);const i=n.ms.findIndex(q=>q.ro==='end'&&(nm!=='topuk'||q.k==='kiris'));const q=n.ms[i];
    const f={};f['F'+i]=10;const r=calc(n.id,f),b=r.rows.find(x=>x.k&&/blok kopma/.test(x.k));
    const eo=b?+(b.d.match(/en dış bulondan ([\d.,]+) mm/)||[0,'0'])[1].replace(',','.'):0;ok(eo>=n.eSt-.05,nm+': kuvvet yönünde levha kenarı en az eSt ('+eo+' mm)');
    const dq=n.dp+2,t=n.tp,Lv=eo+(q.t2-q.t1),Rn=(a,b2,c)=>Math.min(.6*Fu*b2+Fu*c,.6*Fy*a+Fu*c),ic=Rn(2*Lv*t,2*(Lv-1.5*dq)*t,0),ed=Rn(Lv*t,(Lv-1.5*dq)*t,(q.hw-.5*dq)*t),exp=.75*Math.min(ic,ed)/1000;
    log(nm+' '+q.k+': blok satırı '+(b?b.v.toFixed(5)+' · '+b.d.slice(0,120):'yok')+' · elle '+(10/exp).toFixed(5)+' (Rb '+exp.toFixed(3)+' kN, Lv '+Lv+')');
    /* elle değer: levha kenarı uç bulondan tam eSt ve yan kenar en az hw ise belirleyen ikisi arasındaki küçük */
    ok(b&&near(b.v,10/exp,2e-3),nm+': blok kopma oranı elle hesapla aynı (levha kenarı gerçek zarftan, 0,1 mm yazım yuvarlaması)');}
  /* 2) basınç: burkulma satırı */
  for(const nm of ['topuk','mahya','alt','ust']){const n=N.find(x=>x.nm===nm);n.ms.forEach((q,i)=>{if(q.ro!=='end')return;const f={};f['F'+i]=-10;const r=calc(n.id,f),b=r.rows.find(x=>x.k&&/burkulma/.test(x.k));const m=b&&b.d.match(/L = ([\d,.]+) mm/);log(nm+' '+q.k+' basınç: '+(b?('L '+(m?m[1]:'?')+' · oran '+b.v.toFixed(5)):'yok'));
    if(b){const L=+m[1].replace(',','.'),r0=n.tp/Math.sqrt(12),lam=L/r0,Fe=Math.PI**2*200000/(lam*lam||1e-9),Fcr=lam<=25?Fy:(Fy/Fe<=2.25?Math.pow(.658,Fy/Fe)*Fy:.877*Fe),Ag=2*q.hw*n.tp,Pc=.9*Fcr*Ag/1000;ok(near(b.v,10/Pc,2e-3),nm+' '+q.k+': burkulma oranı elle aynı');}
    else ok(false,nm+' '+q.k+': burkulma satırı yok');});}
  /* 3) denge: iki üyeli çözüm */
  for(const nm of ['mahya','alt','ust']){const n=N.find(x=>x.nm===nm);const ms=n.ms;let a=-1,b=-1;for(let i=0;i<ms.length&&b<0;i++)for(let j=i+1;j<ms.length;j++){const d=ms[i].dr[0]*ms[j].dr[1]-ms[i].dr[1]*ms[j].dr[0];if(Math.abs(d)>.2){a=i;b=j;break;}}
    const Pd=7,Ph=1.5,ty=-Ph,tz=Pd,u=ms[a].dr,v=ms[b].dr,det=u[0]*v[1]-u[1]*v[0],Fa=(ty*v[1]-tz*v[0])/det,Fb=(u[0]*tz-u[1]*ty)/det,f={Pd,Ph};ms.forEach((_,i)=>f['F'+i]=0);f['F'+a]=+Fa.toFixed(6);f['F'+b]=+Fb.toFixed(6);
    const r=calc(n.id,f),q=r.rows.find(x=>x.k&&/dengede/.test(x.k));ok(q&&q.ok===true,nm+': dengeli kuvvetlerle düğüm dengede ('+(q?q.d:'yok')+')');
    f['F'+a]+=1;const r2=calc(n.id,f),q2=r2.rows.find(x=>x.k&&/dengede/.test(x.k));ok(q2&&q2.ok===false,nm+': 1 kN bozunca denge yetmez');}
  {const n=N.find(x=>x.nm==='topuk'),f={Pd:3};f.F0=5;f.F1=-2;const r=calc(n.id,f),q=r.rows.find(x=>x.k&&/kolon başlığına giden/.test(x.k));const u=n.ms[0].dr,v=n.ms[1].dr,ry=5*u[0]-2*v[0],rz=-3+5*u[1]-2*v[1];
    log('topuk: '+(q?q.k:'yok'));const nums=q?[...q.k.matchAll(/(-?[\d]+(?:[.,][\d]+)?) kN/g)].map(m=>+m[1].replace(',','.')):[];log('  elle düşey '+(-rz).toFixed(2)+' yatay '+ry.toFixed(2)+' · kartta '+nums.join(' / '));ok(nums.length>=2&&Math.abs(nums[0]-(-rz))<.006&&Math.abs(nums[1]-ry)<.006,'topukta kolona giden kuvvet elle aynı');}
  /* 4) ankraj: TS EN 1992-4 kenar kopması, elle */
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'portal',bag:'ayni',pay:.5}));})()`);await wait(500);
  const K=ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='ka');const j=p.ahj,L=j.lay,r=ahKaCalc({mal:j.mal,sn:j.sn,lay:L,f:{N:20,Fz:0,Fa:6,Fp:3,dep:0,nem:'az',sN:'kalici',sF:'anlik'}});return {L:{as:L.as,at:L.at,hef:L.hef,ad:L.ad,tem:L.tem},fck:YON_AH.ka.fck,rows:r.rows.map(x=>({k:x.k,v:x.v,d:x.d}))};})()`);
  {const L=K.L,b=L.tem[0]/2,Hb=L.tem[2],da=L.ad,lf=Math.min(L.hef,12*da),fck=K.fck;const un=(xs,r)=>{const iv=xs.map(x=>[Math.max(-b,x-r),Math.min(b,x+r)]).sort((p,q)=>p[0]-q[0]);let t=0,c=null;for(const v of iv){if(!c||v[0]>c[1]){if(c)t+=c[1]-c[0];c=v.slice();}else c[1]=Math.max(c[1],v[1]);}return t+(c?c[1]-c[0]:0);};
    const vr=(V,a1,a2)=>Math.max(...[b-a1,b+a1].map(c1=>{const al=.1*Math.sqrt(lf/c1),be=.1*Math.pow(da/c1,.2),V0=1.7*da**al*lf**be*Math.sqrt(fck)*c1**1.5/1000,A=un([-a2,a2],1.5*c1)*Math.min(1.5*c1,Hb),ps=Math.min(1,.7+.3*(b-a2)/(1.5*c1)),ph=Math.max(1,Math.sqrt(1.5*c1/Hb));return V/(V0*A/(4.5*c1*c1)*ps*ph/1.5);}));
    const rs=K.rows.filter(x=>x.k&&/7\.2\.2\.5/.test(x.k));log('EN kenar kopması satırları: '+rs.map(x=>x.v.toFixed(5)).join(' / ')+' · elle '+vr(6,L.as,L.at).toFixed(5)+' / '+vr(3,L.at,L.as).toFixed(5));
    ok(rs.length===2&&near(rs[0].v,vr(6,L.as,L.at),1e-9)&&near(rs[1].v,vr(3,L.at,L.as),1e-9),'EN 1992-4 kenar kopması elle formülle aynı');ok(!K.rows.some(x=>x.d&&/7\.2\.2\.5\) metnine erişilemedi/.test(x.d)),'eski EKSİK notu kalktı');
    /* Hilti çözümlü örneği: c1 430, lf 192, d 16 → α 0,0668, β 0,0518, A⁰ 832050 */
    const al=.1*Math.sqrt(192/430),be=.1*Math.pow(16/430,.2);log('Hilti örneği α '+al.toFixed(4)+' β '+be.toFixed(4)+' A⁰ '+(4.5*430*430));ok(Math.abs(al-.067)<.001&&Math.abs(be-.052)<.001&&4.5*430*430===832050,'formül Hilti çözümlü örneğindeki ara değerleri veriyor');}
  /* 5) kolon başlığı gövde levhası blok kopma (kalkma) */
  {const B=ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='kb');const j=p.ahj,L=j.lay,r=ahKbCalc({mal:j.mal,sn:j.sn,lay:L,end:j.end,ov:j.ov,l1:j.l1,f:{N:10,Fz:5,Fa:0,Fp:0,dep:0,nem:'az',sN:'kalici',sF:'anlik'}});return {L:{dp:L.dp,tp:L.tp,webBot:L.webBot,zc1:L.zc1,webLc:L.webLc,webTop:L.webTop,zb:L.zb,a1:L.a1,st:L.st},rows:r.rows.map(x=>({k:x.k,v:x.v}))};})()`);
    const L=B.L,dq=L.dp+2,t=L.tp,Rn=(a,b,c)=>Math.min(.6*Fu*b+Fu*c,.6*Fy*a+Fu*c),Lv=L.webBot-L.zc1,cC=.75*Math.min(Rn(2*Lv*t,2*(Lv-1.5*dq)*t,0),Rn(Lv*t,(Lv-1.5*dq)*t,(L.webLc/2-.5*dq)*t))/1e3,eT=L.webTop-L.zb,cB=.75*Rn(2*eT*t,2*(eT-.5*dq)*t,(L.a1-dq)*t)/1e3;
    const rc=B.rows.find(x=>x.k&&/blok kopma, kalkma — kolon/.test(x.k)),rb=B.rows.find(x=>x.k&&/blok kopma, kalkma — kiriş/.test(x.k));log('kb blok: '+(rc&&rc.v)+' / '+(rb&&rb.v)+' · elle '+(5/cC)+' / '+(5/cB)+' ('+L.st+')');
    ok(L.st==='S235'&&rc&&rb&&near(rc.v,5/cC,1e-9)&&near(rb.v,5/cB,1e-9),'kolon başlığı blok kopma elle aynı');}
  /* 6) kart TR/EN metni */
  for(const lang of ['tr','en']){const t=ev(`(()=>{S.lang=${JSON.stringify(lang)};const e=doc.entities.find(e=>e.ahj&&e.ahj.k==='kb'&&e.ahj.lay);sel=new Set([e.id]);selChanged();uiProps();return document.querySelector('#props').textContent;})()`);ok(lang==='tr'?/blok kopma/.test(t):/block shear/.test(t),lang+' kolon başlığı kartında blok kopma');}
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'makas'}));})()`);await wait(500);
  for(const lang of ['tr','en']){const t=ev(`(()=>{S.lang=${JSON.stringify(lang)};const e=doc.entities.find(e=>e.ahj&&e.ahj.k==='nd'&&e.ahj.lay.nm==='mahya');sel=new Set([e.id]);selChanged();uiProps();return document.querySelector('#props').textContent;})()`);
    ok(lang==='tr'?(/Pd düğüm yükü/.test(t)&&/Düğüm dengesi/.test(t)&&!/denetlenmedi \(EKSİK\)/.test(t)):(/Pd node load/.test(t)&&/Node equilibrium/.test(t)),lang+' düğüm kartında yük girdisi ve denge bölümü');}
  ok(errs.length===0,'betik hatası yok '+JSON.stringify(errs));
  log(bad?('HATA '+bad):'TAMAM');}
