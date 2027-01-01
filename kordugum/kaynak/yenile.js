// her bölümü yeni kuralla baştan çözer, hedefi kesinleştirir, doğrular
const K=require('./fizik.js'),fs=require('fs');const src=fs.readFileSync('uret.js','utf8').split('function gen(')[0].replace(/^const \[,,seed.*?;let s=\+seed;/m,'let s=1;');eval(src.replace(/^const K=.*$/m,'').replace(/const q=/,'var q=').replace(/function (\w+)/g,(m,n)=>m));
const w=process.argv[2],L=JSON.parse(fs.readFileSync(`L_${w}.json`)),O=[];let ch=0,drop=0;
for(const l of L){const sh=K.shape(l.k,l.h),fix=Array(l.e.length*2).fill(0);l.f.forEach(i=>fix[i]=1);const S=build(sh,l.e,l.x),T=S.tmat().T;if(free(build(sh,l.e,l.x))){drop++;continue}
 let sols=K.solve({e:l.e.flat(),t:T},l.h,fix,w==='b5'||w==='b6'||w==='s3'?40000:60000,40,w==='b5'||w==='b6'||w==='s3'?1.2:1);sols.sort((a,b)=>a.length-b.length);let b=null;for(const p of sols)if(!b&&p.length<=l.p.length&&play(sh,l.e,l.x,p))b=p;if(!b&&play(sh,l.e,l.x,l.p))b=l.p;if(!b){drop++;continue}if(b.length!==l.p.length)ch++;l.p=b;O.push(l)}
fs.writeFileSync(`Y_${w}.json`,JSON.stringify(O));console.log(w,L.length,'->',O.length,'hedefi degisen',ch,'atilan',drop,O.map(l=>l.p.length).join(' '));
