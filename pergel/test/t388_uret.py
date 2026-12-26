import ezdxf
d=ezdxf.new('R2018');msp=d.modelspace()
d.layers.add('KUTU',color=1);d.layers.add('YAZI',color=7)
X,Y,Z=100,60,50
P=[(x,y,z) for x in (0,X) for y in (0,Y) for z in (0,Z)]
for a in P:
  for b in P:
    if a<b and sum(1 for i in range(3) if a[i]!=b[i])==1: msp.add_line(a,b,dxfattribs={'layer':'KUTU'})
msp.add_text('UST',height=5,dxfattribs={'layer':'YAZI','insert':(20,30,0)})
h=msp.add_hatch(color=3,dxfattribs={'layer':'KUTU','elevation':(0,0,50)});h.paths.add_polyline_path([(0,0),(100,0),(100,60),(0,60)],is_closed=True)
lay=d.layouts.new('Uc boyut');lay.page_setup(size=(420,297),margins=(0,0,0,0),units='mm')
v1=lay.add_viewport(center=(110,150),size=(180,120),view_center_point=(50,25),view_height=100)
v1.dxf.view_direction_vector=(0,-1,0);v1.dxf.view_target_point=(0,0,0);v1.dxf.status=2
v2=lay.add_viewport(center=(310,150),size=(180,120),view_center_point=(0,0),view_height=200)
v2.dxf.view_direction_vector=(1,-1,1);v2.dxf.view_target_point=(50,30,25);v2.dxf.status=3
d.saveas('/home/user/sayfalarim/pergel/test/veri/t388_3b.dxf')
import math
n=(1/math.sqrt(3),-1/math.sqrt(3),1/math.sqrt(3));zx=(0*n[2]-1*n[1],1*n[0]-0*n[2],0);L=math.hypot(*zx);u=tuple(c/L for c in zx)
v=(n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0])
def iso(p):q=[p[i]-(50,30,25)[i] for i in range(3)];return (310+.6*sum(q[i]*u[i] for i in range(3)),150+.6*sum(q[i]*v[i] for i in range(3)))
print([ [round(c,6) for c in iso(p)] for p in [(0,0,0),(100,60,50),(100,0,0),(0,60,50)]]);print([[round(c,6) for c in iso(p)] for p in [(0,0,50),(100,0,50),(100,60,50),(0,60,50)]]);print([[round(c,6) for c in iso(p)] for p in [(20,30,0)]])
