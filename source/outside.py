# Everything outside the main building: ground, pools, fountains, trees, lamps, louvres, tower and the other buildings.
# mk.py joins this file into full.py after build.py and furn.py, so you can use their helpers: box, prism, seg, rod, lathe, quad, tpl, put.
# Positions come from the approved 2D plan in site_plan. os_() turns a site point (x east, y north) into model metres. Read docs/OUTSIDE.md first.
# LV='0 Outside' near things, LV='0 Around' the ground, LV='0 Town' the other buildings. Each has its own light picture.
ORN=random.Random(13)   # only for the outside. never use RN here, it belongs to the furniture
sys.path.append(os.path.dirname(os.path.abspath(__file__))+'/site_plan'); import geo as og, plant as op
from mathutils import Vector as OV, geometry as ogeo
def os_(p): a,b_=p[0]-og.O[0],p[1]-og.O[1]; return (a*og.U[0]+b_*og.U[1],a*og.V[0]+b_*og.V[1])
def osp(P_): return [os_(p) for p in P_]
def ouv(vs,fs,uvs,img,alpha=1):   # faces with their own picture corners
    m=f'img:{img}:0:{alpha}'; UV.setdefault((LV,m),[]).extend([uvs[i] for f in fs for i in f]); add(vs,fs,m)
def oput(name,p,z=-.02,rot=None,s=1):   # like put, with a size. only things you can reach stop you, and only with their sides
    rot=ORN.uniform(0,360) if rot is None else rot; put(name,p[0],p[1],z,rot,False); INST[-1]=(*INST[-1],round(s,3)); f=FOOT[name]
    if f and oinside(p,OEDGE): c,s_=math.cos(math.radians(rot)),math.sin(math.radians(rot)); q=[(p[0]+c*a-s_*e,p[1]+s_*a+c*e) for a,e in((-f[0]/2,-f[1]/2),(f[0]/2,-f[1]/2),(f[0]/2,f[1]/2),(-f[0]/2,f[1]/2))]; addc([(*i,z) for i in q]+[(*i,z+f[2]) for i in q],[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)])
oinside=op.inside; OEDGE=osp([(-88,70),(150,14),(172,5),(190,-118),(49,-156),(-34,-172),(-66,-55)])   # you can walk up to here

# ---------------------------------------------------------------- pieces that repeat
def tube(pts,r0,r1,mat,k=6):   # bent branch or stalk, one smooth skin
    n=len(pts)-1; vs=[];uvs=[];fs=[]; l=0; tex=mat=='o_bark'
    for i,p in enumerate(pts):
        a,b_=pts[max(0,i-1)],pts[min(n,i+1)]; d=OV([b_[j]-a[j] for j in range(3)]).normalized(); e=d.cross(OV((0,1,0) if abs(d[1])<.9 else (1,0,0))).normalized(); f=d.cross(e); r=r0+(r1-r0)*i/n; l+=math.dist(p,pts[i-1]) if i else 0
        for j in range(k+1): t=2*math.pi*j/k; vs.append(tuple(p[q]+r*(e[q]*math.cos(t)+f[q]*math.sin(t)) for q in range(3))); uvs.append((j/k,l*1.1))
    fs=[(i*(k+1)+j,i*(k+1)+j+1,(i+1)*(k+1)+j+1,(i+1)*(k+1)+j) for i in range(n) for j in range(k)]
    if tex: ouv(vs,fs,uvs,'o_bark',0)
    else: add(vs,fs,mat)
def ocard(c,n,w,img,spin=None):   # square picture of leaves that faces n
    l=math.hypot(*n) or 1; n=[i/l for i in n]; b_=ORN.uniform(0,6.28) if spin is None else spin; e1=(-n[1],n[0],0) if abs(n[2])<.95 else (1,0,0); l=math.hypot(*e1); e1=[i/l for i in e1]; e2=[n[1]*e1[2]-n[2]*e1[1],n[2]*e1[0]-n[0]*e1[2],n[0]*e1[1]-n[1]*e1[0]]
    ouv([tuple(c[i]+w*(x*(e1[i]*math.cos(b_)+e2[i]*math.sin(b_))+y*(e2[i]*math.cos(b_)-e1[i]*math.sin(b_))) for i in range(3)) for x,y in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)],img)
def ofrond(a,t,H,pet,W,g=4,img='o_frond'):   # one fan leaf. a turns round the trunk, t is the angle from straight up, pet the length of the stalk
    d=lambda t:(math.cos(a)*math.sin(t),math.sin(a)*math.sin(t),math.cos(t)); s=(-math.sin(a),math.cos(a),0); o=(.13*math.cos(a),.13*math.sin(a),H); p=[o]; m=3; sag=.16+.22*math.sin(min(t,1.6))
    for i in range(m): e=d(t+sag*i/m); p.append(tuple(p[-1][j]+e[j]*pet/m for j in range(3)))
    if g>2: tube(p,.02,.012,'o_stalk',4)
    D=d(t+sag); u=(D[1]*s[2]-D[2]*s[1],D[2]*s[0]-D[0]*s[2],D[0]*s[1]-D[1]*s[0]); vs=[];uvs=[]; tw=ORN.uniform(-.25,.25); c=p[-1]
    for j in range(g+1):
        for i in range(g+1):
            x=2*i/g-1; y=2*j/g-1+.36; q=math.hypot(x,y); X=x*W; Y=y*W; Zz=W*.42*abs(x); dr=W*.5*q**2.4*(1 if t<2.2 else .2)
            v=[c[k]+s[k]*X+D[k]*Y+u[k]*(Zz+tw*X) for k in range(3)]; v[2]-=dr; vs.append(tuple(v)); uvs.append((i/g,j/g))
    ouv(vs,[(j*(g+1)+i,j*(g+1)+i+1,(j+1)*(g+1)+i+1,(j+1)*(g+1)+i) for j in range(g) for i in range(g)],uvs,img)
OH=6.6
def otrunk(H,n,prof):
    for (r0,z0),(r1,z1) in zip(prof,prof[1:]):
        P_=[(r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),z) for r,z in((r0,z0),(r1,z1)) for j in range(n)]
        vs=[];uvs=[];fs=[]
        for j in range(n): k=len(vs); vs+=[P_[j],P_[(j+1)%n],P_[n+(j+1)%n],P_[n+j]]; uvs+=[(j/n*2,z0*.6),((j+1)/n*2,z0*.6),((j+1)/n*2,z1*.6),(j/n*2,z1*.6)]; fs.append((k,k+1,k+2,k+3))
        ouv(vs,fs,uvs,'o_palm',0)
@tpl('palm',(.5,.5,3))
def _():
    H=OH; otrunk(H,14,[(.42,0),(.34,.25),(.27,.9),(.24,2.4),(.25,H-1.6),(.3,H-.7),(.2,H+.1)])
    for k in range(70):   # stumps of old leaves
        a=k*2.4; z=H-2.7+2.5*k/70; r=.25+.05*k/70; c,s=math.cos(a),math.sin(a); w=.07; L=ORN.uniform(.12,.24); p=lambda o,t,h:(c*o-s*t,s*o+c*t,h); add([p(r-.05,-w,z),p(r-.05,w,z),p(r+L*.55,w*.5,z+L),p(r+L*.55,-w*.5,z+L),p(r-.03,0,z+.16)],[(0,3,2,1),(3,0,4),(1,2,4),(2,3,4)],'o_boot')
    for k in range(38): f=k/38; ofrond(k*2.39996+ORN.uniform(-.3,.3),.08+1.95*f**.8+ORN.uniform(-.12,.12),H-.15*f,ORN.uniform(.8,1.3)*(.8+.45*f),ORN.uniform(.72,.95))
    for k in range(9): ofrond(k*2.4+.5,ORN.uniform(2.65,2.95),H-.5,.45,.55,2,'fandry')
@tpl('palm~lo')
def _():
    otrunk(OH,6,[(.4,0),(.26,1),(.27,OH)])
    for k in range(24): f=k/24; ofrond(k*2.39996,.12+2.0*f**.85,OH,.9,.98,2)
def ocrown(blobs,n,w,img,zc,stems):
    tot=sum(b_[3]**2 for b_ in blobs)
    for x,y,z,r in blobs:
        for k in range(max(3,round(n*r*r/tot))):
            u=1-2*(k+.5)/max(3,round(n*r*r/tot)); a=k*2.39996+x; q=math.sqrt(1-u*u); f=ORN.uniform(.72,1.0); d=(q*math.cos(a),q*math.sin(a),u*.85); ocard((x+d[0]*r*f,y+d[1]*r*f,z+d[2]*r*f),(d[0]+ORN.uniform(-.5,.5),d[1]+ORN.uniform(-.5,.5),d[2]+.35+ORN.uniform(-.5,.5)),w*ORN.uniform(.8,1.2),img)
OB1=[(0,0,2.35,.95),(.45,.2,2.2,.75),(-.4,.35,2.25,.75),(.05,-.5,2.2,.75),(-.1,.05,2.75,.65)]
@tpl('tree',(.4,.4,2))
def _():   # small round trees in front of the buildings, three thin stems each (photo K05)
    for k in range(3): a=k*2.1; c,s=math.cos(a),math.sin(a); tube([(.1*c,.1*s,0),(.13*c+.03,.13*s,.8),(.28*c,.28*s,1.6),(.6*c,.6*s,2.3)],.04,.02,'bark')
    sq(0,0,2.3,.78,.78,.62,'o_core',1,1,10,6); ocrown(OB1,230,.36,'o_leaf',2.3,0)
@tpl('tree~lo')
def _():
    for k in range(3): a=k*2.1; c,s=math.cos(a),math.sin(a); rod((.1*c,.1*s,0),(.28*c,.28*s,1.8),.035,'bark',4)
    sq(0,0,2.3,.85,.85,.68,'o_core',1,1,6,4); ocrown(OB1[:1]+OB1[1:],52,.62,'o_leaf',2.3,0)
OB2=[(0,0,4.7,1.5),(1.35,.3,4.1,1.2),(-1.2,.8,4.3,1.25),(.1,-1.4,4.0,1.2),(-.7,-.7,5.4,1.1),(.7,.8,5.6,1.05),(-.2,1.6,3.8,.95),(1.0,-1.0,5.0,.95)]
def oshade(n,w,core):
    tube([(0,0,-.05),(0,0,.12),(.06,.03,1.1),(-.02,.06,2.3)],.2,.12,'o_bark',9 if core else 5)
    for x,y,z,r in OB2[:8 if core else 3]: tube([(0,.05,1.75),(x*.18,y*.18+.04,2.2),(x*.5,y*.5,2.1+(z-2)*.55),(x*.9,y*.9,z)],.095,.03,'o_bark',6 if core else 3)
    ocrown(OB2,n,w,'o_shade',4.5,0)
@tpl('o_tree',(.5,.5,2.5))
def _(): oshade(330,.62,True)
@tpl('o_tree~lo')
def _(): oshade(64,1.12,False)
def oweep(n,w,k_):
    tube([(0,0,-.05),(.03,0,.15),(.12,0,1.2),(.05,.1,2.4)],.24,.15,'o_bark',k_)
    for k in range(7): a=k*.9; c,s=math.cos(a),math.sin(a); tube([(.08,.07,1.9),(.3*c+.05,.3*s+.07,2.7),(.9*c,.9*s,3.7),(1.9*c,1.9*s,4.5)],.1,.03,'o_bark',max(3,k_-3))
    for k in range(n):
        f=(k+.5)/n; a=k*2.39996; r=2.55*math.sqrt(f)*ORN.uniform(.85,1.05); z=5.6-1.5*f**1.6+ORN.uniform(-.25,.25)-.9; t=a+ORN.uniform(-.6,.6); ocard((r*math.cos(a),r*math.sin(a),z),(math.cos(t),math.sin(t),ORN.uniform(.0,.35)),w*ORN.uniform(.8,1.15),'o_weep',0)
@tpl('o_weep',(.5,.5,2.5))
def _(): oweep(150,1.05,8)
@tpl('o_weep~lo')
def _(): oweep(44,1.5,5)
@tpl('o_orch')
def _(): tube([(0,0,0),(.05,0,1.3)],.09,.07,'o_bark',5); ocrown([(0,0,1.9,1.1),(.5,.3,1.7,.8),(-.5,-.3,1.8,.8)],34,.72,'o_shade',1.9,0)
@tpl('o_shrub')
def _():
    for k in range(46): a=k*2.4; r=.5*math.sqrt((k+.5)/46); ocard((r*math.cos(a),r*math.sin(a),.1+.5*(1-2.4*r*r)*ORN.uniform(.4,1.1)),(math.cos(a)*r*1.6,math.sin(a)*r*1.6,ORN.uniform(.25,1)),ORN.uniform(.16,.27),'o_shade' if k%3 else 'o_leaf')
@tpl('o_hedge',(2.1,.8,.75))
def _():
    box(-.95,-.22,.95,.22,0,.5,'o_core')
    for k in range(96): f=k%3; x=ORN.uniform(-1,1); s=ORN.choice((-1,1)); c,n=((x,ORN.uniform(-.34,.34),.68),(0,0,1)) if f==0 else ((x,s*.36,ORN.uniform(.08,.62)),(0,s,.25)); ocard(c,[i+ORN.uniform(-.4,.4) for i in n],ORN.uniform(.17,.25),'o_leaf')
    for s in(-1,1): [ocard((s*1.0,ORN.uniform(-.3,.3),ORN.uniform(.1,.6)),(s,0,.2),.22,'o_leaf') for _ in range(4)]
@tpl('bollard',(.16,.16,.9))
def _(): box(-.07,-.07,.07,.07,0,.88,'o_rust')
@tpl('o_lamp',(.2,.2,3))
def _():   # rust post, clear lantern, dark cap (video 04m43s)
    lathe(0,0,[(.11,0),(.11,.04),(.075,.05),(.07,3.2),(.055,3.25),(.055,3.55),(.1,3.57),(.1,3.62)],'o_rust',14); lathe(0,0,[(.105,4.12),(.11,4.13),(.11,4.45),(.1,4.47)],'o_boot',14)
    for k in range(4): a=k*math.pi/2; rod((.09*math.cos(a),.09*math.sin(a),3.6),(.09*math.cos(a),.09*math.sin(a),4.14),.007,'o_rust',4)
    lathe(0,0,[(.085,3.62),(.085,4.12)],'glass',14); lathe(0,0,[(.03,3.62),(.03,3.95)],'white',8)
@tpl('o_street',(.2,.2,3))
def _(): lathe(0,0,[(.09,0),(.075,.5),(.05,6.4),(.03,6.6)],'steel',10); rod((0,0,5.9),(.9,0,6.0),.025,'steel',6); sq(1.0,0,6.0,.26,.12,.05,'steel',.5,.5,10,6); rod((0,0,4.2),(-.5,0,4.25),.02,'steel',6); sq(-.55,0,4.25,.16,.09,.04,'steel',.5,.5,8,5)
@tpl('o_loop',(.7,.45,1.7))
def _():   # white loop sculptures by the arcade
    n=40; vs=[]; 
    for i in range(n):
        a=2*math.pi*i/n; cy,cz=.56*math.sin(a),.86-.82*math.cos(a); k=.5+.5*math.cos(a); r=.07+.13*k; w=.2+.12*k; dy,dz=math.sin(a),-math.cos(a)
        for e,f in((-1,-1),(1,-1),(1,1),(-1,1)): vs.append((e*w,cy+dy*r*f*.6-.12*(cz-.8),max(0,cz+dz*r*f*.6)))
    add(vs,[(i*4+j,i*4+(j+1)%4,((i+1)%n)*4+(j+1)%4,((i+1)%n)*4+j) for i in range(n) for j in range(4)],'o_white')
@tpl('o_bin',(.5,.5,1))
def _(): prism([(-.2,-.22),(.2,-.22),(.2,.22),(-.2,.22)],.05,.85,'grey'); prism([(-.24,-.26),(.24,-.26),(.24,.26),(-.24,.26)],.85,.93,'steelD')
@tpl('o_binw',(.5,.5,1))
def _(): prism([(-.22,-.22),(.22,-.22),(.22,.22),(-.22,.22)],0,.9,'o_white'); prism([(-.23,-.23),(.23,-.23),(.23,.23),(-.23,.23)],.9,.96,'o_boot')
@tpl('jet')
def _(): lathe(0,0,[(.06,-.3),(.06,.02),(.035,.06),(.035,.10)],'dark',10); [quad([(-.45*math.cos(a),-.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),2.2),(-.45*math.cos(a),-.45*math.sin(a),2.2)],'spray',0,True) for a in(0,math.pi/3,2*math.pi/3)]
for _k,(_w,_d,_h,_c) in enumerate(((11,9,6.6,'o_cream'),(9,12,9.8,'o_sand'),(14,10,7.4,'o_cream2'))):
    @tpl(f'o_house{_k}')
    def _(w=_w,d=_d,h=_h,c=_c):
        box(-w/2,-d/2,w/2,d/2,0,h,c); box(-w/4,-d/4,w/6,d/5,h,h+2.6,c)
        for z in range(int(h//3.2)):
            for i in range(3):
                x=-w/2+w*(i+.5)/3
                for s in(-1,1): box(x-.6,s*d/2-.04,x+.6,s*d/2+.04,z*3.2+1,z*3.2+2.3,'o_pane')
                y=-d/2+d*(i+.5)/3
                for s in(-1,1): box(s*w/2-.04,y-.5,s*w/2+.04,y+.5,z*3.2+1,z*3.2+2.3,'o_pane')

# ---------------------------------------------------------------- the ground. later shapes lie on top of earlier ones, then everything is cut so nothing overlaps
def ooff(P_,d):   # grow a convex shape by d
    a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P_,P_[1:]+P_[:1])); P_=P_ if a>0 else P_[::-1]; n=len(P_); E=[]
    for p,q in zip(P_,P_[1:]+P_[:1]): l=math.dist(p,q); E.append(((q[1]-p[1])/l,-(q[0]-p[0])/l))
    out=[]
    for i,p in enumerate(P_): a,b_=E[i-1],E[i]; k=1+a[0]*b_[0]+a[1]*b_[1]; out.append((p[0]+d*(a[0]+b_[0])/k,p[1]+d*(a[1]+b_[1])/k))
    return out
def oband(p,q,w): l=math.dist(p,q); n=(-(q[1]-p[1])/l*w/2,(q[0]-p[0])/l*w/2); return [(p[0]-n[0],p[1]-n[1]),(q[0]-n[0],q[1]-n[1]),(q[0]+n[0],q[1]+n[1]),(p[0]+n[0],p[1]+n[1])]
def othin(P_,e=.8):   # drop road points that hardly bend
    if len(P_)<3: return P_
    a,b_=P_[0],P_[-1]; l=math.dist(a,b_) or 1e-6; d=[abs((b_[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b_[1]-a[1]))/l if l>.01 else math.dist(a,p) for p in P_]; k=max(range(1,len(P_)-1),key=lambda i:d[i])
    return othin(P_[:k+1],e)[:-1]+othin(P_[k:],e) if d[k]>e else [a,b_]
def odisc(c,r,n=24): return [(c[0]+r*math.cos(2*math.pi*k/n),c[1]+r*math.sin(2*math.pi*k/n)) for k in range(n)]
OPN,OPS=osp(og.POOLN),osp(og.POOLS); OBARS=[osp(og.WEST),osp(og.EAST)]
ONEAR,OMID=[(-75,-100),(75,-100),(75,22),(-75,22)],[(-160,-195),(112,-195),(112,116),(-160,116)]
OBEDS=[[(x-w/2,y-1.3),(x+w/2,y-1.9),(x+w/2,y+1.3),(x-w/2,y+1.9)] for (x,y),w in[(p,7.5) for p in og.BEDL]+[(p,8.5) for p in og.BEDR]]
def oground():
    G1=[('o_soil',odisc((20,-6),590,40))]; A=lambda m,P_,site=True:G1.append((m,osp(P_) if site else P_))
    A('o_turf',[(-137,55),(-90,44),(-68,-42),(-117,-53)])
    for i,t,P_ in op.json.load(open(os.path.dirname(og.__file__)+'/roads.json')):
        if i==1261925231: continue
        w={'secondary':9,'tertiary':8,'unclassified':8,'secondary_link':5.5}.get(t['highway'],5.5); P_=othin([p for p in P_ if math.hypot(*p)<420])
        for m,g in(('o_kerb',w+3),('o_road',w)):
            for p,q in zip(P_,P_[1:]):
                if math.dist(p,q)>1: A(m,oband(p,q,g))
            for p in P_[1:-1]: A(m,odisc(p,g/2,8))
    roads=[g for g in G1 if g[0]=='o_road']; kerbs=[g for g in G1 if g[0]=='o_kerb']; G1[:]=[g for g in G1 if g[0] not in('o_road','o_kerb')]+kerbs+roads
    for c,r in(((225,29),16),((-214,92.5),11)): A('o_kerb',odisc(c,r)); A('o_turf',odisc(c,r-1.5))
    for P_ in([(-193,-88),(-62,-57),(-62,-44),(-193,-75)],[(-200,78),(-86,50),(-84,68),(-196,94)],og.PROM_N,og.PROM_S,og.CROSS,[(136,-1),(152,-9),(168,4),(186,-118),(170,-118),(150,-12),(136,-9.5)],[(-40,-160),(-32,-162),(49,-147.5),(176,-119),(178,-124),(49,-153.5),(-30,-170),(-42,-168)]): A('o_brick',P_)
    for P_ in([(-80,56),(0,36.5),(30,24.5),(113,4.5),(144,-2),(147,6),(0,44.5),(-80,62.5)],[(22,-32.5),(106,-12.3),(108,-8),(22,-28.5)],[(-57,-52),(-24,-44.4),(-24,-40.6),(-57,-48)]): A('o_turf',P_)
    A('o_slab',og.PLAZA); A('o_slab',ooff(osp(og.DECK),2.4),False); A('o_slab',[(-1.5,-1.9),(42.6,-1.4),(42.6,-15.4),(-1.5,-15.4)],False)
    for b_ in OBARS: A('o_slab',ooff(b_,2.6),False)
    A('o_turf',[(72.5,3),(86,0),(106,-4),(88,-8.5),(72,-12)])
    for p,q in zip(og.ZIG,og.ZIG[1:]): A('o_band',oband(p,q,2.2))
    for P_ in OBEDS: A('o_band',osp(P_) and ooff(osp(P_),.18),False); A('o_turf',P_)
    for P_ in(OPN,OPS): A('o_band',ooff(P_,1.75),False); A('o_slab',ooff(P_,1.45),False)
    for P_ in(OPN,OPS): A('HOLE',ooff(P_,.2),False)
    A('HOLE',[(FL[0]+.2,FL[1]+.2),(FR[0]-.2,FR[1]+.2),(BR[0]-.3,BR[1]-.3),(BL[0]+.3,BL[1]-.3)],False)
    A('CUT',ONEAR,False); A('CUT',OMID,False)
    vs=[];fs=[]
    for m,P_ in G1:
        a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P_,P_[1:]+P_[:1])); k=len(vs); vs+=[OV(p) for p in P_]; f=list(range(k,k+len(P_))); fs.append(f if a>0 else f[::-1])
    V,_,F,_,_,W=ogeo.delaunay_2d_cdt(vs,[],fs,1,1e-3); by={}
    for f,w in zip(F,W):
        w=[i for i in w if G1[i][0]!='CUT']
        if not w: continue
        m=G1[max(w)][0]
        if m!='HOLE': by.setdefault(m,[]).append(tuple(f))
    for m,L_ in by.items():
        ids=sorted({i for f in L_ for i in f}); q={j:k for k,j in enumerate(ids)}; add([(V[i][0],V[i][1],-.02) for i in ids],[tuple(q[i] for i in f) for f in L_],m)
    addc([(-600,-600,-.02),(600,-600,-.02),(600,600,-.02),(-600,600,-.02)],[(0,1,2,3)])
LV='0 Around'; oground()

# ---------------------------------------------------------------- pools and fountains
LV='0 Outside'
OWZ=.05   # height of the water
def opool(P_):
    A,B_=ooff(P_,0),ooff(P_,.48); n=len(A); add([(x,y,OWZ) for x,y in A],[tuple(range(n))],'water')
    for i in range(n):
        j=(i+1)%n; q=[A[i],B_[i],B_[j],A[j]]; prism(q,-.5,.15,'o_edge',False); prism(q,-.5,.7,None)   # the invisible part keeps people out of the water
for P_ in(OPN,OPS): opool(P_)
for p in og.JETS: q=os_(p); put('jet',q[0],q[1],OWZ)

# ---------------------------------------------------------------- planting, from the satellite positions
def oplant():
    for i,p in enumerate(op.PALM):
        q=os_(p); oput('palm',q,s=ORN.uniform(.86,1.18))
        if i%3!=1: [oput('o_shrub',(q[0]+.75*math.cos(k*2.1+i),q[1]+.75*math.sin(k*2.1+i)),s=ORN.uniform(.6,1.05)) for k in range(3)]
    for p in op.ORANGE: q=os_(p); oput('tree',(q[0]+ORN.uniform(-.15,.15),q[1]+ORN.uniform(-.15,.15)),s=ORN.uniform(.9,1.15))
    for x,y,r in op.SHADE:
        q=os_((x,y)); d=math.hypot(q[0]-10,q[1]+30)
        if r<1.5 and d>150: continue
        oput('o_weep' if ORN.random()<.22 else 'o_tree',q,s=max(.5,min(1.6,r/2.15)))
    for p in op.OR: oput('o_orch',os_(p),s=ORN.uniform(.8,1.15))
    for P_ in OBEDS:   # hedges round the beds, shrubs inside
        Q=osp(P_); a=math.degrees(math.atan2(Q[1][1]-Q[0][1],Q[1][0]-Q[0][0])); L=math.dist(Q[0],Q[1]); n=max(1,round(L/2))
        for k in range(n): t=(k+.5)/n; c=[lerp(lerp(Q[0][i],Q[1][i],t),lerp(Q[3][i],Q[2][i],t),.5) for i in(0,1)]; oput('o_hedge',c,rot=a) if k%4!=3 else oput('o_shrub',c,s=1.3)
    for a,b_,n in(((72,-10.5),(88,-8),6),((73,2),(86,-.5),6),((22,-30.5),(60,-21.5),14),((62,-20.5),(104,-10.5),12),((30,24.8),(110,6),18),((-22,-43.2),(-55,-50.5),9)):
        for k in range(n): t=(k+ORN.random())/n; oput('o_shrub',os_((lerp(a[0],b_[0],t),lerp(a[1],b_[1],t)+ORN.uniform(-1,1))),s=ORN.uniform(.6,1.25))
oplant()
for p in((20,-27),(34,-24.6),(48,-21),(62,-17.8),(76,-14.6),(92,-11),(31,18.6),(46,14.8),(62,10.8),(78,7),(94,3),(18,-52),(16,-70),(13,-90),(10,-110),(8,-130),(66,-42),(60,-62),(54,-82),(48,-102),(42,-122),(-30,-39),(-50,-44),(0,26.5),(-24,33)): oput('o_lamp',os_(p))
for k in range(13): t=k/12; oput('o_street',os_((lerp(-30,172,t),lerp(-158.6,-116.6,t))),rot=-90)
for k in range(9): t=k/8; oput('o_street',os_((lerp(-82,140,t),lerp(63.5,8.5,t))),rot=90)
for k in range(44): t=k/43; oput('bollard',os_((lerp(-36,172,t),lerp(-165,-121.6,t)-(k%2)*1.6)),rot=6)
for k in range(12): t=k/11; oput('bollard',os_((lerp(-63,-37,t),lerp(-49,-43.5,t)+(k%2)*1.8)),rot=6)
for x,r in((6.4,14),(12.1,-20),(17.4,8),(27.4,-12)): oput('o_loop',(x,-1.55),z=-.02,rot=90+r)
for x,n in((18.9,'o_binw'),(19.5,'o_bin'),(25.7,'o_bin')): oput(n,(x,-.95),rot=0)
for p,q in zip(OEDGE,OEDGE[1:]+OEDGE[:1]): seg(p,q,0,math.dist(p,q),.3,-.5,4,None)

# ---------------------------------------------------------------- pieces every front shares
class OFace:   # a front that runs from p to q. s goes along it, d points out of the building
    def __init__(f,p,q): f.p,f.L=p,math.dist(p,q); f.u=((q[0]-p[0])/f.L,(q[1]-p[1])/f.L); f.n=(f.u[1],-f.u[0])
    def at(f,s,d): return (f.p[0]+f.u[0]*s+f.n[0]*d,f.p[1]+f.u[1]*s+f.n[1]*d)
    def box(f,s0,s1,d0,d1,z0,z1,mat,col=False): prism([f.at(s0,d1),f.at(s1,d1),f.at(s1,d0),f.at(s0,d0)],z0,z1,mat,col)
    def pan(f,s0,s1,d,z0,z1,mat): a,b_=f.at(s0,d),f.at(s1,d); add([(*a,z0),(*b_,z0),(*b_,z1),(*a,z1)],[(0,1,2,3)],mat)
    def lie(f,s0,s1,d0,d1,z,mat,up=True): q=[(*f.at(s0,d1),z),(*f.at(s1,d1),z),(*f.at(s1,d0),z),(*f.at(s0,d0),z)]; add(q,[(0,1,2,3) if up else (3,2,1,0)],mat)
    def pic(f,s0,s1,d,z0,z1,img,n): a,b_=f.at(s0,d),f.at(s1,d); ouv([(*a,z0),(*b_,z0),(*b_,z1),(*a,z1)],[(0,1,2,3)],[(0,0),(n,0),(n,1),(0,1)],img,0)
    def tower(f,s,w,d,z0,zm,z1,back=None):   # rusted chimney. the foot slopes back to the wall. back is the height where its back starts to show
        s0,s1=s-w/2,s+w/2; a=1.55
        for zz0,zz1,m,foot in((z0,zm,'o_rustp',a),(zm,z1,'o_rusth',0)):
            vs=[(*f.at(s_,d_),z) for s_ in(s0,s1) for d_,z in((-.1,zz0),(d,zz0+foot),(d,zz1),(-.1,zz1))]; fs=[(0,3,2,1),(4,5,6,7),(1,2,6,5)]+([(0,1,5,4)] if foot else [(3,7,6,2)]); add(vs,[q[::-1] for q in fs],m)
        if back:
            for a_,b_,m in((back,zm,'o_rustp'),(zm,z1,'o_rusth')): add([(*f.at(s1,-.1),a_),(*f.at(s0,-.1),a_),(*f.at(s0,-.1),b_),(*f.at(s1,-.1),b_)],[(0,1,2,3)],m)
        for k in range(2): f.box(s0-.03,s1+.03,d-.02,d+.02,(z0+a,zm)[k]-.03,(z0+a,zm)[k]+.03,'o_boot')
    def blades(f,skip,z0,z1,dz,full=False,ext=.6):   # skip(z) lists the gaps
        z=z0;i=0
        while z<z1:
            x=-ext; m=('o_lou1','o_lou2','o_lou1','o_lou3')[(i*7+i//5)%4]
            for a,b_ in sorted(skip(z))+[(f.L+ext,0)]:
                if a-x>.15:
                    if full: f.box(x,a,.55,.69,z,z+.07,m)
                    else: f.pan(x,a,.70,z,z+.10,m); f.lie(x,a,.52,.70,z+.10,m); f.lie(x,a,.52,.70,z,m,False)
                x=b_
            z+=dz;i+=1

# ---------------------------------------------------------------- on the front of the main building: tower and louvres
OM=OFace(FL,FR); OM.tower(22.125-FL[0],2.25,2.3,5.9,17.4,25,back=15)   # you can stand on this roof
osk=lambda z:[(a-FL[0],b_-FL[0]) for a,b_ in[(20.9,23.35)]+([(9.2,13.5)] if z>8.3 else [])+([(29.7,33.9)] if z<11.9 else [])]
OM.blades(osk,5.55,16.95,.36,True)
def oside():
    z=5.55;i=0
    while z<16.95:
        for p,q in((FL,BL),(FR,BR)): seg(p,q,-.6,3.5,.1,z,z+.055,('o_lou1','o_lou2','o_lou1','o_lou3')[(i*7+i//5)%4],False,-.55 if p is FR else .55)
        z+=.36;i+=1
oside()
for x in(-1,1.8,4.57,7,14.7,17.2,19.76,24.93,27.3,34.9,37.4,40.05,42.4): seg(FL,FR,x-FL[0]-.04,x-FL[0]+.04,.06,5.4,16.95,'o_lou1',False,-.55)

# ---------------------------------------------------------------- the two long buildings, outside only
LV='0 Town'
OHW={'teal':(5.6,9.6),'green':(8.6,6.4),'orange':(5.6,5.6),'blue':(5.6,4.4),'red':(5.6,5.6)}
def olong(f,tw,bx,street):
    L=f.L; n=round(L/4.95); g=L/n; zt=16.2
    for h in(5.3,8.55,11.8):   # wall bands and long windows
        a,b_=h+.95,h+2.75; f.pan(0,L,0,5.0 if h<6 else h-.5,a,'o_cream'); f.lie(0,L,-.16,0,a,'o_cream'); f.lie(0,L,-.16,0,b_,'o_cream',False)
        s=0
        for k in range(n):
            if k%4==3 or k in(0,n-1): f.pan(k*g,k*g+g*.32,-.0,a,b_,'o_cream')
        f.pic(0,L,-.16,a,b_,'o_win',n)
    f.pan(0,L,0,14.55,zt,'o_cream'); f.lie(0,L,-4.15,0,5.0,'o_soffit',False)
    for k in range(n+1): s=min(max(k*g,.42),L-.42); f.box(s-.4,s+.4,-.85,-.05,-.02,5.0,'pillar',True)
    if street:
        for k in range(n): (f.pan(k*g+.8,(k+1)*g-.8,-.7,0,4.2,'o_grille') if k%5!=2 else None)
    f.pic(0,L,-4.1,.1,2.7,'o_win',n); f.pic(0,L,-4.1,2.9,4.9,'o_win',n); f.pan(0,L,-4.08,2.6,3.0,'o_rust'); f.pan(0,L,-4.08,-.02,.15,'o_rust')
    for s in tw: f.tower(s,2.3,2.3,5.9,16.8,24.6)
    gaps=[(s-1.25,s+1.25,0,99) for s in tw]
    for s,c in bx:
        z,h=OHW[c]; f.box(s-2.1,s+2.1,-.05,1.55,z,z+h,'o_'+c); [f.pan(s-2.1,s+2.1,1.556,z+h*q/round(h/1.07)-.012,z+h*q/round(h/1.07)+.012,'o_boot') for q in range(1,round(h/1.07))]; gaps.append((s-2.25,s+2.25,z-.2,z+h+.1)); m=max(1,round(h/3.25)); e=(1 if int(s)%2 else -1)*.75
        for k in range(m): zz=z+h*(k+.5)/m; f.box(s+e-.62,s+e+.62,1.5,1.60,zz-.85,zz+.85,'o_boot'); f.pan(s+e-.52,s+e+.52,1.615,zz-.75,zz+.75,'o_pane')
    f.blades(lambda z:[(a,b_) for a,b_,u,v in gaps if u<=z<=v],5.55,16.6,.42)
    for k in range(n+1): s=min(k*g+.1,L-.1); f.pan(s-.04,s+.04,.545,5.4,16.6,'o_lou1') if all(not a<s<b_ for a,b_,_,_ in gaps) else None
def oend(f):   # rough stone wall with small windows (photo K04)
    L=f.L; f.pan(0,L,0,-.02,16.2,'stone')
    for i in range(int(L//4.6)):
        for z in(6.6,8.6,10.8,13.2):
            for o in(0,1.35):
                s=2.6+i*4.6+o
                if s<L-1.2 and (i*5+int(z))%4!=1: f.box(s-.3,s+.3,-.05,.03,z-.3,z+.3,'o_sill'); f.pan(s-.24,s+.24,.035,z-.24,z+.24,'o_pane')
def obar(Q,inner,twi,bxi,outer,twb,bxo):
    a=[Q[i] for i in inner]; f=OFace(*a); near=lambda p:math.dist(f.p,p)
    olong(f,[near(os_(p)) for p in twi],[(near(os_(p)),c) for p,c in bxi],False)
    o=OFace(*[Q[i] for i in outer]); olong(o,[o.L*t for t in twb],[(o.L*t,c) for t,c in bxo],True)
    oend(OFace(Q[inner[1]],Q[outer[0]])); oend(OFace(Q[outer[1]],Q[inner[0]]))
    add([(*p,16.2) for p in ooff(Q,-.01)],[tuple(range(4))],'o_soffit'); prism([f.at(0,-4.1),f.at(f.L,-4.1),o.at(0,-4.1),o.at(o.L,-4.1)],0,5,None)
    for e in(OFace(Q[inner[1]],Q[outer[0]]),OFace(Q[outer[1]],Q[inner[0]])): seg(e.at(0,0),e.at(e.L,0),0,e.L,.2,-.02,5,None)
OTB=[.16,.40,.64,.90]; OXB=[(.055,'teal'),(.21,'green'),(.33,'orange'),(.47,'blue'),(.57,'green'),(.71,'orange'),(.83,'blue')]
obar(OBARS[0],(3,0),[(op.fw(y),y) for y in op.TW],[((op.fw(y),y),c) for y,c in op.BW],(1,2),OTB,OXB)
obar(OBARS[1],(0,3),[(op.fe(y),y) for y in op.TE],[((op.fe(y),y),c) for y,c in op.BE],(2,1),OTB,OXB)

# ---------------------------------------------------------------- farther away, only what you can see from the walkable part
def ohall(P_,h,mat,bands=(),pane='o_pane'):
    Q=ooff(osp(P_),0); prism(Q,0,h,mat); n=len(Q)
    for i in range(n):
        f=OFace(Q[i],Q[(i+1)%n]); 
        for a,b_ in bands: f.pan(1,f.L-1,.03,a,b_,pane)
def otank(c,r,h):
    lathe(*os_(c),[(r,0),(r,h),(r*.98,h+.2),(r*.5,h+1.1),(.4,h+1.5)],'o_rustp',28)
    for z in range(2,int(h),3): lathe(*os_(c),[(r+.03,z),(r+.03,z+.06)],'o_boot',28)
def otown():
    prism(osp(og.MOAT),-.03,-.0,'o_pane')
    for P_ in og.MEDIA: ohall(P_,13,'o_cream',[(1.2,4),(5.4,7.6),(9,11.4)])
    c=os_(og.AMPH); lathe(*c,[(46,0),(46,3.4),(44.5,3.4),(37.5,1.7)],'o_cream2',48); lathe(*c,[(37.5,1.75),(24,.4)],'o_blue',48); lathe(*c,[(24,.42),(8,.15),(.1,.15)],'o_cream2',48)
    for P_ in og.OVENS:
        ohall(P_,8.5,'o_sand',[(5.6,7)]); a,b_=P_[0],P_[1]; k=max(2,int(math.dist(a,b_)//9))
        for i in range(k): t=(i+.5)/k; q=os_((lerp(lerp(a[0],b_[0],t),lerp(P_[3][0],P_[2][0],t),.3),lerp(lerp(a[1],b_[1],t),lerp(P_[3][1],P_[2][1],t),.3))); lathe(*q,[(1.25,8),(1.05,19.5),(1.2,19.6),(1.2,20)],'o_rustp',14)
    for s in og.SILO: otank(s,9.3,15)
    q=os_((90,62)); box(q[0]-3,q[1]-3,q[0]+3,q[1]+3,0,16,'o_cream2'); box(q[0]-4.2,q[1]-4.2,q[0]+4.2,q[1]+4.2,16,19,'o_cream2'); box(q[0]-4.25,q[1]-4.25,q[0]+4.25,q[1]+4.25,16.9,18.1,'o_pane'); box(q[0]-4.8,q[1]-4.8,q[0]+4.8,q[1]+4.8,19,19.5,'o_cream')
    ohall(og.SHED,10,'o_sand',[(6,8)]); ohall(og.HALL,13,'o_cream2',[(9,11)]); ohall(og.MOSQUE,8,'o_cream',[(4,6.4)])
    q=os_((-7,-289)); box(q[0]-2.4,q[1]-2.4,q[0]+2.4,q[1]+2.4,0,30,'o_cream2'); box(q[0]-2.55,q[1]-2.55,q[0]+2.55,q[1]+2.55,25,28,'o_green'); box(q[0]-1.3,q[1]-1.3,q[0]+1.3,q[1]+1.3,30,35.5,'o_cream2'); lathe(*q,[(1.2,35.5),(1.1,36.4),(.1,38)],'o_green',12)
NOCOL=True; otown(); NOCOL=False
LV='0 Outside'
for i in range(17):   # the neighbourhood past the avenue
    for j in range(5):
        t=i/16; p=(lerp(-150,205,t)+j*4+ORN.uniform(-2,2),lerp(-222,-146,t)-j*17-8+ORN.uniform(-2,2)); 
        if math.dist(p,(-7,-289))>24: oput(f'o_house{ORN.randrange(3)}',os_(p),rot=ORN.choice((0,90,180))+6)
for k in range(70):   # the town around, far enough to be a skyline
    a=2*math.pi*k/70+ORN.uniform(-.03,.03); r=ORN.uniform(330,440); q=(20+r*math.cos(a),-30+r*math.sin(a)); oput(f'o_house{k%3}',q,rot=ORN.uniform(0,360),s=ORN.uniform(1,1.7))
