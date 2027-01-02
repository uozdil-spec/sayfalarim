/* 3. grup çizim araçları: helis, eğri birleştir (teğet/düzgün), yön çevir, renk geçişi, örtü, geometrik tolerans, ölçü aralığı, ölçü kır; değerler formülle */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*(1+Math.abs(b));const PI=Math.PI;
  const simp=(f,a,b,N=200000)=>{let s=0;const h=(b-a)/N;for(let i=0;i<=N;i++)s+=(i===0||i===N?1:i%2?4:2)*f(a+i*h);return s*h/3;};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;delete S.tmode;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  /* helis */
  let q=J(`return hxLen({c:[0,0,0],r1:10,r2:10,h:30,n:3,a0:0});`);chk('helis boyu (sabit r): n·√((2πr)² + (h/n)²)',near(q,3*Math.hypot(2*PI*10,10),1e-12),q);
  q=J(`return hxLen({c:[0,0,0],r1:10,r2:4,h:25,n:2.5,a0:0});`);{const TH=2*PI*2.5,dr=(4-10)/TH,dz=25/TH,s=simp(t=>Math.hypot(10+dr*t,dr,dz),0,TH);chk('konik helis boyu = integral',near(q,s,1e-10),q+' / '+s);}
  q=J(`loadDoc(newDoc());S.hxN=3;delete S.hxL;setTool('helix');tool.point([5,5,0]);tool.number(10);tool.enter();tool.number(30);setTool(null);const e=doc.entities[0];return e?{ok:hxOk(e),hx:e.hx,L:entQty(e).len/um(),p0:e.pts[0],p1:e.pts[e.pts.length-1]}:null;`);
  chk('helis aracı: merkez (5,5), r 10, h 30, 3 tur; başı (15,5,0), sonu (15,5,30)',q&&q.ok&&near(q.L,3*Math.hypot(2*PI*10,10),1e-12)&&near(q.p0[0],15)&&near(q.p1[2],30)&&near(q.p1[0],15,1e-9),JSON.stringify(q));
  q=J(`const e=doc.entities[0],E=occEdges(e).E;let L=0;for(const x of E)L+=OK.curveLength(x);const pr=OK.curveParameters(E[0]),a=OK.curvePointAtParam(E[0],pr.first),b=OK.curvePointAtParam(E[0],pr.last);return {L,a:[a.x,a.y,a.z],b:[b.x,b.y,b.z],n:E.length};`);
  chk('helis OCC eğrisi: boy formülle aynı, başlangıç noktası çizimdekiyle aynı',near(q.L,3*Math.hypot(2*PI*10,10),1e-7)&&([q.a,q.b].some(p=>Math.hypot(p[0]-15,p[1]-5,p[2])<1e-6)),JSON.stringify(q));
  q=J(`const e=doc.entities[0],A=alongFn(e),m=A.at(A.L/2),th=3*Math.PI;return {L:A.L,m,ex:[5+10*Math.cos(th),5+10*Math.sin(th),15]};`);chk('helis boyunca orta nokta (Eşit böl): θ = 3π, z 15',Math.hypot(q.m[0]-q.ex[0],q.m[1]-q.ex[1],q.m[2]-q.ex[2])<1e-9,JSON.stringify(q));
  q=J(`const e=doc.entities[0],L0=entQty(e).len;pushUndo();xfEnt(e,{k:'r',b:[0,0,0],a:90});const r1={ok:hxOk(e),L:entQty(e).len,c:e.hx.c.slice()};xfEnt(e,{k:'f',a:[0,0,0],b:[0,10,0]});const r2={ok:hxOk(e),L:entQty(e).len,lh:e.hx.lh,c:e.hx.c.slice()};xfEnt(e,{k:'s',b:[0,0,0],f:2});return {L0,r1,r2,L3:entQty(e).len,ok3:hxOk(e)};`);
  chk('helis döndür / aynala / ölçekle: kesin kalır, aynada dönüş yönü değişir, ölçekte boy ×2',q.r1.ok&&q.r2.ok&&q.ok3&&near(q.r1.L,q.L0,1e-12)&&near(q.r2.L,q.L0,1e-12)&&q.r2.lh===true&&near(q.L3,2*q.L0,1e-12)&&near(q.r1.c[0],-5)&&near(q.r2.c[0],5),JSON.stringify(q));
  /* eğri birleştir */
  q=J(`loadDoc(newDoc());const a={t:'line',p1:[0,0,0],p2:[10,0,0]},b={t:'line',p1:[20,10,0],p2:[30,10,0]},B=blendBz(curveEnd(a,[10,0,0]),curveEnd(b,[20,10,0]),false),d0=bzDer(B,0),d1=bzDer(B,1);return {B,d0,d1};`);
  chk('teğet geçiş (iki çizgi): başta ve sonda yön +x',q.B.length===4&&near(q.d0[1],0)&&q.d0[0]>0&&near(q.d1[1],0)&&q.d1[0]>0,JSON.stringify(q));
  q=J(`const a={t:'arc',c:[0,0,0],r:10,a1:0,a2:90},b={t:'arc',c:[30,0,0],r:5,a1:0,a2:120},EA=curveEnd(a,[0,10,0]),EB=curveEnd(b,[35,0,0]),B=blendBz(EA,EB,true),d0=bzDer(B,0),d1=bzDer(B,1),l=v=>Math.hypot(v[0],v[1]);return {n:B.length,t0:[d0[0]/l(d0),d0[1]/l(d0)],t1:[d1[0]/l(d1),d1[1]/l(d1)],k0:bzCurv(B,0),k1:bzCurv(B,1),EA,EB};`);
  chk('düzgün geçiş (iki yay): uçlarda yön sürer, eğrilik yayınkiyle aynı (1/10 ve 1/5)',q.n===6&&near(q.t0[0],-1,1e-12)&&near(q.t1[1],1,1e-12)&&near(q.k0,.1,1e-9)&&near(q.k1,.2,1e-9),JSON.stringify(q));
  q=J(`loadDoc(newDoc());const a=addEnt({t:'line',l:1,p1:[0,0,0],p2:[10,0,0]}),b=addEnt({t:'line',l:1,p1:[20,10,0],p2:[30,10,0]});delete S.tmode;setTool('blend');const o={x:0,y:0};toScr(9.9,0,0,o);cur.sx=o.x;cur.sy=o.y;tool.point([9.9,0,0]);toScr(20.1,10,0,o);cur.sx=o.x;cur.sy=o.y;tool.point([20.1,10,0]);setTool(null);const e=doc.entities[2];if(!e)return null;
    const s=t=>{const d=bzDer(e.bz,t);return Math.hypot(d[0],d[1],d[2]);};let L=0;const N=20000;for(let i=0;i<=N;i++)L+=(i===0||i===N?1:i%2?4:2)*s(i/N);L/=3*N;const E=occEdges(e).E;return {ok:bzOk(e),L:entQty(e).len/um(),num:L,occ:OK.curveLength(E[0]),p0:e.bz[0],p3:e.bz[3]};`);
  chk('eğri birleştir aracı: geçiş uçları çizgi uçlarında; boy integral ve OCC ile aynı',q&&q.ok&&near(q.L,q.num,1e-9)&&near(q.L,q.occ,1e-4)&&near(q.p0[0],10)&&near(q.p3[0],20),JSON.stringify(q));
  q=J(`const e=doc.entities[2],L0=entQty(e).len;xfEnt(e,{k:'r',b:[0,0,0],a:37});return {ok:bzOk(e),d:Math.abs(entQty(e).len-L0)};`);chk('geçiş eğrisini döndür: kesin kalır, boy aynı',q.ok&&q.d<1e-12,JSON.stringify(q));
  /* yön çevir */
  q=J(`loadDoc(newDoc());const a=addEnt({t:'line',l:1,p1:[0,0,0],p2:[10,0,0]}),p=addEnt({t:'poly',l:1,closed:false,pts:[[0,0,0],[5,0,0],[5,5,0]]}),h=addEnt({t:'poly',l:1,closed:false,hx:{c:[0,0,0],r1:5,r2:5,h:10,n:2,a0:0},pts:hxPts({c:[0,0,0],r1:5,r2:5,h:10,n:2,a0:0})});sel=new Set([a.id,p.id,h.id]);selChanged();setTool('reverse');return {a:a.p1,p:p.pts[0],h0:h.pts[0],ok:hxOk(h),L:entQty(h).len/um()};`);
  chk('yön çevir: çizgi, çoklu çizgi, helis (başı tepeye)',q.a[0]===10&&q.p[1]===5&&near(q.h0[2],10)&&q.ok&&near(q.L,2*Math.hypot(2*PI*5,5),1e-12),JSON.stringify(q));
  /* renk geçişi */
  q=J(`loadDoc(newDoc());const p=addEnt({t:'poly',l:1,closed:true,pts:[[0,0,0],[100,0,0],[100,50,0],[0,50,0]]});S.grO={k:'lin',c1:'#ff0000',c2:'#0000ff',a:0};sel=new Set([p.id]);selChanged();setTool('gradient');const e=doc.entities.find(x=>x.t==='hatch');const G=gradGeo(e);
    const C=gradGeo(Object.assign({},e,{gr:{k:'cyl',a:0}})),Sp=gradGeo(Object.assign({},e,{gr:{k:'sph'}}));const o=objMap.get(e.id);let sh=0;if(o)o.traverse(m=>{if(m.isMesh&&m.material&&m.material.isShaderMaterial)sh++;});
    return {pat:e.pat,wire:isWire(e),t0:gradT(G,0,25),t1:gradT(G,100,25),th:gradT(G,25,0),c:gradT(C,50,0),ce:gradT(C,0,0),s0:gradT(Sp,50,25),se:gradT(Sp,0,0),sh,svg:/linearGradient/.test((sheetSVG({paper:'A4',scale:50,o:'land'})||{}).svg||'')};`);
  chk('renk geçişi: kenarda 0, karşı kenarda 1, çeyrekte 0,25; silindir ortada 1; küre merkezde 0, köşede 1; paftada geçiş',q.pat==='grad'&&!q.wire&&near(q.t0,0)&&near(q.t1,1)&&near(q.th,.25)&&near(q.c,1)&&near(q.ce,0)&&near(q.s0,0)&&near(q.se,1)&&q.svg,JSON.stringify(q));
  q=J(`const e=doc.entities.find(x=>x.t==='hatch');return {a:entQty(e).area/um()/um()};`);chk('renk geçişi alanı = 100 × 50',near(q.a,5000),q.a);
  /* örtü */
  q=J(`loadDoc(newDoc());addEnt({t:'line',l:1,p1:[-50,0,0],p2:[50,0,0]});delete S.tmode;setTool('wipeout');tool.point([-10,-10,0]);tool.point([10,10,0]);setTool(null);const e=doc.entities.find(x=>x.t==='hatch');const s=(sheetSVG({paper:'A4',scale:50,o:'land'})||{}).svg||'';return {wo:e&&e.wo,op:e&&e.op,a:e&&entQty(e).area/um()/um(),white:/fill="#ffffff"/.test(s)};`);
  chk('örtü: 20 × 20, tam örtücü, paftada beyaz',q.wo===1&&q.op===1&&near(q.a,400)&&q.white,JSON.stringify(q));
  /* geometrik tolerans */
  q=J(`loadDoc(newDoc());const e=addEnt({t:'gtol',l:1,p:[0,0,0],rot:0,h:5,rows:[{s:'pos',d:1,v:'0.05',m:'M',A:{t:'A'},B:{t:'B'},C:{t:'C',m:'M'}}]});const w=wirePts(e),C=gtolCorners(e);return {txt:w.txt.map(t=>t.text),C,seg:w.a.length/6};`);
  chk('tolerans çerçevesi: Ø0.05 Ⓜ | A | B | C Ⓜ; yükseklik 2 × yazı',JSON.stringify(q.txt)==='["0.05","M","A","B","C","M"]'&&near(q.C[3][1],-10)&&q.seg>30,JSON.stringify(q));
  q=J(`const e=doc.entities[0],C0=gtolCorners(e);pushUndo();xfEnt(e,{k:'f',a:[100,0,0],b:[100,10,0]});const C=gtolCorners(e);return {w0:C0[1][0]-C0[0][0],x:C.map(p=>+p[0].toFixed(9)).sort((a,b)=>a-b),rot:e.rot};`);chk('toleransı aynala: kutu aynalanır, yazı ters dönmez',near(q.x[0],200-q.w0,1e-9)&&near(q.x[3],200,1e-9)&&(q.rot%360===0),JSON.stringify(q));
  q=J(`const s=dxfString(),R=parseDXF(s);return {t:R.ents.filter(r=>r.type==='TEXT').map(r=>r.text),l:R.ents.filter(r=>r.type==='LINE').length};`);chk('tolerans DXF: çizgiler ve yazılar',q.t.includes('0.05')&&q.l>30,JSON.stringify(q).slice(0,200));
  /* ölçü aralığı */
  q=J(`loadDoc(newDoc());const D=(y,x0,x1)=>addEnt({t:'dim',l:1,k:'lin',ax:'h',a:[x0,0,0],b:[x1,0,0],d:[x0,y,0],h:2});const b=D(10,0,10),c=D(13,0,20),d=D(30,0,30);const n=dimSpace(b,[c,d],5);return {n,y:[b.d[1],c.d[1],d.d[1]]};`);
  chk('ölçü aralığı 5: y 10, 15, 20',q.n===2&&JSON.stringify(q.y)==='[10,15,20]',JSON.stringify(q));
  q=J(`const [b,c,d]=doc.entities;dimSpace(b,[c,d],0);return [b.d[1],c.d[1],d.d[1]];`);chk('ölçü aralığı 0: hepsi aynı hizada',JSON.stringify(q)==='[10,10,10]',JSON.stringify(q));
  /* ölçü kır */
  q=J(`loadDoc(newDoc());const d=addEnt({t:'dim',l:1,k:'lin',ax:'h',a:[0,0,0],b:[100,0,0],d:[0,-20,0],h:2});addEnt({t:'line',l:1,p1:[50,-50,0],p2:[50,10,0]});addEnt({t:'line',l:1,p1:[-10,-10,0],p2:[110,-10,0]});const len=g=>g.segs.reduce((s,q)=>s+Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),0),L0=len(dimGeom(d));
    sel=new Set([d.id]);selChanged();S.dbG=3;delete S.tmode;setTool('dimbreak');const L1=len(dimGeom(d));return {bk:d.bk,L0,L1,g:d.bkg};`);
  chk('ölçü kır: 3 kesişim (ölçü çizgisi + iki uzatma çizgisi), boy 3 × 3 kısalır',q.bk&&q.bk.length===3&&near(q.L0-q.L1,9,1e-9),JSON.stringify(q));
  q=J(`const d=doc.entities[0];sel=new Set([d.id]);selChanged();S.tmode=Object.assign(S.tmode||{},{dimbreak:'rem'});setTool('dimbreak');delete S.tmode.dimbreak;return {bk:d.bk||null};`);chk('ölçü kır › Kaldır',q.bk===null,JSON.stringify(q));
  /* arayüz */
  q=J(`const errs=[];const oe=window.onerror;window.onerror=(m)=>{errs.push(String(m));};loadDoc(newDoc());const out={};
    for(const t of ['gradient','wipeout','helix','blend','reverse','gtol','dimspace','dimbreak']){try{setTool(t);uiTool();out[t]=!!tool&&tool.name===t&&!!I18N.tr['t_'+t]&&!!I18N.en['t_'+t]&&!!IC[t]&&!!HOWTO[t]&&!!TOOLG[t];setTool(null);}catch(er){out[t]=String(er);}}
    window.onerror=oe;return {out,errs};`);
  chk('8 araç açılır; adı TR/EN, simgesi, kartı, sekmesi var',Object.values(q.out).every(v=>v===true)&&!q.errs.length,JSON.stringify(q));
  q=J(`loadDoc(newDoc());setTool('gtol');tool.point([0,0,0]);const s=document.getElementById('gt0s');s.value='perp';document.getElementById('gt0v').value='0.1';document.getElementById('gt0d').checked=false;document.getElementById('gt0m').value='';document.getElementById('gt0A').value='A';document.getElementById('gt0B').value='';document.getElementById('gt0C').value='';document.querySelector('#modal .btn.pri').click();const e=doc.entities.find(x=>x.t==='gtol');return e?e.rows:null;`);
  chk('tolerans penceresi: diklik 0.1 | A',q&&q.length===1&&q[0].s==='perp'&&q[0].v==='0.1'&&q[0].A.t==='A'&&!q[0].B,JSON.stringify(q));
  q=J(`const ids=[doc.entities.find(x=>x.t==='gtol').id,addEnt({t:'poly',l:1,closed:false,hx:{c:[0,0,0],r1:5,r2:3,h:10,n:2,a0:0},pts:hxPts({c:[0,0,0],r1:5,r2:3,h:10,n:2,a0:0})}).id,addEnt({t:'poly',l:1,closed:false,bz:[[0,0,0],[3,0,0],[7,4,0],[10,4,0]],pts:bzPts([[0,0,0],[3,0,0],[7,4,0],[10,4,0]])}).id,addEnt({t:'hatch',l:1,pts:[[0,0],[10,0],[10,10]],z:0,pat:'grad',op:1,gr:{k:'sph',c1:'#ff0000',c2:'#ffffff'}}).id];
    const r={};for(const id of ids){sel=new Set([id]);selChanged();uiProps();const e=byId(id);r[e.t+(e.hx?'h':e.bz?'b':'')]=document.querySelector('#props').textContent.length;}const yk=/YAKLAŞIK|APPROXIMATE/.test((()=>{sel=new Set([ids[1]]);selChanged();uiProps();return document.querySelector('#props').textContent;})());sel.clear();selChanged();return {r,yk};`);
  chk('Özellikler: tolerans, konik helis (YAKLAŞIK notu yalnız katı işlemi için), geçiş eğrisi, renk geçişi',Object.values(q.r).every(v=>v>20)&&q.yk,JSON.stringify(q));
  q=J(`loadDoc(newDoc());const h=addEnt({t:'poly',l:1,closed:false,hx:{c:[0,0,0],r1:5,r2:5,h:10,n:2,a0:0},pts:hxPts({c:[0,0,0],r1:5,r2:5,h:10,n:2,a0:0})});sel=new Set([h.id]);selChanged();setTool('trim');const o={x:0,y:0};toScr(h.pts[5][0],h.pts[5][1],h.pts[5][2],o);cur.sx=o.x;cur.sy=o.y;try{tool.point(h.pts[5]);}catch(er){return String(er);}setTool(null);return {ok:hxOk(byId(h.id))};`);
  chk('budama heliste durur, helis bozulmaz',q&&q.ok===true,JSON.stringify(q));
  log('SONUÇ '+ok+'/'+n);return ok===n;}
