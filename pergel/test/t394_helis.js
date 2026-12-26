/* t394: AutoCAD/ASM yöntemle saklanan yüzeyler: döndürme (rot_spl_sur, kesin) ve helis boyunca süpürülmüş doğru (helix_spl_line, vida dişi; YAKLAŞIK, sapma ölçülür) + helis kenarları.
   Gerçek dosya: Adafruit "Mini Arcade Button" (Autodesk ASM 224, MIT lisanslı, github adafruit/Adafruit_CAD_Parts; cq-acis derleminden). Dosya depoya konmaz.
   Bağımsız denetim: kubbe gövdesinin hacmi, dosyadaki kesit eğrisinden (B-spline) bu denemenin kendi de Boor + Gauss–Legendre integraliyle (Pergel işlevi kullanılmaz). */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
 ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 await ev(`(async()=>{for(let i=0;i<200&&!(typeof OK!=='undefined'&&OK);i++)await new Promise(r=>setTimeout(r,100));return 1;})()`);
 const RAW='https://raw.githubusercontent.com/monozukuri-ai/cq-acis/main/corpus/data/public/adafruit-adafruit-cad-parts/';
 let r=await fetch('cqd/3429-mini-arcade-button.smt').catch(()=>null);if(!r||!r.ok)r=await fetch(RAW+'3429-mini-arcade-button.smt');W.__tx=await r.text();
 const t0=Date.now();
 const A=await ev(`(()=>{const S=acisShape(acisRead(__tx));const so=S.h?OK.getSubShapes(S.h,'solid'):[];return {solid:S.solid,miss:S.miss,hx:S.hx?{n:S.hx.n,e:S.hx.e,de:S.hx.de}:null,valid:S.h?OK.isValid(S.h):false,
   so:so.map(x=>{const b=OK.getBoundingBox(x);return {V:OK.getVolume(x),valid:OK.isValid(x),ft:[...new Set(OK.getSubShapes(x,'face').map(f=>OK.surfaceType(f)))],zmax:b.zmax,zmin:b.zmin};})};})()`);
 const ms=Date.now()-t0;log(JSON.stringify(A)+' '+ms+' ms');
 chk(A.solid&&A.valid&&A.so.length===3&&A.so.every(s=>s.valid&&s.V>0),'3 gövdenin üçü de kapalı, geçerli katı (önce hiçbiri açılmıyordu)');
 chk(!Object.keys(A.miss||{}).length,'eksik yüzey/kenar yok');
 /* bağımsız kubbe hacmi: profil (0, y(s), z(s)) z ekseni çevresinde; katı r ≤ 9,8 silindirle kesik: V = ∫ 2π y z y′ ds, s: y = 0 … 9,8 */
 const PP=[[0,4.200000000000000178],[0.5903303154913135398,4.200000000000000178],[1.726810434712102493,4.183331753472459447],[3.299097491793642867,4.108372158197878043],[5.157787861816047759,3.924484744669675784],[7.151184460863452053,3.616998931993343547],[8.486507892428662103,3.355708561995536687],[9.316997043708273196,3.17104132798229621],[9.786388254224002381,3.05571447318647893],[9.999999776482580316,2.999999932944774184]];
 const U=[0,0,0,0,0,0,0.2000000000000000111,0.4000000000000000222,0.6000000000000000888,0.8000000000000000444,1,1,1,1,1,1];
 const bas=(U,i,k,u)=>{if(k===0)return (U[i]<=u&&u<U[i+1])||(u===U[U.length-1]&&U[i]<u&&u<=U[i+1])?1:0;let a=0,b=0;if(U[i+k]!==U[i])a=(u-U[i])/(U[i+k]-U[i])*bas(U,i,k-1,u);if(U[i+k+1]!==U[i+1])b=(U[i+k+1]-u)/(U[i+k+1]-U[i+1])*bas(U,i+1,k-1,u);return a+b;};
 const Cv=u=>{let x=0,z=0;for(let i=0;i<PP.length;i++){const b=bas(U,i,5,u);x+=b*PP[i][0];z+=b*PP[i][1];}return [x,z];};
 const Q=[];for(let i=0;i<PP.length-1;i++)Q.push([5*(PP[i+1][0]-PP[i][0])/(U[i+6]-U[i+1])]);const U2=U.slice(1,-1);
 const dy=u=>{let x=0;for(let i=0;i<Q.length;i++)x+=bas(U2,i,4,u)*Q[i][0];return x;};
 let lo=0,hi=1;for(let k=0;k<200;k++){const m=(lo+hi)/2;if(Cv(m)[0]<9.8)lo=m;else hi=m;}const se=(lo+hi)/2;
 /* 20 noktalı Gauss–Legendre (düğümler/ağırlıklar Golub–Welsch yerine hazır tablo yerine Newton ile kök) */
 const GL=nq=>{const X=[],Wg=[];for(let i=1;i<=nq;i++){let x=Math.cos(Math.PI*(i-.25)/(nq+.5));for(let it=0;it<100;it++){let p0=1,p1=x;for(let k=2;k<=nq;k++){const p2=((2*k-1)*x*p1-(k-1)*p0)/k;p0=p1;p1=p2;}const dp=nq*(x*p1-p0)/(x*x-1);const dx=p1/dp;x-=dx;if(Math.abs(dx)<1e-16)break;}
   let p0=1,p1=x;for(let k=2;k<=nq;k++){const p2=((2*k-1)*x*p1-(k-1)*p0)/k;p0=p1;p1=p2;}const dp=nq*(x*p1-p0)/(x*x-1);X.push(x);Wg.push(2/((1-x*x)*dp*dp));}return [X,Wg];};
 const [gx,gw]=GL(30);let Vd=0;for(const [a,b] of [[0,.2],[.2,.4],[.4,.6],[.6,.8],[.8,se]])for(let i=0;i<gx.length;i++){const u=(a+b)/2+(b-a)/2*gx[i],c=Cv(u);Vd+=gw[i]*(b-a)/2*2*Math.PI*c[0]*c[1]*dy(u);}
 const dome=A.so.find(s=>s.ft.includes('revolution')&&s.zmin>-1e-6);
 chk(dome&&Math.abs(dome.V-Vd)<1e-9*Vd,'döndürme yüzeyli kubbe: hacim, dosyadaki kesit eğrisinden ayrı integralle aynı (kesin): '+(dome&&dome.V)+' / '+Vd);
 chk(A.hx&&A.hx.n===2&&A.hx.e===4,'2 helis (vida dişi) yüzeyi ve 4 helis kenarı kuruldu: '+JSON.stringify(A.hx));
 chk(A.hx&&A.hx.de<1e-9,'helis kopyasının kesin formülden en büyük sapması < 1e-9 (YAKLAŞIK, ölçülür): '+(A.hx&&A.hx.de));
 /* helis kenarları dosyadaki köşelerden geçer: dosyadaki helis eğrilerinin uç noktaları kurulan katının yüzlerinde */
 const D=await ev(`(()=>{const R=acisRead(__tx).recs;const S=acisShape(acisRead(__tx));const F=OK.getSubShapes(S.h,'face');let m=0,c=0;
   for(const q of R){if(q.n!=='vertex')continue;const pi=q.d.filter(t=>t&&t.p!=null).map(t=>t.p).pop();const pr=R[pi];if(!pr||pr.n!=='point')continue;const P=pr.d.filter(t=>typeof t==='number').slice(-3);
     let best=Infinity;for(const f of F){try{const r=OK.projectPointOnFace(f,{x:P[0],y:P[1],z:P[2]});best=Math.min(best,Math.hypot(r.x-P[0],r.y-P[1],r.z-P[2]));}catch(_){}}m=Math.max(m,best);c++;}return {m,c};})()`);
 chk(D.c>0&&D.m<1e-9,'dosyadaki tüm köşeler ('+D.c+') kurulan yüzeylerde: en büyük uzaklık '+D.m);
 chk(ms<20000,'açılış 20 sn altında ('+ms+' ms; ilk denemede 55 sn)');
 /* açılış iletisi: YAKLAŞIK helis satırı (TR + EN) */
 W.__dx=await (await fetch('veri/t389_2018.dxf')).text();
 const M=await ev(`(()=>{const raw=parseDXF(__dx);const a=raw.ents.filter(e=>e.type==='ACIS');a[0].acis=__tx;a[0].k='3DSOLID';raw.ents=raw.ents.filter(e=>e.type!=='ACIS'||e===a[0]);let res;try{res=importRaw(raw,'dugme');}catch(e){return {err:String(e)};}
   const x=res.xint;const mk=()=>(x&&(x.hs||x.he)?TRE('YAKLAŞIK: '+(x.hs?x.hs+' helis (vida dişi) yüzeyi':'')+(x.hs&&x.he?', ':'')+(x.he?x.he+' helis kenarı':''),'APPROXIMATE: '+(x.hs?x.hs+' helix (screw thread) surface(s)':'')+(x.hs&&x.he?', ':'')+(x.he?x.he+' helix edge(s)':'')):'');
   const n=res.doc.entities.filter(e=>e.acis).length,sk=res.skipped;finishImport(res,'dugme.dxf');try{closeModal(false);}catch(_){}const got=[...document.querySelectorAll('#log div')].map(d=>d.textContent).filter(t=>/dugme/.test(t)).pop()||'';
   const m=got.match(/YAKLAŞIK: [^·]*helis[^·]*/);
   const L0=S.lang;S.lang='en';const en=mk();S.lang=L0;return {x,n,sk,tr:m?m[0]:'',got:got.slice(0,600),en};})()`);
 log(JSON.stringify(M));
 chk(M.n===1&&M.x&&M.x.hs===2&&M.x.he===4&&M.sk.length===0,'Pergel içe aktarmasında katı açıldı, helis sayıları açılış iletisine gidiyor');
 chk(/YAKLAŞIK: 2 helis \(vida dişi\) yüzeyi, 4 helis kenarı/.test(M.tr)&&/sapma/.test(M.tr)&&/APPROXIMATE/.test(M.en),'Pergel açılış iletisinde YAKLAŞIK satırı (sapmasıyla): '+M.tr);
 log('SONUÇ '+ok+'/'+n);}
