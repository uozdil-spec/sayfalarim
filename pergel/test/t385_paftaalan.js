/* t385: AutoCAD paftası çizim alanında (AutoCAD'deki gibi): pafta sekmesi çizim alanını paftaya çevirir, Model geri getirir.
   Görünüm penceresi içeriği pencere sınırına kırpılır (çizgi ve dolgu tam, yazı ekranda), yakalama pencere içinde, seçim/ölçme çalışır, çizim değişmez.
   veri/t384_pafta.dxf (ezdxf; AutoCAD'de denenmedi). Konumlar t384 ile aynı elle hesap. */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t384_pafta.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t385');finishImport(res,'t385');await new Promise(r=>setTimeout(r,400));try{closeModal(false);}catch(_){}
    const out={};const m0=doc.entities.map(e=>e.id).join(','),n0=doc.entities.length,cam0=[V.az,V.el,V.d,V.t.x+O[0],V.t.y+O[1]];
    [...document.querySelectorAll('#lytBar button')].find(b=>b.textContent==='Layout1').click();await new Promise(r=>setTimeout(r,200));
    out.on=!!LYM&&LYM.k===0;out.tabs=[...document.querySelectorAll('#lytBar button')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')).join('|');
    out.kinds=doc.entities.map(e=>e.lyk?'k':e.vpb?'b':e.lyv?'v':'p').join('');out.ro=isRO();out.d2=D2();
    rebuildWires();const V2=[];wireGroup.traverse(o=>{const g=o.geometry;if(!g)return;const P=g.attributes.instanceStart?null:g.attributes.position;if(!P)return;for(let i=0;i<P.count;i++)V2.push([P.getX(i)+O[0],P.getY(i)+O[1]]);});
    const L=doc.lyts[0],clips=L.vps.map(v=>v.clip&&v.clip.length>2?v.clip:[[v.c[0]-v.w/2,v.c[1]-v.h/2],[v.c[0]+v.w/2,v.c[1]-v.h/2],[v.c[0]+v.w/2,v.c[1]+v.h/2],[v.c[0]-v.w/2,v.c[1]+v.h/2]]);
    const onSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(l*l);if(t<-1e-6||t>1+1e-6)return false;return Math.abs((p[0]-a[0])*dy-(p[1]-a[1])*dx)/l<1e-3;};
    const onPoly=(p,P)=>P.some((a,i)=>onSeg(p,a,P[(i+1)%P.length]));const inP=(p,P)=>ptInPoly(p,P)||onPoly(p,P);
    const paper=[];for(const e of doc.entities)if(!e.lyv){const w=wirePts(e).a;for(let i=0;i+2<w.length;i+=3)paper.push([w[i],w[i+1]]);if(e.t==='hatch'&&e.lyk)for(const q of e.pts)paper.push([q[0],q[1]]);}
    const isPaper=p=>paper.some(q=>Math.abs(q[0]-p[0])<1e-3&&Math.abs(q[1]-p[1])<1e-3);
    const bad=V2.filter(p=>!clips.some(P=>inP(p,P))&&!isPaper(p)&&!doc.entities.some(e=>!e.lyv&&(e.t==='poly'||e.t==='line')&&onPoly(p,(e.pts||[e.p1,e.p2]).map(q=>[q[0],q[1]]))));
    out.nv=V2.length;out.bad=bad.slice(0,5).map(p=>p.map(x=>+x.toFixed(3)));
    out.cut=V2.filter(p=>clips.some(P=>onPoly(p,P)&&!P.some(c=>Math.abs(c[0]-p[0])<1e-3&&Math.abs(c[1]-p[1])<1e-3))).length;
    out.wall=['20,210','220,210','220,90','20,90'].map(k=>k.split(',').map(Number)).every(c=>V2.some(p=>Math.abs(p[0]-c[0])<1e-6&&Math.abs(p[1]-c[1])<1e-6));
    {const sc=100/10000,a=30*Math.PI/180,f=(x,y)=>[320+(x*Math.cos(a)-y*Math.sin(a))*sc-5000*sc,150+(x*Math.sin(a)+y*Math.cos(a))*sc-3000*sc];out.twq=[f(0,0),f(10000,0),f(10000,6000)].map(q=>q.map(x=>+x.toFixed(3)));out.tw=[0,1].every(i=>V2.some(p=>Math.abs(p[0]-out.twq[i][0])<2e-3&&Math.abs(p[1]-out.twq[i][1])<2e-3))&&!V2.some(p=>Math.abs(p[0]-out.twq[2][0])<2e-3&&Math.abs(p[1]-out.twq[2][1])<2e-3);}
    buildSnap();const SA=snapPts||[];let sb=0,sn=0;for(let i=0;i+3<SA.length;i+=4){const p=[SA[i]+0,SA[i+1]+0];sn++;if(!clips.some(P=>inP(p,P))&&!isPaper(p)&&!doc.entities.some(e=>!e.lyv&&!e.lyk&&((e.p&&Math.abs(e.p[0]-p[0])<1e-6&&Math.abs(e.p[1]-p[1])<1e-6)||((e.t==='poly'||e.t==='line')&&onPoly(p,(e.pts||[e.p1,e.p2]).map(q=>[q[0],q[1]])))))){sb++;(out.sbp||(out.sbp=[])).push([p[0].toFixed(2),p[1].toFixed(2),SA[i+3]]);}}out.snap=[sn,sb];
    setTool('line');out.tool=tool?tool.name||tool:null;setTool('measure');out.meas=!!tool;setTool(null);
    let er=null;try{pushUndo();}catch(e){er=e.ro;}out.undoBlocked=!!er;undo();out.still=!!LYM;
    const cd=cleanDoc();out.saveModel=cd.entities.length===n0&&!Object.keys(cd.blocks||{}).some(k=>/^pm_v/.test(k))&&cd.ro==null;
    [...document.querySelectorAll('#lytBar button')].find(b=>b.textContent==='Pafta 2').click();await new Promise(r=>setTimeout(r,100));out.k2=LYM&&LYM.k;out.kinds2=doc.entities.map(e=>e.lyk?'k':e.vpb?'b':e.lyv?'v':'p').join('');
    [...document.querySelectorAll('#lytBar button')].find(b=>b.textContent==='Model').click();await new Promise(r=>setTimeout(r,100));
    out.back=!LYM&&doc.entities.map(e=>e.id).join(',')===m0&&!Object.keys(doc.blocks).some(k=>/^pm_v/.test(k))&&!isRO();
    const cam1=[V.az,V.el,V.d,V.t.x+O[0],V.t.y+O[1]];out.cam=cam0.every((v,i)=>Math.abs(v-cam1[i])<1e-6*Math.max(1,Math.abs(v)));out.tabsM=[...document.querySelectorAll('#lytBar button')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')).join('|');
    return out;})()`);
  log(JSON.stringify(A));
  chk(A.on&&A.tabs==='Model|Layout1*|Pafta 2|⎙','Layout1 sekmesi çizim alanında açıldı, sekme işaretli, yazdır düğmesi var: '+A.tabs);
  chk(A.kinds.split('').sort().join('')==='bbkpppvvv','kâğıt sınırı, 2 pencere kenarı (kırpma sınırlı pencerede kenar o sınır), 3 pencere, 3 kâğıt nesnesi: '+A.kinds);
  chk(A.ro&&A.d2,'paftada çizim değiştirilemez, üstten 2B görünüm');
  chk(A.nv>0&&!A.bad.length,'çizilen her nokta pencere içinde ya da kâğıt nesnesinde ('+A.nv+' nokta) '+JSON.stringify(A.bad));
  chk(A.cut>0,'pencere sınırında kırpılmış çizgi uçları var: '+A.cut);
  chk(A.wall,'1:50 pencerede duvar köşeleri kâğıtta elle hesaptaki yerde (x 20–220, y 90–210 mm; t384 SVG resminde y aşağı 87–207)');
  chk(A.tw,'döndürülmüş pencerede model köşeleri (0,0) ve (10000,0) elle hesaptaki yerde, pencere dışındaki (10000,6000) kırpıldı: '+JSON.stringify(A.twq));
  chk(A.snap[0]>0&&A.snap[1]===0,'yakalama noktaları yalnız pencere içinde ve kâğıt nesnelerinde: '+A.snap+' '+JSON.stringify(A.sbp||[]));
  chk(!A.tool&&A.meas,'çizim aracı açılmıyor, ölçme açılıyor');
  chk(A.undoBlocked&&A.still,'geri al paftada çizimi değiştirmiyor');
  chk(A.saveModel,'paftada açıkken kayıt modeli yazar (pafta görünümü kaydedilmez)');
  chk(A.k2===1&&A.kinds2.split('').sort().join('')==='bbkpv','Pafta 2: kâğıt, iki pencere kenarı (biri kapalı pencere), 1 pencere, kâğıt nesneleri: '+A.kinds2);
  chk(A.back&&A.cam&&A.tabsM==='Model*|Layout1|Pafta 2','Model sekmesi modeli, katmanları ve eski görünümü geri getirdi: '+A.tabsM);
  /* AutoCAD gibi beyaz kâğıt + gölge; renk 7 siyah, diğer renkler aynı; tema değişse de; Model'e dönünce eski renkler */
  const P=await ev(`(async()=>{lytEnter(0);await new Promise(r=>setTimeout(r,100));const H=LYBG.children;const cc=new THREE.Color(),gcc=()=>{if(renderer)renderer.getClearColor(cc);else cc.set(LYM?LYPAP.out:TH.bg);};gcc();
    const o={pap:H.length===2&&H[1].material.color.getHexString()==='ffffff'&&H[1].position.z<0,sh:H[0].material.color.getHexString()!=='ffffff',bg:TH.bg,w:disp('#ffffff'),y:disp('#ffff00'),c:disp('#00ffff'),g:disp('#808080'),out:'#'+cc.getHexString(),grid:gridGroup.visible};
    const dk=document.documentElement.dataset.theme;document.documentElement.dataset.theme=dk==='light'?'dark':'light';applyTheme();o.bg2=TH.bg;o.w2=disp('#ffffff');document.documentElement.dataset.theme=dk||'';if(!dk)delete document.documentElement.dataset.theme;applyTheme();
    lytExit();await new Promise(r=>setTimeout(r,100));gcc();o.bg3=TH.bg;o.w3=disp('#ffffff');o.out3='#'+cc.getHexString();o.sheet=cssv('--sheet');o.grid3=gridGroup.visible;o.nb=LYBG.children.length;return o;})()`);
  chk(P.pap&&P.sh&&P.bg==='#ffffff'&&P.w==='#000000'&&P.y==='#ffff00'&&P.c==='#00ffff'&&P.g==='#808080'&&P.out!=='#ffffff'&&!P.grid,'paftada kâğıt beyaz ve gölgeli, renk 7 siyah, sarı/camgöbeği/gri aynı, kâğıt dışı gri ('+P.out+'), ızgara yok');
  chk(P.bg2==='#ffffff'&&P.w2==='#000000','tema değişince paftanın renkleri aynı kalır');
  chk(P.bg3===P.sheet&&P.out3===P.sheet.toLowerCase()&&P.grid3&&!P.nb,'Model sekmesinde çizim zemini ve renkler temaya döner ('+P.bg3+', renk 7 → '+P.w3+'), ızgara '+P.grid3);
  /* metraj değişmez; paftadayken kaydet-aç modeli yazar ve açar; paftalı DWG (cfg.dwg, varsayılan GitHub'daki LibreDWG 2018 Dynblocks) */
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');
  const Q=`(()=>{let n=0,l=0,a=0;for(const e of doc.entities){const q=entQty(e)||{};n++;l+=q.len||0;a+=q.area||0;}return [n,+l.toFixed(9),+a.toFixed(9)];})()`;
  const B2=await ev(`(async()=>{const q0=${Q};lytEnter(0);await new Promise(r=>setTimeout(r,100));const J=JSON.stringify(cleanDoc());loadDoc(JSON.parse(J));await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){}
    const q1=${Q};return {q0,q1,pm:!!LYM,ly:(doc.lyts||[]).length,ro:isRO(),tabs:[...document.querySelectorAll('#lytBar button')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')).join('|')};})()`);
  chk(JSON.stringify(B2.q0)===JSON.stringify(B2.q1)&&!B2.pm&&B2.ly===2&&!B2.ro&&/^Model\*/.test(B2.tabs),'paftadayken kaydedilen çizim açılınca model ve metraj aynı ('+B2.q0+'), paftalar yerinde, Model sekmesinde açılır');
  const url=cfg.dwg||'https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/2018/Dynblocks.dwg';let buf=null;try{const rr=await fetch(url);if(rr.ok)buf=await rr.arrayBuffer();}catch(_){}
  if(buf){W.__buf=buf;const D=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,0);const db=inst.convert(dwg);const res=importRaw(dwgToRaw(db),'t385d');finishImport(res,'t385d');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
      const ids=doc.entities.map(e=>e.id).join(','),q0=${Q};lytEnter(0);await new Promise(r=>setTimeout(r,100));const k=doc.entities.map(e=>e.lyk?'k':e.vpb?'b':e.lyv?'v':'p').join('');buildSnap();const ns=(snapPts||[]).length/4;
      setTool('measure');const me=!!tool;setTool(null);lytExit();await new Promise(r=>setTimeout(r,100));const q1=${Q};return {k,ns,me,same:ids===doc.entities.map(e=>e.id).join(','),q0,q1,ly:doc.lyts.length};})()`);
    chk(D.k.includes('v')&&D.k.includes('b')&&D.ns>0&&D.me&&D.same&&JSON.stringify(D.q0)===JSON.stringify(D.q1),'paftalı DWG (Dynblocks): pafta çizim alanında ('+D.k+', '+D.ns+' yakalama noktası), ölçme açılır, Model\'e dönünce nesneler ve metraj aynı ('+D.q0+')');}
  else chk(false,'Dynblocks DWG indirilemedi');
  log('SONUÇ '+ok+'/'+(ok+bad));}
