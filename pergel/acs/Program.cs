// Pergel: DXF -> DWG (AutoCAD 2018 = AC1032) with ACadSharp (MIT, https://github.com/DomCR/ACadSharp).
// Runs in the browser (WebAssembly, in a Web Worker); the drawing never leaves the computer.
using System; using System.IO; using System.Linq; using System.Text; using System.Globalization; using System.Collections.Generic;
using System.Runtime.InteropServices.JavaScript;
using ACadSharp; using ACadSharp.IO; using ACadSharp.Objects; using ACadSharp.Entities; using ACadSharp.Tables; using CSMath;
public static partial class Acs {
  public static void Main(){}
  static string last=""; static double tr,tf,tw;
  [JSExport] public static string Notes()=>last;
  [JSExport] public static string Times()=>tr.ToString("F0",CultureInfo.InvariantCulture)+","+tf.ToString("F0",CultureInfo.InvariantCulture)+","+tw.ToString("F0",CultureInfo.InvariantCulture);
  [JSExport] public static byte[] DxfToDwg(byte[] dxf, string ver)=>Run(dxf,null,null,ver);
  // fast: model-space LINE/CIRCLE/ARC/POINT/LWPOLYLINE written by Pergel as "code\nvalue\n" pairs (each starts with 0/TYPE),
  // seq: one char per model-space entity in drawing order: 'D' = next entity of the DXF, 'F' = next fast entity.
  [JSExport] public static byte[] DxfToDwgFast(byte[] dxf, string fast, string seq, string ver)=>Run(dxf,fast,seq,ver);
  static byte[] Run(byte[] dxf,string fast,string seq,string ver){
    var sb=new StringBuilder(); NotificationEventHandler nh=(s,e)=>{ if(sb.Length<20000) sb.Append(e.NotificationType).Append(": ").Append(e.Message).Append('\n'); };
    var sw=System.Diagnostics.Stopwatch.StartNew();
    CadDocument doc; using(var ms=new MemoryStream(dxf)){ using var r=new DxfReader(ms,nh); doc=r.Read(); }
    tr=sw.Elapsed.TotalMilliseconds; sw.Restart();
    if(!string.IsNullOrEmpty(fast)) AddFast(doc,fast,seq,sb);
    tf=sw.Elapsed.TotalMilliseconds; sw.Restart();
    FixDoc(doc,sb); Risks(doc,sb);
    doc.Header.Version=Enum.Parse<ACadVersion>(ver);
    using var o=new MemoryStream(); var w=new DwgWriter(o,doc); w.OnNotification+=nh; w.Write();
    tw=sw.Elapsed.TotalMilliseconds; last=sb.ToString(); return o.ToArray();
  }
  // ACadSharp open bug #1544: DxfReader drops the entries of ACAD_PLOTSTYLENAME; AutoCAD does not open such a DWG. Put "Normal" back.
  // $DIMSTYLE naming a style that is not in the table makes DwgWriter throw: fall back to Standard.
  static void FixDoc(CadDocument doc, StringBuilder sb){
    if(doc.RootDictionary.TryGetEntry<CadDictionaryWithDefault>("ACAD_PLOTSTYLENAME",out var ps)&&!ps.EntryNames.Any()){var ph=new AcdbPlaceHolder();ps.Add("Normal",ph);ps.DefaultEntry=ph;sb.Append("Fix: ACAD_PLOTSTYLENAME Normal\n");}
    try{var _=doc.Header.CurrentDimensionStyle;}catch{doc.Header.CurrentDimensionStyleName="Standard";sb.Append("Fix: DIMSTYLE Standard\n");}
  }
  // Objects for which ACadSharp has open bugs where AutoCAD rejects the written DWG (#1545 MINSERT, #1297 framed MTEXT, #1277 annotative MLEADER, #1321 TABLE)
  static void Risks(CadDocument doc, StringBuilder sb){
    int mi=0,mt=0,ml=0,tb=0;
    void scan(IEnumerable<Entity> L){foreach(var e in L){
      if(e is Insert i&&(i.RowCount>1||i.ColumnCount>1))mi++;
      else if(e is TableEntity)tb++;
      else if(e is MultiLeader)ml++;
      else if(e is MText m&&((int)m.BackgroundFillFlags&16)!=0)mt++;}}
    foreach(var br in doc.BlockRecords)scan(br.Entities);
    if(mi>0)sb.Append("RISK: MINSERT "+mi+"\n");if(mt>0)sb.Append("RISK: MTEXTFRAME "+mt+"\n");if(ml>0)sb.Append("RISK: MULTILEADER "+ml+"\n");if(tb>0)sb.Append("RISK: TABLE "+tb+"\n");
  }
  static double D(string s)=>double.Parse(s,NumberStyles.Float,CultureInfo.InvariantCulture);
  static System.Reflection.MethodInfo HS=typeof(CadObject).GetProperty("Handle").GetSetMethod(true);
  // keep the handle Pergel wrote, so the file is the same as the one made through the DXF reader
  static void SetH(CadObject o,ulong h){HS.Invoke(o,new object[]{h});}
  static void AddFast(CadDocument doc,string fast,string seq,StringBuilder sb){
    var lines=fast.Split('\n');var made=new List<Entity>();
    var LY=new Dictionary<string,Layer>(StringComparer.OrdinalIgnoreCase);foreach(var l in doc.Layers)LY[l.Name]=l;
    var LT=new Dictionary<string,LineType>(StringComparer.OrdinalIgnoreCase);foreach(var l in doc.LineTypes)LT[l.Name]=l;
    int k=0;
    while(k+1<lines.Length){
      if(lines[k]!="0"){k++;continue;}
      string type=lines[k+1];k+=2;
      string lay="0",lt=null;short aci=-1;long tc=-1;short lw=-999;double lts=double.NaN;int tra=-1;ulong hd=0;
      var p=new double[6];double r=0,a1=0,a2=0,cw=double.NaN,el=0;int fl=0;var V=new List<LwPolyline.Vertex>();LwPolyline.Vertex cur=null;
      while(k+1<lines.Length&&lines[k]!="0"){
        int c=int.Parse(lines[k],CultureInfo.InvariantCulture);string v=lines[k+1];k+=2;
        switch(c){
          case 5:hd=Convert.ToUInt64(v,16);break; case 330:case 100:break;
          case 8:lay=v;break; case 6:lt=v;break; case 62:aci=short.Parse(v,CultureInfo.InvariantCulture);break; case 420:tc=long.Parse(v,CultureInfo.InvariantCulture);break;
          case 370:lw=short.Parse(v,CultureInfo.InvariantCulture);break; case 48:lts=D(v);break; case 440:tra=int.Parse(v,CultureInfo.InvariantCulture);break;
          case 10:if(type=="LWPOLYLINE"){cur=new LwPolyline.Vertex(new XY(D(v),0));V.Add(cur);}else p[0]=D(v);break;
          case 20:if(type=="LWPOLYLINE")cur.Location=new XY(cur.Location.X,D(v));else p[1]=D(v);break;
          case 30:p[2]=D(v);break; case 11:p[3]=D(v);break; case 21:p[4]=D(v);break; case 31:p[5]=D(v);break;
          case 40:if(type=="LWPOLYLINE")cur.StartWidth=D(v);else r=D(v);break;
          case 41:cur.EndWidth=D(v);break; case 42:cur.Bulge=D(v);break;
          case 50:a1=D(v);break; case 51:a2=D(v);break;
          case 90:break; case 70:fl=int.Parse(v,CultureInfo.InvariantCulture);break; case 43:cw=D(v);break; case 38:el=D(v);break;
          default: throw new Exception("fast: code "+c+" in "+type);
        }
      }
      Entity e;
      switch(type){
        case "LINE":e=new Line(new XYZ(p[0],p[1],p[2]),new XYZ(p[3],p[4],p[5]));break;
        case "CIRCLE":e=new Circle(new XYZ(p[0],p[1],p[2]),r);break;
        case "ARC":{var a=new Arc();a.Center=new XYZ(p[0],p[1],p[2]);a.Radius=r;a.StartAngle=a1*Math.PI/180;a.EndAngle=a2*Math.PI/180;e=a;break;}
        case "POINT":e=new Point(new XYZ(p[0],p[1],p[2]));break;
        case "LWPOLYLINE":{var q=new LwPolyline(V);q.Flags=(LwPolylineFlags)fl;if(!double.IsNaN(cw))q.ConstantWidth=cw;q.Elevation=el;e=q;break;}
        default: throw new Exception("fast: type "+type);
      }
      if(!LY.TryGetValue(lay,out var L)){L=new Layer(lay);doc.Layers.Add(L);LY[lay]=L;}e.Layer=L;
      if(lt!=null&&LT.TryGetValue(lt,out var T))e.LineType=T;
      if(tc>=0)e.Color=new Color((byte)((tc>>16)&255),(byte)((tc>>8)&255),(byte)(tc&255));else if(aci>=0)e.Color=new Color(aci);
      if(lw!=-999)e.LineWeight=(LineWeightType)lw; if(!double.IsNaN(lts))e.LineTypeScale=lts; if(tra>=0)e.Transparency=Transparency.FromAlphaValue(tra);
      if(hd!=0)SetH(e,hd);made.Add(e);
    }
    var old=doc.Entities.ToList();
    if(seq==null||seq.IndexOf('F')<0||seq.LastIndexOf('D')<seq.IndexOf('F')){foreach(var e in made)doc.Entities.Add(e);}
    else{
      // keep the drawing order: take the DXF-read entities out and put everything back in Pergel's order
      var oh=old.Select(e=>e.Handle).ToList();
      // remove from the end: the collection then refills its freed places front to back, so it lists the entities in the order they are added again
      for(int i=old.Count-1;i>=0;i--)doc.Entities.Remove(old[i]);for(int i=0;i<old.Count;i++)SetH(old[i],oh[i]);
      int di=0,fi=0;foreach(var ch in seq){if(ch=='F'){if(fi<made.Count)doc.Entities.Add(made[fi++]);}else if(di<old.Count)doc.Entities.Add(old[di++]);}
      while(di<old.Count)doc.Entities.Add(old[di++]);while(fi<made.Count)doc.Entities.Add(made[fi++]);
      sb.Append("Order: "+seq.Length+"\n");
    }
    if(made.Count>0)sb.Append("Fast: "+made.Count+"\n");
  }
  [JSExport] public static byte[] DwgToDwg(byte[] dwg, string ver){
    var sb=new StringBuilder(); NotificationEventHandler nh=(s,e)=>{ if(sb.Length<20000) sb.Append(e.NotificationType).Append(": ").Append(e.Message).Append('\n'); };
    CadDocument doc; using(var ms=new MemoryStream(dwg)){ using var r=new DwgReader(ms,nh); doc=r.Read(); }
    doc.Header.Version=Enum.Parse<ACadVersion>(ver);
    using var o=new MemoryStream(); var w=new DwgWriter(o,doc); w.OnNotification+=nh; w.Write();
    last=sb.ToString(); return o.ToArray();
  }
}
