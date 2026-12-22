# Everything outside the main building: ground, pool, fountains, lawns, trees, lamps, louvres, tower and the other buildings.
# mk.py joins this file into full.py after build.py and furn.py, so you can use their helpers: box, prism, seg, cyl, quad, lathe, rod, sq, tpl, put.
# Read docs/OUTSIDE.md first. Keep LV='0 Outside' for everything here. It gives the outside its own light picture, light/light_site.jpg.
ORN=random.Random(13)   # only for the outside. never use RN here, it belongs to the furniture

# ---------------------------------------------------------------- pieces that repeat
def tube(pts,r0,r1,mat):   # bent branch or stalk
    n=len(pts)-1; [rod(p,q,r0+(r1-r0)*i/n,mat,6) for i,(p,q) in enumerate(zip(pts,pts[1:]))]
@tpl('palm',(.35,.35,3))
def _():
    H=5.4; n=14; r=[(.36,0),(.3,.35),(.24,1.6),(.23,4.4),(.3,5.0),(.26,H)]
    for (r0,z0),(r1,z1) in zip(r,r[1:]):
        for j in range(n): a,e=2*math.pi*j/n,2*math.pi*(j+1)/n; m='img:trunk:0:0'; UV.setdefault((LV,m),[]).extend([(j/n*2,z0*.7),((j+1)/n*2,z0*.7),((j+1)/n*2,z1*.7),(j/n*2,z1*.7)]); add([(r0*math.cos(a),r0*math.sin(a),z0),(r0*math.cos(e),r0*math.sin(e),z0),(r1*math.cos(e),r1*math.sin(e),z1),(r1*math.cos(a),r1*math.sin(a),z1)],[(0,1,2,3)],m)
    for k in range(48):   # t is the angle from straight up. the last ones are dry and hang down
        a=k*2.4; t=.12+2.0*(k/40)**.8 if k<40 else ORN.uniform(2.55,2.9); dry=k>=40; L=1.15 if not dry else .45; W=.98 if not dry else .6
        d=(math.cos(a)*math.sin(t),math.sin(a)*math.sin(t),math.cos(t)); s=(-math.sin(a),math.cos(a),0); o=(.12*math.cos(a),.12*math.sin(a),H-.12); c=tuple(o[i]+d[i]*L for i in range(3))
        if not dry: rod(o,c,.016,'leaf2',6)
        u=(d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]); f='fandry' if dry else 'fan'; m=f'img:{f}:0:1'
        P=lambda x,y:(lambda q:(c[0]+s[0]*x*W+d[0]*y+u[0]*abs(x)*.3,c[1]+s[1]*x*W+d[1]*y+u[1]*abs(x)*.3,c[2]+d[2]*y+u[2]*abs(x)*.3-q))(.5*y*y*(1 if t<2 else .1))
        for x0,x1 in((-1,0),(0,1)):
            for y0,y1 in((0,.6),(.6,1.15)): UV.setdefault((LV,m),[]).extend([((x0+1)/2,y0/1.15),((x1+1)/2,y0/1.15),((x1+1)/2,y1/1.15),((x0+1)/2,y1/1.15)]); add([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],[(0,1,2,3)],m)
@tpl('tree',(.25,.25,2))
def _():
    tube([(0,0,0),(.03,.02,.8),(0,.03,1.6)],.075,.06,'bark')
    for k in range(6): a=k*1.05; tube([(0,.03,1.5),(.3*math.cos(a),.3*math.sin(a),2.0),(.75*math.cos(a),.75*math.sin(a),2.35+.25*(k%2))],.04,.02,'bark')
    for k in range(230):
        u=1-2*(k+.5)/230; a=k*2.39996; r=ORN.uniform(.55,1.02)*(1+.09*math.sin(3*a)*math.cos(2*u)); q=math.sqrt(1-u*u); c=(1.12*r*q*math.cos(a),1.12*r*q*math.sin(a),2.5+.86*r*u)
        n=[c[0]+ORN.uniform(-.7,.7),c[1]+ORN.uniform(-.7,.7),(c[2]-2.5)*1.3+ORN.uniform(-.7,.7)]; l=math.hypot(*n) or 1; n=[i/l for i in n]; b_=ORN.uniform(0,6.28); e1=(-n[1],n[0],0) if abs(n[2])<.95 else (1,0,0); l=math.hypot(*e1); e1=[i/l for i in e1]; e2=[n[1]*e1[2]-n[2]*e1[1],n[2]*e1[0]-n[0]*e1[2],n[0]*e1[1]-n[1]*e1[0]]; w=ORN.uniform(.27,.4)
        quad([tuple(c[i]+w*(x*(e1[i]*math.cos(b_)+e2[i]*math.sin(b_))+y*(e2[i]*math.cos(b_)-e1[i]*math.sin(b_))) for i in range(3)) for x,y in((-1,-1),(1,-1),(1,1),(-1,1))],'foli',0,True)
@tpl('bollard',(.14,.14,.8))
def _(): B(0,0,.12,.12,0,.8,'frame')
@tpl('jet')
def _(): [quad([(-.45*math.cos(a),-.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),2.6),(-.45*math.cos(a),-.45*math.sin(a),2.6)],'spray',0,True) for a in(0,math.pi/3,2*math.pi/3)]

# ---------------------------------------------------------------- ground and pool
LV='0 Outside'
box(-30,-62,72,30,-.5,-.02,'plaza'); [box(*a,-.5,-.02,'plaza') for a in((-170,-190,-30,170),(72,-190,210,170),(-30,-190,72,-62),(-30,30,72,170))]
px0,px1,py0,py1=3,39,-52,-17   # fountain pool, position and size estimated from photo K01
for a in((px0-.5,py0-.5,px1+.5,py0),(px0-.5,py1,px1+.5,py1+.5),(px0-.5,py0,px0,py1),(px1,py0,px1+.5,py1)): box(*a,-.02,.4,'stone')
box(px0,py0,px1,py1,-.02,.28,'water')
for a in((-40,-60,-14,-12),(56,-60,82,-12),(-40,-6,-16,30),(56,-6,82,30),(-12,30,60,44),(3,-66,39,-56)):
    box(*a,-.02,.12,'lawn'); [box(*q,-.02,.18,'stone') for q in((a[0]-.25,a[1]-.25,a[2]+.25,a[1]),(a[0]-.25,a[3],a[2]+.25,a[3]+.25),(a[0]-.25,a[1],a[0],a[3]),(a[2],a[1],a[2]+.25,a[3]))]
for k in range(22): a=((-39,-59,-15,-13),(57,-59,81,-13),(-39,-5,-17,29),(57,-5,81,29),(-11,31,59,43))[k%5]; put('palm' if k%3==0 else 'tree',ORN.uniform(a[0],a[2]),ORN.uniform(a[1],a[3]),.1,ORN.uniform(0,360))
for x in(-6,-1.5,3,8,13,30,35,40,45,49): put('tree',x,-8.6)
for x in(-7,49): [put('palm',x+ORN.uniform(-.5,.5),y,0,ORN.uniform(0,360)) for y in(-17,-29,-41,-53)]
for x in range(-4,48,4): put('bollard',x,-14.2)
for x,y in((9,-22),(15,-30),(21,-22),(21,-40),(27,-30),(33,-22),(33,-42),(9,-42)): put('jet',x,y,.28)

# ---------------------------------------------------------------- on the front of the main building: tower and louvres
box(21.0,ff(22)-2.35,23.25,ff(22)-.08,5.9,19,'brick'); box(21.0,ff(22)-2.35,23.25,ff(22)-.08,19,25,'rusth')
skip=lambda z:[(20.9,23.35)]+([(9.2,13.5)] if z>8.3 else [])+([(29.7,33.9)] if z<11.9 else [])
z=5.55
while z<16.95:
    x=FL[0]-.6
    for a,b in sorted(skip(z))+[(FR[0]+.6,0)]:
        if a>x: seg(FL,FR,x-FL[0],a-FL[0],.1,z,z+.055,'louver',False,-.62)
        x=b
    for p,q in((FL,BL),(FR,BR)): seg(p,q,-.6,3.5,.1,z,z+.055,'louver',False,-.55 if p is FR else .55)
    z+=.36
for x in (-1,1.8,4.57,7,14.7,17.2,19.76,24.93,27.3,34.9,37.4,40.05,42.4): seg(FL,FR,x-FL[0]-.04,x-FL[0]+.04,.06,5.4,16.95,'louver',False,-.55)

