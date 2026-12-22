
# ================================================================ furniture, fittings, murals
RN=random.Random(13)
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
    INST.append((name,'9' if 'Outside' in LV else LV[0],x,y,z,rot)); f=FOOT[name]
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
    for c,pts in(('white',((-.03,.03,.12),(-.09,.02,.13),(-.15,.02,.05),(-.19,.0,.008),(-.2,-.1,.006),(-.17,-.16,.006),(-.2,-.21,.006),(-.24,-.17,.006),(-.21,-.12,.006),(-.17,-.2,.006))),('red',((-.03,-.05,.13),(-.08,-.04,.12),(-.13,0,.075),(-.16,.02,.02),(-.19,.1,.006),(-.23,.19,.006)))):
        for u,v in zip(pts,pts[1:]): rod(u,v,.0035,c,6)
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
@tpl('snack',(.8,.95,1.9))
def _():
    b(-.39,-.475,-.02,.475,0,1.9,'black'); b(-.02,-.475,.36,-.44,0,1.9,'black'); b(-.02,.44,.36,.475,0,1.9,'black'); b(-.02,-.44,.36,.44,0,.42,'black'); b(-.02,-.44,.36,.44,1.82,1.9,'black'); b(-.02,.2,.36,.23,.42,1.82,'black'); b(-.02,.23,.35,.44,.42,1.82,'black')
    b(.36,-.475,.385,-.43,.04,1.88,'steel'); b(.36,.43,.385,.475,.04,1.88,'steel'); b(.36,-.43,.385,.43,1.83,1.88,'steel'); b(.36,-.38,.375,.1,.12,.3,'plastic'); b(.35,.27,.362,.41,1.2,1.42,'scr'); b(.35,.29,.362,.39,.98,1.12,'steel'); b(.35,.31,.366,.37,.85,.9,'plastic')
    b(-.019,-.44,-.014,.2,.42,1.82,'cooler'); b(.33,-.43,.34,-.41,.45,1.8,'lamp'); b(.33,.17,.34,.19,.45,1.8,'lamp')
    cs=['red','orange','lime','yellow','baf','pink','teal','cream','navy','leaf']
    for k in range(6):
        z=.46+k*.225; b(-.01,-.44,.3,.2,z,z+.008,'steel'); b(.3,-.44,.304,.2,z-.004,z+.03,'white')
        for j in range(7):
            y=-.395+j*.088; c=cs[(k*3+j*7)%10]
            for x in(.24,.13):
                if k<2: lathe(x,y,[(.028,z+.008),(.031,z+.02),(.031,z+.12),(.012,z+.155),(.012,z+.175)],c,10); lathe(x,y,[(.0315,z+.05),(.0315,z+.1)],'cream',10)
                elif k==2: lathe(x,y,[(.027,z+.008),(.031,z+.018),(.031,z+.118),(.026,z+.128)],c,12)
                else: sq(x,y,z+.085,.02,.036,.077,c,.35,.35,10,6); b(x+.017,y-.022,x+.0215,y+.022,z+.06,z+.11,'cream')
    b(.352,-.43,.356,.19,.43,1.82,'glass')
@tpl('coffee',(.7,.75,1.85))
def _(): B(0,0,.68,.75,.04,1.85,'gloss'); B(0,0,.62,.69,0,.04,'plastic'); pic((.34,-.36),(.34,.36),.06,1.82,'coffee',.004,.5); b(.34,-.13,.347,.13,.62,.82,'plastic'); [b(.34,s*.374-.006,.35,s*.374+.006,.04,1.85,'steel') for s in(-1,1)]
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
def tube(pts,r0,r1,mat):   # bent branch or stalk
    n=len(pts)-1; [rod(p,q,r0+(r1-r0)*i/n,mat,6) for i,(p,q) in enumerate(zip(pts,pts[1:]))]
@tpl('palm',(.35,.35,3))
def _():
    H=5.4; n=14; r=[(.36,0),(.3,.35),(.24,1.6),(.23,4.4),(.3,5.0),(.26,H)]
    for (r0,z0),(r1,z1) in zip(r,r[1:]):
        for j in range(n): a,e=2*math.pi*j/n,2*math.pi*(j+1)/n; m='img:trunk:0:0'; UV.setdefault((LV,m),[]).extend([(j/n*2,z0*.7),((j+1)/n*2,z0*.7),((j+1)/n*2,z1*.7),(j/n*2,z1*.7)]); add([(r0*math.cos(a),r0*math.sin(a),z0),(r0*math.cos(e),r0*math.sin(e),z0),(r1*math.cos(e),r1*math.sin(e),z1),(r1*math.cos(a),r1*math.sin(a),z1)],[(0,1,2,3)],m)
    for k in range(48):   # t is the angle from straight up. the last ones are dry and hang down
        a=k*2.4; t=.12+2.0*(k/40)**.8 if k<40 else RN.uniform(2.55,2.9); dry=k>=40; L=1.15 if not dry else .45; W=.98 if not dry else .6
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
        u=1-2*(k+.5)/230; a=k*2.39996; r=RN.uniform(.55,1.02)*(1+.09*math.sin(3*a)*math.cos(2*u)); q=math.sqrt(1-u*u); c=(1.12*r*q*math.cos(a),1.12*r*q*math.sin(a),2.5+.86*r*u)
        n=[c[0]+RN.uniform(-.7,.7),c[1]+RN.uniform(-.7,.7),(c[2]-2.5)*1.3+RN.uniform(-.7,.7)]; l=math.hypot(*n) or 1; n=[i/l for i in n]; b_=RN.uniform(0,6.28); e1=(-n[1],n[0],0) if abs(n[2])<.95 else (1,0,0); l=math.hypot(*e1); e1=[i/l for i in e1]; e2=[n[1]*e1[2]-n[2]*e1[1],n[2]*e1[0]-n[0]*e1[2],n[0]*e1[1]-n[1]*e1[0]]; w=RN.uniform(.27,.4)
        quad([tuple(c[i]+w*(x*(e1[i]*math.cos(b_)+e2[i]*math.sin(b_))+y*(e2[i]*math.cos(b_)-e1[i]*math.sin(b_))) for i in range(3)) for x,y in((-1,-1),(1,-1),(1,1),(-1,1))],'foli',0,True)
@tpl('bollard',(.14,.14,.8))
def _(): B(0,0,.12,.12,0,.8,'frame')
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
for n,im in(('tvgame','game'),('tvdash','dash'),('tvmap','map'),('tvoff','')): tpl(n)(lambda im=im:(b(-.05,-.62,0,.62,-.36,.36,'black'),pic((0,-.6),(0,.6),-.34,.34,im,.004,.9) if im else None))
@tpl('booth',(.85,1.6,1.3))
def _(): sq(0,0,.24,.4,.72,.2,'sofab',.3,.3); b(-.42,-.8,-.3,.8,0,1.3,'sofab'); [b(-.42,s*.76-.05,.4,s*.76+.05,0,1.3,'sofab') for s in(-1,1)]
@tpl('rack',(1.0,.6,2.0))
def _(): B(0,0,1.0,.6,0,2.0,'black'); pic((.5,-.28),(.5,.28),.1,1.95,'rack',.005,.8)
# toilets, kitchen, nurse, prayer
@tpl('wc',(.6,.4,.8))
def _(): lathe(.08,0,[(.12,0),(.13,.2),(.2,.38),(.21,.42)],'white',14); b(-.3,-.2,-.1,.2,.35,.8,'white')
@tpl('sink',(.45,.9,.85))
def _(): b(-.22,-.45,.22,.45,.72,.85,'white'); lathe(.02,0,[(.15,.851),(.15,.855)],'lgrey',14); rod((-.15,0,.85),(-.15,0,1.02),.012,'steel',6); rod((-.15,0,1.02),(-.02,0,1.0),.01,'steel',6); b(-.215,-.42,-.205,.42,1.2,1.9,'alu')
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
@tpl('jet')
def _(): [quad([(-.45*math.cos(a),-.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),2.6),(-.45*math.cos(a),-.45*math.sin(a),2.6)],'spray',0,True) for a in(0,math.pi/3,2*math.pi/3)]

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
for k,z in enumerate((0,5.3,8.55,11.8)):
    LV=f'{k} Core'
    dyn('call',lambda z=z:quad([(CX+.78,Y0-.085,z+1.02),(CX+.93,Y0-.085,z+1.02),(CX+.93,Y0-.085,z+1.25),(CX+.78,Y0-.085,z+1.25)],'call',.3),(CX,Y0-.5,z),0,(0,)*6,fl=k)
    dyn('ind',lambda z=z:quad([(CX-.2,Y0-.1,z+2.17),(CX+.2,Y0-.1,z+2.17),(CX+.2,Y0-.1,z+2.31),(CX-.2,Y0-.1,z+2.31)],'ind',1),(CX,Y0,z),0,(0,)*6)

# ---------------------------------------------------------------- outside
LV='0 Outside'
for a in((-40,-60,-14,-12),(56,-60,82,-12),(-40,-6,-16,30),(56,-6,82,30),(-12,30,60,44),(3,-66,39,-56)):
    box(*a,-.02,.12,'lawn'); [box(*q,-.02,.18,'stone') for q in((a[0]-.25,a[1]-.25,a[2]+.25,a[1]),(a[0]-.25,a[3],a[2]+.25,a[3]+.25),(a[0]-.25,a[1],a[0],a[3]),(a[2],a[1],a[2]+.25,a[3]))]
for k in range(22): a=((-39,-59,-15,-13),(57,-59,81,-13),(-39,-5,-17,29),(57,-5,81,29),(-11,31,59,43))[k%5]; put('palm' if k%3==0 else 'tree',RN.uniform(a[0],a[2]),RN.uniform(a[1],a[3]),.1,RN.uniform(0,360))
for x in(-6,-1.5,3,8,13,30,35,40,45,49): put('tree',x,-8.6)
for x in(-7,49): [put('palm',x+RN.uniform(-.5,.5),y,0,RN.uniform(0,360)) for y in(-17,-29,-41,-53)]
for x in range(-4,48,4): put('bollard',x,-14.2)
for x,y in((9,-22),(15,-30),(21,-22),(21,-40),(27,-30),(33,-22),(33,-42),(9,-42)): put('jet',x,y,.28)
for x in(4.57,9.54,14.71,19.76,24.93,29.74): put('headpot',x+.75,.35,0,-90); put('headpot',x-.75,3.6,0,-90) if x!=24.93 else None
put('pingpong',27.4,2.0,0,90)
for i in range(8):
    for y in(1.0,3.1): put('spot',(P[i]+P[i+1])/2,y,TOP-.02)
for c,(mx,mz) in((31.81,(5.3,11.5)),): pass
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
# reception desk: from the last gate to the pillar in the window, so nobody walks around the gates
da,db=(25.3,7.02),(29.42,4.72); DL=math.dist(da,db); du=((db[0]-da[0])/DL,(db[1]-da[1])/DL); dn=(-du[1],du[0])   # dn points to the staff side
dp=lambda s,o:(da[0]+du[0]*s+dn[0]*o,da[1]+du[1]*s+dn[1]*o)
def dk(s0,s1,o0,o1,z0,z1,mat,col=False): prism([dp(s0,o0),dp(s1,o0),dp(s1,o1),dp(s0,o1)],z0,z1,mat,col)
dk(0,DL,.02,.8,0,1.1,None,True); dk(.1,DL,.14,.2,.06,.74,'white'); dk(.1,DL,.18,.24,0,.06,'black'); dk(.02,1.05,0,.8,.74,.8,'white'); dk(1.55,DL,0,.5,1.09,1.15,'white'); dk(1.5,DL,.1,.16,.74,1.09,'white'); dk(1.3,DL,.35,.95,.72,.76,'white')
for i in range(8):   # the swoosh that joins the low top to the high one
    s0,s1=1.05+i*.0625,1.05+(i+1)*.0625; f=lambda s:.74+.35*(lambda t:t*t*(3-2*t))((s-1.05)/.5); p=[dp(s0,0),dp(s1,0),dp(s1,.6),dp(s0,.6)]; z=[f(s0)+.06,f(s1)+.06,f(s1)+.06,f(s0)+.06]; prism(p,0,.06,'white',False,z); prism([dp(s0,.1),dp(s1,.1),dp(s1,.16),dp(s0,.16)],0,.5,'white',False,[f(s0)+.03,f(s1)+.03,f(s1)+.03,f(s0)+.03])
dk(.12,DL,.128,.14,.08,.1,'led'); hd_=math.degrees(math.atan2(dn[1],dn[0]))
for s in(.55,2.2,3.5): p=dp(s,.55); put('imac',*p,.8 if s<1 else .76,hd_,False)
for s in(1.9,3.3): p=dp(s,1.45); put('office',*p,0,hd_+180+RN.uniform(-20,20))
box(24.72,6.98,25.28,7.06,.35,1.95,'teal'); box(24.70,6.99,25.30,7.05,.33,1.97,'steel',False); box(24.72,6.93,25.28,7.11,.06,.36,'black'); [box(x-.03,y-.03,x+.03,y+.03,0,.06,'plastic',False) for x in(24.8,25.2) for y in(6.92,7.12)]; box(24.88,6.972,25.12,6.98,1.2,1.62,'black',False); box(24.93,6.968,25.07,6.972,1.3,1.44,'white',False)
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
for k,y in enumerate((5.5,6.5)): put('snack' if k else 'coffee',eL(y)+.62,y,0,13)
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
pic((S0+.075,Y0),(21.70,Y0),0,2.44,'shard3',.082); pic((23.03,Y0),(C1-.09,Y0),0,2.44,'shard3',.082); [put('spot',x,13,2.43) for x in(20.6,22.35,24.1)]
pic((25.05,11.3),(22.3,11.3),2.75,4.95,'cap',.1); pic((22.2,11.3),(19.65,11.3),2.75,4.95,'shard2',.1); pic((C0,14.6),(C0,17.3),2.4,4.9,'shard2',.09); pic((C1,17.3),(C1,14.6),2.0,4.9,'shard1',.09)
for x in(21,23.7): put('spot',x,13,4.96)
box(C0+.08,11.38,C1-.08,Y0-.08,mid-.212,mid-.2,'slab',False)
for m in(mid/2,(mid+Z[1])/2,(Z[1]+Z[2])/2,(Z[2]+Z[3])/2): box(C0+.08,Y1+.01,C1-.08,rf(XM)-.17,m-.212,m-.2,'slab',False)
def rw(x0,x1,z0,z1,img): pic((x0,rf(x0)-.1),(x1,rf(x1)-.1),z0,z1,img,.1)
for k,m in((1,(Z[1]+Z[2])/2),(2,(Z[2]+Z[3])/2)):
    LV=f'{k} Core'; rw(23.55,25.0,m+.75,m+2.2,'pacman'); rw(19.7,20.95,m+.75,m+2.1,'ghost' if k==1 else 'tomato'); pic((C0,14.6),(C0,17.3),m-.3,m+2.0,'squares',.09); pic((C1,17.3),(C1,14.6),m-.3,m+2.4,'squares',.09)
for m in(mid/2,(mid+Z[1])/2,(Z[1]+Z[2])/2,(Z[2]+Z[3])/2): LV='0 Core'; box(XM-.12,rf(XM)-.24,XM+.12,rf(XM)-.17,m+1.75,m+1.95,'lamp',False)
# ---------------------------------------------------------------- landings
for k in(1,2,3):
    z=Z[k]; LV=f'{k} Core'
    for dx,dy,w,h in((21.3,1.62,1.02,.62),(22.4,1.62,1.02,.62)): pass
    box(21.2,3.08,23.5,3.12,z+.1,z+1.95,'osb',False); pic((23.5,3.12),(21.2,3.12),z+2.0,z+2.6,'ready',.03); box(21.15,3.08,23.55,3.13,z+1.96,z+1.99,'glow',False); box(21.15,3.08,23.55,3.13,z+2.61,z+2.64,'glow',False)
    for x in(21.13,23.52): box(x,3.08,x+.03,3.13,z+.1,z+2.64,'glow',False)
    put('coffee',22.95 if k==1 else 21.8,3.48,z,90)
    if k==1: put('snack',21.88,3.5,z,90)
    else: put('water',22.75,3.32,z,90)
    if k==1: put('yucca',C0+.45,11.55,z,0); put('yucca',C1-.45,11.55,z,140)
    put('bin',23.65,3.35,z); [put('spot',x,y,z+2.93) for x in(20.8,22.35,23.9) for y in(5,7.6,10.2)]
    for x0,xw in((19.6,21.1),(23.6,25.1)):
        m=(x0+xw)/2; put('wc',m,-1.0,z,90); put('sink',x0+.25 if x0<22 else xw-.25,1.2,z,0 if x0<22 else 180); put('sqlamp',m,.8,z+2.88)
    for s,x in((-1,C0),(1,C1)): box(x-.16,6.2,x+.16,9.2,z+2.36,z+2.62,'steelD',False); box(min(x,x+s*1.1),6.45,max(x,x+s*1.1),8.95,z,z+.004,'yline' if k<3 else 'lgrey',False)
    for x in P:
        for y in(0,4.1,13.3):
            if 18<x<26 or k==3: continue
            B(x,y,.8,.8,z,z+.3,'white'); B(x,y,.8,.8,z+2.5,z+2.95,'white'); B(x,y,.84,.84,z+2.42,z+2.5,'glow')

# ---------------------------------------------------------------- clusters
seats=0
for k in(1,2):
    z=Z[k]; LV=f'{k} Stuff'
    for yc,a,e in((2.05,1,10),(8.5,1,9),(15.45,0,13)):
        for i in range(a,e):
            x=16.8-i*1.68+.4; put('table5',x,yc,z)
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
    else: pic((C0,15.0),(C0,9.4),z+.45,z+2.65,'invader',.095); pic((C0,2.3),(C0,-1.8),z+.6,z+2.35,'zelda',.095); paint((C0,2.34),(C0,-1.85),z,z+.6,'leaf'); paint((C0,2.34),(C0,-1.85),z+2.35,z+2.95,'leaf')
    if k==1: pic((w0,5.8),(w0,9.2),z+.45,z+2.7,'hood',.085); pic((w0,9.6),(w0,11.5),z+.75,z+2.55,'curious',.085)
    for j in range(5): put('rack',-.6-j*.02,5.5+j*.75,z,0)
    put('tube',.35,8,z+2.6); put('ext',19.2,5.9,z)
# ---------------------------------------------------------------- playgrounds
for k in(1,2):
    z=Z[k]; LV=f'{k} Stuff'; m1='doodle' if k==1 else 'sea'; F=ff(28)
    paint((30.4,5.0),(C1,5.0),z,z+2.95,m1); paint((C1,10.4),(30.4,10.4),z,z+2.95,m1)
    paint((30.4,F),(30.4,5.0),z,z+2.95,m1,[(.8-F,1.65-F,z,z+2.12),(2.4-F,3.3-F,z,z+2.12)]); paint((30.4,10.4),(30.4,15.6),z,z+2.95,m1,[(.5,1.4,z,z+2.12),(3.2,4.1,z,z+2.12)]); paint((30.4,15.6),(C1,15.6),z,z+2.95,m1); paint((C1,yf-.8),(C1,9),z,z+2.95,m1); paint((C1,6.4),(C1,5.0),z,z+2.95,m1)
    if k==2: pic((30.4,F+.05),(30.4,.72),z+.02,z+2.6,'octopus',.095); pic((30.4,11.9),(30.4,13.5),z+.02,z+2.6,'mermaid',.095); pic((29.6,5.0),(27.3,5.0),z+.02,z+2.87,'dolphin',.095)
    # meeting rooms
    for a,e in((F,1.8),(1.8,5.0),(10.4,13.0),(13.0,15.6)):
        y=(a+e)/2; put('meet',27.6,y,z,90); [put('chairskin',27.6+s*.5,y+t*.72,z,-90 if t>0 else 90) for s in(-1,1) for t in(-1,1)]; put('tvoff',C1+.14,y,z+1.55); put('board',28.6,e-.09,z+1.5,-90)
        c=(27.8,y); quad([(c[0]-1.15,c[1]+1.15,z+2.93),(c[0]+1.15,c[1]+1.15,z+2.93),(c[0]+1.15,c[1]-1.15,z+2.93),(c[0]-1.15,c[1]-1.15,z+2.93)],'circ',0,True); put('sqlamp',c[0],c[1],z+2.89); box(C1+.1,a+.1,30.3,e-.1,z+2.932,z+2.937,'white',False)
        box(C1+.1,a+.1,30.3,e-.1,z,z+.003,'lgrey',False)
    put('billiard',34.7,7.6,z,90); put('foosball',38.0,2.4,z,90); put('foosball',38.0,14.6,z,90)
    # feature wall with screens
    if k==1: pic((40.4,10.8),(40.4,10.8-5.6),z,z+.01,'game',.0) if 0 else None
    pic((40.4,9.2),(40.4,6.8),z+.05,z+2.9,'robot' if k==1 else 'vader',.012)
    for y in(5.95,10.05): put('tvgame' if k==1 else 'tvoff',40.38,y,z+1.6,180); box(39.95,y-.7,40.38,y+.7,z+.45,z+.52,'white')
    for x,y,c in((38.3,6.4,'pink'),(38.6,7.6,'pink'),(38.3,9.4,'pink'),(37.7,10.3,'teal'),(32.0,12.0,'pink'),(33.3,3.4,'pink'),(41.6,4.2,'yel')) if k==1 else ((36.4,4.6,'pink'),(37.2,4.9,'teal'),(38.9,10.4,'pink'),(37.9,10.7,'yel'),(32.0,12.0,'pink')): put('cube'+c,x,y,z,RN.uniform(0,40))
    put('beanred',38.9,8.5 if k==1 else 4.7,z); put('beanlime',37.8 if k==1 else 36.2,5.6 if k==1 else 10.4,z,20)
    for x,y in((32.6,12.6),(36.0,12.4),(33.4,2.2),(36.2,16.6),(33.0,17.2)):
        put('smalltable',x,y,z); [put('chairw',x+c,y+s,z,r) for c,s,r in((-.65,0,0),(.65,0,180))]
    for x,y in((42.2,3),(42.4,7),(42.6,11),(42.9,15)): put('table4',x,y,z); [put(c,x+s*.62,y,z,180 if s>0 else 0) for s,c in((-1,'chairy'),(1,'chairg'))]
    for a in range(8):
        for e in range(12):
            x,y=31.4+a*1.75,-.9+e*1.75
            if y>19: continue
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
for x in(1.4,4.6,7.8,11.0,14.2,17.0):
    for y in(16.0,17.62):
        put('desk',x,y,z); put('desk',x+.82,y,z); put('imac',x-.02,y,z+.75,180); put('imac',x+.84,y,z+.75,0); put('bluechair',x-.75,y,z,RN.uniform(-20,20)); put('bluechair',x+1.57,y,z,180+RN.uniform(-20,20))
    put('cubepink',x+.4,14.75,z,20) if x<14 else None
for x,y in((16.4,13.6),(18.2,13.6)): put('booth',x,y,z,90)
put('cubeyel',15.7,14.7,z); put('cubeyel',18.75,14.8,z); put('lowtable',17.3,14.75,z,90)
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
box(3.7,5.3,x1-1.1,12.3,z,z+.004,'carpet',False)
for n,x,y,r in(('beanblue',4.4,5.9,45),('beangreen',4.4,11.6,-45),('beanred',9.9,11.4,-120),('beangrey',8.6,11.6,-100),('beansky',4.5,8.8,0),('beanlime',10.8,10.9,180),('beangrey',7.4,5.9,80)): put(n,x,y,z,r)
[put('gpouf',x,y,z,r) for x,y,r in((6.4,7.2,30),(8.8,9.9,100),(10.3,6.4,200))]; [put('lowtable',x,y,z,r) for x,y,r in((6.2,9.6,10),(8.2,7.6,80))]; [put('wobble',x,y,z) for x,y in((7.2,8.6),(9.4,8.4),(5.4,7.8),(10.9,7.9))]; [put('bench',4.0,y,z) for y in(7.5,10.1)]
for x in(5,6.8,8.6,10.4,12): put('tube',x,7.4,z+2.6); put('tube',x,10.2,z+2.6)
rod((4,11.7,z+2.7),(12.6,11.7,z+2.7),.14,'alu',12)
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
for x in(32.2,34.0,36.8,38.4): put('desk',x,.6,z,90); put('chairw',x,1.45,z,-90)
for F0,e in((ff(28)+.1,4.9),(10.5,15.5)): 
    for y in((F0+1.6,3.4) if e<6 else (12,14.2)): put('desk',27.6,y,z,90); put('bluechair',27.6,y+.8,z,-90); put('imac',27.6,y,z+.75,90)
for a in range(8):
    for e in range(8): put('sqlamp',26.6+a*2.35,.2+e*2.55,z+2.9)
for x,y in((42.6,5),(42.8,8),(43,11)): put('shelf',x,y,z,180)
put('plant',31.0,17.5,z); put('plant',41.2,14.2,z)
print('seats',seats,'pieces',len(INST),'moving parts',len(DYN))
