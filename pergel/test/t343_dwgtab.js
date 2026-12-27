/* t343: DWG/DXF tablo (ACAD_TABLE), çok oklu açıklama (MULTILEADER), örtme (WIPEOUT), OLE çerçevesi, MTEXT satır kaydırma ve m²/m³,
   ilk açılışta sağlam sığdırma (uzak aykırı nesneler kapsam dışı).
   Gerçek DWG'ler LibreDWG deney dosyalarından (GitHub, açılışta indirilir; depoya konmaz).
   kosu.html?s=t343_dwgtab.js&c={"draw":1}   draw: tablo bölgesini yazılarıyla çiz (görsel karşılaştırma) */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  /* 1. MTEXT biçim kodları */
  const MT=[['m\\S2^;','m²'],['{\\H0.7x;\\S3^;}','³'],['xx\\P\\pxt1;xx','xx\nxx'],['\\A1;Bitkisel\\P(ham)','Bitkisel\n(ham)'],['{\\fArial|b0|i0|c162|p34;NOT:}','NOT:'],['a\\~b \\\\ \\{c\\}','a\u00a0b \\ {c}'],['\\U+00B2','²'],['1\\S1/2;','1 1/2']];
  W.__mt=MT.map(q=>q[0]);const got=ev('__mt.map(mtextPlain)');MT.forEach((q,i)=>chk(got[i]===q[1],'MTEXT '+JSON.stringify(q[0])+' → '+JSON.stringify(got[i])));
  /* 2. satır kaydırma: her satır genişliğe sığar, bir sonraki sözcük sığmaz (açgözlü), sözcükler eksiksiz */
  W.__lt='Bitkisel toprağın (ham toprak) temini, kazılması ve kullanılması (Nakli dahil) yapılan bitkisel toprak hesaplamasında alan içindeki tüm yeşil alanlar dikkate alınmıştır.';
  const wr=ev(`(()=>{const h=2.5,w=60,L=mtextLines(__lt,h,w),M=x=>textW({text:x,h});return {L,ws:L.map(M),nx:L.slice(0,-1).map((l,i)=>M(l+' '+L[i+1].split(' ')[0]))};})()`);
  chk(wr.L.length>1&&wr.ws.every(x=>x<=60*1.001)&&wr.nx.every(x=>x>60),'satır kaydırma: '+wr.L.length+' satır, en geniş '+Math.max(...wr.ws).toFixed(2)+' ≤ 60');
  chk(wr.L.join(' ')===W.__lt,'kaydırmada sözcük kaybı yok');
  /* 3. sağlam sığdırma */
  const fit=ev(`(()=>{const d=newDoc();d.name='t343fit';let id=1;const E=[];for(let i=0;i<300;i++){const x=(i*37)%100,y=(i*53)%100;E.push({t:'line',l:1,id:id++,p1:[x,y,0],p2:[Math.min(100,x+3),y,0]});}
      E.push({t:'line',l:1,id:id++,p1:[0,0,0],p2:[100,100,0]});E.push({t:'point',l:1,id:id++,p:[1e6,1e6,0],name:''});E.push({t:'circle',l:1,id:id++,c:[50,50,0],r:1e5});for(let i=0;i<5;i++)E.push({t:'line',l:1,id:id++,p1:[-5e5+i,0,0],p2:[-5e5+i+1,1,0]});
      d.entities=E;d.nextId=id;d.units='m';d.d2=1;loadDoc(d,true);V.az=-Math.PI/2;V.el=ELMAX;updCam();zoomFit(false);updCam();const b=fitExtents(),a=extents();
      return {b:[b.min.x,b.max.x,b.min.y,b.max.y],a:[a.min.x,a.max.x],t:[V.t.x+O[0],V.t.y+O[1]],h:V.d*HALF,need:Math.max(50,50*vh/vw)*1.06,vw,vh};})()`);
  chk(Math.abs(fit.b[0])<1e-6&&Math.abs(fit.b[1]-100)<1e-6&&Math.abs(fit.b[2])<1e-6&&Math.abs(fit.b[3]-100)<1e-6,'sığdırma kutusu 0..100 (tüm kapsam '+fit.a[0].toExponential(1)+'..'+fit.a[1].toExponential(1)+')');
  chk(Math.abs(fit.t[0]-50)<1e-6&&Math.abs(fit.t[1]-50)<1e-6&&Math.abs(fit.h-fit.need)<1e-6*fit.need,'ilk görünüş ortada, yarım yükseklik '+fit.h.toFixed(3)+' = '+fit.need.toFixed(3));
  const fit2=ev(`(()=>{const d=newDoc();let id=1;const E=[];for(let s=0;s<2;s++)for(let i=0;i<100;i++){const x=s*200+(i*37)%100,y=(i*53)%100;E.push({t:'line',l:1,id:id++,p1:[x,y,0],p2:[x+1,y,0]});}
      d.entities=E;d.nextId=id;d.units='m';loadDoc(d,true);const b=fitExtents();return [b.min.x,b.max.x];})()`);
  chk(fit2[0]<1&&fit2[1]>299,'yan yana iki pafta birlikte kalıyor ('+fit2.map(v=>v.toFixed(0)).join('..')+')');
  /* 4. DXF: tablo bloğu, MTEXT genişliği, örtme, OLE çerçevesi */
  const dx=['0','SECTION','2','BLOCKS','0','BLOCK','8','0','2','*T1','70','1','10','0','20','0','30','0',
    '0','LINE','8','0','10','0','20','0','30','0','11','80','21','0','31','0','0','LINE','8','0','10','0','20','-10','30','0','11','80','21','-10','31','0',
    '0','MTEXT','8','0','10','40','20','-5','30','0','40','2.5','41','36','71','5','1','m\\S2^;',
    '0','ENDBLK','8','0','0','ENDSEC','0','SECTION','2','ENTITIES',
    '0','ACAD_TABLE','8','0','2','*T1','10','1000','20','2000','30','0','11','1','21','0','31','0',
    '0','MTEXT','8','0','10','0','20','100','30','0','40','2.5','41','60','71','1','1',W.__lt,
    '0','LINE','8','0','10','-5','20','95','30','0','11','70','21','95','31','0',
    '0','WIPEOUT','8','0','10','10','20','90','30','0','11','20','21','0','31','0','12','0','22','10','32','0','13','1','23','1','71','2','91','4','14','-0.5','24','-0.5','14','0.5','24','-0.5','14','0.5','24','0.5','14','-0.5','24','0.5',
    '0','OLE2FRAME','8','0','10','200','20','300','30','0','11','260','21','250','31','0',
    '0','ENDSEC','0','EOF'].join('\n');
  W.__dx=dx;const dr=ev(`(()=>{const res=importRaw(parseDXF(__dx),'t343');const E=res.doc.entities,T=E.filter(e=>e.t==='text').flatMap(e=>isML(e)?textItems(e):[e]);/* çok satırlı yazı tek nesne: satırlar AutoCAD dizilişiyle textItems'tan */
      return {sk:res.skipped,nole:res.nole,tl:E.filter(e=>e.t==='line'&&Math.abs(e.p1[0]-1000)<1e-9&&Math.abs(e.p1[1]-2000)<1e-9&&Math.abs(e.p2[0]-1080)<1e-9).length,
        m2:T.filter(e=>e.text==='m²').map(e=>[e.p[0],e.p[1],e.al]),ml:T.filter(e=>e.p[1]<=100.0001&&e.p[1]>40).map(e=>[e.text,textW(e),e.p[0],e.p[1]]),
        wo:E.filter(e=>e.t==='hatch'&&e.wo).map(e=>e.pts),ole:E.filter(e=>e.t==='poly'&&e.closed&&e.pts.some(q=>q[0]===260)).length};})()`);
  chk(!dr.sk.includes('ACAD_TABLE')&&!dr.sk.includes('WIPEOUT')&&!dr.sk.includes('OLE2FRAME'),'DXF: tablo, örtme, OLE atlanmadı (atlanan: '+JSON.stringify(dr.sk)+')');
  chk(dr.tl===1,'DXF tablo bloğu tablo konumunda (1000, 2000)');
  chk(dr.m2.length===1&&Math.abs(dr.m2[0][0]-1040)<1e-9&&dr.m2[0][2]==='c','DXF tablo hücresinde m² ortalı: '+JSON.stringify(dr.m2));
  const ls=2.5*5/3;chk(dr.ml.length>1&&dr.ml.every(q=>q[1]<=60*1.001)&&dr.ml.every((q,i)=>Math.abs(q[3]-(100-2.5-i*ls))<1e-9),'DXF MTEXT 60 genişlikte '+dr.ml.length+' satır, satır aralığı 5/3·h');
  chk(dr.wo.length===1&&JSON.stringify(dr.wo[0])===JSON.stringify([[10,100],[30,100],[30,90],[10,90]]),'DXF örtme dörtgeni '+JSON.stringify(dr.wo[0]));
  chk(dr.ole===1&&dr.nole===1,'DXF OLE çerçevesi çizildi');
  /* 5. gerçek DWG'ler (LibreDWG deney dosyaları) */
  const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
  for(const [fn,tb] of [['example_2018.dwg',[3298.7947769117454,839.6133480853896,571.5,182,'test']],['example_2000.dwg',[3298.7947769117454,839.6133480853896,571.5,182,'test']],['2000/TS1.dwg',[24.023898277219587,-4.9361383481483045,12.5,1.1733333333333338,'some text']]]){
    let buf;try{buf=await (await fetch(RAW+fn)).arrayBuffer();}catch(e){chk(false,fn+' indirilemedi');continue;}W.__buf=buf;
    const R=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
        const res=importRaw(dwgToRaw(db),'t343');finishImport(res,'${fn.replace('/','_')}');await new Promise(r=>setTimeout(r,400));try{closeModal(false);}catch(_){}const E=doc.entities,B=${JSON.stringify(tb)},inT=p=>p[0]>=B[0]-1e-6&&p[0]<=B[0]+B[2]+1e-6&&p[1]<=B[1]+1e-6&&p[1]>=B[1]-B[3]-1e-6;
        const TX=E.filter(e=>e.t==='text').flatMap(e=>isML(e)?textItems(e):[e]),ml=TX.filter(e=>e.text==='xx'&&Math.hypot(e.p[0]+2237.13,e.p[1]-609.22)<15);const tip=[-2577.70,142.43],AR=E.filter(e=>e.t==='hatch'&&e.pts&&e.pts.length===3&&e.pts.some(q=>Math.hypot(q[0]-tip[0],q[1]-tip[1])<1e-2)),ab0=AR.length?(()=>{const P=AR[0].pts,k=P.findIndex(q=>Math.hypot(q[0]-tip[0],q[1]-tip[1])<1e-2);return [P[k],P[(k+1)%3],P[(k+2)%3]];})():null,base=ab0?[(ab0[1][0]+ab0[2][0])/2,(ab0[1][1]+ab0[2][1])/2]:tip;/* AutoCAD'in kendi görüntüsü gibi: çizgi okun tabanından başlar */const ld=E.filter(e=>e.t==='poly'&&e.pts.length===2&&Math.hypot(e.pts[0][0]-base[0],e.pts[0][1]-base[1])<1e-6);
        const fb=fitExtents(),ab=extents(),far=[];extents(false,q=>{if(q.max.x<fb.min.x-1e-6||q.min.x>fb.max.x+1e-6||q.max.y<fb.min.y-1e-6||q.min.y>fb.max.y+1e-6||q.min.x<fb.min.x-1e3)far.push([Math.round(q.min.x),Math.round(q.max.x),Math.round(q.min.y),Math.round(q.max.y)]);});for(const e of E){if(e.t==='circle'&&e.r>1e4||e.t==='arc'&&e.r>1e4)far.push([e.t,e.r]);}
        return {sk:res.skipped,nole:res.nole,nolep:res.nolep,tt:TX.filter(e=>inT(e.p)).map(e=>e.text),tl:E.filter(e=>e.t==='line'&&inT(e.p1)&&inT(e.p2)).length,ml:ml.length,ld:ld.length,ar:AR.length,
          wo:E.filter(e=>e.t==='hatch'&&e.wo).length,d2:doc.d2||0,fit:[fb.min.x,fb.max.x,fb.min.y,fb.max.y],all:[ab.min.x,ab.max.x,ab.min.y,ab.max.y],n:E.length,far:far.slice(0,6)};})()`);
    log(fn+': '+R.n+' nesne, atlanan '+JSON.stringify(R.sk)+', sığdırma x '+R.fit[0].toFixed(0)+'..'+R.fit[1].toFixed(0)+' y '+R.fit[2].toFixed(0)+'..'+R.fit[3].toFixed(0)+' (tüm: x '+R.all[0].toFixed(0)+'..'+R.all[1].toFixed(0)+'), dışarıda kalan '+JSON.stringify(R.far));
    chk(!R.sk.includes('ACAD_TABLE'),fn+': tablo atlanmadı');
    chk(R.tt.filter(t=>t===tb[4]).length>=1&&R.tl>=10,fn+': tablo yerinde: '+R.tl+' çizgi, yazılar '+JSON.stringify(R.tt.slice(0,8)));
    if(fn.startsWith('example')){chk(!R.sk.includes('MULTILEADER')&&R.ml===2&&R.ld===1&&R.ar===1,fn+': çok oklu açıklama: 2 satır yazı, çizgi, ok');chk(!R.sk.includes('WIPEOUT')&&R.wo>=2,fn+': örtme '+R.wo);}
    else chk(R.nole+R.nolep===1&&!R.sk.includes('OLE2FRAME'),fn+': OLE çizildi ('+(R.nolep?'önizleme resmiyle':'çerçevesi')+'), atlanan listesinde yok');
    if(cfg.draw&&fn==='example_2018.dwg')drawRegion(ev,[tb[0]-30,tb[0]+tb[2]+30,tb[1]-tb[3]-30,tb[1]+30],'example_2018 tablo');
  }
  /* 6. çok yazılı pafta: büyük yazılar (lejant) okunur kalır, yazı çizim süresi */
  for(const N of [3000,20000]){const r=ev(`(()=>{const d=newDoc();let id=1;const E=[],n=${N},k=Math.ceil(Math.sqrt(n));for(let i=0;i<n;i++)E.push({t:'text',l:1,id:id++,p:[(i%k)*10,Math.floor(i/k)*3,0],h:3,rot:0,al:'l',text:'Alan '+i});
      E.push({t:'text',l:1,id:id++,p:[0,-12,0],h:6,rot:0,al:'l',text:'LEJANT'});d.entities=E;d.nextId=id;d.units='m';d.d2=1;loadDoc(d,true);V.az=-Math.PI/2;V.el=ELMAX;updCam();zoomFit(false);V.t.set(-O[0]+vw*.3,-O[1]-12+vh*.2,-O[2]);V.d=vh/2*.75/HALF;updCam();
      lblList=null;drawOverlay();const t=performance.now();for(let i=0;i<5;i++)drawOverlay();const ms=(performance.now()-t)/5;let lj=false;const X=(typeof TXL!=='undefined'&&TXL.ctx)||octx,f=X.fillText;X.fillText=function(s){if(s==='LEJANT')lj=true;return f.apply(this,arguments);};drawOverlay();X.fillText=f;return {ms,lj,px:V.d*HALF};})()`);
    log(N+' yazı: üst katman '+r.ms.toFixed(1)+' ms/kare');chk(r.lj,N+' yazılı paftada büyük lejant yazısı okunur çiziliyor');}
  log('hatalar: '+JSON.stringify(errs));chk(!errs.length,'sayfa hatası yok');
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATALI':' TAMAM'));
}
/* bir bölgeyi çizgileri, dolguları ve yazılarıyla çiz (Pergel'in sahnesinden; yazılar textQuad konumunda) */
function drawRegion(ev,c,title){
  ev('rebuildAll();rebuildWires();updCam();');
  const G=ev(`(()=>{const L=[],F=[],T=[],u=um(),v=new THREE.Vector3(),C=${JSON.stringify(c)},ins=(x,y)=>x>=C[0]&&x<=C[1]&&y>=C[2]&&y<=C[3];scene.updateMatrixWorld(true);
    scene.traverse(o=>{if(!(o.isMesh||o.isLineSegments||o.isLine)||!o.geometry||!o.geometry.attributes.position||o.parent===gridGroup)return;let p=o;while(p){if(p.visible===false)return;p=p.parent;}const g=o.geometry,P=g.attributes.position,I=g.index?g.index.array:null,n=I?I.length:P.count,m=Array.isArray(o.material)?o.material[0]:o.material,col=m&&m.color?'#'+m.color.getHexString():(m&&m.uniforms&&m.uniforms.uC?'#'+m.uniforms.uC.value.getHexString():'#aaa');
      const pt=k=>{v.fromBufferAttribute(P,k).applyMatrix4(o.matrixWorld);return [v.x+O[0],v.y+O[1]];};
      if(o.isMesh){for(let i=0;i+2<n;i+=3){const a=pt(I?I[i]:i),b=pt(I?I[i+1]:i+1),d=pt(I?I[i+2]:i+2);if(ins(a[0],a[1])||ins(b[0],b[1]))F.push([a,b,d,col,o.renderOrder]);}}
      else{const st=o.isLineSegments?2:1;for(let i=0;i+1<n;i+=st){const a=pt(I?I[i]:i),b=pt(I?I[i+1]:i+1);if(ins(a[0],a[1])||ins(b[0],b[1]))L.push([a,b,col,o.renderOrder]);}}});
    for(const e of doc.entities){if(e.t!=='text')continue;const q=textQuad(e)[0];if(ins(q[0],q[1]))T.push([q[0],q[1],e.h,e.rot||0,e.text,disp(e.col||(LM.get(e.l)||{}).color||'#fff'),fontOf(e)]);}return {L,F,T};})()`);
  const cv=document.createElement('canvas'),Wd=innerWidth,Hd=innerHeight;cv.width=Wd;cv.height=Hd;cv.style.cssText='position:fixed;left:0;top:0;z-index:20;background:#1b1e27';document.body.appendChild(cv);
  const g=cv.getContext('2d'),sc=Math.min((Wd-20)/(c[1]-c[0]),(Hd-40)/(c[3]-c[2])),X=x=>10+(x-c[0])*sc,Y=y=>30+(c[3]-y)*sc;g.fillStyle='#1b1e27';g.fillRect(0,0,Wd,Hd);
  const it=[...G.F.map(f=>[0,f[4],f]),...G.L.map(l=>[1,l[3],l])].sort((p,q)=>p[1]-q[1]);
  for(const [k,,o] of it){if(k===0){g.beginPath();g.moveTo(X(o[0][0]),Y(o[0][1]));g.lineTo(X(o[1][0]),Y(o[1][1]));g.lineTo(X(o[2][0]),Y(o[2][1]));g.closePath();g.fillStyle=o[3];g.fill();}else{g.beginPath();g.moveTo(X(o[0][0]),Y(o[0][1]));g.lineTo(X(o[1][0]),Y(o[1][1]));g.strokeStyle=o[2];g.lineWidth=1;g.stroke();}}
  for(const t of G.T){g.save();g.translate(X(t[0]),Y(t[1]));g.rotate(-t[3]*Math.PI/180);g.font=t[6].replace('100px',(t[2]*sc*100/72).toFixed(2)+'px');g.fillStyle=t[5];g.fillText(t[4],0,0);g.restore();}
  g.fillStyle='#ddd';g.font='13px sans-serif';g.fillText(title+' · '+G.L.length+' çizgi, '+G.T.length+' yazı',10,18);
}
