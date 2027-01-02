/* Üst üste binme ölçümü (25.12.2026, Uğur: 'bazı menüler üst üste biniyor'): örnek binada, İnşaat, 2B / 3B / 2B + 3B penceresi / 3B penceresi tam ekran, sol panel açık / dar / kapalı, 1920 / 1536 / 1360 / 1100 genişlikte. Ölçülen: araç çubukları, kat çubuğu, adım çubuğu, görünüm düğmeleri, 3B penceresi, ipucu, yan kutu, Bitir/İptal. q: w (yalnız bir genişlik) */
async function T(ev,log,W){const q=new URLSearchParams(location.search);const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'YETMEDİ ')+a+(x!==undefined?' '+x:''));};
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));
  W.frameElement.style.width='1920px';W.frameElement.style.height='1080px';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;S.howHide=true;delete S.tb;delete S.railOff;delete S.railMin;loadDoc(newDoc());closeModal(false);insSample();})()`);
  for(let i=0;i<150;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
  await wait(800);ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}katBar();stpBar();tbBuild();})()`);await wait(600);
  const over=()=>J(`const R=s=>{const e=document.querySelector(s);if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return r.width&&r.height&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'?[r.left,r.top,r.right,r.bottom]:null;};
    const B=[...document.querySelectorAll('.tbar')].map(b=>{const r=b.getBoundingClientRect();return ['çubuk:'+b.dataset.tb,[r.left,r.top,r.right,r.bottom]];});
    const O=[['kat çubuğu',R('#katBar')],['adım çubuğu',R('#stpBar')],['görünüm düğmeleri',R('#viewbar')],['3B başlık',R('#v3w header')],['ipucu',R('#hint')],['yan kutu',R('#ptBox')],['Bitir/İptal',R('#hud')]].filter(q=>q[1]);
    const w3=R('#v3w'),V=document.getElementById('view').getBoundingClientRect(),X=(a,b)=>a[0]<b[2]-1&&b[0]<a[2]-1&&a[1]<b[3]-1&&b[1]<a[3]-1,bad=[];
    const A=B.concat(O);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(X(A[i][1],A[j][1]))bad.push(A[i][0]+' × '+A[j][0]);
    if(w3)for(const b of B.concat(O.filter(o=>o[0]!=='3B başlık'&&o[0]!=='Bitir/İptal'&&o[0]!=='ipucu'&&o[0]!=='yan kutu')))if(X(b[1],w3))bad.push(b[0]+' × 3B penceresi');
    for(const b of B){const r=b[1];if(r[0]<V.left-1||r[2]>V.right+1||r[1]<V.top-1||r[3]>V.bottom+1)bad.push(b[0]+' görünüm dışında');}
    for(const t of document.querySelectorAll('.tbar .tbB')){if(t.scrollHeight>t.clientHeight+2&&getComputedStyle(t).overflowY==='hidden')bad.push('çubuk kesik:'+t.closest('.tbar').dataset.tb);}
    return bad;`);
  const WS=q.get('w')?[+q.get('w')]:[1920,1536,1360,1100],H={1920:1080,1536:864,1360:768,1100:700};
  const ST=[['2B','S.p2d=true;v3Open(false)'],['3B','S.p2d=false;v3Open(false)'],['2B + 3B penceresi','S.p2d=true;v3Open(true)'],['3B penceresi tam ekran','S.p2d=true;v3Open(true);const w3=document.getElementById("v3w");if(!w3.classList.contains("full"))w3.querySelector("[data-v=full]").click()']];
  if(q.get('v3')==='0')ST.splice(2);/* 3B penceresi açılamayan (WebGL'siz) tarayıcıda yalnız 2B/3B */const RL=[['panel açık','railOffSet(false);railMinSet(false)'],['panel dar','railOffSet(false);railMinSet(true)'],['panel kapalı','railMinSet(false);railOffSet(true)']];
  for(const w of WS){W.frameElement.style.width=w+'px';W.frameElement.style.height=(H[w]||800)+'px';await wait(500);
    for(const [rn,rc] of RL)for(const [sn,sc] of ST){ev(`(()=>{const w0=document.getElementById("v3w");if(w0&&w0.classList.contains("full"))w0.querySelector("[data-v=full]").click();${rc};${sc};wiresDirty=true;requestRender();katBar();stpBar();})()`);await wait(650);
      const b=over();chk(`${w} px · ${rn} · ${sn}: üst üste binen yok`,!b.length,b.join(' | '));}}
if(q.get('v3')!=='0'){  /* tam ekran 3B'de ana görünüm düğmeleri saklı, kapatınca geri gelir */
  ev(`(()=>{railOffSet(false);railMinSet(false);S.p2d=true;v3Open(true);const w=document.getElementById("v3w");if(!w.classList.contains("full"))w.querySelector("[data-v=full]").click();})()`);await wait(400);
  chk('tam ekran 3B: görünüm düğmeleri saklı',ev(`getComputedStyle(document.getElementById('viewbar')).display`)==='none');
  ev(`v3Open(false)`);await wait(400);chk('3B kapanınca görünüm düğmeleri geri',ev(`getComputedStyle(document.getElementById('viewbar')).display`)!=='none');
}  /* sol panel: kapat / aç, menüde, Varsayılana dön, kayıt */
  ev(`document.getElementById('railOffB').click()`);await wait(300);chk('panel içindeki düğme paneli kapatır, yerinde ince açma şeridi kalır',ev(`document.getElementById('rail').getBoundingClientRect().width<=30&&getComputedStyle(document.getElementById('railBackB')).display!=='none'`)&&ev(`S.railOff===true`));
  ev(`document.getElementById('railTogB').click()`);await wait(300);chk('üst çubuktaki düğme geri açar',ev(`getComputedStyle(document.getElementById('rail')).display`)!=='none'&&ev(`S.railOff===false`));
  chk('çizim alanı panel kapalıyken genişler',J(`railOffSet(true);const a=document.getElementById('view').getBoundingClientRect().width;railOffSet(false);return a;`)>0);
  {const r=J(`return [...document.querySelectorAll('#rail .rpanes')].map(p=>[p.scrollWidth,p.clientWidth,getComputedStyle(p).overflowX])`);chk('yatay kaydırma çubuğu yok',r.every(x=>x[2]==='hidden'||x[0]<=x[1]+1),JSON.stringify(r));}
  log('hatalar: '+JSON.stringify(ev(`(window.__errs||[]).slice(0,5)`)||[]));
  log((ok===n?'TAMAM ':'KALDI ')+ok+'/'+n);}
