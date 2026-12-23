# Where trees, towers and window boxes stand, in site metres. The 2D plan and the 3D model both read this.
import json,math,os
from geo import *
SEEN=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/trees_seen.json'))
def inside(p,P):
    x,y=p; c=False
    for (a,b),(d,e) in zip(P,P[1:]+P[:1]):
        if (b>y)!=(e>y) and x<(d-a)*(y-b)/(e-b)+a: c=not c
    return c
lerp=lambda p,q,t:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
ORCH=[[(-66,-12),(-20,-14),(-24,-34),(-62,-43)],[(-59,-60),(-16,-50),(-27,-145),(-39,-145)],[(110,-22),(148,-13),(166,-62),(104,-76)],[(98,-90),(167,-76),(177,-116),(84,-137)]]
PALM=[(43,19),(52,17),(60.5,15),(67,13),(45,31),(54,29),(62,27.5),(70.5,25.5)]+[(-40,38),(-32,36),(-22,34),(-13,32),(-4,30.5),(-41,53),(-34,50.5),(-26,48.5),(-19,46.5),(-10,44.5),(-2,43)]+[(60.3,-19.7),(69.7,-17.8),(76,-16),(85.4,-13.4),(94,-12.4),(110.5,-8.4),(70.3,-22),(37,-23),(37,-27),(29,-31.5),(23.3,-33)]
ORANGE=[M(3+i*5.4,-6.9-r*4.4) for i in range(8) for r in(0,1)]
fw=lambda y:12.1+(y+42.4)*(13.1/113.1); fe=lambda y:85.8+(y+25.9)*(36.8/120.1)
ORANGE+=[(fw(y)+o,y) for i in range(16) for y in[-47-6.8*i] for o in(3.2,7.6)]+[(fe(y)-o,y) for i in range(16) for y in[-36-6.8*i] for o in(5,9.5)]
GPALM=[(BEDL[i][0]-.6,BEDL[i][1]) for i in range(8) if KINDL[i]=='g']+[(BEDR[i][0]+.4,BEDR[i][1]) for i in range(9) if KINDR[i]=='g']+BEDP   # palms on the grass of the garden
COLUMN=[(45,-45.8),(44,-52.8),(42.3,-59.2),(38,-79.8),(35,-92.6),(31.2,-112.4),(29.5,-119.6),(34.8,-44),(34.6,-49),(33.5,-55.8),(31.6,-63.4),(26.6,-91),(24.6,-97.4),(20.4,-117.8)]   # round light columns, seen as small dots on the satellite
GLAMP=[(58.6,-46.8),(37.4,-48.4),(23.4,-55.6),(34.8,-60.6),(54.2,-59.4),(21.6,-69.8),(49.6,-73.6),(30.1,-83),(19.8,-97.2),(41.2,-101.6),(25.3,-106.2),(21.5,-124.4),(33.6,-126),(18.6,-138)]
hand=PALM+ORANGE
def ok(t):
    p=t[:2]
    if inside(p,PLAZA) or any(inside(p,o) for o in ORCH) or inside(p,DECK) and p[0]<72: return False
    if inside(p,[M(-2,3),M(43,3),M(43,-17),M(-2,-17)]) or any(math.dist(p,s)<13 for s in SILO): return False
    if any(inside(p,o) for o in OVENS): return False
    return all(math.dist(p,h)>3.4 for h in hand)
SHADE=[t for t in SEEN if ok(t)]
OR=[]
for P in ORCH:
    xs=[p[0] for p in P]; ys=[p[1] for p in P]; y=min(ys)
    while y<max(ys):
        x=min(xs)
        while x<max(xs):
            q=(x+.25*(y-min(ys))*.4,y+(x-min(xs))*.2)
            if inside(q,P): OR.append(q)
            x+=6
        y+=6
TW=[-65.5,-97.5,-130]; TE=[-52,-84,-115]
def strip(ends,tw,seq): # boxes sit between the towers: seq of 6 colours, north to south
    y=[(ends[0]*.45+tw[0]*.55)]+[tw[0]+(tw[1]-tw[0])*k for k in(.2,.78)]+[tw[1]+(tw[2]-tw[1])*k for k in(.2,.78)]+[(tw[2]*.5+ends[1]*.5)]
    return list(zip(y,seq))
BW=strip((-42,-155),TW,['orange','green','blue','orange','green','teal']); BE=strip((-26,-146),TE,['red','green','blue','orange','green','red'])
