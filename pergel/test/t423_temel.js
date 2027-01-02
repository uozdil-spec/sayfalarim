/* t423: tekil temel — rijit tabanda çekme almayan doğrusal basınç (tek ve iki eksenli), konsol momenti/kesmesi, zımbalama tepkisi; sayısal tümlevle bağımsız */
async function T(ev,log,W){let nOk=0,nNo=0;const ok=(c,t)=>{if(c)nOk++;else{nNo++;log('✗ '+t);}},es=(a,b,t,tol=1e-9)=>ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),t+' '+a+' ≠ '+b),J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  /* tam basınç: q = N/A (1 ± 6ex/B ± 6ey/L) */let p=J('temPress(900,2,3,.1,.2)');es(p.qmax,150*(1+.3+.4),'tam basınç köşe');es(p.qB[1],150*(1-.3+.4),'tam basınç kenar');es(p.qmin,150*.3,'tam basınç en küçük');
  /* tek eksen ayrılma: üçgen, qmax = 2N/(3L(B/2 − e)); etkin alan N/((B − 2e)L) */p=J('temPress(1000,2,2,.5,0)');es(p.qB[0],2000/(3*2*.5),'üçgen uç');es(p.qmax,500,'etkin alan');
  {/* konsol momenti: kolon 40 cm, a = 0,80 m; üçgen basınç elle */const q=p.qB[0],s=q/1.5,a=.8,c=J(`temCons(${a},${p.qB[0]},${p.qB[1]},2)`);es(c.M,q*a*a/2-s*a*a*a/6,'konsol M');es(c.V,q*a-s*a*a/2,'konsol V');log('e = B/4 konsol momenti '+c.M.toFixed(2)+' kNm/m · eski yol '+(500*a*a/2-500*a*a*a/12).toFixed(2)+' (%'+(100*(1-(500*a*a/2-500*a*a*a/12)/c.M)).toFixed(1)+' düşük)');}
  /* kesim uzunluğu konsoldan kısa */{const c=J('temCons(1.5,400,-200,2)');es(c.V,400*(4/3)/2,'kısa üçgen V');es(c.M,400*(4/3)/2*(1.5-4/9),'kısa üçgen M');}
  /* iki eksen ayrılma: 400×400 göz tümlevi */let mx=0;for(const [N,B,L,ex,ey] of [[1000,2,3,.6,.9],[800,2.5,2,.5,.4],[500,1.5,1.5,.6,.1],[1200,3,2,.2,.75],[700,2,2,.9,.9]]){const r=J(`rigBas(${N},${B},${L},${ex},${ey})`),n=400;let S=[0,0,0];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=-B/2+B*(i+.5)/n,y=-L/2+L*(j+.5)/n,q=Math.max(0,r.c+r.gx*x+r.gy*y)*B*L/n/n;S[0]+=q;S[1]+=q*x;S[2]+=q*y;}mx=Math.max(mx,Math.abs(S[0]/N-1),Math.abs(S[1]/N-ex)/B,Math.abs(S[2]/N-ey)/L);}
  log('iki eksenli ayrılma dengesi, göz tümlevi farkı '+mx.toExponential(1));ok(mx<2e-4,'iki eksen denge '+mx);
  ok(J('temPress(100,2,2,1.1,0)').fail===true,'bileşke taban dışında');
  /* çekirdek sınırında süreklilik */{const a=J('temPress(1000,2,2,.33333,0)').qB[0],b=J('temPress(1000,2,2,.33334,0)').qB[0];ok(Math.abs(a-b)<.1,'süreklilik '+a+' '+b);}
  log((nNo?'KALDI ':'TAMAM ')+nOk+'/'+(nOk+nNo));}
