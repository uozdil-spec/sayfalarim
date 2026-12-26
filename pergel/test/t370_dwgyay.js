/* t370: DWG/DXF içe aktarmada kapalı yaylı şekiller (iki köşeli daire, kanal, halka), boy/alan/metraj formülle;
   blok içinde eşit olmayan ölçekte; kalın + yaylı; DXF dışa aktar–geri oku. Ayrıca tolerans çerçevesi, ağırlıklı (NURBS) ve yalnız noktalı eğri.
   kosu.html?s=t370_dwgyay.js */
async function T(ev,log,W){
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const H='0\nSECTION\n2\nENTITIES\n',E='0\nENDSEC\n0\nEOF\n';
  const lw=(pts,cl,ex)=>'0\nLWPOLYLINE\n8\n0\n90\n'+pts.length+'\n70\n'+(cl?1:0)+'\n'+(ex||'')+pts.map(p=>'10\n'+p[0]+'\n20\n'+p[1]+'\n'+(p[2]?'42\n'+p[2]+'\n':'')).join('');
  const blk=(nm,body)=>'0\nSECTION\n2\nBLOCKS\n0\nBLOCK\n8\n0\n2\n'+nm+'\n70\n0\n10\n0\n20\n0\n30\n0\n3\n'+nm+'\n'+body+'0\nENDBLK\n8\n0\n0\nENDSEC\n';
  const ins=(nm,x,y,sx,sy)=>'0\nINSERT\n8\n0\n2\n'+nm+'\n10\n'+x+'\n20\n'+y+'\n30\n0\n41\n'+sx+'\n42\n'+sy+'\n43\n1\n';
  const run=async(dxf,body)=>{W.__d=dxf;return ev(`(async()=>{const res=importRaw(parseDXF(__d),'p');finishImport(res,'t370.dxf');await new Promise(r=>setTimeout(r,150));try{closeModal(false);}catch(_){};const own=[...doc.entities];${body}})()`);};
  const qty=`const Q=e=>{const q=entQty(e);return [+q.len.toFixed(9),+q.area.toFixed(9)];};`;
  const PI=Math.PI;
  /* 1. iki köşeli daire r=5, kanal (iki yarım daire + iki doğru), yarım daire + çap, ters yön */
  {const d=H+lw([[0,0,1],[10,0,1]],1)+lw([[20,0,0],[30,0,1],[30,4,0],[20,4,1]],1)+lw([[40,0,1],[50,0,0]],1)+lw([[60,0,-1],[70,0,-1]],1)+'0\nPOLYLINE\n8\n0\n66\n1\n70\n1\n0\nVERTEX\n8\n0\n10\n80\n20\n0\n42\n1\n0\nVERTEX\n8\n0\n10\n90\n20\n0\n42\n1\n0\nSEQEND\n'+E;
   const R=await run(d,qty+`return own.map(e=>[e.t,!!e.closed,(e.bv||[]).length,Q(e),Q(e)]);`);log('1: '+JSON.stringify(R));
   const want=[[10*PI,25*PI,'iki köşeli daire'],[2*10+4*PI/2*2,10*4+PI*4,'kanal'],[5*PI+10,PI*25/2,'yarım daire + çap'],[10*PI,25*PI,'ters yönlü daire'],[10*PI,25*PI,'eski POLYLINE daire']];
   want.forEach((w,i)=>{const r=R[i];chk(r&&r[1]&&Math.abs(r[3][0]-w[0])<1e-6&&Math.abs(r[3][1]-w[1])<1e-6,w[2]+': kapalı, boy '+(r&&r[3][0])+' = '+w[0].toFixed(6)+', alan '+(r&&r[3][1])+' = '+w[1].toFixed(6));});}
  /* 2. kalın + yaylı iki köşeli halka (DONUT): şerit alanı = 2πr·w; metraj boyu orta çizgi */
  {const d=H+lw([[0,0,1],[10,0,1]],1,'43\n2\n')+E;
   const R=await run(d,qty+`const e=own[0],T=wirePts(e).tri||[];let A=0;for(let k=0;k+8<T.length;k+=9)A+=Math.abs((T[k+3]-T[k])*(T[k+7]-T[k+1])-(T[k+6]-T[k])*(T[k+4]-T[k+1]))/2;return [!!e.closed,e.pw,Q(e),A,T.length];`);log('2: '+JSON.stringify(R));
   chk(R[0]&&R[1]===2&&Math.abs(R[2][0]-10*PI)<1e-6,'kalın halka: kapalı, kalınlık 2, boy 10π');chk(Math.abs(R[3]-2*PI*5*2)/(2*PI*5*2)<2e-3,'kalın halka: şerit alanı 2π·5·2 = '+(20*PI).toFixed(4)+' (çizim '+R[3].toFixed(4)+', yay parçalara bölünerek, fark < %0,2)');}
  /* 3. blok içinde: eşit ölçek 2 → daire r 10; eşit olmayan ölçek (2,1) → kapalı elips (çok noktalı) */
  {const d=blk('B',lw([[0,0,1],[10,0,1]],1))+H+ins('B',0,0,2,2)+ins('B',100,0,2,1)+E;
   const R=await run(d,qty+`const g=e=>e.t==='ins'?explodeIns([e])[0]:e;return own.map(g).map(c=>[c.t,!!c.closed,(c.pts||[]).length,(c.bv||[]).length,Q(Object.assign({id:-1},c))]);`);log('3: '+JSON.stringify(R).slice(0,400));
   const a=R[0],b=R[1];chk(a&&a[1]&&Math.abs(a[4][0]-20*PI)<1e-6&&Math.abs(a[4][1]-100*PI)<1e-6,'blok ölçek 2: kapalı daire, boy 20π, alan 100π');
   const el=PI*(3*(10+5)-Math.sqrt((3*10+5)*(10+3*5)));chk(b&&b[1]&&b[2]>20&&Math.abs(b[4][1]-PI*10*5)/(PI*50)<1e-4,'blok ölçek (2,1): yaylı çoklu çizgi kapalı elips, alan π·10·5 (fark < on binde bir: '+(b&&b[4][1])+'), boy '+(b&&b[4][0])+' ≈ Ramanujan '+el.toFixed(4));}

  /* 3b. eşit olmayan ölçekli blokta daire ve yay → gerçek elips (kesin) */
  {const d=blk('C','0\nCIRCLE\n8\n0\n10\n0\n20\n0\n30\n0\n40\n5\n0\nARC\n8\n0\n10\n0\n20\n0\n30\n0\n40\n5\n50\n0\n51\n90\n')+H+ins('C',0,0,2,1)+ins('C',50,0,-2,1)+E;
   const R=await run(d,`const g=e=>e.t==='ins'?explodeIns([e]):[e];return own.flatMap(g).map(c=>[c.t,+(c.rx||0).toFixed(12),+(c.ry||0).toFixed(12),c.t1==null?null:+c.t1.toFixed(12),c.t2==null?null:+c.t2.toFixed(12),(wirePts(c).a||[]).length?(()=>{const a=wirePts(c).a;return [a[0],a[1]].map(v=>+v.toFixed(9));})():null]);`);log('3b: '+JSON.stringify(R));
   const el=R.filter(x=>x[0]==='ellipse');chk(el.length===4&&el.every(x=>Math.abs(x[1]-10)<1e-9&&Math.abs(x[2]-5)<1e-9),'ölçek (2,1) ve (−2,1): daire ve yay gerçek elips (yarı eksen 10 × 5), aynalı da');
   const ar=el.filter(x=>x[3]!=null);chk(ar.length===2&&ar.every(x=>Math.abs(Math.abs(x[4]-x[3])-PI/2)<1e-9),'yay: elips yayı çeyrek (π/2 parametre)');}
  /* 8. tarama: yaylı sınır kesin alan (çember kenarı, şişkinlikli çoklu çizgi kenarı, ağırlıklı eğri kenarı) */
  {const hatch=(edges)=>'0\nHATCH\n8\n0\n10\n0\n20\n0\n30\n0\n2\nSOLID\n70\n1\n71\n0\n91\n1\n'+edges+'75\n0\n76\n1\n98\n0\n';
   const circ='92\n1\n93\n1\n72\n2\n10\n0\n20\n0\n40\n5\n50\n0\n51\n360\n73\n1\n97\n0\n';
   const plb='92\n2\n72\n1\n73\n1\n93\n2\n10\n0\n20\n0\n42\n1\n10\n10\n20\n0\n42\n1\n97\n0\n';
   const w=Math.SQRT1_2,cp=[[5,0,1],[5,5,w],[0,5,1],[-5,5,w],[-5,0,1],[-5,-5,w],[0,-5,1],[5,-5,w],[5,0,1]],kn=[0,0,0,.25,.25,.5,.5,.75,.75,1,1,1];
   const spl='92\n1\n93\n1\n72\n4\n94\n2\n73\n1\n74\n0\n95\n'+kn.length+'\n96\n9\n'+kn.map(k=>'40\n'+k+'\n').join('')+cp.map(q=>'10\n'+q[0]+'\n20\n'+q[1]+'\n42\n'+q[2]+'\n').join('')+'97\n0\n';
   const d=H+hatch(circ)+hatch(plb)+hatch(spl)+E;
   const R=await run(d,`return own.filter(e=>e.t==='hatch').map(e=>[e.pts.length,polyArea(e.pts),entQty(e).area]);`);log('8: '+JSON.stringify(R));
   ['çember kenarlı','şişkinlikli çoklu çizgi kenarlı (iki köşeli daire)','ağırlıklı eğri kenarlı'].forEach((nm,i)=>{const r=R[i];chk(r&&Math.abs(r[2]-25*PI)<1e-9*25*PI,'tarama '+nm+': alan 25π = '+(25*PI).toFixed(9)+' (çıkan '+(r&&r[2].toFixed(9))+'; köşe noktalarından '+(r&&r[1].toFixed(6))+')');});
   const R2=await run(d,`const e=own.filter(e=>e.t==='hatch')[0];xfEnt(e,{k:'s',f:2,o:[0,0,0]});return [entQty(e).area];`).catch(e=>null);if(R2)log('8b: '+JSON.stringify(R2));}
  /* 4. DXF dışa aktar → geri oku: iki köşeli daire yine kapalı, boy aynı */
  {const d=H+lw([[0,0,1],[10,0,1]],1)+E;
   const R=await run(d,qty+`const t=dxfString(),r2=importRaw(parseDXF(t),'q');const e=r2.doc.entities.find(x=>x.t==='poly'||x.t==='circle');return [e&&e.t,e&&!!e.closed,e&&Q(e)];`);log('4: '+JSON.stringify(R));
   chk(R[0]&&(R[0]==='circle'||R[1])&&Math.abs(R[2][0]-10*PI)<1e-3,'DXF dışa aktar–geri oku: daire kapalı kalır, boy 10π (dışa aktarma eski sürüm, yaylar noktaya döner: fark '+(R[2]?(R[2][0]-10*PI).toExponential(2):'-')+')');}
  /* 5. tolerans çerçevesi (TOLERANCE) */
  {const d='0\nSECTION\n2\nHEADER\n9\n$DIMTXT\n40\n3.5\n9\n$DIMSCALE\n40\n2\n0\nENDSEC\n'+H+'0\nTOLERANCE\n8\n0\n3\nSTANDARD\n10\n5\n20\n6\n30\n0\n1\n{\\Fgdt;j}%%v{\\Fgdt;n}0.5{\\Fgdt;m}%%vA%%vB{\\Fgdt;m}%%vC%%v^J{\\Fgdt;u}%%v0.02%%v%%v%%v%%v\n11\n0\n21\n1\n31\n0\n'+E;
   const R=await run(d,`const e=own.find(x=>x.t==='gtol');return e&&{rows:e.rows,h:e.h,rot:e.rot,p:e.p.map(v=>+v.toFixed(6)),txt:(wirePts(e).txt||[]).map(t=>t.text)};`);log('5: '+JSON.stringify(R));
   chk(R&&R.rows.length===2&&R.rows[0].s==='pos'&&R.rows[0].d===1&&R.rows[0].v==='0.5'&&R.rows[0].m==='M'&&R.rows[0].A.t==='A'&&R.rows[0].B.t==='B'&&R.rows[0].B.m==='M'&&R.rows[0].C.t==='C','tolerans: 1. satır konum, Ø0.5 Ⓜ, A, B Ⓜ, C');
   chk(R&&R.rows[1].s==='str'&&R.rows[1].v==='0.02','tolerans: 2. satır doğruluk 0.02');chk(R&&Math.abs(R.h-7)<1e-9&&Math.abs(R.rot-90)<1e-9,'tolerans: yazı yüksekliği DIMTXT·DIMSCALE = 7, yön 90°');}
  /* 6. ağırlıklı (rasyonel) eğri: çeyrek daire NURBS (w 1, √2/2, 1) → her nokta yarıçapta */
  {const w=Math.SQRT1_2;const d=H+'0\nSPLINE\n8\n0\n70\n8\n71\n2\n72\n6\n73\n3\n40\n0\n40\n0\n40\n0\n40\n1\n40\n1\n40\n1\n10\n10\n20\n0\n30\n0\n10\n10\n20\n10\n30\n0\n10\n0\n20\n10\n30\n0\n41\n1\n41\n'+w+'\n41\n1\n'+E;
   const R=await run(d,`const e=own.find(x=>x.t==='poly');let m=0;for(const p of e.pts)m=Math.max(m,Math.abs(Math.hypot(p[0],p[1])-10));return [e.pts.length,m,!!(e.nb&&e.nb.w)];`);log('6: '+JSON.stringify(R));
   chk(R[1]<1e-9&&R[2],'ağırlıklı eğri: çeyrek daire, her nokta tam yarıçapta (en büyük fark '+R[1].toExponential(2)+'), ağırlıklar saklandı');}
  /* 7. yalnız geçtiği noktalar kayıtlı eğri: noktalardan tam geçer, uç teğetleri dosyadaki gibi */
  {const F=[[0,0],[10,5],[20,0],[30,5]];const d=H+'0\nSPLINE\n8\n0\n70\n8\n71\n3\n74\n4\n12\n1\n22\n0\n32\n0\n13\n0\n23\n-1\n33\n0\n'+F.map(p=>'11\n'+p[0]+'\n21\n'+p[1]+'\n31\n0\n').join('')+E;
   W.__F=F;const R=await run(d,`const e=own.find(x=>x.t==='poly'),nb=e.nb;const ch=[0];for(let i=1;i<__F.length;i++)ch.push(ch[i-1]+Math.hypot(__F[i][0]-__F[i-1][0],__F[i][1]-__F[i-1][1]));const dmin=__F.map((f,i)=>{const K=nb.kn[nb.kn.length-1],u=Math.min(ch[i]/ch[ch.length-1],1-1e-12)*K,p=bspline(nb.deg,nb.kn,nb.cp,u);return Math.hypot(p[0]-f[0],p[1]-f[1]);});const t0=[nb.cp[1][0]-nb.cp[0][0],nb.cp[1][1]-nb.cp[0][1]],n=nb.cp.length,t1=[nb.cp[n-1][0]-nb.cp[n-2][0],nb.cp[n-1][1]-nb.cp[n-2][1]];return {dmin,a0:Math.atan2(t0[1],t0[0])*180/Math.PI,a1:Math.atan2(t1[1],t1[0])*180/Math.PI};`);log('7: '+JSON.stringify(R));
   chk(R.dmin.every(x=>x<1e-9),'yalnız noktalı eğri: dört noktadan da tam geçer (en büyük uzaklık '+Math.max(...R.dmin).toExponential(2)+')');chk(Math.abs(R.a0)<1e-9&&Math.abs(R.a1+90)<1e-9,'yalnız noktalı eğri: başta 0°, sonda −90° teğet (dosyadaki gibi)');}
  chk(!errs.length,'sayfa hatası yok '+errs.slice(0,3).join(' | '));
  log('SONUÇ '+ok+'/'+(ok+bad));
}
