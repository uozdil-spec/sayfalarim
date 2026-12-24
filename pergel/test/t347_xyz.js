/* koordinat adları (24.12.2026, Uğur 'X Y Z olsun'): varsayılan X, Y, Z; Birimler penceresinden harita düzeni (Y, X) seçilebilir; yalnız adlar değişir, sayılar aynı kalır */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  let ok=0,bad=0;const chk=(n,c,x)=>{if(c)ok++;else{bad++;log('YETMEDİ '+n+' '+(x||''));}};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());closeModal(false);})()`);
  const st=`[...document.querySelectorAll('#status .cell b')].slice(0,3).map(b=>b.textContent).join(',')`;
  log('durum çubuğu: '+ev(`(uiStatus(),${st})`));chk('X,Y,Z',ev(`(uiStatus(),${st})`)==='X,Y,Z');
  chk('eski dosyadaki geo:true yok sayılır',ev(`(()=>{doc.geo=true;const r=AX(0)+AX(1);delete doc.geo;return r;})()`)==='XY');
  const pr=ev(`(()=>{pushUndo();const e={t:'point',p:[12.5,7.25,3],l:doc.active,id:doc.nextId++};doc.entities.push(e);rebuildAll();sel.clear();sel.add(e.id);selChanged();uiProps();return [...document.querySelectorAll('#props label')].map(l=>l.textContent.trim()).filter(t=>/^[XYZ]( |$)/.test(t)).slice(0,3).join(' | ');})()`);
  log('Özellikler: '+pr);chk('Özellikler X önce',/^X/.test(pr)&&/\| Y/.test(pr));
  const pb=ev(`(()=>{setTool('point');const r=[...document.querySelectorAll('#ptBox label')].map(l=>l.textContent).join(' | ');setTool(null);return r;})()`);log('nokta kutusu: '+pb);
  ev(`applyUnits(doc.units,'keep',doc.dimUnit||'',2,false,true)`);const m=ev(st);log('harita seçimi: '+m);chk('harita Y,X,Z',m==='Y,X,Z'&&ev('doc.axYX===true'));
  ev(`window.__s=snapshot();applyUnits(doc.units,'keep','',2,false,false)`);chk('AutoCAD düzenine dönüş',ev(st)==='X,Y,Z'&&ev(`!('axYX' in doc)`));
  ev(`(restore(window.__s),uiStatus())`);chk('geri al seçimi korur',ev(st)==='Y,X,Z');
  ev(`applyUnits(doc.units,'keep','',2,false,false)`);
  chk('sayılar değişmedi',ev(`JSON.stringify(doc.entities.find(e=>e.t==='point').p)`)==='[12.5,7.25,3]');
  chk('Birimler penceresi varsayılan AutoCAD',ev(`(()=>{showUnits();const v=document.querySelector('#uGeo').value;closeModal(false);return v;})()`)==='0');
  chk('kaydet-aç X,Y',ev(`(()=>{const j=JSON.parse(JSON.stringify(doc));loadDoc(j);closeModal(false);uiStatus();return ${st};})()`)==='X,Y,Z');
  chk('hata yok',!errs.length,errs.join(' / '));
  log((bad?'KALDI ':'TAMAM ')+ok+'/'+(ok+bad));
}
