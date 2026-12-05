# PERGEL — DEVAM BELGESİ (yeni sohbet buradan başlar) — 05.12.2026

## Yeni sohbette yapılacak (otomatik)
1. Bu dosyayı oku (YAPILANLAR.md'yi OKUMA; gerekirse grep).
2. Kullanıcı ChatGPT analizini yapıştıracak → ÖNCE onu maddele: her madde için "doğru/yanlış/zaten var" kontrolü (kodda grep + testte dene), sonra öncelik sırası + kısa plan sun, onay ("Devam") bekle.
3. HEDEF: programı daha ciddi ve güvenilir yapmak. Yeni özellikten çok: doğruluk, hata yakalama, doğrulama testleri, kullanıcıya güvenilir uyarı, kaydet/aç sağlamlığı, performans.
4. Kurallar CLAUDE.md'de (Türkçe, sade, kısa rapor; damga.py + commit + push + artifact güncelle).

## YAPILANLAR (özet; ayrıntı YAPILANLAR.md)
- Genel CAD: OCCT kesin katı, tarif (Claude eklentisi), referans düzlem/hizalama, model ağacı, salt okunur paylaşma, sulama/kot/şev, proje seti PDF.
- İnşaat çalışma alanı (8 adım): aks ağı, kat yöneticisi, kolon/kiriş/perde/döşeme/temel, duvar/kapı/pencere/merdiven, paftalar, 2B plan+3B pencere, metraj (beton/kalıp/duvar/sıva), analiz modeli (.s2k + kendi çözücü: statik, mod, CQC, ötelenme, düşey deprem, A1), Yeni bina sihirbazı, çakışmasız fiziksel model.
- Donatı (TS 500 + TBDY 2018): kiriş, kolon (P-M-M, SCWB), perde (Hcr, kesme sürtünmesi, bodrum), döşeme (kirişli, asmolen, kaset, kirişsiz, tabla/başlık, konsol, sehim), tekil/sürekli/radye temel (Winkler, oturma), bağ kirişi, kazıklı temel (taşıma, başlık, kazık donatısı, yanal), donatı metrajı.
- İstinat duvarı (T/L/ağırlık; TBDY 16.12; köşe birleşimi), TS 498:2021 yükler + kar.
- Hakediş (ÇŞB/KİK; fiyat farkı güncel Esaslar, revize birim fiyat, kesin hakediş, iş artışı limitleri, Excel), poz kütüphanesi (fiyatsız).
- Testler: pergel/test/t104–t157, tam regresyon geçti (04.12.2026). Artifact son sürüm 1796382531-d910 (publish öncesi get_artifact).

## YAPILACAKLAR (sıra kullanıcı/ChatGPT analiziyle belirlenecek)
A. ChatGPT analizi maddeleri (yapıştırılacak) — ÖNCELİKLİ.
B. Bekleyen kısa iş: çelik hasır (TS 4559) seçeneği+metraj, yoğunluk/nakliye tablosu, sac kg/m², çelik profil kütüphanesi (kaynak dosyaları kullanıcıdan YENİDEN İSTE; HE 360 AA gibi baskı hatalarını G/(A·0,785) ile denetle; ω tabloları eski).
C. Kullanım kılavuzları: her araç için çok basit yardım kartı (3–5 adım + ipucu), ana işlerde kısa adım animasyonu, TR+EN. Önce plan+onay.
D. Büyük başlıklar (her biri plan+onay): çelik yapılar (resmî yönetmelik metni gerek), ahşap (ÇŞB Ahşap Binalar Yön., TS 647 değil), yığma (2024 şartname), hafif çelik (yürürlük 1.1.2027).
E. Bilinen eksikler: istinat (nervürlü, su basıncı, donatı metrajı, kesit paftası), hakediş (mal alımı, ihzarat, md.9 süre uzatımı, 6/2), analiz (iç kuvvet CQC, perde kabuk, kirişe oturan kiriş), kesitte kot/ölçü yazıları, sahanlıklı merdiven, çıkma aracı, TS 498 md.16 yük azaltması, özel poz, PDF okuma, Yeni bina geri bildirimi, .s2k SAP2000 denemesi (kullanıcıda).
F0. Kaynaklar pergel/kaynak/ altında (TBDY, çelik yön., ahşap kılavuz, yığma, KİK, FF esasları; telifli TS/İMO/fiyat kitapları depoda YOK, gerekirse iste).
F. Yönetmelik: TBDY 2018 esas (2027 revizyonu çıkınca kullanıcı bildirir, hatırlatma yapma). Eksik metinler (yalnız o işe başlarken iste): çelik yapılar, hafif çelik, güçlendirme.

## Telifli belgeler (TS 500, TS 498, İMO tabloları, fiyat kitapları, sözlük vb.)
Depoda YOK (depo herkese açık). Kullanıcı 05.12.2026: yeni sohbet bunları bu sohbetten (05.12.2026, "Pergel devam belgesi") almaya çalışsın. Dene: geçmiş sohbet araçlarıyla (conversation_search/read_conversation) ve /mnt/user-data/uploads. Dosya içeriği gelmezse ASIL İŞ İÇİN GEREKEN belgeyi kullanıcıdan iste (hepsini değil).

## DENETİM İLERLEMESİ (05.12.2026, ChatGPT devir belgesi: 'MEVCUT PERGEL'İ KORU, TÜMÜ denetlenecek')
Kullanıcı 'Devam' dedi. Taban çizgisi: t3 + t104–t157 çalıştırıldı, 55/56 hatasız (t148 yalnız fiyat listesi dosyası depoda olmadığı için çalışamadı). DİKKAT: testlerin çoğu değer yazdırır, yalnız bazıları assert eder (t154 elle hesap assert'li); 'rc=0' doğruluk kanıtı değildir.
YAPILDI (t158): (1) PERGEL-001 istinat sonucu üç durumlu (istCalc out.st = gecti|kaldi|eksik, out.eks yapılmayan denetimler; UI turuncu EKSİK; out.ok eski anlamıyla 'yapılanlar geçti' kaldı) — istAg ok:true yanıltması giderildi; (2) PERGEL-002 radye boşluğu kesimi sessiz catch → hata ya da hacim azalmaması durumunda uyarı (HOLEFAIL); kesim hata fırlatmadan da başarısız olabiliyordu; (3) PERGEL-003 boolRun mesh yedeği → 'YAKLAŞIK' uyarısı.
SIRADAKİ: üç durumlu standardı diğer modüllere yaymak (kiriş/kolon/perde/döşeme/temel/kazık: eksik veri → EKSİK); sessiz catch'ler (rcWallSoil satır ~6311, rcSlabServ/slHoles ~6566: hata yutuluyor, sonuç eksik ama normal görünüyor); geometri test matrisi (hacim analitik + STEP geri okuma); DXF AC1009 (R12) nesne türü turu (ELLIPSE/SPLINE/LWPOLYLINE kaybı?); OpenCascade ön önbellek (sw.js yalnız three'yi önceden yüklüyor, occt ilk çevrimiçi kullanımda 'pg-lib'e giriyor); IFC kapsamı; performans/mobil.
YAPILDI (t159, 05.12.2026): Donatı penceresinde her eleman GEÇTİ/KALDI/EKSİK rozeti + sekme özeti (rcMsgK/rcStat/rcStBadge/rcStSum; RCST.bilgi|eksik|kaldi düzenli ifadeleri; tanınmayan uyarı → EKSİK). Yeni uyarı metni eklerken RCST'ye uyduğunu t159'daki 'unk' listesiyle denetle. Sessiz catch'ler (perde SCWB, rcWallSoil, rcSlabServ, slHoles) artık 'hesaplanamadı' uyarısı → EKSİK. Örnek bina: kiriş 34/0/0, kolon 24/0/0, döşeme 12/0/0, temel 17 GEÇTİ + 12 EKSİK (zemin verisi yok).
SIRADAKİ: geometri test matrisi (hacim/alan analitik + STEP geri okuma), DXF R12 nesne türü turu, OpenCascade çevrimdışı ön önbellek, kazık/analiz penceresi (showSolve) için de durum satırı.
YAPILDI (t160, t161, 05.12.2026): GEOMETRİ MATRİSİ t160 — kutu/silindir/koni/küre/L prizma/delikli prizma/döndürülmüş kutu hacim+alan, boolRun birleştir/çıkar/kesiştir, 4 kenar yuvarlatma/pah (OCC fillet/chamfer), xfEnt taşı/döndür/aynala/ölçekle, exportSTEP → importStep hacim+alan: 19/19 formülle 1e-7 tam. DXF t161 — çizgi/daire/yay/kapalı çoklu çizgi/Türkçe yazı yaz-oku birebir. HATA DÜZELTİLDİ (PERGEL-004): dxfString 'axg'/'axl' (akslar) default dalına düşüp buildObj mesh bulamadığından DXF'e HİÇ yazılmıyordu → dim grubuyla LINE + TEXT. NOT: aks kesikli çizgisi parça parça LINE (örnek binada 894) — ileride tek LINE + DASHDOT çizgi tipi. DXF R12 sınırları (bilinçli): elips → POLYLINE, katılar → 3DFACE üçgenleri (kesin geometri için STEP), tarama desenleri → LINE, ölçüler patlatılmış.
SIRADAKİ: OpenCascade çevrimdışı ön önbellek (sw.js), aks DXF çizgi tipi, analiz penceresi (showSolve) ve kazık durum satırı, IFC kapsamı (yok?), performans/mobil, koyu tema + EN turu.
