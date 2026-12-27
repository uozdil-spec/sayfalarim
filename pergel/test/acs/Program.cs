using System; using System.IO; using System.Linq; using System.Text; using System.Runtime.InteropServices.JavaScript;
using ACadSharp; using ACadSharp.IO; using ACadSharp.Objects;
public static partial class Acs {
  public static void Main(){}
  static string last="";
  [JSExport] public static string Notes()=>last;
  // DXF (ASCII or binary) bytes -> DWG bytes in the requested version (AC1032 = AutoCAD 2018)
  [JSExport] public static byte[] DxfToDwg(byte[] dxf, string ver){
    var sb=new StringBuilder();
    NotificationEventHandler nh=(s,e)=>{ if(sb.Length<20000) sb.Append(e.NotificationType).Append(": ").Append(e.Message).Append('\n'); };
    CadDocument doc; using(var ms=new MemoryStream(dxf)){ using var r=new DxfReader(ms,nh); doc=r.Read(); }
    FixPlotStyle(doc,sb);
    doc.Header.Version=Enum.Parse<ACadVersion>(ver);
    using var o=new MemoryStream(); var w=new DwgWriter(o,doc); w.OnNotification+=nh; w.Write();
    last=sb.ToString(); return o.ToArray();
  }
  // ACadSharp açık hata #1544: DxfReader ACAD_PLOTSTYLENAME girdilerini düşürür; AutoCAD bu DWG'yi açmaz. 'Normal' yer tutucu geri konur.
  static void FixPlotStyle(CadDocument doc, StringBuilder sb){
    if(doc.RootDictionary.TryGetEntry<CadDictionaryWithDefault>("ACAD_PLOTSTYLENAME",out var ps)&&!ps.EntryNames.Any()){var ph=new AcdbPlaceHolder();ps.Add("Normal",ph);ps.DefaultEntry=ph;sb.Append("Fix: ACAD_PLOTSTYLENAME Normal\n");}
  }
  [JSExport] public static byte[] DwgToDwg(byte[] dwg, string ver){
    var sb=new StringBuilder(); NotificationEventHandler nh=(s,e)=>{ if(sb.Length<20000) sb.Append(e.NotificationType).Append(": ").Append(e.Message).Append('\n'); };
    CadDocument doc; using(var ms=new MemoryStream(dwg)){ using var r=new DwgReader(ms,nh); doc=r.Read(); }
    doc.Header.Version=Enum.Parse<ACadVersion>(ver);
    using var o=new MemoryStream(); var w=new DwgWriter(o,doc); w.OnNotification+=nh; w.Write();
    last=sb.ToString(); return o.ToArray();
  }
}
