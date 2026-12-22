t=open('build.py').read().split("# ---------------------------------------------------------------- to Blender")[0]
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]); t=t.replace(a,b)
r("M={}; COL=[[],[]]; LV='0 Ground'","M={}; UV={}; COL=[[],[]]; NOCOL=False; LV='0 Ground'; DYN=[]; INST=[]")
r("def addc(vs,fs): v,f=COL;","def addc(vs,fs):\n    if NOCOL: return\n    v,f=COL;")
# doors that move
r("def wall(p,q,z0,z1","""def dyn(kind,draw,c,rad,box,o=(0,0,0),d=(0,0,0),ang=0,grp='',**kw):   # a moving part. box is its closed collider
    global LV,NOCOL
    keep=LV,NOCOL; n=f'D{len(DYN)}'; LV,NOCOL=n,True; draw(); LV,NOCOL=keep
    DYN.append(dict(n=n,k=kind,c=[round(v,3) for v in c],r=rad,b=[round(v,3) for v in box],o=[round(v,3) for v in o],d=[round(v,3) for v in d],a=ang,g=grp,lv=keep[0],**kw))
def bb(p,q,s0,s1,t,z0,z1):
    L=math.dist(p,q); P2=[(lerp(p[0],q[0],s/L),lerp(p[1],q[1],s/L)) for s in(s0,s1)]; xs=[a[0] for a in P2]; ys=[a[1] for a in P2]; e=t/2
    return (min(xs)-e,min(ys)-e,z0,max(xs)+e,max(ys)+e,z1)
def leaf(p,q,s0,s1,zb,zt,mat,end=0,sgn=1,rad=1.25):   # hinged leaf, hinge at s0 or s1
    L=math.dist(p,q); at=lambda s:(lerp(p[0],q[0],s/L),lerp(p[1],q[1],s/L)); h=at(s1 if end else s0); m=at((s0+s1)/2); k=s0+.09 if end else s1-.09
    def draw():
        if mat=='glass':
            seg(p,q,s0,s1,.02,zb,zt,'glass')
            for a,b in((s0,s0+.05),(s1-.05,s1)): seg(p,q,a,b,.045,zb,zt,'frame')
            for a in(zb,zt-.06): seg(p,q,s0,s1,.045,a,a+.06,'frame')
        else: seg(p,q,s0,s1,.045,zb+.01,zt,mat)
        seg(p,q,k-.02,k+.02,.13,zb+.8,zb+1.3 if mat=='glass' else zb+.86,'steel'); 
    dyn('swing',draw,(*m,zb),rad,bb(p,q,s0,s1,.06,zb,zt),o=(*h,0),ang=(-1 if end else 1)*sgn*95)
def slide(p,q,s0,s1,zb,zt,mat,rad=2.0,grp='',t=.04,**kw):   # two panels that slide apart into the wall
    L=math.dist(p,q); u=((q[0]-p[0])/L,(q[1]-p[1])/L); m=(s0+s1)/2; c=(p[0]+u[0]*m,p[1]+u[1]*m,zb); w=m-s0
    for a,b,g in((s0,m-.003,-1),(m+.003,s1,1)):
        def draw(a=a,b=b):
            seg(p,q,a,b,t,zb+.01,zt,mat)
            if mat=='frost':
                for x,y in((a,a+.06),(b-.06,b)): seg(p,q,x,y,t+.02,zb+.01,zt,'steel')
                for z in(zb+.01,zt-.08): seg(p,q,a,b,t+.02,z,z+.08,'steel')
        dyn('slide',draw,c,rad,bb(p,q,a,b,t,zb,zt),d=(u[0]*g*(w-.04),u[1]*g*(w-.04),0),grp=grp,**kw)
def wall(p,q,z0,z1""")
r("            seg(p,q,a,b,t+.06,zt-.06,zt,c,False)\n","""            seg(p,q,a,b,t+.06,zt-.06,zt,c,False)
            how=o[5] if len(o)>5 else ('swing' if b-a<1.2 else '')
            lm={'door':'leafw','bdoor':'bdoor','steel':'leafg'}[k]
            if how=='swing': leaf(p,q,a+.06,b-.06,zb,zt-.06,lm)
            elif how=='double': m=(a+b)/2; leaf(p,q,a+.06,m-.004,zb,zt-.06,lm,0,rad=1.8); leaf(p,q,m+.004,b-.06,zb,zt-.06,lm,1,rad=1.8)
            elif how=='slide': slide(p,q,a+.05,b-.05,zb,zt-.06,'frost')
""")
r("        for d in(d0,d1): seg(p,q,d-.05,d+.05,.12,0,2.5,'frame',False)\n","        for d in(d0,d1): seg(p,q,d-.05,d+.05,.12,0,2.5,'frame',False)\n        m=(d0+d1)/2; leaf(p,q,d0+.05,m-.004,0,2.46,'glass',0,rad=1.9); leaf(p,q,m+.004,d1-.05,0,2.46,'glass',1,rad=1.9)\n")
r("(5.1-G,7-G,0,2.4,'steel')","(5.1-G,7-G,0,2.4,'steel','slide')"); r("(6.4-y,9-y,z,z+2.35,'steel')","(6.4-y,9-y,z,z+2.35,'steel','slide')")
r("(XM-.8-18.6,XM+.8-18.6,0,2.35,'door')","(XM-.8-18.6,XM+.8-18.6,0,2.35,'door','double')"); r("(sy(5.6),sy(7.4),0,2.3,'door')","(sy(5.6),sy(7.4),0,2.3,'door','double')")
r("        for a,b in((.85,1.395),(1.405,1.95)): seg((S0,Y0),(S1,Y0),a,b,.05,zdoor,zdoor+2.1,'steel')\n","        slide((S0,Y0),(S1,Y0),.85,1.95,zdoor,zdoor+2.1,'steel',grp=f'lift{[0,5.3,8.55,11.8].index(zdoor)}')\n        for a,b in((.79,.85),(1.95,2.01)): seg((S0,Y0),(S1,Y0),a,b,.19,zdoor,zdoor+2.16,'steelD',False)\n        seg((S0,Y0),(S1,Y0),.79,2.01,.19,zdoor+2.1,zdoor+2.16,'steelD',False)\n")
r("a+.6,a+1.4 if b>8 else a+1.5","0.8,a+1.4 if b>8 else 1.65")
r("'black' if k<3 else 'wall')","'mesh' if k<3 else ('circuit' if x>26 else 'wall'))")
r("prism(q,z-T-.012,z-T,'slab',False)","prism(q,z-T-.012,z-T,'slab' if k==1 or q[0][0]==C0 else 'dark',False)")
# cantine: stone wall, separate deck level so floor shading does not mix
r("wall((P[1],14),(xl,14),0,TOP,'stone',","wall((P[1],14),(xl,14),0,TOP,'slate',"); r("wall((P[1],14),(P[1],rf(P[1])),0,TOP,'stone')","wall((P[1],14),(P[1],rf(P[1])),0,TOP,'slate')")
r("prism([(gL(ed),ed),(P[1],ed),(P[1],rf(P[1])),BL],DK-.25,DK,'floor'); box(P[1],ed,10.6,14,DK-.25,DK,'floor')","LV='0 Deck'; prism([(gL(ed),ed),(P[1],ed),(P[1],rf(P[1])),BL],DK-.25,DK,'floor'); box(P[1],ed,10.6,14,DK-.25,DK,'floor'); prism([(gL(ed),ed),(P[1],ed),(P[1],rf(P[1])),BL],DK-.262,DK-.25,'dark',False); LV='0 Ground'")
r("prism([(pb,ed),(gR(ed),ed),(gR(20),rf(gR(20))),(pb,rf(pb))],DK-.25,DK,'carpet')","LV='0 Deck'; prism([(pb,ed),(gR(ed),ed),(gR(20),rf(gR(20))),(pb,rf(pb))],DK-.25,DK,'prayer'); LV='0 Ground'")
r("box(-45,-75,85,60,-.5,-.02,'plaza')","box(-170,-190,210,170,-.5,-.02,'plaza')")
# painted handrails
r("shaft(0,mid,0);","""def hrail(z0,z1):
    m=(z0+z1)/2; c='railY' if z0<5 else 'railB'
    for x,a,b in((C0+.13,(Y0,z0),(Y1,m)),(S0-.13,(Y0,z0),(Y1,m)),(C1-.13,(Y1,m),(Y0,z1)),(S1+.13,(Y1,m),(Y0,z1))): rod((x,a[0],a[1]+.95),(x,b[0],b[1]+.95),.024,c)
    rod((C0+.3,rf(XM)-.26,m+.95),(C1-.3,rf(XM)-.26,m+.95),.024,c)
def rod(p,q,r,mat,n=8):
    d=[b-a for a,b in zip(p,q)]; L=math.sqrt(sum(c*c for c in d)); d=[c/L for c in d]; h=(0,0,1) if abs(d[2])<.9 else (1,0,0)
    cr=lambda a,b:(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]); u=cr(d,h); l=math.sqrt(sum(c*c for c in u)); u=[c/l for c in u]; v=cr(d,u); vs=[]
    for e in(p,q): vs+=[tuple(e[i]+r*(math.cos(2*math.pi*k/n)*u[i]+math.sin(2*math.pi*k/n)*v[i]) for i in range(3)) for k in range(n)]
    add(vs,[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(k,n+k,n+(k+1)%n,(k+1)%n) for k in range(n)],mat)
hrail(0,mid); hrail(mid,Z[1]); hrail(Z[1],Z[2]); hrail(Z[2],Z[3])
shaft(0,mid,0);""")
r("import math, bpy, sys, os","import math, bpy, sys, os, json, random")
# white lining on the inside of the outer walls
r("def flight(p,q,w,za,zb,n","""def liner(p,q,z0,z1,ops,side,off=.158):
    global NOCOL
    L=math.dist(p,q); n=(-(q[1]-p[1])/L*off*side,(q[0]-p[0])/L*off*side); k=NOCOL; NOCOL=True; wall((p[0]+n[0],p[1]+n[1]),(q[0]+n[0],q[1]+n[1]),z0,z1,'wall',[(*o[:4],None) for o in ops],t=.014); NOCOL=k
def flight(p,q,w,za,zb,n""")
r("p,q=(xs[0],rf(xs[0])),(xs[1],rf(xs[1])); wall(p,q,z0,z1,mat,[(x0-xs[0],x1-xs[0],zb,zt,'glass') for x0,x1,zb,zt in wins],t=.3)","p,q=(xs[0],rf(xs[0])),(xs[1],rf(xs[1])); o=[(x0-xs[0],x1-xs[0],zb,zt,'glass') for x0,x1,zb,zt in wins]; wall(p,q,z0,z1,mat,o,t=.3); liner(p,q,z0,z1,o,-1)")
r("wall(CL,BL,0,TOP,'stone',t=.3)","wall(CL,BL,0,TOP,'stone',t=.3); liner(CL,BL,0,TOP,[],-1)")
r("wall(CR,BR,0,TOP,'stone',[(sy(5.6),sy(7.4),0,2.3,'door','double')],t=.3)","wall(CR,BR,0,TOP,'stone',[(sy(5.6),sy(7.4),0,2.3,'door','double')],t=.3); liner(CR,BR,0,TOP,[(sy(5.6),sy(7.4),0,2.3)],1)")
r("    wall(FL,FR,z-T,top,'stone',ops,t=.3)","    wall(FL,FR,z-T,top,'stone',ops,t=.3); liner(FL,FR,z,top,[(o[0],o[1],max(o[2],z),*o[3:]) for o in ops],1)")
r("wall(FL,BL,z-T,top,'stone',[(.5,2.9,z+.6,z+2.7,'glass')],t=.3)","wall(FL,BL,z-T,top,'stone',[(.5,2.9,z+.6,z+2.7,'glass')],t=.3); liner(FL,BL,z,top,[(.5,2.9,z+.6,z+2.7)],-1)")
r("wall(FR,BR,z-T,top,'stone',[(.5,2.9,z+.6,z+2.7,'glass')],t=.3)","wall(FR,BR,z-T,top,'stone',[(.5,2.9,z+.6,z+2.7,'glass')],t=.3); liner(FR,BR,z,top,[(.5,2.9,z+.6,z+2.7)],1)")
r("prism([CL,(P[0],G),(pa,G),(pa,rf(pa)),BL],-.02,0,'floor')","prism([CL,(P[0],G),(pa,G),(pa,rf(pa)),BL],-.02,0,'floorB')"); r("prism([(pb,G),(P[8],G),CR,BR,(pb,rf(pb))],-.02,0,'floor')","prism([(pb,G),(P[8],G),CR,BR,(pb,rf(pb))],-.02,0,'floorB')")
r("box(C0,11.3,C1,Y0,mid-.2,mid,'floor')","box(C0,11.3,C1,Y0,mid-.2,mid,'tile')"); r("m-.2,m,'floor')","m-.2,m,'tile')")
r("LV='4 Roof'; z=Z[4]; prism([FL,FR,BR,BL],z-T,z,'slab')","LV='4 Roof'; z=Z[4]; prism([FL,FR,BR,BL],z-T,z,'slab'); prism([FL,(C0,ff(C0)),(C0,rf(C0)),BL],z-T-.012,z-T,'dark',False)")
i=t.index("P=[0.0,"); t=t[:i]+open('mats.py').read()+t[i:]
a=t.index("MATS={'stone'"); b=t.index("M={}; UV={}"); t=t[:a]+t[b:]
open('full.py','w').write(t+open('furn.py').read()+open('export.py').read())
