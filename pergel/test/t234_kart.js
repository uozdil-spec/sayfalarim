// t234_kart: TBDY Bölüm 9 deprem denetimi kartı arayüz denemesi (jsdom).
// Kurulum: cd /home/user/work/jd && npm i jsdom@24 ; çalıştır: NODE_PATH=/home/user/work/jd/node_modules node t234_kart.js
// Kart kodu ../index.html içinden (const STLD … function showYigma) okunur.
const fs=require('fs'),path=require('path');
const H=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=H.slice(H.indexOf('const STLD={'),H.indexOf('function showYigma('));
const PRE="const $=s=>document.querySelector(s);\nconst el=(tag,props,html)=>{const e=document.createElement(tag);if(props)Object.assign(e,props);if(html!=null)e.innerHTML=html;return e;};\nconst esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));\nconst S={lang:'tr'},TRE=(a,b)=>S.lang==='tr'?a:b,fmt=n=>{if(!isFinite(n))return '–';const r=Math.round(n*1e4)/1e4;return (Object.is(r,-0)?0:r).toString();};let doc={entities:[]};\n";
const tmp=path.join(require('os').tmpdir(),'t234lib.js');
fs.writeFileSync(tmp,PRE+src+"\nmodule.exports={stl9Card,S,setDoc:d=>{doc=d;}};");
const {JSDOM}=require('jsdom');const dom=new JSDOM('<!doctype html><body></body>');global.document=dom.window.document;global.window=dom.window;
const L=require(tmp);let bad=0;const t=(n,c)=>{console.log((c?'GEÇTİ ':'KALDI ')+n);if(!c)bad++;};
const beam={stl:{k:'kiris',n:'IPE 400',len:6}},col={stl:{k:'kolon',n:'HE 300 B',len:3}},br={stl:{k:'capraz',n:'Boru 168.3x8',len:4.5}},pur={stl:{k:'asik',n:'IPE 160',len:5}};
L.setDoc({entities:[col,beam,br,pur]});
const w=L.stl9Card(col);document.body.append(w);
t('kolon kartı tablo',w.querySelector('table')&&w.textContent.includes('9.3.2'));
t('kiriş profili otomatik IPE 400',col.stl.t9.kb==='IPE 400');
t('aşık için kart yok',L.stl9Card(pur)===null);
const selBy=(w,lab)=>[...w.querySelectorAll('label')].find(l=>l.textContent.startsWith(lab)).querySelector('select,input');
let s=selBy(w,'Sistem');s.value='C12';s.dispatchEvent(new window.Event('change'));
t('C12 seçilince alt sistem kutusu',!!selBy(w,'Eleman hangi'));
const a=selBy(w,'Eleman hangi');a.value='dcc';a.dispatchEvent(new window.Event('change'));
const r=selBy(w,'Görevi');t('DÇÇ görevlerinde bağ kirişi',[...r.options].some(o=>o.value==='bag'));
r.value='bag';r.dispatchEvent(new window.Event('change'));const e=selBy(w,'bağ kirişi boyu');e.value='1';e.dispatchEvent(new window.Event('change'));
t('bağ kirişi sonucu',w.textContent.includes('Vn = min(Vp; 2Mp/e)'));
t('C11 geri: MAÇ',(()=>{s=selBy(w,'Sistem');s.value='C11';s.dispatchEvent(new window.Event('change'));return col.stl.t9.alt==='mac'&&col.stl.t9.rol==='kolon';})());
const wb=L.stl9Card(br);t('çapraz kartı C13 ile açılır',br.stl.t9.sys==='C13'&&br.stl.t9.rol==='capraz');
br.stl.t9.sys='C11';L.stl9Card(br);t('C11 de çapraz yok → kolon',br.stl.t9.rol==='kolon');br.stl.t9.sys='C13';const wb2=L.stl9Card(br);t('C13 çapraz görevi',br.stl.t9.rol==='capraz'&&wb2.textContent.includes('Fcre'));
L.S.lang='en';const we=L.stl9Card(beam);t('EN dil',we.textContent.includes('Source: TBDY 2018'));
t('datalist bir kez',document.querySelectorAll('#stl9DL').length===1&&document.querySelectorAll('#stl9DL option').length>50);
console.log(bad?'KALDI '+bad:'TÜMÜ GEÇTİ');process.exit(bad?1:0);
