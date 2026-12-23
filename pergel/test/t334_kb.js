/* t334: ahşap kolon başlığı (gizli T levha + bulon): her yapı türünde kurulum, çakışma (OCC ortak hacim), hacim formülle, hesap kartı el hesabıyla.
   kosu.html?s=t334_kb.js&c={"t":["gecme","ayni","ust","pergola","makas","pay"]} */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const cases={gecme:{tur:'portal',bag:'gecme'},ayni:{tur:'portal',bag:'ayni'},ust:{tur:'portal',bag:'ust'},pergola:{tur:'pergola'},makas:{tur:'makas'},pay:{tur:'portal',bag:'gecme',pay:.5},gl:{tur:'portal',bag:'gecme',mal:'gl',sn:'GL24h',kol:'14x28',kir:'12x24',tal:'10x20'}};
  let bad=0;const ok=(c,m)=>{if(!c){bad++;log('  ✗ '+m);}else if(cfg.v)log('  ✓ '+m);};
  for(const k of (cfg.t||Object.keys(cases))){
    ev(`(()=>{doc.entities.length=0;rebuildAll();})()`);
    const r=ev(`(()=>{const c=Object.assign({},YON_AH.sab,{L:6,W:4},${JSON.stringify(cases[k])});const t0=Date.now();const n=ahBuild(c);return {n,ms:Date.now()-t0};})()`);
    const s=ev(`(()=>{const u=um(),u3=u*u*u,E=doc.entities,P=E.filter(e=>e.ahj&&e.ahj.k==='kb'),Bl=E.filter(e=>e.ahj&&e.ahj.k==='bul'),C=E.filter(e=>e.ah&&e.ah.k==='kolon');
      const out={n:E.length,kb:P.length,bul:Bl.length,kol:C.length,lay:P[0]&&P[0].ahj.lay,vol:[],clash:[],pair:0};
      for(const p of P){const L=p.ahj.lay,mm=1e-9,v=okVol(p)*u3,f=(L.Ca*L.Cb*L.tf+L.tp*(L.webLc*L.webBot+L.webLb*L.webTop)-4*Math.PI*(L.dp/2)**2*L.tp)*mm;out.vol.push(['levha',p.ad,v,f]);}
      for(const c of C){const p=P.find(q=>q.ahj.col===c.id);if(!p)continue;const L=p.ahj.lay,mm=1e-9,v=okVol(c)*u3,len=c.ah.len*1000,f=(c.ah.b*10*c.ah.h*10*len-L.sl*(L.webLc+2)*(L.webBot+2)-2*Math.PI*(L.dh/2)**2*(L.Cb-L.sl))*mm;out.vol.push(['kolon',c.ad,v,f]);}
      for(const b of Bl){const L=P[0].ahj.lay;const v=okVol(b)*u3;out.vol.push(['bulon',b.ad,v,null]);break;}
      /* çakışma: her çift, kutu kesişirse OCC common */
      const S=E.filter(e=>e.t==='mesh'||e.t==='box').map(e=>({e,h:occShape(e),b:occBB(e)}));
      for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i].b,b=S[j].b;if(!a||!b)continue;
        if(a.z[1]<b.z[0]||b.z[1]<a.z[0]||a.P[2][0]<b.P[0][0]||b.P[2][0]<a.P[0][0]||a.P[2][1]<b.P[0][1]||b.P[2][1]<a.P[0][1])continue;out.pair++;
        try{const v=OK.getVolume(OK.common(S[i].h,S[j].h))*u3;if(v>1e-9)out.clash.push([S[i].e.ad,S[j].e.ad,v]);}catch(er){out.clash.push([S[i].e.ad,S[j].e.ad,'HATA']);}}
      return out;})()`);
    log(k+': '+r.n+' nesne ('+r.ms+' ms), kolon '+s.kol+', levha '+s.kb+', bulon '+s.bul+', çift '+s.pair+(s.lay?', M'+s.lay.d+' '+s.lay.opt+' zb '+s.lay.zb+' sb '+s.lay.sb+' ek '+s.lay.ek:' YERLEŞİM YOK'));
    ok(s.kb===s.kol,'her kolonda levha ('+s.kb+'/'+s.kol+')');ok(s.bul===4*s.kb,'levha başına 4 bulon');
    let mx=0;for(const [t,ad,v,f] of s.vol)if(f!=null){const e=Math.abs(v-f)/f;mx=Math.max(mx,e);if(e>1e-6)ok(false,t+' '+ad+' hacim '+v+' ≠ '+f);}
    log('  hacim en büyük bağıl fark '+mx.toExponential(2));ok(!s.clash.length,'çakışma yok '+JSON.stringify(s.clash.slice(0,6)));
  }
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
  log('hatalar: '+JSON.stringify(errs));log(bad?'KALDI '+bad:'TAMAM');}
