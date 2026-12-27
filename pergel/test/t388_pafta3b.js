/* t388: üstten bakmayan görünüm pencereleri çizim alanında (AutoCAD 2B tel kafes gibi düz izdüşüm).
   veri/t388_3b.dxf (ezdxf; AutoCAD'de denenmedi): 100×60×50 kutu (12 çizgi), düz yatan 'UST' yazısı (20,30,0).
   Pencere 1 önden (0,−1,0): u = x, v = z (AutoCAD'in Front görünüşü), merkez (110,150), ölçek 120/100, görünüm merkezi (50,25) → kutu kâğıtta (50,120)…(170,180).
   Pencere 2 izometrik (1,−1,1), hedef kutu merkezi, ölçek 120/200 = .6: köşeler Python'da bağımsız hesap (Z × n eksen kuralı). */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t388_3b.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t388');finishImport(res,'t388');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
    const q0=doc.entities.length;const K=doc.lyts.findIndex(L=>L.nm==='Uc boyut');lytEnter(K);await new Promise(r=>setTimeout(r,150));
    const ins=doc.entities.filter(e=>e.lyv),pts=[],txt=[],hat=[],hop=[];let ord=[];
    for(const e of ins){const B=doc.blocks[e.b],m=insM(e),cl=LYVC.get(e.id).w;for(const q of B.ents){const T=p=>[m[0]*p[0]+m[1]*p[1]+m[5],m[2]*p[0]+m[3]*p[1]+m[6]];if(q.t==='poly')for(const p of q.pts)pts.push(T(p).concat([cl.length]));if(q.t==='text')txt.push([q.text].concat(T(q.p)));if(q.t==='hatch'){hat.push([e.p[0]>200?'iso':'on'].concat(q.pts.map(T)));hop.push(q.op);}}if(e.p[0]>200)ord=B.ents.map(q=>q.t);}
    rebuildWires();let nv=0;wireGroup.traverse(o=>{const g=o.geometry;if(g&&g.attributes.position)nv+=g.attributes.position.count;});
    const r={hat,n:ins.length,v3:ins.filter(e=>e.lv3).length,pts,txt,nv,msg:(document.querySelector('#toast')||{}).textContent||'',n3v:LYM.n3v,q0};
    const sv=lytSVG({lyt:K});r.svgT=sv.nv;r.svgP=(sv.svg.match(/<path/g)||[]).length;r.hop=hop;r.ord=ord;r.svgOp=(sv.svg.match(/fill-opacity="[0-9.]+"/g)||[]).join(',');lytExit();r.q1=doc.entities.length;return r;})()`);
  const near=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6,has=q=>A.pts.some(p=>near(p,q));
  chk(A.n===2&&A.v3===2&&A.n3v===2,'iki pencere de üstten bakmıyor ve ikisi de çizim alanında çizildi: '+A.n+', '+A.v3);
  const fr=[[50,120],[170,120],[170,180],[50,180]];
  chk(fr.every(has),'önden pencerede kutu köşeleri kâğıtta elle hesaptaki yerde: (50,120) (170,180)');
  const fx=A.pts.filter(p=>p[0]<200);chk(fx.every(p=>p[0]>=50-1e-6&&p[0]<=170+1e-6&&p[1]>=120-1e-6&&p[1]<=180+1e-6),'önden pencerede tüm noktalar kutunun ön yüzünde (derinlik izdüşümde kayboldu): '+fx.length+' nokta');
  const iso=[[276.058875,142.651531],[343.941125,157.348469],[318.485281,118.156633],[301.514719,181.843367]];
  chk(iso.every(q=>A.pts.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-5)),'izometrik pencerede köşeler bağımsız hesapla aynı yerde: '+JSON.stringify(iso[0]));
  const ti=A.txt.filter(t=>t[0]==='UST');
  chk(ti.length===1&&ti[0][1]>200,'düz yatan yazı önden kenarından görünür, çizilmez; izometrikte çizilir: '+JSON.stringify(ti));
  const hi=A.hat.filter(h=>h[0]==='iso'),ht=[[276.058875,167.146428],[318.485281,142.651531],[343.941125,157.348469],[301.514719,181.843367]];
  chk(hi.length===1&&ht.every((q,j)=>Math.hypot(hi[0][j+1][0]-q[0],hi[0][j+1][1]-q[1])<1e-5),'üst yüzdeki tarama izometrikte paralelkenar, köşeler bağımsız hesapla aynı; önden kenarından (alanı 0): '+JSON.stringify(hi.map(h=>h.slice(1,3))));
  const ho=A.hat.filter(h=>h[0]==='on');chk(ho.every(h=>Math.abs(h.slice(1).reduce((s,p,j,P)=>{const q=P[(j+1)%P.length];return s+p[0]*q[1]-q[0]*p[1];},0))<1e-6),'önden pencerede tarama alanı 0 ('+ho.length+')');
  chk(ti.length===1&&Math.hypot(ti[0][1]-297.272078,ti[0][2]-145.101021)<1e-5,'izometrikte yazının yeri bağımsız hesapla aynı: '+JSON.stringify(ti[0]));
  chk(A.nv>0&&/üstten bakmıyor|not looking from the top/.test(A.msg)&&/YAKLAŞIK|APPROXIMATE/.test(A.msg),'açılış iletisi: '+A.msg.slice(0,120));
  chk(A.svgT===2&&A.svgP>2,'pafta penceresinde (SVG) iki pencere de çiziliyor: '+A.svgT+' pencere, '+A.svgP+' çizgi grubu');
  chk(A.hop.length&&A.hop.every(o=>o===1),'dosyada saydamlık yok: pencere içi dolu tarama tam örtücü (op 1, önce en çok .6 idi): '+JSON.stringify(A.hop));
  {const ih=A.ord.indexOf('hatch'),lp=A.ord.lastIndexOf('poly');chk(ih>lp&&ih>=0,'izometrik pencerede çizim sırası dosyadaki gibi: 12 çizgiden sonra tarama (kutu çizgilerini örter): tarama '+ih+', son çizgi '+lp);}
  chk(/fill-opacity="1"/.test(A.svgOp)&&!/fill-opacity="0\.6"/.test(A.svgOp),'pafta SVG\'sinde de dolu tarama tam: '+A.svgOp);
  chk(A.q0===A.q1,'Model sekmesine dönünce model aynı: '+A.q0+' nesne');
  log('SONUÇ '+ok+'/'+(ok+bad));}
