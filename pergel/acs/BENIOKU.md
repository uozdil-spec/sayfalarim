# DWG yazıcısı (AutoCAD 2018, AC1032)

- ACadSharp 3.8.67 — MIT, Copyright (c) 2021 Albert Domenech — https://github.com/DomCR/ACadSharp (LICENSE-ACadSharp.txt)
- .NET 8 WebAssembly çalışma zamanı — MIT, .NET Foundation and Contributors (LICENSE-dotnet.txt, THIRD-PARTY-NOTICES-dotnet.txt)
- `fw/` = `dotnet publish -c Release` çıktısındaki `wwwroot/_framework` (GitHub Pages `_` ile başlayan klasörü yayınlamadığı için adı `fw`) (acsdwg.csproj + Program.cs). Pergel yalnız ilk DWG kaydında, ayrı bir çalışanda (Web Worker) yükler.
- Dışa açık işlevler: `Acs.DxfToDwgFast(dxf, hızlı, sıra, "AC1032")`, `Acs.DxfToDwg`, `Acs.DwgToDwg`, `Acs.Notes()`, `Acs.Times()`.
- Düzeltmeler: ACAD_PLOTSTYLENAME 'Normal' geri konur (ACadSharp hata #1544), tabloda olmayan $DIMSTYLE → Standard.
