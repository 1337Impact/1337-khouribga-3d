# The student residence south east of the school: five bars, the restaurant, courts, gardens and the avenue in front of it.
# outside.py runs this file at its end, so everything from build.py, furn.py and outside.py is here too. The shapes come from site_plan/home.py, traced from the satellite. Read docs/OUTSIDE.md first.
# LV='0 Home' the buildings, LV='0 Yard' the ground. Each has its own light picture. The page loads both after you can walk.
import home as hm
OKEEP,ORN=ORN,random.Random(41)   # own random numbers, so nothing at the school moves
HV0,HV1,HL,HM,HG,HZ_,HT=hm.V0,hm.V1,hm.LEN,hm.MID,hm.GAL,hm.Z,hm.TOP
def hnear(p,L_): return min(math.dist(p,op.lerp(a,b_,k/8)) for a,b_ in zip(L_,L_[1:]) for k in range(9))   # distance to a line

# ---------------------------------------------------------------- plants that only grow here
@tpl('hbush')
def _(): obush(.85,.95,96,.29,('o_leaf','o_shade','o_shade'),.74)
@tpl('hbush~lo')
def _(): sq(0,0,.4,.72,.72,.42,'o_core',1,1,6,4); [ocard((.55*math.cos(k*2.4),.55*math.sin(k*2.4),.35+.4*(k%3)/3),(math.cos(k*2.4),math.sin(k*2.4),.7),.52,('o_leaf','o_shade')[k%2]) for k in range(11)]
@tpl('hrose')
def _():   # the flower beds at the container square
    obush(.7,.62,60,.24,('o_flora','o_shade'),.7)
    for k in range(26): a=k*2.39996; r=.66*math.sqrt((k+.5)/26); z=.62-.3*r*r+ORN.uniform(-.03,.05); x,y=r*math.cos(a),r*math.sin(a); e=.035; add([(x+e,y,z),(x,y+e,z),(x-e,y,z),(x,y-e,z),(x,y,z+e),(x,y,z-e)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(1,0,5),(2,1,5),(3,2,5),(0,3,5)],('o_rose','o_rose','white')[k%3])
@tpl('hrose~lo')
def _(): sq(0,0,.25,.6,.6,.26,'o_core',1,1,6,4); [ocard((.42*math.cos(k*2.4),.42*math.sin(k*2.4),.3+.2*(k%2)),(math.cos(k*2.4)*.5,math.sin(k*2.4)*.5,1),.42,'o_flora') for k in range(8)]
def hblades(n,L,w):
    for k in range(n):
        a=k*2.39996; t=.25+.95*((k+.5)/n)**.7; l=L*ORN.uniform(.75,1.1); c,s=math.cos(a),math.sin(a); r=.06+.12*k/n; P_=[(r*c,r*s,0),((r+l*.45*math.sin(t)*.7)*c,(r+l*.45*math.sin(t)*.7)*s,l*.52),((r+l*math.sin(t))*c,(r+l*math.sin(t))*s,l*(.88-.42*t))]
        vs=[(x-q*s*g,y+q*c*g,z) for (x,y,z),g in zip(P_,(w,w*.9,w*.15)) for q in(-1,1)]; fs=[(0,1,3,2),(2,3,5,4)]; add(vs,fs+[f[::-1] for f in fs],'o_blade' if k%3 else 'o_blade2')
@tpl('hgrass')
def _(): hblades(64,1.15,.016)
@tpl('hgrass~lo')
def _(): hblades(16,1.15,.05)

# ---------------------------------------------------------------- the five bars
def hwins(f,s0,s1,k):   # tall dark windows and doors of one floor, in the uneven rhythm of the photos
    z=HZ_[k]; s=s0+.7; i=k*2
    while s+.95<s1: f.pan(s-.06,s+.96,.03,z+.02,z+2.42,'o_hbox'); f.pan(s,s+.9,.06,z+.08,z+2.36,'o_pane'); s+=(1.75,2.9,1.55,3.6,2.3)[i%5]; i+=1
def hbox(f,s,k,d):   # dark box that hangs in front of the gallery
    z0,z1,a,b_=HZ_[k]-.16,HZ_[k]+3.24,s-1.7,s+1.7; e=d+1.6; g=d-.3
    f.box(a,b_,g,e,z1-.18,z1,'o_hbox'); f.box(a,b_,g,e,z0,z0+.18,'o_hbox'); f.box(a,a+.18,g,e,z0+.18,z1-.18,'o_hbox'); f.box(b_-1.0,b_,g,e,z0+.18,z1-.18,'o_hbox')   # one side is closed
    f.pan(a+.18,b_-1,g+.02,z0+.18,z1-.18,'o_pane'); f.pan(a+.18,b_-1,e-.1,z0+.2,z0+1.25,'glass')
def hfront(f,s0,s1,n,boxes,slats,d=HG):   # n floors of galleries. boxes: (s, floor), slats: from s, to s
    f.pan(s0,s1,0,-.02,HZ_[n],'o_hwall')
    for k in range(n): hwins(f,s0,s1,k)
    for k in range(1,n+1): f.box(s0,s1,0,d,HZ_[k]-.28,HZ_[k],'o_hwall')
    near=[(s,k) for s,k in boxes if s0-1<s<s1+1]
    for k in range(1,n+(n<4)):
        cut=sorted((s-1.75,s+1.75) for s,q in near if q==k); x=s0+.05
        for a,b_ in cut+[(s1-.05,0)]:
            if a-x>.3: f.pan(x,a,d-.07,HZ_[k]+.04,HZ_[k]+1.0,'glass'); f.box(x,a,d-.1,d-.04,HZ_[k]+1.0,HZ_[k]+1.05,'o_hbox')
            x=max(x,b_)
    zt=HZ_[n]-.05
    for a,b_ in slats:
        for i in range(int((min(b_,s1)-max(a,s0))/.34)):
            s=max(a,s0)+.17+.34*i; Z_=[3.0]
            for q,k in sorted(near,key=lambda q:q[1]):
                if abs(q-s)<1.78: Z_+=[HZ_[k]-.18,HZ_[k]+3.26]
            Z_.append(zt)
            for z0,z1 in zip(Z_[::2],Z_[1::2]):
                if z1-z0>.4: p=[f.at(s-.03,d-.03),f.at(s-.03,d+.10),f.at(s+.03,d+.10),f.at(s+.03,d-.03)]; add([(*q,z) for z in(z0,z1) for q in p],[(1,2,6,5),(0,1,5,4),(2,3,7,6),(3,0,4,7)],'o_slat')
    for s,k in near: 
        if s0<=s<s1: hbox(f,s,k,d)
HDOOR=2.6   # height of the ways into the bars and the restaurant. dorm.py builds what lies behind them
def hfins(f,a,b_,d):   # stair tower: four tan panels with notched edges, dark glass behind, and the way in between the two in the middle
    w=b_-a; zt=15.0; D=d+.45; m_=(a+b_)/2; e0,e1=m_-1.2,m_+1.2; side=lambda s,o:add([(*f.at(s,i),z) for i,z in((0,-.02),(d-.2,-.02),(d-.2,14.2),(0,14.2))],[(0,1,2,3) if o else (3,2,1,0)],'o_hwall'); side(a,False); side(b_,True)   # nothing behind the glass, or you would look at it from inside
    f.pan(a+.05,e0,d-.2,0,HDOOR,'o_pane'); f.pan(e1,b_-.05,d-.2,0,HDOOR,'o_pane'); f.pan(a+.05,b_-.05,d-.2,HDOOR,14.2,'o_pane')
    f.box(e0,e1,d-.2,D+.9,HDOOR,HDOOR+.12,'o_hbox'); f.box(e0+.25,e1-.25,D+.25,D+.45,HDOOR-.015,HDOOR,'glow'); [f.box(s-.05,s+.05,d-.2,D+.06,-.02,HDOOR,'o_hbox') for s in(e0-.05,e1+.05)]
    for k in range(1,8):
        for s0,s1 in(((a,e0),(e1,b_)) if k==1 else((a,b_),)): f.box(s0,s1,d-.2,d-.1,1.85*k-.05,1.85*k+.05,'o_hbox')
    G_=[]
    for i in range(3): m=a+w*(i+1)/4; g=(1,-1,1)[i]; q=(0,1.1,-.6)[i]; G_.append([(z,m-.27-(.85*o if g<0 else 0),m+.27+(.85*o if g>0 else 0)) for z,o in((-.02,1 if i==1 else 0),(1.0,1 if i==1 else 0),(1.7,0),(3.0+q,0),(3.8+q,1),(7.9+q,1),(8.7+q,0),(zt,0))])
    ed=lambda i,z,c: next(lerp(p[c],q[c],(z-p[0])/((q[0]-p[0]) or 1)) for p,q in zip(G_[i],G_[i][1:]) if z<=q[0]+1e-6)
    zs=sorted({round(p[0],3) for g in G_ for p in g}|{HDOOR})
    for z0,z1 in zip(zs,zs[1:]):
        for i in range(4):
            l=[a if i==0 else ed(i-1,z,2) for z in(z0,z1)]; r=[b_ if i==3 else ed(i,z,1) for z in(z0,z1)]
            if z1<=HDOOR and i in(1,2): l,r=(l,[min(s,e0) for s in r]) if i==1 else ([max(s,e1) for s in l],r)
            q=lambda s,e,z:(*f.at(s,e),z)
            add([q(l[0],D,z0),q(r[0],D,z0),q(r[1],D,z1),q(l[1],D,z1)],[(0,1,2,3)],'o_fin')
            add([q(l[0],d-.2,z0),q(l[0],D,z0),q(l[1],D,z1),q(l[1],d-.2,z1)],[(0,1,2,3)],'o_fin'); add([q(r[0],D,z0),q(r[0],d-.2,z0),q(r[1],d-.2,z1),q(r[1],D,z1)],[(0,1,2,3)],'o_fin')
    for i in range(4):   # tops and backs, where they stand above the roof
        l,r=a if i==0 else ed(i-1,zt,2),b_ if i==3 else ed(i,zt,1); f.lie(l,r,d-.2,D,zt,'o_fin'); x,y=f.at(r,d-.2),f.at(l,d-.2); add([(*x,14.2),(*y,14.2),(*y,zt),(*x,zt)],[(0,1,2,3)],'o_fin')
    f.lie(a,b_,-.1,d-.2,14.2,'o_hroof')
def hbar(n):
    P=lambda u,v:os_(hm.at(n,u,v)); F_=lambda u0,v0,u1,v1:OFace(P(u0,v0),P(u1,v1)); E=hm.V0E; (a0,b0),(a1,b1)=hm.FINS; n0,n1,nv=hm.NOTCH; tu,tv=hm.TERR; Z3=HZ_[3]; R_=HZ_[4]
    f=F_(0,HV0,HM,HV0); g=F_(HM,E,HL,E); h=F_(HL,HV1,0,HV1); B0=[(u,k) for u,k in hm.BOX0]; Bg=[(u-HM,k) for u,k in hm.BOX0]; Bh=[(HL-u,k) for u,k in hm.BOX1]
    hfront(f,0,n0,4,B0,[(1.2,3.2),(6.8,16.8)]); hfront(f,n0,n1,3,B0,[(n0+1,n1)]); hfront(f,n1,HM+.9,4,B0,[(n1,HM+.9)])
    hfins(g,a0-HM,b0-HM,HG); hfront(g,b0-HM,HL-HM,4,Bg,[(b0-HM,b0-HM+3),(19.5,26),(29,33.5)])
    hfront(h,0,HL-tu,3,Bh,[(1,HL-tu)]); hfront(h,HL-tu,HL-b1,4,Bh,[(HL-tu,12),(17.6,28.5)]); hfins(h,HL-b1,HL-a1,HG); hfront(h,HL-a1,HL,4,Bh,[(HL-a1,HL-9.4),(HL-5.6,HL-1.4)])
    F_(HM,HV0,HM,E).pan(0,HV0-E,0,-.02,HT,'o_hwall')
    # ends, each with the patterned panel
    e=F_(0,HV1,0,HV0); e.pan(0,e.L,0,-.02,R_,'o_hwall'); r=F_(HL,E,HL,HV1); r.pan(0,tv-E,0,-.02,R_,'o_hwall'); r.pan(tv-E,r.L,0,-.02,Z3,'o_hwall')
    v0,v1,o=hm.PANEL
    for q,s0 in((e,HV1-v1),(r,v0-E)):
        s1=s0+v1-v0; q.box(s0,s1,0,o,-.02,13.2,'o_hwall'); q.pan(s0+.1,s1-.1,o+.04,.12,13.1,'o_hpatt'); q.lie(s0+.25,s1-.25,.1,o-.25,13.21,'o_hbox')
        for i in range(8):
            for s in(s0+1.15,s1-1.15): q.pan(s-.09,s+.09,o+.08,1.3+1.55*i,1.88+1.55*i,'o_pane')
    # roofs, white rims, the two terraces
    for z,Q in((R_,[(0,HV0),(n0,HV0),(n0,HV1),(0,HV1)]),(R_,[(n0,nv),(n1,nv),(n1,HV1),(n0,HV1)]),(R_,[(n1,HV0),(HM,HV0),(HM,HV1),(n1,HV1)]),(R_,[(HM,E),(tu,E),(tu,HV1),(HM,HV1)]),(R_,[(tu,E),(HL,E),(HL,tv),(tu,tv)]),(Z3,[(n0,HV0),(n1,HV0),(n1,nv),(n0,nv)]),(Z3,[(tu,tv),(HL,tv),(HL,HV1),(tu,HV1)])): add([(*P(*p),z) for p in Q],[(0,1,2,3)],'o_hroof' if z==R_ else 'o_hpath')
    rim=lambda q,s0,s1,z=R_,t=HT:q.box(s0,s1,-.3,0,z,t,'o_hwall')
    rim(f,0,n0); rim(f,n1,HM); rim(g,0,HL-HM); rim(h,HL-tu,HL); rim(e,.3,e.L-.3); rim(r,.3,tv-E-.3)
    for q in(F_(n0,nv,n1,nv),F_(n0,HV0,n0,nv),F_(n1,nv,n1,HV0),F_(HL,tv,tu,tv),F_(tu,tv,tu,HV1)): q.pan(0,q.L,0,Z3,R_,'o_hwall'); rim(q,0,q.L); hwins(q,.4,min(q.L,6),3) if q.L>5 else None
    rim(r,tv-E,r.L,Z3,Z3+.35); r.pan(tv-E,r.L,-.1,Z3+.35,Z3+1.1,'glass')
    # on the roofs: glass ridges over the corridors, light well, solar panels, machines
    for u0,u1 in((3,23.4),(36.6,61.5)): V_=[(*P(u,v),z) for u in(u0,u1) for v,z in((8.5,R_),(8.5,R_+.55),(9.4,R_+1.0),(10.3,R_+.55),(10.3,R_))]; add(V_,[(0,1,2,3,4)[::-1],(5,6,7,8,9),(0,5,6,1)[::1],(1,6,7,2),(2,7,8,3),(3,8,9,4)],'o_ridge')
    bx=lambda u0,v0,u1,v1,z0,z1,m:prism([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],z0,z1,m,False)
    bx(28.8,11.4,32.4,15,R_,15.2,'o_hwall'); bx(29.2,11.8,32,14.6,15.2,15.22,'o_pane')
    for i in range(5):
        for j in range(3): u,v=57.2+2.3*i,1.5+2.1*j; add([(*P(u,v),R_+.3),(*P(u+2.1,v),R_+.3),(*P(u+2.1,v+1.7),R_+.95),(*P(u,v+1.7),R_+.95)],[(0,1,2,3),(3,2,1,0)],'o_solar')
    for k in range(26):
        u=ORN.choice((ORN.uniform(3,21),ORN.uniform(36,54))); v=ORN.choice((ORN.uniform(3,7),ORN.uniform(11.2,14))); a,b_,c=ORN.uniform(.5,1.4),ORN.uniform(.5,1.0),ORN.uniform(.5,1.3); bx(u,v,u+a,v+b_,R_+.1,R_+.1+c,ORN.choice(('alu','o_white','grey','o_hwall')))
    for u,v,l in((6,3.4,7),(12,6.6,6),(38,5.8,9),(44,3.4,8),(40,12.6,10),(8,12.4,9)): bx(u,v,u+l,v+.45,R_+.35,R_+.75,'alu')
    # what stops you outside. the walls themselves and all inside come from dorm.py
    y0,y1=E-HG-.45,HV1+HG+.45; ds_=lambda a,b_:((a+b_)/2-1.2,(a+b_)/2+1.2); (c0,c1),(d0,d1)=ds_(a0,b0),ds_(a1,b1)
    for Q,z in(((a0,y0,c0,E),-.1),((c1,y0,b0,E),-.1),((c0,y0,c1,E),HDOOR),((a1,HV1,d0,y1),-.1),((d1,HV1,b1,y1),-.1),((d0,HV1,d1,y1),HDOOR),((-o,v0,0,v1),-.1),((HL,v0,HL+o,v1),-.1)): prism([P(*p) for p in((Q[0],Q[1]),(Q[2],Q[1]),(Q[2],Q[3]),(Q[0],Q[3]))],z,14,None)

# ---------------------------------------------------------------- the smaller buildings
HRDOOR=[]   # side, from and to along it
def hrest():   # restaurant: white walls set back under a flat roof with a dark edge, thin dark fins, white screens with zeros and ones
    Q=ooff(osp(hm.REST),0); I=ooff(Q,-1.5); prism(Q,4.5,5.0,'o_hbox',False); prism(Q,5.0,5.5,'o_hwall',False); add([(*p,5.51) for p in ooff(Q,-.35)],[(0,1,2,3)],'o_hroof')
    for i in range(4):
        f=OFace(Q[i],Q[(i+1)%4]); n=round(f.L/3.1); g=f.L/n; D_=(3*g+.35,4*g-.35) if i in(0,2) else None   # two of its four sides have a way in
        if D_: HRDOOR.append([i,*D_]); f.pan(1.5,D_[0],-1.5,-.05,4.5,'o_hwall'); f.pan(D_[0],D_[1],-1.5,HDOOR,4.5,'o_hwall'); f.pan(D_[1],f.L-1.5,-1.5,-.05,4.5,'o_hwall'); f.box(D_[0]-.1,D_[1]+.1,-1.5,-.3,HDOOR,HDOOR+.12,'o_hbox'); f.box(D_[0]+.4,D_[1]-.4,-.9,-.75,HDOOR-.015,HDOOR,'glow')
        else: f.pan(1.5,f.L-1.5,-1.5,-.05,4.5,'o_hwall')
        for k in range(n+1): s=min(max(k*g,.1),f.L-.1); f.box(s-.09,s+.09,-1.1,-.02,-.02,4.5,'o_hbox',True)
        for k in range(n):
            a,b_=k*g+.35,(k+1)*g-.35
            if D_ and k==3: continue
            if k%3==1: f.pan(a,b_,-.45,.35,4.2,'o_hperf'); x,y=f.at(a,-.46),f.at(b_,-.46); add([(*y,.35),(*x,.35),(*x,4.2),(*y,4.2)],[(0,1,2,3)],'o_hperf')
            elif max(k,n-k)<n: f.pan(a,b_,-1.46,.05,3.4,'o_hbox'); f.pan(a+.08,b_-.08,-1.43,.12,3.32,'o_pane')
    c=lambda x,y:os_((x+1.8,y-1.3))
    for x,y,w,d,h in((313,119,3.4,5.6,.9),(303.4,112,4.4,4,1.3),(306.6,110.6,1.2,4.6,1.7),(301.4,109.6,1.4,1.2,1),(296,107.4,1,1,.7),(303.6,103.6,3.4,.7,.7),(301,124.6,1,1,.5),(300.4,121.8,1,1,.5),(299.4,118.4,1.4,1.4,.6)):
        q=c(x,y); a=math.radians(-14.8-83.2); C_,S_=math.cos(a),math.sin(a); prism([(q[0]+C_*i-S_*j,q[1]+S_*i+C_*j) for i,j in((-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2))],5.5,5.5+h,'alu',False)
def hcont(c,deg,z=0,pitch=0,side=1,col=True):   # shipping container, 20 foot. side 1 or -1 says where its window is
    x0,y0=os_(c); q=os_((c[0]+math.cos(math.radians(deg)),c[1]+math.sin(math.radians(deg)))); u=(q[0]-x0,q[1]-y0); C_,S_=math.cos(math.radians(pitch)),math.sin(math.radians(pitch)); L,W,H=3.03,1.22,2.59
    T=lambda a,b_,h:(x0+u[0]*(a*C_-h*S_)-u[1]*b_,y0+u[1]*(a*C_-h*S_)+u[0]*b_,z+a*S_+h*C_)
    def bl(a0,a1,b0,b1,h0,h1,m): add([T(a,b_,h) for h in(h0,h1) for a,b_ in((a0,b0),(a1,b0),(a1,b1),(a0,b1))],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    bl(-L+.05,L-.05,-W+.05,W-.05,.08,H-.06,'o_hcont')
    for a in(-L,L-.12):
        for b_ in(-W,W-.12): bl(a,a+.12,b_,b_+.12,0,H,'o_hblue')
    for h in(0,H-.12):
        for b_ in(-W,W-.1): bl(-L+.12,L-.12,b_,b_+.1,h,h+.12,'o_hblue')
        for a in(-L,L-.1): bl(a,a+.1,-W+.12,W-.12,h,h+.12,'o_hblue')
    for b_ in(-.75,-.3,.3,.75): bl(L-.04,L+.01,b_-.02,b_+.02,.1,H-.1,'steel')   # rods of the doors
    s=side; bl(-2.1,-.2,*sorted((s*(W-.06),s*(W+.02))),1.0,2.1,'o_hbox'); bl(-2.0,-.3,*sorted((s*W,s*(W+.05))),1.1,2.0,'o_pane'); bl(.6,1.7,*sorted((s*(W-.06),s*(W+.02))),.12,2.2,'o_hbox'); bl(.7,1.6,*sorted((s*W,s*(W+.05))),.2,2.1,'o_pane')
    if col: prism([T(a,b_,0)[:2] for a,b_ in((-L,-W),(L,-W),(L,W),(-L,W))],-.1,z+2.6+6*abs(S_),None)
def hsmall():
    for P_,h,m in[(p,3.2,'o_hgrey') for p in hm.TECH+[hm.GREY]]+[(p,3.0,'o_hwall') for p in(hm.GATEW,hm.GATES,hm.GATEE)]+[(hm.KIOSK,2.8,'o_hwall'),(hm.LOCK,2.9,'o_hwall')]:
        Q=ooff(osp(P_),0); prism(Q,-.05,h,m); prism(ooff(Q,.25),h,h+.22,'o_hbox',False)
        for i in range(4):
            f=OFace(Q[i],Q[(i+1)%4]); a=min(1.1,f.L*.3)
            if m=='o_hgrey': [f.box(a,f.L-a,0,.05,.5+.22*k,.6+.22*k,'steelD') for k in range(9)]
            else: f.pan(a,f.L-a,.03,.95,2.3,'o_hbox'); f.pan(a+.07,f.L-a-.07,.06,1.02,2.23,'o_pane')
    hcont(hm.CONT[0][0],hm.CONT[0][1],side=-1); (x,y),d=hm.CONT[1]; hcont((x-.4,y+.6),d+180,.0,24,1)   # the second one leans up on the first
    for i,(c,d) in enumerate(hm.CONT[2:]): hcont(c,d,side=1 if i<4 else -1)
hzig=[p for L_ in hm.ZIG for p in L_]
def hpergola():   # long dark steel frame over the path through the terraced garden
    for a,b_ in hm.PERG:
        p,q=os_(a),os_(b_); L=math.dist(p,q); n=max(2,round(L/2.6)); f=OFace(p,q)
        for d in(-1.7,1.7):
            f.box(0,L,d-.06,d+.06,2.75,2.95,'o_hbox')
            for k in range(n+1): s=min(max(L*k/n,.06),L-.06); f.box(s-.06,s+.06,d-.06,d+.06,0,2.75,'o_hbox',True)
        for k in range(int(L/.62)): f.box(.3+.62*k,.62+.62*k,-2.0,2.0,2.95,3.01,'o_lou3')
def hwalls():   # high wall to the north and east, fence with a hedge along the roads
    for p,q in zip(hm.WALLN,hm.WALLN[1:]):
        p,q=os_(p),os_(q); L=math.dist(p,q); seg(p,q,0,L,.24,-.05,2.6,'o_hwall'); seg(p,q,0,L,.34,2.6,2.7,'o_kerb',False)
    for L_ in hm.WALLS:
        for p,q in zip(L_,L_[1:]):
            p,q=os_(p),os_(q); L=math.dist(p,q); f=OFace(p,q); seg(p,q,0,L,.22,-.05,.5,'o_hwall',False); seg(p,q,0,L,.2,-.05,2.6,None)
            for z in(.6,2.1): f.box(0,L,-.02,.02,z,z+.05,'o_hbox')
            for k in range(int(L/2.4)+1): s=min(.05+2.4*k,L-.05); f.box(s-.04,s+.04,-.04,.04,.5,2.25,'o_hbox')
            for k in range(int(L/.24)): s=.12+.24*k; f.pan(s-.014,s+.014,.0,.62,2.12,'o_hbox'); x,y=f.at(s+.014,0),f.at(s-.014,0); add([(*x,.62),(*y,.62),(*y,2.12),(*x,2.12)],[(0,1,2,3)],'o_hbox')
    for a,b_ in(((249.2,51.4),(253.6,52.4)),((543.4,-6.8),(547.6,-8.6))):   # gates, pushed open to the inside
        for p in(a,b_): q=os_(p); box(q[0]-.2,q[1]-.2,q[0]+.2,q[1]+.2,-.05,2.7,'o_hwall')
def hcourts():   # cages, goals, nets and the light masts. the coloured floors belong to the ground
    for k,P_ in hm.COURTS:
        Q=ooff(osp(P_),0)
        for i in range(4):
            f=OFace(Q[i],Q[(i+1)%4]); L=f.L; short=L<min(math.dist(Q[(i+1)%4],Q[(i+2)%4]),99); n=max(2,round(L/(2 if k=='padel' else 4))); H=(4 if short else 3) if k=='padel' else 4.6 if k!='basket' else 0
            if not H: continue
            for j in range(n+1): s=L*j/n; f.box(s-.04,s+.04,.02,.1,-.02,H,'o_hbox') if k=='padel' or j%1==0 else None
            for z in((H-.06,) if k=='padel' else (.9,H/2,H-.06)): f.box(0,L,.03,.09,z,z+.05,'o_hbox')
            gap=k!='padel' and i in(0,2) or k=='padel' and not short
            if k=='padel' and short: f.pan(0,L,.03,0,3,'glass')
            if gap: seg(f.at(0,.06),f.at(L,.06),0,L/2-1.2,.08,0,H,None); seg(f.at(0,.06),f.at(L,.06),L/2+1.2,L,.08,0,H,None)
            else: seg(f.at(0,.06),f.at(L,.06),0,L,.08,0,H,None)
        ax=(0,1) if math.dist(Q[0],Q[1])>math.dist(Q[1],Q[2]) else (1,2); a,b_=Q[ax[0]],Q[ax[1]]; o=Q[(ax[1]+1)%4]; f=OFace(a,b_); W=math.dist(b_,o); L=f.L
        if k=='padel': f.box(L/2-.02,L/2+.02,-W,0,.0,.9,'o_hnet'); f.box(L/2-.03,L/2+.03,-W,0,.88,.93,'white')
        elif k!='basket':
            for s,g in((.5,-1),(L-.5,1)):
                for d in(-W/2-1.5,-W/2+1.5): f.box(s-.04,s+.04,d-.04,d+.04,0,2,'white')
                f.box(s-.04,s+.04,-W/2-1.5,-W/2+1.5,1.96,2.04,'white')
        else:
            for s,g in((.4,1),(L-.4,-1)):
                f.box(s-.09,s+.09,-W/2-.09,-W/2+.09,0,3.3,'o_hblue'); c=s+g*1.1; f.box(*sorted((s,c)),-W/2-.05,-W/2+.05,3.2,3.32,'o_hblue'); f.box(c-.03,c+.03,-W/2-.9,-W/2+.9,2.9,3.95,'white')
            f.box(L/2-.05,L/2+.05,-.1,0,0,2.4,'steel'); f.box(L/2-.05,L/2+.05,-W,-W+.1,0,2.4,'steel'); f.box(L/2-.01,L/2+.01,-W,0,1.4,2.4,'o_hnet')
        for s in((0,L) if k!='padel' else (L*.5,)): 
            for d in(.5,-W-.5): f.box(s-.07,s+.07,d-.07,d+.07,0,7.6,'steel'); f.box(s-.35,s+.35,d-.12,d+.12,7.5,7.7,'o_hbox')
def hthings():
    for x,y in hm.POST:   # lamp posts that branch like a tree
        q=os_((x,y)); rod((*q,0),(*q,4.6),.05,'steel',7); a=ORN.uniform(0,6.28)
        for g,h,l in((0,4.5,1.2),(2.4,3.6,.9),(4.3,4.0,.6)): e=(q[0]+l*math.cos(a+g),q[1]+l*math.sin(a+g),h+.7); rod((*q,h),e,.03,'steel',5); sq(*e,.24,.12,.04,'steel',.5,.5,8,5)
        prism([(q[0]+i*.12,q[1]+j*.12) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],-.05,2.2,None)
    for x,y,c in((489.4,89.6,'yellow'),(490.2,89.3,'teal'),(491,89.1,'pink'),(503,62,'yellow'),(505.4,57,'teal'),(518,38,'pink'),(496.6,64.6,'pink')): q=os_((x,y)); box(q[0]-.26,q[1]-.26,q[0]+.26,q[1]+.26,-.02,.5,c)
    for x,y,d in((341,106.6,-14),(394,93.6,-14),(452.6,87.8,-14),(492,79,-60),(449,82.6,-75),(480.6,50,60),(498.4,67.4,-14),(526.4,63,-14),(334,86,76),(337,133,76),(364.6,141,76),(416,94.6,30),(271.6,79.4,30),(541,24,-60),(552,20,-60),(513,33.4,-14)):   # white blocks to sit on
        p=os_((x,y)); q=os_((x+math.cos(math.radians(d)),y+math.sin(math.radians(d)))); seg(p,(p[0]+(q[0]-p[0])*2,p[1]+(q[1]-p[1])*2),0,2,.55,-.02,.45,'o_hwall')
    for L_ in hm.ZIG:   # stone baskets that hold the terraces of the garden
        for p,q in zip(L_,L_[1:]): p,q=os_(p),os_(q); seg(p,q,-.2,math.dist(p,q)+.2,.6,-.05,.55,'o_conc')
def hfar():   # the other student houses across the avenue, and the great heap of phosphate spoil behind the residence
    for x,y,w,d,a in((338.7,-170,26,15,62),(378.7,-180,26,18,-32),(408.7,-195,26,18,-32),(398.7,-240,26,18,-32),(426,-252,26,18,-32),(471,-230,26,18,-32),(498.7,-242,26,18,-32)):
        c,s=math.cos(math.radians(a)),math.sin(math.radians(a)); ohall([(x+c*i-s*j,y+s*i+c*j) for i,j in((-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2))],13,'o_hwall',[(1.2,2.8),(4.4,6),(7.6,9.2),(10.8,12.2)])
    A_=[(200,262),(250,240),(330,215),(420,197),(520,193),(610,206),(690,215),(722,260),(692,350),(600,392),(420,388),(300,362),(215,304)]; B_=[(296,288),(330,276),(380,263),(430,254),(500,250),(575,252),(630,262),(650,292),(628,334),(560,346),(430,341),(345,326),(306,306)]
    def ring(P_,n):   # n points at even steps, starting at the west tip
        P_=P_+P_[:1]; S_=[0]; [S_.append(S_[-1]+math.dist(a,b_)) for a,b_ in zip(P_,P_[1:])]; o=[]
        for k in range(n): t=S_[-1]*k/n; i=max(j for j in range(len(P_)-1) if S_[j]<=t); o.append(op.lerp(P_[i],P_[i+1],(t-S_[i])/(S_[i+1]-S_[i])))
        return o
    n,m=132,7; a=ring(A_,n); b_=ring(B_,n); h=[27+2.2*math.sin(k*.21)+1.3*math.sin(k*.53+1) for k in range(n)]; vs=[]; g=[ORN.uniform(-1,1) for _ in range(n)]
    for j in range(m+1):
        t=j/m
        for k in range(n): w=math.sin(math.pi*t)*(g[k]*.032+.02*math.sin(k*1.7)); p=op.lerp(a[k],b_[k],min(1,max(0,t+w))); vs.append((*os_(p),-.3+(h[k]+.3)*(t**1.12+w*.35)))
    fs=[(j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k) for j in range(m) for k in range(n)]; c=(480,298); r=[op.lerp(p,c,.45) for p in b_]; vs+=[(*os_(p),h[k]+1.2+g[k]) for k,p in enumerate(r)]; vs.append((*os_(c),30)); o=(m+1)*n
    fs+=[(m*n+k,m*n+(k+1)%n,o+(k+1)%n,o+k) for k in range(n)]+[(o+k,o+(k+1)%n,o+n) for k in range(n)]; add(vs,fs,'o_spoil')

# ---------------------------------------------------------------- the ground, cut into pieces like the ground at the school
HRING=(20,-6)
def hlines(k,P_):   # white lines of a court, as bands on the ground
    Q=P_ if math.dist(P_[0],P_[1])>math.dist(P_[1],P_[2]) else P_[1:]+P_[:1]; a,b_,c,d=Q; L,W=math.dist(a,b_),math.dist(b_,c); at=lambda x,y:op.lerp(op.lerp(a,b_,x/L),op.lerp(d,c,x/L),y/W); o=[]; w=.1
    def l(*p): o.extend(oband(at(*u),at(*v),w) for u,v in zip(p,p[1:]))
    arc=lambda x,y,r,t0,t1,n=20:[(x+r*math.cos(math.radians(lerp(t0,t1,i/n))),y+r*math.sin(math.radians(lerp(t0,t1,i/n)))) for i in range(n+1)]
    if k=='padel': l((3,0),(3,W)); l((L-3,0),(L-3,W)); l((3,W/2),(L-3,W/2)); return o
    e=.7; l((e,e),(L-e,e),(L-e,W-e),(e,W-e),(e,e)); l((L/2,e),(L/2,W-e)); l(*arc(L/2,W/2,2.6 if k!='basket' else 1.8,0,360))
    if k!='basket': l((e,W*.2),(e+4.6,W*.2),(e+4.6,W*.8),(e,W*.8)); l((L-e,W*.2),(L-e-4.6,W*.2),(L-e-4.6,W*.8),(L-e,W*.8))
    else:
        for x,g in((e,1),(L-e,-1)): l((x,W/2-2.4),(x+g*5.2,W/2-2.4),(x+g*5.2,W/2+2.4),(x,W/2+2.4)); l(*arc(x+g*1.2,W/2,6.2,-90 if g>0 else 90,90 if g>0 else 270))
        l((L/2-8,W/2-4.5),(L/2+8,W/2-4.5),(L/2+8,W/2+4.5),(L/2-8,W/2+4.5),(L/2-8,W/2-4.5)); l((L/2-3,W/2-4.5),(L/2-3,W/2+4.5)); l((L/2+3,W/2-4.5),(L/2+3,W/2+4.5))
    return o
def hground():
    G1=[]
    def A(m,P_):   # any simple shape, cut into triangles first
        P_=osp(P_)
        if len(P_)<5 and all(((b_[0]-a[0])*(c[1]-b_[1])-(b_[1]-a[1])*(c[0]-b_[0])>0)==((P_[1][0]-P_[0][0])*(P_[2][1]-P_[1][1])-(P_[1][1]-P_[0][1])*(P_[2][0]-P_[1][0])>0) for a,b_,c in zip(P_,P_[1:]+P_[:1],P_[2:]+P_[:2])): G1.append((m,P_)); return
        V_=[OV((*p,0)) for p in P_]; G1.extend((m,[P_[i] for i in t]) for t in ogeo.tessellate_polygon([V_]))
    def road(L_,w0,w1):
        for m,g in(('o_kerb',w0),('o_road',w1)):
            for p,q in zip(L_,L_[1:]): A(m,oband(p,q,g))
            for p in L_[1:-1]: A(m,odisc(p,g/2,14))
    A('o_soil',hm.ZONE)
    for i,t,P_ in op.json.load(open(os.path.dirname(og.__file__)+'/roads.json')):
        if i in(1261925231,1446392821,1446392822,1446392823,1446392825): continue
        P_=othin([p for p in P_ if math.hypot(*p)<420]); w={'secondary':9,'tertiary':8,'unclassified':8,'secondary_link':5.5}.get(t['highway'],5.5)
        if len(P_)>1 and any(oinside(op.lerp(p,q,k/9),hm.ZONE) for p,q in zip(P_,P_[1:]) for k in range(10)): road([p for p in P_],w+3,w)
    road(hm.MEDW,19.4,18.4); road(hm.MED,19.4,18.4); c,r=hm.ROUND; A('o_kerb',odisc(c,r+10.4,32)); A('o_road',odisc(c,r+9.8,32)); 
    for m,e in(('o_kerb',.5),('o_road',0)):   # both roads widen into the roundabout
        for L_ in(hm.MED,hm.MEDW): p,q=L_[2],L_[3]; l=math.dist(p,q); n_=(-(q[1]-p[1])/l,(q[0]-p[0])/l); u=math.dist(c,p); o=(-(p[1]-c[1])/u,(p[0]-c[0])/u); A(m,[(c[0]-o[0]*(r+8+e),c[1]-o[1]*(r+8+e)),(p[0]-n_[0]*(9.2+e),p[1]-n_[1]*(9.2+e)),(p[0]+n_[0]*(9.2+e),p[1]+n_[1]*(9.2+e)),(c[0]+o[0]*(r+8+e),c[1]+o[1]*(r+8+e))])
    A('o_road',odisc(c,r+9.6,32)); A('o_kerb',odisc(c,r,32)); A('o_soil',odisc(c,r-.5,32))
    for L_ in(hm.MED[1:],hm.MEDW[1:]):
        for m,g in(('o_kerb',2.0),('o_hearth',1.4)):
            for p,q in zip(L_,L_[1:]): A(m,oband(p,q,g))
            for p in L_: A(m,odisc(p,g/2,10))
    W=[*hm.WALLS[3][:-1][::-1],*hm.WALLS[2][::-1],*hm.WALLS[1][::-1],*hm.WALLS[0][::-1]]
    for g,m in((-.35,'o_kerb'),(0,'o_hpave')):   # the kerb is a thin line at the edge of the road
        R_=[]
        for i,p in enumerate(hm.RED): a,b_=hm.RED[max(0,i-1)],hm.RED[min(len(hm.RED)-1,i+1)]; l=math.dist(a,b_); R_.append((p[0]+(b_[1]-a[1])/l*g,p[1]-(b_[0]-a[0])/l*g))
        for i in range(len(R_)-1):   # strips from the kerb to the nearest point of the fence line
            nr=lambda p:min((op.lerp(a,b_,k/20) for a,b_ in zip(W,W[1:]) for k in range(21)),key=lambda q:math.dist(p,q)); A(m,[R_[i],R_[i+1],nr(hm.RED[i+1]),nr(hm.RED[i])]) if math.dist(nr(hm.RED[i+1]),nr(hm.RED[i]))>.1 else A(m,[R_[i],R_[i+1],nr(hm.RED[i])])
    WR=[]; L_=hm.MEDW
    for i,p in enumerate(L_): a,b_=L_[max(0,i-1)],L_[min(len(L_)-1,i+1)]; l=math.dist(a,b_); n_=(-(b_[1]-a[1])/l,(b_[0]-a[0])/l); WR.append([(p[0]+n_[0]*g,p[1]+n_[1]*g) for g in(9.6,12.6)])   # red paving on the other side of the north road
    for a,b_ in zip(WR[2:],WR[3:]): A('o_hpave',[a[0],b_[0],b_[1],a[1]])
    A('o_gravel',hm.INSIDE); A('o_hpave',[(248,49),(249.2,52),(254,53.2),(255.4,51.4)]); A('o_hpave',[(542,-8),(543.6,-5.8),(549.6,-8.4),(548.4,-11.6)])
    for P_ in hm.LAWN: A('o_turf',P_)
    for P_ in hm.BARE+hm.BEDS+[hm.GARDEN]: A('o_hearth',P_)
    for a,b_ in hm.VEG:
        c_=((a[0]+b_[0])/2,(a[1]+b_[1])/2); A('o_hearth',hveg(a,b_))
    for P_ in hm.PAVE: A('o_hpath',P_)
    for a,b_ in hm.PERG: A('o_hpath',oband(a,b_,2.6))
    A('o_slab',hm.SQUARE); A('o_slab',hm.PAD)
    for n in hm.BARS: A('o_hpath',[hm.at(n,u,v) for u,v in((-.8,-1.7),(HL+.8,-1.7),(HL+.8,HV1+HG+.9),(-.8,HV1+HG+.9))]); (a0,b0),(a1,b1)=hm.FINS; A('o_hpath',[hm.at(n,u,v) for u,v in((a1-.5,HV1),(b1+.5,HV1),(b1+2,HV1+5.5),(a1-2,HV1+5.5))]); A('o_hpath',[hm.at(n,u,v) for u,v in((a0-1,-4.4),(b0+1,-4.4),(b0+.5,1),(a0-.5,1))])
    for k,P_ in hm.COURTS:
        A({'padel':'o_cblue','foot':'o_cgreen','footd':'o_cdark','basket':'o_cteal'}[k],P_); [A('o_cline',b_) for b_ in hlines(k,P_)]
    Z_=osp(hm.ZONE); Z_=Z_ if sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(Z_,Z_[1:]+Z_[:1]))>0 else Z_[::-1]; vs=[];fs=[]
    for m,P_ in G1: a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P_,P_[1:]+P_[:1])); k=len(vs); vs+=[OV(p) for p in P_]; f=list(range(k,k+len(P_))); fs.append(f if a>0 else f[::-1])
    V,_,F,_,_,W_=ogeo.delaunay_2d_cdt(vs,[],fs,1,1e-3); by={}
    base=set(range(len(hm.ZONE)-2))   # the triangles of the zone itself. what lies outside of them belongs to the ground of the school
    for f,w in zip(F,W_):
        if w and base&set(w): by.setdefault(G1[max(w)][0],[]).append(tuple(f))
    n=36; c=os_(HRING); by_=[(c[0]+r*math.cos(2*math.pi*k/n),c[1]+r*math.sin(2*math.pi*k/n)) for r in(585,1700) for k in range(n)]; by_=[(max(-1015,min(1015,x)),max(-1015,min(1015,y))) for x,y in by_]; add([(*p,-.03) for p in by_],[(k,n+k,n+(k+1)%n,(k+1)%n) for k in range(n)],'o_soil')   # land beyond the ground of the school. squeeze.mjs cannot store a point more than 1024 m from the origin
    for m,L_ in by.items(): ids=sorted({i for f in L_ for i in f}); q={j:k for k,j in enumerate(ids)}; add([(V[i][0],V[i][1],-.018) for i in ids],[tuple(q[i] for i in f) for f in L_],m)
def hveg(a,b_):   # beds are drawn as upright boxes in the picture, but they follow the restaurant
    c=((a[0]+b_[0])/2,(a[1]+b_[1])/2); w,d=abs(b_[0]-a[0])*.78,abs(b_[1]-a[1])*.95; t=math.radians(-14.8); C_,S_=math.cos(t),math.sin(t); return [(c[0]+C_*i-S_*j,c[1]+S_*i+C_*j) for i,j in((-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2))]
def hfill(P_,d,f):   # points about d apart inside a shape
    x0,x1,y0,y1=min(p[0] for p in P_),max(p[0] for p in P_),min(p[1] for p in P_),max(p[1] for p in P_); j=0; y=y0+d*.4
    while y<y1:
        x=x0+d*(.5 if j%2 else 0)
        while x<x1:
            p=(x+ORN.uniform(-.28,.28)*d,y+ORN.uniform(-.28,.28)*d)
            if oinside(p,P_): f(p)
            x+=d
        y+=d*.87; j+=1
hbars=[[hm.at(n,u,v) for u,v in((-3,-2.2),(HL+3,-2.2),(HL+3,HV1+HG+1),(-3,HV1+HG+1))] for n in hm.BARS]
def hfree(p): return not any(oinside(p,Q) for Q in hbars+hm.PAVE+[hm.SQUARE,hm.PAD]+[q for _,q in hm.COURTS]) and min(math.dist(p,op.lerp(a,b_,k/16)) for a,b_ in hm.PERG for k in range(17))>2.1
def hplant():
    def mix(p,big=.75):
        if not hfree(p): return
        r=ORN.random(); oput('hbush' if r<big else 'hgrass',os_(p),s=ORN.uniform(.7,1.35))
    for P_ in hm.BEDS: hfill(P_,1.75,mix)
    def gard(p):
        if not hfree(p) or min(hnear(p,L_) for L_ in hm.ZIG)<.8 or min(math.dist(p,c) for c,_ in hm.CONT)<3.4: return
        r=ORN.random(); near=math.dist(p,(513,24))<9; oput('hrose' if near and r<.6 or r<.18 else 'hgrass' if r<.5 else 'hbush',os_(p),s=ORN.uniform(.75,1.4))
    hfill(hm.GARDEN,1.6,gard)
    for P_ in hm.BARE: hfill(P_,2.6,lambda p:oput(ORN.choice(('hgrass','hbush')),os_(p),s=ORN.uniform(.3,.55)))
    for a,b_ in hm.VEG:
        Q=hveg(a,b_); w=math.dist(Q[0],Q[1]); d=math.dist(Q[1],Q[2]); n=max(2,round(w/1.05)); m=round(d/.85)
        for i in range(n):
            for j in range(m): oput('hbush',os_(op.lerp(op.lerp(Q[0],Q[1],(i+.5)/n),op.lerp(Q[3],Q[2],(i+.5)/n),(j+.5)/m)),s=ORN.uniform(.34,.5))
    for L_ in hm.WALLS:   # hedge inside the fence
        for p,q in zip(L_,L_[1:]):
            l=math.dist(p,q); n=round(l/1.25)
            for k in range(n):
                t=(k+.5)/n; s=op.lerp(p,q,t); d=(-(q[1]-p[1])/l,(q[0]-p[0])/l); e=next((g for g in(1.45,-1.45) if oinside((s[0]+d[0]*g,s[1]+d[1]*g),hm.INSIDE)),None)
                if e: c=(s[0]+d[0]*e,s[1]+d[1]*e); oput('hbush',os_(c),s=ORN.uniform(.95,1.35)) if hfree(c) else None
    for p in hm.YOUNG: oput('tree',os_(p),s=ORN.uniform(.95,1.5))
    for p in hm.OLIVE: oput('o_tree' if ORN.random()<.75 else 'o_weep',os_(p),s=ORN.uniform(.55,.85))
    for p in hm.PALMS: oput('palm',os_(p),s=ORN.uniform(.42,.8)); [oput('hgrass',os_((p[0]+ORN.uniform(-1,1),p[1]+ORN.uniform(-1,1))),s=ORN.uniform(.4,.7)) for _ in range(2)]
    for p in hm.PINES: oput('o_tree' if ORN.random()<.7 else 'o_weep',os_(p),s=ORN.uniform(1.5,2.3))
    for p in hm.LAMPS: a,b_=min(((a,b_) for L_ in(hm.MED,hm.MEDW) for a,b_ in zip(L_,L_[1:])),key=lambda e:min(math.dist(p,op.lerp(*e,k/8)) for k in range(9))); a,b_=os_(a),os_(b_); oput('o_street',os_(p),rot=math.degrees(math.atan2(b_[1]-a[1],b_[0]-a[0]))+90,s=1.35)

LV='0 Yard'; hground()
LV='0 Home'; [hbar(n) for n in hm.BARS]; hrest(); hsmall(); hpergola(); hwalls(); hcourts(); hthings(); NOCOL=True; hfar(); NOCOL=False
LV='0 Outside'; hplant()
for p,q in zip(osp(hm.WALK),osp(hm.WALK)[1:]): seg(p,q,0,math.dist(p,q),.3,-.5,4,None)   # you can walk up to here
ORN=OKEEP
