// t250_kart: Ek 9B birleşim tipi girdileri (stl9Card) arayüz denemesi (jsdom).
// Çalıştır: NODE_PATH=/home/user/work/jd/node_modules node t250_kart.js
const fs=require('fs'),path=require('path');
const H=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=H.slice(H.indexOf('const STLD={'),H.indexOf('function showYigma('));
const PRE="const $=s=>document.querySelector(s);\nconst el=(tag,props,html)=>{const e=document.createElement(tag);if(props)Object.assign(e,props);if(html!=null)e.innerHTML=html;return e;};\nconst esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));\nconst S={lang:'tr'},TRE=(a,b)=>S.lang==='tr'?a:b,fmt=n=>{if(!isFinite(n))return '–';const r=Math.round(n*1e4)/1e4;return (Object.is(r,-0)?0:r).toString();};let doc={entities:[]};\n";
const tmp=path.join(require('os').tmpdir(),'t250lib.js');
fs.writeFileSync(tmp,PRE+src+"\nmodule.exports={stl9Card,S,setDoc:d=>{doc=d;}};");
const {JSDOM}=require('jsdom');const dom=new JSDOM('<!doctype html><body></body>');global.document=dom.window.document;global.window=dom.window;
const L=require(tmp);let bad=0;const t=(n,c)=>{console.log((c?'GEÇTİ ':'KALDI ')+n);if(!c)bad++;};
/* eski kayıt: yeni alanlar yok, bc 'cjp' */
const beam={stl:{k:'kiris',n:'IPE 400',len:6,t9:{sys:'C11',alt:'mac',rol:'kiris',yon:'ydkt',kl:'S275',ur:'erw',P:0,Lb:1.5,Vd:50,ln:5.6,lh:0,bc:'cjp',kb:'',nb:2}}},col={stl:{k:'kolon',n:'HE 300 B',len:3}};
L.setDoc({entities:[col,beam]});
const lab=(w,s)=>[...w.querySelectorAll('label')].find(l=>l.textContent.startsWith(s));
const put=(w,s,v)=>{const x=lab(w,s).querySelector('select,input');x.value=v;x.dispatchEvent(new window.Event('change'));};
let w=L.stl9Card(beam);document.body.append(w);
t('eski kayda yeni alanlar eklendi',beam.stl.t9.lk==='S275'&&beam.stl.t9.bk==='8.8'&&beam.stl.t9.kt==='I'&&beam.stl.t9.dcl===0);
t('eski cjp seçili kalır',lab(w,'Birleşim (Ek 9B)').querySelector('select').value==='cjp');
t('cjp: kayma levhası girdileri',!!lab(w,'kayma levhası tp')&&!!lab(w,'kayma levhası hp')&&!lab(w,'ℓh mafsal'));
t('cjp: Tablo 9B.3 başlığı',w.textContent.includes('Tablo 9B.3'));
put(w,'kayma levhası tp','10');put(w,'kayma levhası hp','300');
t('cjp kaynak dayanımı 643,5 kN',w.textContent.includes('643.5 kN'));
put(w,'Birleşim (Ek 9B)','a4');
t('a4: alın levhası girdileri',!!lab(w,'alın levhası tp')&&!!lab(w,'bulonlar arası g')&&!lab(w,'pb')&&!lab(w,'rijitlik levhası hst'));
put(w,'alın levhası tp','25');put(w,'levha genişliği bp','200');put(w,'bulonlar arası g','110');put(w,'pf','50');put(w,'kolon yüksekliği dc','300');
t('a4: Tablo 9B.1 satırları',w.textContent.includes('Tablo 9B.1')&&w.textContent.includes('min(db/2, 3bbf)'));
t('a4: bulon çapı girdisi',!!lab(w,'bulon çapı'));put(w,'bulon çapı','24');
t('a4: YABANCI STANDART AISC karşılaştırması',w.textContent.includes('YABANCI STANDART: AISC Tasarım Kılavuzu 4')&&w.textContent.includes('yönetmelikte yok'));
put(w,'Birleşim (Ek 9B)','a8s');t('a8s: pb ve hst girdileri',!!lab(w,'pb')&&!!lab(w,'rijitlik levhası hst'));
put(w,'Birleşim (Ek 9B)','blp');t('blp: bulon girdileri',!!lab(w,'bir başlıkta bulon')&&!!lab(w,'bulon çapı')&&!!lab(w,'besleme levhası'));
put(w,'Birleşim (Ek 9B)','rbs');t('rbs: ℓh girdisi, levha kalitesi yok',!!lab(w,'ℓh mafsal')&&!lab(w,'levha kalitesi'));
put(w,'Birleşim (Ek 9B)','gen');t('gen: yalnız ℓh',!!lab(w,'ℓh mafsal')&&!lab(w,'kolon yüksekliği dc')&&w.textContent.includes('Ek 9B birleşim tipi seçilmedi'));
const wc=L.stl9Card(col);document.body.append(wc);
t('kolon kartı birleşim seçimi',!!lab(wc,'Birleşim (Ek 9B)'));
put(wc,'Birleşim (Ek 9B)','blp');t('kolon blp: s1/s/n girdileri, dc girdisi yok',!!lab(wc,'s1')&&!!lab(wc,'s bulon')&&!lab(wc,'kolon yüksekliği dc'));
L.S.lang='en';const we=L.stl9Card(beam);t('EN dil',we.textContent.includes('Connection (Ek 9B)')&&we.textContent.includes('Ek 9B Tables 9B.1–9B.4'));
console.log(bad?'KALDI '+bad:'TÜMÜ GEÇTİ');process.exit(bad?1:0);
