/* temiz su tesisatı: dört örnek — kurulum, sayılar, formül denetimi (DIN 1988-300 V̇S, hız, hacim = πr²L), yapı ile çakışma, boru-boru çakışması */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
    await wait(800);
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const t0=performance.now();const R=tesBuild();const dt=performance.now()-t0;if(!R)return 'yok';
      const P=doc.entities.filter(e=>e.tes&&e.tes.k==='su'&&!e.tes.isit),u=um(),c=ucm();let vb=0,vf=0,vmax=0,bad=0;const [a,b,cc]=TESABC[R.bt];
      for(const e of P){const t=e.tes;vb+=okVol(e)*u*u*u;vf+=Math.PI*Math.pow(t.od/2000,2)*t.L;vmax=Math.max(vmax,t.v);const f=t.sv<.2?t.sv:Math.max(0,a*Math.pow(t.sv,b)-cc);if(t.cl==null&&t.sv>=.2&&Math.abs(Math.min(t.sv,Math.max(f,0))-t.vs)>.002&&t.vs<t.sv-1e-6)bad++;}
      const obs=tesObs();let hs=0;const hx={};for(const e of P){const t=e.tes;const q=tesHit(t.a,t.b,t.od/20*c-.3,obs);if(q){hs++;const k=(Math.abs(t.a[2]-t.b[2])>1?'D':'Y')+':'+(q.e.st?q.e.st.k+(q.e.st.tip||''):q.e.ar?q.e.ar.k:'x')+':'+(t.ris!=null?'kolon':t.cl==null?'ana':'grup');hx[k]=(hx[k]||0)+1;}}
      /* boru-boru: aynı uca değmeyen iki eksen parçası arasında en kısa mesafe < r1+r2 */
      const sd=(p,q,r,s)=>{let m=Infinity;for(let k=0;k<=20;k++){const x=[p[0]+(q[0]-p[0])*k/20,p[1]+(q[1]-p[1])*k/20,p[2]+(q[2]-p[2])*k/20];const d=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],L2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];let t=L2?((x[0]-r[0])*d[0]+(x[1]-r[1])*d[1]+(x[2]-r[2])*d[2])/L2:0;t=Math.max(0,Math.min(1,t));m=Math.min(m,Math.hypot(x[0]-r[0]-d[0]*t,x[1]-r[1]-d[1]*t,x[2]-r[2]-d[2]*t));}return m;};
      const tch=(e,f)=>[e.tes.a,e.tes.b].some(p=>[f.tes.a,f.tes.b].some(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<1));
      let pp=0;const ex=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const e=P[i],f=P[j];if(tch(e,f))continue;const A=e.tes,B=f.tes;if(Math.max(A.a[0],A.b[0])<Math.min(B.a[0],B.b[0])-5||Math.max(B.a[0],B.b[0])<Math.min(A.a[0],A.b[0])-5||Math.max(A.a[1],A.b[1])<Math.min(B.a[1],B.b[1])-5||Math.max(B.a[1],B.b[1])<Math.min(A.a[1],A.b[1])-5||Math.max(A.a[2],A.b[2])<Math.min(B.a[2],B.b[2])-5||Math.max(B.a[2],B.b[2])<Math.min(A.a[2],A.b[2])-5)continue;if(sd(A.a,A.b,B.a,B.b)<(A.od+B.od)/20*c-.05){pp++;if(ex.length<4)ex.push(e.ad+' '+A.a.map(v=>v.toFixed(1))+'→'+A.b.map(v=>v.toFixed(1))+' cl'+A.cl+' / '+f.ad+' '+B.a.map(v=>v.toFixed(1))+'→'+B.b.map(v=>v.toFixed(1))+' cl'+B.cl);}}
      /* bağımsız basınç denetimi: Swamee–Jain sürtünme + aynı ζ, ρ, ν */
      let pchk=R.p0*1e5-.5e5;for(const q of R.wpath){if(q[0]==='ısıtıcı'){pchk-=.3e5;continue;}const [L,di,vs,z,dz,cold]=q,D=di/1000,A=Math.PI*D*D/4,v=vs/1000/A,nu=cold?1.307e-6:.474e-6,rho=cold?999.7:983.2,Re=v*D/nu,lam=Re<2300?64/Re:.25/Math.pow(Math.log10(.007e-3/(3.7*D)+5.74/Math.pow(Re,.9)),2);pchk-=lam*L/D*rho*v*v/2+z*rho*v*v/2+rho*9.81*dz;}
      const pfark=100*(pchk/1e5-R.worst.p)/R.worst.p;
      return 'süre '+dt.toFixed(0)+' ms · '+JSON.stringify({n:R.n,ng:R.ng,nr:R.nr,nh:R.nh,hits:R.hits,warn:R.warn,bt:R.bt,main:R.main,main0:R.main0,worst:R.worst,worst0:R.worst0,boost:R.boost,len:R.len})+' · boru '+P.length+' · hacim OCC '+vb.toFixed(5)+' πr²L '+vf.toFixed(5)+' fark % '+(100*(vb-vf)/vf).toFixed(3)+' · vmax '+vmax.toFixed(2)+' · bağımsız basınç '+(pchk/1e5).toFixed(3)+' bar (yol '+R.wpath.length+' parça, fark % '+pfark.toFixed(2)+') · VS formül hatası '+bad+' · yapıyla çakışan '+hs+' '+JSON.stringify(hx)+' · boru-boru '+pp+' '+ex.join(' ; ');})()`));};
  if(on('ks'))await run('insSample','küçük betonarme');
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev');
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
