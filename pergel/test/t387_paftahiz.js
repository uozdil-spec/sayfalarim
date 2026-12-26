/* t387: pafta çizim alanında hız: büyük çizim (t347 gibi yapay: N ağaç bloğu + M çizgi), iki görünüm pencereli pafta.
   Paftaya geçiş süresi, yakınlaştırırken kare süresi (model ile pafta), bellek. Yazılımla çizen tarayıcıda göreli ölçüdür.
   kosu.html?s=t387_paftahiz.js&c={"n":3000,"m":200000} */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),N=cfg.n||3000,M=cfg.m||200000;W.__N=N;W.__M=M;
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const mem=()=>{try{const m=W.performance.memory;return m?(m.usedJSHeapSize/1048576).toFixed(0)+' MB':'';}catch(e){return '';}};
  const r=await ev(`(async()=>{let wn=0;const L=[],P=(...a)=>{for(const x of a)L.push(String(x));};
    P('0','SECTION','2','BLOCKS','0','BLOCK','8','0','2','*U12','70','1','10','0','20','0','30','0');
    for(let i=0;i<150;i++){const a=i/150*2*Math.PI,b=(i+1)/150*2*Math.PI;P('0','LINE','8','AGAC','62','3','10',(2*Math.cos(a)).toFixed(6),'20',(2*Math.sin(a)).toFixed(6),'30','0','11',(2*Math.cos(b)).toFixed(6),'21',(2*Math.sin(b)).toFixed(6),'31','0');}
    P('0','ENDBLK','8','0','0','ENDSEC','0','SECTION','2','ENTITIES');
    for(let i=0;i<__N;i++){const x=(i%100)*6,y=Math.floor(i/100)*6;P('0','INSERT','8','0','2','*U12','10',x,'20',y,'30','0','41','1','42','1','43','1','50',(i*13)%360);}
    for(let i=0;i<__M;i++){const x=(i%1000)*.6,y=-10-Math.floor(i/1000)*.6;P('0','LINE','8','YOL','10',x,'20',y,'30','0','11',x+.5,'21',y,'31','0');}
    P('0','ENDSEC','0','EOF');
    const res=importRaw(parseDXF(L.join('\\n')),'t387');finishImport(res,'t387');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
    doc.lyts=[{nm:'Pafta',b:'ps_x',lim:[0,0,420,297],pw:420,ph:297,pu:1,rot:0,num:1,den:1,n:0,vps:[
      {c:[150,160],w:260,h:240,vc:[0,0],tg:[300,0,0],dir:[0,0,1],vh:260,tw:0,on:true,per:false,frz:[],clip:null,id:2},
      {c:[350,160],w:120,h:120,vc:[0,0],tg:[100,100,0],dir:[0,0,1],vh:30,tw:0,on:true,per:false,frz:[],clip:null,id:3}]}];doc.blocks.ps_x={name:'*Pafta',ents:[],v:1,anon:1,ps:1};lytTabs();
    const fr=async k=>{const T=[];for(let i=0;i<k;i++){V.d*=i%2?1.25:.8;updCam();const t=performance.now();render();T.push(performance.now()-t);await new Promise(r=>setTimeout(r,0));}T.sort((a,b)=>a-b);return [T[T.length>>1],T[T.length-1]].map(x=>+x.toFixed(1));};
    zoomFit(false);updCam();await fr(4);const fm=await fr(20);
    const PF={};for(const f of ['rebuildAll','rebuildWires','buildSnap','drawOverlay','insLocal','setOrigin','zoomFit','insEnts','flatInsT']){const o=window[f];if(typeof o!=='function')continue;PF[f]=0;window['__o'+f]=o;}
    const t0=performance.now();lytEnter(0);const tp=performance.now()-t0;const tq=performance.now();rebuildWires();const tw=performance.now()-tq;const ts0=performance.now();buildSnap();const ts=performance.now()-ts0;const tl0=performance.now();lblList=null;TXL.k=null;drawOverlay();const tl=performance.now()-tl0;await fr(4);const fp=await fr(20);
    const t2=performance.now();lytExit();lytEnter(0);const tp2=performance.now()-t2;let tx=-1;if(!${cfg.stay?1:0}){const t1=performance.now();lytExit();tx=performance.now()-t1;}else{zoomFit(false);updCam();}
    return {tp2:+tp2.toFixed(0),tw:+tw.toFixed(0),ts:+ts.toFixed(0),tl:+tl.toFixed(0),n:doc.entities.length,tp:+tp.toFixed(0),tx:+tx.toFixed(0),fm,fp};})()`);
  log('ayrıntı: çizgi toplama '+r.tw+' snap '+r.ts+' yazılar '+r.tl);log('model '+r.n+' nesne; paftaya geçiş '+r.tp+' ms (ikinci kez, dönüş dahil '+r.tp2+' ms), modele dönüş '+r.tx+' ms; kare (ortanca, en uzun) model '+r.fm+' ms, pafta '+r.fp+' ms; bellek '+mem());
  log('SONUÇ 1/1');}
