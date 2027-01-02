/* t408: DXF/DWG açıp kaydedince nesne türleri korunur: çok satırlı yazı tek MTEXT (ham içerik, yerleşim noktası, hizalama), eğik/ters daire ve yay,
   3B yüz (3DFACE), tarama desen adı/açı/ölçek, dosyadaki renk numarası (gerçek renk yazılmadan), yassı blokta X=Y ölçekli yerleşim blok kalır. Konumlar bağımsız hesapla. */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  /* ek deneme: ortada-ortalı (5) ve altta-sağda (9), 30° dönük, genişlikli çok satırlı yazılar (MTEXT 50 DERECE: AutoCAD, ezdxf ve ACadSharp derece yazar/okur; DXF başvurusundaki radyan yanlış, 2.1.2027) */
  const MT=(att,x,y,txt)=>['0','MTEXT','8','M','10',x,'20',y,'30','0','40','2','41','30','71',att,'72','1','50','30','1',txt].join('\r\n');
  W.__mt=['0','SECTION','2','ENTITIES',MT(5,'100','100','Üst satır\\Pikinci çok uzun satır burada kayar\\P{\\C1;renkli} son'),MT(9,'200','50','Tek\\Piki'),'0','ENDSEC','0','EOF'].join('\r\n');
  const A=await ev(`(async()=>{const grp=s=>{const ln=s.split(/\\r?\\n/),pr=[];for(let i=0;i+1<ln.length;i+=2)pr.push([ln[i].trim(),ln[i+1]]);const E=[];let on=false,cur=null;
      for(const q of pr){if(q[0]==='2'&&q[1]==='ENTITIES')on=true;else if(on&&q[0]==='0'){if(q[1]==='ENDSEC'){if(cur)E.push(cur);break;}if(cur)E.push(cur);cur={t:q[1],g:[]};}else if(on&&cur)cur.g.push(q);}return E;};
    const v=(E,k)=>{const q=E.g.find(x=>x[0]===k);return q?q[1]:undefined;},vs=(E,k)=>E.g.filter(x=>x[0]===k).map(x=>x[1]);
    let res=importRaw(parseDXF(__tx),'t408');finishImport(res,'t408');await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){}
    const mts=doc.entities.filter(e=>e.t==='text'&&e.mtr);const it=mts.length?textItems(mts[0]).map(q=>[q.text,+q.p[0].toFixed(9),+q.p[1].toFixed(9)]):[];
    const ins=doc.entities.filter(e=>e.t==='ins').map(e=>[e.s,e.rot]);
    const E=grp(dxf2013(1)),X1=dxf2013.last||{};
    const by=t=>E.filter(e=>e.t===t);
    const m=by('MTEXT')[0],ci=by('CIRCLE'),ar=by('ARC'),fc=by('3DFACE'),ha=by('HATCH'),iv=by('INSERT');
    const lyA=(()=>{const s=dxf2013(1),i=s.indexOf('\\r\\n  2\\r\\nA\\r\\n');return s.slice(i,i+300);})();
    /* ikinci dosya: hizalama satırı ve dönüş */
    loadDoc(newDoc());res=importRaw(parseDXF(__mt),'t408b');finishImport(res,'t408b');await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){}
    const M2=doc.entities.filter(e=>e.t==='text').map(e=>({ml:!!e.ml,al:e.al,mat:e.mat,txt:e.text,it:textItems(e).map(q=>[q.p[0],q.p[1]]),n:mlWrap(e).length,h:e.h,ls:e.ls||1,mw:e.mw}));
    const E2=grp(dxf2013(1)).filter(e=>e.t==='MTEXT').map(e=>({x:+v(e,'10'),y:+v(e,'20'),att:+v(e,'71'),t:vs(e,'3').join('')+(v(e,'1')||'')}));
    /* yazı değişince ham içerik bırakılır, yerleşim yine doğru */
    const e0=doc.entities.find(e=>e.t==='text');e0.text='Değişti\\nikinci';const E3=grp(dxf2013(1)).filter(e=>e.t==='MTEXT').map(e=>({x:+v(e,'10'),y:+v(e,'20'),att:+v(e,'71'),t:vs(e,'3').join('')+(v(e,'1')||'')}));
    return {err:X1.err||0,nmt:mts.length,it,ins,m:m?{x:+v(m,'10'),y:+v(m,'20'),att:+v(m,'71'),w:+v(m,'41'),t:vs(m,'3').join('')+(v(m,'1')||'')}:null,
      ci:ci.map(e=>[+v(e,'10'),+v(e,'20'),+v(e,'30'),+v(e,'40'),+v(e,'210'),+v(e,'220'),+v(e,'230')]),
      ar:ar.map(e=>[+v(e,'10'),+v(e,'20'),+v(e,'40'),+v(e,'50'),+v(e,'51'),v(e,'230')]),
      fc:fc.map(e=>['10','20','30','11','21','31','12','22','32','13','23','33'].map(k=>+v(e,k))),
      ha:ha.map(e=>[v(e,'2'),v(e,'76'),v(e,'52'),v(e,'41'),v(e,'62'),v(e,'420')]),
      iv:iv.map(e=>[v(e,'2'),+v(e,'41'),+v(e,'42'),+v(e,'50')]),lyA,M2,E2,E3};})()`);
  chk(!A.err,'DXF 2018 hatasız');
  chk(A.nmt===1,'kaynaktaki çok satırlı yazı Pergel\\u0027de tek nesne: '+A.nmt);
  chk(JSON.stringify(A.it)===JSON.stringify([['Birinci satır',0,18.5],['İkinci satır',0,16],['şğüöçı',0,13.5]]),'satırlar önceki gibi aynı yerde (y 18,5 / 16 / 13,5): '+JSON.stringify(A.it));
  chk(A.m&&A.m.x===0&&A.m.y===20&&A.m.att===1&&A.m.w===20&&A.m.t==='Birinci satır\\Pİkinci satır şğüöçı','kayıtta tek MTEXT, yerleşim (0,20), hizalama 1, genişlik 20, içerik aynen: '+JSON.stringify(A.m));
  const c=A.ci[0]||[],r2=Math.SQRT1_2;
  chk(A.ci.length===1&&Math.abs(c[0]-90)<1e-9&&Math.abs(c[1]-60)<1e-9&&Math.abs(c[2])<1e-9&&c[3]===3&&Math.abs(c[4])<1e-12&&Math.abs(c[5]-r2)<1e-12&&Math.abs(c[6]-r2)<1e-12,'eğik daire CIRCLE kalır, düzlem (0,1,1), merkez OCS (90,60,0), r 3: '+JSON.stringify(A.ci));
  /* ters yüzlü yay (0,0,−1): OCS x = −X, merkez dünyada (−110, 60); uçlar (−(110 + 4cos20°), 60 + 4sin20°) ve (−(110 + 4cos250°), 60 + 4sin250°) */
  const R=Math.PI/180,ends=a=>[[a[0]+a[2]*Math.cos(a[3]*R),a[1]+a[2]*Math.sin(a[3]*R)],[a[0]+a[2]*Math.cos(a[4]*R),a[1]+a[2]*Math.sin(a[4]*R)]],ex=[[-(110+4*Math.cos(20*R)),60+4*Math.sin(20*R)],[-(110+4*Math.cos(250*R)),60+4*Math.sin(250*R)]];
  const a2=A.ar.find(a=>Math.abs(a[0]+110)<1e-9);const ee=a2?ends(a2):[];const same=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-9;
  chk(A.ar.length===2&&a2&&a2[1]===60&&(same(ee[0],ex[0])&&same(ee[1],ex[1])||same(ee[0],ex[1])&&same(ee[1],ex[0])),'ters yüzlü yay ARC kalır, uçlar dünyada aynı: '+JSON.stringify(A.ar));
  chk(A.fc.length===1&&JSON.stringify(A.fc[0])===JSON.stringify([10,80,0,15,80,1,15,85,2,10,85,0]),'3B yüz 3DFACE, köşeler aynı: '+JSON.stringify(A.fc));
  const an=A.ha.find(h=>h[0]==='ANSI31');chk(an&&an[1]==='1'&&+an[2]===15&&+an[3]===.5,'desenli tarama adı ANSI31, hazır desen, açı 15, ölçek 0,5: '+JSON.stringify(an));
  const hb=A.ha.find(h=>h[4]==='5');chk(hb&&hb[5]===undefined,'renk 5 tarama yalnız numarayla (gerçek renk yok): '+JSON.stringify(A.ha.map(h=>[h[0],h[4],h[5]])));
  chk(/ 62\r\n1\r\n/.test(A.lyA)&&!/420/.test(A.lyA.split('  0\r\nLAYER')[0]),'katman A renk 1, gerçek renk yok');
  chk(A.ins.some(x=>x[0]===1.5&&Math.abs(x[1]-45)<1e-9)&&A.iv.some(x=>x[0]==='YAYBLOK'&&x[1]===1.5&&x[2]===1.5&&x[3]===45),'X=Y 1,5 ölçekli (Z 1) yassı blok yerleşimi blok kalır: '+JSON.stringify(A.iv));
  /* ikinci dosya: bağımsız hesap — AutoCAD'de satır k taban çizgisi yerleşim noktasından yerel (0 | W/2 | W kayması yok: hizalı x yerleşimde, y0 − k·ls) */
  const rot=30*R,cs=Math.cos(rot),sn=Math.sin(rot),hh=2,ls=hh*5/3;let okp=true,det=[];
  for(const [i,o] of A.M2.entries()){const ins=i===0?[100,100]:[200,50],att=i===0?5:9,n=o.n,top=att<=3,mid=att>=4&&att<=6,y0=top?-hh:mid?(hh+(n-1)*ls)/2-hh:(n-1)*ls;
    const rows=o.it;/* boş satırlar atlanır: satır sırası mlWrap'tan */let k=0;const L=[];for(let j=0;j<n;j++)L.push(j);
    for(let j=0;j<rows.length;j++){/* hizalı x: ortalıda W/2 kayması textItems'ta, yazı noktası satırın hizalama noktası */}
    const exp=[];for(let kk=0;kk<n;kk++){const oy=y0-kk*ls;exp.push([ins[0]-oy*sn,ins[1]+oy*cs]);}
    const got=rows;const okk=got.every(p=>exp.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-9));okp=okp&&okk&&o.ml&&o.mat===att;det.push([o.al,o.mat,n,got.length]);}
  chk(okp,'ortada-ortalı ve altta-sağda, 30° dönük yazıda satırlar AutoCAD dizilişiyle aynı yerde: '+JSON.stringify(det));
  const e2=A.E2;chk(e2.length===2&&Math.abs(e2[0].x-100)<1e-9&&Math.abs(e2[0].y-100)<1e-9&&e2[0].att===5&&Math.abs(e2[1].x-200)<1e-9&&Math.abs(e2[1].y-50)<1e-9&&e2[1].att===9,'kayıtta yerleşim noktası ve hizalama aynı (100,100 / 5; 200,50 / 9): '+JSON.stringify(e2.map(e=>[e.x,e.y,e.att])));
  chk(e2[0]&&/\\C1;renkli/.test(e2[0].t),'renk kodlu içerik aynen yazılır: '+(e2[0]&&e2[0].t));
  const e3=A.E3;chk(e3.length===2&&e3[0].t==='Değişti\\Pikinci'&&e3[0].att===5,'yazı değişince yeni içerik yazılır, hizalama korunur: '+JSON.stringify(e3[0]));
  log('SONUÇ '+ok+'/'+(ok+bad));}
