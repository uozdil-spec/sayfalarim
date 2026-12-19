/* 5b-2b: ince dolgu (< 6 mm) ve dolgusuz köşe kaynaklı ek: 3B hacim formülle, hesap satırları */
async function T(ev,log0,W){const log=log0;const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  for(const [nL,nU] of [['HE 220 B','HE 220 A'],['HE 220 B','HE 220 B'],['HE 300 B','HE 260 B']])log(nL+' → '+nU+': '+ev(`(()=>{const o={ty:'kk',nL:'${nL}',nU:'${nU}',kl:'S275',cs:[{ci:0,P:400,M3:60,M2:5,V2:40,V3:5}],Dk:2,Hc:3500,tp:15,aw:5,awf:5,Lw:200,tpw:10,aww:4,Lww:150},G=stSpkGeoP(o),r=stSpkCalc(o),g=stSpkGeo(0,0,1.2,true,{o});
    const v=Math.abs(OK.getVolume(g.h))*um()**3*1e9,Y=YON_SPLK,g0=Y.g0,t=G.tfil>.1?G.tfil:0,tw=G.twfil>.2?G.twfil:0;let e=2*G.bp*o.tp*(2*g0+2*o.Lw)+(t?2*G.bfi*t*(g0+o.Lw+(G.big?Y.ext:0)):0)+2*G.hw*o.tpw*(2*g0+2*o.Lww)+(tw?2*G.hw*tw*(g0+o.Lww):0);
    e+=4*G.lg**2/2*o.Lw;e+=G.big?4*G.lg**2/2*o.Lw+4*G.lgf**2/2*G.Lwf:4*(G.lg+t)**2/2*o.Lw;e+=4*G.lw**2/2*o.Lww+4*(G.lw+tw)**2/2*o.Lww;
    const sol=OK.getSubShapes(g.h,'solid').length;return JSON.stringify({tfil:G.tfil,twfil:G.twfil,big:G.big,bp:G.bp,hw:G.hw,u:+r.u.toFixed(3),ok:r.ok,kati:sol,hacim:[+v.toFixed(1),+e.toFixed(1),+((v-e)/e*100).toFixed(5)+'%'],
      yabanci:r.rows.filter(x=>/YABANCI|FOREIGN/.test(x.k)).map(x=>String(x.k).slice(0,60)+' | '+String(x.d||'').slice(0,70)),bad:r.rows.filter(x=>x.ok===false).map(x=>String(x.k).slice(0,60))});})()`));
  log('hatalar: '+JSON.stringify(errs));log('BİTTİ');}
