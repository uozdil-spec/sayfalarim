// t257_kart: örnek binalar 2. aşama — elemanda renkli sonuç ve adım adım hesap (saf mantık, jsdom yok).
// Çalıştır: node t257_kart.js
const fs=require('fs'),path=require('path');
const H=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const grab=n=>{const i=H.indexOf(n);if(i<0)throw Error('yok: '+n);const L=H.slice(i).split('\n');let o=L[0];for(let k=1;k<L.length&&/^\s/.test(L[k]);k++)o+='\n'+L[k];return o;};
let bad=0;const t=(n,c)=>{console.log((c?'GEÇTİ ':'KALDI ')+n);if(!c)bad++;};const near=(a,b,e=1e-9)=>Math.abs(a-b)<=e*Math.max(1,Math.abs(b));
const code=[grab('function feUseParts('),grab('function feSec('),grab('function feSig('),grab('function resRamp('),grab('function resFmtV(')].join('\n');
const mk=new Function('rcRes','resEl',`const TRE=(a,b)=>a,fmt=v=>String(v);\n${code}\nreturn {feUseParts,feSec,feSig,resRamp,resFmtV};`);
/* kesit: b 30, h 60 cm */
const R={M:{SEC:new Map([['K30x60_C30',{t2:.3,t3:.6}]])}},el={f:{sec:'K30x60_C30'}};
let F=mk(null,()=>({x:[0,1],N:[-100,50],M3:[20,-60],M2:[0,5]}));const S=F.feSec(R,el);
t('A = b·h = 0,18 m²',near(S.A,.18));t('W3 = b·h²/6 = 0,018 m³',near(S.W3,.018));t('W2 = h·b²/6 = 0,009 m³',near(S.W2,.009));t('I3 = b·h³/12 = 0,0054 m⁴',near(S.I3,.0054));
const g=F.feSig(R,el,null,{});t('σ = |N|/A + |M3|/W3 + |M2|/W2 = 4,16667 MPa (2. kesit)',near(g.s,(50/.18+60/.018+5/.009)/1000)&&g.i===1&&g.x===1);
const eqv=(a,b)=>a.every((v,i)=>near(v,b[i]));t('renk ölçeği uçları (mavi → kırmızı)',eqv(F.resRamp(0),[.16,.44,.85])&&eqv(F.resRamp(1),[.88,.18,.18])&&F.resRamp(.5).every((v,i)=>near(v,[.17,.62,.25][i])));
t('renk ölçeği 0–1 dışını kırpar',F.resRamp(-3).join()===F.resRamp(0).join()&&F.resRamp(7).join()===F.resRamp(1).join());
/* kiriş kullanım oranı */
const e={st:{k:'kiris'}},beam={ok:true,mom:{negL:-80,negR:120,posL:30,posR:40,posS:50},Mr:{tL:100,tR:100,bL:90,bR:100},Ve:{max:150},sar:{Vr:200},ort:{Vr:100},vmid:60};
F=mk(()=>beam,null);let u=F.feUseParts(e);
t('kiriş: 5 denetim satırı',u.P.length===5);t('kiriş: oran = max(0,8; 1,2; 50/90; 0,75; 0,6) = 1,2',near(u.u,1.2));
t('kiriş: açıklık talebi en büyük pozitif moment, kapasite küçük M_r',u.P[2][1]===50&&u.P[2][2]===90);
F=mk(()=>({use:.7}),null);u=F.feUseParts({st:{k:'kolon'}});t('kolon: oran P-M-M kullanımı 0,7',near(u.u,.7)&&u.P.length===1);
F=mk(()=>({ok:false,w:[]}),null);u=F.feUseParts(e);t('donatı yerleşmeyen kiriş: oran yok (NaN)',isNaN(u.u));
F=mk(()=>null,null);t('tasarımı olmayan eleman: null',F.feUseParts(e)===null);
t('birim yazımı (MPa, mm)',F.resFmtV('sig',2)==='2 MPa'&&F.resFmtV('dsp',3)==='3 mm'&&F.resFmtV('use',1)==='1');
/* arayüz: seçenekler ve düğme sayfada */
t('Sonuçlar çubuğunda üç renk seçeneği',/\['use',TRE\('Renk: kullanım oranı/.test(H)&&/\['sig',TRE\('Renk: en büyük gerilme/.test(H)&&/\['dsp',TRE\('Renk: yer değiştirme/.test(H));
t('Özellikler’de Hesap adımları düğmesi',H.includes("bt.onclick=()=>showFeCalc(e)"));
t('boyalı kopyalar ortak geometriyi silmez',(H.match(/if\(c\.userData\.keep\)\{c\.material&&c\.material\.dispose\(\);\}else c\.geometry&&c\.geometry\.dispose\(\);/g)||[]).length===2);
console.log(bad?'KALAN: '+bad:'TÜMÜ GEÇTİ');process.exit(bad?1:0);
