/* Kısmi ve yan kenar flanşı (SolidWorks Edge Flange): hacimler formülle; açınım alanı × t = hacim (K 0,5); DIN 6935 çıkıntısı; yeniden kurma, sıra kayması, aynalama, geri al */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const rel=(a,b,t=1e-8)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');window.VOL=id=>Math.abs(OK.getVolume(occShape(byId(id))));window.BB=id=>{const B=OK.getBoundingBox(occShape(byId(id)));return [B.xmin,B.xmax,B.ymin,B.ymax,B.zmin,B.zmax];};})()`);await wait(500);
  /* L sac: t 2, r 3 (R 4), w 40; parçalar 100 + 50 */
  let q=J(`const P=[[0,0,0],[100,0,0],[100,0,50]],N=k3Plane(P),R=smBuild(P,N,2,3,40,false);const e=addEnt(occEnt(R.h,1));e.shm={pts:P,N,t:2,r:3,w:40,mid:false};e.ad='Sac';
    const F=smFlangePts(e.shm,'e',90,30,'out',1),RF=smBuild(F.pts,N,2,3,40,false);return {id:e.id,V:VOL(e.id),N,AF:RF.V/40,F:F.pts}`);
  let S=q.id;const AO=2*(96+46+2*PI),AF=q.AF,T=4,rw=1;chk('L sac hacmi',rel(q.V,AO*40),q.V);
  /* 1) uçta kısmi flanş: boşluk 10 / 5, büküm boşluğu oranı 0,5 → rw 1 */
  q=J(`const e=byId(${S});const r=smFlAdd(e,{k:'end',end:'e',sg:1,a:90,L:30,ref:'out',o1:10,o2:5,rw:1});return {ok:r.ok,msg:r.msg,id:r.e&&r.e.id,V:r.e&&VOL(r.e.id),bb:r.e&&BB(r.e.id)}`);
  const V1=AO*15+AF*25-2*rw*2*(T+rw);chk('Uçta kısmi flanş: AO·15 + AF·25 − 2·rw·t·(T+rw)',q.ok&&rel(q.V,V1),JSON.stringify(q).slice(0,200)+' / '+V1);S=q.id;
  const pMid=PI/2*4+29-2*T;
  q=J(`const e=byId(${S}),F=smFlatEnts(e,'mid',[0,500,0]);return {A:F.A,L:F.L,n:F.ents.filter(x=>x.t==='poly').length,p:F.tabs.map(x=>x.p)}`);
  chk('Açınım (orta çizgi): tek kapalı çevre, alan × t = hacim',q.n===1&&rel(q.A*2,V1),JSON.stringify(q)+' '+V1/2);
  chk('Dil çıkıntısı p = BA + Lm − 2T (orta çizgi)',rel(q.p[0],pMid),q.p[0]+' / '+pMid);
  q=J(`const e=byId(${S}),F=smFlatEnts(e,'din',[0,500,0]),k=din6935k(3,2)/2;return {p:F.tabs[0].p,k}`);
  chk('DIN 6935: p = (π/2)(r + K·t) + Lm − 2T',rel(q.p,PI/2*(3+q.k*2)+29-8),JSON.stringify(q));
  /* 2) üst üste binen kısmi flanş ve tam flanş reddedilir */
  q=J(`const e=byId(${S});const a=smFlAdd(e,{k:'end',end:'e',sg:1,a:90,L:30,ref:'out',o1:30,o2:0,rw:1}),b=smFlangeApply(byId(${S}),'e',90,30,'out',1);return {a:a.ok,b:b.ok,v:VOL(${S})}`);
  chk('Aynı genişlikte ikinci flanş ve tam genişlik flanş reddedilir, sac değişmez',!q.a&&!q.b&&rel(q.v,V1),JSON.stringify(q));
  /* 3) yan kenar flanşı: 100'lük parçanın n = w kenarında, 90°, L 20 (Lm 19), köşe boşluğu 2 (büküm tarafında) */
  q=J(`const e=byId(${S});const r=smFlAdd(e,{k:'side',seg:0,sd:1,bs:1,a:90,L:20,ref:'out',g:2});return {ok:r.ok,msg:r.msg,id:r.e&&r.e.id,V:r.e&&VOL(r.e.id),bb:r.e&&BB(r.e.id)}`);
  const d0=T+2,Lf=96-2,addS=Lf*2*((d0-T)+2*PI+(19-T)-d0),V2=V1+addS;chk('Yan flanş: + Lf·t·(orta çizgi − d0), Lf = 96 − 2',q.ok&&rel(q.V,V2),JSON.stringify(q).slice(0,240)+' / '+V2);S=q.id;
  q=J(`const e=byId(${S}),F=smFlatEnts(e,'mid',[0,500,0]);return {A:F.A,n:F.ents.filter(x=>x.t==='poly').length,b:F.ents.filter(x=>x.t==='line'&&x.lt==='c').length}`);
  chk('Açınım: tek çevre, alan × t = hacim, 3 büküm çizgisi',q.n===1&&rel(q.A*2,V2)&&q.b===3,JSON.stringify(q)+' '+V2/2);
  /* 4) tıklama: yan kenar seçimi */
  q=J(`const e=byId(${S}),sm=e.shm,F=smFrame(sm);const pw=[50+F.n[0]*39+F.v[0]*1,F.n[1]*39+F.v[1]*1,F.n[2]*39+F.v[2]*1];const k=smSidePick(sm,pw),k2=smSidePick(sm,[99.5+F.n[0]*2,F.n[1]*2,25+F.n[2]*2]);const G=smGeo(sm.pts,sm.N,2,3),d=G.segs.filter(x=>x.k==='l')[1].dir,nr3x=-F.u[0]*d[1]+F.v[0]*d[0];return {k,k2,ex:nr3x>0?-1:1}`);
  chk('Tıklama: 100’lük parça, n = w yanı, v yönüne; ikinci tık 50’lik parça, n = 0 yanı, iç yüz (−x)',q.k.seg===0&&q.k.sd===1&&q.k.bs===1&&q.k2.seg===1&&q.k2.sd===-1&&q.k2.bs===q.ex,JSON.stringify(q));
  /* 5) başa tam flanş: yan flanşın parça numarası kayar, serbest uç artık büküm → köşe boşluğu her iki uçta */
  q=J(`const e=byId(${S});const r=smFlangeApply(e,'s',90,30,'out',-1);const s2=byId(r.e.id).shm;const G=smBuild(s2.pts,s2.N,2,3,40,false);return {ok:r.ok,msg:r.msg,id:r.e&&r.e.id,V:r.e&&VOL(r.e.id),seg:s2.fl.find(x=>x.k==='side').seg,AO2:G.V/40}`);
  const V3=q.AO2*40+pMid*2*25-2*rw*2*(T+rw)+(100-8-4)*2*((d0-T)+2*PI+(19-T)-d0);chk('Başa tam flanş: yan flanş 2. parçaya kayar, Lf = 92 − 4, hacim formülle',q.ok&&q.seg===1&&rel(q.V,V3),JSON.stringify(q)+' / '+V3);S=q.id;
  q=J(`const e=byId(${S}),F=smFlatEnts(e,'mid',[0,500,0]);return {A:F.A,n:F.ents.filter(x=>x.t==='poly').length}`);chk('Açınım alanı × t = hacim',q.n===1&&rel(q.A*2,V3),JSON.stringify(q));
  /* 6) taşı + aynala: veri taşınır, yeniden kurma aynı hacmi verir, yan işaretleri döner */
  q=J(`const e=byId(${S});pushUndo();xfEnt(e,{k:'m',d:[10,20,30]});const e2=byId(${S});const R=smSolid(e2.shm);const b1=BB(${S});const d=Math.max(...OK.getBoundingBox(R.h)&&[0]);const B=OK.getBoundingBox(R.h);return {V:R.V,dx:B.xmin-b1[0],dz:B.zmax-b1[5]}`);
  chk('Taşıdıktan sonra yeniden kurulan sac aynı yerde, hacim aynı',rel(q.V,V3)&&Math.abs(q.dx)<1e-6&&Math.abs(q.dz)<1e-6,JSON.stringify(q));
  q=J(`const e=byId(${S});const b0=BB(${S});pushUndo();xfEnt(e,{k:'mi',a:[0,0,0],b:[0,1,0]});const e2=byId(${S});if(!e2||!e2.shm)return {no:1};const R=smSolid(e2.shm),B=OK.getBoundingBox(R.h),b1=BB(${S});return {V:R.V,sh:!!e2.shm,d:[B.xmin-b1[0],B.xmax-b1[1],B.ymin-b1[2],B.ymax-b1[3],B.zmin-b1[4],B.zmax-b1[5]].map(x=>Math.abs(x)).reduce((a,b)=>Math.max(a,b),0)}`);
  chk('Aynaladıktan sonra yeniden kurulan sac aynalı katıyla aynı (yan işaretleri döndü)',q.sh&&rel(q.V,V3)&&q.d<1e-6,JSON.stringify(q));
  q=J(`undo();undo();return VOL(${S})`);chk('Geri al ×2',rel(q,V3),q);
  /* 7) Özellikler ve araç */
  q=J(`sel=new Set([${S}]);selChanged();uiProps();return document.querySelector('#props')?document.querySelector('#props').textContent.includes('Kısmi / yan flanş'):false`);chk('Özellikler: kısmi / yan flanş sayısı',q===true,q);
  q=J(`setTool('smflange');const has=!!document.querySelector('.topt');tool.mode='yan';return {has,p:tool.panel().map(x=>x.k).join()}`);chk('Araçta Uç kenar / Yan kenar seçimi, yan kenarda köşe boşluğu',q.has&&/g/.test(q.p),JSON.stringify(q));
  q=J(`tool.mode='uc';S.sfGn='kismi';return tool.panel().map(x=>x.k).join()`);chk('Uç kenar, kısmi: başlangıç/bitiş boşluğu ve büküm boşluğu oranı',q==='L,a,ref,gn,o1,o2,rr',q);
  ev(`setTool(null);S.sfGn='tam';`);log('SONUÇ: '+ok+'/'+n);}
