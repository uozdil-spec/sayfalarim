async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
 log(ev(`(()=>{const s=[...document.styleSheets].find(x=>x.ownerNode&&x.ownerNode.id==='ui6');return [...s.cssRules].map(r=>r.cssText.slice(0,140)).join('\\n');})()`));}
