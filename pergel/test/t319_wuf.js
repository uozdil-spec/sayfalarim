/* AISC 358-22 Bölüm 8 WUF-W satırları: TR + EN, NaN/undefined yok, hata kaydı boş, kart girdileri */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const B=`{sys:'C11',alt:'mac',rol:'kiris',yon:'ydkt',kl:'S275',ur:'erw',P:0,P2:0,Lb:1.5,kb:'',kbk:'',nb:2,ust:'',Vd:60,ln:6,lh:0,bc:'cjp',Hort:3,pz:'a',tdp:0,M1:0,M2:0,K:1,L:0,tip:'x',U:1,dA:0,e:0,Vu:0,VE:0,Lbay:0,nl:'tek',kol:0,di:0,hi:3,I:1,Asc:0,Fysc:0,w:0,be:0,dn:0,dcl:300,kt:'I',tp:10,hp:250,bp:0,gb:0,pf:0,pb:0,hst:0,ts:0,kpn:'',kkl:'',kus:'ara',tcp:0,ra:0,rb:0,rc:0,le:40,leb:40,bk:'10.9',lk:'S355',dbt:24,nbt:8,s1:60,sb:80,tfl:0,hp:250,n:'IPE 400'}`;
  for(const lg of ['tr','en'])log(lg+': '+ev(`(()=>{const L0=S.lang;S.lang='${lg}';const out=[];
    for(const x of [{},{tp:0},{n:'IPE 600',tp:12,hp:380,ln:8},{kpn:'HE 300 B'},{kpn:'HE 240 A',kus:'ust'}]){
      const r=stl9(Object.assign(${B},x));if(r.err){out.push('err '+r.err);continue;}
      const txt=JSON.stringify(r.rows)+JSON.stringify(r.uy);const a=r.rows.filter(q=>/8\\.6|8\\.3|8\\.5|13\\.1[5-9]|13\\.20/.test((q.h||'')+(q.k||''))).length;
      out.push('satır '+r.rows.length+' wuf '+a+' EKSİK '+/EKSİK/.test(txt)+' NaN '+/NaN|undefined/.test(txt)+' Mf '+((r.rows.find(q=>/^Mf = Mpr/.test(q.k||''))||{}).v));}
    S.lang=L0;return out.join(' | ');})()`));
  log('kart: '+ev(`(()=>{const e={stl:{k:'kiris',n:'IPE 400',t9:Object.assign(${B})}};const c=stl9Card(e);if(!c)return 'kart yok';const t=(c.textContent||'');return 'kart '+(t.includes('Bölüm 8')||t.includes('Ch. 8')?'358-8 var':'358-8 yok')+' girdi '+c.querySelectorAll('input').length;})()`));
  log('hatalar: '+JSON.stringify(errs));}
