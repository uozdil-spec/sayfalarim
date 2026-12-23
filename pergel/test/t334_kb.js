/* t334: ahşap kolon başlığı (gizli T levha + bulon): her yapı türünde kurulum, çakışma (OCC ortak hacim), hacim formülle, hesap kartı el hesabıyla.
   kosu.html?s=t334_kb.js&c={"t":["gecme","ayni","ust","pergola","makas","pay"]} */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const cases={ppay:{tur:'pergola',pay:.5},gecme:{tur:'portal',bag:'gecme'},ayni:{tur:'portal',bag:'ayni'},ust:{tur:'portal',bag:'ust'},pergola:{tur:'pergola'},makas:{tur:'makas'},pay:{tur:'portal',bag:'gecme',pay:.5},gl:{tur:'portal',bag:'gecme',mal:'gl',sn:'GL24h',kol:'14x28',kir:'12x24',tal:'10x20'}};
  let bad=0;const ok=(c,m)=>{if(!c){bad++;log('  ✗ '+m);}else if(cfg.v)log('  ✓ '+m);};
  for(const k of (cfg.t||Object.keys(cases))){
    ev(`(()=>{doc.entities.length=0;rebuildAll();})()`);
    const r=ev(`(()=>{const c=Object.assign({},YON_AH.sab,{L:6,W:4},${JSON.stringify(cases[k])});const t0=Date.now();const n=ahBuild(c);return {n,ms:Date.now()-t0};})()`);
    const s=ev(`(()=>{const u=um(),u3=u*u*u,E=doc.entities,P=E.filter(e=>e.ahj&&e.ahj.k==='kb'),Bl=E.filter(e=>e.ahj&&e.ahj.k==='bul'),C=E.filter(e=>e.ah&&e.ah.k==='kolon');
      const out={n:E.length,kb:P.length,bul:Bl.length,kol:C.length,lay:P[0]&&P[0].ahj.lay,vol:[],clash:[],pair:0};
      for(const p of P){const L=p.ahj.lay,mm=1e-9,v=okVol(p)*u3,f=(L.Ca*L.Cb*L.tf+L.tp*(L.webLc*L.webBot+L.webLb*L.webTop)-4*Math.PI*(L.dp/2)**2*L.tp)*mm;out.vol.push(['levha',p.ad,v,f]);}
      const PA=E.filter(e=>e.ahj&&e.ahj.k==='ka');out.ka=PA.length;out.ank=E.filter(e=>e.ahj&&e.ahj.k==='ank').length;out.tem=E.filter(e=>e.ahj&&e.ahj.k==='tem').length;
      const PYC=new Set(E.filter(e=>e.ahj&&e.ahj.k==='py'&&e.ahj.col!=null).map(e=>e.ahj.col));for(const c of C){const p=P.find(q=>q.ahj.col===c.id),pa=PA.find(q=>q.ahj.col===c.id);if(!p||PYC.has(c.id))continue;const L=p.ahj.lay,mm=1e-9,v=okVol(c)*u3,len=c.ah.len*1000;let f=c.ah.b*10*c.ah.h*10*len-L.sl*(L.webLc+2)*(L.webBot+2)-2*Math.PI*(L.dh/2)**2*(L.Cb-L.sl);
        if(pa){const A=pa.ahj.lay;f-=A.sl*(A.webLc+2)*(A.webBot+2)+2*Math.PI*(A.dh/2)**2*(A.Cb-A.sl);}out.vol.push(['kolon',c.ad,v,f*mm]);}
      for(const p of PA){const L=p.ahj.lay,v=okVol(p)*u3,f=L.Bs*L.Bt*L.tb+L.webLc*L.tp*(L.hs+L.webBot-L.tb)+L.tp*L.Cb*(L.hs-L.tf-L.tb)-L.tp*L.tp*(L.hs-L.tf-L.tb)+L.Ca*L.Cb*L.tf-L.webLc*L.tp*L.tf-2*Math.PI*(L.dp/2)**2*L.tp-4*Math.PI*(L.adp/2)**2*L.tb;out.vol.push(['ayak',p.ad,v,f*1e-9]);}
      for(const t of E.filter(e=>e.ahj&&e.ahj.k==='tem')){const L=doc.entities.find(q=>q.id===t.ahj.p).ahj.lay,v=okVol(t)*u3,b=occBB(t),bx=OK.translate(OK.makeBox(b.P[2][0]-b.P[0][0],b.P[2][1]-b.P[0][1],b.z[1]-b.z[0]),b.P[0][0],b.P[0][1],b.z[0]);let inter=0;for(const a of E.filter(q=>q.ahj&&q.ahj.k==='ank'&&q.ahj.p===t.ahj.p)){try{inter+=OK.getVolume(OK.common(occShape(a),bx))*u3;}catch(er){}}
        const f=L.tem[0]*L.tem[1]*L.tem[2]*1e-9-inter;out.vol.push(['temel',t.ad,v,f]);}
      {const ND=E.filter(e=>e.ahj&&e.ahj.k==='nd');out.nd=ND.length;out.ndb=ND.reduce((a,e)=>a+2*e.ahj.lay.ms.length,0);for(const n of ND){const L=n.ahj.lay;if(L.nm==='topuk')continue;const v=okVol(n)*u3,f=(L.A*L.tp-2*L.ms.length*Math.PI*(L.dp/2)**2*L.tp)*1e-9;out.vol.push(['düğüm levhası '+L.nm,n.ad,v,f]);}}
      /* köşe gönyesi: T·hk·(wp + wb − T) − delikler; çivi başı n·π(hd/2)²·hh */
      {const Y=YON_AH.kg,KG=E.filter(e=>e.ahj&&e.ahj.k==='kg'),CV=E.filter(e=>e.ahj&&e.ahj.k==='civ');out.kg=KG.length;out.kgj=KG.filter(e=>e.ahj.lay).length;out.civ=CV.reduce((a,e)=>a+e.ahj.n,0);out.nn=KG.reduce((a,e)=>a+e.ahj.nn,0);
        for(const g of KG){const b=occBB(g),hk=(b.z[1]-b.z[0])*u*1000,v=okVol(g)*u3,f=(Y.t*hk*(Y.wp+Y.wb-Y.t)-g.ahj.nn*Math.PI*((Y.d+.5)/2)**2*Y.t)*1e-9;out.vol.push(['gönye',g.ad,v,f]);}
        for(const c of CV){const v=okVol(c)*u3,f=c.ahj.n*Math.PI*(Y.hd/2)**2*Y.hh*1e-9;out.vol.push(['çivi başı',c.ad,v,f]);}
        out.py=E.filter(e=>e.ahj&&e.ahj.k==='py').length;out.pyb=E.filter(e=>e.ahj&&e.ahj.k==='bul'&&(e.ahj.on==='payanda'||doc.entities.find(q=>q.id===e.ahj.p)&&doc.entities.find(q=>q.id===e.ahj.p).ahj.k==='py')).length;out.pay=E.filter(e=>e.ah&&e.ah.k==='pay').length;}
      for(const b of Bl){const L=P[0].ahj.lay;const v=okVol(b)*u3;out.vol.push(['bulon',b.ad,v,null]);break;}
      /* çakışma: her çift, kutu kesişirse OCC common */
      const S=E.filter(e=>e.t==='mesh'||e.t==='box').map(e=>({e,h:occShape(e),b:occBB(e)}));
      for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i].b,b=S[j].b;if(!a||!b)continue;
        if(a.z[1]<b.z[0]||b.z[1]<a.z[0]||a.P[2][0]<b.P[0][0]||b.P[2][0]<a.P[0][0]||a.P[2][1]<b.P[0][1]||b.P[2][1]<a.P[0][1])continue;out.pair++;
        try{const v=OK.getVolume(OK.common(S[i].h,S[j].h))*u3;if(v>1e-9)out.clash.push([S[i].e.ad,S[j].e.ad,v]);}catch(er){out.clash.push([S[i].e.ad,S[j].e.ad,'HATA']);}}
      return out;})()`);
    log(k+': '+r.n+' nesne ('+r.ms+' ms), kolon '+s.kol+', levha '+s.kb+', bulon '+s.bul+', çift '+s.pair+(s.lay?', M'+s.lay.d+' '+s.lay.opt+' zb '+s.lay.zb+' sb '+s.lay.sb+' ek '+s.lay.ek:' YERLEŞİM YOK'));
    ok(s.kb===s.kol,'her kolonda levha ('+s.kb+'/'+s.kol+')');const nf=s.py-s.pay;ok(s.bul===4*s.kb+2*s.ka+6*s.pay+2*nf+(s.ndb||0),'bulon sayısı ('+s.bul+')');if(s.nd)log('  makas düğüm levhası '+s.nd+', bulon '+s.ndb);ok(s.py>=s.pay+Math.ceil(s.pay/2)&&s.py<=2*s.pay,'payanda levhaları: her payanda üstte 1, kolonda ortak ya da tek ('+s.py+'/'+s.pay+')');ok(s.civ===s.nn,'çivi başı = delik ('+s.civ+')');log('  gönye '+s.kg+' ('+s.kgj+' birleşim), çivi '+s.civ+', payanda levhası '+s.py);ok(s.ka===s.kol&&s.ank===4*s.ka&&s.tem===s.ka,'her kolonda ayak, 4 ankraj, temel ('+s.ka+'/'+s.ank+'/'+s.tem+')');
    let mx=0;for(const [t,ad,v,f] of s.vol)if(f!=null){const e=Math.abs(v-f)/f;mx=Math.max(mx,e);if(e>1e-6)ok(false,t+' '+ad+' hacim '+v+' ≠ '+f);}
    log('  hacim en büyük bağıl fark '+mx.toExponential(2));ok(!s.clash.length,'çakışma yok '+JSON.stringify(s.clash.slice(0,6)));
  }
  if(cfg.kgc!==0){const g=ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='kg'&&e.ahj.lay);if(!p)return null;const j=p.ahj,r=ahKgCalc({mal:j.mal,sn:j.sn,lay:j.lay,f:{Fz:1,N:1,dep:1,D:2,nem:'az',sN:'kalici',sF:'anlik'}});return {rk:ahMat(j.mal==='gl'?'lamine':j.mal,j.sn).rk,lay:j.lay,rows:r.err?[]:r.rows.filter(x=>!x.h).map(x=>[x.k,x.v,x.ok,x.d]),err:r.err,uy:r.uy,D:r.D};})()`);
    if(g){const L=g.lay,d=L.d,fu=600,My=.3*fu*Math.pow(d,2.6),fh=.082*g.rk*Math.pow(d,-.3),t1=L.Ln-L.t,Fv=Math.min(.4*fh*t1*d,1.15*Math.sqrt(2*My*fh*d)),Rd=L.nbr*Math.min(L.nP,L.nB)*Fv*1*1.1/1.3/1000;
      const rz=g.rows.find(x=>/Kalkma Fz|Uplift Fz/.test(x[0]));log('gönye ('+L.typ+'): Fv '+Fv.toFixed(1)+' N, Rd '+Rd.toFixed(3)+' kN; kart '+(rz&&rz[1])+' beklenen '+(1/Rd).toFixed(5)+' D '+g.D+(g.err?' HATA '+g.err:''));
      ok(rz&&Math.abs(rz[1]-1/Rd)<1e-9&&g.D===1,'gönye kalkma elle aynı, sünek (D = 1)');ok(!g.rows.some(x=>x[1]!=null&&!isFinite(x[1])),'gönye NaN yok');
      log('gönye kartı: yetersiz '+JSON.stringify(g.rows.filter(x=>x[2]===false).map(x=>x[0])));if(cfg.v)for(const x of g.rows)log('  '+x[0]+' | '+(x[1]!=null?(+x[1]).toFixed(3):'')+' | '+x[3]);}
    const y=ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='py'&&e.ahj.lay);if(!p)return null;const j=p.ahj,r=ahPyCalc({mal:j.mal,sn:j.sn,lay:j.lay,f:{S:1,dep:0,D:2,nem:'az',sF:'anlik'}});return {rk:ahMat(j.mal==='gl'?'lamine':j.mal,j.sn).rk,lay:j.lay,rows:r.err?[]:r.rows.filter(x=>!x.h).map(x=>[x.k,x.v,x.ok,x.d]),err:r.err};})()`);
    if(y){const L=y.lay,d=L.d,fu=400,My=.3*fu*Math.pow(d,2.6),fh0=.082*(1-.01*d)*y.rk,t1=L.t1b,md=Math.min(fh0*t1*d,fh0*t1*d*(Math.sqrt(2+4*My/(fh0*d*t1*t1))-1),2.3*Math.sqrt(My*fh0*d)),ne=Math.min(2,Math.pow(2,.9)*Math.pow(L.a1b/(13*d),.25)),Rd=1.1*2*ne*md/1.3/1000;
      const rb=y.rows.find(x=>/Payanda bulonları|Brace bolts/.test(x[0]));log('payanda: Rd '+Rd.toFixed(3)+' kN, kart '+(rb&&rb[1])+' beklenen '+(1/Rd).toFixed(5)+(y.err?' HATA '+y.err:''));
      ok(rb&&Math.abs(rb[1]-1/Rd)<1e-9,'payanda bulonları elle aynı');ok(!y.rows.some(x=>x[1]!=null&&!isFinite(x[1])),'payanda NaN yok');
      log('payanda kartı: yetersiz '+JSON.stringify(y.rows.filter(x=>x[2]===false).map(x=>x[0])));if(cfg.v)for(const x of y.rows)log('  '+x[0]+' | '+(x[1]!=null?(+x[1]).toFixed(3):'')+' | '+x[3]);}}
  if(cfg.noCalc){log(bad?'KALDI '+bad:'TAMAM');return;}
  /* hesap kartı: el hesabı */
  const h=ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='kb');if(!p)return null;const j=p.ahj;const r=ahKbCalc({mal:j.mal,sn:j.sn,lay:j.lay,end:j.end,ov:j.ov,l1:j.l1,f:{N:10,Fz:5,Fa:3,Fp:1,dep:1,D:2,nem:'az',sN:'kalici',sF:'anlik'}});return {rk:ahMat(j.mal==='gl'?'lamine':j.mal,j.sn).rk,lay:j.lay,mal:j.mal,sn:j.sn,rows:r.rows.filter(x=>!x.h).map(x=>[x.k,x.v,x.ok,x.d]),sun:r.sun,D:r.D,uy:r.uy};})()`);
  if(!h){log('levha yok');bad++;}else{const L=h.lay,d=L.d,rk=h.rk,fu=400,My=.3*fu*Math.pow(d,2.6),fh0=.082*(1-.01*d)*rk,k90=1.35+.015*d,fh90=fh0/k90,t1=L.t1b;
    const md=fh=>Math.min(fh*t1*d,fh*t1*d*(Math.sqrt(2+4*My/(fh*d*t1*t1))-1),2.3*Math.sqrt(My*fh*d));
    const Rd90=1*1.1*2*2*md(fh90)/1.3/1000,F90=14*L.bb*Math.sqrt(L.zb/(1-L.zb/L.hb)),Rs=1.1/1.3*F90/1000;
    const row=re=>h.rows.find(x=>re.test(x[0]));const rz=row(/Kalkma Fz — kiriş|Uplift Fz — beam/),rs=row(/yarılması|splitting/);
    log('el: kiriş bulonları Rd '+Rd90.toFixed(3)+' kN; kart oranı '+(rz&&rz[1])+' → beklenen '+(10/Rd90).toFixed(4)+' (Fz 5 × D 2)');
    ok(rz&&Math.abs(rz[1]-10/Rd90)<1e-6,'kalkma kiriş bulonları elle aynı');ok(rs&&Math.abs(rs[1]-10/Rs)<1e-6,'yarılma elle aynı ('+(10/Rs).toFixed(4)+')');
    ok(h.sun===false&&h.D===2,'sünek değil (t1 < 10d) → D = 2 uygulandı');
    const nan=h.rows.filter(x=>x[1]!=null&&!isFinite(x[1]));ok(!nan.length,'NaN yok');
    log('kart: '+h.rows.length+' satır, yetersiz: '+JSON.stringify(h.rows.filter(x=>x[2]===false).map(x=>x[0])));
    if(cfg.v)for(const x of h.rows)log('  '+x[0]+' | '+(x[1]!=null?(+x[1]).toFixed(3):'')+' | '+x[3]);}
  {const r=ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='ka');if(!p)return null;const j=p.ahj,r=ahKaCalc({mal:j.mal,sn:j.sn,lay:j.lay,f:{N:20,Fz:5,Fa:2,Fp:1,dep:0,nem:'az',sN:'kalici',sF:'anlik'}});return {lay:j.lay,rows:r.rows.filter(x=>!x.h).map(x=>[x.k,x.v,x.ok,x.d]),uy:r.uy};})()`);
    if(!r){bad++;log('ayak yok');}else{const L=r.lay,tp=L.tp,Ag=tp*(L.webLc+L.Cb-tp),h0=L.hs-L.tf-L.tb,I=Math.min(tp*L.webLc**3/12+(L.Cb-tp)*tp**3/12,tp*L.Cb**3/12+(L.webLc-tp)*tp**3/12),i=Math.sqrt(I/Ag),Fe=Math.PI**2*2e5/(2*h0/i)**2,Fcr=235/Fe<=2.25?Math.pow(.658,235/Fe)*235:.877*Fe,Pc=.9*Fcr*Ag/1e3;
      const rc=r.rows.find(x=>/Artı gövde basınç|Cruciform compression/.test(x[0]));ok(rc&&Math.abs(rc[1]-20/Pc)<1e-9,'artı gövde basıncı elle ('+(20/Pc).toFixed(4)+')');
      const T=5/4+Math.max(2*L.hs/(4*L.as),1*L.hs/(4*L.at)),Ab=Math.PI*L.ad**2/4,V=Math.hypot(2,1)/4,frv=V*1e3/Ab,F2=Math.min(300,1.3*300-300/(.75*180)*frv),Rt=.75*F2*Ab/1e3,ra=r.rows.find(x=>/Ankraj çekme|Anchor tension/.test(x[0]));ok(ra&&Math.abs(ra[1]-T/Rt)<1e-9,'ankraj çekmesi elle ('+(T/Rt).toFixed(4)+')');
      const nan=r.rows.filter(x=>x[1]!=null&&!isFinite(x[1]));ok(!nan.length,'ayak NaN yok');log('ayak kartı: '+r.rows.length+' satır, yetersiz: '+JSON.stringify(r.rows.filter(x=>x[2]===false).map(x=>x[0])));if(cfg.v)for(const x of r.rows)log('  '+x[0]+' | '+(x[1]!=null?(+x[1]).toFixed(3):'')+' | '+x[3]);}}
  log('hatalar: '+JSON.stringify(errs));log(bad?'KALDI '+bad:'TAMAM');}
