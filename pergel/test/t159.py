# t159: donatı penceresi üç durumlu sonuç (GEÇTİ/KALDI/EKSİK), rozetler, sınıflandırıcı
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    W=int(sys.argv[1]) if len(sys.argv)>1 else 1360
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, W)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        # sınıflandırıcı birim testi
        r=await ev(pg,"""(()=>{const T=[['Kesit yetersiz','k'],['Zemin: qo = 300 > qt = 250 kN/m² (TBDY 16.8.3, katsayılı yükler, γRv 1,4)','k'],
          ['Yatak katsayısı girilmedi: rijit temel varsayımıyla hesaplandı (Temeller › Zemin verileri)','e'],['Hareketli/kalıcı > 2: yöntem geçerli değil (11.4.4.2-e)','e'],
          ['Çift donatılı kesit (basınç donatısı alt donatıdan sağlandı)','b'],['tamamen yeni bilinmeyen mesaj','e'],['Sehim/çatlak denetimi hesaplanamadı','e'],
          ['Ve > 0,85·Aw·√fck (y): kesit büyütülmeli','k'],['Kazıkta çekme var; çevre sürtünmesi Qks girilmeden çekme denetlenemez','e'],['Bazı yük birleşimlerinde taban basıncı tüm tabanı kaplamıyor (ayrılma)','b']];
          return T.map(([m,k])=>[m,k,rcMsgK(m)]).filter(x=>x[1]!==x[2]);})()""")
        print('classifier mismatches',r); assert not r, r
        assert await ev(pg,"rcStat({ok:true,w:[]},'kiris')")=='gecti'
        assert await ev(pg,"rcStat({ok:false,w:[]},'kiris')")=='kaldi'
        assert await ev(pg,"rcStat({ok:true,w:['Çift donatılı kesit']},'kiris')")=='gecti'
        assert await ev(pg,"rcStat({ok:true,w:['x girilmedi','Kesit yetersiz']},'kiris')")=='kaldi'
        # örnek bina: her sekme
        out=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const res={};
          for(const t of ['kiris','kolon','perde','doseme','temel']){S.don=Object.assign({},RCDEF,S.don||{},{t,all:true});showDonati();
            const m=document.querySelector('#modal');const txt=m?m.innerText:'';const bad=m?m.querySelectorAll('button[data-i]').length:0;
            const badges=(txt.match(/GEÇTİ|KALDI|EKSİK/g)||[]).length;const sum=(txt.match(/Sonuç: .*/)||[''])[0];
            res[t]={rows:bad,badges,sum};closeModal(false);}
          // tanınmayan (varsayılan EKSİK) mesajlar
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),o={cc:25,pe:8},L=[...rcAll(R,null,o),...rcAllCol(R,null,o),...rcAllWall(R,null,o),...rcAllSlab(R,null,o),...rcAllFoot(R,null,fndOpt(S.don)),...rcAllTie(R,null,{})];
          const unk=new Set();for(const r of L)for(const x of r.w||[])if(!RCST.bilgi.test(x)&&!RCST.eksik.test(x)&&!RCST.kaldi.test(x))unk.add(x);
          res.unk=[...unk];return res;})()""")
        print(json.dumps(out,ensure_ascii=False,indent=1))
        assert not out['unk'], out['unk']
        assert out['kolon']['sum'].startswith('Sonuç: 24 GEÇTİ'), out['kolon']
        assert '12 EKSİK' in out['temel']['sum'], out['temel']   # zemin verisi yok → EKSİK
        for t in ['kiris','kolon','temel','doseme']:
            assert out[t]['rows']>0 and out[t]['sum'], (t,out[t])
            assert out[t]['badges']>=out[t]['rows'], (t,out[t])
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
