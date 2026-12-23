# Site geometry in metres. x east, y north, origin at the OpenStreetMap point of the school. Ground positions.
U=(0.1187,0.9929); V=(-0.9929,0.1187); O=(12.24,-23.54)          # model frame of the main building placed on the site
def M(x,y): return (O[0]+x*U[0]+y*V[0], O[1]+x*U[1]+y*V[1])
MAIN=[M(*p) for p in((-1.01,-2.01),(42.03,-1.49),(45.17,20.07),(-6.55,19.73))]
WEST=[(12.1,-42.4),(-8,-47.4),(-22,-160),(-1,-155.5)]
EAST=[(85.8,-25.9),(107.4,-20.8),(71,-139.8),(49,-146)]
DECK=[(30,16),(113,-3.6),(26,-23.2),(27.5,-10)]
POOLN=[(32.5,12),(73,3.2),(73,-4.2),(32.5,4.6)]
POOLS=[(31.8,2),(70.5,-5.2),(69.8,-10.2),(29.6,-18.2)]
JETS=[(35.6,8.2),(44.5,6.3),(52.1,4.7),(60.9,2.8),(70.1,.8),(34.1,-1.3),(33.6,-4.9),(33,-8.5),(32.5,-12),(32,-15.6),(42.8,-2.9),(42.1,-6.4),(41.6,-10),(40.8,-13.6),(50.8,-4.3),(50.3,-8),(49.7,-11.5),(59.2,-6),(58.7,-9.5),(67.4,-7.6)]
PROM_S=[(-62,-43.5),(15,-26),(113,-3.6),(136,-1),(136,-9.5),(84,-23),(12.5,-40.2),(-60,-57)]
PROM_N=[(-86,50),(0,30),(30,17.5),(113,-2.5),(152,-9),(168,4),(150,12),(0,50),(-84,68)]
CROSS=[(-38,-168),(-66,-50),(-90,50),(-84,51),(-60,-50),(-32,-168)]
PLAZA=[(12.5,-40.2),(84,-23),(85.8,-25.9),(49,-146),(49,-147.5),(-1,-158.5),(-1,-155.5),(12.1,-42.4)]
GARDEN=[(23.2,-39.5),(65.9,-29.3),(28.3,-146.8),(10.3,-151.2)]   # the sunken part between the long buildings. two steps lead down to it on every side
STEPW=(1.25,.45,.45,.45); STEPH=.16                                 # how deep the middle step is on the north, east, south and west side, and how high each step is
DRAIN=[(12.4,-41.55),(80,-25.3)]     # the wide grate along the brick path
GRAVEL=[[(-1.2,-4.3),(42.3,-3.9),(42.3,-13.5),(-1.2,-13.5)],[(-19.3,-3.7),(-16.2,-11.9),(-129.6,-12.3),(-132.6,-4.1)],[(6.3,-71.7),(0.0,-54.8),(-123.1,-31.0),(-116.7,-49.5)]]   # model metres. fine gravel under the trees in front of 1337, and between the garden and the west and the east building
ZIG=[(54.4,-62.7),(20.8,-77.6),(20.6,-86),(45.8,-87.2),(43.4,-94.8),(16.4,-112.8),(15.3,-121),(29.3,-135.4)]
# planting beds from north to south. g is grass with a palm and small round plants, s is mixed shrubs with a young palm, h is a tall green hedge (owner's photo of the garden)
BEDL=[(31,-45.5),(29,-52),(28,-59.3),(27,-66),(26,-72.9),(24.5,-80.6),(23.4,-88.6),(22.3,-94)]; KINDL='ghggssgg'
BEDR=[(52,-43),(51,-49.7),(49.2,-56),(47,-63),(45.7,-70),(44,-77),(42.2,-83),(40.2,-89.9),(38,-96)]; KINDR='gshshgghg'
BEDP=[(21.5,-100.5),(20,-106.6),(19.6,-115),(18.6,-120.6),(16.6,-127.7),(15,-134.7),(36,-103.4),(34,-109.5),(32.2,-115.6),(30,-123),(28.4,-129.4),(26.8,-137.3)]   # small ones with one palm each
MEDIA=[[(-195,31.1),(-157.2,40.8),(-148.5,.5),(-177.7,-10.1),(-185.9,-12.1)],[(-132.1,-46.3),(-170.2,-50.8),(-178.8,-4.6),(-140.4,1.9)]]
MOAT=[(-206,71),(-137,55),(-117,-53),(-176,-68)]
AMPH=(-106,-120.2)
OVENS=[[(-42,82),(0,72),(-3,52),(-46,62)],[(3,70),(37,60),(34,42),(1,50)],[(80,50),(117,41),(113,24),(77,33)],[(123,39),(132,37),(129,21),(121,22)]]
SILO=[(56,59),(71,57)]
SHED=[(-42,184),(-36,130),(216,72),(216,130)]; HALL=[(-24,246),(61,232),(54,172),(-28,190)]
MOSQUE=[(5.4,-299.1),(-22.2,-295.6),(-17.9,-280.1),(7.7,-284.1)]
# the water channel down the middle of the garden. it starts near the brick path and runs almost to the far end. the zigzag path covers it, so there it makes bridges
RILL=[(41.85,-41.35),(20.95,-141.05)]; RILLW=4; RILLE=.2; ZIGW=2.2   # the middle line, the width of the water and of its stone edge, and the width of the path
def _rill():
    (ax,ay),(bx,by)=RILL; L=((bx-ax)**2+(by-ay)**2)**.5; dx,dy=(bx-ax)/L,(by-ay)/L; cuts=[]
    def cross(o,p,q,e):   # how far along the side at distance o it meets the edge of the path from p to q
        sx,sy=q[0]-p[0],q[1]-p[1]; l=(sx*sx+sy*sy)**.5; sx,sy=sx/l,sy/l; px,py=p[0]-sy*e-(ax-dy*o),p[1]+sx*e-(ay+dx*o); k=dx*sy-dy*sx
        return (px*sy-py*sx)/k,(px*dy-py*dx)/k,l
    for p,q in zip(ZIG,ZIG[1:]):
        t,u,l=cross(0,p,q,0)
        if 0<t<L and 0<u<l: cuts.append([sorted(cross(o,p,q,e)[0] for e in(-ZIGW/2-RILLE-.02,ZIGW/2+RILLE+.02)) for o in(-RILLW/2,RILLW/2)])
    cuts.sort(); at=lambda t,o:(ax+dx*t-dy*o,ay+dy*t+dx*o); ends=[(0,0)]+[(a[1],b[1]) for a,b in cuts]; stops=[(a[0],b[0]) for a,b in cuts]+[(L,L)]; W=[];J=[]
    for (a0,b0),(a1,b1) in zip(ends,stops):
        W.append([at(a0,-RILLW/2),at(a1,-RILLW/2),at(b1,RILLW/2),at(b0,RILLW/2)]); s,e=max(a0,b0)+.9,min(a1,b1)-.9; n=max(1,round((e-s)/4.1)); J+=[at(s+(e-s)*k/n,0) for k in range(n+1)]
    return W,J
RILLS,RILLJ=_rill()   # the pieces of water, and one small fountain about every 4 m
