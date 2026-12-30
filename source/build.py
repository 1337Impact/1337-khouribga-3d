import math, bpy, sys, os
OUT=sys.argv[-1]
P=[0.0,4.57,9.54,14.71,19.76,24.93,29.74,34.90,40.05]
FL,FR,BL,BR=(-1.01,-2.01),(42.03,-1.49),(-6.55,19.73),(45.17,20.07)
G=4.33; pa,pb=30.11,34.78; C0,C1=19.5,25.2; XM=22.35
Z=[0,5.3,8.55,11.8,15.05]; T=.3
lerp=lambda a,b,t:a+(b-a)*t
def on(p,q,x): return lerp(p[1],q[1],(x-p[0])/(q[0]-p[0]))
def sx(p,q,y): return lerp(p[0],q[0],(y-p[1])/(q[1]-p[1]))
CL,CR=(sx(FL,BL,4.78),4.78),(sx(FR,BR,4.10),4.10)   # end walls flush with the floors above, as in the photos
ff=lambda x:on(FL,FR,x); rf=lambda x:on(BL,BR,x)
eL=lambda y:sx(FL,BL,y); eR=lambda y:sx(FR,BR,y); gL=lambda y:sx(CL,BL,y); gR=lambda y:sx(CR,BR,y)
MATS={'stone':('d9c7a3',1),'wall':('f1efe9',1),'floor':('cfd2d0',1),'tile':('d8c8a6',1),'plaza':('b9a48c',1),'slab':('e9e8e4',1),'pillar':('c9b48c',1),'black':('2a2a2c',1),
'yellow':('f0b90b',1),'frame':('6b2f22',1),'glass':('a9d3e6',.22),'steel':('9aa0a5',1),'brick':('8a3d28',1),'blue':('2f7fb5',1),'green':('4f9f73',1),'wood':('c08a4a',1),'step':('c9b79a',1),
'louver':('c8b48f',1),'water':('2f86b5',.8),'carpet':('7d8794',1),'darkwall':('4b4b50',1),'bdoor':('2a4fb0',1)}
M={}; COL=[[],[]]; LV='0 Ground'
def add(vs,fs,mat):
    v,f=M.setdefault((LV,mat),([],[])); n=len(v); v+=vs; f+=[tuple(i+n for i in q) for q in fs]
def addc(vs,fs): v,f=COL; n=len(v); v+=vs; f+=[tuple(i+n for i in q) for q in fs]
def prism(poly,z0,z1,mat,col=True,top=None):   # convex footprint. top gives per corner heights for ramps
    a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(poly,poly[1:]+poly[:1]))
    idx=list(range(len(poly)))
    if a<0: idx.reverse()
    pl=[poly[i] for i in idx]; n=len(pl); tz=[top[i] for i in idx] if top else [z1]*n; bz=[t-(z1-z0) for t in tz] if top else [z0]*n
    vs=[(x,y,b) for (x,y),b in zip(pl,bz)]+[(x,y,t) for (x,y),t in zip(pl,tz)]
    fs=[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    if mat: add(vs,fs,mat)
    if col: addc(vs,fs)
def box(x0,y0,x1,y1,z0,z1,mat,col=True): prism([(x0,y0),(x1,y0),(x1,y1),(x0,y1)],z0,z1,mat,col)
def seg(p,q,s0,s1,t,z0,z1,mat,col=True,off=0):
    L=math.dist(p,q); u=((q[0]-p[0])/L,(q[1]-p[1])/L); n=(-u[1],u[0]); a,b=off-t/2,off+t/2
    prism([(p[0]+u[0]*s+n[0]*o,p[1]+u[1]*s+n[1]*o) for s,o in((s0,a),(s1,a),(s1,b),(s0,b))],z0,z1,mat,col)
def pane(p,q,s0,s1,z0,z1,mull=1.5,trans=(),fr='frame'):
    seg(p,q,s0,s1,.03,z0,z1,'glass'); k=max(1,round((s1-s0)/mull))
    for i in range(k+1): s=lerp(s0+.03,s1-.03,i/k); seg(p,q,s-.03,s+.03,.08,z0,z1,fr,False)
    for z in (z0+.03,z1-.03,*trans): seg(p,q,s0,s1,.08,z-.03,z+.03,fr,False)
def wall(p,q,z0,z1,mat='wall',ops=(),t=.15,fr='frame'):   # ops: (s0,s1,zb,zt,kind)
    L=math.dist(p,q); s=0
    for o in sorted(ops):
        a,b,zb,zt,k=o[:5]
        if a>s+1e-3: seg(p,q,s,a,t,z0,z1,mat)
        if zb>z0+1e-3: seg(p,q,a,b,t,z0,zb,mat)
        if zt<z1-1e-3: seg(p,q,a,b,t,zt,z1,mat)
        if k=='glass': pane(p,q,a,b,zb,zt,fr=fr)
        elif k in('door','bdoor','steel'):     # open doorway with a coloured frame
            c={'door':'frame','bdoor':'bdoor','steel':'steel'}[k]
            for d in((a,a+.06),(b-.06,b)): seg(p,q,*d,t+.06,zb,zt,c,False)
            seg(p,q,a,b,t+.06,zt-.06,zt,c,False)
        elif k=='shut': seg(p,q,a,b,.06,zb,zt,'darkwall'); 
        s=b
    if s<L-1e-3: seg(p,q,s,L,t,z0,z1,mat)
def flight(p,q,w,za,zb,n,mat='step'):
    L=math.dist(p,q); r=L/n; h=(zb-za)/n; u=((q[0]-p[0])/L,(q[1]-p[1])/L); m=(-u[1]*w/2,u[0]*w/2)
    for i in range(n):
        a,b=i*r,(i+1)*r; pt=[(p[0]+u[0]*s+m[0]*k,p[1]+u[1]*s+m[1]*k) for s,k in((a,-1),(b,-1),(b,1),(a,1))]
        z=za+(i+1)*h; prism(pt,max(za,z-h-.12) if i else za,z,mat,False)
    a,b=-r,(n-1)*r; pt=[(p[0]+u[0]*s+m[0]*k,p[1]+u[1]*s+m[1]*k) for s,k in((a,-1),(b,-1),(b,1),(a,1))]
    prism(pt,0,.12,None,True,[za,zb,zb,za]); pt=[(p[0]+u[0]*s+m[0]*k,p[1]+u[1]*s+m[1]*k) for s,k in((b,-1),(L,-1),(L,1),(b,1))]; prism(pt,zb-.12,zb,None)
def rail(p,q,z,h=1.0,mat='black'):
    L=math.dist(p,q); k=max(1,round(L/1.3))
    for i in range(k+1): s=lerp(.02,L-.02,i/k); seg(p,q,s-.02,s+.02,.04,z,z+h,mat,False)
    for a in(.25,.5,.75,1): seg(p,q,0,L,.035,z+h*a-.035,z+h*a,mat,False)
    seg(p,q,0,L,.05,z,z+h,None)
def cyl(x,y,r,z0,z1,mat,n=20): prism([(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n)) for i in range(n)],z0,z1,mat)
def pillar(x,y,z0,z1,mat='pillar',r=.375): box(x-r,y-r,x+r,y+r,z0,z1,mat)

# ---------------------------------------------------------------- arcade under the front of the building. everything further out is in outside.py
LV='0 Arcade'
prism([FL,FR,CR,(P[8],G),(P[0],G),CL],-.02,0,'tile')
for x in P: pillar(x,0,0,5.0); pillar(x,4.1,0,5.0)
# ---------------------------------------------------------------- ground floor
LV='0 Ground'; TOP=Z[1]-T
prism([CL,(P[0],G),(P[3],G),(P[3],rf(P[3])),BL],-.02,0,'floor'); [box(*a,-.02,0,'floorB') for a in((P[3],G,pa,14.6),(P[3],14.6,C0,rf(P[3])),(C1,14.6,pa,rf(P[3])),(C0,14.6,20.95,15.8))]; prism([(P[3],rf(P[3])),(pa,rf(P[3])),(pa,rf(pa))],-.02,0,'floorB'); prism([(pa,G),(pb,G),(pb,rf(pb)),(pa,rf(pa))],-.02,0,'tile'); prism([(pb,G),(P[8],G),CR,BR,(pb,rf(pb))],-.02,0,'floor')
def glazing(a,b,door=None):
    p,q=(a,G),(b,G); L=b-a
    if door:
        d0,d1=door[0]-a,door[1]-a
        if d0>.1: pane(p,q,0,d0,0,2.5)
        if L-d1>.1: pane(p,q,d1,L,0,2.5)
        for d in(d0,d1): seg(p,q,d-.05,d+.05,.12,0,2.5,'frame',False)
    else: pane(p,q,0,L,0,2.5)
    seg(p,q,0,L,.12,2.5,3.05,'frame'); pane(p,q,0,L,3.05,TOP)
doors={0:(P[0]+1.7,P[0]+3.3),1:(P[1]+1.7,P[1]+3.3),2:(P[2]+1.7,P[2]+3.3),4:(XM-1,XM+1),7:(38.1,39.6)}
for i in range(8):
    if i!=6: glazing(P[i]+.375,P[i+1]-.375,doors.get(i))
wall(CL,(P[0]-.375,G),0,TOP,'stone',t=.3); wall((P[8]+.375,G),CR,0,TOP,'stone',t=.3)
wall(CL,BL,0,TOP,'stone',t=.3)
def Rw(xs,z0,z1,mat,wins,a=BL,b=BR):   # rear wall between x positions, wins (x0,x1,zb,zt)
    p,q=(xs[0],rf(xs[0])),(xs[1],rf(xs[1])); wall(p,q,z0,z1,mat,[(x0-xs[0],x1-xs[0],zb,zt,'glass') for x0,x1,zb,zt in wins],t=.3)
def two(p,q,z0,zm,z1,ops0,ops1,mat): wall(p,q,z0,zm,mat,ops0,t=.3); wall(p,q,zm,z1,mat,ops1,t=.3)
wins=[(-4.4,-2.0),(-1.2,1.0),(2.2,4.2)]
Rw((BL[0],C0),0,2.6,'stone',[(a,b,.15,2.35) for a,b in wins]); Rw((BL[0],C0),2.6,TOP,'stone',[(a,b,3.4,4.7) for a,b in wins+[(7.6,10.0),(11.4,13.8)]])
Rw((C0,C1),0,TOP,'stone',[(XM-.45,XM+.45,2.45,3.2)]) ; Rw((C1,pa),0,TOP,'stone',[]); Rw((pb,BR[0]),0,TOP,'stone',[(36,38,3.6,4.6),(40,42,3.6,4.6)])
L=math.dist(CR,BR); sy=lambda y:(y-CR[1])/(BR[1]-CR[1])*L
wall(CR,BR,0,TOP,'stone',[(sy(5.6),sy(7.4),0,2.3,'door')],t=.3)
# entrance hall
xl=P[3]; wall((xl,G),(xl,rf(xl)),0,TOP,'wall',[(5.1-G,7-G,0,2.4,'steel')])
wall((18.6,11.2),(pa,11.2),0,TOP,'wall',[(XM-.8-18.6,XM+.8-18.6,0,2.35,'door')])
wall((xl,11.2),(17.2,11.2),0,2.9); wall((18.6,11.2),(18.6,16),0,TOP); wall((xl,16),(18.6,16),0,TOP); box(xl,11.2,18.6,16,2.9,3.0,'wall')
x=14.95
while x<17.35: box(x,9.9,x+.06,10.05,0,3.0,'wood'); x+=.16
box(14.9,9.9,17.4,10.05,3.0,3.08,'wood')
# dark room and passage
wall((pa,11.2),(pa,rf(pa)),0,TOP,'wall',[(17.4-11.2,18.8-11.2,0,2.3,'shut')]); 
for z0,z1 in((0,2.5),(3.05,TOP)): pane((pa,G+.4),(pa,11.2),0,6.45,z0,z1); pane((pb,G+.4),(pb,rf(pb)),0,rf(pb)-G-.4,z0,z1)
seg((pa,G),(pa,11.2),.4,6.87,.12,2.5,3.05,'frame'); seg((pb,G),(pb,rf(pb)),.4,rf(pb)-G,.12,2.5,3.05,'frame')
# cantine
DK=2.75; ed=12.7
KD=DK-.25; DR=P[1]+2.0; DO=10.0
wall((P[1],14),(xl,14),0,KD,'slate',[(8.1,9.1,0,2.1,'door')]); wall((P[1],14),(DO,14),DK,TOP,'slate',[(.55,1.45,DK,DK+2.05,'shut')]); wall((P[1],14),(P[1],rf(P[1])),0,KD,'slate'); wall((P[1],14),(P[1],rf(P[1])),DK,TOP,'slate'); wall((DR,14.08),(DR,rf(DR)),DK,TOP)
LV='0 Deck'; prism([(gL(ed),ed),(P[1],ed),(P[1],rf(P[1])),BL],KD,DK,'floor'); box(P[1],ed,xl,14,KD,DK,'floor'); prism([(P[1],14),(xl,14),(xl,rf(xl)),(P[1],rf(P[1]))],KD,DK,'floor'); prism([(gL(ed),ed),(P[1],ed),(P[1],rf(P[1])),BL],KD-.012,KD,'dark',False); LV='0 Ground'
cyl(P[0],13.3,.4,0,TOP,'yellow',32); cyl(P[1],13.3,.36,0,KD,'white',32)
cx,cy,R=-2.6,11.5,1.2; NS=14; A=240; S=-30
rail((gL(ed)+.15,ed),(cx-.75,ed),DK); rail((cx+.75,ed),(11.2,ed),DK); rail((12.3,ed),(xl-.08,ed),DK)
# straight stairs with the slatted side, as in the photos
sa,sb=7.0,11.2; flight((sa,12.1),(sb,12.1),1.1,0,DK,15,'osb'); box(sb,11.5,12.3,ed,DK-.1,DK,'osb'); rail((sb,11.5),(12.3,11.5),DK); rail((12.3,11.5),(12.3,ed),DK)
for y in(11.51,12.69):
    prism([(sa,y-.02),(sb,y-.02),(sb,y+.02),(sa,y+.02)],0,.3,'black',False,[.12,DK+.02,DK+.02,.12]); prism([(sa,y-.02),(sb,y-.02),(sb,y+.02),(sa,y+.02)],0,1.1,None,True,[1.1,DK+1.1,DK+1.1,1.1])
    prism([(sa,y-.025),(sb,y-.025),(sb,y+.025),(sa,y+.025)],0,.05,'black',False,[1.0,DK+1.0,DK+1.0,1.0]) if y>12 else None
for i in range(5): x=sa+.05+i*1.03; box(x-.03,11.44,x+.03,11.5,0,min(TOP,DK*(x-sa)/(sb-sa)+2.0),'black')
z=.35; i=0
while z<4.7:
    a=max(sa,sa+(sb-sa)*(z-1.9)/DK); b=min(sb,sa+(sb-sa)*(z+.05)/DK)
    if b-a>.3: box(a-.1,11.40,b+.05,11.44,z,z+.075,'black' if i%3==2 else 'osb',False)
    z+=.21; i+=1
cyl(cx,cy,.08,0,DK+1,'black',12)
pol=lambda r,a:(cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a)))
for i in range(NS):
    a0,a1=S-A*i/NS,S-A*(i+1)/NS; z=(i+1)*DK/NS
    prism([pol(.07,a0),pol(R,a0),pol(R,(a0+a1)/2),pol(R,a1),pol(.07,a1)],z-.05,z,'wood',False)
    box(*[c-.015 for c in pol(R-.02,a0)],*[c+.015 for c in pol(R-.02,a0)],z,z+.95,'black',False)
prism([pol(.07,92),pol(R+.12,92),pol(R+.12,70),pol(R+.05,50),pol(.07,50)],DK-.05,DK,'wood'); rail(pol(.1,50),pol(R+.05,50),DK)
K=60
for i in range(K):
    a0,a1=S-A*i/K,S-A*(i+1)/K; z0,z1=(i/K)*DK+.06,((i+1)/K)*DK+.02
    prism([pol(.07,a0),pol(R,a0),pol(R,a1),pol(.07,a1)],0,.05,None,True,[z0,z0,z1,z1])
    if 4<i<K-7:
        prism([pol(R-.01,a0),pol(R+.02,a0),pol(R+.02,a1),pol(R-.01,a1)],0,.98,None,True,[z0+1,z0+1,z1+1,z1+1])
    if i>3: prism([pol(R-.04,a0),pol(R,a0),pol(R,a1),pol(R-.04,a1)],0,.04,'black',False,[z0+.95,z0+.95,z1+.95,z1+.95])
# nurse room, prayer deck and stairs
wall((gR(5.2)-1.5,5.2),(gR(5.2)-.1,5.2),0,TOP); wall((gR(5.2)-1.5,5.2),(gR(ed)-1.5,ed),0,TOP)
flight((gR(7.9)-.8,7.9),(gR(ed)-.8,ed),1.25,0,DK,15)
prism([(pb,ed),(gR(ed),ed),(gR(20),rf(gR(20))),(pb,rf(pb))],DK-.25,DK,'carpet'); wall((pb+.1,ed),(gR(ed)-1.5,ed),DK,TOP)
wall((gR(ed)-1.5,ed+.25),(gR(ed)-.1,ed+.25),0,DK-.25)
pillar(P[7]+.5,13.3,0,TOP); pillar(P[8],13.3,0,TOP)

# ---------------------------------------------------------------- stair and elevator core, full height
LV='0 Core'; Y0=14.6; Y1=17.3; S0,S1=20.95,23.75; mid=2.65
for x in(C0,C1): wall((x,11.2),(x,rf(x)),0,TOP)
box(C0,11.3,C1,Y0,mid-.2,mid,'floor')
def shaft(z0,z1,zdoor):
    wall((S0,Y0),(S1,Y0),z0,z1,'wall',[(.85,1.95,zdoor,zdoor+2.1,None)] if zdoor is not None else [])
    if zdoor is not None:
        for a,b in((.85,1.395),(1.405,1.95)): seg((S0,Y0),(S1,Y0),a,b,.05,zdoor,zdoor+2.1,'steel')
    wall((S0,Y0),(S0,Y1),z0,z1); wall((S1,Y0),(S1,Y1),z0,z1); wall((S0,Y1),(S1,Y1),z0,z1)
def turn(z0,z1,n):
    m=(z0+z1)/2; flight(((C0+S0)/2,Y0),((C0+S0)/2,Y1),S0-C0-.15,z0,m,n); box(C0,Y1,C1,rf(XM)-.1,m-.2,m,'floor'); flight(((C1+S1)/2,Y1),((C1+S1)/2,Y0),C1-S1-.15,m,z1,n)
wall((S1+.075,Y0),(C1-.075,Y0),0,mid-.2,'wall',[(.1,1.2,0,2.12,'door','')])   # the stairs down to the parking
shaft(0,mid,0); shaft(mid,Z[1],None); turn(0,mid,8); turn(mid,Z[1],8)
for k in(1,2,3):
    LV=f'{k} Core'; shaft(Z[k],Z[k+1]-(T if k==3 else 0),Z[k])
    turn(Z[k],Z[k+1],9)
hrail(Z[3],Z[4]); rail((C0+.1,Y0),(S0-.08,Y0),Z[4])   # the last flight reaches the roof

# ---------------------------------------------------------------- upper floors
W={1:[(.25,19.2),(25.4,29.7),(34.8,40.8)],2:[(.4,9.2),(14.0,19.2),(25.4,29.6),(34.8,40.7)],3:[(.4,9.2),(14.0,19.2),(25.4,40.6)]}
WX=(27.1,28.6); WZ=(.28,2.44); FW=12.525   # meeting room windows: from x to x, from height to height. FW is where the screen wall ends
BX={1:[(31.81,'green')],2:[(11.37,'blue'),(31.81,'green')],3:[(11.37,'blue')]}
for k in(1,2,3):
    LV=f'{k} Floor'; z=Z[k]; top=Z[k+1]-T; fl={1:'floor',2:'floor',3:'floor'}[k]
    for q in([FL,(C0,ff(C0)),(C0,rf(C0)),BL],[(C0,ff(C0)),(C1,ff(C1)),(C1,Y0),(C0,Y0)],[(C1,ff(C1)),FR,BR,(C1,rf(C1))]): prism(q,z-T-.012,z-T,'slab',False)
    prism([FL,(C0,ff(C0)),(C0,rf(C0)),BL],z-T,z,'carpet' if k==3 else 'terrazzo'); prism([(C0,ff(C0)),(C1,ff(C1)),(C1,Y0),(C0,Y0)],z-T,z,'tile'); prism([(C1,ff(C1)),FR,BR,(C1,rf(C1))],z-T,z,fl)
    # outside walls
    LV=f'{k} Facade'; ops=[(a-FL[0],b-FL[0],z+.6,z+2.7,'glass') for a,b in W[k]]+[(19.95-FL[0],20.55-FL[0],z+1.5,z+2.1,'glass'),(24.1-FL[0],24.7-FL[0],z+1.5,z+2.1,'glass')]
    for c,m in BX[k]:
        h=2.05; ops.append((c-1.9-FL[0],c+1.9-FL[0],z,top,None)); y=ff(c); tri=[(c-h,y),(c+h,y),(c,y-h)]
        prism(tri,z-T,z,fl); prism(tri,top,top+T,m)
        for p,q in((tri[0],tri[2]),(tri[2],tri[1])): wall(p,q,z-T,top+T,m,[(1.0,1.9,z+.7,z+2.5,'glass')],t=.12)
    wall(FL,FR,z-T,top,'stone',ops,t=.3)
    L=math.dist(FL,BL); wall(FL,BL,z-T,top,'stone',[(.5,2.9,z+.6,z+2.7,'glass')],t=.3)
    L=math.dist(FR,BR); ww=[(.5,2.9,z+.6,z+2.7,'glass')]+([(L-2.25,L-.45,z+.6,z+2.7,'glass')] if k==2 else []); wall(FR,BR,z-T,top,'stone',ww,t=.3)   # floor 2 has a second window, in the rear corner of the playground
    rw=[]
    for a,b in((BL[0]+.6,C0),(C1,BR[0]-.3)):
        n=int((b-a)/2.45)
        for i in range(n): c=a+(b-a)*(i+.5)/n; rw.append((c-.65,c+.65,z+.8,z+2.6))
    Rw((BL[0],C0),z-T,top,'stone',[w for w in rw if w[1]<C0]); Rw((C1,BR[0]),z-T,top,'stone',[w for w in rw if w[0]>C1]); Rw((C0,C1),z-T,top,'stone',[(XM-.45,XM+.45,z+2.0,z+2.7)] if k<3 else [])
    # landing between the two halves
    LV=f'{k} Core'; TW=4.5
    for x in(C0,C1): y=ff(x); wall((x,y),(x,rf(x)),z,top,'wall',[(6.4-y,9-y,z,z+2.35,'steel')])
    wall((C0,TW),(C1,TW),z,top,'wall',[(.4,1.3,z,z+2.1,'steel'),(4.4,5.3,z,z+2.1,'steel')]); wall((XM,ff(XM)),(XM,TW),z,top)   # two toilet rooms, back to back
    wall((C0,12),(C1,12),z,top,'wall',[(1.9,3.8,z,z+2.25,'steel')])
    LV=f'{k} Rooms'
    for x in P:
        for y in(0,4.1,13.3):
            if 18<x<26: continue
            if k<3 and x==0 and y==4.1 and 0: continue
            pillar(x,y,z,top,'black' if k<3 else 'wall')
    # rooms next to the landing on the right half
    F=ff(28)
    for a,b in((F,5.0),(10.4,15.6)) if k<3 else ():   # floor 3 is one open events area
        m=(a+b)/2; m=1.8 if b<8 else m
        g=lambda p,q,o=():(pane(p,q,0,math.dist(p,q),z,top,1.5) if 0 else wall(p,q,z,top,'wall',o))
        ds=[(m+.6,m+1.5),(a+.5 if b>8 else a+.6,a+1.4 if b>8 else a+1.5)] if k<3 else [(m+.6,m+1.5)]
        if k<3:
            wall((30.4,a),(30.4,b),z,top,'wall',[(d0-a,d1-a,z,z+2.1,'bdoor') for d0,d1 in ds]+([(3.0-.0,3.5,z+.9,z+2.1,'glass')] if 0 else [])); wall((C1,m),(30.4,m),z,top)
            wall((C1,b if b<8 else a),(30.4,b if b<8 else a),z,top,'wall',[(WX[0]-C1,WX[1]-C1,z+WZ[0],z+WZ[1],'glass')])   # a window from the passage into the meeting room
        if b>8: wall((C1,b),(30.4,b),z,top); wall((30.4,b),(30.4,rf(30.4)-.1),z,top,'wall',[(.5,1.4,z,z+2.1,'bdoor')])   # the last meeting room, against the rear wall
    if k<3:
        w0=1.0; ws=11.7; wall((eL(4.7)+.1,4.7),(w0,4.7),z,top); wall((w0,4.7),(w0,ws),z,top); x0=eL(ws)+.1; wall((x0,ws),(w0,ws),z,top,'wall',[(-.55-x0,.45-x0,z,z+2.1,'steel','manual')])
        # the wall with the screens closes off a room behind it. its door stays locked
        box(40.4,5.2,40.7,FW,z,top,'wall'); wall((40.7,5.275),(eR(5.275)-.1,5.275),z,top); y=FW-.075; wall((40.7,y),(eR(y)-.1,y),z,top,'wall',[(1.1,2.1,z,z+2.1,'steel','locked')])
    else:
        x1=C0-5.6; wall((3.6,5.2),(x1,5.2),z,top); wall((3.6,12.4),(x1,12.4),z,top); wall((3.6,5.2),(3.6,12.4),z,top)
        wall((x1,5.2),(x1,12.4),z,top,'wall',[(3.2,4.2,z,z+2.1,'bdoor')])
        p,q=(x1,12.4),(C0,12.4); pane(p,q,0,2.2,z,top); pane(p,q,3.4,5.6,z,top); pane(p,q,2.2,3.4,z+2.2,top,1.2)
        wall((2.6,2),(x1,2),z,top,'wall',[(3.6,4.5,z,z+2.1,'bdoor'),(7.4,8.3,z,z+2.1,'door')])
        for x in(2.6,8.2,x1): wall((x,ff(x)),(x,2),z,top)
        box(-1.6,13.2,-1.3,19,z,top,'blue'); box(40.2,3.2,40.45,12.6,z,top,'wall')
LV='4 Roof'; z=Z[4]; RT=z+2.7; FY=11.9; RIM=z+.95   # RIM: top of the wall around the roof, low enough to look over. the louvres in outside.py stop there too. the slab leaves a hole for the stairs. a small room with a door covers them
for q in([FL,FR,(eR(Y0),Y0),(eL(Y0),Y0)],[(eL(Y0),Y0),(C0,Y0),(C0,rf(C0)),BL],[(C1,Y0),(eR(Y0),Y0),BR,(C1,rf(C1))]): prism(q,z-T,z,'slab'); prism(q,z,z+.004,'roofc',False)
prism([FL,(C0,ff(C0)),(C0,rf(C0)),BL],z-T-.012,z-T,'dark',False)
wall((C0,FY),(C1,FY),z,RT,'wall',[(2.35,3.35,z,z+2.1,'steel')])
for x in(C0,C1): L=math.dist((x,FY),(x,rf(x))); wall((x,FY),(x,rf(x)),z-T,RT,'wall',[(3.9,5.0,z+1.2,z+2.0,'glass')])
a,b=(C0,rf(C0)),(C1,rf(C1)); wall(a,b,RIM,RT,'stone',t=.3); liner(a,b,z-T,RT,[],-1); shaft(z-T,RT,None)
prism([(C0-.25,FY-.25),(C1+.25,FY-.25),(C1+.25,rf(C1)+.15),(C0-.25,rf(C0)+.15)],RT,RT+.18,'slab')
for p,q in((FL,FR),(FR,BR),(BR,BL),(BL,FL)): wall(p,q,z-T,RIM-.07,'stone',t=.3); L=math.dist(p,q); seg(p,q,0,L,.3,RIM,z+3,None)   # nobody can jump over the edge
def ring(o): return [(FL[0]-o,FL[1]-o),(FR[0]+o,FR[1]-o),(BR[0]+o,BR[1]+o),(BL[0]-o,BL[1]+o)]
O_,I_=ring(.2),ring(-.2)
for i in range(4): j=(i+1)%4; prism([O_[i],O_[j],I_[j],I_[i]],RIM-.07,RIM,'cream')   # the pale stones on top

# ---------------------------------------------------------------- to Blender
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.unit_settings.system='METRIC'
lin=lambda c:((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4)
bm={}
for n,(h,a) in MATS.items():
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; c=[lin(int(h[i:i+2],16)/255) for i in(0,2,4)]
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=.1 if a<1 else .8; b.inputs['Alpha'].default_value=a; m.diffuse_color=(*c,a); m.use_backface_culling=False
    if a<1: m.surface_render_method='BLENDED'
    if n in('steel',): b.inputs['Metallic'].default_value=.6; b.inputs['Roughness'].default_value=.4
    bm[n]=m
cols={}
def obj(name,v,f,coll,mat=None):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.validate(); 
    if mat: me.materials.append(mat)
    o=bpy.data.objects.new(name,me); c=cols.get(coll)
    if not c: c=cols[coll]=bpy.data.collections.new(coll); sc.collection.children.link(c)
    c.objects.link(o); return o
tri=0
for (lv,mat),(v,f) in sorted(M.items()): obj(f'{lv} {mat}',v,f,lv,bm[mat]); tri+=sum(len(q)-2 for q in f)
co=obj('COLLIDER',COL[0],COL[1],'Collider')
print('triangles',tri,'collider',sum(len(q)-2 for q in COL[1]),'objects',len(M))
bpy.ops.export_scene.gltf(filepath=OUT+'.glb',export_format='GLB',export_yup=True,export_apply=False,export_animations=False)
co.hide_render=True; co.hide_viewport=True
s=bpy.data.lights.new('Sun','SUN'); s.energy=3.5; s.angle=.02; so=bpy.data.objects.new('Sun',s); so.rotation_euler=(math.radians(50),0,math.radians(-28)); sc.collection.objects.link(so)
w=bpy.data.worlds.new('Sky'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.72,.95,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
cam=bpy.data.cameras.new('Front'); cam.lens=28; ca=bpy.data.objects.new('Front',cam); ca.location=(4,-48,9); ca.rotation_euler=(math.radians(88),0,math.radians(-20)); sc.collection.objects.link(ca); sc.camera=ca
bpy.ops.wm.save_as_mainfile(filepath=OUT+'.blend',compress=True)
