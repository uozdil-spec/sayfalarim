/* AISC 358-22 Bölüm 5 RBS satırları: TR + EN, NaN/undefined yok, hata kaydı boş, kart girdileri */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const B=`{sys:'C11',alt:'mac',rol:'kiris',yon:'ydkt',kl:'S275',ur:'erw',P:0,P2:0,Lb:1.5,kb:'',kbk:'',nb:2,ust:'',Vd:80,ln:6,lh:300,bc:'rbs',Hort:3,pz:'a',tdp:0,M1:0,M2:0,K:1,L:0,tip:'x',U:1,dA:0,e:0,Vu:0,VE:0,Lbay:0,nl:'tek',kol:0,di:0,hi:3,I:1,Asc:0,Fysc:0,w:0,be:0,dn:0,dcl:400,kt:'I',tp:0,bp:0,gb:0,pf:0,pb:0,hst:0,ts:0,kpn:'',kkl:'',kus:'ara',tcp:0,ra:0,rb:0,rc:0,bk:'8.8',lk:'S275',dbt:0,nbt:0,s1:0,sb:0,tfl:0,hp:0,n:'IPE 500'}`;
  for(const lg of ['tr','en'])log(lg+': '+ev(`(()=>{const L0=S.lang;S.lang='${lg}';const out=[];
    for(const x of [{ra:120,rb:375,rc:40},{},{n:'IPE 600',kl:'S355',ra:130,rb:480,rc:50,ln:8}]){
      const r=stl9(Object.assign(${B},x));if(r.err){out.push('err '+r.err);continue;}
      const txt=JSON.stringify(r.rows)+JSON.stringify(r.uy);const a=r.rows.filter(q=>/5\\.7|5\\.3|2\\.4-|2\\.5/.test((q.h||'')+(q.k||''))).length;
      out.push('satır '+r.rows.length+' 358-5 '+a+' NaN '+/NaN|undefined/.test(txt)+' örnek: '+((r.rows.find(q=>/ZRBS/.test(q.k||''))||{}).v));}
    S.lang=L0;return out.join(' | ');})()`));
  log('kart: '+ev(`(()=>{const e={stl:{k:'kiris',n:'IPE 500',t9:Object.assign(${B},{ra:120,rb:375,rc:40})}};const c=stl9Card(e);if(!c)return 'kart yok';const t=(c.textContent||'');return 'kart '+(t.includes('358')?'358 var':'358 yok')+' girdi '+c.querySelectorAll('input').length;})()`));
  log('hatalar: '+JSON.stringify(errs));}
