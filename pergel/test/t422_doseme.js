/* t422: döşeme momentleri (TS 500 11.2.2 tek doğrultulu, 11.4.3 + Çizelge 11.1 iki doğrultulu) elle; donatı As bağımsız kapalı çözümle */
async function T(ev,log,W){let nOk=0,nNo=0;const ok=(c,t)=>{if(c)nOk++;else{nNo++;log('✗ '+t);}},es=(a,b,t,tol=1e-9)=>ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),t+' '+a+' ≠ '+b);
  /* plan: genişlik dizisi X (cm), Y boyu; her göz bir döşeme, h 15 cm */
  const run=(X,Y,tip,h)=>JSON.parse(ev(`JSON.stringify((()=>{const sv=doc.entities,X=${JSON.stringify(X)},Y=${JSON.stringify(Y)};doc.entities=[];let id=9e6;for(let j=0;j+1<Y.length;j++)for(let i=0;i+1<X.length;i++)doc.entities.push({id:id++,t:'extrude',kat:1,ad:'D'+(i+1)+(j+1),st:{k:'doseme',tip:'${tip||'kirisli'}',b:${h||15},bc:'C30',sc:'B420C',P:[[X[i],Y[j]],[X[i+1],Y[j]],[X[i+1],Y[j+1]],[X[i],Y[j+1]]]}});
    try{const L=${tip?'rcAllRib':'rcAllSlab'}({},null,Object.assign({},RCDEF));return L.map(r=>({ad:r.ad,cs:r.case,lsn:r.lsn,ln:r.ln,pd:r.pd,wr:r.wr,M:r.M,Mp:r.Mp,Mn:r.Mn,ed:r.edges.map(x=>({c:x.cont,l:x.isLong,M:x.M})),sb:r.shortBot&&{As:r.shortBot.As,req:r.shortBot.req,d:r.shortBot.d},w:r.w}));}finally{doc.entities=sv;}})())`));
  /* üç açıklık 3 m × 8 m: tek doğrultulu; ln = 3,00 − 0,25 */
  let L=run([0,300,600,900],[0,800]),g=Object.fromEntries(L.map(r=>[r.ad,r])),p=g.D11.pd,l2=2.75**2;
  log('üç açıklık: '+L.map(r=>r.ad+' '+r.cs+' açıklık '+r.M.Msp.toFixed(3)+' mesnet '+r.M.Msn.toFixed(3)).join(' · '));
  es(g.D11.M.Msp,p*l2/11,'kenar açıklık /11');es(g.D21.M.Msp,p*l2/15,'iç açıklık /15');es(g.D11.M.Msn,p*l2/9,'ilk iç mesnet /9');es(g.D21.M.Msn,p*l2/10,'iç mesnet /10');
  for(const r of L)for(const x of r.ed)if(x.c&&x.l)es(x.M,p*l2/9,'ortak mesnette büyük moment '+r.ad);
  /* iki açıklık */L=run([0,300,600],[0,800]);log('iki açıklık: '+L.map(r=>r.M.Msn.toFixed(3)).join(' · ')+' · p l²/8 = '+(p*l2/8).toFixed(3));for(const r of L){es(r.M.Msn,p*l2/8,'iki açıklık /8');es(r.M.Msp,p*l2/11,'iki açıklık /11');}
  /* dört açıklık: ikinci mesnet /9, orta mesnet /10 */L=run([0,300,600,900,1200],[0,800]);g=Object.fromEntries(L.map(r=>[r.ad,r]));es(Math.min(...g.D21.ed.filter(x=>x.c&&x.l).map(x=>x.M)),p*l2/10,'orta mesnet /10');
  /* farklı açıklık: 2 m / 3 m → uyarı */L=run([0,200,500],[0,800]);ok(L.every(r=>r.w.some(x=>/0,80|0.80/.test(x))),'açıklık oranı < 0,8 uyarısı');
  /* asmolen: 2 açıklık /8, 3 açıklık /9 ve /10 */L=run([0,500,1000],[0,1200],'asmolen',32);es(L[0].Mn,L[0].wr*L[0].ln**2/8,'asmolen iki açıklık /8');L=run([0,500,1000,1500],[0,1200],'asmolen',32);g=Object.fromEntries(L.map(r=>[r.ad,r]));es(g.D11.Mn,g.D11.wr*g.D11.ln**2/9,'asmolen ilk iç mesnet /9');es(g.D21.Mn,g.D21.wr*g.D21.ln**2/10,'asmolen iç mesnet /10');
  /* iki doğrultulu 3×3 göz, 4 m × 5 m (oran 1,25): Çizelge 11.1 katsayıları (1,2 ile 1,3 arası doğrusal) */L=run([0,400,800,1200],[0,500,1000,1500]);g=Object.fromEntries(L.map(r=>[r.ad,r]));const a=3.75**2,m=(x,y)=>(x+y)/2;
  log('iki doğrultulu: köşe '+g.D11.cs+', kenar '+g.D21.cs+'/'+g.D12.cs+', iç '+g.D22.cs);
  es(g.D22.M.Msn,m(.045,.050)*g.D22.pd*a,'iç göz mesnet');es(g.D22.M.Msp,m(.034,.038)*p*a*(g.D22.pd/p),'iç göz açıklık');es(g.D22.M.Mln,.033*g.D22.pd*a,'iç göz uzun mesnet');es(g.D22.M.Mlp,.025*g.D22.pd*a,'iç göz uzun açıklık');
  es(g.D11.M.Msn,m(.062,.066)*g.D11.pd*a,'köşe göz mesnet');es(g.D11.M.Msp,m(.047,.050)*g.D11.pd*a,'köşe göz açıklık');es(g.D21.M.Msn,m(.053,.057)*g.D21.pd*a,'kenar göz mesnet');
  /* As: M = As·fyd·(d − a/2), a = As·fyd/(0,85fcd·b) kapalı çözüm; en az 0,002·b·h */for(const r of L){const fyd=420/1.15,fcd=20,q=.85*fcd*1000,d=r.sb.d,As=q*(d-Math.sqrt(d*d-2*r.M.Msp*1e6/q))/fyd;es(r.sb.req,Math.max(As,.002*1000*150),'As '+r.ad,1e-6);ok(r.sb.As>=r.sb.req-1e-6,'konan As '+r.ad);}
  log((nNo?'KALDI ':'TAMAM ')+nOk+'/'+(nOk+nNo));}
