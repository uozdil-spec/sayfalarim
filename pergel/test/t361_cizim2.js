/* 2. grup çizim araçları: yay parçalı çoklu çizgi (boy/alan/öteleme/ekle/ters/patlat/birleştir), elips yayı, halka, bulut, çok satırlı yazı, tablo, çok oklu not, merkez işareti, eksen çizgisi, kırık yarıçap, yinelenenleri sil, DXF; değerler formülle */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*(1+Math.abs(b));const PI=Math.PI;
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;delete S.tmode;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  /* yay parçalı çoklu çizgi */
  let q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0]],[1,1]);return Object.assign(bgQty(e),{ok:bgOk(e)});`);chk('iki yarım daire = daire r 5: boy 10π, alan 25π',q.ok&&near(q.len,10*PI)&&near(q.area,25*PI),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0],[10,10,0],[0,10,0]],[0,0,0,1]);return bgQty(e);`);chk('kare + dışa yarım daire: alan 100 + 12,5π, boy 30 + 5π',near(q.area,100+12.5*PI)&&near(q.len,30+5*PI),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0],[10,10,0],[0,10,0]],[0,0,0,-1]);return bgQty(e);`);chk('kare − içe yarım daire: alan 100 − 12,5π',near(q.area,100-12.5*PI),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:false},[[0,0,0],[10,0,0]],[Math.tan(Math.PI/8)]);return bgQty(e);`);chk('çeyrek yay (θ 90°): r = 5√2, boy r·π/2',near(q.len,5*Math.SQRT2*PI/2),q.len);
  q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0]],[1,1]),o=bgOffset(e,[20,0,0],1);return o?Object.assign(bgQty(o),{ok:bgOk(o)}):null;`);chk('daireyi dışa 1 ötele: r 6, boy 12π, alan 36π',q&&q.ok&&near(q.len,12*PI,1e-9)&&near(q.area,36*PI,1e-9),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0],[10,4,0],[0,4,0]],[0,1,0,1]),o=bgOffset(e,[5,30,0],1);return {a:bgQty(o).area,l:bgQty(o).len};`);chk('stadyum ötele (+1): alan (10)(6) + π·3²',near(q.a,60+9*PI,1e-9)&&near(q.l,20+6*PI,1e-9),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0],[10,4,0],[0,4,0]],[0,1,0,1]),o=bgOffset(e,[5,2,0],1);return {a:bgQty(o).area};`);chk('stadyum içe ötele (−1): alan 10·2 + π·1²',near(q.a,20+PI,1e-9),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:false},[[0,0,0],[10,0,0],[20,0,0]],[1,0]),L0=bgQty(e).len;bgInsert(e,[5,-5,0]);return {L0,L1:bgQty(e).len,n:e.bv.length,ok:bgOk(e)};`);chk('yaya köşe ekle: boy aynı, köşe 4',q.ok&&near(q.L0,q.L1,1e-12)&&q.n===4,JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:true},[[0,0,0],[10,0,0],[10,10,0],[0,10,0]],[0,.3,0,-.5]),a=bgQty(e);bgReverse(e);const b=bgQty(e);return {a,b};`);chk('ters çevir: boy ve alan aynı, yön ters',near(q.a.len,q.b.len,1e-12)&&near(q.a.area,q.b.area,1e-12)&&Math.sign(q.a.sa)===-Math.sign(q.b.sa),JSON.stringify(q));
  q=J(`const e=bgSet({t:'poly',closed:false,l:1},[[0,0,0],[10,0,0],[10,10,0]],[0,.5]),p=bgExplode(e);return {n:p.length,t:p.map(x=>x.t),L:p.reduce((s,x)=>s+entQty(x).len,0)/um(),L0:bgQty(e).len};`);chk('patlat: çizgi + yay, toplam boy aynı',q.n===2&&q.t[0]==='line'&&q.t[1]==='arc'&&near(q.L,q.L0,1e-9),JSON.stringify(q));
  q=J(`loadDoc(newDoc());const a=addEnt({t:'line',l:1,p1:[0,0,0],p2:[10,0,0]}),b=addEnt({t:'arc',l:1,c:[10,5,0],r:5,a1:-90,a2:90}),c=addEnt({t:'line',l:1,p1:[10,10,0],p2:[0,10,0]}),d=addEnt({t:'line',l:1,p1:[50,50,0],p2:[60,50,0]});
    const R=bgJoin(peGroup(a,[b,c,d],1e-9),1e-9);return {n:R.length,ids:R[0].ids.length,len:bgQty(R[0].e).len,cl:R[0].e.closed};`);chk('birleştir: çizgi + yay + çizgi tek çoklu çizgi, uzak çizgi alınmaz, boy 20 + 5π',q.n===1&&q.ids===3&&near(q.len,20+5*PI,1e-9),JSON.stringify(q));
  /* çoklu çizgi aracı yay yolu */
  q=J(`loadDoc(newDoc());delete S.tmode;setTool('poly');tool.point([0,0,0]);tool.point([10,0,0]);tool.setOpt('a');tool.point([10,10,0]);tool.setOpt('l');tool.point([0,10,0]);tool.enter();const e=doc.entities[doc.entities.length-1];return {ok:bgOk(e),bg:e.bg,len:entQty(e).len/um()};`);
  chk('çoklu çizgi aracı: çizgi → teğet yay (yarım daire) → çizgi',q.ok&&near(q.bg[1],1,1e-9)&&near(q.len,20+5*PI,1e-9),JSON.stringify(q));
  /* halka */
  q=J(`loadDoc(newDoc());S.dnI=5;S.dnO=10;setTool('donut');tool.point([0,0,0]);setTool(null);const e=doc.entities[0];return {r:e.r,dw:e.dw,a:entQty(e).area/um()/um(),w:wirePts(e).tri?1:0};`);chk('halka iç 5 dış 10: alan π(25 − 6,25), dolgu var',near(q.a,PI*(25-6.25),1e-12)&&near(q.r,3.75)&&near(q.dw,2.5)&&q.w===1,JSON.stringify(q));
  /* elips yayı: boy sayısal integral (Simpson, 200 000 aralık) ile */
  q=J(`const e={t:'ellipse',c:[0,0,0],rx:10,ry:4,t1:0,t2:Math.PI/2};return entQty(e).len/um();`);{let s=0;const N=200000,h=(PI/2)/N,f=t=>Math.hypot(10*Math.sin(t),4*Math.cos(t));for(let i=0;i<=N;i++)s+=(i===0||i===N?1:i%2?4:2)*f(i*h);s*=h/3;chk('elips yayı boyu = integral',near(q,s,1e-10),q+' / '+s);}
  q=J(`const e={t:'ellipse',c:[0,0,0],rx:10,ry:4};const k=entQty(e);return {area:k.area/um()/um()};`);chk('kapalı elips alanı π·a·b',near(q.area,40*PI),JSON.stringify(q));
  /* bulut */
  q=J(`loadDoc(newDoc());S.rcL=20;delete S.rcRev;delete S.tmode;setTool('revcloud');tool.point([0,0,0]);tool.point([100,60,0]);setTool(null);const e=doc.entities[0],b=e.bg,t=Math.tan(4*Math.atan(.52)/4),on=e.bv.every(p=>Math.abs(p[0])<1e-9||Math.abs(p[0]-100)<1e-9||Math.abs(p[1])<1e-9||Math.abs(p[1]-60)<1e-9);
    return {ok:bgOk(e),cl:e.closed,n:e.bv.length,eq:b.every(x=>Math.abs(Math.abs(x)-t)<1e-12),on,sa:bgQty(e).sa,ar:bgQty(e).area};`);chk('bulut: kapalı, köşeler dikdörtgen çevresinde, yaylar eşit, dışa şişer (alan > 6000)',q.ok&&q.cl&&q.eq&&q.on&&q.ar>6000,JSON.stringify(q));
  /* çok satırlı yazı */
  q=J(`const e={t:'text',ml:1,p:[0,0,0],h:10,rot:0,al:'l',text:'bir iki üç dört beş altı yedi sekiz\\ndokuz',mw:100};const L=textItems(e),w=Math.max(...L.filter(x=>x.text.trim()).map(x=>textW(x)));return {n:L.length,w,y:L.map(x=>x.p[1])};`);
  chk('çok satırlı yazı: genişlik 100’e sarar, satırlar aşağı iner',q.n>=3&&q.w<=100+1e-9&&q.y.every((v,i,a)=>i===0||v<a[i-1]),JSON.stringify(q));
  /* tablo */
  q=J(`loadDoc(newDoc());const e=addEnt({t:'table',l:1,p:[0,0,0],rot:0,cw:[30,40],rh:[10,10,10],c:[['a','b'],['1','2']],h:4,tt:'T',hd:1});const C=tblCorners(e),w=wirePts(e),x=explodeOne(e);return {C,txt:(w.txt||[]).length,lines:x.filter(o=>o.t==='line').length,texts:x.filter(o=>o.t==='text').length};`);
  chk('tablo: köşeler (0,0) (70,0) (70,−30) (0,−30), 5 yazı',JSON.stringify(q.C.map(p=>[+p[0].toFixed(9),+p[1].toFixed(9)]))==='[[0,0],[70,0],[70,-30],[0,-30]]'&&q.txt===5&&q.texts===5,JSON.stringify(q));
  q=J(`const e=doc.entities[0];pushUndo();xfEnt(e,{k:'f',a:[100,0,0],b:[100,10,0]});const C=tblCorners(e);return C.map(p=>[+p[0].toFixed(9),+p[1].toFixed(9)]);`);chk('tabloyu aynala: aynı kutu x 130..200, yazı ters dönmez',JSON.stringify(q.map(p=>p[0]).sort((a,b)=>a-b))==='[130,130,200,200]',JSON.stringify(q));
  /* çok oklu not */
  q=J(`loadDoc(newDoc());const e=addEnt({t:'leader',l:1,pts:[[0,0,0],[20,20,0]],br:[[0,40,0],[40,40,0]],text:'A',h:5});const w=wirePts(e);return {seg:w.a.length/6,tri:(w.tri||[]).length/9};`);chk('çok oklu not: 3 ok ucu çizilir',q.tri>=3,JSON.stringify(q));
  /* merkez işareti, eksen çizgisi, kırık yarıçap */
  q=J(`loadDoc(newDoc());const c=addEnt({t:'circle',l:1,c:[0,0,0],r:50});setTool('cmark');const o={x:0,y:0};toScr(50,0,0,o);cur.sx=o.x;cur.sy=o.y;tool.point([50,0,0]);setTool(null);const d=doc.entities.find(x=>x.k==='cen');const g=dimGeom(d);pushUndo();xfEnt(c,{k:'m',d:[10,5,0]});c.r=60;touch(c);dimSync();return {d:!!d,s:g.segs.length,c:d.c,r:d.r};`);
  chk('merkez işareti daireye bağlı: daire taşınınca/büyüyünce izler',q.d&&q.s>=6&&near(q.c[0],10)&&near(q.c[1],5)&&near(q.r,60),JSON.stringify(q));
  q=J(`loadDoc(newDoc());const a=addEnt({t:'line',l:1,p1:[0,0,0],p2:[100,0,0]}),b=addEnt({t:'line',l:1,p1:[100,20,0],p2:[0,20,0]});const g=clGeom(a,b);const d=addEnt({t:'dim',l:1,k:'cl',ca:a.id,cb:b.id,a:g.a,b:g.b,h:2});b.p1=[100,40,0];b.p2=[0,40,0];touch(b);dimSync();const G=dimGeom(d);return {a:d.a,b:d.b,s:G.segs.length};`);
  chk('eksen çizgisi iki çizginin ortasında (y 20), çizgi kayınca izler',near(q.a[1],20)&&near(q.b[1],20)&&near(Math.min(q.a[0],q.b[0]),0)&&near(Math.max(q.a[0],q.b[0]),100)&&q.s>5,JSON.stringify(q));
  q=J(`const d={t:'dim',k:'jog',c:[0,0,0],r:500,ang:45,o:[300,200,0],j:[330,300,0],h:10};const g=dimGeom(d);return {t:g.txt&&g.txt.text,s:g.segs.length};`);chk('kırık yarıçap gerçek yarıçapı yazar (R500)',q.t&&/500/.test(q.t)&&q.s>=4,JSON.stringify(q));
  /* yinelenenleri sil */
  q=J(`loadDoc(newDoc());const L=(a,b)=>addEnt({t:'line',l:1,p1:a,p2:b});L([0,0,0],[10,0,0]);L([10,0,0],[0,0,0]);L([5,5,0],[5,5,0]);L([20,0,0],[30,0,0]);L([25,0,0],[40,0,0]);addEnt({t:'circle',l:1,c:[0,0,0],r:3});addEnt({t:'circle',l:1,c:[0,0,0],r:3});
    const r=okRun(doc.entities.slice(),{tol:1e-6,ov:true,ee:false,z:true});okApply(r);const ls=doc.entities.filter(e=>e.t==='line').map(e=>[Math.min(e.p1[0],e.p2[0]),Math.max(e.p1[0],e.p2[0])]).sort((a,b)=>a[0]-b[0]);return {dup:r.dup,zero:r.zero,mrg:r.mrg,n:doc.entities.length,ls};`);
  chk('yinelenen: 2 yinelenen, 1 sıfır boylu silindi, üst üste binen 20..30 + 25..40 → 20..40',q.dup===2&&q.zero===1&&q.mrg===1&&q.n===3&&JSON.stringify(q.ls)==='[[0,10],[20,40]]',JSON.stringify(q));
  q=J(`undo();return doc.entities.length;`);chk('tek geri al hepsini getirir',q===7,q);
  /* aynalama: yay parçalı çoklu çizgi alanı ve yay ortası */
  q=J(`loadDoc(newDoc());const e=addEnt(bgSet({t:'poly',l:1,closed:true},[[0,0,0],[10,0,0],[10,10,0],[0,10,0]],[0,0,0,1]));const a=bgQty(e).area;xfEnt(e,{k:'f',a:[0,0,0],b:[0,10,0]});const m=bgMid(e.bv[3],e.bv[0],e.bg[3]);return {a,b:bgQty(e).area,ok:bgOk(e),m};`);
  chk('aynala: alan aynı, yarım daire x = 5 tarafında (aynalanmış dışa)',q.ok&&near(q.a,q.b,1e-12)&&near(q.m[0],5,1e-9)&&near(q.m[1],5,1e-9),JSON.stringify(q));
  /* DXF gidiş-dönüş */
  q=J(`loadDoc(newDoc());addEnt(bgSet({t:'poly',l:1,closed:true},[[0,0,0],[10,0,0]],[1,1]));addEnt({t:'ellipse',l:1,c:[50,0,0],rx:10,ry:4,t1:0,t2:Math.PI/2});addEnt({t:'circle',l:1,c:[100,0,0],r:3.75,dw:2.5});addEnt({t:'text',l:1,ml:1,p:[0,50,0],h:5,rot:0,al:'l',text:'a b\\nc',mw:40});
    const R=parseDXF(dxfString());const pl=R.ents.filter(r=>r.type==='POLY'&&r.pts.some(p=>Math.abs(p[3]||0)>1e-9)),el=R.ents.find(r=>r.type==='ELLIPSE'),mt=R.ents.find(r=>r.type==='MTEXT');return {pl:pl.length,el:el?[el.ratio,el.t1,el.t2]:null,mt:mt?[mt.text,mt.h]:null,types:R.ents.map(r=>r.type)};`);
  chk('DXF: ELLIPSE yay parametreleri, MTEXT, iki POLYLINE (yaylı + halka)',q.el&&near(q.el[0],.4)&&near(q.el[1],0)&&near(q.el[2],PI/2,1e-6)&&q.mt&&/a b/.test(q.mt[0])&&q.pl>=2,JSON.stringify(q));
  q=J(`const s=dxfString(),R=parseDXF(s),d=importRaw(R,'x').doc;const p=d.entities.filter(e=>e.t==='poly');return p.map(e=>({n:e.pts.length,L:entQty(e).len/um()}));`);
  chk('DXF içe aktar: yaylı çoklu çizgi boyu ≈ 10π (içe aktarma yayı noktaya çevirir)',q.some(x=>Math.abs(x.L-10*PI)<0.05),JSON.stringify(q));
  /* arayüz: her yeni araç açılır, yan kutu ve Özellikler çizilir, hata yok */
  q=J(`const errs=[];const oe=window.onerror;window.onerror=(m)=>{errs.push(String(m));};loadDoc(newDoc());const out={};
    for(const t of ['ray','donut','revcloud','mtext','table','mleader','cmark','cline','dimjog','pedit','overkill']){try{setTool(t);uiTool();out[t]=!!tool&&tool.name===t&&!!L('t_'+t)&&!!I18N.en['t_'+t]&&!!IC[t]&&!!HOWTO[t]&&!!TOOLG[t];setTool(null);}catch(er){out[t]=String(er);}}
    window.onerror=oe;return {out,errs};`);
  chk('11 araç açılır; adı TR/EN, simgesi, kartı, sekmesi var',Object.values(q.out).every(v=>v===true)&&!q.errs.length,JSON.stringify(q));
  q=J(`loadDoc(newDoc());const e=addEnt(bgSet({t:'poly',l:1,closed:false},[[0,0,0],[10,0,0],[10,10,0]],[0,.5]));setTool('pedit');tool.pick(e);uiTool();const bs=[...document.querySelectorAll('#ptBox button[id^="sp_"]')].map(b=>b.id);
    document.getElementById('sp_rv').click();const r1=doc.entities[0].bv[0].slice();document.getElementById('sp_cl').click();const c=doc.entities[0].closed;document.getElementById('sp_dc').click();const st=!bgOk(doc.entities[0]);setTool(null);return {bs,r1,c,st};`);
  chk('çoklu çizgi düzenle yan kutusu: 8 düğme; ters çevir, kapat, yayları düzleştir çalışır',q.bs.length===8&&q.r1[0]===10&&q.r1[1]===10&&q.c===true&&q.st===true,JSON.stringify(q));
  q=J(`loadDoc(newDoc());const ids=[addEnt(bgSet({t:'poly',l:1,closed:true},[[0,0,0],[10,0,0]],[1,1])).id,addEnt({t:'circle',l:1,c:[0,0,0],r:3.75,dw:2.5}).id,addEnt({t:'ellipse',l:1,c:[0,0,0],rx:10,ry:4,t1:0,t2:1}).id,addEnt({t:'text',l:1,ml:1,p:[0,0,0],h:5,rot:0,al:'l',text:'a\\nb',mw:40}).id,addEnt({t:'table',l:1,p:[0,0,0],rot:0,cw:[30],rh:[10,10],c:[['a'],['b']],h:4,hd:1}).id,addEnt({t:'leader',l:1,pts:[[0,0,0],[5,5,0]],br:[[9,0,0]],text:'x',h:3}).id];
    const r={};for(const id of ids){sel=new Set([id]);selChanged();uiProps();const e=byId(id);r[e.t+(e.dw?'d':'')]=document.querySelector('#props').textContent.length;}sel.clear();selChanged();return r;`);
  chk('Özellikler: yaylı çoklu çizgi, halka, elips yayı, çok satırlı yazı, tablo, çok oklu not',Object.values(q).every(v=>v>20),JSON.stringify(q));
  q=J(`loadDoc(newDoc());const e=addEnt({t:'table',l:1,p:[0,0,0],rot:0,cw:[30,30],rh:[10,10,10],c:[['A','B'],['','']],h:4,hd:1});tblEdit(e);const P=document.getElementById('tbP');P.value='1\\t2\\n3\\t4';P.oninput();document.querySelector('#modal [data-tb=ac]').click();document.querySelector('#modal .btn.pri').click();return {c:e.c,cw:e.cw.length,rh:e.rh.length};`);
  chk('tabloyu düzenle: Excel’den yapıştır 2×2, sütun ekle, satırlar uzar',JSON.stringify(q.c)==='[["A","B",""],["1","2",""],["3","4",""]]'&&q.cw===3&&q.rh===3,JSON.stringify(q));
  q=J(`loadDoc(newDoc());addEnt({t:'line',l:1,p1:[0,0,0],p2:[10,0,0]});addEnt({t:'line',l:1,p1:[0,0,0],p2:[10,0,0]});okDlg(doc.entities.slice());const t=document.getElementById('ok_res').textContent;document.querySelector('#modal .btn.pri').click();return {t,n:doc.entities.length};`);
  chk('yinelenenleri sil penceresi: sayar, temizler',/1/.test(q.t)&&q.n===1,JSON.stringify(q));
  q=J(`loadDoc(newDoc());const e=addEnt(bgSet({t:'poly',l:1,closed:false},[[0,0,0],[10,0,0],[10,10,0]],[0,.5]));sel=new Set([e.id]);selChanged();setTool('explode');const t=doc.entities.map(x=>x.t);return t;`);
  chk('Patlat aracı çoklu çizgiyi çizgi ve yaya ayırır',JSON.stringify(q)==='["line","arc"]',JSON.stringify(q));
  q=J(`loadDoc(newDoc());delete S.tmode;setTool('ellipse');tool.setOpt('arc');tool.point([0,0,0]);tool.point([10,0,0]);tool.number(4);tool.number(0);tool.number(90);setTool(null);const e=doc.entities[0];return e?{t1:e.t1,t2:e.t2,rx:e.rx,ry:e.ry,L:entQty(e).len/um()}:null;`);
  chk('elips yayı aracı 0°→90°: çeyrek elips',q&&near(q.t1,0,1e-12)&&near(q.t2,PI/2,1e-12)&&near(q.rx,10)&&near(q.ry,4),JSON.stringify(q));
  log('SONUÇ '+ok+'/'+n);return ok===n;}
