/* t434: bodrum perdesi kabuk çarpanları (TBDY Tablo 4.2: eksenel 0,80 · kayma 0,50 · eğilme 0,50) — tek kabuk elemanda kesin çözümler */
async function T(ev,log,W){let n=0,ok=0;const t=(ad,a,b,e)=>{n++;if(Math.abs(a-b)<=(e||1e-9)*Math.max(1,Math.abs(b)))ok++;else log('✗ '+ad+' '+a+' ≠ '+b);};
  const P='[[0,0,0],[2,0,0],[2,0,3],[0,0,3]]',E=3e7,nu=.2,th=.25;
  /* u = Ku: düzgün eksenel birim uzama ve düzgün kayma alanında enerji = ½·f·D·ε²·A */
  const en=(ux,uz,f,ty)=>ev(`(()=>{const P=${P},K=shellK(P,${E},${nu},${th},${f}).K,u=new Float64Array(24);P.forEach((p,i)=>{u[6*i]=(${ux})(p);u[6*i+2]=(${uz})(p);u[6*i+4]=${ty||0};});let s=0;for(let a=0;a<24;a++)for(let b=0;b<24;b++)s+=u[a]*K[a][b]*u[b];return s;})()`);
  for(const [f,fm,fv] of [['.8,.5,.5',.8,.5],['.5,.25,.5',.5,.5],['.25,.25',.25,.25],['1,1',1,1]]){
    t('eksenel '+f,en('p=>0','p=>p[2]*1e-3',f),fm*E*th/(1-nu*nu)*1e-6*6);
    t('kayma '+f,en('p=>p[2]*1e-3','p=>0',f,5e-4),fv*E*th/(2*(1+nu))*1e-6*6);}
  t('tablo',JSON.stringify(ev('DEP2.crack.kabB'))==='[0.8,0.5,0.5]'?1:0,1);
  log((ok===n?'TAMAM ':'KALDI ')+ok+'/'+n);}
