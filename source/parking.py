
# ================================================================ parking under the building, its stairs, the tunnel and the ramp behind the building
# mk.py puts this file between furn.py and outside.py. LV='5 Parking' has its own light picture called park. The open ramp is LV='0 Outside'.
# outside.py cuts the ground open with PHOLE and keeps trees off the road with proad(). drive.js parks the cars in the bays of PBAYS.
PZ=-3.5; PCE=-.35; PX0,PX1,PY0,PY1=-.5,41.5,-1.0,19.7; PT0,PT1=13.25,18.75; PPO=33.0   # floor, ceiling, the four walls, the tunnel from x to x, and the y of its mouth
def puv(vs,uv,img,em=0): m=f'img:{img}:{em}:{int(img in("p_num","p_arrow","p_bike"))}'; UV.setdefault((LV,m),[]).extend(uv); add(list(vs),[tuple(range(len(vs)))],m)
def pflat(cx,cy,w,h,img,turn=0,z=None,u0=0,u1=1):   # picture on the floor. its top points along turn, 0 is the back of the building
    z=PZ+.006 if z is None else z; c,s=math.cos(math.radians(turn)),math.sin(math.radians(turn)); puv([(cx+c*a-s*e,cy+s*a+c*e,z) for a,e in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2))],[(u0,0),(u1,0),(u1,1),(u0,1)],img)
def pline(x0,y0,x1,y1,w=.1,mat='p_line',z=None):   # a line of paint
    z=PZ+.004 if z is None else z; L=math.dist((x0,y0),(x1,y1)); n=(-(y1-y0)/L*w/2,(x1-x0)/L*w/2); add([(x0-n[0],y0-n[1],z),(x1-n[0],y1-n[1],z),(x1+n[0],y1+n[1],z),(x0+n[0],y0+n[1],z)],[(0,1,2,3)],mat)
def pnum(cx,cy,n,turn,h=.62):
    t=str(n); c,s=math.cos(math.radians(turn)),math.sin(math.radians(turn))
    for i,d in enumerate(t): o=(i-(len(t)-1)/2)*h*.62; pflat(cx+c*o,cy+s*o,h*.66,h,'p_num',turn,None,int(d)/10,(int(d)+1)/10)
def ptext(p,q,z0,z1,img,em=0): puv([(*p,z0),(*q,z0),(*q,z1),(*p,z1)],[(0,0),(1,0),(1,1),(0,1)],img,em)   # p is the left end as you see it
LV='5 Parking'
box(PX0-.2,PY0-.2,PX1+.2,PY1+.2,PZ-.25,PZ,'p_floor'); box(PT0-.2,PY1+.2,PT1+.2,PPO+.02,PZ-.25,PZ,'p_floor')
for a in((PX0-.2,PY0-.2,PX1+.2,Y0),(PX0-.2,Y0,C0,PY1+.2),(C1,Y0,PX1+.2,PY1+.2),(C0,Y0,S0,15.8),(PT0-.2,PY1+.2,PT1+.2,PPO)): box(*a,PCE,-.03,'p_ceil')   # the stairs and the shaft stay open
W_=[((PX0,PY0),(PX1,PY0)),((PX1,PY0),(PX1,PY1)),((C1,PY1),(PX1,PY1)),((PT1,PY1),(C0,PY1)),((PX0,PY1),(PT0,PY1)),((PX0,PY0),(PX0,PY1)),((PT0,PY1),(PT0,PPO)),((PT1,PY1),(PT1,PPO))]
for p,q in W_: seg(p,q,-.1 if p[0]!=q[0] else 0,math.dist(p,q)+(.1 if p[0]!=q[0] else 0),.2,PZ,PCE,'p_wall')
cx_,cy_=(PX0+PX1)/2,(PY0+PY1)/2
for i,(p,q) in enumerate(W_):   # a stripe of the school's colour with a dark foot, on the side you see
    L=math.dist(p,q); u=((q[0]-p[0])/L,(q[1]-p[1])/L); n=(-u[1],u[0]); c=((PT0+PT1)/2,26) if i>5 else (cx_,cy_); g=1 if (c[0]-p[0])*n[0]+(c[1]-p[1])*n[1]>0 else -1
    seg(p,q,0,L,.012,PZ+.95,PZ+1.25,'p_teal',False,g*.106); seg(p,q,0,L,.012,PZ,PZ+.22,'p_dark',False,g*.106)
# the core: shaft, stairs up to the hall, and a lobby that cars cannot enter
for x in(C0,C1): wall((x,Y0),(x,rf(x)),PZ,-.02,'p_wall')
wall((C0,rf(XM)),(C1,rf(XM)),PZ,-.02,'p_wall')
wall((S1+.075,Y0),(C1-.075,Y0),PZ,-.03,'p_wall'); shaft(PZ,-.02,PZ); turn(PZ,0,9); hrail(PZ,0)
prism([(C0+.075,15.74),(S0-.075,15.74),(S0-.075,15.8),(C0+.075,15.8)],PCE,.36,'p_wall')
paint((C0,Y0-.02),(C1,Y0-.02),PZ+2.45,PZ+2.8,'p_teal',[],.08)
ptext((S1+.36,Y0-.09),(S1+1.08,Y0-.09),PZ+1.35,PZ+2.07,'p_lift')
for i in range(5): x=C0+.12+i*(C1-C0-.24)/4; cyl(x,12.95,.07,PZ,PZ+.95,'yellow',14); cyl(x,12.95,.073,PZ+.62,PZ+.78,'p_dark',14)
for a,b in(((C0,13.1),(C1,13.1)),((C0,13.1),(C0,Y0)),((C1,13.1),(C1,Y0))): pline(*a,*b,.1,'p_yel')
for i in range(9): x=C0+.35+i*.62; pline(x,13.15,min(x+.75,C1-.05),13.15+(min(x+.75,C1-.05)-x)*1.9,.1,'p_yel')
box(CX-.8,Y0-.75,CX+.8,Y0-.1,PZ,PZ+.012,'dark',False)
# bays. each: middle x, middle y, the way a car points when its nose is at the wall
PBAYS=[]
def bay(n,x,y0,y1,nose): PBAYS.append((n,round(x,2),round((y0+y1)/2,2),nose)); pnum(x,y1-.62 if nose else y0+.62,n,180 if nose else 0)
fx=[.3+2.5*k for k in range(17)]
for k,x in enumerate(fx):
    pline(x,PY0+.1,x,4.0)
    if k<16: bay(k+1,x+1.25,PY0,4.0,180); box(x+.35,PY0+.62,x+2.15,PY0+.78,PZ,PZ+.11,'p_stripe',False)
lx=[-.4+2.5*k for k in range(6)]; rx=[28.5+2.5*k for k in range(6)]
for k,x in enumerate(lx): pline(x,14.7,x,PY1-.1); k<5 and (bay(17+k,x+1.25,14.7,PY1,0),box(x+.35,PY1-.78,x+2.15,PY1-.62,PZ,PZ+.11,'p_stripe',False))
for k,x in enumerate(rx): pline(x,14.7,x,PY1-.1); k<5 and (bay(22+k,x+1.25,14.7,PY1,0),box(x+.35,PY1-.78,x+2.15,PY1-.62,PZ,PZ+.11,'p_stripe',False))
pline(25.45,14.7,28.5,14.7); pline(25.45,14.7,25.45,PY1-.1); pflat(26.95,15.6,1.5,1.5,'p_bike',0)   # two wheels
for i in range(4): x=26.0+i*.62; rod((x,PY1-1.5,PZ),(x,PY1-1.5,PZ+.72),.022,'steel'); rod((x,PY1-1.5,PZ+.72),(x,PY1-.6,PZ+.72),.022,'steel'); rod((x,PY1-.6,PZ+.72),(x,PY1-.6,PZ),.022,'steel')
addc([(25.9,PY1-1.55,PZ),(28.0,PY1-1.55,PZ),(28.0,PY1-1.55,PZ+.75),(25.9,PY1-1.55,PZ+.75)],[(0,1,2,3)])
# pillars between the bays with yellow and black guards, and beams from wall to wall
PPIL=[(x,2.6) for x in fx[::3]]+[(lx[2],16.4),(lx[4],16.4),(rx[1],16.4),(rx[3],16.4)]
for x,y in PPIL: box(x-.2,y-.35,x+.2,y+.35,PZ,PCE,'p_wall'); prism([(x-.215,y-.365),(x+.215,y-.365),(x+.215,y+.365),(x-.215,y+.365)],PZ,PZ+1.1,'p_stripe',False); prism([(x-.212,y-.362),(x+.212,y-.362),(x+.212,y+.362),(x-.212,y+.362)],PZ+2.0,PZ+2.3,'p_teal',False)
for x in fx[::3]: box(x-.18,PY0+.1,x+.18,14.55 if C0-.2<x<C1+.2 else PY1-.1,PCE-.36,PCE,'p_ceil',False)
for y in(2.6,): box(PX0+.1,y-.16,PX1-.1,y+.16,PCE-.3,PCE,'p_ceil',False)
# lamps in long rows, pipes, a tray for cables, a duct
def tube_(x0,y0,x1,y1): B((x0+x1)/2,(y0+y1)/2,abs(x1-x0)+.16,abs(y1-y0)+.16,PCE-.34,PCE-.28,'white') if NOCOL else box(min(x0,x1)-.09,min(y0,y1)-.09,max(x0,x1)+.09,max(y0,y1)+.09,PCE-.42,PCE-.36,'white',False); box(min(x0,x1)-.05,min(y0,y1)-.05,max(x0,x1)+.05,max(y0,y1)+.05,PCE-.455,PCE-.42,'lamp',False)
for y in(6.6,11.6):
    for k in range(13): x=1.6+k*3.2; tube_(x-.7,y,x+.7,y)
for k in range(8): x=2.9+5*k; tube_(x-.6,.6,x+.6,.6)
for x in(3.35,8.35,31.0,36.0,39.9): tube_(x-.6,17.4,x+.6,17.4)
for x in(26.9,22.35): tube_(x-.55,17.4 if x>25 else 13.9,x+.55,17.4 if x>25 else 13.9)
for a in((21.3,19.75,23.4,19.83,.42,.5),(C1-.14,15.3,C1-.07,16.5,1.0,1.08),(C0+.07,15.2,C0+.14,16.2,-.62,-.54)): box(*a,'lamp',False)   # on the walls of the stairs
for y in(21.6,25.6,29.6): tube_(PT0+.75,y-.7,PT0+.75,y+.7); tube_(PT1-.75,y-.7,PT1-.75,y+.7)
rod((PX0+.1,5.2,PCE-.42),(PX1-.1,5.2,PCE-.42),.045,'red'); rod((PX0+.1,13.2,PCE-.42),(PX1-.1,13.2,PCE-.42),.03,'red')
for k in range(14): x=1+k*3; rod((x,5.2,PCE-.42),(x,5.2,PCE-.5),.012,'steel')
box(PX0+.1,8.6,PX1-.1,9.4,PCE-.62,PCE-.22,'p_duct',False); [box(x,8.58,x+.05,9.42,PCE-.64,PCE-.2,'steelD',False) for x in(4,10,16,22,28,34,40)]; [box(x,8.8,x+.5,9.2,PCE-.63,PCE-.62,'dark',False) for x in(6.8,12.8,18.8,24.8,30.8,36.8)]
box(PX0+.1,12.35,PX1-.1,12.65,PCE-.4,PCE-.36,'steelD',False); [rod((PX0+.1,12.4+.05*i,PCE-.345),(PX1-.1,12.4+.05*i,PCE-.345),.014,m) for i,m in enumerate(('dark','p_teal','dark','ochre'))]
# signs, arrows, the long wall, fire things and two chargers
ptext((PX0+.115,4.3),(PX0+.115,14.5),PZ+.32,PZ+2.87,'p_mural')
def hang(x,y,left,img,w,h,z): box(x-w/2-.03,y-.03,x+w/2+.03,y+.03,z-.03,z+h+.03,'dark',False); ptext((x-w/2,y-.036),(x+w/2,y-.036),z,z+h,img,.55); [rod((x+s*w*.4,y,z+h),(x+s*w*.4,y,PCE),.01,'steel') for s in(-1,1)]
hang(9.2,12.9,0,'p_exit',1.5,.47,PZ+2.3); hang(30.5,12.9,0,'p_exitl',1.5,.47,PZ+2.3)
for x,t in((3.5,-90),(9.0,-90),(27.5,90),(34.5,90)): pflat(x,10.9,.75,2.2,'p_arrow',t)
for x,t in((6,90),(25,90),(33,90)): pflat(x,7.3,.75,2.2,'p_arrow',t)
for y in(23,29): pflat(14.75,y,.7,2.1,'p_arrow',180); pflat(17.25,y,.7,2.1,'p_arrow',0)
for k in range(5): pline(16,20.6+k*2.6,16,22.0+k*2.6,.1)
for y in(20.4,): box(PT0+.12,y-.2,PT1-.12,y+.2,PZ,PZ+.045,'p_stripe',False)
def exting(x,y,n): c=(x+n[0]*.1,y+n[1]*.1); lathe(*c,[(.072,PZ+.75),(.075,PZ+.78),(.075,PZ+1.2),(.03,PZ+1.28),(.022,PZ+1.34)],'red',14); B(c[0],c[1],.05,.05,PZ+1.33,PZ+1.4,'dark'); B(x+n[0]*.02,y+n[1]*.02,.3 if n[1] else .03,.3 if n[0] else .03,PZ+1.5,PZ+1.8,'red')
NOCOL=True
exting(C0-.1,16.8,(-1,0)); exting(C1+.1,16.8,(1,0)); exting(PX1-.1,9,(-1,0)); exting(PX0+.1,3.4,(1,0)); exting(PT1-.1,27.6,(-1,0))
for k in(17,18): x=fx[0]-.7+2.5*(k-17)+.05+1.2; B(x,PY1-.24,.34,.22,PZ,PZ+1.35,'white'); B(x,PY1-.36,.24,.02,PZ+.9,PZ+1.2,'scr'); B(x,PY1-.36,.26,.02,PZ+.3,PZ+.8,'p_teal'); rod((x+.17,PY1-.3,PZ+1.1),(x+.2,PY1-.4,PZ+.4),.016,'dark')
lathe(PT0+.35,PY1-.42,[(.02,PZ+2.2),(.26,PZ+2.24),(.3,PZ+2.3),(.02,PZ+2.42)],'steel',18)
NOCOL=False

# ---------------------------------------------------------------- the ramp: from the west road down to the mouth of the tunnel, as the satellite pictures show it
LV='0 Outside'; PGZ=-.02
_P=[(-2.9,85.6),(3.2,77.0),(7.3,70.4),(11.0,63.2),(13.4,57.2),(15.1,51.4),(15.8,45.4),(15.95,40.4),(16,36.5),(16,PPO)]
def _cr(P_,n):   # smooth line through the points
    Q=[tuple(2*a-b for a,b in zip(P_[0],P_[1]))]+P_+[tuple(2*a-b for a,b in zip(P_[-1],P_[-2]))]; out=[]
    for i in range(1,len(Q)-2):
        for k in range(n):
            t=k/n; out.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for a,b,c,d in zip(Q[i-1],Q[i],Q[i+1],Q[i+2])))
    return out+[P_[-1]]
PRO=_cr(_P,6); PW=2.65; PS=[0]
for p,q in zip(PRO,PRO[1:]): PS.append(PS[-1]+math.dist(p,q))
_s0=next(s for s,p in zip(PS,PRO) if p[1]<67); _s1=PS[-1]-1.2
def pz_(s):   # height of the road. both ends of the slope are round, so a low car does not touch
    e=6; L=_s1-_s0; g=(PGZ-PZ)/(L-e); s=max(0,min(L,s-_s0)); d=g*s*s/(2*e) if s<e else g*(s-e/2) if s<L-e else (PGZ-PZ)-g*(L-s)**2/(2*e); return PGZ-d
def pside(i,o): a,b=PRO[max(0,i-1)],PRO[min(len(PRO)-1,i+1)]; L=math.dist(a,b); n=(-(b[1]-a[1])/L,(b[0]-a[0])/L); return (PRO[i][0]+n[0]*o,PRO[i][1]+n[1]*o)
def proad(p,m=3.4):   # is this spot on the road?
    return any(math.dist(p,q)<m for q in PRO)
PHOLE=[]
for i in range(len(PRO)-1):
    s,t=PS[i],PS[i+1]
    if s<_s0-1e-6: continue
    za,zb=pz_(s),pz_(t); a,b,c,d=pside(i,-PW-.02),pside(i,PW+.02),pside(i+1,PW+.02),pside(i+1,-PW-.02); PHOLE.append([pside(i,-PW-.2),pside(i,PW+.2),pside(i+1,PW+.2),pside(i+1,-PW-.2)])
    prism([a,b,c,d],zb-.2,zb,'o_ramp',True,[za,za,zb,zb])
    for g in(-1,1):   # walls that hold the earth, with a stone on top
        h=lambda z:PGZ+min(.9,.32+(PGZ-z)*1.3); q=[pside(i,g*PW),pside(i,g*(PW+.3)),pside(i+1,g*(PW+.3)),pside(i+1,g*PW)]
        for y0,y1 in((0,1),(1,2),(2,3)):   # flat bottoms, sloped tops
            pass
        base=min(za,zb)-.3; ta,tb=h(za),h(zb); a_=sum(p[0]*r[1]-r[0]*p[1] for p,r in zip(q,q[1:]+q[:1])); q=q if a_>0 else q[::-1]; T4=[ta,ta,tb,tb] if a_>0 else [tb,tb,ta,ta]
        vs=[(*p,base) for p in q]+[(*p,z) for p,z in zip(q,T4)]; fs=[(4,5,6,7)]+[(k,(k+1)%4,4+(k+1)%4,4+k) for k in range(4)]; add(vs,fs,'o_cream'); addc(vs,fs)
        q=[pside(i,g*(PW-.05)),pside(i,g*(PW+.35)),pside(i+1,g*(PW+.35)),pside(i+1,g*(PW-.05))]; prism(q,0,.07,'o_sill',False,[ta+.07,ta+.07,tb+.07,tb+.07])
        q=[pside(i,g*(PW-.012)),pside(i,g*PW),pside(i+1,g*PW),pside(i+1,g*(PW-.012))]
        if zb<-1.3: prism(q,0,.28,'p_teal',False,[za+1.2,za+1.2,zb+1.2,zb+1.2])
    for o in(-PW+.12,PW-.12): add([(*pside(i,o-.05),za+.006),(*pside(i,o+.05),za+.006),(*pside(i+1,o+.05),zb+.006),(*pside(i+1,o-.05),zb+.006)],[(3,2,1,0)],'p_line')
prism([(PT0-.35,PPO-.02),(PT1+.35,PPO-.02),(PT1+.35,PPO+.28),(PT0-.35,PPO+.28)],PCE,PGZ+.9,'o_cream'); prism([(PT0-.4,PPO-.07),(PT1+.4,PPO-.07),(PT1+.4,PPO+.33),(PT0-.4,PPO+.33)],PGZ+.9,PGZ+.97,'o_sill')
for x0,x1 in((PT0-.2,16-PW),(16+PW,PT1+.2)): prism([(x0,PPO),(x1,PPO),(x1,PPO+.28),(x0,PPO+.28)],PZ-.2,PCE,'o_cream')
ptext((18.15,PPO+.29),(13.85,PPO+.29),PCE+.08,PCE+1.155,'p_gate')
box(PT0+.1,PPO+.5,PT1-.1,PPO+.62,PCE-.42,PCE-.3,'p_stripe',False); [rod((x,PPO+.56,PCE-.3),(x,PPO+.3,PCE+.2),.012,'steel') for x in(14,18)]   # the bar that says how high a car may be
for i in(20,28,36): p=pside(i,1.2); q=PRO[i+1]; pflat(p[0],p[1],.7,2.1,'p_arrow',math.degrees(math.atan2(q[1]-PRO[i][1],q[0]-PRO[i][0]))-90,pz_(PS[i])+.16) if False else None
# the gatehouse at the west road, and a barrier that stands open
_g=[(8.9,78.5),(9.4,73.9),(16.6,74.7),(16.0,79.4)]; prism(_g,PGZ,3.1,'o_cream'); _c=(sum(p[0] for p in _g)/4,sum(p[1] for p in _g)/4); _o=lambda k:[(_c[0]+(p[0]-_c[0])*k,_c[1]+(p[1]-_c[1])*k) for p in _g]
PGATE=_o(1.35); prism(_o(1.10),3.1,3.34,'o_cream2',False); prism(_o(1.012),0,.45,'o_rust',False); prism(_o(1.006),1.0,2.35,'o_pane',False)
for k in range(4):
    p,q=_g[k],_g[(k+1)%4]; L=math.dist(p,q); m=max(2,round(L/1.5))
    for i in range(m+1): seg(p,q,max(0,L*i/m-.05),min(L,L*i/m+.05),.14,.45,2.36,'o_cream',False)
_i=min(range(len(PRO)),key=lambda i:math.dist(PRO[i],(5.6,73.4)))
for g in(1,-1):
    p=pside(_i,g*(PW+.45)); box(p[0]-.17,p[1]-.17,p[0]+.17,p[1]+.17,PGZ,1.05,'yellow' if g==1 else 'steelD')
    if g==1: q=pside(_i,0); u=((q[0]-p[0])/math.dist(p,q),(q[1]-p[1])/math.dist(p,q)); [rod((p[0]+u[0]*.16*k,p[1]+u[1]*.16*k,.95+.92*k*.62),(p[0]+u[0]*.16*(k+1),p[1]+u[1]*.16*(k+1),.95+.92*(k+1)*.62),.045,'red' if k%2 else 'white') for k in range(7)]
p=pside(_i-3,PW+.9); rod((*p,PGZ),(*p,2.1),.04,'steel'); q=pside(_i-6,0); d=((q[0]-p[0])/math.dist(p,q),(q[1]-p[1])/math.dist(p,q)); l=(d[1],-d[0]); ptext((p[0]+l[0]*-1.1+d[0]*.05,p[1]+l[1]*-1.1+d[1]*.05),(p[0]+l[0]*1.1+d[0]*.05,p[1]+l[1]*1.1+d[1]*.05),1.5,2.05,'p_gate')
PHOLE+=[[(S0,Y0),(C1,Y0),(C1,19.84),(S0,19.84)],[(C0,15.8),(S0,15.8),(S0,19.84),(C0,19.84)]]   # stairs and shaft
