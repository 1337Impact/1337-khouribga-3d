
# ================================================================ furniture, fittings, murals
RN=random.Random(13); [RN.random() for _ in range(1470)]   # the outside used these numbers before it moved to outside.py. skipping them keeps every piece where it was
_rod=rod
def rod(p,q,r,mat,n=8): _rod(p,q,r,mat,max(n,8))
LIB={}   # pieces that use the detailed models in lib/lib.blend: (model, x, y, z, turn, scale)
def quad(v4,img,em=0,alpha=False):   # corners: bottom left, bottom right, top right, top left as seen
    m=f'img:{img}:{em}:{int(alpha)}'; UV.setdefault((LV,m),[]).extend([(0,0),(1,0),(1,1),(0,1)]); add(list(v4),[(0,1,2,3)],m)
def pic(p,q,z0,z1,img,off=.085,em=0,alpha=False):   # p is the left end, q the right end for someone facing it
    L=math.dist(p,q); n=((q[1]-p[1])/L*off,-(q[0]-p[0])/L*off); a=(p[0]+n[0],p[1]+n[1]); b=(q[0]+n[0],q[1]+n[1]); quad([(*a,z0),(*b,z0),(*b,z1),(*a,z1)],img,em,alpha)
def paint(p,q,z0,z1,mat,holes=(),off=.082):
    global NOCOL
    L=math.dist(p,q); n=((q[1]-p[1])/L*off,-(q[0]-p[0])/L*off); k=NOCOL; NOCOL=True; wall((p[0]+n[0],p[1]+n[1]),(q[0]+n[0],q[1]+n[1]),z0,z1,mat,[(*h,None) for h in holes],t=.012); NOCOL=k
def sq(cx,cy,cz,a,b,c,mat,e=.4,f=.4,n=14,m=8):   # soft box, ball or cushion
    sp=lambda v,k:math.copysign(abs(v)**k,v); vs=[(cx,cy,cz-c)]
    for i in range(1,m):
        t=-math.pi/2+math.pi*i/m
        for j in range(n): w=2*math.pi*j/n; vs.append((cx+a*sp(math.cos(t),e)*sp(math.cos(w),f),cy+b*sp(math.cos(t),e)*sp(math.sin(w),f),cz+c*sp(math.sin(t),e)))
    vs.append((cx,cy,cz+c)); N=len(vs)-1; I=lambda i,j:1+(i-1)*n+j%n
    add(vs,[(0,I(1,j+1),I(1,j)) for j in range(n)]+[(N,I(m-1,j),I(m-1,j+1)) for j in range(n)]+[(I(i,j),I(i,j+1),I(i+1,j+1),I(i+1,j)) for i in range(1,m-1) for j in range(n)],mat)
def lathe(cx,cy,prof,mat,n=16):   # prof: (radius, z) from bottom to top
    vs=[(cx+r*math.cos(2*math.pi*j/n),cy+r*math.sin(2*math.pi*j/n),z) for r,z in prof for j in range(n)]; k=len(prof)
    add(vs,[tuple(reversed(range(n))),tuple(range((k-1)*n,k*n))]+[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(k-1) for j in range(n)],mat)
b=lambda *a:box(*a)
def B(cx,cy,w,d,z0,z1,mat): box(cx-w/2,cy-d/2,cx+w/2,cy+d/2,z0,z1,mat)
def cone(p,q,r0,r1,mat,n=8):
    d=[y-x for x,y in zip(p,q)]; L=math.sqrt(sum(c*c for c in d)); d=[c/L for c in d]; h=(0,0,1) if abs(d[2])<.9 else (1,0,0); cr=lambda a,b:(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]); u=cr(d,h); l=math.sqrt(sum(c*c for c in u)); u=[c/l for c in u]; v=cr(d,u)
    vs=[tuple(e[i]+r*(math.cos(2*math.pi*k/n)*u[i]+math.sin(2*math.pi*k/n)*v[i]) for i in range(3)) for e,r in((p,r0),(q,r1)) for k in range(n)]; add(vs,[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(k,n+k,n+(k+1)%n,(k+1)%n) for k in range(n)],mat)
FOOT={}
def tpl(name,foot=None):   # register a reusable piece, drawn at the origin and facing +x. foot: width x, depth y, height for collisions
    def deco(fn):
        global LV,NOCOL
        k=LV,NOCOL; LV,NOCOL='T:'+name,True; fn(); LV,NOCOL=k; FOOT[name]=foot; return fn
    return deco
def put(name,x,y,z=0,rot=0,col=True):
    INST.append((name,'9' if LV in('0 Outside','0 Arcade') else LV[0],x,y,z,rot)); f=FOOT[name]
    if f and col:
        c,s=math.cos(math.radians(rot)),math.sin(math.radians(rot)); w,d,h=f[0]/2,f[1]/2,f[2]; prism([(x+c*a-s*e,y+s*a+c*e) for a,e in((-w,-d),(w,-d),(w,d),(-w,d))],z,z+h,None)

def office(seat,mesh):
    def f():
        sq(0,0,.47,.24,.24,.045,seat,.4,.45,12,6); sq(-.25,0,.86,.035,.22,.27,mesh,.5,.5,12,6); rod((-.2,0,.45),(-.27,0,.7),.025,'plastic',6); rod((0,0,.1),(0,0,.44),.03,'steelD',8)
        for k in range(5): a=k*2*math.pi/5; x,y=.29*math.cos(a),.29*math.sin(a); rod((0,0,.12),(x,y,.08),.02,'plastic',5); B(x,y,.05,.05,0,.06,'plastic')
        for s in(-1,1): rod((-.05,s*.27,.45),(-.05,s*.27,.66),.015,'plastic',5); B(0,s*.27,.24,.06,.66,.69,'plastic')
    return f
for n in('office','bluechair'): LIB[n]=[('office',0,0,0,0,1)]; tpl(n)(lambda:None)
@tpl('imac')
def _():
    b(.24,.14,.42,.34,0,.003,'plastic')   # mouse pad
    # Phase 5A.1 workstation cabling and ports (replaces the phase-2 floating chin boxes, foot LED and loose cables).
    #  - power (black, 6 mm): leaves the power port plate on the right side of the back (+y, below the vents), hangs down
    #    behind the display, lands on the desk behind the stand foot and runs to the back edge of the table;
    #  - network (black, 4.8 mm): comes through the stand's cable hole, lands behind the foot and runs to the back edge
    #    on the -y side;
    #  - keyboard (white, 3.8 mm): leaves the back face of the keyboard at its centre, sweeps around the -y side of the
    #    foot, runs behind it, crosses under the right side of the display and climbs the curved back shell into the
    #    USB port plate below the vents (y 0.226, z 0.150), so it visibly connects the keyboard to the computer.
    # All desk points sit at z = cable radius, stay inside x >= -0.1795 (the table5 back edge is at local x -0.18, the
    # cable ends are flush with it) and clear of the foot (x -0.109..0.092, |y| <= 0.106), the stand hole (y 0, z 0.12),
    # the decorations (local x .076...224, |y| >= .115) and each other; checked by check_cables.py.
    def wire(pts,r,mat):
        for u,v in zip(pts,pts[1:]): rod(u,v,r,mat,12)   # 12 sides: 30 degree facets stay smooth under the 38 degree sharp-angle rule
    wire([(0.0262,0.262,0.1500),(0.0210,0.263,0.1475),(0.0120,0.262,0.1350),(0.0000,0.260,0.1120),(-0.0140,0.257,0.0850),(-0.0340,0.252,0.0550),(-0.0600,0.245,0.0280),(-0.0920,0.236,0.0100),(-0.1220,0.226,0.0036),(-0.1460,0.212,0.0032),(-0.1630,0.192,0.0030),(-0.1730,0.168,0.0030),(-0.1780,0.145,0.0030),(-0.1795,0.125,0.0030)],.0030,'black')   # power
    wire([(-0.062,0.000,0.124),(-0.082,0.000,0.122),(-0.094,0.001,0.111),(-0.102,0.003,0.088),(-0.110,0.005,0.055),(-0.122,0.005,0.026),(-0.140,0.002,0.0080),(-0.160,-0.016,0.0030),(-0.168,-0.050,0.0026),(-0.172,-0.090,0.0026),(-0.176,-0.130,0.0026),(-0.1795,-0.160,0.0026)],.0024,'black')   # network, through the stand hole
    wire([(0.2585,0.000,0.0070),(0.2500,0.000,0.0062),(0.2410,-0.004,0.0038),(0.2320,-0.016,0.0024),(0.2180,-0.045,0.0019),(0.1960,-0.080,0.0019),(0.1680,-0.106,0.0019),(0.1350,-0.122,0.0019),(0.0950,-0.130,0.0019),(0.0500,-0.133,0.0019),(0.0050,-0.133,0.0019),(-0.0400,-0.131,0.0019),(-0.0800,-0.127,0.0019),(-0.108,-0.120,0.0019),(-0.126,-0.104,0.0019),(-0.134,-0.082,0.0019),(-0.137,-0.052,0.0019),(-0.138,-0.018,0.0019),(-0.138,0.016,0.0019),(-0.136,0.050,0.0019),(-0.133,0.085,0.0019),(-0.127,0.112,0.0019),(-0.112,0.140,0.0019),(-0.092,0.165,0.0019),(-0.066,0.188,0.0019),(-0.036,0.205,0.0019),(-0.006,0.217,0.0019),(0.018,0.224,0.0020),(0.034,0.226,0.0022),(0.0378,0.226,0.0019),(0.0378,0.226,0.0150),(0.0378,0.226,0.0450),(0.0378,0.226,0.0750),(0.0375,0.226,0.0900),(0.0331,0.226,0.1000),(0.0298,0.226,0.1100),(0.0272,0.226,0.1200),(0.0251,0.226,0.1300),(0.0231,0.226,0.1400),(0.0222,0.226,0.1500)],.0019,'white')   # keyboard -> USB port
    # port plates on the back shell, projected onto the imac mesh 0.6 mm proud and facing -x: power (y .252..272,
    # z .1444..1554) and USB (y .2196..2326, z .1464..1534), both below the vent banks
    add([(0.0257,0.25208,0.15542),(0.02848,0.27209,0.15543),(0.02994,0.27208,0.14442),(0.02733,0.25207,0.14441)],[(0,1,2,3)],'black')
    add([(0.02215,0.21957,0.1534),(0.02361,0.23257,0.1534),(0.02476,0.23257,0.1464),(0.02341,0.21956,0.14639)],[(0,1,2,3)],'black')
    # soft elliptical contact shadow under the mouse on the pad (alpha gradient texture img:mouseshadow:0:1)
    UV.setdefault((LV,'img:mouseshadow:0:1'),[]).extend([(0,0),(1,0),(1,1),(0,1)])
    add([(.255,.197,.0034),(.405,.197,.0034),(.405,.283,.0034),(.255,.283,.0034)],[(0,1,2,3)],'img:mouseshadow:0:1')
    # Phase 5A rear ventilation: two banks of seven thin dark slots on the lower back, left and right of the stand,
    # laid on the curved back shell. x(y,z) = C0 + C1*z + C2*y^2 + C3*|y|^2.5 + C4*|y|^3 + C5*z*y^2 + C6*z*|y|^2.5
    # is a least-squares fit to the imac mesh of lib.blend over y 0.095..0.22, z 0.158..0.205 (max error 0.34 mm, rms
    # 0.13 mm); the slots sit 0.6 mm proud of it and face -x. They belong to the imac template like the pad and cables.
    VC=(0.053014,-0.249605,-1.563157,3.907476,-2.001158,6.193774,-8.585889)
    def back(y,z,off=0.0):
        a=abs(y); sg=1 if y>=0 else -1
        x=VC[0]+VC[1]*z+VC[2]*y*y+VC[3]*a**2.5+VC[4]*a**3+VC[5]*z*y*y+VC[6]*z*a**2.5
        dy=2*VC[2]*y+sg*(2.5*VC[3]*a**1.5+3*VC[4]*a*a)+2*VC[5]*z*y+sg*2.5*VC[6]*z*a**1.5
        dz=VC[1]+VC[5]*y*y+VC[6]*a**2.5; l=math.sqrt(1+dy*dy+dz*dz)
        return (x-off/l,y+off*dy/l,z+off*dz/l)
    for side in(-1,1):
        for k in range(7):
            zc=0.168+k*0.0042; vs=[]; fs=[]
            for i in range(5):
                y=side*(0.112+i*(0.205-0.112)/4)
                vs+=[back(y,zc-0.0009,0.0006),back(y,zc+0.0009,0.0006)]
            for i in range(4):
                q=(2*i,2*i+2,2*i+3,2*i+1)
                fs.append(tuple(reversed(q)) if side>0 else q)   # normal -x, seen from behind the iMac
            add(vs,fs,'black')
LIB['imac']=[('imac',0,0,0,0,1),('kb',.32,0,0,0,1),('mouse',.33,.24,.003,0,1)]
@tpl('table5',(.8,3.5,.75))
def _():
    e=[(.1*math.cos(a),.1*math.sin(a)) for a in(0,math.pi/8,math.pi/4,3*math.pi/8,math.pi/2)]; c=[(.3+x,1.65+y) for x,y in e]+[(-.3-y,1.65+x) for x,y in e]+[(-.3-x,-1.65-y) for x,y in e]+[(.3+y,-1.65-x) for x,y in e]
    prism(c,.675,.75,'white'); b(-.3,-1.6,.3,1.6,.62,.675,'white')
    for y in(-1.3,0,1.3): b(-.3,y-.06,.3,y+.06,0,.62,'plastic'); b(-.32,y-.07,.32,y+.07,0,.02,'plastic')
@tpl('hightable',(.75,1.35,1.02))
def _():
    b(-.375,-.675,.375,.675,.98,1.03,'dwood')
    for y in(-.45,.45): B(0,y,.08,.08,.03,.98,'black'); B(0,y,.6,.1,0,.03,'black')
@tpl('stool')
def _():
    lathe(0,0,[(.17,.70),(.18,.74)],'dwood',14)
    for k in range(4): a=math.pi/4+k*math.pi/2; rod((.12*math.cos(a),.12*math.sin(a),.71),(.2*math.cos(a),.2*math.sin(a),0),.012,'black',5)
    for k in range(4): a,c=math.pi/4+k*math.pi/2,math.pi/4+(k+1)*math.pi/2; rod((.18*math.cos(a),.18*math.sin(a),.25),(.18*math.cos(c),.18*math.sin(c),.25),.009,'black',4)
@tpl('table4',(.75,1.1,.74))
def _(): b(-.375,-.55,.375,.55,.71,.74,'grey'); rod((0,0,.03),(0,0,.71),.035,'black'); B(0,0,.55,.06,0,.03,'black'); B(0,0,.06,.7,0,.03,'black')
def chair(shell,leg):
    def f():
        sq(0,0,.45,.22,.22,.025,shell,.3,.4,12,4); sq(-.22,0,.68,.02,.21,.16,shell,.4,.4,12,6)
        for x,y in((.17,.17),(.17,-.17),(-.18,.17),(-.18,-.17)): rod((x,y,.44),(x*1.2,y*1.2,0),.013,leg,5)
        for y in(-.17,.17): rod((-.18,y,.44),(-.22,y,.6),.012,leg,5)
    return f
for n,c,l in(('chairblack','plastic','black'),('chairw','white','steel'),('chairy','yellow','steel'),('chairg','lime','steel'),('chairo','orange','steel'),('chairskin','skin','steel')): tpl(n)(chair(c,l))
@tpl('spike',(.8,.8,.7))
def _():
    sq(0,0,.42,.42,.42,.24,'yellow',.8,.9,18,10); sq(-.27,0,.66,.17,.4,.24,'yellow',.8,.8,18,10); sq(.03,.33,.58,.32,.12,.14,'yellow',.8,.8,14,8); sq(.03,-.33,.58,.32,.12,.14,'yellow',.8,.8,14,8)
    for k in range(4): a=math.pi/4+k*math.pi/2; cone((.2*math.cos(a),.2*math.sin(a),.28),(.42*math.cos(a),.42*math.sin(a),0),.04,.012,'white',6)
    for y,z in((-.5,.8),(.5,.8),(0,1.0)): cone((-.25,y*.75,z-.12),(-.42,y*1.15,z+.1),.035,.006,'white',6)
@tpl('armgrey',(.8,.8,.6))
def _():
    sq(0,0,.3,.36,.38,.12,'grey',.4,.4); sq(-.33,0,.52,.1,.4,.3,'grey',.4,.4); [sq(0,s*.38,.42,.36,.08,.16,'grey',.4,.4) for s in(-1,1)]; [rod((x,y,.2),(x,y,0),.02,'dwood',5) for x in(-.28,.28) for y in(-.3,.3)]
for n,c in(('pink','pink'),('yel','yellow'),('teal','teal'),('gr','lgrey')): tpl('cube'+n)(lambda c=c:sq(0,0,.22,.21,.21,.22,c,.15,.15,12,6))
def hexp(c): return lambda:(lathe(0,0,[(.33,0),(.36,.05),(.36,.24),(.33,.29)],c,6),lathe(0,0,[(.2,.29),(.24,.32),(.24,.44),(.2,.48)],'lblue' if c!='lblue' else 'white',16))
tpl('hexa',(.6,.6,.45))(hexp('navy')); tpl('hexb',(.6,.6,.45))(hexp('sofab')); tpl('hexc',(.6,.6,.45))(hexp('grey'))
for n,c in(('red','red'),('blue','baf'),('green','leaf'),('grey','grey'),('lime','lime'),('sky','lblue')): tpl('bean'+n)(lambda c=c:(sq(0,0,.28,.45,.42,.28,c,.9,.9,14,8),sq(-.2,0,.55,.24,.32,.26,c,.95,.9,14,8)))
@tpl('gpouf')
def _(): sq(-.25,0,.2,.32,.36,.2,'lime',.4,.9); sq(.28,.05,.2,.34,.32,.2,'lime',.4,.9)
@tpl('lowtable',(.55,1.3,.36))
def _(): sq(0,0,.34,.28,.65,.02,'brown',.3,.7,16,4); [rod((x*.18,y*.45,.33),(x*.24,y*.55,0),.02,'brown',5) for x in(-1,1) for y in(-1,1)]
@tpl('wobble')
def _(): lathe(0,0,[(.2,0),(.17,.05),(.06,.12),(.06,.36),(.19,.42),(.19,.46)],'lime',14)
@tpl('bench',(.4,1.4,.45))
def _(): b(-.2,-.7,.2,.7,.4,.46,'brown'); [b(-.18,y-.04,.18,y+.04,0,.4,'osb') for y in(-.6,.6)]
# lamps and ceilings. z=0 is the lamp level
@tpl('disc')
def _(): lathe(0,0,[(.5,.0),(.5,.09)],'black',24); lathe(0,0,[(.46,-.006),(.46,.0)],'lamp',24); rod((0,0,.09),(0,0,.9),.006,'black',4)
@tpl('discw')
def _(): lathe(0,0,[(.42,0),(.42,.05)],'white',24); rod((0,0,.05),(0,0,.9),.006,'black',4)
@tpl('ring')
def _():
    n=24; [prism([(r*math.cos(a),r*math.sin(a)) for r,a in((.34,2*math.pi*k/n),(.42,2*math.pi*k/n),(.42,2*math.pi*(k+1)/n),(.34,2*math.pi*(k+1)/n))],0,.07,'black') for k in range(n)]; [rod((x,0,.07),(x,0,.9),.005,'black',4) for x in(-.38,.38)]
@tpl('tube')
def _(): b(-.035,-.75,.035,.75,0,.045,'lamp'); b(-.045,-.76,.045,.76,.045,.08,'white'); [rod((0,y,.08),(0,y,.4),.004,'black',4) for y in(-.6,.6)]
@tpl('star')
def _():
    for k in range(4): a=k*math.pi/2+math.pi/4; c,s=math.cos(a),math.sin(a); prism([(c*r-s*w,s*r+c*w) for r,w in((.05,-.03),(.75,-.03),(.75,.03),(.05,.03))],0,.05,'lamp')
    B(0,0,.9,.9,.05,.07,'white')
@tpl('sqlamp')
def _(): B(0,0,.6,.6,0,.03,'lamp'); B(0,0,.66,.66,.01,.05,'white')
@tpl('framelamp')
def _(): [b(*q,-.02,.1,'white') for q in((-.6,-.6,.6,-.42),(-.6,.42,.6,.6),(-.6,-.42,-.42,.42),(.42,-.42,.6,.42))]; B(0,0,.84,.84,.02,.05,'lamp')
for n,c in(('bafb','baf'),('bafl','bafl'),('bafw','lgrey')): tpl(n)(lambda c=c:(b(-.025,-.6,.025,.6,0,.42,c),[rod((0,y,.42),(0,y,.6),.004,'black',4) for y in(-.5,.5)]))
@tpl('boxbaf')
def _(): B(0,0,.55,1.15,0,.26,'white')
@tpl('spot')
def _(): lathe(0,0,[(.09,-.004),(.09,.01)],'lamp',12)
# machines, games
# the vending machines. items.json says what they sell and where, tex5.py makes the pictures and tex/items.json, the outline of every product
import json
VEND=json.load(open('items.json')); GOODS=json.load(open('tex/items.json')); IMG='img:items:0:0'
def skin(vs,fs,uv,m=IMG): UV.setdefault((LV,m),[]).extend(uv[i] for f in fs for i in f); add(vs,fs,m)
def goods(n,x=0,y=0,z=0,upright=False,back=True,k=1,seg=8):   # a product around its middle, facing +x. upright turns a long pack on its end. back=False leaves out the side nobody sees
    g=GOODS[n]; L,W=(s*k for s in g['size']); u0,v0,u1,v1=g['cell']; tall=g['long']=='y'; pack=n in('betop','king','eyoo','capri','genova','bono'); line=[(s,w) for s,w in g['line']]; line=[(0,.001)]+line+[(1,.001)] if not pack else line
    for side in((1,-1) if back else (1,)):
        vs=[];uv=[]
        for s,w in line:
            for j in range(seg+1):
                a=math.pi*j/seg; c=-math.cos(a)*w; d=(.15*W+.004)*max(0,1-abs(2*s-1)**5)**.6*max(0,math.sin(a))**.7+.0008 if pack else math.sin(a)*w*W; q=.5+c*side
                p,h,t=(c*W,(.5-s)*L,(q,s)) if tall else ((s-.5)*L*side,c*W*side,(s,.5-c*side)); 
                if upright and not tall: p,h=-h,p
                vs.append((x+d*side,y+p,z+h)); uv.append((u0+t[0]*(u1-u0),1-(v0+t[1]*(v1-v0))))
        n_=seg+1; fs=[(i*n_+j,i*n_+j+1,(i+1)*n_+j+1,(i+1)*n_+j) for i in range(len(line)-1) for j in range(seg)]
        A,B,C=(vs[i] for i in fs[len(fs)//2][:3]); nx=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1])
        if nx*side<0: fs=[f[::-1] for f in fs]
        skin(vs,fs,uv)
for n in GOODS:
    if n[:3]!='tag': tpl('item_'+n)(lambda n=n:goods(n))
FRONT=json.load(open('tex/fronts.json'))
def knob(x0,x1,y,z,r,mat,n=20): P=[(y+r*math.cos(2*math.pi*k/n),z+r*math.sin(2*math.pi*k/n)) for k in range(n)]; add([(x0,*p) for p in P]+[(x1,*p) for p in P],[tuple(range(n,2*n))]+[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)],mat)   # a round button that points at you
def face(name,img,x,y0,y1,z0,z1,em=0): u0,v0,u1,v1=FRONT[name]; skin([(x,y0,z0),(x,y1,z0),(x,y1,z1),(x,y0,z1)],[(0,1,2,3)],[(u0,v0),(u1,v0),(u1,v1),(u0,v1)],f'img:{img}:{em}:0')   # one part of a picture, flat, facing +x
def curved(name,img,X,y0,y1,z0,z1,em=0,n=8):   # the same on a round front
    u0,v0,u1,v1=FRONT[name]
    for k in range(n): a,c=(y0+(y1-y0)*t/n for t in(k,k+1)); s,t=(u0+(u1-u0)*i/n for i in(k,k+1)); skin([(X(a),a,z0),(X(c),c,z0),(X(c),c,z1),(X(a),a,z1)],[(0,1,2,3)],[(s,v0),(t,v0),(t,v1),(s,v1)],f'img:{img}:{em}:0')
def shell(y0,y1,z0,z1,X,back,mat,holes=(),arch=(0,0),n=10):   # a moulded front. X gives how far it stands out at y. holes: (y0,y1,z0,z1,depth to go back to). arch: how much the bottom and top bend outwards in the middle
    ys=sorted({round(y0+(y1-y0)*k/n,4) for k in range(n+1)}|{round(v,4) for h in holes for v in h[:2]}); zs=sorted({z0,z1}|{v for h in holes for v in h[2:4]}); V=[];F=[];at={}; m=(y0+y1)/2; r=(y1-y0)/2; bow=lambda y:1-((y-m)/r)**2
    def p(x,y,z):
        k=(round(x,5),round(y,5),round(z,5))
        if k not in at: at[k]=len(V); V.append(k)
        return at[k]
    q=lambda *a:F.append(tuple(p(*c) for c in a)); Z=lambda y,z:z-arch[0]*bow(y) if z==z0 else z+arch[1]*bow(y) if z==z1 else z; inn=lambda y,z:next((h for h in holes if h[0]-1e-4<y<h[1]+1e-4 and h[2]<z<h[3]),None)
    for a,c in zip(ys,ys[1:]):
        for d,e in zip(zs,zs[1:]):
            h=inn((a+c)/2,(d+e)/2)
            if not h: q((X(a),a,Z(a,d)),(X(c),c,Z(c,d)),(X(c),c,Z(c,e)),(X(a),a,Z(a,e))); continue
            if d==h[2]: q((h[4],a,d),(h[4],c,d),(X(c),c,d),(X(a),a,d))
            if e==h[3]: q((X(a),a,e),(X(c),c,e),(h[4],c,e),(h[4],a,e))
        q((back,a,Z(a,z0)),(back,c,Z(c,z0)),(X(c),c,Z(c,z0)),(X(a),a,Z(a,z0))); q((X(a),a,Z(a,z1)),(X(c),c,Z(c,z1)),(back,c,Z(c,z1)),(back,a,Z(a,z1)))
    for h in holes:
        a,c=round(h[0],4),round(h[1],4)
        for d,e in zip(zs,zs[1:]):
            if h[2]<=d and e<=h[3]: q((X(a),a,d),(X(a),a,e),(h[4],a,e),(h[4],a,d)); q((X(c),c,e),(X(c),c,d),(h[4],c,d),(h[4],c,e))
    for d,e in zip(zs,zs[1:]): q((X(y0),y0,Z(y0,e)),(X(y0),y0,Z(y0,d)),(back,y0,Z(y0,d)),(back,y0,Z(y0,e))); q((X(y1),y1,Z(y1,d)),(X(y1),y1,Z(y1,e)),(back,y1,Z(y1,e)),(back,y1,Z(y1,d)))
    add(V,F,mat)
def pillar(y0,y1,k,name,lcd,keys,x=.305):   # the round column of the Necta machines, from top to bottom: badge, empty bay, display with coin slot, coin return. k: how much taller than the Kikko
    c,r=(y0+y1)/2,(y1-y0)/2; X=lambda y:x+.04*(1-abs((y-c)/r)**2.6*.82); w=.055; f=x+.010; e=X(c+w)
    shell(y0,y1,1.369*k,1.70*k,X,.2,'plastic',[(c-w,c+w,1.384*k,1.604*k,f)]); curved(name,'necta',lambda y:X(y)+.0012,c-w,c+w,1.622*k,1.686*k,.45); b(.2,c-w-.004,f,c+w+.004,1.38*k,1.608*k,'black');
    shell(y0,y1,.661*k,1.366*k,X,.2,'plastic',[(c-w,c+w,.937*k,1.352*k,f)]); b(.2,c-w-.004,f,c+w+.004,.933*k,1.356*k,'black'); face(lcd,'necta',f+.003,c-.036,c+.036,1.300*k,1.3186*k,1.1); b(f,c-.038,f+.0025,c+.038,1.298*k,1.3206*k,'gloss')
    knob(f,f+.006,c-.014,1.112*k,.008,'steel',12); b(f,c+.009,f+.006,c+.015,1.094*k,1.13*k,'steelD'); b(f+.006,c+.0108,f+.0066,c+.0132,1.098*k,1.126*k,'black')
    if keys: face('keys','necta',f+.004,c-.045,c+.045,.957*k,1.056*k,.8); b(f,c-.048,f+.0035,c+.048,.953*k,1.06*k,'plastic')
    else: face('coins','necta',f+.004,c-.05,c+.05,.95*k,1.035*k,.3); b(f,c-.052,f+.0035,c+.052,.946*k,1.039*k,'plastic')
    z=.445*k; shell(y0,y1,.129*k,.658*k,X,.2,'plastic',[(c-w,c+w,z-.055,z+.055,f-.02)]); b(.2,c-w-.004,f-.02,c+w+.004,z-.059,z+.059,'black'); knob(f-.02,f+.008,c,z,.028,'lgrey',28)
    o=[(e-.001,c-w,z-.055),(e-.001,c+w,z-.055),(e-.001,c+w,z+.055),(e-.001,c-w,z+.055)]; n=[(f-.012,c-.03,z-.03),(f-.012,c+.03,z-.03),(f-.012,c+.03,z+.03),(f-.012,c-.03,z+.03)]; add(o+n,[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],'plastic')
    shell(y0,y1,.084*k,.126*k,X,.2,'plastic'); shell(y0,y1,.015,.081*k,X,.2,'plastic')
def vents(y0,y1,z0,z1,x,n): b(.2,y0,x-.03,y1,z0,z1,'black'); [prism([(x-.032,y0),(x,y0),(x,y1),(x-.032,y1)],z0+(i+.12)*(z1-z0)/n,z0+(i+.62)*(z1-z0)/n,'plastic') for i in range(n)]
def cupbay(m,x,w):   # where the cup stands: a steel grid, the ring that holds the cup, the two spouts and a small lamp. everything around it is built by the caller
    y0,y1,z0,z1=m['niche']; c=(y0+y1)/2; b(.13,y0-.004,.14,y1+.004,z0-.01,z1+.01,'black'); b(.14,y0+.006,x-.012,y1-.006,z0,z0+.008,'steelD'); [b(.15,y0+.016+k*.016,x-.02,y0+.022+k*.016,z0+.008,z0+.011,'black') for k in range(int((y1-y0-.03)/.016))]
    b(.17,c-.05,.29,c+.05,z1-.035,z1,'plastic'); [rod((.24,c+s*.014,z1-.06),(.24,c+s*.014,z1-.03),.006,'steel',8) for s in(-1,1)]; b(.262,c-.05,.272,c+.05,z1-.046,z1-.03,'gloss'); b(.2,y0+.012,.28,y1-.012,z1-.006,z1-.001,'lamp')
    f=lambda a,c_,d,e:b(.13,a,x,c_,d,e,'plastic'); h=w/2-.002; f(-h,h,.13,z0); f(-h,h,z1,1.6); f(-h,y0,z0,z1); f(y1,h,z0,z1)
@tpl('coffeeart',(.70,.54,1.7))
def _():   # a Necta Kikko in "Art of the Break" dress, 540 by 1700 by 690 mm. every size comes from the front view in Necta's leaflet, where one unit is .6725 mm
    m=VEND['machines']['coffeeart']; y0,y1,z0,z1=m['niche']; Y=lambda p:(p-413)*.0006725; Z=lambda p:(2550-p)*.0006725; L,R=Y(20),Y(602); bx=m['x']-.004
    b(-.345,-.267,.13,.267,.03,1.69,'lgrey'); [lathe(x,y,[(.022,0),(.022,.012),(.012,.03)],'plastic',12) for x in(-.31,.24) for y in(-.23,.23)]; b(.13,-.267,.29,-.265,.03,1.69,'lgrey'); b(.13,.265,.29,.267,.03,1.69,'lgrey')
    cupbay(m,.3,.528); b(.13,-.264,.3,.264,1.6,1.692,'plastic'); [b(.1,.267,.16,.271,z-.05,z+.05,'steel') for z in(.35,1.52)]   # the hinges
    face('top','necta',.3055,L,R,Z(515),Z(30),.42); face('low','necta',.3055,L,R,Z(2353),Z(1570),.42); [b(.3,L-.001,.305,R+.001,a,c,'plastic') for a,c in((Z(2353),Z(1500)),(Z(560),Z(30)))]
    X=lambda y:.314+.034*(1-((y-(L+R)/2)/((R-L)/2))**2); C=(Y(85),Y(548),Z(1160),Z(568),bx); H=(Y(147),y1+.01,Z(1525),Z(1185),.30); shell(L,R,Z(1575),Z(512),X,.29,'plastic',[C,H],(.024,.022),14)
    b(.3,C[0]-.002,bx,C[1]+.002,C[2]-.002,C[3]+.002,'gloss'); b(.296,Y(150),.331,Y(192),z0-.004,z1+.004,'gloss'); b(.29,y1,.304,y1+.012,z0-.006,z1+.004,'gloss')   # the sheet behind the buttons, the handle of the little door
    u0,v0,u1,v1=FRONT['bars']; w,h=Y(532)-Y(100),54*.0006725; n=12; e=lambda t:h/2*.965*(.66+.34*(1-(2*t-1)**2))*(1 if .02<t<.98 else .72)
    for r,z in enumerate([m['rows'][0]+.0419]+m['rows']):   # nine bars. the first one is for sugar
        ts=[0,.02]+[.02+.96*k/n for k in range(1,n)]+[.98,1]; ts=[0,.0201]+ts[2:-2]+[.9799,1]; o=[(t,-e(t)) for t in ts]+[(t,e(t)) for t in ts[::-1]]; N=len(o); P=[(Y(100)+t*w,z+q) for t,q in o]; x=m['x']
        add([(x,*q) for q in P]+[(bx,*q) for q in P],[(i,N+i,N+(i+1)%N,(i+1)%N) for i in range(N)],'alu'); skin([(x,*q) for q in P],[tuple(range(N))],[(u0+(u1-u0)*t,v1-(v1-v0)*(r+.5-q/h)/9) for t,q in o],'img:necta:0.55:0')
        for s in(.04,.96): knob(x,x+.0025,Y(100)+s*w,z,.0052,'cream' if r==0 else 'brown',10)
    y,z=Y(66),Z(1352); shell(Y(21),Y(113),Z(1408),Z(1298),lambda q:X(q)+.006,.3,'gloss',n=4); knob(X(y),X(y)+.011,y,z,.012,'steel',20); knob(X(y)+.011,X(y)+.0118,y,z,.006,'steelD',10)
    b(.2,-.262,.305,Y(600),Z(2420),Z(2356),'plastic'); vents(-.262,Y(596),.03,Z(2424),.306,5); pillar(Y(604),Y(808),1,'kikko','lcd',False)
@tpl('coffee',(.70,.60,1.83))
def _():   # floors 2 and 3: a black machine with glowing letters
    m=VEND['machines']['coffee']; y0,y1,z0,z1=m['niche']; x=.324; u0,v0,u1,v1=FRONT['first']; W=.3; T,D=1.83,.12
    b(-.345,-W,.13,W,.02,T,'plastic'); cupbay(m,x-.002,.6); b(.13,-.298,x-.002,.298,1.6,T-.002,'plastic'); b(.13,-W,x+.004,-.296,D,T,'gloss'); b(.13,.296,x+.004,W,D,T,'gloss'); b(.13,-W,x-.03,W,.02,D,'black'); b(.2,-W,x-.004,W,.02,D-.012,'plastic')
    for a,c,d,e in((-.296,.296,z1,T-.004),(-.296,.296,D,z0),(-.296,y0,z0,z1),(y1,.296,z0,z1)): vs=[(x,a,d),(x,c,d),(x,c,e),(x,a,e)]; skin(vs,[(0,1,2,3)],[(u0+(u1-u0)*(y+W)/.6,v0+(v1-v0)*(z-D)/(T-D)) for _,y,z in vs],'img:coffee:0.6:0')
    q=FRONT['box']; b(x-.01,q[0],x+.0025,q[1],q[2],q[3],'gloss'); face('names','coffee',m['x']-.001,q[0]+.003,q[1]-.003,q[2]+.003,q[3]-.003,.85); [b(x-.01,a,x+.006,c,z0-.008,z1+.008,'steelD') for a,c in((y0-.008,y0),(y1,y1+.008))]; [b(x-.01,y0-.008,x+.006,y1+.008,a,c,'steelD') for a,c in((z0-.008,z0),(z1,z1+.008))]
    b(x,.212,x+.004,.286,1.342,1.366,'gloss'); face('lcd3','coffee',x+.0045,.2135,.2845,1.3445,1.3635,1.1); b(x,.228,x+.006,.27,1.215,1.265,'steelD'); b(x+.006,.2465,x+.0068,.2515,1.223,1.257,'black'); b(x,.222,x+.004,.276,.56,.62,'plastic'); knob(x,x+.008,.249,.59,.02,'alu',24); knob(x,x+.006,.268,1.0,.009,'steel',14)
def snack(name):   # a Necta Snakky. the one in the cantine has its own pillar with a display and keys, the one on floor 1 listens to the coffee machine beside it
    def f():
        m=VEND['machines'][name]; y0,y1=m['from'],m['to']; own=y1<.2; T=1.83; a,c=y0-.045,y1+.045; g0,g1=.44,1.79; e=.345 if own else c
        b(-.39,a,-.02,e,.03,T,'lgrey'); b(-.02,a,.34,a+.03,.03,T,'lgrey'); b(-.02,c-.03,.34,c,.03,T,'lgrey'); b(-.02,a+.03,.34,c-.03,.03,g0-.02,'black'); b(-.02,a+.03,.34,c-.03,g1+.02,T,'black'); [lathe(x,y,[(.022,0),(.022,.012),(.012,.03)],'plastic',12) for x in(-.35,.28) for y in(a+.04,e-.04)]
        # the silver frame leans in towards the glass
        o=[(a,g0-.045),(c,g0-.045),(c,T),(a,T)]; n=[(y0-.004,g0),(y1+.004,g0),(y1+.004,g1),(y0-.004,g1)]; k=[(a+.012,g0-.033),(c-.012,g0-.033),(c-.012,T-.012),(a+.012,T-.012)]; add([(.34,*p) for p in o]+[(.384,*p) for p in o]+[(.388,*p) for p in k]+[(.358,*p) for p in n]+[(.34,*p) for p in n],[(r*4+i,r*4+(i+1)%4,r*4+4+(i+1)%4,r*4+4+i) for r in range(4) for i in range(4)],'alu')
        b(.34,a+.004,.372,c-.004,.135,g0-.047,'plastic'); b(.372,a+.05,.376,c-.05,.17,.355,'gloss'); b(.372,a+.04,.379,c-.04,.158,.166,'plastic'); s=(a+c)/2; b(.372,s-.07,.392,s+.07,.366,.376,'steel'); b(.2,a+.004,.36,c-.004,.1,.132,'plastic'); vents(a+.004,c-.004,.03,.098,.366,3)   # the flap you push to reach the tray, its handle, the vents
        if own: b(-.02,c,.2,e,.03,T,'lgrey'); b(.18,c,.32,e,.03,T-.004,'plastic'); pillar(c+.001,e,T/1.7,'snakky','lcds',True,.335)
        b(-.019,a+.03,-.014,c-.03,g0-.02,g1+.02,'cooler'); b(.32,y0-.012,.33,y0-.002,g0+.01,g1-.01,'lamp'); b(.32,y1+.002,.33,y1+.012,g0+.01,g1-.01,'lamp'); b(.18,y0,.33,y1,g1+.012,g1+.018,'lamp')
        for r,(z,high,L) in enumerate(m['rows']):
            w=(y1-y0)/len(L); b(-.01,y0-.012,.32,y1+.012,z-.008,z,'steel'); b(.32,y0-.012,.325,y1+.012,z-.024,z+.006,'white')
            for j,n in enumerate(L):
                y=y0+(j+.5)*w; g=GOODS[n]; tall,wide=g['size']; q=GOODS['tag'+str(VEND['items'][n]['price'])]['cell']; skin([(.3256,y-.026,z-.021),(.3256,y+.026,z-.021),(.3256,y+.026,z+.003),(.3256,y-.026,z+.003)],[(0,1,2,3)],[(q[0],1-q[3]),(q[2],1-q[3]),(q[2],1-q[1]),(q[0],1-q[1])])
                if j: b(.0,y0+j*w-.001,.31,y0+j*w+.001,z,z+.03,'steel')
                for i,x in enumerate((.265,.17)):
                    if w>.25: [goods(n,x,y,z+.036+s*.071,back=False,k=1.3,seg=6) for s in((0,1) if not i else (1,))]   # the wide slots hold packs on their side
                    else: goods(n,x+(.02 if g['long']=='x' or n=='genova' else 0),y,z+tall/2,True,False,1,6 if i else 8)
        b(.352,y0-.005,.356,y1+.005,g0,g1,'glass')
    return f
tpl('snack',(.78,.62,1.83))(snack('snack')); tpl('snackc',(.78,.69,1.83))(snack('snackc'))
@tpl('water',(.34,.34,1.3))
def _(): B(0,0,.32,.32,0,1.0,'plastic'); lathe(0,0,[(.09,1.0),(.14,1.05),(.14,1.15),(.132,1.17),(.14,1.19),(.14,1.36),(.1,1.42)],'jug',24); B(.165,0,.012,.24,.55,.88,'black'); [B(.185,y,.04,.03,.76,.8,c) for y,c in((-.05,'red'),(.05,'baf'))]; B(.18,0,.06,.2,.55,.57,'steel')
@tpl('bin')
def _(): lathe(0,0,[(.16,0),(.19,.55),(.17,.6)],'red',16); lathe(0,0,[(.18,.6),(.12,.68)],'plastic',16)
@tpl('ext')
def _(): lathe(0,0,[(.07,.1),(.075,.12),(.075,.5),(.03,.57)],'red',12); B(.02,0,.1,.04,.57,.64,'plastic')
@tpl('foosball',(.75,1.4,.9))
def _():
    b(-.37,-.7,.37,.7,.62,.88,'black'); b(-.31,-.64,.31,.64,.8,.885,'felt'); [B(x,y,.09,.09,0,.62,'black') for x in(-.3,.3) for y in(-.6,.6)]
    for k in range(8):
        y=-.55+k*.157; rod((-.55,y,.93),(.55,y,.93),.009,'steel',5); rod(((.55 if k%2 else -.68),y,.93),((.68 if k%2 else -.55),y,.93),.018,'plastic',6); [B(x,y,.03,.03,.86,.97,'red' if k%2 else 'baf') for x in(-.18,0,.18)]
@tpl('billiard',(1.4,2.6,.85))
def _():
    b(-.7,-1.3,.7,1.3,.55,.82,'white'); b(-.6,-1.2,.6,1.2,.8,.83,'felt'); [b(*q,.82,.88,'white') for q in((-.7,-1.3,.7,-1.18),(-.7,1.18,.7,1.3),(-.7,-1.3,-.58,1.3),(.58,-1.3,.7,1.3))]
    [cone((x,y,.55),(x*1.02,y*1.02,0),.13,.07,'white',8) for x in(-.5,.5) for y in(-1.05,1.05)]; [lathe(x,y,[(.05,.879),(.05,.884)],'plastic',10) for x in(-.62,.62) for y in(-1.22,0,1.22)]
    for k,(x,y,c) in enumerate(((0,-.5,'white'),(.1,.5,'red'),(-.12,.62,'yellow'),(.02,.62,'yellow'),(.16,.62,'red'),(-.2,.74,'red'),(-.06,.74,'yellow'),(.08,.74,'black'),(.3,.1,'red'))): sq(x,y,.857,.027,.027,.027,c,1,1,8,6)
@tpl('smalltable',(.6,.6,.45))
def _(): B(0,0,.6,.6,.41,.46,'white'); [B(x,y,.05,.05,0,.41,'white') for x in(-.27,.27) for y in(-.27,.27)]
# a chess set that stands on a table. white sits at -x and black at +x, like the two chairs. board.js finds the tables by this name, so never rename it
@tpl('chess')
def _():
    S=.045; at=lambda f,r:((r-3.5)*S,(3.5-f)*S); T=.018   # file and rank from 0, seen by white. T is the top of the board
    b(-.2,-.2,.2,.2,0,T-.002,'dwood')
    for f in range(8):
        for r in range(8): x,y=at(f,r); add([(x-S/2,y-S/2,T),(x+S/2,y-S/2,T),(x+S/2,y+S/2,T),(x-S/2,y+S/2,T)],[(0,1,2,3)],'cream' if (f+r)%2 else 'brown')
    foot=[(.0165,0),(.0165,.004),(.012,.008)]
    body={'p':[(.0065,.014),(.0055,.021),(.0085,.0235),(.0055,.025),(.0088,.030),(.0088,.034),(.0055,.0385),(.001,.040)],
          'r':[(.0095,.014),(.0085,.032),(.0125,.035),(.0125,.046),(.0085,.046),(.0085,.042),(.001,.042)],
          'b':[(.0075,.014),(.006,.034),(.0105,.037),(.006,.039),(.0095,.046),(.0085,.052),(.004,.058),(.0035,.0595),(.001,.063)],
          'q':[(.0085,.014),(.0065,.044),(.0115,.047),(.0075,.049),(.0125,.064),(.009,.0645),(.004,.067),(.0045,.070),(.001,.073)],
          'k':[(.009,.014),(.007,.046),(.0125,.049),(.008,.051),(.0125,.066),(.0095,.069),(.001,.071)]}
    head=[(-.010,.006),(.011,.006),(.008,.018),(.002,.026),(.006,.029),(.013,.027),(.016,.032),(.011,.042),(.004,.049),(.001,.054),(-.003,.048),(-.010,.040),(-.012,.026)]   # a horse from the side, looking at +x
    for m,s,back,front in(('white',1,0,1),('black',-1,7,6)):
        for f in range(8):
            x,y=at(f,front); lathe(x,y,[(q,T+z) for q,z in foot+body['p']],m,10)
            x,y=at(f,back); k='rnbqkbnr'[f]
            if k=='n':
                lathe(x,y,[(q,T+z) for q,z in foot],m,10); n=len(head); w=.0058
                add([(x+s*u,y+e*w,T+z) for e in(-1,1) for u,z in head],[tuple(range(n))[::s],tuple(range(n,2*n))[::-s]]+[(j,n+j,n+(j+1)%n,(j+1)%n)[::s] for j in range(n)],m)
            else: lathe(x,y,[(q,T+z) for q,z in foot+body[k]],m,10)
            if k=='k': B(x,y,.004,.004,T+.069,T+.085,m); B(x,y,.004,.012,T+.076,T+.080,m)
@tpl('pingpong',(1.5,2.7,.76))
def _(): b(-.76,-1.37,.76,1.37,.72,.76,'navy'); b(-.01,-1.37,.01,1.37,.761,.764,'white'); b(-.8,-.01,.8,.01,.76,.91,'white'); [B(x,y,.06,.06,0,.72,'plastic') for x in(-.6,.6) for y in(-1,1)]
# plants
def fronds(z,n,l,mat,w=.05):
    for k in range(n):
        a=k*2.4; t=RN.uniform(.5,1.15); x=lambda s:(s*l*math.cos(a)*math.sin(t),s*l*math.sin(a)*math.sin(t),z+l*math.cos(t)*s-l*.35*s*s); s=(-math.sin(a)*w,math.cos(a)*w)
        p=[x(0),x(.5),x(1)]; vs=[(p[0][0],p[0][1],p[0][2]),(p[1][0]+s[0],p[1][1]+s[1],p[1][2]),(p[1][0]-s[0],p[1][1]-s[1],p[1][2]),p[2]]; add(vs,[(0,1,2),(1,3,2)],mat)
@tpl('headpot',(.55,.55,.7))
def _(): lathe(0,0,[(.17,0),(.2,.1),(.27,.35),(.28,.55),(.25,.68)],'white',28); sq(.24,0,.33,.06,.045,.09,'white',.9,.9,12,8); [sq(.23,s*.1,.45,.05,.05,.03,'white',.9,.9,12,8) for s in(-1,1)]; lathe(0,0,[(.23,.66),(.23,.665)],'soil',16)
LIB['headpot']=[('yuccatop',0,0,.06,40,.92)]
@tpl('yucca',(.45,.45,2))
def _(): lathe(0,0,[(.14,0),(.15,.01),(.215,.7),(.225,.74),(.205,.745),(.2,.7)],'white',32); lathe(0,0,[(.2,.685),(.2,.69)],'soil',16)
LIB['yucca']=[('yuccatop',0,0,.02,0,1)]
@tpl('plant',(.45,.45,.5))
def _(): lathe(0,0,[(.16,0),(.17,.01),(.22,.45),(.2,.455)],'white',28); lathe(0,0,[(.195,.44),(.195,.445)],'soil',16)
LIB['plant']=[('yuccatop',0,0,-.01,120,.66)]
# hall and office pieces
@tpl('gate',(1.6,.3,1.0))
def _(): b(-.8,-.15,.8,.15,0,.95,'steelD'); b(-.82,-.16,.82,.16,.95,1.0,'black'); [b(-.8,s*.151-.003,.8,s*.151+.003,.9,.93,'led') for s in(-1,1)]; b(-.82,-.1,-.80,.1,.55,.9,'white')
@tpl('locker',(.45,.6,1.9))
def _(): b(-.22,-.3,.22,.3,0,1.9,'white'); b(.22,-.28,.235,.28,.98,1.86,'lime'); b(.22,-.28,.235,.28,.06,.94,'lime'); [b(.235,.18,.25,.22,z,z+.12,'plastic') for z in(1.3,.5)]
@tpl('cabinet',(.45,1.0,1.3))
def _(): b(-.22,-.5,.22,.5,0,1.3,'white'); [b(.22,y,.226,y+.47,z,z+.4,'lgrey') for y in(-.485,.015) for z in(.04,.46,.88)]
@tpl('shelf',(.35,1.6,2.0))
def _(): [b(-.17,-.8,.17,.8,z,z+.03,'white') for z in(.05,.44,.83,1.22,1.61,1.97)]; [b(-.17,y-.015,.17,y+.015,0,2.0,'white') for y in(-.785,-.39,0,.39,.785)]; [b(-.12,y,.1,y+.05,z,z+h,c) for y,z,h,c in((-.7,.47,.25,'red'),(-.62,.47,.28,'navy'),(-.3,.86,.24,'orange'),(.1,1.25,.27,'lime'),(.17,1.25,.22,'grey'),(.5,.47,.26,'teal'),(.5,1.64,.25,'brown'),(-.6,1.25,.2,'grey'))]
@tpl('yshelf',(.35,1.2,1.7))
def _(): [b(-.17,-.6,.17,.6,z,z+.03,'yellow') for z in(.05,.45,.85,1.25,1.67)]; [b(-.17,y-.015,.17,y+.015,0,1.7,'yellow') for y in(-.585,0,.585)]
@tpl('desk',(.8,1.6,.75))
def _(): b(-.4,-.8,.4,.8,.71,.75,'white'); [b(x-.025,y-.025,x+.025,y+.025,0,.71,'white') for x in(-.35,.35) for y in(-.75,.75)]
@tpl('meet',(1.0,2.0,.75))
def _(): b(-.5,-1.0,.5,1.0,.71,.75,'white'); [b(x-.03,y-.03,x+.03,y+.03,0,.71,'steel') for x in(-.4,.4) for y in(-.85,.85)]
@tpl('board')
def _(): b(-.02,-.9,.0,.9,-.55,.55,'steel'); b(0,-.87,.008,.87,-.52,.52,'white')
for n,im in(('tvdash','dash'),('tvmap','map'),('tvoff','')): tpl(n)(lambda im=im:(b(-.05,-.62,0,.62,-.36,.36,'black'),pic((0,-.6),(0,.6),-.34,.34,im,.004,.9) if im else None))
@tpl('tvgame')   # 65 inch screen on a wall mount. the wall is at x=-.02
def _():
    b(-.02,-.2,.012,.2,-.16,.16,'steelD'); b(.0,-.45,.022,.45,-.3,.2,'plastic'); b(.02,-.725,.05,.725,-.415,.408,'gloss'); pic((.05,-.713),(.05,.713),-.394,.398,'fc',.0015,1.15)
    b(.049,-.725,.0525,.725,-.415,-.398,'steelD'); b(.052,-.012,.0535,.012,-.41,-.404,'led'); [rod(u,v,.004,'plastic',6) for u,v in(((.0,-.3,-.3),(-.012,-.3,-.7)),((-.012,-.3,-.7),(-.012,-.3,-1.09)))]
def moved(fn,x,y,z,rot=0,tilt=0,roll=0,soft=0,k=1):   # draw something, then lean it, turn it and carry it to its place. soft makes cloth sag
    n0={m:len(v[0]) for (l,m),v in M.items() if l==LV}; fn(); r=math.radians; R3=lambda a,b_,t:(a*math.cos(t)-b_*math.sin(t),a*math.sin(t)+b_*math.cos(t))
    for (l,m),v in M.items():
        if l!=LV: continue
        for i in range(n0.get(m,0),len(v[0])):
            a,c,d=(k*w for w in v[0][i])
            if soft: q=1+soft*max(0,.3-d); a,c=a*q+.012*math.sin(17*c+9*d+x*40),c*q+.012*math.sin(15*a+13*d+y*30); d+=.010*math.sin(14*c+y*20)*min(1,d*8)
            c,d=R3(c,d,r(roll)); d,a=R3(d,a,r(tilt)); a,c=R3(a,c,r(rot)); v[0][i]=(a+x,c+y,d+z)
def path(pts,r,mat,n=8): [rod(u,v,r,mat,n) for u,v in zip(pts,pts[1:])]
@tpl('ps5')   # stands upright, front at +x
def _():
    lathe(0,0,[(.07,0),(.078,.004),(.078,.012),(.05,.016)],'plastic',28); b(-.118,-.029,.108,.029,.014,.372,'gloss'); [b(.104,s*.031-.0015,.1115,s*.031+.0015,.03,.365,'led') for s in(-1,1)]
    b(.108,-.006,.1095,.006,.205,.209,'steel'); b(.108,-.009,.1095,.009,.17,.176,'plastic'); b(.108,-.009,.1095,.009,.15,.158,'steelD')
    nu,nv=10,14
    for s in(-1,1):   # the two white shells. they flare out towards the top and the front
        def pt(i,j,o):
            u,w=i/nu,j/nv; x=-.13+.26*u; zz=.012+.385*w; cr=.03; e=min(u,1-u)*.26; f=min(w,1-w)*.385
            if e<cr and f<cr: k=cr-math.sqrt(max(0,cr*cr-(cr-e)**2)); zz+=k*(1 if w<.5 else -1)*.8
            return (x,s*(.033+.006*math.sin(math.pi*u)+.017*(w**2.2)*(.55+.45*u)+.005*(1-w)**3+o),zz)
        vs=[pt(i,j,o) for o in(0,.007) for i in range(nu+1) for j in range(nv+1)]; N=(nu+1)*(nv+1); I=lambda i,j,o=0:o*N+i*(nv+1)+j
        fs=[(I(i,j,1),I(i+1,j,1),I(i+1,j+1,1),I(i,j+1,1)) for i in range(nu) for j in range(nv)]+[(I(i,j),I(i,j+1),I(i+1,j+1),I(i+1,j)) for i in range(nu) for j in range(nv)]
        fs+=[(I(i,0),I(i+1,0),I(i+1,0,1),I(i,0,1)) for i in range(nu)]+[(I(i+1,nv),I(i,nv),I(i,nv,1),I(i+1,nv,1)) for i in range(nu)]+[(I(0,j+1),I(0,j),I(0,j,1),I(0,j+1,1)) for j in range(nv)]+[(I(nu,j),I(nu,j+1),I(nu,j+1,1),I(nu,j,1)) for j in range(nv)]
        add(vs,fs if s<0 else [tuple(reversed(q)) for q in fs],'white')
    b(.10,.034,.124,.052,.06,.2,'white'); b(.1235,.0415,.125,.0445,.07,.19,'black')   # disc drive with its slot
@tpl('pschair',(.6,.62,.5))   # a gaming chair, two before each PlayStation
def _():
    sq(.03,0,.42,.27,.25,.06,'plastic',.35,.4,14,6); sq(.05,0,.462,.2,.15,.035,'red',.4,.5,12,6); [sq(.03,s*.235,.46,.24,.045,.05,'red',.4,.6,12,6) for s in(-1,1)]
    moved(lambda:(sq(0,0,.34,.055,.24,.36,'plastic',.35,.4,14,8),sq(.035,0,.27,.04,.14,.2,'red',.4,.5,12,6),[sq(.04,s*.2,.32,.05,.045,.24,'red',.5,.6,10,6) for s in(-1,1)],sq(.045,0,.6,.045,.13,.055,'plastic',.5,.5,12,6)),-.24,0,.44,0,-9)
    rod((0,0,.1),(0,0,.38),.028,'steelD',8)
    for k in range(5): a=k*2*math.pi/5; x,y=.29*math.cos(a),.29*math.sin(a); rod((0,0,.12),(x,y,.075),.02,'plastic',5); B(x,y,.05,.05,0,.055,'plastic')
    for s in(-1,1): rod((-.06,s*.27,.42),(-.06,s*.3,.6),.016,'plastic',5); B(.02,s*.3,.26,.06,.6,.63,'plastic')
@tpl('pad')   # the controller, lying on its back
def _():
    sq(.0,0,.03,.042,.07,.019,'white',.7,.6,18,8); [moved(lambda:sq(0,0,0,.055,.021,.018,'white',.9,.9,14,8),-.035,s*.062,.022,s*14) for s in(-1,1)]
    sq(.018,0,.046,.022,.034,.005,'lgrey',.4,.3,14,6); sq(-.02,0,.042,.024,.044,.008,'plastic',.7,.5,14,6)
    for s in(-1,1): lathe(-.014,s*.026,[(.008,.046),(.007,.055),(.0105,.057),(.0105,.061)],'plastic',14); [lathe(.016+dx,s*.053+dy,[(.0042,.044),(.0042,.0495)],'lgrey',8) for dx,dy in((.01,0),(-.01,0),(0,.01),(0,-.01))]
# steel shelving with everybody's bags
def pack_(c,c2,trim='plastic'):   # a backpack that stands up, front at +x
    def f():
        sq(0,0,.235,.105,.155,.235,c,.42,.5,20,12); sq(.09,0,.15,.05,.125,.125,c2,.4,.45,16,8); sq(.08,0,.345,.045,.12,.06,c2,.5,.5,16,8); [sq(-.005,s*.15,.11,.065,.035,.1,'chairmesh',.5,.6,12,8) for s in(-1,1)]
        path([(.125,-.1,.235),(.14,-.05,.262),(.143,0,.268),(.14,.05,.262),(.125,.1,.235)],.004,trim); path([(.112,-.095,.38),(.118,0,.405),(.112,.095,.38)],.004,trim); b(.141,-.03,.146,.03,.13,.16,trim)
        path([(-.05,-.045,.455),(-.05,-.035,.495),(-.05,.035,.495),(-.05,.045,.455)],.009,'plastic'); [path([(-.09,s*.07,.44),(-.135,s*.08,.36),(-.14,s*.095,.2),(-.1,s*.12,.05)],.016,'plastic') for s in(-1,1)]
    f.k=.8; return f
def duffel(c,c2):
    def f():
        sq(0,0,.13,.135,.27,.13,c,.7,.4,20,10); [sq(0,s*.17,.13,.139,.014,.134,c2,.7,.4,20,8) for s in(-1,1)]; [path([(e*.07,-.17,.24),(e*.09,-.1,.31),(e*.09,.1,.31),(e*.07,.17,.24)],.009,c2) for e in(-1,1)]; path([(-.04,-.24,.245),(0,0,.262),(-.04,.24,.245)],.004,'steel')
    return f
def sack(c,n=.14,h=.17): return lambda:(sq(0,0,h*.8,n,n*1.15,h*.8,c,.8,.8,18,10),cone((0,0,h*1.45),(.02,.0,h*1.95),n*.35,n*.62,c,12),path([(n*.3,.03,h*1.5),(n*.9,.06,h*.9),(n*1.05,.1,.02)],.005,'plastic'))
def cloth(c):   # an empty tote bag, dropped in a heap
    def f():
        for cx,cy,cz,a,b_,h,s in((0,0,.045,.15,.19,.045,0),(.02,.05,.085,.115,.12,.05,2),(-.03,-.08,.085,.1,.1,.05,4)):
            k=len(M.get((LV,c),([],))[0]); sq(cx,cy,cz,a,b_,h,c,.8,.75,30,12); v=M[(LV,c)][0]
            for i in range(k,len(v)): x,y,z=v[i]; t=math.atan2(y-cy,x-cx); w=1+.10*math.sin(5*t+s)+.06*math.sin(9*t+2*s); v[i]=(cx+(x-cx)*w,cy+(y-cy)*w,max(.001,z+.012*math.sin(38*x+s)*math.sin(31*y+2*s)+.007*math.sin(70*x-45*y)))
        path([(.1,-.07,.06),(.17,-.05,.05),(.2,.02,.02),(.17,.08,.05),(.1,.09,.07)],.008,c)
    return f
SHZ=(.18,.63,1.05,1.48,1.93)
def rack_(bags):   # 1.25 m wide, 45 cm deep, front at +x. bags: (drawing, level, y, x, turn, lean, roll)
    def f():
        for sx_ in(-1,1):
            for sy_ in(-1,1):
                X_,Y_=sx_*.222,sy_*.62; b(min(X_,X_-sx_*.04),min(Y_,Y_-sy_*.003),max(X_,X_-sx_*.04),max(Y_,Y_-sy_*.003),0,1.95,'steelD'); b(min(X_,X_-sx_*.003),min(Y_,Y_-sy_*.04),max(X_,X_-sx_*.003),max(Y_,Y_-sy_*.04),0,1.95,'steelD'); b(X_-sx_*.022-.024,Y_-sy_*.022-.024,X_-sx_*.022+.024,Y_-sy_*.022+.024,0,.012,'plastic')
                if sx_>0:   # the row of bolt holes you see from the front
                    for j in range(38): h=.05+j*.05; y=Y_-sy_*.02; add([(X_+.0008,y-.005,h-.009),(X_+.0008,y+.005,h-.009),(X_+.0008,y+.005,h+.009),(X_+.0008,y-.005,h+.009)],[(0,1,2,3)],'black')
        for h in SHZ: b(-.218,-.616,.218,.616,h-.004,h,'steelD'); [b(*q,h-.035,h,'steelD') for q in((-.219,-.616,-.216,.616),(.216,-.616,.219,.616),(-.218,-.617,.218,-.614),(-.218,.614,.218,.617))]
        for s in(-1,1): path([(-.2,s*.614,1.47),(.2,s*.614,1.1)],.007,'steelD'); path([(-.219,s*.6,1.9),(-.219,s*.25,1.5)],.007,'steelD'); path([(-.219,s*.6,.2),(-.219,s*.25,.6)],.007,'steelD')
        for fn,l,y,x,r_,t_,w_ in bags: moved(fn,x,y,SHZ[l]+(.10 if t_>60 else .13 if abs(w_)>60 else .003),r_,t_,w_,.25,getattr(fn,'k',1))
    return f
tpl('bagsa',(.45,1.25,1.95))(rack_([(duffel('plastic','steelD'),3,.27,0,8,0,0),(cloth('grey'),3,-.33,.02,-12,0,0),(pack_('chairmesh','plastic','steel'),2,.2,.0,20,0,82),(cloth('cream'),2,-.38,.03,25,0,0),(pack_('plastic','chairmesh','steel'),1,.3,-.02,10,-8,0),(pack_('navy','plastic','steel'),1,-.06,-.02,-14,-8,0),(cloth('cream'),1,-.42,.04,60,0,0),(duffel('sofab','plastic'),0,.2,0,-4,0,0),(sack('grey',.12,.13),0,-.35,.02,30,0,0)]))
tpl('bagsb',(.45,1.25,1.95))(rack_([(pack_('plastic','chairmesh','steel'),3,-.08,-.02,-10,-8,0),(cloth('grey'),3,.38,0,15,0,0),(duffel('navy','plastic'),2,.3,0,-6,0,0),(sack('orange',.11,.14),2,-.12,.03,-20,0,0),(cloth('navy'),2,-.42,.0,10,0,0),(cloth('cream'),1,.47,.02,80,0,0),(pack_('navy','orange','steel'),1,.12,-.02,8,-8,0),(cloth('orange'),1,-.36,.03,-20,0,0),(duffel('chairmesh','red'),0,-.2,0,5,0,0),(pack_('grey','plastic'),0,.36,.0,0,80,0)]))
@tpl('booth',(.85,1.6,1.3))
def _(): sq(0,0,.24,.4,.72,.2,'sofab',.3,.3); b(-.42,-.8,-.3,.8,0,1.3,'sofab'); [b(-.42,s*.76-.05,.4,s*.76+.05,0,1.3,'sofab') for s in(-1,1)]
@tpl('rack',(1.0,.6,2.0))
def _(): B(0,0,1.0,.6,0,2.0,'black'); pic((.5,-.28),(.5,.28),.1,1.95,'rack',.005,.8)
# toilets, kitchen, nurse, prayer
@tpl('wc',(.6,.4,.8))   # back at -x
def _():
    O=lambda rx,ry,z,c=.06:[(c+rx*math.cos(a*math.pi/12)*(1.12 if math.cos(a*math.pi/12)>0 else .9),ry*math.sin(a*math.pi/12),z) for a in range(24)]
    R_=[O(.12,.11,0),O(.12,.11,.12),O(.15,.13,.24),O(.21,.18,.36),O(.23,.19,.40)]; vs=sum(R_,[]); add(vs,[tuple(reversed(range(24))),tuple(range(96,120))]+[(e*24+a,e*24+(a+1)%24,(e+1)*24+(a+1)%24,(e+1)*24+a) for e in range(4) for a in range(24)],'gloss_w')
    vs=O(.235,.195,.402)+O(.235,.195,.44); add(vs,[tuple(reversed(range(24))),tuple(range(24,48))]+[(a,(a+1)%24,24+(a+1)%24,24+a) for a in range(24)],'gloss_w')
    b(-.3,-.12,-.05,.12,0,.36,'gloss_w'); b(-.3,-.19,-.13,.19,.40,.78,'gloss_w'); b(-.31,-.2,-.12,.2,.78,.81,'gloss_w'); lathe(-.215,0,[(.03,.81),(.03,.818)],'steel',14)
    rod((-.12,.33,.7),(.02,.33,.7),.055,'white',14); rod((-.28,.33,.7),(.04,.33,.7),.012,'steel',6)
@tpl('shower')   # back at -x
def _():
    b(-.43,-.42,.43,.42,0,.05,'gloss_w'); b(-.38,-.37,.38,.37,.05,.054,'lgrey'); lathe(-.1,0,[(.05,.054),(.05,.06)],'steel',14); rod((-.39,0,1.0),(-.39,0,2.05),.012,'steel',8); rod((-.39,0,2.05),(-.08,0,2.05),.012,'steel',8); lathe(-.08,0,[(.11,2.01),(.11,2.03),(.02,2.05)],'steel',18); b(-.42,-.12,-.36,.12,1.0,1.05,'steel'); [rod((-.39,s*.1,1.025),(-.39,s*.17,1.025),.024,'steel',10) for s in(-1,1)]; b(-.42,.22,-.32,.38,1.15,1.17,'steel')
@tpl('sink',(.45,.9,.85))
def _(): b(-.22,-.45,.22,.45,.72,.85,'white'); lathe(.02,0,[(.15,.851),(.15,.855)],'lgrey',14); rod((-.15,0,.85),(-.15,0,1.02),.012,'steel',6); rod((-.15,0,1.02),(-.02,0,1.0),.01,'steel',6); b(-.215,-.42,-.205,.42,1.2,1.9,'mirr')
@tpl('counter',(.75,1.6,.9))
def _(): b(-.37,-.8,.37,.8,.84,.9,'steel'); b(-.33,-.78,.33,.78,.1,.84,'steelD')
@tpl('stove',(.8,1.2,.95))
def _(): b(-.4,-.6,.4,.6,0,.93,'steel'); [lathe(x,y,[(.13,.93),(.13,.95)],'black',12) for x in(-.18,.18) for y in(-.3,.3)]; b(-.4,-.7,.4,.7,2.0,2.5,'steel')
@tpl('fridge',(.75,1.3,2.0))
def _(): B(0,0,.74,1.3,0,2.0,'steel'); [b(.37,y,.385,y+.62,.05,1.95,'alu') for y in(-.635,.015)]; [b(.385,y,.41,y+.03,.8,1.3,'black') for y in(-.07,.05)]
@tpl('bed',(.7,1.9,.75))
def _(): sq(0,0,.68,.35,.95,.07,'lblue',.2,.2,16,6); sq(0,.72,.78,.28,.18,.06,'white',.5,.5); [rod((x,y,.62),(x,y,0),.02,'steel',6) for x in(-.28,.28) for y in(-.8,.8)]; b(-.3,-.85,.3,.85,.58,.62,'steel')
@tpl('koran',(.35,1.2,1.2))
def _(): [b(-.16,-.6,.16,.6,z,z+.03,'dwood') for z in(.02,.4,.8,1.17)]; [b(-.16,s*.585-.015,.16,s*.585+.015,0,1.2,'dwood') for s in(-1,1)]; [b(-.1,-.54+k*.1,.12,-.47+k*.1,z,z+.25,c) for z in(.43,.83) for k,c in enumerate(('leaf','red','navy','leaf','brown','leaf','navy','red','leaf','navy'))]
# hanging shapes in the hall
tpl('gcube')(lambda:(prism([(.42*math.cos(a),.42*math.sin(a)) for a in(.3,1.87,3.44,5.01)],0,.6,'grey'),rod((0,0,.6),(0,0,1.4),.006,'black',4)))
tpl('ycone')(lambda:cone((0,0,1.5),(0,0,0),.22,.02,'yellow',6)); tpl('bcone')(lambda:cone((0,0,1.3),(0,0,0),.2,.02,'baf',6))

# ---------------------------------------------------------------- elevator cabin
CX,CY=XM,15.96; LV='0 Core'; hw,hd=1.2,1.13; CH=2.3
def cab():
    box(CX-hw,14.69,CX+hw,CY+hd,-.12,.012,'steelD'); box(CX-hw,14.75,CX+hw,CY+hd,CH,CH+.06,'steelD'); box(CX-.45,CY-.4,CX+.45,CY+.4,CH-.012,CH,'lamp')
    for a in((CX-hw,14.75,CX-hw+.04,CY+hd),(CX+hw-.04,14.75,CX+hw,CY+hd),(CX-hw,CY+hd-.04,CX+hw,CY+hd),(CX-hw,14.75,CX-.55,14.81),(CX+.55,14.75,CX+hw,14.81)): box(*a,0,CH,'steel')
    box(CX-.55,14.75,CX+.55,14.81,2.1,CH,'steel'); box(CX-1.12,CY+hd-.05,CX+1.12,CY+hd-.041,.98,2.24,'steelD'); rod((CX-1.05,CY+hd-.11,.9),(CX+1.05,CY+hd-.11,.9),.02,'alu'); [rod((CX+s*.9,CY+hd-.11,.9),(CX+s*.9,CY+hd-.04,.9),.012,'alu') for s in(-1,1)]
    box(CX-hw+.05,14.82,CX+hw-.05,CY+hd-.05,.012,.02,'darkwall')
dyn('cab',cab,(CX,CY,0),0,(CX-hw,14.69,0,CX+hw,CY+hd,CH),o=(0,0,0))
dyn('cabpanel',lambda:quad([(CX+1.04,14.816,.78),(CX+.68,14.816,.78),(CX+.68,14.816,1.86),(CX+1.04,14.816,1.86)],'panel',.25),(CX,CY,0),0,(0,)*6)
dyn('mirror',lambda:quad([(CX-1.1,CY+hd-.052,1.0),(CX+1.1,CY+hd-.052,1.0),(CX+1.1,CY+hd-.052,2.22),(CX-1.1,CY+hd-.052,2.22)],'ind',0),(CX,CY,0),0,(0,)*6)
dyn('cabind',lambda:quad([(CX+.2,14.815,2.13),(CX-.2,14.815,2.13),(CX-.2,14.815,2.27),(CX+.2,14.815,2.27)],'ind',1),(CX,CY,0),0,(0,)*6)
for s in(-1,1): dyn('cabdoor',lambda s=s:box(CX-.553 if s<0 else CX+.003,14.70,CX-.003 if s<0 else CX+.553,14.74,.012,2.1,'steel'),(CX,14.72,0),0,(min(CX,CX+s*.553),14.70,0,max(CX,CX+s*.553),14.74,2.1),d=(s*.53,0,0))
for k,z in enumerate((0,5.3,8.55,11.8,-3.5)):   # stop 4 is the parking
    LV=f'{k} Core' if k<4 else '5 Parking'
    dyn('call',lambda z=z:quad([(CX+.78,Y0-.085,z+1.02),(CX+.93,Y0-.085,z+1.02),(CX+.93,Y0-.085,z+1.25),(CX+.78,Y0-.085,z+1.25)],'call',.3),(CX,Y0-.5,z),0,(0,)*6,fl=k)
    dyn('ind',lambda z=z:quad([(CX-.2,Y0-.1,z+2.17),(CX+.2,Y0-.1,z+2.17),(CX+.2,Y0-.1,z+2.31),(CX-.2,Y0-.1,z+2.31)],'ind',1),(CX,Y0,z),0,(0,)*6)

# ---------------------------------------------------------------- arcade, the covered walk in front of the doors
LV='0 Arcade'
for x in(4.57,9.54,14.71,19.76,24.93,29.74): put('headpot',x+.75,.35,0,-90); put('headpot',x-.75,3.6,0,-90) if x!=24.93 else None
put('pingpong',27.4,2.0,0,90)
for i in range(8):
    for y in(1.0,3.1): put('spot',(P[i]+P[i+1])/2,y,TOP-.02)
# ---------------------------------------------------------------- entrance hall
LV='0 Stuff'; yf=11.2
paint((18.6,yf),(21.4,yf),0,TOP,'black'); paint((23.3,yf),(26.1,yf),0,TOP,'black')
pic((18.75,yf),(21.35,yf),.12,2.4,'p13',.092); pic((23.35,yf),(25.95,yf),.12,2.4,'p37',.092); pic((18.75,yf),(21.35,yf),2.55,4.65,'troop1',.092); pic((23.35,yf),(25.95,yf),2.55,4.65,'troop2',.092)
pic((21.4,yf),(23.3,yf),2.45,4.98,'ocp',.088)
for i in range(19):
    x=26.25+i*.2
    if x<29.95: paint((x,yf),(x+.11,yf),.15,4.6,'moss',off=.09) if not 26.9<x<29.2 else (paint((x,yf),(x+.11,yf),3.0,4.6,'moss',off=.09))
box(27.0,yf-.16,29.2,yf-.08,1.2,2.55,'black',False); pic((27.05,yf),(29.15,yf),1.25,2.5,'map',.165,.9)
pic((xl,7.2),(xl,9.75),.95,4.6,'numbers',.1); box(xl+.075,7.15,xl+.095,9.8,.9,4.65,'black',False)
put('spike',16.0,7.7); put('spike',16.0,8.95); put('plant',15.3,8.33); put('plant',29.5,10.6); put('yucca',26.0,10.6); put('plant',15.2,10.6)
for k,(x,y) in enumerate(((15.5,4.95),(16.25,4.95),(17.0,4.95),(17.75,4.95),(15.87,5.6),(17.4,5.6))): put(('hexa','hexb','hexc')[k%3],x,y,0,30)
for c,x,y in(('pink',28.9,8.7),('yel',28.3,9.3),('teal',29.3,9.4),('pink',27.7,8.6),('gr',28.6,10.0)): put('cube'+c,x,y,0,RN.uniform(0,40))
for i in range(5): put('gate',XM-2.45+i*1.15,7.4,0,90)
for i in range(4):
    x0=XM-2.45+i*1.15+.16; x1=x0+.83; m=(x0+x1)/2
    for a,e,g in((x0,m-.03,-1),(m+.03,x1,1)): dyn('slide',lambda a=a,e=e:box(a,7.385,e,7.415,.25,1.0,'frost'),(m,7.4,0),1.35,(a,7.37,0,e,7.43,1.0),d=(g*.36,0,0))
# reception desk: square to the window wall, from the pillar in the window along the last gate, so nobody walks around the gates
da,db=(24.7,8.2),(24.7,4.5); DL=math.dist(da,db); du=((db[0]-da[0])/DL,(db[1]-da[1])/DL); dn=(-du[1],du[0])   # dn points to the staff side
dp=lambda s,o:(da[0]+du[0]*s+dn[0]*o,da[1]+du[1]*s+dn[1]*o)
def dk(s0,s1,o0,o1,z0,z1,mat,col=False): prism([dp(s0,o0),dp(s1,o0),dp(s1,o1),dp(s0,o1)],z0,z1,mat,col)
dk(0,DL,.02,.8,0,1.1,None,True); dk(.1,DL,.14,.2,.06,.74,'white'); dk(.1,DL,.18,.24,0,.06,'black'); dk(.02,1.05,0,.8,.74,.8,'white'); dk(1.55,DL,0,.5,1.09,1.15,'white'); dk(1.5,DL,.1,.16,.74,1.09,'white'); dk(1.3,DL,.35,.95,.72,.76,'white')
for i in range(8):   # the swoosh that joins the low top to the high one
    s0,s1=1.05+i*.0625,1.05+(i+1)*.0625; f=lambda s:.74+.35*(lambda t:t*t*(3-2*t))((s-1.05)/.5); p=[dp(s0,0),dp(s1,0),dp(s1,.6),dp(s0,.6)]; z=[f(s0)+.06,f(s1)+.06,f(s1)+.06,f(s0)+.06]; prism(p,0,.06,'white',False,z); prism([dp(s0,.1),dp(s1,.1),dp(s1,.16),dp(s0,.16)],0,.5,'white',False,[f(s0)+.03,f(s1)+.03,f(s1)+.03,f(s0)+.03])
dk(.12,DL,.128,.14,.08,.1,'led'); dk(.1,.16,.2,.78,0,.74,'white'); hd_=math.degrees(math.atan2(dn[1],dn[0]))
for s in(.55,1.95,3.05): p=dp(s,.55); put('imac',*p,.8 if s<1 else .76,hd_,False)
for s in(1.95,3.05): p=dp(s,1.45); put('office',*p,0,hd_+180+RN.uniform(-20,20))
e=1.4; box(24.72,e+6.98,25.28,e+7.06,.35,1.95,'teal'); box(24.70,e+6.99,25.30,e+7.05,.33,1.97,'steel',False); box(24.72,e+6.93,25.28,e+7.11,.06,.36,'black'); [box(x-.03,e+y-.03,x+.03,e+y+.03,0,.06,'plastic',False) for x in(24.8,25.2) for y in(6.92,7.12)]; box(24.88,e+6.972,25.12,e+6.98,1.2,1.62,'black',False); box(24.93,e+6.968,25.07,e+6.972,1.3,1.44,'white',False)   # the stand at the end of the desk
# left side: glass gate for wheelchairs between the first turnstile and the window. it opens by itself
gx=XM-2.45; g0,g1=4.52,6.58
for y in(g0+.03,5.06,6.28,g1-.03): box(gx-.03,y-.03,gx+.03,y+.03,0,1.1,'steel')
box(gx-.008,g0+.06,gx+.008,5.03,.12,1.05,'glass'); box(gx-.008,6.31,gx+.008,g1-.06,.12,1.05,'glass'); box(gx-.02,5.0,gx+.02,5.06,1.05,1.09,'steel',False)
def ggate():
    box(gx-.006,5.13,gx+.006,6.22,.12,1.04,'glass'); [box(gx-.014,a,gx+.014,e,z0,z1,'steel') for a,e,z0,z1 in((5.1,5.14,.1,1.06),(6.2,6.24,.1,1.06),(5.1,6.24,1.03,1.06),(5.1,6.24,.1,.13))]
    pic((gx,5.82),(gx,5.52),.52,.82,'access',.009,0,True); pic((gx,5.52),(gx,5.82),.52,.82,'access',.009,0,True)
dyn('swing',ggate,(gx,5.67,0),1.5,(gx-.03,5.09,0,gx+.03,6.25,1.06),o=(gx,5.08,0),ang=95)
for a in((21.75,4.6,21.95,6.5),(22.75,4.6,22.95,6.5),(21.95,5.4,22.05,5.6),(22.65,5.4,22.75,5.6)): box(*a,0,.004,'tealfl',False)
box(18.6,8.75,25.2,8.9,0,.004,'tealfl',False)
for x,y in((16,6),(17.6,8),(19.4,5.5),(21,9.6),(23.6,9.4),(25.2,5.4),(27.2,9.6),(28.6,8)): put('disc',x,y,3.9+RN.uniform(-.2,.3))
for x,y in((18.4,6.6),(20.4,7.6),(22.6,6.2),(24.4,8)): put('gcube',x,y,3.6+RN.uniform(-.2,.2),RN.uniform(0,90))
for x,y in((16.8,7.2),(17.3,9),(19.2,8.6),(21.2,6.4),(23.4,7.6)): put('ycone',x,y,3.5)
for x,y in((26.6,8.4),(27.8,7),(28.9,9.2)): put('bcone',x,y,3.7)
put('ext',14.95,4.75)
# toilets on the ground floor
for y in(12.0,13.3): box(15.0,y+.85,16.6,y+.9,0,2.0,'lgrey')
for y in(12.05,13.35,14.9): put('wc',15.15,y+.05); 
for y in(12.6,13.9): put('sink',18.28,y,0,180)
put('sqlamp',16.8,13.5,2.86); box(14.8,11.3,18.5,15.9,.0,.006,'tile',False)
# ---------------------------------------------------------------- cantine
sd=[(5.1-G,7-G,0,2.4)]
paint((xl,14),(xl,G),0,TOP,'ochre',[(14-7,14-5.1,0,2.42)]); pic((xl,11.9),(xl,7.4),1.55,4.9,'graffiti',.095)
Hx=lambda y:eL(y)
def side_pic(y0,y1,z0,z1,img): L=math.dist(CL,BL); pic((Hx(y0),y0),(Hx(y1),y1),z0,z1,img,.19)
side_pic(7.3,11.1,.05,4.95,'homer'); LV='0 Deck'; side_pic(13.6,18.6,3.05,4.85,'peaks'); LV='0 Stuff'
# yellow bar
box(-.6,6.9,2.8,7.6,1.02,1.08,'yellow'); box(.8,7.6,1.5,9.8,1.02,1.08,'yellow'); box(-.5,7.2,2.7,7.3,0,1.02,'yellow'); box(1.1,7.6,1.2,9.7,0,1.02,'yellow'); box(-.6,6.9,-.5,7.6,0,1.02,'yellow'); box(2.7,6.9,2.8,7.6,0,1.02,'yellow')
for x in(-.1,.7,1.5,2.3): put('stool',x,6.55)
for y in(8.1,8.8,9.5): put('stool',.45,y); put('stool',1.85,y)
for n,y,o in(('coffeeart',5.68,.65),('snackc',6.30,.62)): put(n,eL(y)+o,y,0,13)   # side by side, like in the photos
put('bin',-1.2,5.0); put('bin',-1.75,7.35)
for x in(5.4,7.1,8.8):
    for y in(9.3,):
        put('hightable',x,y); [put('stool',x+s*.55,y+e) for s in(-1,1) for e in(-.35,.35)]
# serving counter and lamps
box(10.9,9.6,14.2,10.5,0,.92,'osb'); box(10.85,9.55,14.25,10.55,.92,.97,'white'); box(10.9,9.75,14.2,9.77,1.1,1.45,'glass'); [box(x,9.74,x+.03,9.78,.97,1.45,'steel',False) for x in(10.9,12.5,14.17)]
for k,x in enumerate((11.4,12.2,13.0,13.8)): box(x-.3,9.9,x+.3,10.3,.97,.99,'steelD',False); sq(x,10.1,1.0,.24,.15,.035,('orange','leaf','red','cream')[k],.5,.5,10,5)
for k in range(26):
    x,y=-1.6+(k%9)*1.8+RN.uniform(-.4,.4),5.4+(k//9)*2.5+RN.uniform(-.5,.5); put(('disc','ring','discw','disc','ring')[k%5],min(x,13.9),min(y,12),3.85+RN.uniform(-.25,.45))
# clock and food band
yw=14-.09
for k in range(12): a=k*math.pi/6; rod((8+.42*math.cos(a),yw-.02,3.95+.42*math.sin(a)),(8+.56*math.cos(a),yw-.02,3.95+.56*math.sin(a)),.022,'black',5)
for k in range(24): a,c=k*math.pi/12,(k+1)*math.pi/12; [rod((8+R0*math.cos(a),yw-.02,3.95+R0*math.sin(a)),(8+R0*math.cos(c),yw-.02,3.95+R0*math.sin(c)),.016,'black',5) for R0 in(.38,.6)]
rod((8,yw-.03,3.95),(8.2,yw-.03,4.12),.016,'black',5); rod((8,yw-.03,3.95),(7.95,yw-.03,4.3),.012,'black',5)
box(-1.65,ed-.04,xl-.08,ed-.005,2.12,2.76,'white',False); box(-1.65,ed,xl-.08,ed+.06,2.12,DK-.25,'white',False); paint((10.4,14),(14.6,14),0,KD,'yellow',[(2.27,3.27,0,2.1)]); pic((-1.6,ed),(4.5,ed),2.14,2.74,'food',.045); pic((4.5,ed),(10.6,ed),2.14,2.74,'food',.045)
# yellow path on the floor
for a in((13.2,5.95,14.5,6.1),(4.2,5.95,13.2,6.1),(4.05,5.95,4.2,8.2),(3.2,8.05,4.2,8.2),(4.05,8.2,4.2,13.6),(1.8,13.45,4.2,13.6)): box(*a,0,.004,'yline',False)
for x,y in((2.9,8.12),(1.5,13.52)):
    n=24; [prism([(x+r*math.cos(a),y+r*math.sin(a)) for r,a in((.2,2*math.pi*k/n),(.34,2*math.pi*k/n),(.34,2*math.pi*(k+1)/n),(.2,2*math.pi*(k+1)/n))],0,.004,'yline',False) for k in range(n)]
# seating under the deck and on it
for lv,z in(('0 Stuff',0),('0 Deck',DK)):
    LV=lv
    for x in(-3.2,-1.1,1.0,3.1):
        for y in(15.1,18.3): put('table4',x,y,z); [put('chairblack',x+s*.6,y+e,z,180 if s>0 else 0) for s in(-1,1) for e in(-.28,.28)]
LV='0 Stuff'
for x in(-2.4,.2,2.8):
    for y in(14.8,17.6): put('star',x,y,2.36,RN.uniform(0,45))
put('yshelf',4.3,17.2,0,180); put('yshelf',4.3,15.8,0,180); LV='0 Deck'; put('yshelf',4.3,17.2,DK,180); quad([(-2.6,13.2,DK+.006),(2.6,13.2,DK+.006),(2.6,14.3,DK+.006),(-2.6,14.3,DK+.006)],'ecole',0,True); box(-3.9,12.9,3.9,14.4,DK,DK+.003,'yellow',False)
for x in(-2.4,.2,2.8,7): put('disc',x,16.5 if x<5 else 13.3,4.6)
LV='0 Stuff'
# kitchen
for y in(15.2,16.8,18.4): put('counter',5.05,y)
put('stove',8,19.35,0,-90); put('stove',9.4,19.35,0,-90); put('fridge',11.6,19.35,0,-90); put('fridge',13.4,19.35,0,-90); put('counter',8.4,16.8,0,90); put('counter',10.2,16.8,0,90); put('sink',14.35,16.5,0,180)
for x in(6.5,9.5,12.5): put('sqlamp',x,16.8,KD-.09)
box(P[1]+.1,14.1,xl-.1,19.75,KD-.05,KD-.012,'white',False)
# second small room on the deck, above the kitchen
LV='0 Deck'
for x,y in((8.3,16.0),(8.3,18.4),(10.9,16.0),(10.9,18.4),(13.2,16.9)): put('table4',x,y,DK); [put('chairblack' if (x>9)^(s>0) else 'chairw',x+s*.6,y+e,DK,180 if s>0 else 0) for s in(-1,1) for e in(-.28,.28)]
for x in(8.6,11.0,13.2): put('sqlamp',x,17.2,TOP-.06)
put('yucca',14.2,19.2,DK); put('yucca',DR+.5,14.6,DK); paint((DR,rf(DR)),(DR,14),DK,TOP,'yellow'); LV='0 Stuff'
# nurse room
put('bed',36.0,17.6,0,0); put('bed',38.6,17.6,0,0); box(37.25,16.3,37.29,18.9,.2,2.0,'lblue'); put('desk',36.2,8.4,0,0); put('office',35.45,8.4,0,0); put('imac',36.1,8.4,.75,180); put('chairw',37.2,8.1,0,180); put('chairw',37.2,8.8,0,180)
put('cabinet',35.1,14.3); put('cabinet',35.1,12.2); put('sink',41.2,19.55,0,-90); put('armgrey',40.6,8.6,0,180); put('armgrey',40.6,9.7,0,180); put('plant',35.3,5.2); put('bin',37.4,9.6)
box(41.3,18.0,41.35,18.9,1.2,2.0,'white',False)
c=(gR(9)-1.5-.085,9.6); box(c[0]-.02,c[1]-.45,c[0],c[1]+.45,1.5,2.4,'white',False); box(c[0]-.026,c[1]-.09,c[0]-.02,c[1]+.09,1.62,2.28,'red',False); box(c[0]-.026,c[1]-.33,c[0]-.02,c[1]+.33,1.86,2.04,'red',False)
for x in(36.6,39.6): put('sqlamp',x,16.2,2.46); [put('disc',x,y,3.9) for y in(7,10)]
LV='0 Deck'
put('koran',35.05,15,DK); put('koran',35.05,16.6,DK); put('koran',35.05,18.2,DK); box(gR(ed)-3.4,ed+.12,gR(ed)-1.9,ed+.46,DK,DK+.8,'dwood'); prism([(pb,ed),(gR(ed)-1.5,ed),(gR(20)-.2,rf(gR(20))),(pb,rf(pb))],DK-.262,DK-.25,'white',False); box(pb,ed-.014,gR(ed)-.17,ed-.001,DK-.262,DK-.004,'white',False); [put('sqlamp',x,y,4.93) for x in(37,41) for y in(14.6,17.6)]
LV='0 Stuff'
# ---------------------------------------------------------------- stairs and lobby graphics
LV='0 Core'; pic((C0,11.3),(C0,14.6),0,2.44,'shard1',.09); pic((C1,14.6),(C1,11.3),0,2.44,'shard2',.09)
pic((S0+.075,Y0),(21.70,Y0),0,2.44,'shard3',.082);
def _(x0,x1,z0,z1,a=23.03,b_=C1-.09): m='img:shard3:0:0'; u=lambda x:(x-a)/(b_-a); UV.setdefault((LV,m),[]).extend([(u(x0),z0/2.44),(u(x1),z0/2.44),(u(x1),z1/2.44),(u(x0),z1/2.44)]); add([(x0,Y0-.082,z0),(x1,Y0-.082,z0),(x1,Y0-.082,z1),(x0,Y0-.082,z1)],[(0,1,2,3)],m)
_(23.03,23.87,0,2.44); _(23.87,25.08,2.17,2.44); pic((23.2,Y0),(23.78,Y0),1.42,2.0,'p_down',.09)   # the mural goes round the door to the parking
[put('spot',x,13,2.43) for x in(20.6,22.35,24.1)]
pic((25.05,11.3),(22.3,11.3),2.75,4.95,'cap',.1); pic((22.2,11.3),(19.65,11.3),2.75,4.95,'shard2',.1); pic((C0,14.6),(C0,17.3),2.4,4.9,'shard2',.09); pic((C1,17.3),(C1,14.6),2.0,4.9,'shard1',.09)
for x in(21,23.7): put('spot',x,13,4.96)
box(C0+.08,11.38,C1-.08,Y0-.08,mid-.212,mid-.2,'slab',False)
for m in(mid/2,(mid+Z[1])/2,(Z[1]+Z[2])/2,(Z[2]+Z[3])/2): box(C0+.08,Y1+.01,C1-.08,rf(XM)-.17,m-.212,m-.2,'slab',False)
def rw(x0,x1,z0,z1,img): pic((x0,rf(x0)-.1),(x1,rf(x1)-.1),z0,z1,img,.1)
for k,m in((1,(Z[1]+Z[2])/2),(2,(Z[2]+Z[3])/2)):
    LV=f'{k} Core'; rw(23.55,25.0,m+.75,m+2.2,'pacman'); rw(19.7,20.95,m+.75,m+2.1,'ghost' if k==1 else 'tomato'); pic((C0,14.6),(C0,17.3),m-.3,m+2.0,'squares',.09); pic((C1,17.3),(C1,14.6),m-.3,m+2.4,'squares',.09)
m=(Z[3]+Z[4])/2; LV='3 Core'; box(C0+.08,Y1+.01,C1-.08,rf(XM)-.17,m-.212,m-.2,'slab',False); box(XM-.12,rf(XM)-.24,XM+.12,rf(XM)-.17,m+1.75,m+1.95,'lamp',False); pic((C0,14.6),(C0,17.3),m-.3,m+1.25,'squares',.09); pic((C1,17.3),(C1,14.6),m-.3,m+1.25,'squares',.09)
LV='4 Roof'; [put('sqlamp',x,13.2,RT-.05) for x in(20.8,23.9)]; box(C0+.08,FY+.08,C1-.08,Y0,Z[4],Z[4]+.006,'tile',False)
for m in(mid/2,(mid+Z[1])/2,(Z[1]+Z[2])/2,(Z[2]+Z[3])/2): LV='0 Core'; box(XM-.12,rf(XM)-.24,XM+.12,rf(XM)-.17,m+1.75,m+1.95,'lamp',False)
# ---------------------------------------------------------------- landings
for k in(1,2,3):
    z=Z[k]; LV=f'{k} Core'
    for dx,dy,w,h in((21.3,1.62,1.02,.62),(22.4,1.62,1.02,.62)): pass
    e=TW+.08; box(21.2,e,23.5,e+.04,z+.1,z+1.95,'osb',False); pic((23.5,e+.04),(21.2,e+.04),z+2.0,z+2.6,'ready',.03); box(21.15,e,23.55,e+.05,z+1.96,z+1.99,'glow',False); box(21.15,e,23.55,e+.05,z+2.61,z+2.64,'glow',False)
    for x in(21.13,23.52): box(x,e,x+.03,e+.05,z+.1,z+2.64,'glow',False)
    put('coffeeart' if k==1 else 'coffee',22.86 if k==1 else 21.8,TW+(.51 if k==1 else .48),z,90)
    if k==1: put('snack',22.2,TW+.5,z,90)
    put('water',21.62 if k==1 else 22.75,TW+.32,z,90)
    put('yucca',C0+.45,11.55,z,0); put('yucca',C1-.45,11.55,z,140)
    put('bin',23.65,TW+.35,z); [put('spot',x,y,z+2.93) for x in(20.8,22.35,23.9) for y in(5.6,7.9,10.2,13.3)]
    # cubicles in each toilet room, split by thin white boards. on floor 3 there are six, one toilet and five showers.
    # on floors 1 and 2 you first pass the basins, then the toilets. the men's room (x>XM) has one basin on your left and five toilets, the women's room two basins on your right and four toilets
    for s in(-1,1):
        y0=ff(XM)+.17; w=.92; D_=1.3; xb=XM+s*.075; xf=xb+s*D_; bar=lambda y0_,y1_,x,z0,z1,m:box(min(x-.015,x+.015),y0_,max(x-.015,x+.015),y1_,z0,z1,m); n=6 if k==3 else 5 if s>0 else 4
        for i in range(n+1):
            y=y0+i*w
            if i: box(min(xb,xf),y-.013,max(xb,xf),y+.013,z+.12,z+2.1,'white'); rod((xf-s*.06,y,z),(xf-s*.06,y,z+.12),.014,'steel',8)
            if i==n: continue
            bar(y,y+.14,xf,z+.12,z+2.1,'white'); bar(y+w-.14,y+w,xf,z+.12,z+2.1,'white'); leaf((xf,y),(xf,y+w),.145,w-.145,z+.12,z+2.05,'leafw',0,-s,man=1,stall=1)
            c=y+w/2; wc=k<3 or i==5; put('wc' if wc else 'shower',xb+s*(.33 if wc else .45),c,z,0 if s>0 else 180)
        box(xf-.025,y0,xf+.025,y0+n*w,z+2.1,z+2.14,'steel',False)
        xw=C0 if s<0 else C1; [put('sink',xw-s*.31,y,z,0 if s<0 else 180) for y in((.9,1.9,2.9) if k==3 else (3.5,) if s>0 else (2.6,3.5))]; [put('sqlamp',XM+s*x,y,z+2.88) for x,y in((2.1,-.3),(2.1,2.9),(.9,1.3))]
    for s,x in((-1,C0),(1,C1)): box(x-.16,6.2,x+.16,9.2,z+2.36,z+2.62,'steelD',False); box(min(x,x+s*1.1),6.45,max(x,x+s*1.1),8.95,z,z+.004,'yline' if k<3 else 'lgrey',False)
    for x in P:
        for y in(0,4.1,13.3):
            if 18<x<26 or k==3: continue
            B(x,y,.8,.8,z,z+.3,'white'); B(x,y,.8,.8,z+2.5,z+2.95,'white'); B(x,y,.84,.84,z+2.42,z+2.5,'glow')

# ---------------------------------------------------------------- clusters
seats=0; TABLES5=[]   # the real table5 placements (floor, row, i, x, yc, z): the cluster props below reuse them
for k in(1,2):
    z=Z[k]; LV=f'{k} Stuff'
    for row,(yc,a,e) in enumerate(((2.05,1,10),(8.5,1,9),(15.45,0,13))):
        for i in range(a,e):
            x=16.8-i*1.68+.4; put('table5',x,yc,z); TABLES5.append((k,row,i,x,yc,z))
            for q in range(5):
                y=yc+(q-2)*.69; fwd=q%2==0; seats+=1; put('imac',x+(-.12 if fwd else .12),y,z+.75,0 if fwd else 180); put('office',x+(.68 if fwd else -.68),y+RN.uniform(-.06,.06),z,(180 if fwd else 0)+RN.uniform(-22,22))
            put('tube',x,yc-.9,z+2.45); put('tube',x,yc+.9,z+2.45)
            if i%2==0: put(('bafb','bafl','bafw')[(i//2+int(yc))%3],x+.84,yc+RN.uniform(-.8,.8),z+2.33,90 if i%4 else 0)
    for y in(5.35,11.4): rod((2.4,y,z+2.7),(19.3,y,z+2.7),.17,'alu',12); [rod((x,y,z+2.7),(x+.05,y,z+2.7),.185,'steel',12) for x in range(3,19,2)]
    for j in range(16): x,y=RN.uniform(2.6,17.5),RN.choice([4.9,5.6,6.2,11.1,11.9,12.6]); box(x,y,x+.9,y+.45,z,z+.003,RN.choice(['lblue','lgrey','lblue','sofab']),False)
    for j in range(5): box(18.3,6.45+j*.5,19.3,6.7+j*.5,z+.004,z+.007,'black',False)
    # landing side wall
    o=[(9-9+7.0,9-6.4+7.0,z,z+2.36)]; yN=16.0
    paint((C0,yN),(C0,2.35),z,z+2.95,'bluebrick' if k==1 else 'night',[(yN-9,yN-6.4,z,z+2.37)])
    if k==1: pic((C0,14.0),(C0,9.45),z+.05,z+2.9,'ctrl',.095); pic((C0,2.3),(C0,-1.8),z+.04,z+2.9,'mario',.095)
    else: pic((C0,15.0),(C0,9.4),z+.45,z+2.65,'invader2',.095); put('bagsa',C0-.33,14.27,z,180); put('bagsb',C0-.33,10.15,z,180); pic((C0,2.3),(C0,-1.8),z+.6,z+2.35,'zelda',.095); paint((C0,2.34),(C0,-1.85),z,z+.6,'leaf'); paint((C0,2.34),(C0,-1.85),z+2.35,z+2.95,'leaf')
    if k==1: pic((w0,5.8),(w0,9.2),z+.45,z+2.7,'hood',.085); pic((w0,9.6),(w0,11.5),z+.75,z+2.55,'curious',.085)
    for j in range(5): put('rack',-.6-j*.02,5.5+j*.75,z,0)
    put('tube',.35,8,z+2.6); put('ext',19.2,5.9,z)
# ---------------------------------------------------------------- playgrounds
for k in(1,2):
    z=Z[k]; LV=f'{k} Stuff'; m1='doodle' if k==1 else 'sea'; F=ff(28)
    paint((30.4,5.0),(C1,5.0),z,z+2.95,m1,[(30.4-WX[1],30.4-WX[0],z+WZ[0],z+WZ[1])]); paint((C1,10.4),(30.4,10.4),z,z+2.95,m1,[(WX[0]-C1,WX[1]-C1,z+WZ[0],z+WZ[1])])
    paint((30.4,F),(30.4,5.0),z,z+2.95,m1,[(.8-F,1.65-F,z,z+2.12),(2.4-F,3.3-F,z,z+2.12)]); paint((30.4,10.4),(30.4,rf(30.4)-.17),z,z+2.95,m1,[(.5,1.4,z,z+2.12),(3.2,4.1,z,z+2.12),(5.7,6.6,z,z+2.12)]); paint((C1,yf-.8),(C1,9),z,z+2.95,m1); paint((C1,6.4),(C1,5.0),z,z+2.95,m1)
    if k==2: pic((30.4,F+.05),(30.4,.72),z+.02,z+2.6,'octopus',.095); pic((30.4,11.9),(30.4,13.5),z+.02,z+2.6,'mermaid',.095); pic((30.35,5.0),(28.7,5.0),z+.36,z+2.4,'dolphin',.095)
    # meeting rooms
    for a,e in((F,1.8),(1.8,5.0),(10.4,13.0),(13.0,15.6),(15.6,rf(28)-.07)):
        y=(a+e)/2; big=a==15.6; put('meet',27.6,y,z,90); [put('chairskin',27.6+s,y+t*.72,z,-90 if t>0 else 90) for s in((-.66,0,.66) if big else(-.5,.5)) for t in(-1,1)]; put('tvoff',C1+.14,y,z+1.55)
        put('board',28.6,a+.09,z+1.5,90) if e==5.0 or big else put('board',28.6,e-.09,z+1.5,-90)   # not on the wall with the window
        c=(27.8,y); quad([(c[0]-1.15,c[1]+1.15,z+2.93),(c[0]+1.15,c[1]+1.15,z+2.93),(c[0]+1.15,c[1]-1.15,z+2.93),(c[0]-1.15,c[1]-1.15,z+2.93)],'circ',0,True); put('sqlamp',c[0],c[1],z+2.89); box(C1+.1,a+.1,30.3,e-.1,z+2.932,z+2.937,'white',False)
        box(C1+.1,a+.1,30.3,e-.1,z,z+.003,'lgrey',False)
    put('billiard',34.7,7.6,z,90); put('foosball',38.0,2.4,z,90); put('foosball',38.0,14.6,z,90)
    # feature wall with screens
    if k==1: pic((40.4,10.8),(40.4,10.8-5.6),z,z+.01,'game',.0) if 0 else None
    pic((40.4,9.2),(40.4,6.8),z+.05,z+2.9,'robot' if k==1 else 'vader',.012)
    for y in(5.95,10.05): put('tvgame',40.38,y,z+1.62,180); [put(n,x,y+d,z+.52,r) for n,x,d,r in(('ps5',40.2,.34,180),('pad',40.08,-.02,165),('pad',40.1,-.28,200))]; box(39.95,y-.7,40.38,y+.7,z+.45,z+.52,'white'); [put('pschair',38.6,y+s*.46,z,-s*15) for s in(1,-1)]   # both face the middle of the screen. ps.js counts them, the left one first
    for x,y,c in((39.4,7.3,'pink'),(38.4,8.0,'pink'),(39.5,8.9,'pink'),(37.2,11.4,'teal'),(32.0,12.0,'pink'),(33.3,3.4,'pink'),(41.6,4.2,'yel')) if k==1 else ((36.4,4.6,'pink'),(37.2,4.9,'teal'),(39.3,8.8,'pink'),(37.3,11.4,'yel'),(32.0,12.0,'pink')): put('cube'+c,x,y,z,RN.uniform(0,40))
    put('beanred',38.7 if k==1 else 39.2,8.75 if k==1 else 7.4,z); put('beanlime',37.0 if k==1 else 36.2,5.0 if k==1 else 10.4,z,20)
    for x,y in((32.6,12.6),(36.0,12.4),(33.4,2.2),(36.2,16.6),(33.0,17.2)):
        put('smalltable',x,y,z); put('chess',x,y,z+.46); [put('chairw',x+c,y+s,z,r) for c,s,r in((-.65,0,0),(.65,0,180))]
    for x,y in((42.2,3),(42.4,7),(42.6,11),(42.9,15)):
        if 5<y<FW: continue   # the locked room
        put('table4',x,y,z); put('chess',x,y,z+.74); [put(c,x+s*.62,y,z,180 if s>0 else 0) for s,c in((-1,'chairy'),(1,'chairg'))]
    for a in range(8):
        for e in range(12):
            x,y=31.4+a*1.75,-.9+e*1.75
            if y>19 or x>40.7 and 5<y<FW: continue
            if (a*3+e*5)%7<4: put('boxbaf',x,y,z+2.55+((a+e)%3)*.06,90*((a+e)%2))
            elif (a+e)%3==0: put('sqlamp',x,y,z+2.8)
    for a in range(3): put('sqlamp',26.6+a*1.7,7.7,z+2.8); put('boxbaf',27.4+a*1.7,8.8,z+2.6,90); put('boxbaf',27.4+a*1.7,6.5,z+2.6,90)
    if k==1:
        T4=[[(0,0),(1,0),(2,0),(1,1)],[(0,0),(1,0),(1,1),(2,1)],[(0,0),(0,1),(0,2),(1,0)],[(0,0),(1,0),(2,0),(3,0)],[(0,0),(1,0),(0,1),(1,1)]]
        for j in range(26):
            x,y=RN.uniform(26,39),RN.uniform(5.4,9.6) if j<16 else RN.uniform(11,17); c=RN.choice(['tealfl','yline','grey','teal','black']); 
            if x<31 and not 5.3<y<9.3: continue
            [box(x+a*.3,y+e*.3,x+a*.3+.28,y+e*.3+.28,z,z+.003+j*.0001,c,False) for a,e in RN.choice(T4)]
    else:
        box(26,7.3,33,8.1,z,z+.003,'tealfl',False); quad([(39.6,9.6,z+.006),(39.6,5.6,z+.006),(36.9,5.6,z+.006),(36.9,9.6,z+.006)],'f1337',0,True) if 0 else quad([(37.0,9.7,z+.006),(37.0,5.5,z+.006),(39.3,5.5,z+.006),(39.3,9.7,z+.006)],'f1337',0,True)
        x0,y0=32.2,11.0
        for j in range(5): s=j*.45; [box(*q,z,z+.003,'navyline',False) for q in((x0+s,y0+s,x0+4.6-s,y0+s+.1),(x0+4.5-s,y0+s,x0+4.6-s,y0+4.6-s),(x0+s,y0+4.5-s,x0+4.6-s,y0+4.6-s),(x0+s,y0+s+.6,x0+s+.1,y0+4.6-s))]

# ---------------------------------------------------------------- third floor, bocal
z=Z[3]; LV='3 Stuff'; x1=C0-5.6
paint((x1,12.4),(3.6,12.4),z,z+2.95,'white')
for a,e in((12.6,13.7),(5.0,5.7)): paint((e,12.4),(a,12.4),z,z+2.95,'moss',off=.09)
put('board',11.2,12.5,z+1.35,90); put('board',9.2,12.5,z+1.35,90); [put('tvdash',x,12.62,z+2.45,90) for x in(8.6,10.0,11.4)]
[put('cabinet',x,12.75,z,90) for x in(6.6,7.65)]; put('shelf',4.45,12.7,z,90)
pic((-1.3,13.2),(-1.3,19),z,z+2.95,'tri',.012); [put('tvdash',-1.26,y,z+2.35) for y in(15.2,16.9)]
for x in(2.6,8.2,13.8):   # 12 seats, half of what stood here before
    for y in(16.0,17.62):
        put('desk',x,y,z); put('desk',x+.82,y,z); put('imac',x-.02,y,z+.75,180); put('imac',x+.84,y,z+.75,0); put('bluechair',x-.75,y,z,RN.uniform(-20,20)); put('bluechair',x+1.57,y,z,180+RN.uniform(-20,20))
    put('cubepink',x+.4,14.75,z,20) if x<14 else None
for x in(0,2.4,4.8,7.2,9.6,12,14.4,16.8):
    for y in(14.2,16.8): put('framelamp',x,y,z+2.7)
rod((-.8,18.7,z+2.7),(19.2,18.7,z+2.7),.16,'alu',12)
# lobby with lockers
[put('locker',14.2,y,z) for y in(10.5,11.1,11.7)]; [put('locker',14.2,y,z) for y in(5.6,6.2,6.8,7.4)]; put('shelf',19.2,4.4,z,180); put('plant',19.0,11.8,z); [put('framelamp',16.7,y,z+2.7) for y in(4,7,10)]; put('booth',16.9,3.0,z,90) if 0 else None
put('disc',17.5,11.4,z+2.3)
# lounge with the galaxy wall
pic((3.6,6.1),(3.6,11.5),z+.15,z+2.85,'galaxy',.09)
def hexw(x0,yw,sg,z0):
    for a in range(5):
        for e in range(6):
            if (a*7+e*3)%5==0: continue
            x=x0+a*.33; zz=z0+e*.36+(a%2)*.18; vs=[(x+.19*math.cos(j*math.pi/3),yw,zz+.19*math.sin(j*math.pi/3)) for j in range(6)]; add(vs+[(X_,Y_+sg*.05,Z_) for X_,Y_,Z_ in vs],[q if sg<0 else tuple(reversed(q)) for q in [tuple(range(6,12)),tuple(reversed(range(6)))]+[(j,6+j,6+(j+1)%6,(j+1)%6) for j in range(6)]],'yellow' if (a+e*2)%3 else 'plastic')
hexw(6,5.2+.08,1,z+.55); hexw(7.6,12.4-.08,-1,z+.55); hexw(9.6,5.2+.08,1,z+.55)
box(3.7,5.3,x1-.1,12.3,z,z+.004,'carpet',False)
for n,x,y,r in(('beanblue',4.4,5.9,45),('beangreen',4.4,11.6,-45),('beanred',9.9,11.4,-120),('beangrey',8.6,11.6,-100),('beansky',4.5,8.8,0),('beanlime',10.8,10.9,180),('beangrey',7.4,5.9,80)): put(n,x,y,z,r)
[put('gpouf',x,y,z,r) for x,y,r in((6.4,7.2,30),(8.8,9.9,100),(10.3,6.4,200))]; [put('lowtable',x,y,z,r) for x,y,r in((6.2,9.6,10),(8.2,7.6,80))]; [put('wobble',x,y,z) for x,y in((7.2,8.6),(9.4,8.4),(5.4,7.8),(10.9,7.9))]; [put('bench',4.0,y,z) for y in(7.5,10.1)]
for x in(5,6.8,8.6,10.4,12): put('tube',x,7.4,z+2.6); put('tube',x,10.2,z+2.6)
rod((4,11.7,z+2.7),(x1-.2,11.7,z+2.7),.14,'alu',12)
# front corridor, corner and rooms
put('foosball',.7,4.2,z,0); [put('booth',x,4.75,z,-90) for x in(8.6,11.6)] ; [put('framelamp',x,3.4,z+2.7) for x in(2,5,8,11)]; put('booth',.2,9.0,z,0); put('booth',.2,11.0,z,0); put('lowtable',1.3,10.0,z); put('plant',3.1,12.0,z)
for x0,xw in((2.6,8.2),(8.2,x1)):
    m=(x0+xw)/2; put('meet',m-1.1,.0,z,90); [put('chairw',m-1.1+s*.5,t*.75,z,-90 if t>0 else 90) for s in(-1,1) for t in(-1,1)]; put('tvoff',x0+.1,0,z+1.5); put('framelamp',m-1,0,z+2.7)
put('desk',16.7,-.3,z,90); put('bluechair',16.7,.6,z,-90); put('imac',16.7,-.3,z+.75,90); put('shelf',14.2,.2,z); put('framelamp',16.7,.4,z+2.7)
# events area
box(C1+.1,-1.4,45.0,19.6,z+2.938,z+2.945,'white',False) if 0 else None
prism([(C1+.1,ff(C1)+.2),(41.8,ff(41)+.2),(44.9,19.7),(C1+.1,19.7)],z+2.93,z+2.938,'white',False)
box(40.12,5.0,40.2,10.6,z+.75,z+2.65,'black',False); pic((40.2,10.55),(40.2,5.05),z+.8,z+2.6,'stage',.085,.95)
box(37.6,4.6,40.1,11.0,z,z+.003,'lgrey',False)
for a in range(6):
    for e,y in enumerate((4.7,5.4,6.1,6.8,8.75,9.45,10.15,10.85)): put(('chairy','chairg','chairo','chairw')[(a*2+e)%4],31.6+a*.92,y,z,RN.uniform(-6,6))
put('armgrey',38.6,5.6,z,170); put('armgrey',38.6,10.0,z,190); sq(38.4,7.8,z+.42,.35,.7,.03,'black',.3,.9,20,4); rod((38.4,7.8,z),(38.4,7.8,z+.4),.05,'black'); lathe(38.4,7.5,[(.05,z+.45),(.08,z+.55),(.04,z+.7)],'white',12); lathe(38.4,8.1,[(.05,z+.45),(.07,z+.52),(.03,z+.64)],'white',12)
def letters(x,y,z,h,s='1337',mat='yellow'):   # block letters facing the chairs, read left to right by someone looking at +x
    w=h*.16
    for ch in s:
        for (a0,a1,b0,b1) in {'1':((.2,.42,0,1),(0,.42,.82,1)),'3':((0,.5,0,.18),(0,.5,.82,1),(.12,.5,.41,.59),(.32,.5,0,1)),'7':((0,.5,.82,1),(.32,.5,0,1),(0,.16,.6,1))}[ch]: box(x,y-a1*h,x+.18,y-a0*h,z+b0*h,z+b1*h,mat)
        y-=h*.62
letters(39.3,12.75,z,.8)
[put('shelf',x,19.3,z,-90) for x in(29.5,31.2,32.9,34.6,36.3,38.0)]
for a in range(4):
    for e in range(4): put('sqlamp',28+a*4.4,1.4+e*5.0,z+2.9)
for x,y in((42.6,5),(42.8,8),(43,11)): put('shelf',x,y,z,180)
put('plant',31.0,17.5,z); put('plant',41.2,14.2,z)
# one more chess set on a round table of oterrace() in outside.py, right of the main door. two of its chairs face each other, and the board is turned towards them. it comes last, so the tables inside keep their numbers, see chess.js
LV='0 Outside'; put('chess',27.3,-8.6,.737,-12.8)

# ---------------------------------------------------------------- campus life: cups, notebooks, birds (phase 2)
# small reusable props drawn at the origin facing +x, like every template. no RN draws here, so the RN stream of the
# placements above stays exactly as it was. each prop uses 1 or 2 materials to keep draw calls low.
@tpl('cup')
def _():   # saucer + espresso cup + handle, 9 cm tall. materials: white, brown
    lathe(0,0,[(.042,0),(.043,.004),(.036,.007),(.032,.007)],'white',14)
    lathe(0,0,[(.026,.007),(.030,.012),(.033,.055),(.034,.085),(.032,.088),(.029,.086),(.027,.060),(.024,.014)],'white',14)
    lathe(0,0,[(.028,.083),(.028,.085)],'brown',12)
    for k in range(4):
        a=k*math.pi/4; rod((.012+.020*math.cos(a),.030+.022*math.sin(a),.074-.005*k),(.012+.020*math.cos(a+.8),.030+.022*math.sin(a+.8),.074-.005*(k+1)),.0035,'white',6)
@tpl('mug')
def _():   # tall mug with a handle on the -y side. materials: grey, brown
    lathe(0,0,[(.032,0),(.034,.006),(.036,.088),(.034,.092),(.031,.090),(.029,.008)],'grey',14)
    lathe(0,0,[(.030,.085),(.030,.087)],'brown',12)
    for k in range(4):
        a=k*math.pi/4; rod((.012+.022*math.cos(a),-.034-.020*math.sin(a),.076-.006*k),(.012+.022*math.cos(a+.7),-.034-.020*math.sin(a+.7),.076-.006*(k+1)),.0035,'grey',6)
@tpl('notebook')
def _():   # closed A5 notebook with a band and a pen on top. materials: navy, white
    b(-.074,-.105,.074,.105,0,.010,'navy'); b(-.070,-.101,.070,.101,.010,.012,'white')
    b(-.075,-.018,-.072,.018,0,.013,'navy'); b(.072,-.105,.075,.105,0,.012,'navy')
    rod((.02,-.06,.017),(.02,.07,.017),.004,'navy',6); rod((.02,.07,.017),(.03,.082,.017),.0025,'navy',6)
@tpl('pen')
def _():   # one pen lying flat. material: navy
    rod((-.07,0,.005),(.05,0,.005),.004,'navy',6); rod((.05,0,.005),(.07,0,.005),.0025,'navy',6); rod((-.07,0,.005),(-.078,0,.005),.003,'navy',6)
@tpl('pigeon')
def _():   # a small city pigeon: body, head, beak, eyes, legs, tail and folded wings. materials: lgrey, steelD
    sq(-.01,0,.105,.075,.048,.055,'lgrey',.85,.8,12,8); sq(.055,0,.165,.026,.026,.026,'lgrey',.9,.9,10,6)
    sq(.075,0,.165,.012,.010,.012,'steelD',.8,.8,8,6); sq(.088,.007,.163,.004,.004,.004,'steelD',6,6,6,4)
    sq(.088,-.007,.163,.004,.004,.004,'steelD',6,6,6,4); sq(.083,0,.160,.006,.005,.005,'steelD',.6,.6,6,4)
    for s in(-1,1): rod((.06,s*.016,.16),(.08,s*.014,.15),.0025,'steelD',5)
    for s in(-1,1): rod((.01,s*.018,.07),(.012,s*.02,0),.003,'steelD',5); rod((.012,s*.02,0),(.026,s*.02,0),.0025,'steelD',5); rod((.012,s*.02,0),(.0,s*.02,0),.0025,'steelD',5)
    sq(-.07,0,.125,.055,.022,.022,'lgrey',.7,.5,10,6); sq(-.10,0,.135,.034,.018,.014,'steelD',.5,.5,8,4)
    for s in(-1,1): sq(-.02,s*.045,.11,.065,.006,.035,'steelD',.6,.3,10,5)
# The cluster props sit on the real table5 placements recorded in TABLES5 (never on guessed indices): every cup, mug and
# notebook rests on the desk strip between the iMac chin and the keyboard - x0 +.03 on the user side (+x, even q) or -.03
# for the rotated iMac (odd q) - beside the keyboard, clear of the iMac foot/chin, the keyboard, the mouse and the
# neighbouring seats. No RN draws here, so the RN stream of the placements above stays exactly as it was.
for fl,row,i,x0,yc,z2 in TABLES5:
    LV=f'{fl} Stuff'
    for q in range(5):
        y=yc+(q-2)*.69; fwd=q%2==0; ax=x0+(.03 if fwd else -.03)
        if (i+q+row+fl)%3==0: put('cup',ax,y+(.22 if fwd else -.22),z2+.75)
        elif (i+q)%4==1: put('notebook',ax,y+(.24 if fwd else -.24),z2+.75,0 if fwd else 180)
        elif (i+2*q+fl)%5==2: put('mug',ax,y+(-.22 if fwd else .22),z2+.75)
LV='3 Stuff'; z3=Z[3]
for x in(2.6,8.2,13.8):
    for y in(16.0,17.62):
        if int((x+y)*10)%3==0: put('cup',x,y+.26,z3+.75,180)
        if int((x+y)*10)%4==1: put('notebook',x+.82,y+.30,z3+.75)
        if int((x+y)*10)%5==2: put('pen',x+.86,y-.20,z3+.75,25)
LV='0 Deck'
for x,y in((8.3,16.0),(10.9,18.4),(13.2,16.9)):
    put(('mug','cup')[int((x+y)*10)%2],x+.12,y+.36,DK+.74,40)
LV='0 Outside'
# the four terrace tables that carry a cup, at their real centres from oterrace() in outside.py (the chess table
# 27.3,-8.6 keeps its cup clear of the board at -.36, 0 instead of on the board)
for x,y,ox,oy in((5.7,-9.5,.16,.10),(16.5,-9.5,.16,.10),(27.3,-8.6,-.36,0),(38.1,-8.6,.16,.10)):
    put('cup',x+ox,y+oy,.74,30)
for x,y,r in((6.3,-7.4,60),(6.9,-7.9,200),(16.0,-8.1,120),(26.8,-7.6,300),(28.1,-8.2,10),(37.6,-7.8,170),(38.6,-8.4,250)):
    put('pigeon',x,y,0,r)

print('seats',seats,'pieces',len(INST),'moving parts',len(DYN))
