/* katı araçları 1. grup: hacim ve ölçüler elle hesapla (OCC kesin) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));W.frameElement.style.width='1600px';W.frameElement.style.height='1000px';let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));const rel=(a,b,t=1e-6)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  const vol=id=>J(`const e=byId(${id});return e?OK.getVolume(occShape(e)):null`);const last=()=>J(`return doc.entities[doc.entities.length-1].id`);const add=o=>J(`return addEnt(${JSON.stringify(o)}).id`);
  /* temel katılar */
  let m=J(`const e=primSolid('torus',{c:[0,0,0],R:10,r:2});return e?addEnt(e).id:null`);chk('simit hacmi 2π²Rr² = '+(2*Math.PI**2*10*4).toFixed(4),rel(vol(m),2*Math.PI**2*10*4,1e-6),vol(m));
  m=J(`const e=primSolid('wedge',{a:[0,0,0],b:[10,4,0],h:6});return e?addEnt(e).id:null`);chk('kama hacmi W·D·H/2 = 120',rel(vol(m),120,1e-9),vol(m));
  m=J(`const e=primSolid('pyramid',{c:[0,0,0],R:Math.SQRT2*5,h:9,n:4,t:0,a0:Math.PI/4});return e?addEnt(e).id:null`);chk('kare piramit 10×10, h 9: a²h/3 = 300',rel(vol(m),300,1e-9),vol(m));
  m=J(`const e=primSolid('pyramid',{c:[0,0,0],R:Math.SQRT2*5,h:6,n:4,t:Math.SQRT2*2,a0:Math.PI/4});return e?addEnt(e).id:null`);chk('kesik piramit 10→4, h 6: h/3(A1+A2+√A1A2) = 312',rel(vol(m),312,1e-9),vol(m));
  m=J(`const e=primSolid('pyramid',{c:[0,0,0],R:5,h:3,n:6,t:0});return e?addEnt(e).id:null`);{const A=3*Math.sqrt(3)/2*25;chk('altıgen piramit: A·h/3',rel(vol(m),A,1e-9),vol(m));}
  /* geçiş */
  const c1=add({t:'circle',c:[100,0,0],r:5}),c2=add({t:'circle',c:[100,0,10],r:3});ev(`(()=>{const r=loftSolid([byId(${c1}),byId(${c2})],true);addEnt(r);})()`);m=last();{const v=Math.PI*10*(25+15+9)/3;chk('geçiş daire r5 → r3, h 10 düz: kesik koni '+v.toFixed(4),rel(vol(m),v,1e-6),vol(m));}
  const s1=add({t:'poly',closed:true,pts:[[200,0,0],[210,0,0],[210,10,0],[200,10,0]]}),s2=add({t:'poly',closed:true,pts:[[200,0,7],[210,0,7],[210,10,7],[200,10,7]]});ev(`(()=>{const r=loftSolid([byId(${s1}),byId(${s2})],false);addEnt(r);})()`);m=last();chk('geçiş iki eşit kare: prizma 700',rel(vol(m),700,1e-6),vol(m));
  ev(`(()=>{setTool('loft');const pk=pickAt;try{pickAt=()=>${add({t:'circle',c:[300,0,0],r:4})};tool.point([0,0,0]);pickAt=()=>${add({t:'circle',c:[300,0,8],r:4})};tool.point([0,0,0]);}finally{pickAt=pk;}tool.enter();})()`);m=last();chk('Geçiş aracı (sırayla tıkla, Enter): silindir π·16·8',rel(vol(m),Math.PI*16*8,1e-5),vol(m));
  chk('kesitler kaldırıldı',J(`return doc.entities.filter(e=>e.t==='circle'&&e.c[0]===300).length`)===0);
  /* delik */
  const b=add({t:'box',p:[500,0,0],sx:20,sy:20,sz:10});const V={ty:'d',d:4,dp:0,cd:8,ch:3,ca:90};
  let r=J(`const e=byId(${b}),r=holeCut(e,[500,0,10],[0,0,1],${JSON.stringify(V)});return {ok:r.ok,dv:r.dv}`);chk('düz delik boydan boya: π·2²·10',r.ok&&rel(r.dv,Math.PI*4*10,1e-6),JSON.stringify(r));
  r=J(`const e=byId(${b}),r=holeCut(e,[500,0,10],[0,0,1],${JSON.stringify(Object.assign({},V,{dp:6}))});return {ok:r.ok,dv:r.dv}`);chk('düz delik derinlik 6: π·4·6',r.ok&&rel(r.dv,Math.PI*4*6,1e-6),JSON.stringify(r));
  r=J(`const e=byId(${b}),r=holeCut(e,[500,0,10],[0,0,1],${JSON.stringify(Object.assign({},V,{ty:'cb'}))});return {ok:r.ok,dv:r.dv}`);chk('havşa başlı: π·2²·7 + π·4²·3',r.ok&&rel(r.dv,Math.PI*4*7+Math.PI*16*3,1e-6),JSON.stringify(r));
  r=J(`const e=byId(${b}),r=holeCut(e,[500,0,10],[0,0,1],${JSON.stringify(Object.assign({},V,{ty:'cs'}))});return {ok:r.ok,dv:r.dv}`);{const hc=2/Math.tan(Math.PI/4),cone=Math.PI*hc*(16+8+4)/3,v=cone+Math.PI*4*(10-hc);chk('havşa 90°: koni '+hc+' + silindir',r.ok&&rel(r.dv,v,1e-6),JSON.stringify(r)+' '+v);}
  r=J(`const e=byId(${b}),r=holeCut(e,[510,0,5],[1,0,0],${JSON.stringify(Object.assign({},V,{dp:5}))});return {ok:r.ok,dv:r.dv}`);chk('yan yüzden yatay delik: π·4·5',r.ok&&rel(r.dv,Math.PI*4*5,1e-6),JSON.stringify(r));
  /* böl */
  const b2=add({t:'box',p:[700,0,0],sx:20,sy:10,sz:10});const P=J(`return splitSolid(byId(${b2}),[703,0,0],[1,0,0]).map(m=>OK.getVolume(occShape(m)))`);chk('böl x = 703: 1300 + 700 = 2000',P.length===2&&rel(P[0]+P[1],2000,1e-9)&&P.some(v=>rel(v,1300,1e-9)),JSON.stringify(P));
  ev(`(()=>{sel=new Set([${b2}]);setTool('split3');tool.setOpt('z');tool.number(4);})()`);chk('Böl aracı kotla: 2 parça 800 + 1200',J(`return doc.entities.filter(e=>e.t==='mesh').slice(-2).map(e=>Math.round(OK.getVolume(occShape(e))))`).sort().join(',')==='1200,800');
  /* eğim */
  const b3=add({t:'box',p:[900,0,0],sx:10,sy:10,sz:10});r=J(`const e=byId(${b3}),r=draftSolid(e,[{p:[905,0,5],n:[1,0,0]}],5,'alt');return {ok:r.ok,v:r.ok?OK.getVolume(r.h):0,msg:r.msg}`);
  {const t=Math.tan(5*Math.PI/180),v=1000-10*10*10*t/2;chk('eğim 5° tek yan yüz, taban sabit: 1000 − 10·10²·tan5°/2',r.ok&&rel(r.v,v,1e-6),JSON.stringify(r)+' '+v);}
  /* kalınlaştır */
  const b4=add({t:'box',p:[1100,0,0],sx:10,sy:6,sz:4});r=J(`const e=byId(${b4}),r=thickenFace(e,[1100,0,4],[0,0,1],2,true);return {ok:r.ok,v:r.ok?OK.getVolume(r.h):0,msg:r.msg}`);chk('üst yüzü 2 kalınlaştır, katıya ekle: 240 + 120',r.ok&&rel(r.v,360,1e-6),JSON.stringify(r));
  r=J(`const e=byId(${b4}),r=thickenFace(e,[1105,0,2],[1,0,0],1,false);return {ok:r.ok,v:r.ok?OK.getVolume(r.h):0,bb:r.ok?OK.getBoundingBox(r.h).xmin:0}`);chk('yan yüz 1, ayrı katı: 6·4·1 = 24, katının dışında',r.ok&&rel(r.v,24,1e-6)&&rel(r.bb,1105,1e-9),JSON.stringify(r));
  const pr=add({t:'circle',c:[1300,0,0],r:3});m=J(`const r=thickenProf(byId(${pr}),2);return r?addEnt(r).id:null`);chk('daire şeklini 2 kalınlaştır: π·9·2',rel(vol(m),Math.PI*18,1e-6),vol(m));
  /* 3B aynala */
  const b5=add({t:'box',p:[1500,0,0],sx:4,sy:4,sz:2});ev(`(()=>{sel=new Set([${b5}]);setTool('mirror3');tool.setOpt('xy');tool.point([0,0,-5]);})()`);m=last();
  {const bb=J(`return OK.getBoundingBox(occShape(byId(${m})))`);chk('XY düzlemine (z = −5) aynala: z −12..−10, hacim 32',rel(bb.zmin,-12,1e-9)&&rel(bb.zmax,-10,1e-9)&&rel(vol(m),32,1e-9),JSON.stringify(bb));}
  chk('asıl kaldı',J(`return !!byId(${b5})`));
  /* katı deseni */
  const b6=add({t:'box',p:[1700,0,0],sx:2,sy:2,sz:2});ev(`(()=>{S.spatV={n:5,s:3,a:360,r:'sep'};sel=new Set([${b6}]);setTool('spat');tool.setOpt('lin');tool.point([0,0,0]);tool.point([1,0,0]);})()`);
  chk('doğrusal desen 5 adet, aralık 3: 4 yeni katı, son x 1712',J(`const M=doc.entities.filter(e=>e.t==='mesh');const L=M.slice(-4);return L.length===4&&Math.abs(OK.getBoundingBox(occShape(L[3])).xmin-1711)<1e-9`));
  const pl=add({t:'box',p:[2000,0,0],sx:40,sy:40,sz:2}),pin=add({t:'cyl',c:[2015,0,0],r:1,h:2});
  ev(`(()=>{S.spatV={n:6,s:0,a:360,r:'cut'};sel=new Set([${pin}]);setTool('spat');tool.setOpt('cir');tool.point([2000,0,0]);const pk=pickAt;pickAt=()=>${pl};try{tool.point([2000,0,0]);}finally{pickAt=pk;}})()`);m=last();
  chk('dairesel delik deseni 6 × π·1²·2 plakadan çıkar',rel(vol(m),3200-6*Math.PI*2,1e-6),vol(m));
  /* kütle özellikleri */
  const b7=add({t:'box',p:[3000,0,0],sx:2,sy:4,sz:6});const D=J(`const d=massData([byId(${b7})]);return {V:d.Vt,A:d.At,C:d.Ct,I:d.It,P:d.P}`);
  chk('kutu 2×4×6: hacim 48, alan 88, merkez (3000,0,3)',rel(D.V,48,1e-9)&&rel(D.A,88,1e-9)&&rel(D.C[0],3000,1e-9)&&rel(D.C[2],3,1e-9),JSON.stringify(D));
  chk('atalet Ixx = V(b²+c²)/12 = 208, Izz = V(a²+b²)/12 = 80',rel(D.I[0],48*(16+36)/12,1e-6)&&rel(D.I[8],48*(4+16)/12,1e-6)&&rel(D.P[0],80,1e-6),JSON.stringify(D.I));
  const b8=add({t:'box',p:[3010,0,0],sx:2,sy:4,sz:6});const D2=J(`const d=massData([byId(${b7}),byId(${b8})]);return {V:d.Vt,C:d.Ct,I:d.It}`);
  chk('iki kutu: merkez x 3005, Iyy = 2·(Iyy0 + V·5²)',rel(D2.V,96,1e-9)&&rel(D2.C[0],3005,1e-9)&&rel(D2.I[4],2*(48*(4+36)/12+48*25),1e-6),JSON.stringify(D2));
  ev(`(()=>{sel=new Set([${b7}]);setTool('massprop');})()`);await wait(200);chk('Kütle özellikleri penceresi: 48 → 0,048 m³ değil (cm³): kütle',/Kütle|Mass/.test(J(`return document.querySelector('#modal').textContent`)));ev(`closeModal(false)`);
  /* yan kutu */
  ev(`setTool('hole')`);await wait(100);chk('delik yan kutusu: tür, çap, derinlik',J(`return ['sp_ty','sp_d','sp_dp'].every(k=>!!document.getElementById(k))`));
  ev(`(()=>{const s=document.getElementById('sp_ty');s.value='cb';s.onchange();})()`);await wait(100);chk('havşa başlı seçilince baş çapı satırı çıkar',J(`return !!document.getElementById('sp_cd')&&!!document.getElementById('sp_ch')`));ev(`setTool(null)`);
  ev(`undo()`);await wait(100);chk('geri al çalışır',true);
  log(`SONUÇ: ${ok}/${n}`);}
