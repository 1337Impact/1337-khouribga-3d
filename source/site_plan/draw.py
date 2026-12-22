# Draws plan/site_plan_draft1.html. Run: python3 draw.py. Shapes live in geo.py, in metres, x east and y north.
import json,math,os
from geo import *
H=os.path.dirname(os.path.abspath(__file__)); SEEN=json.load(open(H+'/trees_seen.json')); ROADS=json.load(open(H+'/roads.json'))
def inside(p,P):
    x,y=p; c=False
    for (a,b),(d,e) in zip(P,P[1:]+P[:1]):
        if (b>y)!=(e>y) and x<(d-a)*(y-b)/(e-b)+a: c=not c
    return c
lerp=lambda p,q,t:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
ORCH=[[(-66,-12),(-20,-14),(-24,-34),(-62,-43)],[(-59,-60),(-16,-50),(-27,-145),(-39,-145)],[(110,-22),(148,-13),(166,-62),(104,-76)],[(98,-90),(167,-76),(177,-116),(84,-137)]]
PALM=[(43,19),(52,17),(60.5,15),(67,13),(45,31),(54,29),(62,27.5),(70.5,25.5)]+[(-40,38),(-32,36),(-22,34),(-13,32),(-4,30.5),(-41,53),(-34,50.5),(-26,48.5),(-19,46.5),(-10,44.5),(-2,43)]+[(60.3,-19.7),(69.7,-17.8),(76,-16),(85.4,-13.4),(94,-12.4),(110.5,-8.4),(70.3,-22),(37,-23),(37,-27),(29,-31.5),(23.3,-33)]
ORANGE=[M(3+i*5.4,-8.6-r*4.2) for i in range(8) for r in(0,1)]
fw=lambda y:12.1+(y+42.4)*(13.1/113.1); fe=lambda y:85.8+(y+25.9)*(36.8/120.1)
ORANGE+=[(fw(y)+o,y) for i in range(16) for y in[-47-6.8*i] for o in(3.2,7.6)]+[(fe(y)-o,y) for i in range(16) for y in[-36-6.8*i] for o in(5,9.5)]
ORANGE+=[(21,-101),(20,-107),(19,-114),(18,-122),(17,-128),(15,-135),(22,-94),(38,-97),(36,-103),(34,-110),(32,-117),(30,-124),(28,-130),(26,-138)]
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
C={'teal':'#1f86a3','green':'#4f9f73','orange':'#d9793f','blue':'#4f9fc4','red':'#c9422e','rust':'#8f4326'}
TW=[-65.5,-97.5,-130]; TE=[-52,-84,-115]
def strip(ends,tw,seq): # boxes sit between the towers: seq of 6 colours, north to south
    y=[(ends[0]*.45+tw[0]*.55)]+[tw[0]+(tw[1]-tw[0])*k for k in(.2,.78)]+[tw[1]+(tw[2]-tw[1])*k for k in(.2,.78)]+[(tw[2]*.5+ends[1]*.5)]
    return list(zip(y,seq))
BW=strip((-42,-155),TW,['orange','green','blue','orange','green','teal']); BE=strip((-26,-146),TE,['red','green','blue','orange','green','red'])
class S:
    def __init__(s,x0,y0,x1,y1,k): s.x0,s.y1,s.k=x0,y1,k; s.w,s.h=(x1-x0)*k,(y1-y0)*k; s.o=[]
    def q(s,p): return (p[0]-s.x0)*s.k,(s.y1-p[1])*s.k
    def poly(s,P,fill,stroke='none',w=1,dash='',op=1): s.o.append('<polygon points="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-dasharray="%s" opacity="%s"/>'%(' '.join('%.1f,%.1f'%s.q(p) for p in P),fill,stroke,w,dash,op))
    def line(s,P,c,w,dash='',px=False): s.o.append('<polyline points="%s" fill="none" stroke="%s" stroke-width="%.1f" stroke-dasharray="%s" stroke-linejoin="round" stroke-linecap="round"/>'%(' '.join('%.1f,%.1f'%s.q(p) for p in P),c,w if px else w*s.k,dash))
    def circ(s,p,r,f,st='none',w=1,op=1): a=s.q(p); s.o.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" stroke="%s" stroke-width="%s" opacity="%s"/>'%(*a,r*s.k,f,st,w,op))
    def t(s,p,x,c='',rot=0,fs=14,anchor='middle',fill=''):
        a=s.q(p); L=x.split('|')
        s.o.append('<text x="%.1f" y="%.1f" class="%s" style="font-size:%spx;text-anchor:%s;%s" transform="rotate(%s %.1f %.1f)">%s</text>'%(a[0],a[1]-(len(L)-1)*fs*.6,c,fs,anchor,'fill:'+fill if fill else '',rot,*a,''.join('<tspan x="%.1f" dy="%s">%s</tspan>'%(a[0],0 if i==0 else fs*1.2,l) for i,l in enumerate(L))))
    def dim(s,p,q,x,off=0,fs=13):
        a=s.q(p); b=s.q(q); s.o.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#222" stroke-width="1.3" marker-start="url(#a)" marker-end="url(#a)"/>'%(*a,*b)); m=lerp(p,q,.5); r=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])); r=r-180 if r>90 else r+180 if r<=-90 else r; a=s.q(m); n=(math.sin(math.radians(r))*(6+off),-math.cos(math.radians(r))*(6+off))
        s.o.append('<text x="%.1f" y="%.1f" style="font-size:%spx;text-anchor:middle;font-weight:600;paint-order:stroke;stroke:#fff;stroke-width:4px" transform="rotate(%.1f %.1f %.1f)">%s</text>'%(a[0]+n[0],a[1]+n[1],fs,r,a[0]+n[0],a[1]+n[1],x))
    def north(s,x,y): s.o.append('<g transform="translate(%s %s)"><path d="M0 -24L9 8L0 2L-9 8Z" fill="#1c1c1a"/><text y="26" style="font-size:14px;text-anchor:middle;font-weight:700">N</text></g>'%(x,y))
    def scale(s,x,y,m): s.o.append('<g transform="translate(%s %s)"><rect width="%.1f" height="6" fill="#1c1c1a"/><rect x="%.1f" width="%.1f" height="6" fill="#fff" stroke="#1c1c1a"/><text y="22" style="font-size:12px;text-anchor:start">0</text><text x="%.1f" y="22" style="font-size:12px;text-anchor:middle">%s m</text></g>'%(x,y,m*s.k/2,m*s.k/2,m*s.k/2,m*s.k,m))
    def out(s,lab): return '<div class="w"><svg viewBox="0 0 %.0f %.0f" role="img" aria-label="%s"><defs><marker id="a" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="7" markerHeight="7"><circle cx="4" cy="4" r="2.6" fill="#222"/></marker></defs><rect width="100%%" height="100%%" fill="#ebe3d3"/>%s</svg></div>'%(s.w,s.h,lab,''.join(s.o))
BRICK='#dcae97'; STONE='#f2e2bf'; ROAD='#8b9094'; BLD='#f7f5f0'; INK='#1c1c1a'; WATER='#5fa9c9'
def roads(s):
    for i,t,P in ROADS:
        k=t['highway']
        if i==1261925231: continue
        s.line(P,ROAD,{'secondary':8,'tertiary':8,'unclassified':8,'secondary_link':5}.get(k,5))
    for c in((225,29),(-214,92.5)): s.circ(c,16 if c[0]>0 else 11,'#c9b28c',ROAD,3)
def ground(s):
    for P in ORCH: s.poly(P,'#d3c6a0')
    s.poly([(-137,55),(-90,44),(-68,-42),(-117,-53)],'#cfd3a4')
    s.line([(-193,-81),(-62,-50)],BRICK,13)
    s.poly([(-200,78),(-86,50),(-84,68),(-196,94)],BRICK); s.poly(PROM_N,BRICK); s.poly(PROM_S,BRICK); s.poly(CROSS,BRICK)
    for P in([(-80,56),(0,36.5),(30,24.5),(113,4.5),(144,-2),(147,6),(0,44.5),(-80,62.5)],[(22,-32.5),(106,-12.3),(108,-8),(22,-28.5)],[(-57,-52),(-24,-44.4),(-24,-40.6),(-57,-48)]): s.poly(P,'#dcd3ab')
    s.poly([(136,-1),(152,-9),(168,4),(186,-118),(170,-118),(150,-12),(136,-9.5)],BRICK)
    s.poly([(-40,-160),(-32,-162),(49,-147.5),(176,-119),(178,-124),(49,-153.5),(-30,-170),(-42,-168)],BRICK)
    s.poly(PLAZA,STONE); s.poly(DECK,STONE,'#b59a6a',1); s.poly([M(-1,-2),M(42,-1.5),M(42,-15),M(-1,-15)],'#ead7b4')
    s.poly([(72.5,3),(86,0),(106,-4),(88,-8.5),(72,-12)],'#b9c39a','#8a5a2b',1.2,'5 4')
    for P in(POOLN,POOLS): s.poly(P,WATER,'#23607a',2)
def plaza(s):
    s.line(ZIG,'#b9ab94',2.6)
    for (x,y),w in[(p,7.5) for p in BEDL]+[(p,8.5) for p in BEDR]: s.poly([(x-w/2,y-1.3),(x+w/2,y-1.9),(x+w/2,y+1.3),(x-w/2,y+1.9)],'#8fae6b','#5c7a3f',.8)
def trees(s,label=True):
    for x,y in OR: s.circ((x,y),1.5,'#8a9a5b','none',1,.8)
    for x,y,r in SHADE: s.circ((x,y),max(r,1.6),'#5f8f55','#3b6636',.7,.8)
    for p in ORANGE: s.circ(p,1.9,'#3f8f4a','#235c2c',.8,.95)
    for x,y in PALM:
        a=s.q((x,y)); r=2.6*s.k
        s.o.append('<g stroke="#1f5d3a" stroke-width="%.1f" stroke-linecap="round">'%max(1.2,.35*s.k)+''.join('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>'%(*a,a[0]+r*math.cos(k*math.pi/4),a[1]+r*math.sin(k*math.pi/4)) for k in range(8))+'</g>')
def bars(s,full=True):
    for P in(WEST,EAST): s.poly(P,BLD,INK,3)
    s.poly(MAIN,'#fff',C['red'],4)
    for f,tw,bx,sg in((fw,TW,BW,1),(fe,TE,BE,-1)):
        for y in tw: x=f(y); s.poly([(x-.2*sg,y-1.2),(x+2.6*sg,y-1.2),(x+2.6*sg,y+1.2),(x-.2*sg,y+1.2)],C['rust'],'#4a1f0e',1)
        for y,c in bx: x=f(y); s.poly([(x-.4*sg,y-2.1),(x+1.4*sg,y-2.1),(x+1.4*sg,y+2.1),(x-.4*sg,y+2.1)],C[c],INK,.6)
    for a,b,c,d in((21,23.25,'rust',2.4),(9.2,13.5,'blue',1.3),(29.7,33.9,'green',1.3)): s.poly([M(a,-1.7),M(b,-1.7),M(b,-1.7-d),M(a,-1.7-d)],C[c],INK,.7)
def north_site(s):
    s.line([(-196,96),(-46,60),(170,7),(188,0),(206,60)],'#6d5f48',.8)
    for P in OVENS: s.poly(P,'#a39a8b',INK,1.5)
    for c in SILO: s.circ(c,9.5,'#7d7f83',INK,1.5)
def west_site(s):
    s.poly(MOAT,'#4b5560',INK,1.5); [s.poly(P,BLD,INK,2) for P in MEDIA]; s.poly([(-138,-1),(-86,8),(-79,-14),(-134,-20)],STONE)
    s.circ(AMPH,46,'#e4d6b8',INK,2); s.circ(AMPH,37,'#4f79a8','#fff',1); s.circ(AMPH,24,'#eee3c8',INK,1); s.circ(AMPH,8,'#d9c49a',INK,1)
    s.poly([(-207.6,-74.3),(-231.4,17.5),(-345.7,-11.9),(-322,-103.7)],'#aeb1b2')
# sheet 1, everything around
a=S(-262,-318,262,256,2.3); roads(a); ground(a); west_site(a); north_site(a)
for P in(SHED,HALL): a.poly(P,'#cfc6b4',INK,2)
a.poly(MOSQUE,'#fff',INK,2); a.poly([(-9,-287),(-5,-287),(-5,-291),(-9,-291)],C['green'],INK,1)
for P in([(-150,-228),(200,-150),(200,-222),(-125,-296)],): a.poly(P,'#d8c4ab','#a48f74',1.5,'6 4')
plaza(a); trees(a); bars(a)
a.poly([(-88,70),(150,14),(172,5),(190,-118),(49,-156),(-34,-172),(-66,-55)],'none',C['red'],3,'12 7')
a.t((5,-3),'1337','b',0,17); a.t((-4.9,-100),'Long building|west','b',-83.4,15); a.t((78,-83),'Long building|east','b',-73,15)
a.t((34,-101),'Garden','',0,14); a.t((48,-3),'Pools','b',0,14); a.t((-166,8),'Library','b',0,16); a.t(AMPH,'Open air|theatre','b',0,14); a.t((30,75),'Old OCP drying plant','b',14,14); a.t((90,128),'Long industrial shed','',13,15); a.t((16,210),'Large hall','',10,15); a.t((44,-222),'Neighbourhood houses','b',-12,16); a.t((34,-291),'Mosque and minaret','',0,14,'start'); a.t((-88,-192),'Avenue Hassan II','',-12.5,12,fill='#fff'); a.t((-223,-45),'Car park','',0,14); a.t((140,-50),'Orchard','',0,14); a.t((143,-104),'Orchard','',0,14); a.t((226,-60),'Open land|and spoil heaps','q',0,14)
a.north(1160,50); a.scale(40,1290,50)
# sheet 2, the part you can walk in
b=S(-94,-172,192,74,4.3); ground(b); roads(b); north_site(b); plaza(b); trees(b); bars(b)
for p in JETS: b.circ(p,.55,'#fff','#174a60',1)
b.t(M(20.5,9),'1337','b',0,22); b.t((-4.9,-100),'Long building west','b',-83.4,17); b.t((78,-83),'Long building east','b',-73,17); b.t((-38,-26),'Orchard','',0,15); b.t((135,-46),'Orchard','',0,15); b.t((135,-104),'Orchard','',0,15); b.t((-37,-95),'Trees','',0,14)
b.t((22,-165.3),'Avenue Hassan II','',-12.5,14,fill='#fff')
b.dim((13.6,-45),(79.6,-45),'66 m'); b.dim((2.5,-141),(50.5,-141),'48 m'); b.dim((-10.5,-47.5),(-24.5,-160),'114 m'); b.dim((110,-20.8),(73.8,-139.8),'124 m',-22)
b.t((96,24),'Big shade trees','b',0,14); b.t((20,37),'Big shade trees','b',0,14)
b.north(1190,46); b.scale(30,1020,20)
# sheet 3, pools
c=S(-14,-46,118,38,9.2); ground(c); north_site(c); plaza(c); trees(c); bars(c)
for i,p in enumerate(JETS): c.circ(p,.9,'#fff','#174a60',2); c.t((p[0]+1.2,p[1]-.5),str(i+1),'',0,12,'start')
c.t((3,2.5),'1337','b',0,26); c.t((3,-1),'front faces the pools','',0,14)
c.t((56,1.2),'North pool, 5 jets','b',12.5,14); c.t((56,-14.6),'South pool, 15 jets','b',-13,14); c.t((90,-3),'Planted end, hidden|by trees','q',0,13)
c.dim(M(26,-2.3),(30.9,4),'13 m'); c.dim((28.2,-18.6),(30.4,2.2),'21 m',2); c.dim((31,13.2),(74,4.4),'about 43 m',2); c.dim((27,-24.6),(113,-5),'87 m to the tip',-24)
for n,p,h in(('1',(77,-13.5),(-1,.1)),('4',(56,23.5),(.45,-1)),('6',(50,24.5),(-.1,-1))):
    q=c.q(p); L=math.hypot(*h); d=(h[0]/L,-h[1]/L); c.o.append('<path d="M%.1f %.1fL%.1f %.1fL%.1f %.1fZ" fill="#c8441b" opacity=".35"/>'%(*q,q[0]+d[0]*62-d[1]*30,q[1]+d[1]*62+d[0]*30,q[0]+d[0]*62+d[1]*30,q[1]+d[1]*62-d[0]*30)); c.circ(p,1.25,'#c8441b'); c.t((p[0],p[1]-.55),n,'',0,14,fill='#fff')
c.north(1180,46); c.scale(30,735,10)
# sheet 4, fronts of the long buildings, seen straight on
def front(name,L,tw,bx,left,right):
    k=9.4; o=[]; X=lambda m:20+m*k; g=212; Y=lambda z:g-z*8.2
    R=lambda x,z,w,h,f,s='#1c1c1a',sw=1:o.append('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" stroke="%s" stroke-width="%s"/>'%(X(x),Y(z+h),w*k,h*8.2,f,s,sw))
    R(0,5,L,11.6,'#efe6d2'); R(0,0,L,5,'#6b5a4a')
    for i in range(int(L/4.95)+1): R(min(i*4.95,L-.8),0,.8,5,'#d9c7a3','#8d7a58',.6)
    for f in(6,9.25,12.5):
        for i in range(int(L/4.95)): R(i*4.95+.7,f,3.7,1.9,'#9cc4d4','none')
    for z in range(17): o.append('<line x1="%.1f" x2="%.1f" y1="%.1f" y2="%.1f" stroke="#b89c6b" stroke-width="1.5"/>'%(X(0),X(L),Y(5.3+z*.69),Y(5.3+z*.69)))
    for m,cn,z,h in bx: R(m-2.1,z,4.2,h,C[cn])
    for m in tw: R(m-1.15,5.6,2.3,13.4,C['rust'],'#4a1f0e',1.2)
    o.append('<line x1="0" x2="1200" y1="%s" y2="%s" stroke="#1c1c1a" stroke-width="2"/>'%(g,g))
    return '<h3>%s</h3><div class="w"><svg viewBox="0 0 1210 240" role="img" aria-label="%s"><rect width="100%%" height="100%%" fill="#f4f8fa"/>%s<text x="20" y="232" style="text-anchor:start;font-size:14px">%s</text><text x="1190" y="232" style="text-anchor:end;font-size:14px">%s</text></svg></div>'%(name,name,''.join(o),left,right)
hw={'teal':(5.6,9.6),'green':(8.6,6.4),'orange':(5.6,5.6),'blue':(5.6,4.4),'red':(5.6,5.6)}
F1=front('West building, seen from the garden',114,[(-155.5-t)/-113.1*114*1 for t in TW],[((y+155.5)/113.1*114,cn,*hw[cn]) for y,cn in BW],'South end, at the avenue','North end, at 1337')
F2=front('East building, seen from the garden',124,[(-25.9-t)/120.1*124 for t in TE],[((-25.9-y)/120.1*124,cn,*hw[cn]) for y,cn in BE],'North end, at the pools','South end, at the avenue')
css='@page{size:A3 landscape;margin:10mm}*{box-sizing:border-box}body{margin:0 auto;max-width:1240px;padding:24px 16px;font:16px/1.45 system-ui,sans-serif;background:#fff;color:#1c1c1a}h1{font-size:28px;margin:0 0 6px}h2{font-size:21px;margin:0}h3{font-size:16px;margin:16px 0 6px}p{margin:4px 0 10px;max-width:75ch}section{margin:28px 0;break-inside:avoid}.w{overflow-x:auto}svg{width:100%;min-width:820px;height:auto;display:block}text{text-anchor:middle;fill:#1c1c1a;paint-order:stroke;stroke:rgba(255,255,255,.75);stroke-width:3px;stroke-linejoin:round}text[style*="fill:#fff"]{stroke:none}.b{font-weight:700}.q{fill:#8a3b12;font-style:italic}.key{display:flex;flex-wrap:wrap;gap:6px 18px;margin:8px 0 12px;font-size:15px}.key i{display:inline-block;width:16px;height:12px;margin-right:6px;border:1px solid #0003}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:8px 12px 8px 0;border-top:1px solid #ccc;vertical-align:top}li{margin:4px 0;max-width:75ch}.src{font-size:14px;color:#555}'
key='<div class="key">'+''.join('<span><i style="background:%s"></i>%s</span>'%(c,t) for c,t in((WATER,'Water'),(STONE,'Pale stone paving'),(BRICK,'Red brick paving'),('#8fae6b','Planting beds'),('#3f8f4a','Small round trees'),('#1f5d3a','Palms'),('#5f8f55','Large trees'),('#8a9a5b','Orchard trees'),(C['rust'],'Rusted towers')))+'</div>'
html=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>1337 Khouribga site plan, draft 1</title><style>{css}</style></head><body>
<h1>1337 Khouribga site plan, draft 1</h1>
<p>I traced the buildings, pools and paths from a satellite picture and OpenStreetMap, then checked them against your exterior photos. Positions should be good to about 2 metres. Rust coloured italic text marks what I could not see. North is up, so the front of 1337 faces right.</p>
{key}
<section><h2>The whole area</h2><p>The dashed red line is the part you will be able to walk in. Everything beyond it is scenery.</p>{a.out('Plan of the whole area')}</section>
<section><h2>The part you can walk in</h2><p>1337 and the two long buildings share one style. Each long building is roughly three copies of the 1337 front in a row, with three towers. They face each other across a garden that narrows toward the avenue.</p>{b.out('Plan of the walkable part')}</section>
<section><h2>Pools and fountains</h2><p>There are two pools, split by a stone walkway, and together they narrow to a point. The satellite picture shows all 20 jets. The orange arrows show roughly where photos 1, 4 and 6 were taken. The 3D model still has one rectangular pool, so I will replace it with these.</p>{c.out('Plan of the pools')}</section>
<section><h2>Fronts of the two long buildings</h2><p>The order of towers and coloured boxes comes from photos 4, 5 and 6. Their exact spacing and heights are my estimates.</p>{F1}{F2}</section>
<section><h2>How much detail each part gets</h2><table><tr><th>Part</th><th>Detail</th></tr>
<tr><td>Pools, jets, trees and paving near 1337</td><td>Highest. Moving water with reflections, real spray, and full palms and orange trees up close.</td></tr>
<tr><td>Two long buildings</td><td>High outside, nothing inside. Stone, slats, windows, towers and coloured boxes. The glass shows a dark, simple room.</td></tr>
<tr><td>Library, open air theatre, drying plant, orchards</td><td>Medium. Right shape and colours, made to be seen from a distance.</td></tr>
<tr><td>Houses, mosque and minaret, sheds, roads, hills</td><td>Low. Simple shapes for the horizon.</td></tr></table></section>
<section><h2>Please check</h2><ol><li>Do the two pools and the walkway between them match what you remember?</li><li>What is at the narrow end of the pools? Trees hide it from above.</li><li>Are the trees in the rows beside the buildings orange trees?</li><li>What are the grey zigzag lines in the garden? I drew them as paths.</li><li>Is anything missing, new or gone since the satellite picture?</li></ol></section>
<p class="src">Satellite picture: Esri World Imagery. Map data: OpenStreetMap contributors, under the Open Database License.</p></body></html>'''
out=H+'/../../plan/site_plan_draft1.html'; open(out,'w').write(html); print(len(html),len(SHADE),len(OR),len(ORANGE),len(PALM))
