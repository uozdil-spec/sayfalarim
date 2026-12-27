/* t332: DWG/DXF tarama sınırı okuması (saat yönü yay, oransal spline, sıfır boylu yay, iç içe adalar).
   Çalıştır: THREE=/yol/node_modules/three node pergel/test/t332_dwghatch.js */
const fs=require('fs'),path=require('path');
const S=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function fn(n){let i=S.indexOf('function '+n+'(');if(i<0)i=S.indexOf('function* '+n+'(');if(i<0)throw n;let d=0,k=S.indexOf('{',i);for(;;k++){if(S[k]==='{')d++;else if(S[k]==='}'&&--d===0)break;}return S.slice(i,k+1);}
const ln=p=>{const i=S.indexOf(p);return S.slice(i,S.indexOf('\n',i));};
const src=[ln('const RAD=Math.PI/180;'),ln('const UNITS={mm'),ln('const arcSpan='),ln('const ustr='),'const PLAIN={line:1,poly:1,circle:1,arc:1};',
 ...['runS','newDoc','aciHex','ltMap','polyArea','dwgToRaw','dwgToRawG','parseDXF','parseDXFG','importRawG','bulgePts','hatchArc','hzArc','hatchSpline','bspline','importRaw','hatchLines','hatchPat','hatchNest','lwIdx'].map(fn),ln('const HPMAX='),ln('let OUTMAX='),ln('const LWI='),ln('let LTDI='),
 'return {dwgToRaw,parseDXF,importRaw,hatchLines,hatchNest,hatchPat};'].join('\n');
const THREE=require(process.env.THREE||'three');const P=new Function('THREE',src)(THREE);
let bad=0;const ok=(c,m)=>{console.log((c?'  ok ':'HATA ')+m);if(!c)bad++;};
const H=edges=>({entities:[{type:'HATCH',layer:'0',colorIndex:256,solidFill:1,extrusionDirection:{x:0,y:0,z:1},boundaryPaths:[{edges}],definitionLines:[]}],tables:{LAYER:{entries:[]},BLOCK_RECORD:{entries:[]}},header:{}});
const box=pts=>{let b=[1e300,1e300,-1e300,-1e300];for(const q of pts){b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[0]);b[3]=Math.max(b[3],q[1]);}return b;};
/* 1) saat yönünde büyük yarıçaplı yay (libredwg is_ccw = 0 sayı olarak gelir): yay kirişin yanında kalmalı, çemberin öbür yüzüne atlamamalı */
{const R=5000,c=[0,-R+1],a=Math.asin(10/R);// yay (−10,~1)→(10,~1) üstte, saat yönünde
 const st=Math.PI/2+a,en=Math.PI/2-a;// gerçek açılar
 const e=[{type:2,center:{x:c[0],y:c[1]},radius:R,startAngle:-st+2*Math.PI,endAngle:-en+2*Math.PI,isCCW:0},{type:1,start:{x:10*Math.cos(0),y:0},end:{x:-10,y:0}}];
 // kenarlar: yay üstte soldan sağa (saat yönü), sonra alt çizgi sağdan sola
 const r=P.importRaw(P.dwgToRaw(H([e[0],{type:1,start:{x:R*Math.cos(en)+c[0],y:R*Math.sin(en)+c[1]},end:{x:R*Math.cos(st)+c[0],y:R*Math.sin(st)+c[1]}}])),'t');
 const h=r.doc.entities[0],b=box(h.pts);ok(h&&b[1]>-1&&b[3]<2&&b[0]>-10.1&&b[2]<10.1,'saat yönü yay kirişin yanında kalıyor: kutu '+b.map(v=>v.toFixed(3)).join(' '));
 const top=Math.max(...h.pts.map(q=>q[1]));ok(Math.abs(top-1)<1e-9,'yayın tepesi (0,1): '+top);}
/* 2) aynı yay isCCW:true/1 ile saat tersi okunur (eski davranış korunur) */
{const e=[{type:2,center:{x:0,y:0},radius:2,startAngle:0,endAngle:Math.PI/2,isCCW:1},{type:1,start:{x:0,y:2},end:{x:0,y:0}},{type:1,start:{x:0,y:0},end:{x:2,y:0}}];
 const h=P.importRaw(P.dwgToRaw(H(e)),'t').doc.entities[0];const b=box(h.pts);ok(b[0]>-1e-9&&b[1]>-1e-9&&b[2]<2+1e-9&&b[3]<2+1e-9,'saat tersi çeyrek yay ilk bölgede');}
/* 3) başı = sonu olan yay tam çember sayılmaz */
{const e=[{type:1,start:{x:0,y:0},end:{x:4,y:0}},{type:2,center:{x:4,y:3000},radius:3000,startAngle:4.71238898038469,endAngle:4.71238898038469,isCCW:1},{type:1,start:{x:4,y:0},end:{x:4,y:4}},{type:1,start:{x:4,y:4},end:{x:0,y:0}}];
 const h=P.importRaw(P.dwgToRaw(H(e)),'t').doc.entities[0],b=box(h.pts);ok(b[3]<=4+1e-9&&b[1]>=-1e-9,'sıfır boylu yay atlamıyor: kutu '+b.map(v=>v.toFixed(2)).join(' '));}
/* 4) oransal (rational) spline: çeyrek çember NURBS, her nokta merkezden tam r uzakta */
{const w=Math.SQRT1_2,cp=[{point:{x:1,y:0},weight:1},{point:{x:1,y:1},weight:w},{point:{x:0,y:1},weight:1}];
 const e=[{type:4,degree:2,knots:[0,0,0,1,1,1],controlPoints:cp,fitDatum:[]},{type:1,start:{x:0,y:1},end:{x:0,y:0}},{type:1,start:{x:0,y:0},end:{x:1,y:0}}];
 const h=P.importRaw(P.dwgToRaw(H(e)),'t').doc.entities[0];const arc=h.pts.filter(q=>q[0]>1e-9&&q[1]>1e-9);let m=0;for(const q of arc)m=Math.max(m,Math.abs(Math.hypot(q[0],q[1])-1));
 ok(arc.length>10&&m<1e-12,'DWG oransal spline tam çember: '+arc.length+' nokta, en büyük sapma '+m.toExponential(2));
 const A=Math.PI/4,ar=Math.abs(P.importRaw(P.dwgToRaw(H(e)),'t').doc.entities[0].pts.reduce((s,p,i,a)=>{const q=a[(i+1)%a.length];return s+p[0]*q[1]-q[0]*p[1];},0)/2);
 ok(Math.abs(ar-A)/A<2e-4,'çeyrek daire alanı '+ar.toFixed(6)+' (π/4 = '+A.toFixed(6)+', çokgen kirişi farkı)');}
/* 5) DXF: spline ağırlıkları kontrol noktalarından sonra gelirse sonraki kenarlar kaybolmaz */
{const w=Math.SQRT1_2,L=[],g=(c,v)=>L.push(String(c),String(v));
 g(0,'SECTION');g(2,'ENTITIES');g(0,'HATCH');g(8,'0');g(10,0);g(20,0);g(30,0);g(210,0);g(220,0);g(230,1);g(2,'SOLID');g(70,1);g(71,0);g(91,1);
 g(92,1);g(93,3);g(72,4);g(94,2);g(73,1);g(74,0);g(95,6);g(96,3);for(const k of [0,0,0,1,1,1])g(40,k);g(10,1);g(20,0);g(10,1);g(20,1);g(10,0);g(20,1);g(42,1);g(42,w);g(42,1);
 g(72,1);g(10,0);g(20,1);g(11,0);g(21,0);g(72,1);g(10,0);g(20,0);g(11,1);g(21,0);g(97,0);g(75,0);g(76,1);g(98,0);g(0,'ENDSEC');g(0,'EOF');
 const h=P.importRaw(P.parseDXF(L.join('\n')),'t').doc.entities[0];const arc=h.pts.filter(q=>q[0]>1e-9&&q[1]>1e-9);let m=0;for(const q of arc)m=Math.max(m,Math.abs(Math.hypot(q[0],q[1])-1));
 ok(h.pts.some(q=>Math.abs(q[0])<1e-12&&Math.abs(q[1])<1e-12)&&m<1e-12,'DXF ağırlıklı spline + sonraki kenarlar: sapma '+m.toExponential(2));}
/* 6) iç içe adalar: dış, delik, delikteki ada, ayrı ikinci alan → dolgu alanı çift-tek kuralıyla */
{const sq=(x,y,s)=>[[x,y],[x+s,y],[x+s,y+s],[x,y+s]];const N=P.hatchNest([sq(0,0,10),sq(2,2,6),sq(4,4,2),sq(20,0,3)]);
 const A=N.reduce((s,o)=>s+Math.abs(o.o.reduce((t,p,i,a)=>{const q=a[(i+1)%a.length];return t+p[0]*q[1]-q[0]*p[1];},0)/2)-o.h.reduce((u,hh)=>u+Math.abs(hh.reduce((t,p,i,a)=>{const q=a[(i+1)%a.length];return t+p[0]*q[1]-q[0]*p[1];},0)/2),0),0);
 ok(N.length===3&&Math.abs(A-(100-36+4+9))<1e-9,'ada/delik ayrımı: '+N.length+' dış, alan '+A+' (beklenen 77)');}
/* 6) desenli tarama: satır ailesi (açı, taban, kaydırma, kesik). 10×10 kare, yatay çizgiler 1 aralıklı, kesik 0,5 / boşluk 0,5:
   iç çizgi y = 1..9 (9 çizgi), her biri 10 m'de 5 m dolu → toplam 45 m; çizgi boyunca 0,25 kaydırma toplamı değiştirmez (dönem kenara tam sığar) */
{const sq=(a,o)=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),R=([x,y])=>[x*c-y*s+(o||0),x*s+y*c];return {R,pts:[[0,0],[10,0],[10,10],[0,10]].map(R)};};
 const run=(a,ou,ds,sc)=>{const Q=sq(a,0),t=a*Math.PI/180,c=Math.cos(t),s=Math.sin(t),off=[ou*c-1*s,ou*s+1*c];
   const db={entities:[{type:'HATCH',layer:'0',colorIndex:256,solidFill:0,extrusionDirection:{x:0,y:0,z:1},boundaryPaths:[{vertices:Q.pts.map(p=>({x:p[0],y:p[1]}))}],
     definitionLines:[{angle:t,base:{x:0,y:0},offset:{x:off[0],y:off[1]},numberOfDashLengths:ds.length,dashLengths:ds}]}],tables:{LAYER:{entries:[]},BLOCK_RECORD:{entries:[]}},header:{}};
   const h=P.importRaw(P.dwgToRaw(db),'t').doc.entities[0],a2=[];P.hatchLines(h,a2);let L=0,n=0;for(let k=0;k+5<a2.length;k+=6){L+=Math.hypot(a2[k+3]-a2[k],a2[k+4]-a2[k+1]);n++;}return {L,n,h};};
 let r=run(0,0,[.5,-.5]);ok(Math.abs(r.L-45)<1e-9&&r.n===90,'kesikli yatay desen: toplam '+r.L.toFixed(6)+' m, '+r.n+' parça (45 m, 90)');
 r=run(0,.25,[.5,-.5]);ok(Math.abs(r.L-45)<1e-9,'çizgi boyunca 0,25 kaydırmalı: toplam '+r.L.toFixed(6)+' m (45)');
 r=run(30,.25,[.5,-.5]);ok(Math.abs(r.L-45)<1e-9,'30° döndürülmüş kare ve desen: toplam '+r.L.toFixed(6)+' m (45)');
 r=run(0,0,[]);ok(Math.abs(r.L-90)<1e-9,'kesiksiz desen: 9 çizgi × 10 = '+r.L.toFixed(6)+' m (90)');
 r=run(0,0,[0,-1]);ok(r.n===90,'nokta deseni (kesik 0): '+r.n+' nokta (9 × 10)');
 /* kesiklerin yeri: kaydırma 0,25 ile k. çizginin ilk kesiği x = 0,25·k (mod 1) */
 {const h=run(0,.25,[.5,-.5]).h,a2=[];P.hatchLines(h,a2);const y3=[];for(let k=0;k+5<a2.length;k+=6)if(Math.abs(a2[k+1]-3)<1e-9)y3.push(a2[k]);y3.sort((u,v)=>u-v);ok(Math.abs(y3[1]-.75)<1e-9,'3. çizginin kesik başlangıcı 0,75: '+y3.slice(0,3).map(v=>v.toFixed(3)).join(' '));}
 /* blok içi tarama: 2 kat ölçekli, 90° döndürülmüş blok → kesikler 2 kat, çizgiler düşey */
 {const t=0,db={entities:[{type:'INSERT',layer:'0',colorIndex:256,name:'B',insertionPoint:{x:100,y:0,z:0},xScale:2,yScale:2,zScale:2,rotation:Math.PI/2}],header:{},tables:{LAYER:{entries:[]},BLOCK_RECORD:{entries:[{name:'B',basePoint:{x:0,y:0,z:0},entities:[{type:'HATCH',layer:'0',colorIndex:256,solidFill:0,extrusionDirection:{x:0,y:0,z:1},boundaryPaths:[{vertices:[{x:0,y:0},{x:10,y:0},{x:10,y:10},{x:0,y:10}]}],definitionLines:[{angle:0,base:{x:0,y:0},offset:{x:0,y:1},numberOfDashLengths:2,dashLengths:[.5,-.5]}]}]}]}}};
  const R=P.importRaw(P.dwgToRaw(db),'t').doc;let hs=R.entities.filter(e=>e.t==='hatch');if(!hs.length&&R.blocks)hs=Object.values(R.blocks).flatMap(b=>b.ents.filter(e=>e.t==='hatch'));
  const h=hs[0];ok(h&&h.pl&&Math.abs(h.pl[0][5][0]-(R.entities.some(e=>e.t==='hatch')?1:.5))<1e-9,'blok içi tarama deseni okundu (kesik '+(h&&h.pl?h.pl[0][5][0]:'yok')+')');}
 /* DXF: 53 açı, 43/44 taban, 45/46 kaydırma, 79 + 49 kesikler */
 {const g=['0','SECTION','2','ENTITIES','0','HATCH','8','0','10','0','20','0','30','0','70','0','71','0','91','1','92','2','72','0','73','1','93','4','10','0','20','0','10','10','20','0','10','10','20','10','10','0','20','10','97','0','75','0','76','1','52','0','41','1','77','0','78','1','53','0','43','0','44','0','45','.25','46','1','79','2','49','.5','49','-.5','98','0','0','ENDSEC','0','EOF'].join('\n');
  const h=P.importRaw(P.parseDXF(g),'t').doc.entities[0],a2=[];P.hatchLines(h,a2);let L=0;for(let k=0;k+5<a2.length;k+=6)L+=Math.hypot(a2[k+3]-a2[k],a2[k+4]-a2[k+1]);ok(Math.abs(L-45)<1e-9,'DXF desen satırı: toplam '+L.toFixed(6)+' m (45)');}}
console.log(bad?('HATA: '+bad):'TAMAM');process.exit(bad?1:0);
