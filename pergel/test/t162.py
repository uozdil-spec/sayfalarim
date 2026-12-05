# t162: çevrimdışı — bir kez çevrimiçi açılış sonrası internet kesilince OpenCascade yükleniyor mu (service worker + pg-lib)
# NOT: ayrı sunucu ister — pergel klasörünü /tmp/swt/pergel altına kopyala, index.html içinde SW koşulunu /^https?:$/ yap ve window.__ev ekle, sonra: cd /tmp/swt && python3 -m http.server 8766
import asyncio, sys, json
from playwright.async_api import async_playwright
NM='/home/claude/work/npm/node_modules/'
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/pergel/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ctx=await b.new_context(service_workers='allow')
        hits=[]
        async def route(rt):
            u=rt.request.url;hits.append(u)
            if 'three.min.js' in u: return await rt.fulfill(path=NM+'three/build/three.min.js',content_type='application/javascript',headers={'access-control-allow-origin':'*'})
            if '/npm/three@' in u: return await rt.fulfill(path=NM+'three/'+u.split('three@0.128.0/')[1],content_type='application/javascript',headers={'access-control-allow-origin':'*'})
            if '/npm/occt-wasm@' in u:
                f=u.split('occt-wasm@')[1].split('/',1)[1].split('?')[0]
                return await rt.fulfill(path=NM+'occt-wasm/'+f,content_type='application/wasm' if f.endswith('.wasm') else 'application/javascript',headers={'access-control-allow-origin':'*'})
            return await rt.abort()
        await ctx.route('https://**/*',route)
        pg=await ctx.new_page()
        await pg.goto(BASE)
        for i in range(60):
            if await pg.evaluate("!!(window.__ev&&window.__ev(\"OK\"))"):break
            await pg.wait_for_timeout(500)
        print('online OK', await pg.evaluate("!!window.__ev(\"OK\")"))
        await pg.wait_for_timeout(9000)   # occCacheOff 4 s sonra
        info=await pg.evaluate("(async()=>{const ks=await caches.keys();const c=await caches.open('pg-lib');const r=await c.keys();return {ks,lib:r.map(x=>x.url.split('/').pop())};})()")
        print(info)
        sw=await pg.evaluate("navigator.serviceWorker&&navigator.serviceWorker.controller?'ctl':'no'")
        print('sw',sw)
        await ctx.unroute('https://**/*')
        await ctx.set_offline(True)
        await pg.reload()
        await pg.wait_for_timeout(1500)
        ok=False
        for i in range(60):
            try:
                ok=await pg.evaluate("!!(window.__ev&&window.__ev(\"OK\"))")
            except Exception as e: ok=False
            if ok:break
            await pg.wait_for_timeout(500)
        err=await pg.evaluate("typeof okErr!=='undefined'&&okErr?String(okErr.message||okErr):''")
        vol=await pg.evaluate("window.__ev(\"OK.getVolume(OK.makeBox(1,2,3))\")") if ok else None
        print('offline OK',ok,'err',err,'vol',vol)
        assert ok and abs(vol-6)<1e-9
        assert 'occt-wasm.wasm' in info['lib'] and 'index.js' in info['lib']
        await b.close()
asyncio.run(main())
