# Everything outside the main building: ground, pools, fountains, trees, lamps, louvres, tower and the other buildings.
# mk.py joins this file into full.py after build.py and furn.py, so you can use their helpers: box, prism, seg, rod, lathe, quad, tpl, put.
# Positions come from the approved 2D plan in site_plan. os_() turns a site point (x east, y north) into model metres. Read docs/OUTSIDE.md first.
# LV='0 Outside' near things, LV='0 Around' the ground, LV='0 Town' the other buildings. Each has its own light picture.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import recovered_assets as ra
ORN=random.Random(13)   # only for the outside. never use RN here, it belongs to the furniture
sys.path.append(os.path.dirname(os.path.abspath(__file__))+'/site_plan'); import geo as og, plant as op, home as hm
from mathutils import Vector as OV, geometry as ogeo
def os_(p): a,b_=p[0]-og.O[0],p[1]-og.O[1]; return (a*og.U[0]+b_*og.U[1],a*og.V[0]+b_*og.V[1])
def osp(P_): return [os_(p) for p in P_]
def ouv(vs,fs,uvs,img,alpha=1):   # faces with their own picture corners
    m=f'img:{img}:0:{alpha}'; UV.setdefault((LV,m),[]).extend([uvs[i] for f in fs for i in f]); add(vs,fs,m)
def oinset(P_,ds):   # move every side of a convex shape inward by its own distance
    a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P_,P_[1:]+P_[:1])); g=1 if a>0 else -1; E=[]
    for (p,q),d in zip(zip(P_,P_[1:]+P_[:1]),ds): l=math.dist(p,q); n=(-(q[1]-p[1])/l*g,(q[0]-p[0])/l*g); E.append((n,n[0]*p[0]+n[1]*p[1]+d))
    out=[]
    for i in range(len(P_)): (a,c),(b_,d)=E[i-1],E[i]; k=a[0]*b_[1]-a[1]*b_[0]; out.append(((c*b_[1]-d*a[1])/k,(a[0]*d-b_[0]*c)/k))
    return out
OG0=osp(og.GARDEN); OG1=oinset(OG0,og.STEPW); OZ1,OZ2=-.02-og.STEPH,-.02-2*og.STEPH   # the garden: edge, foot of the first step, and the heights of the step and of the floor
def oz(p): return OZ2 if op.inside(p,OG1) else OZ1 if op.inside(p,OG0) else -.02
def oput(name,p,z=None,rot=None,s=1):   # like put, with a size. only things you can reach stop you, and only with their sides
    z=oz(p) if z is None else z; rot=ORN.uniform(0,360) if rot is None else rot
    if proad(p) and abs(p[0]-7)<11 and p[1]>PPO-1.5 or oinside(p,PGATE): return   # nothing grows on the ramp or in the gatehouse
    put(name,p[0],p[1],z,rot,False); INST[-1]=(*INST[-1],round(s,3)); f=FOOT[name]
    if f and (oinside(p,OEDGE) or oinside(p,OWALK)): c,s_=math.cos(math.radians(rot)),math.sin(math.radians(rot)); q=[(p[0]+c*a-s_*e,p[1]+s_*a+c*e) for a,e in((-f[0]/2,-f[1]/2),(f[0]/2,-f[1]/2),(f[0]/2,f[1]/2),(-f[0]/2,f[1]/2))]; addc([(*i,z) for i in q]+[(*i,z+f[2]) for i in q],[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)])
oinside=op.inside; OEDGE=osp([(-97,72),(150,14),(172,5),(190,-118),(49,-156),(-34,-172),(-74,-57)]); OWALK=osp(hm.WALK)   # you can walk up to here, and through the gap in the east to the student residence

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
_PLACE = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'recovered', 'placements.json')))
def near_site(q, key, tol=0.35):
    for x, y in _PLACE[key]:
        if abs(q[0] - x) <= tol and abs(q[1] - y) <= tol: return True
    return False
def _quiet(fn):
    # build a helper/far template with a private ORN so it consumes zero draws from the placement sequence
    global ORN
    k = ORN; ORN = random.Random(9091)
    try: fn()
    finally: ORN = k
def _burn_orn(fn):
    # consume exactly the ORN draws of a replaced Phase 5B.1 template, without adding its geometry, so every later
    # template and every placement keeps the same random state (same positions, rotations, scales and counts).
    global M, UV
    kM, kUV = M, UV; M = {}; UV = {}
    try: fn()
    finally: M, UV = kM, kUV
def rec_tpl(name, foot, asset, burn=None, cards=None):
    # Phase 5B.3: original-derived optimized template stored in assets/recovered/<asset>.npz
    @tpl(name, foot)
    def _():
        if burn is not None: _burn_orn(burn)
        d = ra.load(asset); mats = [str(m) for m in d['mats']]
        for i, mat in enumerate(mats):
            v = d['v%d' % i]; f = d['f%d' % i]; uv = d['uv%d' % i]
            add([tuple(map(float, row)) for row in v], [tuple(map(int, row)) for row in f], mat)
            UV.setdefault((LV, mat), []).extend((float(u), float(vv)) for u, vv in uv)
        if cards is not None: _quiet(cards)   # leaf-card canopy on the recovered branch skeleton, private ORN
@tpl('o_grasscard')
def _():   # Phase 5B.3: not placed; keeps the baked short-grass card atlas in full.glb/pics.json for grass.js
    ouv([(-.01,0,-.01),(.01,0,-.01),(.01,0,.01),(-.01,0,.01)],[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)],'o_grasscard')
def ofrond(a,t,H,pet,W,g=4,img='o_frond'):   # one fan leaf. a turns round the trunk, t is the angle from straight up, pet the length of the stalk
    d=lambda t:(math.cos(a)*math.sin(t),math.sin(a)*math.sin(t),math.cos(t)); s=(-math.sin(a),math.cos(a),0); o=(.13*math.cos(a),.13*math.sin(a),H); p=[o]; m=3; sag=.16+.22*math.sin(min(t,1.6))
    for i in range(m): e=d(t+sag*i/m); p.append(tuple(p[-1][j]+e[j]*pet/m for j in range(3)))
    if g>2: tube(p,.02,.012,'o_stalk',4)
    D=d(t+sag); u=(D[1]*s[2]-D[2]*s[1],D[2]*s[0]-D[0]*s[2],D[0]*s[1]-D[1]*s[0]); vs=[];uvs=[]; tw=ORN.uniform(-.25,.25); c=p[-1]
    cols=6 if g==4 else g
    for j in range(g+1):
        for i in range(cols+1):
            x=2*i/cols-1; y=2*j/g-1+.36; q=math.hypot(x,y); X=x*W; Y=y*W; Zz=W*(.42*abs(x)+(.046*q*(-1)**i if g==4 else 0)); dr=W*.5*q**2.4*(1 if t<2.2 else .2)
            v=[c[k]+s[k]*X+D[k]*Y+u[k]*(Zz+tw*X) for k in range(3)]; v[2]-=dr; vs.append(tuple(v)); uvs.append((i/cols,j/g))
    ouv(vs,[(j*(cols+1)+i,j*(cols+1)+i+1,(j+1)*(cols+1)+i+1,(j+1)*(cols+1)+i) for j in range(g) for i in range(cols)],uvs,img)
OH=6.6
def otrunk(H,n,prof):
    for (r0,z0),(r1,z1) in zip(prof,prof[1:]):
        P_=[(r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),z) for r,z in((r0,z0),(r1,z1)) for j in range(n)]
        vs=[];uvs=[];fs=[]
        for j in range(n): k=len(vs); vs+=[P_[j],P_[(j+1)%n],P_[n+(j+1)%n],P_[n+j]]; uvs+=[(j/n*2,z0*.6),((j+1)/n*2,z0*.6),((j+1)/n*2,z1*.6),(j/n*2,z1*.6)]; fs.append((k,k+1,k+2,k+3))
        ouv(vs,fs,uvs,'o_palm',0)
# Phase 5B.4: Washingtonia recovered from Washingtonia | pleated fans (near 14,469 tris: denser pleated fans, whole petioles; far 657 tris)
def _old_palm():   # original Phase 5B.1 template body, kept only to consume the same ORN draws
    H=OH; otrunk(H,14,[(.42,0),(.34,.25),(.27,.9),(.24,2.4),(.25,H-1.6),(.3,H-.7),(.2,H+.1)])
    for k in range(70):
        a=k*2.4; z=H-2.7+2.5*k/70; r=.25+.05*k/70; c,s=math.cos(a),math.sin(a); w=.07; L=ORN.uniform(.12,.24); p=lambda o,t,h:(c*o-s*t,s*o+c*t,h); add([p(r-.05,-w,z),p(r-.05,w,z),p(r+L*.55,w*.5,z+L),p(r+L*.55,-w*.5,z+L),p(r-.03,0,z+.16)],[(0,3,2,1),(3,0,4),(1,2,4),(2,3,4)],'o_boot')
    for k in range(38): f=k/38; ofrond(k*2.39996+ORN.uniform(-.3,.3),.08+1.95*f**.8+ORN.uniform(-.12,.12),H-.15*f,ORN.uniform(.8,1.3)*(.8+.45*f),ORN.uniform(.72,.95))
    for k in range(9): ofrond(k*2.4+.5,ORN.uniform(2.65,2.95),H-.5,.45,.55,2,'fandry')
def _old_palm_lo():
    otrunk(OH,6,[(.4,0),(.26,1),(.27,OH)])
    for k in range(24): f=k/24; ofrond(k*2.39996,.12+2.0*f**.85,OH,.9,.98,2)
rec_tpl('palm', (.5,.5,3), 'palm_near', _old_palm)
rec_tpl('palm~lo', None, 'palm_far', _old_palm_lo)
def ocrown(blobs,n,w,img,zc,stems):
    tot=sum(b_[3]**2 for b_ in blobs)
    for x,y,z,r in blobs:
        for k in range(max(3,round(n*r*r/tot))):
            u=1-2*(k+.5)/max(3,round(n*r*r/tot)); a=k*2.39996+x; q=math.sqrt(1-u*u); f=ORN.uniform(.72,1.0); d=(q*math.cos(a),q*math.sin(a),u*.85); ocard((x+d[0]*r*f,y+d[1]*r*f,z+d[2]*r*f),(d[0]+ORN.uniform(-.5,.5),d[1]+ORN.uniform(-.5,.5),d[2]+.35+ORN.uniform(-.5,.5)),w*ORN.uniform(.8,1.2),img)
OB1=[(0,0,2.35,.95),(.45,.2,2.2,.75),(-.4,.35,2.25,.75),(.05,-.5,2.2,.75),(-.1,.05,2.75,.65)]
def old_tree_low():   # Phase 5B.1 low card tree kept as the distant LOD (226 tris)
    for k in range(3): a=k*2.1; c,s=math.cos(a),math.sin(a); rod((.1*c,.1*s,0),(.28*c,.28*s,1.8),.035,'bark',4)
    sq(0,0,2.3,.85,.85,.68,'o_core',1,1,6,4); ocrown(OB1[:1]+OB1[1:],52,.62,'o_leaf',2.3,0)
# Phase 5B.3: Ficus A / Ficus B recovered from Ficus | clipped 103 / 312 (near 9,488 / 8,632, mid 4,067 / 3,779)
def _old_tree():
    for k in range(3): a=k*2.1; c,s=math.cos(a),math.sin(a); tube([(.1*c,.1*s,0),(.13*c+.03,.13*s,.8),(.28*c,.28*s,1.6),(.6*c,.6*s,2.3)],.04,.02,'bark')
    sq(0,0,2.3,.78,.78,.62,'o_core',1,1,10,6); ocrown(OB1,230,.36,'o_leaf',2.3,0)
def _old_tree_lo():
    for k in range(3): a=k*2.1; c,s=math.cos(a),math.sin(a); rod((.1*c,.1*s,0),(.28*c,.28*s,1.8),.035,'bark',4)
    sq(0,0,2.3,.85,.85,.68,'o_core',1,1,6,4); ocrown(OB1[:1]+OB1[1:],52,.62,'o_leaf',2.3,0)
def _cards_tree(n): ocrown(OB1, n, .36, 'o_leaf', 2.3, 0)
rec_tpl('tree',(.4,.4,2),'treeA_near',_old_tree,lambda: _cards_tree(130))
@tpl('tree~lo')
def _(): _burn_orn(_old_tree_lo); _quiet(old_tree_low)
rec_tpl('treeB',(.4,.4,2),'treeB_near',None,lambda: _cards_tree(130))
@tpl('treeB~lo')
def _(): _quiet(old_tree_low)
OB2=[(0,0,4.7,1.5),(1.35,.3,4.1,1.2),(-1.2,.8,4.3,1.25),(.1,-1.4,4.0,1.2),(-.7,-.7,5.4,1.1),(.7,.8,5.6,1.05),(-.2,1.6,3.8,.95),(1.0,-1.0,5.0,.95)]
def oshade(n,w,core):
    tube([(0,0,-.05),(0,0,.12),(.06,.03,1.1),(-.02,.06,2.3)],.2,.12,'o_bark',9 if core else 5)
    for x,y,z,r in OB2[:8 if core else 3]: tube([(0,.05,1.75),(x*.18,y*.18+.04,2.2),(x*.5,y*.5,2.1+(z-2)*.55),(x*.9,y*.9,z)],.095,.03,'o_bark',6 if core else 3)
    ocrown(OB2,n,w,'o_shade',4.5,0)
@tpl('o_tree',(.5,.5,2.5))
def _(): oshade(330,.62,True)
@tpl('o_tree~lo')
def _(): oshade(64,1.12,False)
# Phase 5B.3: matched Grove placements (150) use the recovered Grove | canopy template; the 314 unmatched browser
# trees keep the original o_tree template. GN scale 2.025/2.025/1.97 is baked into the recovered geometry.
def _cards_grove(n): ocrown(OB2, n, .62, 'o_shade', 4.5, 0)
rec_tpl('o_grove',(.5,.5,2.5),'grove_near',None,lambda: _cards_grove(170))
@tpl('o_grove~lo')
def _(): _quiet(lambda: oshade(64,1.12,False))
def oweep(n,w,k_):
    tube([(0,0,-.05),(.03,0,.15),(.12,0,1.2),(.05,.1,2.4)],.24,.15,'o_bark',k_)
    for k in range(7): a=k*.9; c,s=math.cos(a),math.sin(a); tube([(.08,.07,1.9),(.3*c+.05,.3*s+.07,2.7),(.9*c,.9*s,3.7),(1.9*c,1.9*s,4.5)],.1,.03,'o_bark',max(3,k_-3))
    for k in range(n):
        f=(k+.5)/n; a=k*2.39996; r=2.55*math.sqrt(f)*ORN.uniform(.85,1.05); z=5.6-1.5*f**1.6+ORN.uniform(-.25,.25)-.9; t=a+ORN.uniform(-.6,.6); ocard((r*math.cos(a),r*math.sin(a),z),(math.cos(t),math.sin(t),ORN.uniform(.0,.35)),w*ORN.uniform(.8,1.15),'o_weep',0)
@tpl('o_weep',(.5,.5,2.5))
def _(): oweep(150,1.05,8)
@tpl('o_weep~lo')
def _(): oweep(44,1.5,5)
def old_orch_low(): tube([(0,0,0),(.05,0,1.3)],.09,.07,'o_bark',5); ocrown([(0,0,1.9,1.1),(.5,.3,1.7,.8),(-.5,-.3,1.8,.8)],34,.72,'o_shade',1.9,0)
@tpl('o_orch')
def _(): old_orch_low()
# Phase 5B.3: matched Orchard placements (130) use recovered Ficus | clipped 312 with GN scale 1.13/1.12/0.94;
# the 131 unmatched browser trees keep o_orch. No foot, matching the original o_orch collider behaviour.
def _cards_orch(n): ocrown([(0,0,1.9,1.1),(.5,.3,1.7,.8),(-.5,-.3,1.8,.8)], n, .58, 'o_shade', 1.9, 0)
rec_tpl('o_orchard',None,'orchard_near',None,lambda: _cards_orch(40))
@tpl('o_orchard~lo')
def _(): _quiet(old_orch_low)
def _old_shrub():
    for k in range(46): a=k*2.4; r=.5*math.sqrt((k+.5)/46); ocard((r*math.cos(a),r*math.sin(a),.1+.5*(1-2.4*r*r)*ORN.uniform(.4,1.1)),(math.cos(a)*r*1.6,math.sin(a)*r*1.6,ORN.uniform(.25,1)),ORN.uniform(.16,.27),'o_shade' if k%3 else 'o_leaf')
def _cards_mastic(n):
    for k in range(n):
        a=k*2.4; r=.5*math.sqrt((k+.5)/n); ocard((r*math.cos(a),r*math.sin(a),.1+.5*(1-2.4*r*r)*ORN.uniform(.4,1.1)),(math.cos(a)*r*1.6,math.sin(a)*r*1.6,ORN.uniform(.25,1)),ORN.uniform(.16,.27),'o_shade' if k%3 else 'o_leaf')
# Phase 5B.4: Mastic | ground shrub recovered twig skeleton (676 tris) + 80 whole recovered leaves + 28-card canopy; far is the 92-tri low card shrub
rec_tpl('o_shrub',None,'mastic_near',_old_shrub,lambda: _cards_mastic(28))
@tpl('o_shrub~lo')
def _(): _quiet(_old_shrub)
@tpl('o_hedge',(2.1,.8,.75))   # not placed at the moment. drawing it still uses up random numbers, so taking it out moves the trees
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
def ospline(P_,n=5):
    out=[]; Q=[P_[0]]+P_+[P_[-1]]
    for i in range(1,len(Q)-2):
        for k in range(n): u=k/n; out.append(tuple(.5*(2*b_+(c-a)*u+(2*a-5*b_+4*c-d)*u*u+(3*b_-a-3*c+d)*u**3) for a,b_,c,d in zip(*Q[i-1:i+3])))
    return out+[P_[-1]]
@tpl('o_chair',(2.04,.56,1.5))
def _():   # white arch chair for two. one ribbon goes over the top, and each leg curls inward into a seat (video 00m02s, owner's photo)
    H=[((0,2.34),(0,2.21),.36),((.25,2.26),(.17,2.13),.37),((.48,2.0),(.35,1.88),.40),((.68,1.6),(.53,1.5),.44),((.85,1.1),(.68,1.05),.49),((.96,.66),(.765,.72),.53),((1.01,.34),(.785,.56),.55),((.985,.12),(.73,.46),.56),((.9,.02),(.62,.43),.56),((.62,0),(.46,.425),.56),((.30,0),(.30,.425),.56)]   # outer line, inner line, width
    R_=ospline([(*o,*i,w) for o,i,w in H]); R_=[(-a,b_,-c,d,w) for a,b_,c,d,w in R_[:0:-1]]+R_; vs=[]; m=12
    for x0,z0,x1,z1,w in R_:   # a rounded bar across the ribbon at every step
        l=math.dist((x0,z0),(x1,z1)); ux,uz=(x1-x0)/l,(z1-z0)/l; r=.045
        for sx,sy,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
            for k in range(3): a=math.radians(a0+45*k); e=l/2+sx*(l/2-r)+r*math.cos(a); y=sy*(w/2-r)+r*math.sin(a); vs.append((x0+ux*e,y,z0+uz*e))
    n=len(R_); fs=[(i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j) for i in range(n-1) for j in range(m)]+[tuple(range(m))[::-1],tuple(range((n-1)*m,n*m))]
    add(vs,fs,'o_white')
@tpl('o_bin',(.5,.5,1))
def _(): prism([(-.2,-.22),(.2,-.22),(.2,.22),(-.2,.22)],.05,.85,'grey'); prism([(-.24,-.26),(.24,-.26),(.24,.26),(-.24,.26)],.85,.93,'steelD')
@tpl('o_binw',(.5,.5,1))
def _(): prism([(-.22,-.22),(.22,-.22),(.22,.22),(-.22,.22)],0,.9,'o_white'); prism([(-.23,-.23),(.23,-.23),(.23,.23),(-.23,.23)],.9,.96,'o_boot')
@tpl('jet')
def _(): lathe(0,0,[(.06,-.3),(.06,.02),(.035,.06),(.035,.10)],'dark',10); [quad([(-.45*math.cos(a),-.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),0),(.45*math.cos(a),.45*math.sin(a),2.2),(-.45*math.cos(a),-.45*math.sin(a),2.2)],'spray',0,True) for a in(0,math.pi/3,2*math.pi/3)]
@tpl('o_jet')   # the small fountains of the channel in the garden
def _(): lathe(0,0,[(.03,-.15),(.03,.01),(.018,.03),(.018,.05)],'dark',8); [quad([(-.12*math.cos(a),-.12*math.sin(a),0),(.12*math.cos(a),.12*math.sin(a),0),(.12*math.cos(a),.12*math.sin(a),.5),(-.12*math.cos(a),-.12*math.sin(a),.5)],'spray',0,True) for a in(0,math.pi/3,2*math.pi/3)]
for _k in [k for k in M if k[0]=='T:headpot']: M.pop(_k); UV.pop(_k,None)   # the head pots keep their places from furn.py and get a new shape here
@tpl('headpot',(.58,.52,.86))
def _():   # white head cut in flat faces, looks toward +x (owner's photo). every face has its own corners, so the edges stay sharp
    V=dict(r0=(.225,0,.86),r1=(.215,.135,.86),r2=(.13,.255,.86),r3=(-.03,.285,.86),r4=(-.19,.225,.86),r5=(-.275,.10,.86),r6=(-.285,0,.86),
     b0=(.285,0,.60),b1=(.262,.17,.615),t1=(.175,.262,.60),t2=(-.02,.292,.58),t4=(-.20,.23,.58),t5=(-.285,.10,.58),t6=(-.295,0,.58),
     e0=(.243,.034,.575),e1=(.195,.168,.565),n0=(.262,0,.58),n1=(.322,0,.40),n2=(.262,.05,.385),n3=(.262,0,.372),
     c1=(.232,.115,.40),j1=(.165,.222,.40),l0=(.274,0,.318),l1=(.243,.075,.300),l2=(.258,0,.300),l3=(.272,0,.278),l4=(.246,0,.245),
     h0=(.262,0,.165),h1=(.236,.085,.170),j2=(.135,.19,.225),j3=(-.02,.235,.30),j4=(-.19,.19,.30),j5=(-.27,.085,.30),j6=(-.28,0,.30),
     k0=(.17,0,.12),k1=(.15,.145,.13),k3=(-.02,.215,.17),k4=(-.18,.18,.19),k5=(-.26,.08,.19),k6=(-.27,0,.19),
     f0=(.18,0,0),f1=(.16,.165,0),f3=(-.03,.235,0),f4=(-.21,.225,0),f5=(-.31,.10,0),f6=(-.32,0,0))
    T_=['r0 r1 b1 b0','r1 r2 t1 b1','r2 r3 t2 t1','r3 r4 t4 t2','r4 r5 t5 t4','r5 r6 t6 t5','b0 b1 e1 e0','b0 e0 n0','b1 t1 e1','n0 e0 n2 n1','n1 n2 n3','e0 e1 c1','e0 c1 n2','e1 t1 j1','e1 j1 c1','n3 n2 l1 l0','n2 c1 l1','l0 l1 l2','l2 l1 l3','l3 l1 l4','l4 l1 h1 h0','l1 c1 h1','c1 j1 j2 h1',
     't1 t2 j3 j1','j1 j3 j2','t2 t4 j4 j3','t4 t5 j5 j4','t5 t6 j6 j5','h0 h1 k1 k0','h1 j2 k1','j2 j3 k3 k1','j3 j4 k4 k3','j4 j5 k5 k4','j5 j6 k6 k5','k0 k1 f1 f0','k1 k3 f3 f1','k3 k4 f4 f3','k4 k5 f5 f4','k5 k6 f6 f5']
    for s in(1,-1):
        for q in T_:
            v=[(V[k][0],V[k][1]*s,V[k][2]) for k in q.split()]; n=ogeo.normal([OV(p) for p in v]); c=[sum(p[i] for p in v)/len(v) for i in range(3)]; o=n[0]*(c[0]+.02)+n[1]*c[1]+n[2]*(c[2]-.45)*.3
            for a in range(1,len(v)-1): w=[v[0],v[a],v[a+1]]; add(w if o>0 else w[::-1],[(0,1,2)],'white')
    R_=[V['r%d'%i] for i in range(7)]; R_+=[(x,-y,z) for x,y,z in R_[5:0:-1]]; I=[(x*.86,y*.86,z) for x,y,z in R_]; D=[(x*.8,y*.8,.80) for x,y,z in R_]; n=len(R_)
    add(R_+I+D,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[(n+i,n+(i+1)%n,2*n+(i+1)%n,2*n+i) for i in range(n)],'white'); add(D,[tuple(range(n))],'soil')
LIB['headpot']=[('yuccatop',0,0,.20,40,.92)]
# ---------------------------------------------------------------- garden and terrace pieces. they use their own random numbers, so the trees above never move
OKEEP,ORN=ORN,random.Random(29)
def obush(r,h,n,w,imgs,core=.8):   # dense round bush
    sq(0,0,h*.42,r*core,r*core,h*.42,'o_core',1,1,8,5)
    for k in range(n): u=1-1.25*(k+.5)/n; a=k*2.39996; q=math.sqrt(max(0,1-u*u)); f=ORN.uniform(.82,1.06); ocard((r*q*math.cos(a)*f,r*q*math.sin(a)*f,max(.07,h*.42+h*.5*u*f)),(q*math.cos(a)+ORN.uniform(-.5,.5),q*math.sin(a)+ORN.uniform(-.5,.5),u+.35+ORN.uniform(-.4,.4)),w*ORN.uniform(.8,1.2),imgs[k%len(imgs)])
@tpl('o_bush')
def _(): obush(.92,.9,130,.27,('o_flora','o_shade','o_shade'),.72)
@tpl('o_bushf')
def _(): obush(.88,.72,120,.25,('o_shade','o_flora','o_leaf'),.72)
def _old_bushg(): obush(.95,1.5,130,.27,('o_leaf','o_leaf','o_shade'))
def _cards_hedge(n):
    r=.95; h=1.5; imgs=('o_leaf','o_leaf','o_shade')
    for k in range(n):
        u=1-1.25*(k+.5)/n; a=k*2.39996; q=math.sqrt(max(0,1-u*u)); f=ORN.uniform(.82,1.06); ocard((r*q*math.cos(a)*f,r*q*math.sin(a)*f,max(.07,h*.42+h*.5*u*f)),(q*math.cos(a)+ORN.uniform(-.5,.5),q*math.sin(a)+ORN.uniform(-.5,.5),u+.35+ORN.uniform(-.4,.4)),.27*ORN.uniform(.8,1.2),imgs[k%3])
# Phase 5B.4: Mastic hedging = recovered twig skeleton (GN scale 1.85/1.85/2.1 baked in) + 95 whole recovered leaves + 70-card canopy
rec_tpl('o_bushg',None,'hedge_near',_old_bushg,lambda: _cards_hedge(70))
@tpl('o_bushg~lo')
def _(): _quiet(_old_bushg)
@tpl('o_thuja')
def _():   # small round conifer, pointed at the top
    lathe(0,0,[(.03,0),(.03,.2)],'bark',6); lathe(0,0,[(.05,.14),(.17,.3),(.17,.5),(.03,.88)],'o_core',8)
    for k in range(64): f=(k+.5)/64; a=k*2.39996; z=.14+.8*f; r=.235*min(1,(f+.10)*3.2)*(1-f**2.2)**.8+.02; ocard((r*math.cos(a),r*math.sin(a),z),(math.cos(a)+ORN.uniform(-.3,.3),math.sin(a)+ORN.uniform(-.3,.3),.25),.105*ORN.uniform(.8,1.2)*(1-.35*f),'o_leaf')
@tpl('o_column',(.5,.5,2.1))
def _():   # round light column with rings at the top
    lathe(0,0,[(.25,0),(.25,1.42),(.23,1.44)],'o_conc',20); lathe(0,0,[(.17,1.4),(.17,2.1)],'o_boot',14); lathe(0,0,[(.27,2.09),(.28,2.11),(.28,2.17),(.25,2.2)],'o_conc',20)
    for k in range(6): z=1.49+.1*k; lathe(0,0,[(.18,z+.05),(.285,z),(.285,z+.022),(.18,z+.075)],'o_conc',20)
@tpl('o_table',(.8,.8,.76))
def _(): lathe(0,0,[(.44,.725),(.45,.73),(.45,.752),(.44,.757)],'o_white',28); lathe(0,0,[(.035,.02),(.035,.725)],'steelD',12); lathe(0,0,[(.24,0),(.24,.014),(.04,.03)],'steelD',20)
@tpl('o_seat',(.46,.46,.8))
def _():   # light metal chair, faces +x
    for y in(-.2,.2):
        tube([(.21,y,0),(.19,y,.44),(-.17,y,.44)],.011,.011,'steelD',5); tube([(-.24,y,0),(-.19,y,.44),(-.25,y*.96,.84)],.011,.011,'steelD',5)
    box(-.19,-.2,.2,.2,.44,.456,'steelD')
    for k in range(5): z=.56+.062*k; rod((-.2-.05*(z-.44)/.4,-.195,z),(-.2-.05*(z-.44)/.4,.195,z),.011,'steelD',5)
def ocanopy(P_,z,h,m):   # square cloth, a little higher in the middle, seen from both sides
    vs=[(*p,z) for p in P_]+[(*p,z-.16) for p in P_]+[(0,0,z+h)]; n=len(P_); fs=[(i,(i+1)%n,2*n) for i in range(n)]+[(n+i,n+(i+1)%n,(i+1)%n,i) for i in range(n)]; add(vs,fs,m); add(vs,[q[::-1] for q in fs],m)
def oarm(): prism([(1.42,-.32),(2.02,-.32),(2.02,.32),(1.42,.32)],0,.07,'o_conc'); tube([(1.72,0,.05),(1.76,0,1.4),(1.62,0,2.35),(1.1,0,2.86),(0,0,2.95)],.035,.03,'o_boot',8)
@tpl('o_sun',None)
def _(): oarm(); ocanopy([(-1.35,-1.35),(1.35,-1.35),(1.35,1.35),(-1.35,1.35)],2.42,.46,'o_canvas'); [rod((0,0,2.86),(a*1.33,b_*1.33,2.41),.011,'steelD',4) for a in(-1,1) for b_ in(-1,1)]
@tpl('o_sunc',None)
def _(): oarm(); lathe(0,0,[(.10,1.12),(.17,1.3),(.13,1.75),(.15,1.8),(.10,2.5),(.03,2.92)],'o_canvas',10)
ORN=OKEEP
# ---------------------------------------------------------------- the big tree root on steel drums in front of the main door (owner's photo)
import numpy as onp
OROOT=[   # limbs seen from the plaza: x to the right, y away from you, z up, radius
 [(.72,.02,.30,.105),(.63,.0,.50,.11),(.55,.0,.74,.12),(.42,.02,.95,.14)],   # right leg
 [(-.27,-.02,.30,.10),(-.36,.0,.55,.105),(-.38,.0,.80,.12),(-.31,.02,1.05,.13)],   # left leg
 [(.10,.55,.30,.10),(.12,.45,.55,.11),(.12,.30,.80,.14),(.12,.15,1.02,.18)],   # leg at the back
 [(-.28,.04,1.05,.17),(-.05,.05,1.02,.21),(.20,.04,1.05,.24),(.42,.05,1.12,.17)],[(-.02,.12,1.15,.19),(.25,.12,1.26,.17)],   # body
 [(-.16,-.05,.80,.09),(.05,-.08,.72,.10),(.30,-.02,.80,.12)],[(-.20,-.14,.98,.05),(-.10,-.19,.84,.05),(.04,-.18,.72,.045)],[(.02,-.22,1.02,.045),(.12,-.21,.90,.06),(.20,-.17,.76,.05)],   # its belly
 [(.36,-.17,.72,.085),(.33,-.19,.86,.115),(.38,-.14,1.0,.09)],[(.55,-.09,.78,.085),(.51,-.11,.93,.10),(.44,-.08,1.05,.09)],   # two lumps over the right leg
 [(.30,.0,1.22,.13),(.46,-.03,1.30,.115),(.46,-.05,1.42,.085),(.36,-.06,1.44,.06)],[(.52,-.02,1.13,.085),(.54,.0,1.27,.08)],   # the knot at the right shoulder
 [(-.24,-.02,1.05,.12),(-.40,-.12,1.12,.085),(-.49,-.18,1.18,.08)],   # stub at the left that points at you
 [(-.27,.0,1.12,.12),(-.38,-.02,1.32,.085),(-.51,-.02,1.47,.075),(-.49,.0,1.62,.062),(-.51,.02,1.75,.06)],   # left limb
 [(-.50,.02,1.74,.055),(-.38,.03,1.62,.055),(-.29,.05,1.70,.055),(-.17,.07,1.79,.045)],[(-.29,.05,1.70,.04),(-.27,.06,1.86,.03)],
 [(-.46,-.02,1.50,.038),(-.28,-.06,1.50,.03),(-.08,-.06,1.49,.035)],[(-.60,-.02,1.60,.018),(-.50,-.07,1.605,.02),(-.41,-.04,1.63,.018)],
 [(-.21,-.16,1.61,.058),(-.08,-.15,1.60,.07),(.02,-.12,1.52,.085),(.10,-.10,1.38,.10),(.22,-.10,1.28,.10),(.33,-.08,1.28,.08)],   # the thick limb that swings across the middle
 [(-.06,-.20,1.27,.062),(.04,-.14,1.24,.07),(.16,-.05,1.18,.09)],[(-.06,-.10,1.40,.045),(.05,-.13,1.36,.06)],
 [(.19,-.09,1.70,.05),(.11,-.08,1.62,.065),(.15,-.06,1.50,.08),(.27,-.03,1.38,.075),(.33,.0,1.28,.08)],   # right limb
 [(.12,-.04,1.58,.07),(.06,.0,1.72,.055),(-.05,.02,1.84,.05),(-.10,.03,1.98,.042)],   # the limb with the iron cap
 [(-.05,.02,1.84,.03),(.08,.02,1.90,.022),(.19,.0,1.915,.014)],[(-.18,-.04,1.90,.036),(-.12,-.03,1.79,.04),(-.03,-.02,1.68,.045),(.08,.0,1.58,.06)],
 [(-.26,-.09,1.10,.07),(-.10,-.15,1.15,.06),(.06,-.16,1.12,.06),(.22,-.20,1.08,.05),(.42,-.15,1.10,.05)],[(-.16,-.13,.98,.07),(-.02,-.17,.93,.06),(.10,-.17,1.0,.05)],   # ridges across the front
 [(-.12,.18,1.10,.12),(-.22,.28,1.30,.08),(-.18,.34,1.48,.06),(-.28,.38,1.60,.045)],[(.20,.18,1.20,.12),(.26,.30,1.38,.08),(.18,.36,1.55,.055),(.22,.32,1.70,.035)],[(.05,.25,1.0,.12),(-.12,.36,.98,.09),(-.24,.42,1.05,.07)],   # the back, a guess
 [(-.10,.10,1.15,.10),(-.13,.12,1.35,.07),(-.20,.08,1.55,.05)]]
def oroot(step=.03):
    S=[(a,b_,i) for i,L_ in enumerate(ospline(L_,3) for L_ in OROOT) for a,b_ in zip(L_,L_[1:])]; A=onp.array([s[0] for s in S]); B_=onp.array([s[1] for s in S]); G_=B_-A; K_=.011
    def near(p): t=onp.clip(((p[:,None,:]-A[None,:,:3])*G_[None,:,:3]).sum(2)/(G_[:,:3]**2).sum(1),0,1); q=p[:,None,:]-(A[None,:,:3]+t[...,None]*G_[None,:,:3]); return onp.sqrt((q**2).sum(2))-(A[:,3]+t*G_[:,3]),t,q
    def field(p):   # distance to the wood. limbs melt together where they meet, waves make knots and hollows
        o=[]
        for c in onp.array_split(p,max(1,len(p)//20000)): d=near(c)[0]; m=d.min(1); o.append(m-K_*onp.log(onp.exp(-(d-m[:,None])/K_).sum(1)))
        x,y,z=p.T; w=onp.sin(9*x+4*z)+onp.sin(8*z-5*y+2)+onp.sin(10*y+3*x+1); return onp.concatenate(o)+.016*onp.sin(13*x+5*z+1+w)*onp.sin(11*y-7*z)*onp.sin(9*z+4*x+2)+.011*(onp.abs(onp.sin(17*x+6*z+w))**.5-.7)*onp.sin(6*z+7*y+w)+.006*onp.sin(31*x+9*y+w)*onp.sin(27*z-8*x+1)*onp.sin(29*y+3)
    lo=onp.array([-.72,-.42,.24]); n=onp.ceil((onp.array([.95,.78,2.10])-lo)/step).astype(int); I_=onp.stack(onp.meshgrid(*[onp.arange(k) for k in n],indexing='ij'),-1); J=lo+I_*step
    c=near(J[::4,::4,::4].reshape(-1,3))[0].min(1).reshape([(k+3)//4 for k in n]); D=onp.repeat(onp.repeat(onp.repeat(c,4,0),4,1),4,2)[:n[0],:n[1],:n[2]]+.0; h=D<9*step; D[h]=field(J[h])   # only work out the exact shape close to the wood
    # one point in every cell the surface runs through, then a face across every grid edge it cuts
    C_=[(i,j,k) for i in(0,1) for j in(0,1) for k in(0,1)]; m=n-1; at=lambda c:D[c[0]:c[0]+m[0],c[1]:c[1]+m[1],c[2]:c[2]+m[2]]; P_=onp.zeros((*m,3)); N_=onp.zeros(m)
    for a in C_:
        for ax in range(3):
            if a[ax]: continue
            b_=tuple(v+(i==ax) for i,v in enumerate(a)); u,w=at(a),at(b_); h=(u<0)!=(w<0); t=onp.where(h,u/onp.where(h,u-w,1),0); N_+=h
            for q in range(3): P_[...,q]+=h*(a[q]+(t if q==ax else 0))
    on_=N_>0; ID=onp.full(m,-1); ID[on_]=onp.arange(on_.sum()); V=lo+(onp.argwhere(on_)+P_[on_]/N_[on_][:,None])*step; F_=[]
    for ax in range(3):
        u_,v_=[(1,2),(2,0),(0,1)][ax]; s=[slice(None)]*3; s2=list(s); s[ax]=slice(0,-1); s2[ax]=slice(1,None); a,b_=D[tuple(s)]<0,D[tuple(s2)]<0
        for c in onp.argwhere(a!=b_):
            if c[u_]<1 or c[v_]<1 or c[u_]>=m[u_] or c[v_]>=m[v_]: continue
            e=[]
            for du,dv in((1,1),(0,1),(0,0),(1,0)): q=c.copy(); q[u_]-=du; q[v_]-=dv; e.append(int(ID[tuple(q)]))
            F_.append(tuple(e) if a[tuple(c)] else tuple(e[::-1]))
    e=.004; g=onp.stack([field(V+onp.eye(3)[i]*e)-field(V-onp.eye(3)[i]*e) for i in range(3)],1); g/=onp.linalg.norm(g,axis=1)[:,None]+1e-9
    tone=onp.clip(.5*field(V+g*.05)/.05+.5*field(V+g*.16)/.16,0,1); x,y,z=V.T; tone=onp.clip(.02+.80*tone**1.6+.13*onp.sin(6*x+4*z)*onp.sin(5*y-3*z+1)+.10*onp.clip((z-1.3)/.6,0,1),.02,.98)   # hollows are dark, edges are pale
    d,t,q=near(V); l=onp.array([0]+list(onp.cumsum(onp.linalg.norm(G_[:,:3],axis=1))[:-1])); FI=onp.array(F_); own=d[FI].sum(1).argmin(1); ax=G_[:,:3]/onp.linalg.norm(G_[:,:3],axis=1)[:,None]
    e1=onp.cross(ax,onp.where(onp.abs(ax[:,1:2])<.8,[[0,1.,0]],[[1.,0,0]])); e1/=onp.linalg.norm(e1,axis=1)[:,None]; e2=onp.cross(ax,e1); OUT_=[]
    for f,k in zip(FI,own):   # the grain runs along the nearest limb. across the picture goes from hollow to edge, up the picture goes round the limb
        w=q[f,k]; an=onp.arctan2(w@e2[k],w@e1[k]); an=an[0]+(an-an[0]+onp.pi)%(2*onp.pi)-onp.pi; h=t[f,k]*onp.linalg.norm(G_[k,:3])+l[k]; an=an/(2*onp.pi)*max(1,round(OROOT[S[k][2]][0][3]*11))+.03*onp.sin(9*h+S[k][2])
        OUT_.append([(float(a),float(b_)) for a,b_ in zip(tone[f],an)])
    return [tuple(map(float,p)) for p in V],F_,[c for o in OUT_ for c in o]   # the last list has one picture place per face corner, so ouv does not fit here
OROOTS=1.2   # how much bigger than drawn
@tpl('o_root',(1.5*OROOTS,1.1*OROOTS,2.05*OROOTS))
def _():   # stands on three drums, with a little iron cap on top. the middle of its feet is the middle of the piece
    V,F_,uv=oroot(); m='img:o_root:0:0'; UV.setdefault((LV,m),[]).extend(uv); add([(x-.22,y-.2,z) for x,y,z in V],F_,m)
    for x,y in((.50,-.18),(-.49,-.22),(-.12,.36)): lathe(x,y,[(.212,0),(.215,.01),(.215,.335),(.207,.338)],'o_boot',28); lathe(x,y,[(.207,.338),(.10,.343),(.004,.344)],'o_conc',28)
    x,y=-.32,-.17; box(x-.036,y-.036,x+.036,y+.036,1.96,2.09,'o_rust'); lathe(x,y,[(.0,2.088),(.085,2.088),(.088,2.095),(.085,2.106),(.03,2.112),(.022,2.15),(.0,2.152)],'o_rust',20)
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
OBEDS=[[(x-w/2,y-1.3*w/8),(x+w/2,y-1.9*w/8),(x+w/2,y+1.3*w/8),(x-w/2,y+1.9*w/8)] for (x,y),w in[(p,7.5) for p in og.BEDL]+[(p,8.5) for p in og.BEDR]+[(p,5) for p in og.BEDP]]; OKIND=og.KINDL+og.KINDR+'p'*len(og.BEDP)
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
    for P_,n in((OG0,'EDGE'),(OG1,'LOW')): A('o_band',ooff(P_,.07),False); A('o_slab',P_,False); A(n,P_,False)   # a dark line marks the edge of each step
    for P_ in OBEDS: A('o_band',ooff(osp(P_),.10),False); A('o_turf',P_)
    for p,q in zip(og.ZIG,og.ZIG[1:]): A('o_band',oband(p,q,og.ZIGW))
    for p in og.ZIG[1:-1]: A('o_band',odisc(p,1.1,10))
    for P_ in og.RILLS: A('HOLE',ooff(osp(P_),og.RILLE),False)
    A('HOLE',oband(*og.DRAIN,.62))
    for P_ in og.GRAVEL: A('o_kerb',ooff(P_,.14),False); A('o_gravel',P_,False)
    for P_ in(OPN,OPS): A('o_band',ooff(P_,1.75),False); A('o_slab',ooff(P_,1.45),False)
    for P_ in(OPN,OPS): A('HOLE',ooff(P_,.48),False)
    A('HOLE',[(FL[0]+.2,FL[1]+.2),(FR[0]-.2,FR[1]+.2),(BR[0]-.3,BR[1]-.3),(BL[0]+.3,BL[1]-.3)],False)
    A('o_soil',hm.ZONE); A('DEEP',ooff(hm.ZONE,-2.5))   # the residence brings its own ground, see residence.py. until it is there you see this one, a little lower
    for k in range(len(PRO)-1):   # the road to the parking, then the open cut of its ramp. parking.py draws the rest
        if PS[k]<_s0-1e-6: A('o_kerb',[pside(k,-PW-.3),pside(k,PW+.3),pside(k+1,PW+.3),pside(k+1,-PW-.3)],False)
    for k in range(len(PRO)-1):
        if PS[k]<_s0-1e-6: A('o_road',[pside(k,-PW),pside(k,PW),pside(k+1,PW),pside(k+1,-PW)],False)
    for P_ in PHOLE[:-2]: A('HOLE',P_,False)
    A('CUT',ONEAR,False); A('CUT',OMID,False)
    vs=[];fs=[]
    for m,P_ in G1:
        a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P_,P_[1:]+P_[:1])); k=len(vs); vs+=[OV(p) for p in P_]; f=list(range(k,k+len(P_))); fs.append(f if a>0 else f[::-1])
    V,_,F,_,_,W=ogeo.delaunay_2d_cdt(vs,[],fs,1,1e-3); by={}
    for f,w in zip(F,W):
        k={G1[i][0] for i in w}; z=-.5 if 'DEEP' in k else OZ2 if 'LOW' in k else OZ1 if 'EDGE' in k else -.02
        w=[i for i in w if G1[i][0] not in('CUT','EDGE','LOW','DEEP')]
        if not w: continue
        m=G1[max(w)][0]
        if m!='HOLE': by.setdefault((m,z),[]).append(tuple(f))
    for (m,z),L_ in by.items():
        ids=sorted({i for f in L_ for i in f}); q={j:k for k,j in enumerate(ids)}; add([(V[i][0],V[i][1],z) for i in ids],[tuple(q[i] for i in f) for f in L_],m)
    p,q=og.DRAIN; n=round(math.dist(p,q)/2)
    for k in range(n): a=osp(oband(lerp2(p,q,k/n),lerp2(p,q,(k+1)/n),.62)); ouv([(*c,-.022) for c in a],[(0,1,2,3)],[(0,0),(2,0),(2,1),(0,1)],'o_drain',0)
    # what you walk on: flat ground with holes for the garden and the pools, a ramp in place of the two steps, and the garden floor with holes for the channel
    ccw=lambda P_:P_ if sum(a[0]*b_[1]-b_[0]*a[1] for a,b_ in zip(P_,P_[1:]+P_[:1]))>0 else P_[::-1]
    for z,L_ in((-.02,[[(-600,-600),(600,-600),(600,600),(-600,600)],OG0,OPN,OPS]+PHOLE),(OZ2,[OG1]+[ooff(osp(P_),0) for P_ in og.RILLS])):   # the first shape is ground, the others are holes
        L_=[ccw(P_) for P_ in L_]; V,_,F,_,_,W=ogeo.delaunay_2d_cdt([OV(p) for P_ in L_ for p in P_],[],[list(range(4*i,4*i+4)) for i in range(len(L_))],1,1e-3)
        for f,w in zip(F,W):
            if set(w)=={0}: addc([(*p,z) for p in ccw([tuple(V[i]) for i in f])],[tuple(range(len(f)))])
    for i in range(4): zz={OG0[i]:-.02,OG0[(i+1)%4]:-.02,OG1[i]:OZ2,OG1[(i+1)%4]:OZ2}; addc([(*p,zz[p]) for p in ccw([OG0[i],OG0[(i+1)%4],OG1[(i+1)%4],OG1[i]])],[(0,1,2,3)])
lerp2=op.lerp
hfarp=lambda c:c.x<62   # the student houses across the avenue, which you only see from far away
LV='0 Around'; oground()

# ---------------------------------------------------------------- pools and fountains
LV='0 Outside'
OWZ=-.10   # height of the water, a little under the paving
def obasin(P_,z0,z1):   # what you stand on in the water: a floor, and sides that face inward
    P_=P_ if sum(a[0]*b_[1]-b_[0]*a[1] for a,b_ in zip(P_,P_[1:]+P_[:1]))>0 else P_[::-1]; addc([(*p,z0) for p in P_],[tuple(range(len(P_)))])
    for p,q in zip(P_,P_[1:]+P_[:1]): addc([(*q,z0),(*p,z0),(*p,z1),(*q,z1)],[(0,1,2,3)])
def opool(P_):
    A,B_=ooff(P_,0),ooff(P_,.48); n=len(A); add([(x,y,OWZ) for x,y in A],[tuple(range(n))],'water')
    for i in range(n):
        j=(i+1)%n; q=[A[i],B_[i],B_[j],A[j]]; prism(q,-.5,-.02,'o_edge',False)
    obasin(A,OWZ-.40,-.02)   # knee deep. nature.js makes the splash
for P_ in(OPN,OPS): opool(P_)
def orill():   # the water channel in the garden. its edge is flat with the garden floor. the zigzag path is the bridge
    for P_ in og.RILLS:
        A,B_=ooff(osp(P_),0),ooff(osp(P_),og.RILLE); add([(x,y,ORZ) for x,y in A],[(0,1,2,3)],'o_water')
        for i in range(4): j=(i+1)%4; q=[A[i],B_[i],B_[j],A[j]]; prism(q,-.6,OZ2,'o_edge',False)
        obasin(A,ORZ-.36,OZ2)
    for p in og.RILLJ: q=os_(p); put('o_jet',q[0],q[1],ORZ)
ORZ=OZ2-.06; orill()
def orisers():   # the upright faces of the two steps round the garden
    for P_,z0,z1 in((OG0,OZ1,-.02),(OG1,OZ2,OZ1)):
        for i in range(4):
            a,b_=P_[i],P_[(i+1)%4]; n=math.ceil(math.dist(a,b_)/9); c=(sum(p[0] for p in P_)/4,sum(p[1] for p in P_)/4)
            for k in range(n):
                p,q=op.lerp(a,b_,k/n),op.lerp(a,b_,(k+1)/n); left=(q[0]-p[0])*(c[1]-p[1])-(q[1]-p[1])*(c[0]-p[0])>0; p,q=(q,p) if left else (p,q)
                add([(*p,z0),(*q,z0),(*q,z1),(*p,z1)],[(0,1,2,3)],'o_edge')
orisers()
for p in og.JETS: q=os_(p); put('jet',q[0],q[1],OWZ)

# ---------------------------------------------------------------- planting, from the satellite positions
OROOTP=(19.4,-10.0)   # the owner's photo, then 2 m closer to the main building as the owner asked
def oplant():
    for i,p in enumerate(op.PALM):
        q=os_(p); oput('palm',q,s=ORN.uniform(.86,1.18))
        if i%3!=1: [oput('o_shrub',(q[0]+.75*math.cos(k*2.1+i),q[1]+.75*math.sin(k*2.1+i)),s=ORN.uniform(.6,1.05)) for k in range(3)]
    for p in op.ORANGE:
        q=os_(p); q,s=(q[0]+ORN.uniform(-.15,.15),q[1]+ORN.uniform(-.15,.15)),ORN.uniform(.9,1.15); r=ORN.uniform(0,360)
        if math.dist(q,OROOTP)>1.5: oput('treeB' if near_site(q,'ficus_b') else 'tree',q,rot=r,s=s)   # the root stands where the satellite plan had a tree
    oput('o_root',OROOTP,rot=0,s=OROOTS)
    [ORN.random() for _ in range(56)]   # 14 trees became garden palms. this keeps every tree below where it was
    for x,y,r in op.SHADE:
        q=os_((x,y)); d=math.hypot(q[0]-10,q[1]+30)
        if r<1.5 and d>150: continue
        nm='o_weep' if ORN.random()<.22 else 'o_tree'
        if nm=='o_tree' and near_site(q,'grove'): nm='o_grove'
        oput(nm,q,s=max(.5,min(1.6,r/2.15)))
    for p in op.OR: q=os_(p); oput('o_orchard' if near_site(q,'orchard') else 'o_orch',q,s=ORN.uniform(.8,1.15))
    for a,b_,n in(((72,-10.5),(88,-8),6),((73,2),(86,-.5),6),((22,-30.5),(60,-21.5),14),((62,-20.5),(104,-10.5),12),((30,24.8),(110,6),18),((-22,-43.2),(-55,-50.5),9)):
        for k in range(n): t=(k+ORN.random())/n; oput('o_shrub',os_((lerp(a[0],b_[0],t),lerp(a[1],b_[1],t)+ORN.uniform(-1,1))),s=ORN.uniform(.6,1.25))
oplant()
def ogarden():
    zig=lambda p:min(math.dist(p,op.lerp(a,b_,k/12)) for a,b_ in zip(og.ZIG,og.ZIG[1:]) for k in range(13))   # distance to the path that cuts through the beds
    far=lambda p,L_,d:all(math.dist(p,q)>d for q in L_)
    for P_,k in zip(OBEDS,OKIND):
        at=lambda u,v:op.lerp(op.lerp(P_[0],P_[1],u),op.lerp(P_[3],P_[2],u),v); L=math.dist(P_[0],P_[1])
        if k in 'gp':   # grass with a palm, small round plants near the edge
            for u,v in((.10,.35),(.17,.72),(.36,.2),(.62,.82),(.78,.25),(.92,.6)) if k=='g' else ((.12,.4),(.88,.6),(.3,.85),(.72,.15)):
                p=at(u+ORN.uniform(-.03,.03),v+ORN.uniform(-.06,.06))
                if zig(p)>1.5 and far(p,op.GPALM,.9): oput('o_thuja',os_(p),s=ORN.uniform(.75,1.25))
            if k=='p': [oput('o_shrub',os_(at(.5+ORN.uniform(-.2,.2),.5+ORN.uniform(-.25,.25))),s=ORN.uniform(.5,.8)) for _ in range(3)]
        else:
            n,m=(6,3) if k=='s' else (5,2)
            for i in range(n):
                for j in range(m):
                    p=at((i+.5)/n+ORN.uniform(-.03,.03),(j+.5)/m+ORN.uniform(-.06,.06))
                    if zig(p)>1.75: oput('o_bushg' if k=='h' else ('o_bush','o_bushf','o_bush')[(i+2*j)%3],os_(p),s=ORN.uniform(.85,1.12) if k=='h' else ORN.uniform(.8,1.15))
            p=at(.45,.5)
            if k=='s' and zig(p)>1.6: oput('palm',os_(p),s=ORN.uniform(.36,.46))
    for p in op.GPALM: oput('palm',os_(p),s=ORN.uniform(.72,1.0))
    for p in op.COLUMN: oput('o_column',os_(p))
    for p in op.GLAMP: oput('o_lamp',os_(p),s=1.15)
def oterrace():   # round tables on the gravel in front of 1337, between the trees
    for i,x in enumerate((5.7,11.1,16.5,27.3,32.7,38.1)):
        y=-9.1+(.5 if i%2 else -.4); oput('o_table',(x,y),rot=0); r=ORN.uniform(0,90)
        for k in range(4): a=math.radians(r+90*k+ORN.uniform(-14,14)); d=ORN.uniform(.72,.88); oput('o_seat',(x+d*math.cos(a),y+d*math.sin(a)),rot=math.degrees(a)+180+ORN.uniform(-12,12))
        oput('o_sun' if i in(1,3,4) else 'o_sunc',(x,y),rot=(0 if i%2 else 180)+ORN.uniform(-8,8))
OKEEP,ORN=ORN,random.Random(31); ogarden(); oterrace(); ORN=OKEEP
for p in((20,-27),(34,-24.6),(48,-21),(62,-17.8),(76,-14.6),(92,-11),(31,18.6),(46,14.8),(62,10.8),(78,7),(94,3),(18,-52),(16,-70),(13,-90),(10,-110),(8,-130),(66,-42),(60,-62),(54,-82),(48,-102),(42,-122),(-30,-39),(-50,-44),(0,26.5),(-24,33)): oput('o_lamp',os_(p))
for k in range(13): t=k/12; oput('o_street',os_((lerp(-30,172,t),lerp(-158.6,-116.6,t))),rot=-90)
for k in range(9): t=k/8; oput('o_street',os_((lerp(-82,140,t),lerp(63.5,8.5,t))),rot=90)
for k in range(44): t=k/43; oput('bollard',os_((lerp(-36,172,t),lerp(-165,-121.6,t)-(k%2)*1.6)),rot=6)
for k in range(12): t=k/11; oput('bollard',os_((lerp(-63,-37,t),lerp(-49,-43.5,t)+(k%2)*1.8)),rot=6)
for x,r in((7.05,10),(12.1,-14),(17.25,8),(27.35,-12)): oput('o_chair',(x,.12),z=0,rot=r)
for x,n in((18.9,'o_binw'),(19.5,'o_bin'),(25.7,'o_bin')): oput(n,(x,-.95),rot=0)
for p,q in zip(OEDGE,OEDGE[1:]+OEDGE[:1]):
    if q==OEDGE[3]: p=OWALK[-1]   # the way to the residence stays open
    seg(p,q,0,math.dist(p,q),.3,-.5,4,None)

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
OM.blades(osk,5.55,RIM-.05,.36,True)   # RIM is the top of the wall around the roof, see build.py
def oside():
    z=5.55;i=0
    while z<RIM-.05:
        for p,q in((FL,BL),(FR,BR)): seg(p,q,-.6,3.5,.1,z,z+.055,('o_lou1','o_lou2','o_lou1','o_lou3')[(i*7+i//5)%4],False,-.55 if p is FR else .55)
        z+=.36;i+=1
oside()
for x in(-1,1.8,4.57,7,14.7,17.2,19.76,24.93,27.3,34.9,37.4,40.05,42.4): seg(FL,FR,x-FL[0]-.04,x-FL[0]+.04,.06,5.4,RIM-.1,'o_lou1',False,-.55)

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
        if math.dist(p,(-7,-289))>24: n,r=ORN.randrange(3),ORN.choice((0,90,180))+6; oput(f'o_house{n}',os_(p),rot=r) if not oinside(p,hm.EMPTY) else None
for k in range(70):   # the town around, far enough to be a skyline
    a=2*math.pi*k/70+ORN.uniform(-.03,.03); r=ORN.uniform(330,440); q=(20+r*math.cos(a),-30+r*math.sin(a)); rs=ORN.uniform(0,360),ORN.uniform(1,1.7); oput(f'o_house{k%3}',q,rot=rs[0],s=rs[1]) if not oinside(q,osp(hm.EMPTY)) else None

# ---------------------------------------------------------------- the student residence
exec(compile(open(os.path.dirname(os.path.abspath(__file__))+'/residence.py').read(),'residence.py','exec'))
