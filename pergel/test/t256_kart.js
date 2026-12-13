// t256_kart: yürüme kipi (duvara çarpıp kayma, düşmeme, basamak), giriş kapısı noktası, kat/katman gizleme (jsdom yok, saf mantık).
// Çalıştır: node t256_kart.js
const fs=require('fs'),path=require('path');
const H=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const grab=n=>{const i=H.indexOf(n);if(i<0)throw Error('yok: '+n);const L=H.slice(i).split('\n');let o=L[0];for(let k=1;k<L.length&&/^\s/.test(L[k]);k++)o+='\n'+L[k];return o;};
let bad=0;const t=(n,c)=>{console.log((c?'GEÇTİ ':'KALDI ')+n);if(!c)bad++;};
/* ortam: cm birim, O sıfır */
const ctx={V:{t:{x:0,y:0,z:0,set(a,b,c){this.x=a;this.y=b;this.z=c;}},d:.25,az:Math.PI,el:0},O:[0,0,0],RAD:Math.PI/180,WALK:null,last:null,ucm:()=>.01,um:()=>1};
const code=[grab('function walkEye('),grab('function wkMove('),grab('function walkSet('),grab('function wkDoor('),grab('function katVis('),grab('const VIS=')].join('\n');
const mk=new Function('ctx','wkRay','walkGround','extents','doc','HID','usable','rebuildAll','hidBar','S',`let {V,O,RAD,ucm,um}=ctx;let WALK=ctx.W;const updCam=()=>{},requestRender=()=>{},tweenView=()=>{};const THREE={Vector3:function(){this.x=0;this.y=0;this.z=0;}};const wkKs=()=>doc.bld&&doc.bld.k&&doc.bld.k.length?doc.bld.k.slice().sort((a,b)=>a.kot-b.kot):[];
${code}
return {walkEye,wkMove,walkSet,wkDoor,katVis,VIS,setW:w=>{WALK=w;}};`);
/* duvar: x = 1 düzlemi (sonsuz), zemin x<0.5'te 0, sonra kullanıcı seçer */
let gnd=x=>0;const wall=(x,y,foot,d,far)=>{if(d[0]<=1e-12)return null;const tt=(1-x)/d[0];return tt>=0&&tt<=far?{t:tt,n:[-1,0]}:null;};
const env=(ray,gr)=>mk(ctx,ray,(x,y,z)=>gr(x,y,z),null,{entities:[]},new Set(),()=>true,()=>{},()=>{},{});
const put=(F,x,y,z)=>{F.setW({h:1.6,d:.25,r:.25});ctx.V.az=Math.PI;ctx.V.el=0;F.walkSet([x,y,z]);};
let F=env(wall,(x)=>gnd(x));put(F,0,0,1.6);
F.wkMove(2,1);let e=F.walkEye();t('duvara eğik çarpınca yanından kayar (x .75, y 1)',Math.abs(e[0]-.75)<1e-9&&Math.abs(e[1]-1)<1e-9&&Math.abs(e[2]-1.6)<1e-9);
put(F,0,0,1.6);F.wkMove(2,0);e=F.walkEye();t('dik çarpınca gövde yarıçapı önünde durur (x .75, y 0)',Math.abs(e[0]-.75)<1e-9&&Math.abs(e[1])<1e-9);
put(F,.75,0,1.6);F.wkMove(-1,0);e=F.walkEye();t('duvardan geri çekilebilir',Math.abs(e[0]+.25)<1e-9);
/* boşluk: duvar yok, x>.5 zemin −2 m → yürümez */
F=env(()=>null,x=>x>.5?-2:0);put(F,0,0,1.6);F.wkMove(1,0);e=F.walkEye();t('1,2 m’den derin boşluğa düşmez',Math.abs(e[0])<1e-9&&Math.abs(e[2]-1.6)<1e-9);
F=env(()=>null,x=>x>.5?-1:0);put(F,0,0,1.6);F.wkMove(1,0);e=F.walkEye();t('1 m inebilir (rampa/basamak aşağı)',Math.abs(e[0]-1)<1e-9&&Math.abs(e[2]-.6)<1e-9);
F=env(()=>null,x=>x>.2?.17:0);put(F,0,0,1.6);F.wkMove(.3,0);e=F.walkEye();t('basamağa çıkar (göz 1,77)',Math.abs(e[2]-1.77)<1e-9);
F=env(()=>null,()=>null);put(F,0,0,1.6);F.wkMove(.3,.4);e=F.walkEye();t('zemin yoksa aynı kotta ilerler',Math.abs(e[0]-.3)<1e-9&&Math.abs(e[1]-.4)<1e-9&&Math.abs(e[2]-1.6)<1e-9);
/* giriş kapısı: 10×8 m kutu, güney duvarında (y=0) kapı x=5'te, kuzey duvarında (y=8) üst katta kapı */
const W=(a,b,kat,ac)=>({id:Math.random(),kat,ar:{k:'duvar',ac},wa:{a,b,z:kat===2?3:0,h:3,t:.2,off:0}});
const ents=[W([0,0],[10,0],1,[{k:'kapi',s:5,w:100,h:210}]),W([0,8],[10,8],2,[{k:'kapi',s:5,w:100,h:210}]),W([10,0],[10,8],1,[{k:'pencere',s:4,w:120,h:120}])];
const ext=()=>({isEmpty:()=>false,min:{x:0,y:0,z:0},max:{x:10,y:8,z:6},getCenter:()=>({x:5,y:4,z:3})});
let D=mk(ctx,null,null,ext,{entities:ents,bld:{k:[{id:1,ad:'Zemin',kot:0},{id:2,ad:'1. Kat',kot:3}],ak:1}},new Set(),()=>true,()=>{},()=>{},{}).wkDoor();
t('giriş: zemin kattaki kapının 1,5 m dışı (5, −1,5)',Math.abs(D.p[0]-5)<1e-9&&Math.abs(D.p[1]+1.5)<1e-9&&D.z===0);
t('giriş: dışa bakan yön (0, −1) → içeri bakar',Math.abs(D.out[0])<1e-9&&Math.abs(D.out[1]+1)<1e-9);
D=mk(ctx,null,null,ext,{entities:[ents[2]],bld:{k:[{id:1,ad:'Zemin',kot:0}],ak:1}},new Set(),()=>true,()=>{},()=>{},{}).wkDoor();
t('kapı yoksa binanın 3 m önü',Math.abs(D.p[0]-5)<1e-9&&Math.abs(D.p[1]+3)<1e-9);
/* kat / katman gizleme */
const E=[{id:1,kat:1,l:1},{id:2,kat:2,l:1},{id:3,kat:3,l:2},{id:4,l:2},{id:5,klb:3,l:9}],doc={entities:E,bld:{k:[{id:1,kot:0},{id:2,kot:3},{id:3,kot:6}],ak:2}},HID=new Set(),S={};let rb=0;
const K=mk(ctx,null,null,null,doc,HID,()=>true,()=>rb++,()=>{},S);
K.VIS.cut=true;K.katVis();t('etkin kattan yukarısı gizli (3, 5)',[...HID].sort().join()==='3,5');
K.VIS.cut=false;K.VIS.kOff.add(1);K.katVis();t('kat kapatma (1)',[...HID].sort().join()==='1');
K.VIS.kOff.clear();K.VIS.lOff.add(2);K.katVis();t('katman kapatma (3, 4)',[...HID].sort().join()==='3,4');
HID.add(2);K.VIS.lOff.clear();K.katVis();t('elle gizlenen nesneye dokunmaz',[...HID].sort().join()==='2');
S.katSolo=true;K.katVis();t('yalnız bu kat (1, 3, 5 gizli; 2 elle gizli kalır)',[...HID].sort().join()==='1,2,3,5');
console.log(bad?'KALDI '+bad:'TÜMÜ GEÇTİ');process.exit(bad?1:0);
