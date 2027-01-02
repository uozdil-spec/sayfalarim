/* t435: çelik kartındaki kayıtlı kuvvetlerin uyarısı (yok / eski sürüm / fark / analizden al) + 390 px ve İngilizce taşma; kendi küçük çerçevesi */
async function T(ev,log,W){let n=0,ok=0;const t=(ad,v)=>{n++;if(v)ok++;else log('✗ '+ad);},wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{S.lang='tr';try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());S.ws='gen';wsSet('ins');const K=bldDoc().k[0],I=Object.keys(typeof STL_LIB==='object'?STL_LIB:{}).length;
    window.__k={id:'zz1',t:'mesh',ad:'SK1',kat:K.id,layer:0,stl:{k:'kolon',n:'HE 300 B',ck:{P:-500,Mx:60,My:0,Vx:20,Vy:0}}};})()`);
  let q=ev('stCkState(__k)');t('eski sürüm → uyarı',q&&q.k==='surum');ev('__k.stl.ck.an=2');q=ev('stCkState(__k)');t('analiz yok',q&&q.k==='yok');ev('__k.stl.ck={P:0,Mx:0,My:0,Vx:0,Vy:0}');t('boş kuvvet → uyarı yok',!ev('stCkState(__k)'));
  ev('__k.stl.ck={P:-500,Mx:60}');ev(`RESV={R:{},stale:true}`);ev('__k.stl.ck.an=2');q=ev('stCkState(__k)');t('model değişti',q&&q.k==='eski');
  ev(`RESV={R:{},stale:false};RESV._stR=RESV.R;RESV._st=new Map([[__k,{b:{t:{P:-620,M3:75,M2:0},vt:{V2:25,V3:0}}}]])`);q=ev('stCkState(__k)');t('fark',q&&q.k==='fark'&&/620/.test(q.t));
  ev('__k.stl.ck={P:-620,Mx:75,My:0,Vx:25,Vy:0,an:2}');t('aynı → uyarı yok',!ev('stCkState(__k)'));
  ev('__k.stl.ck={P:-500,Mx:60}');for(const lg of ['tr','en']){ev(`S.lang='${lg}'`);const r=JSON.parse(ev(`JSON.stringify((()=>{const d=stCkNote(__k);d.style.width='230px';document.body.appendChild(d);const o={t:d.textContent,o:d.scrollWidth-d.clientWidth,b:d.querySelector('button').getBoundingClientRect().width};d.remove();return o;})())`));t(lg+' metin ve sığma '+JSON.stringify(r),r.o<=0&&r.b<=230&&(lg==='tr'?/Son analizden al/:/Take from last/).test(r.t));}
  ev(`S.lang='tr';RESV=null;closeModal(false)`);log((ok===n?'TAMAM ':'KALDI ')+ok+'/'+n);}
