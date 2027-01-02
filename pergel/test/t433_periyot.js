/* t433: ampirik periyot katsayısı Ct (TBDY 4.7.3.4 a, Denk 4.28) — elle hesapla */
async function T(ev,log,W){let n=0,ok=0;const t=(ad,a,b,e)=>{n++;if(Math.abs(a-b)<=(e||1e-12))ok++;else log('✗ '+ad+' '+a+' ≠ '+b);};
  const w=(k,l,tw,L,q)=>`(()=>{const J=[],F=[],SEC=new Map([['p',{t3:${l},t2:${tw}}]]);for(let i=0;i<${k};i++){J.push({x:i*5,y:0,z:0},{x:i*5,y:0,z:3},{x:i*5,y:0,z:6});F.push({k:'perde',sec:'p',i:3*i+1,j:3*i+2},{k:'perde',sec:'p',i:3*i+2,j:3*i+3});}return depCt('${q}',{J,F,SEC},${L},0);})()`;
  let r=ev(w(6,6,.3,12,'A13'));t('A13 At',r.At,6*1.8*(.2+.25));t('A13 Ct',r.Ct,.1/Math.sqrt(4.86));t('perde sayısı',r.n,6);
  r=ev(w(2,3,.25,12,'A13'));t('küçük At → 0,07',r.Ct,.07);
  r=ev(w(6,6,.3,6,'A32'));t('At ≤ ΣAw',r.At,10.8);t('A32 Ct',r.Ct,.1/Math.sqrt(10.8));
  t('A15 (çerçeve + perde) 0,07',ev(w(6,6,.3,12,'A15')).Ct,.07);t('A11 0,1',ev(w(0,6,.3,12,'A11')).Ct,.1);
  for(const k of ['C11','C13','C15','C32'])t(k+' çelik 0,08',ev(w(0,6,.3,12,k)).Ct,.08);t('çelik + betonarme perde 0,07',ev(w(2,6,.3,12,'C15')).Ct,.07);
  log((ok===n?'TAMAM ':'KALDI ')+ok+'/'+n);}
