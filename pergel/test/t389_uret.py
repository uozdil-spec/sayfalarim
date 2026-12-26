"""t389 deneme dosyaları: ezdxf ACIS yazıcısıyla (kendi verimiz) R2000 SAT ve R2018 SAB DXF.
Çalıştır: python3 t389_uret.py  →  veri/t389_2000.dxf, veri/t389_2018.dxf
Beklenen (formülle): kutu 10×20×30 = 6000, L prizma alan (40·10 + 10·20 = 600) × 5 = 3000,
kare bölge 7×7 = 49, x ekseni çevresinde sin = 0,6 eğik (yükseklik farkı 4,2; SAT 6 anlamlı hane yazdığı için köşeler tam ondalık seçildi)."""
import ezdxf, math
from ezdxf.render import forms
from ezdxf.render.mesh import MeshBuilder
from ezdxf.acis import api as acis
from ezdxf.math import Matrix44
def bodies():
    box=forms.cube().scale(10,20,30).translate(5,10,15)           # 0..10 × 0..20 × 0..30
    L=[(0,0),(40,0),(40,10),(10,10),(10,30),(0,30)]                 # L: 40·10 + 10·20 = 600
    pr=forms.extrude(forms.translate(L,(100,0)),[(0,0,0),(0,0,5)],close=True,caps=True)
    T=Matrix44.chain(Matrix44.x_rotate(math.atan2(0.6,0.8)),Matrix44.translate(200,0,3))
    sq=MeshBuilder();sq.add_face(list(T.transform_vertices([(0,0,0),(7,0,0),(7,7,0),(0,7,0)])))
    return [('3DSOLID',acis.body_from_mesh(box)),('3DSOLID',acis.body_from_mesh(MeshBuilder.from_builder(pr))),('REGION',acis.body_from_mesh(sq))]
for ver,nm,sab in [('R2000','veri/t389_2000.dxf',False),('R2018','veri/t389_2018.dxf',True)]:
    d=ezdxf.new(ver);m=d.modelspace()
    for t,b in bodies():
        e=m.add_3dsolid() if t=='3DSOLID' else m.add_region()
        if sab: acis.export_dxf(e,[b])
        else: acis.export_dxf(e,[b])
    d.saveas(nm);print(nm)
