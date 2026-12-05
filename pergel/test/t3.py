import asyncio, sys, json
from playwright.async_api import async_playwright
NM = '/home/claude/work/npm/node_modules/'

async def setup(b, W, lang='tr'):
    mob = W < 500
    pg = await b.new_page(viewport={'width': W, 'height': 860 if not mob else 800}, is_mobile=mob, has_touch=mob)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)+' @ '+(e.stack or '')[:400]))
    pg.on('console', lambda m: errs.append('C:' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
    async def route(rt):
        u = rt.request.url
        if 'three.min.js' in u:
            return await rt.fulfill(path=NM + 'three/build/three.min.js', content_type='application/javascript')
        if '/npm/three@' in u:
            return await rt.fulfill(path=NM + 'three/' + u.split('three@0.128.0/')[1], content_type='application/javascript')
        if '/npm/occt-wasm@' in u:
            f = u.split('occt-wasm@')[1].split('/', 1)[1].split('?')[0]
            return await rt.fulfill(path=NM + 'occt-wasm/' + f, content_type='application/wasm' if f.endswith('.wasm') else 'application/javascript')
        if '/npm/float-tetwild-wasm@' in u:
            f = u.split('float-tetwild-wasm@')[1].split('/', 1)[1].split('?')[0]
            return await rt.fulfill(path=NM + 'float-tetwild-wasm/' + f, content_type='application/wasm' if f.endswith('.wasm') else 'application/javascript')
        return await rt.abort()
    await pg.route('https://**/*', route)
    async def idx(rt):
        h = open('/home/claude/sayfalarim/pergel/index.html', encoding='utf-8').read()
        i = h.rfind('\n})();')
        h = h[:i] + '\nwindow.__ev=s=>eval(s);' + h[i:]
        await rt.fulfill(body=h, content_type='text/html; charset=utf-8')
    await pg.route('**/pergel/?t=1', idx)
    await pg.goto('http://127.0.0.1:8765/pergel/?t=1')
    await pg.wait_for_timeout(2500)
    return pg, errs

async def ev(pg, code):
    return await pg.evaluate('window.__ev(' + json.dumps(code) + ')')

async def clickW(pg, x, y, z=0):
    p = await ev(pg, f"(()=>{{const k=1/um(),a={{}};toScr({x}*k,{y}*k,{z}*k,a);const r=document.querySelector('#ov').getBoundingClientRect();return [a.x+r.left,a.y+r.top];}})()")
    await pg.mouse.move(p[0] + 3, p[1] + 3)
    await pg.mouse.move(p[0], p[1])
    await pg.mouse.click(p[0], p[1])
    await pg.wait_for_timeout(120)

async def main():
    W = int(sys.argv[1]) if len(sys.argv) > 1 else 1360
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg, errs = await setup(b, W)
        out = {}
        await ev(pg, """(()=>{try{tourEnd();}catch(e){}const nb=[...document.querySelectorAll('button')].find(b=>/Yeni boş çizim/.test(b.textContent));if(nb)nb.click();S.snap=false;})()""")
        await pg.wait_for_timeout(300)
        await ev(pg, """(()=>{const k=1/um(),P=(x,y)=>[x*k,y*k,0],o={k:'spray',r:4,arc:360};commit([{t:'wsrc',p:P(0,0),pr:4,q:3,l:irrLayer()}].concat([5,10,15,20].map(x=>spkNew(P(x,5),0,o))));setView('top');zoomFit();})()""")
        await pg.wait_for_timeout(500)
        # switch off snap via status bar if on
        await ev(pg, "setTool('pipe')")
        await pg.wait_for_timeout(200)
        await pg.select_option('#ipK', 'm')
        await clickW(pg, 0, 0); await clickW(pg, 22, 0)
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200)
        await ev(pg, "setTool('valve')")
        await pg.select_option('#ipV', '1 1/2"')
        await clickW(pg, 10, 0)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        await ev(pg, "setTool('pipe')"); await pg.wait_for_timeout(150)
        await pg.select_option('#ipK', 'l')
        await pg.select_option('#ipD', '25')
        await clickW(pg, 10, 0); await clickW(pg, 10, 5); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(150)
        out['toast1'] = await ev(pg, "(document.querySelector('#toast')||{}).textContent||''")
        await clickW(pg, 5, 5); await clickW(pg, 15, 5); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(150)
        out['toast2'] = await ev(pg, "(document.querySelector('#toast')||{}).textContent||''")
        await pg.keyboard.press('Escape')
        out['net1'] = await ev(pg, "(()=>{const N=irrNet();return {pipes:doc.entities.filter(isPipe).map(e=>e.ip.k+e.ip.dn+':'+(N.g.get(e.id)||'-')),heads:doc.entities.filter(e=>e.t==='spk').map(e=>N.g.get(e.id)||'-').join(','),valves:doc.entities.filter(e=>e.t==='valve').map(e=>e.g+e.dn+(N.fed.get(e.id)?'F':''))};})()")
        # connect the last head with irrlink: select head(20,5) then tool
        await ev(pg, "(()=>{const k=1/um();sel.clear();for(const e of doc.entities)if(e.t==='spk'&&Math.abs(e.p[0]-20*k)<1e-6)sel.add(e.id);selChanged();setTool('irrlink');})()")
        await pg.wait_for_timeout(300)
        out['toast3'] = await ev(pg, "(document.querySelector('#toast')||{}).textContent||''")
        out['net2'] = await ev(pg, "(()=>{const N=irrNet();return doc.entities.filter(e=>e.t==='spk').map(e=>N.g.get(e.id)||'-').join(',')+' loose '+N.loose.length;})()")
        # undo/redo
        n0 = await ev(pg, "doc.entities.length")
        await ev(pg, "undo()")
        n1 = await ev(pg, "doc.entities.length")
        out['undo'] = [n0, n1]
        await ev(pg, "redo&&redo()")
        # transform: move valve 1 m along the pipe; zone should stay
        out['move'] = await ev(pg, "(()=>{const v=doc.entities.find(e=>e.t==='valve');sel.clear();sel.add(v.id);selChanged();setTool('move');tool.point([0,0,0]);tool.point([1/um(),0,0]);setTool(null);const N=irrNet();return doc.entities.filter(e=>e.t==='spk').map(e=>N.g.get(e.id)||'-').join(',')+' fed '+N.fed.size;})()")
        # mirror whole drawing, rotate whole drawing: zones still ok
        out['rot'] = await ev(pg, "(()=>{pushUndo();for(const e of doc.entities)xfEnt(e,{k:'r',b:[0,0],a:90});doc.entities.forEach(touch);const N=irrNet();return doc.entities.filter(e=>e.t==='spk').map(e=>N.g.get(e.id)||'-').join(',');})()")
        # save/restore round trip
        out['rt'] = await ev(pg, "(()=>{const s=snapshot();restore(s);irrNetC=null;const N=irrNet();return doc.entities.filter(e=>e.t==='spk').map(e=>N.g.get(e.id)||'-').join(',')+' ip:'+doc.entities.filter(isPipe).length;})()")
        out['dxf'] = await ev(pg, "(()=>{const d=dxfString(),i=d.indexOf('V1 ');return d.length+' '+(i>=0?d.substr(i,20):'none')+' Su:'+(d.indexOf('Su · ')>=0);})()")
        out['tk'] = await ev(pg, "takeoffRows(false).rows.filter(r=>!r.sum).map(r=>r.type+' n'+r.n+' L'+(+r.len.toFixed(2))).join(' | ')")
        out['sheet'] = await ev(pg, "(()=>{const r=sheetSVG({paper:'A3',land:true,scale:'fit',mono:false,frame:true,proj:'',title:'',by:'u',no:'1',sel:false,view:'top'});const t=typeof r==='string'?r:(r&&r.svg)||JSON.stringify(r).slice(0,80);return t.length+' zone1:'+(t.match(/#e8590c/g)||[]).length+' zone2:'+(t.match(/#2f9e44/g)||[]).length+' V:'+(t.indexOf('V1')>=0);})()")
        out['mirror'] = await ev(pg, "(()=>{sel.clear();for(const e of doc.entities)sel.add(e.id);selChanged();setTool('mirror');tool.point([0,0,0]);tool.point([0,100,0]);setTool(null);const N=irrNet();return doc.entities.length+' '+doc.entities.filter(e=>e.t==='spk').map(e=>N.g.get(e.id)||'-').join(',')+' v:'+doc.entities.filter(e=>e.t==='valve').map(e=>e.g+'@'+Math.round(e.p[0]*um())+','+Math.round(e.p[1]*um())).join(' ');})()")
        await ev(pg, "zoomFit()")
        await pg.wait_for_timeout(400)
        await pg.screenshot(path='/home/claude/work/i_%d.png' % W)
        # pipe tool window on screen
        await ev(pg, "setTool('pipe')")
        await pg.wait_for_timeout(300)
        await pg.screenshot(path='/home/claude/work/j_%d.png' % W)
        out['props'] = await ev(pg, "(()=>{setTool(null);const e=doc.entities.find(isPipe);sel.clear();sel.add(e.id);selChanged();uiProps();return document.querySelector('#props')?document.querySelector('#props').innerText.slice(0,400):'-';})()")
        print(json.dumps(out, ensure_ascii=False, indent=1))
        print('ERR', errs[:10])
        await b.close()

if __name__=="__main__": asyncio.run(main())
