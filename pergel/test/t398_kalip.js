/* Merdiven katısı + kalıp: kesit geçerli, plak kalınlığı basamak köklerinden, hacim ve kalıp elle bağımsız hesapla aynı; binada kalıp satırı dolu ve nedensiz.
   Q: &old=1 (eski sürümle karşılaştırma: yalnız ölçer), &b=0 (bina durumlarını atla) */
async function T(ev,log,W){const Q=new URLSearchParams(location.search);let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;})()`);
  /* 1. kesit: kökten dik uzaklık = ts (U kollarının her biri, düz merdiven) */
  if(!Q.get('old')){const r=await ev(`(()=>{const out=[];const cases=[[9,15.79,31.5,15,0,10,15,15],[9,15.79,31.5,15,45,0,15,15],[9,15.79,31.5,15,45,0,15,20],[18,16.667,28,15,0,0,15,15],[10,17.5,27,12,0,0,12,25],[2,15,30,15,0,0,15,15]];
      for(const c of cases){const [n,a,b,ts]=c,P=uProf(...c);let A=0,simple=true;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1];}
        const T=ts*Math.hypot(a,b)/b,dist=(x,z)=>(a/b*x-T-z)*-b/Math.hypot(a,b);/* kök (i b, i a) → alt yüz çizgisi */let w=[];for(let i=1;i<n;i++)w.push(Math.abs(a/b*(i*b)-(a/b*(i*b)-T))*b/Math.hypot(a,b));
        for(let i=0;i<P.length;i++)for(let j=i+2;j<P.length;j++){if(i===0&&j===P.length-1)continue;const a1=P[i],a2=P[(i+1)%P.length],b1=P[j],b2=P[(j+1)%P.length],cr=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]);const d1=cr(a1,a2,b1),d2=cr(a1,a2,b2),d3=cr(b1,b2,a1),d4=cr(b1,b2,a2);if(d1*d2<-1e-12&&d3*d4<-1e-12)simple=false;}
        out.push({c,A:Math.abs(A/2),simple,wmin:Math.min(...w),wmax:Math.max(...w),np:P.length});}return out;})()`);
    for(const q of r){chk('kesit '+q.c.join(','),q.simple&&Math.abs(q.wmin-q.c[3])<1e-9&&Math.abs(q.wmax-q.c[3])<1e-9,'kökte kalınlık '+q.wmin.toFixed(6)+' cm, kendini kesmiyor '+q.simple);}
    /* kesit alanı bağımsız: üst (basamak/sahanlık/döşeme altı) − alt (alt yüz, sahanlık altı) sayısal tümlev */
    const r2=await ev(`(()=>{const out=[];const cases=[[9,15.79,31.5,15,0,10,15,15],[9,15.79,31.5,15,45,0,15,15],[9,15.79,31.5,15,45,0,15,20],[18,16.667,28,15,0,0,15,15]];
      for(const c of cases){const [n,a,b,ts,eS,eE,tL,tS]=c,H=n*a,Lx=(n-1)*b,T=ts*Math.hypot(a,b)/b,sof=x=>a/b*x-T,xz=z=>(z+T)*b/a;
        const xm=eE>0?xz(H-tL):xz(H-tS),E=eE>0?Math.max(eE,xm-Lx):0,x0=eS>0?-eS:0,x1=eE>0?Lx+E:xm;
        const top=x=>x<0?0:x<Lx?(Math.floor(x/b)+1)*a:(eE>0?H:H-tS),bot=x=>Math.max(sof(x),eS>0?-tL:0,eE>0&&x>=Lx?Math.min(sof(x),H-tL):-1e9);
        let A=0;const N=400000,dx=(x1-x0)/N;for(let i=0;i<N;i++){const x=x0+(i+.5)*dx,t=top(x),bb=eE>0&&x>=Lx?Math.min(H-tL,Math.max(sof(x),-1e9)):bot(x);if(t>bb)A+=(t-bb)*dx;}
        let P=uProf(...c),Ap=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];Ap+=p[0]*q[1]-q[0]*p[1];}out.push({c,A,Ap:Math.abs(Ap/2)});}return out;})()`);
    for(const q of r2)chk('kesit alanı '+q.c.join(','),Math.abs(q.A-q.Ap)/q.A<2e-5,q.Ap.toFixed(3)+' / bağımsız '+q.A.toFixed(3)+' cm²');}
  /* 2. yalnız merdiven: katı geçerli, hacim, kalıp ve tavan elle */
  const r3=await ev(`(async()=>{loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const K0=doc.bld.k[0];K0.h=3;const d=stairDesign(3.0,{}),e=stairUMake({id:K0.id,kot:0},[0,0],[1,0],[0,1],d);if(e)commit([e]);
    const c=1/um()/100,sh=occShape(e),val=OK.isValid(sh),V=OK.getVolume(sh),F=insForm([e],0,false);return {d,val,V,F:{kal:F.kal,tav:F.tav,vol:F.vol,err:F.err},um:um()};})()`);
  {const d=r3.d,a=d.a,b=d.b,ts=d.ts,w=d.w,W=d.W,goz=d.goz,La=d.La,n1=d.n1,n2=d.n2,tL=ts,tS=ts,u3=Math.pow(r3.um*100,3),u2=Math.pow(r3.um*100,2);
    const T=ts*Math.hypot(a,b)/b,sof=x=>a/b*x-T,xz=z=>(z+T)*b/a,eS=Math.max(30,ts*3);
    const H1=n1*a,Lx1=(n1-1)*b,xm1=xz(H1-tL),E1=Math.max(10,xm1-Lx1),H2=n2*a,Lx2=(n2-1)*b,zt=H2-tS,zr=(n2-1)*a,xm2=xz(zt),xb=xz(-tL);
    const integ=(x0,x1,top,bot)=>{let A=0;const N=400000,dx=(x1-x0)/N;for(let i=0;i<N;i++){const x=x0+(i+.5)*dx,t=top(x),bb=bot(x);if(t>bb)A+=(t-bb)*dx;}return A;};
    const A1=integ(0,Lx1+E1,x=>x<Lx1?(Math.floor(x/b)+1)*a:H1,x=>x<Lx1?Math.max(sof(x),0):Math.min(H1-tL,Math.max(sof(x),0)));
    const A2=integ(-eS,xm2,x=>x<0?0:x<Lx2?(Math.floor(x/b)+1)*a:zt,x=>Math.max(sof(x),-tL));
    const V=w*(A1+A2)+La*W*ts-w*ts*(E1+eS);
    chk('U merdiven katısı geçerli',r3.val);
    chk('U merdiven hacmi = elle',Math.abs(r3.V*u3-V)/V<1e-4,(r3.V*u3/1e6).toFixed(5)+' / '+(V/1e6).toFixed(5)+' m³');
    const s1=Math.hypot(xm1-xz(0),H1-tL),s2=Math.hypot(xm2-xb,zt+tL);
    const kal=w*n1*a+w*s1+2*(A1-E1*tL)+(La*W-(xm1-Lx1)*w)+W*ts+2*La*ts+goz*ts+w*(n2-1)*a+w*Math.abs(zt-zr)+w*s2+w*xb+2*(A2-eS*tL),tav=(La*W-(xm1-Lx1)*w)+w*xb;
    chk('U merdiven kalıbı = elle',Math.abs(r3.F.kal*u2-kal)/kal<1e-4,(r3.F.kal*u2/1e4).toFixed(4)+' / '+(kal/1e4).toFixed(4)+' m²');
    chk('U merdiven tavanı (sahanlık altı) = elle',Math.abs(r3.F.tav*u2-tav)/tav<1e-4,(r3.F.tav*u2/1e4).toFixed(4)+' / '+(tav/1e4).toFixed(4)+' m²');}
  /* 3. düz merdiven (araçla), üstünde döşeme yok */
  const r4=await ev(`(async()=>{loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const K0=doc.bld.k[0];K0.h=3;const o={r:17,g:28,ts:15,w:120},R=flightMake('merdiven',[0,0],[100,0],o);commit([R.e]);
    const sh=occShape(R.e),F=insForm([R.e],0,false);return {val:OK.isValid(sh),V:OK.getVolume(sh),kal:F.kal,tav:F.tav,um:um()};})()`);
  {const H=300,n=Math.ceil(H/17-1e-9),a=H/n,b=28,ts=15,w=120,T=ts*Math.hypot(a,b)/b,xz=z=>(z+T)*b/a,Lx=(n-1)*b,zt=H-ts,zr=(n-1)*a,xm=xz(zt),u3=Math.pow(r4.um*100,3),u2=Math.pow(r4.um*100,2);
    let A=0;{const N=400000,dx=xm/N;for(let i=0;i<N;i++){const x=(i+.5)*dx,t=x<Lx?(Math.floor(x/b)+1)*a:zt,bb=Math.max(a/b*x-T,0);if(t>bb)A+=(t-bb)*dx;}}
    const kal=w*((n-1)*a+Math.abs(zt-zr)+Math.hypot(xm-xz(0),zt))+2*A;
    chk('düz merdiven katısı geçerli',r4.val);
    chk('düz merdiven hacmi = elle',Math.abs(r4.V*u3-A*w)/(A*w)<1e-4,(r4.V*u3/1e6).toFixed(5)+' / '+(A*w/1e6).toFixed(5)+' m³');
    chk('düz merdiven kalıbı = elle',Math.abs(r4.kal*u2-kal)/kal<1e-4,(r4.kal*u2/1e4).toFixed(4)+' / '+(kal/1e4).toFixed(4)+' m²');
    chk('düz merdiven tavanı yok',r4.tav*u2<1e-6);}
  /* 4. Yeni bina: merdivenli her katta kalıp satırı dolu, nedeni yok; merdiven katıları geçerli; başka elemanla ortak hacim */
  if(Q.get('b')!=='0'){const C=[['A15','3*5',3,0],['A15','3*5',2,1],['A11','4*5',4,0],['A13','2*5',2,0]];
    for(const [sys,dx,nk,nb] of C){const r=await ev(`(async()=>{loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const c=Object.assign({},BINA0,S.bina||{},{sys:'${sys}',dx:'${dx}',dy:'2*4.5',nk:${nk},nb:${nb},duv:true,mer:true,pf:false});binaBuild(c);try{closeModal(false);}catch(_){}
      const E=doc.entities,M=E.filter(e=>e.ar&&e.ar.k==='merdiven'),st=E.filter(e=>(e.st&&e.st.k!=='temel'&&e.st.k!=='kazik'&&e.st.zt==null)),u3=Math.pow(um(),3),u2=Math.pow(um(),2);
      const val=M.map(e=>{try{return OK.isValid(occShape(e));}catch(_){return false;}}),mv=M.reduce((s,e)=>s+(okVol(e)||0),0)*u3;let ov=0;for(const m of M)for(const q of st){if(q.kat!==m.kat&&!(katOf(q.kat)&&katOf(m.kat)&&Math.abs(katOf(q.kat).kot-(katOf(m.kat).kot+katOf(m.kat).h))<.02))continue;try{const x=OK.common(occShape(m),occShape(q));ov+=OK.getVolume(x)*u3;}catch(_){}}
      const rows=insQ(E.filter(e=>e.st||e.ar)),kr=rows.find(r=>/Kalıp \\(betonarme, üst yapı\\)|Formwork \\(superstructure\\)/.test(r.type)),bt=rows.filter(r=>/Betonarme betonu|Structural concrete/.test(r.type)).reduce((s,r)=>s+r.vol,0);
      const y=yukDoc(),G=M.reduce((s,e)=>{const L=arLoad(e,y);return s+(L?L.G:0);},0);
      const per=doc.bld.k.map(K=>{const up=E.filter(e=>e.kat===K.id&&((e.st&&e.st.k!=='temel'&&e.st.k!=='kazik'&&e.st.zt==null)||(e.ar&&(e.ar.k==='merdiven'||e.ar.k==='rampa'))));if(!up.length)return null;const F=insForm(up,K.kot/um(),false);return {k:K.ad,kal:F.kal*u2,err:F.err||[]};}).filter(Boolean);
      const cl=(typeof clashFind==='function')?clashFind(true):null;
      return {n:M.length,val,mv,ov,kal:kr?kr.area:0,why:kr&&kr.why,bt,G,per,cl:cl?cl.length:null};})()`);
      const tag=sys+' '+nk+' kat'+(nb?' + bodrum':'');log('— '+tag+': merdiven '+r.n+', merdiven betonu '+r.mv.toFixed(3)+' m³, toplam betonarme betonu '+r.bt.toFixed(3)+' m³, merdiven öz ağırlık G '+r.G.toFixed(1)+' kN, kalıp '+r.kal.toFixed(2)+' m², başka elemanla ortak hacim '+r.ov.toFixed(4)+' m³, çakışma '+r.cl);
      if(Q.get('old')){log('  katlar: '+r.per.map(p=>p.k+' '+p.kal.toFixed(1)).join(', '));continue;}
      chk(tag+': merdiven katıları geçerli',r.val.every(x=>x),r.val.join(','));
      chk(tag+': kalıp satırı dolu ve nedensiz',r.kal>1&&!(r.why&&r.why.length),r.why?r.why.join('; '):'');
      chk(tag+': her katta kalıp > 0, hata yok',r.per.every(p=>p.kal>1&&!p.err.length),r.per.map(p=>p.k+' '+p.kal.toFixed(1)).join(', '));
      chk(tag+': merdiven başka elemana girmiyor',r.ov<1e-6,r.ov.toFixed(6));}}
  /* 5. hesaplanamayan katı: kalıp satırı nedenini yazar */
  if(!Q.get('old')){const r5=await ev(`(async()=>{loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const K0=doc.bld.k[0];K0.h=3;const d=stairDesign(3.0,{}),e=stairUMake({id:K0.id,kot:0},[0,0],[1,0],[0,1],d);commit([e]);
      /* bozuk katı: eski kesit (kendi rıhtına dönen uç) */const c=stCm(1),P=[[0,0],[0,10*c],[20*c,10*c],[20*c,30*c],[20*c,5*c]].map(q=>[q[0],0,q[1]]),Ed=P.map((q,i)=>OK.makeLineEdge(V3(q),V3(P[(i+1)%P.length])));let h=OK.extrude(OK.makeFace(OK.makeWire(Ed)),0,stCm(100),0);h=OK.translate(h,stCm(500),0,0);
      const bad=occEnt(h,arLayer('merdiven'),null);bad.kat=K0.id;bad.mat='concrete';bad.ar={k:'merdiven',a:[stCm(500),stCm(50)],b:[stCm(501),stCm(50)],L:.2,w:100};bad.ad='M99';commit([bad]);
      const rows=insQ(doc.entities.filter(e=>e.st||e.ar)),kr=rows.find(r=>/Kalıp \\(betonarme, üst yapı\\)|Formwork \\(superstructure\\)/.test(r.type));try{closeModal(false);}catch(_){}await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}showInsQ();await new Promise(r=>setTimeout(r,300));const tx=(document.querySelector('#modal')||{}).textContent||'';closeModal(false);
      return {valid:OK.isValid(h),kal:kr?kr.area:0,why:kr&&kr.why,tx:tx.includes('M99')};})()`);
    chk('bozuk katı: satır nedenini yazıyor',r5.why&&r5.why.length&&/M99/.test(r5.why.join(' ')),(r5.why||[]).join('; ')+' (katı geçerli '+r5.valid+')');
    chk('bozuk katı: sağlam merdivenin kalıbı yine sayılıyor',r5.kal>1,r5.kal.toFixed(3)+' m²');
    chk('İnşaat metrajı penceresinde neden yazılı',r5.tx);}
  log('SONUÇ '+ok+'/'+n);}
