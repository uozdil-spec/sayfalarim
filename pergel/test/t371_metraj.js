/* t371: DWG/DXF'ten gelen metraj yolu — boy, alan, çevre, adet her biri kapalı formülle. kosu.html?s=t371_metraj.js */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const PI=Math.PI,HD=u=>'0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n'+u+'\n0\nENDSEC\n',H='0\nSECTION\n2\nENTITIES\n',E='0\nENDSEC\n0\nEOF\n';
  const lw=(pts,cl,ex)=>'0\nLWPOLYLINE\n8\n0\n90\n'+pts.length+'\n70\n'+(cl?1:0)+'\n'+(ex||'')+pts.map(p=>'10\n'+p[0]+'\n20\n'+p[1]+'\n'+(p[2]?'42\n'+p[2]+'\n':'')).join('');
  const blk=(nm,body)=>'0\nBLOCK\n8\n0\n2\n'+nm+'\n70\n0\n10\n0\n20\n0\n30\n0\n3\n'+nm+'\n'+body+'0\nENDBLK\n8\n0\n';
  const ins=(nm,x,y,sx,sy,rot)=>'0\nINSERT\n8\n0\n2\n'+nm+'\n10\n'+x+'\n20\n'+y+'\n30\n0\n41\n'+sx+'\n42\n'+sy+'\n43\n'+Math.abs(sx)+'\n'+(rot?'50\n'+rot+'\n':'');
  const hp=(pts)=>'92\n2\n72\n0\n73\n1\n93\n'+pts.length+'\n'+pts.map(p=>'10\n'+p[0]+'\n20\n'+p[1]+'\n').join('')+'97\n0\n';
  const hatch=(loops,st)=>'0\nHATCH\n8\n0\n10\n0\n20\n0\n30\n0\n2\nSOLID\n70\n1\n71\n0\n91\n'+loops.length+'\n'+loops.join('')+'75\n'+(st||0)+'\n76\n1\n98\n0\n';
  const sq=(x,y,a)=>[[x,y],[x+a,y],[x+a,y+a],[x,y+a]];
  const run=async(dxf,body)=>{W.__d=dxf;return ev(`(async()=>{const res=importRaw(parseDXF(__d),'p');finishImport(res,'t371.dxf');await new Promise(r=>setTimeout(r,150));try{closeModal(false);}catch(_){};const own=[...doc.entities];const Q=e=>{const q=entQty(e);return {t:e.t,n:e.b?'ins':'',len:q.len,area:q.area,qa:!!q.qa};};${body}})()`);};
  const near=(a,b,t)=>Math.abs(a-b)<=(t||1e-9)*Math.max(1,Math.abs(b));
  /* 1. temel nesneler (birim m) */
  {const el=(a,b,t1,t2)=>{let s=0;const N=200000;for(let i=0;i<N;i++){const t=t1+(t2-t1)*(i+.5)/N;s+=Math.hypot(a*Math.sin(t),b*Math.cos(t))*(t2-t1)/N;}return s;};
   const d=HD(6)+H+'0\nLINE\n8\n0\n10\n0\n20\n0\n30\n0\n11\n3\n21\n4\n31\n12\n'+'0\nCIRCLE\n8\n0\n10\n0\n20\n0\n30\n0\n40\n2\n'+'0\nARC\n8\n0\n10\n0\n20\n0\n30\n0\n40\n2\n50\n30\n51\n120\n'+'0\nELLIPSE\n8\n0\n10\n0\n20\n0\n30\n0\n11\n6\n21\n0\n31\n0\n40\n.5\n41\n0\n42\n6.283185307179586\n'+'0\nELLIPSE\n8\n0\n10\n0\n20\n0\n30\n0\n11\n6\n21\n0\n31\n0\n40\n.5\n41\n.3\n42\n2.1\n'+lw(sq(0,0,4),1)+'0\nPOLYLINE\n8\n0\n66\n1\n70\n8\n0\nVERTEX\n8\n0\n10\n0\n20\n0\n30\n0\n70\n32\n0\nVERTEX\n8\n0\n10\n1\n20\n2\n30\n2\n70\n32\n0\nSEQEND\n'+E;
   const R=await run(d,`return own.map(Q);`);log('1: '+JSON.stringify(R));
   const w=[[13,0,'çizgi (3B) 13'],[4*PI,4*PI,'daire r 2: çevre 4π, alan 4π'],[2*PI/2,0,'yay 90° r 2: π'],[el(6,3,0,2*PI),18*PI,'elips 6×3: çevre (sayısal integral), alan 18π'],[el(6,3,.3,2.1),0,'elips yayı .3..2,1: boy (sayısal integral)'],[16,16,'kare 4: çevre 16, alan 16'],[3,0,'3B çoklu çizgi: √(1+4+4)=3']];
   w.forEach((x,i)=>{const r=R[i];chk(r&&near(r.len,x[0],1e-8)&&near(r.area,x[1],1e-9)&&!r.qa,x[2]+' → '+(r&&[r.len.toFixed(9),r.area.toFixed(9)]));});}
  /* 2. eğriler: NURBS çeyrek daire, kapalı NURBS daire (9 nokta), polinom kübik (yoğun örnekleme ile) */
  {const w=Math.SQRT1_2,cp=[[5,0,1],[5,5,w],[0,5,1],[-5,5,w],[-5,0,1],[-5,-5,w],[0,-5,1],[5,-5,w],[5,0,1]],kn=[0,0,0,.25,.25,.5,.5,.75,.75,1,1,1];
   const spl=(deg,K,C,flag)=>'0\nSPLINE\n8\n0\n70\n'+(flag||8)+'\n71\n'+deg+'\n72\n'+K.length+'\n73\n'+C.length+'\n'+K.map(k=>'40\n'+k+'\n').join('')+C.map(q=>'10\n'+q[0]+'\n20\n'+q[1]+'\n30\n0\n').join('')+(C[0].length>2?C.map(q=>'41\n'+q[2]+'\n').join(''):'');
   const c3=[[0,0],[2,5],[6,-3],[9,4],[12,0]],k3=[0,0,0,0,.4,1,1,1,1];
   const d=HD(6)+H+spl(2,[0,0,0,1,1,1],[[10,0,1],[10,10,w],[0,10,1]])+spl(2,kn,cp,9)+spl(3,k3,c3)+E;
   W.__c3=c3;W.__k3=k3;
   const R=await run(d,`const o=own.map(Q);let L=0,pv=null;for(let i=0;i<=400000;i++){const p=bspline(3,__k3,__c3.map(q=>[q[0],q[1],0]),Math.min(i/400000,1-1e-12));if(pv)L+=Math.hypot(p[0]-pv[0],p[1]-pv[1]);pv=p;}o.push(L);o.push(own.map(e=>nbOk(e)));return o;`);log('2: '+JSON.stringify(R));
   chk(near(R[0].len,5*PI,1e-12),'NURBS çeyrek daire r 10: boy 5π = '+(5*PI).toFixed(12)+' (çıkan '+R[0].len.toFixed(12)+')');
   chk(near(R[1].len,10*PI,1e-12)&&near(R[1].area,25*PI,1e-12),'kapalı NURBS daire r 5: çevre 10π, alan 25π (çıkan '+R[1].len.toFixed(12)+', '+R[1].area.toFixed(12)+')');
   chk(near(R[2].len,R[3],1e-9),'kübik eğri: boy 400 000 parçalı ölçümle aynı (çıkan '+R[2].len.toFixed(9)+', yoğun ölçüm '+R[3].toFixed(9)+')');
   chk(R[4].every(Boolean),'eğrilerin tanımı noktalarla tutarlı (kesin hesap kullanılıyor)');}
  /* 3. taramalar: ayrık iki bölge, delik + adacık, AutoCAD biçimi 1 (dış) ve 2 (yok say) */
  {const d=HD(6)+H+hatch([hp(sq(0,0,2)),hp(sq(10,0,3))])+hatch([hp(sq(0,0,10)),hp(sq(2,2,6)),hp(sq(4,4,2))])+hatch([hp(sq(0,0,10)),hp(sq(2,2,6)),hp(sq(4,4,2))],1)+hatch([hp(sq(0,0,10)),hp(sq(2,2,6)),hp(sq(4,4,2))],2)+E;
   const R=await run(d,`return own.map(Q);`);log('3: '+JSON.stringify(R));
   chk(R[0]&&near(R[0].area,4+9),'ayrık iki bölgeli tarama: 4 + 9 = 13 (çıkan '+(R[0]&&R[0].area)+')');
   chk(R[1]&&near(R[1].area,100-36+4),'delik + adacık (normal): 100 − 36 + 4 = 68 (çıkan '+(R[1]&&R[1].area)+')');
   chk(R[2]&&near(R[2].area,100-36),'biçim "dış": 100 − 36 = 64 (çıkan '+(R[2]&&R[2].area)+')');
   chk(R[3]&&near(R[3].area,100),'biçim "yok say": 100 (çıkan '+(R[3]&&R[3].area)+')');}
  /* 4. bloklar: ölçek, ayna, döndürme, iç içe, eşit olmayan ölçek */
  {const d=HD(6)+'0\nSECTION\n2\nBLOCKS\n'+blk('C','0\nCIRCLE\n8\n0\n10\n0\n20\n0\n30\n0\n40\n1\n'+lw(sq(0,0,1),1))+blk('N',ins('C',0,0,3,3))+blk('P',lw([[0,0,1],[2,0,1]],1))+'0\nENDSEC\n'+H+ins('C',0,0,2,2)+ins('C',10,0,-2,2,30)+ins('N',20,0,2,2)+ins('C',40,0,2,1)+ins('P',60,0,2,1)+E;
   const R=await run(d,`return own.map(Q);`);log('4: '+JSON.stringify(R));
   const a=(s)=>[2*PI*s+4*s,PI*s*s+s*s];
   chk(R[0]&&near(R[0].len,a(2)[0])&&near(R[0].area,a(2)[1]),'blok ×2: boy 4π+8, alan 4π+4');
   chk(R[1]&&near(R[1].len,a(2)[0])&&near(R[1].area,a(2)[1]),'blok aynalı ×(−2,2), 30°: aynı');
   chk(R[2]&&near(R[2].len,a(6)[0])&&near(R[2].area,a(6)[1]),'iç içe blok ×2 içinde ×3: boy 12π+24, alan 36π+36');
   const elL=(a,b)=>{let s=0;const N=200000;for(let i=0;i<N;i++){const t=2*PI*(i+.5)/N;s+=Math.hypot(a*Math.sin(t),b*Math.cos(t))*2*PI/N;}return s;};
   chk(R[3]&&R[4]&&R[3].t==='ellipse'&&near(R[3].area+R[4].area,2*PI+2)&&near(R[3].len+R[4].len,elL(2,1)+6,1e-8)&&!R[3].qa,'blok (2,1): daire elips olur, alan 2π + 2, çevre elips + 6 (kesin)');
   const P5=R[5];chk(P5&&!P5.qa&&near(P5.area,2*PI,1e-12)&&near(P5.len,elL(2,1),1e-11),'blok (2,1) yaylı çoklu çizgi: elips yayı, kesin: alan 2π, çevre elips (2;1) (çıkan '+(P5?[P5.area,P5.len].join(', '):'-')+')');}
  /* 5. birim: mm çizim → m metraj; adet; metraj penceresinde YAKLAŞIK yazısı */
  {const d=HD(4)+H+'0\nLINE\n8\nA\n10\n0\n20\n0\n30\n0\n11\n1000\n21\n0\n31\n0\n'+lw(sq(0,0,1000),1)+'0\nTEXT\n8\nA\n10\n0\n20\n0\n30\n0\n40\n100\n1\nx\n'+'0\nSPLINE\n8\nA\n70\n8\n71\n3\n74\n4\n'+[[0,0],[1000,500],[2000,0],[3000,500]].map(p=>'11\n'+p[0]+'\n21\n'+p[1]+'\n31\n0\n').join('')+'0\nSPLINE\n8\nA\n70\n8\n71\n3\n74\n4\n44\n5\n'+[[0,900],[1000,1400],[2000,900],[3000,1400]].map(p=>'11\n'+p[0]+'\n21\n'+p[1]+'\n31\n0\n').join('')+E;
   const R=await run(d,`const T=takeoffRows(false).rows;showTakeoff&&showTakeoff();await new Promise(r=>setTimeout(r,200));const h=(document.querySelector('#mtBody')||{}).textContent||'';try{closeModal(false);}catch(_){}return {u:doc.units,q:own.map(Q),rows:T.map(r=>[r.layer,r.type,r.n,+(r.len||0).toFixed(6),+(r.area||0).toFixed(6),r.qa||0]),ya:/YAKLAŞIK/.test(h)};`);log('5: '+JSON.stringify(R));
   chk(R.q[0]&&near(R.q[0].len,1),'mm çizim: 1000 mm çizgi metrajda 1 m');chk(R.q[1]&&near(R.q[1].area,1)&&near(R.q[1].len,4),'mm çizim: 1000 mm kare 1 m², çevre 4 m');
   chk(R.q[3]&&!R.q[3].qa&&near(R.q[3].len,3.4299858559964354,1e-12),'yalnız noktalı eğri AutoCAD yöntemiyle kesin: 3,4299858559964 m (ezdxf bağımsız hesap; çıkan '+(R.q[3]&&R.q[3].len)+')');chk(R.q[4]&&R.q[4].qa,'uydurma toleransı 5 mm olan eğri metrajda YAKLAŞIK işaretli (AutoCAD yöntemi yayımlanmamış)');chk(R.ya,'Metraj penceresinde YAKLAŞIK yazısı görünüyor');}
  chk(!errs.length,'sayfa hatası yok '+errs.slice(0,3).join(' | '));
  log('SONUÇ '+ok+'/'+(ok+bad));
}
