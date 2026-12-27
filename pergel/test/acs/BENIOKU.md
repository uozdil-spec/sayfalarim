# ACadSharp DWG yazıcısı — yalnız deneme (canlıda kullanılmaz)

- ACadSharp 3.8.67 (MIT, https://github.com/DomCR/ACadSharp), NuGet'ten; .NET 8 WebAssembly (yorumlayıcı, AOT yok).
- `_framework/` : `dotnet publish -c Release` çıktısı (acsdwg.csproj + Program.cs). Yükleyen: `t402_acs.js`.
- Dışa açık işlevler: `Acs.DxfToDwg(bytes, "AC1032")`, `Acs.DwgToDwg(bytes, ver)`, `Acs.Notes()`.
- .NET çalışma zamanı bileşenleri MIT (Microsoft). ACadSharp lisans metni: https://github.com/DomCR/ACadSharp/blob/master/LICENSE
