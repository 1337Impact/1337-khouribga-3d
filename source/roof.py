# ================================================================ the roof of the main building
# mk.py joins this file into full.py after furn.py. build.py makes the slab, the low wall around it (RIM is its top) and the room over the stairs.
# The big things stand where the drone photo shows them: LEET in dark panels, the air conditioning at both ends, tilted panels beside the tower, ducts and tanks at the stairs.
# The glass room with the sofa is made up. chair.js copies the heights of rsofa and rchair.
@tpl('acunit',(.85,1.1,1.3))
def _():
    b(-.4,-.52,.4,.52,.1,1.22,'white'); [b(x-.05,-.5,x+.05,.5,0,.1,'steelD') for x in(-.3,.3)]
    b(.4,-.44,.412,.44,.22,1.08,'dark'); [b(.412,-.45,.43,.45,.24+k*.105,.262+k*.105,'lgrey') for k in range(8)]
    lathe(0,0,[(.37,1.22),(.37,1.29),(.33,1.29)],'white',20); lathe(0,0,[(.33,1.285),(.33,1.292)],'dark',20)
    for k in range(4): a=k*math.pi/4; rod((-.35*math.cos(a),-.35*math.sin(a),1.297),(.35*math.cos(a),.35*math.sin(a),1.297),.007,'steel',4)
    lathe(0,0,[(.08,1.29),(.07,1.31)],'steel',12)
@tpl('solarpan',(1.1,2.5,.7))
def _():
    vs=[(-.55,-1.22,.2),(.5,-1.22,.62),(.5,1.22,.62),(-.55,1.22,.2)]; add([(x,y,z-.05) for x,y,z in vs]+vs,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'alu')
    t=lambda u,v:(-.55+1.05*u,v,.2+.42*u+.004); [add([t(.04,y),t(.96,y),t(.96,y+.56),t(.04,y+.56)],[(0,1,2,3)],'steel') for y in(-1.18,-.58,.02,.62)]
    for y in(-1,1): rod((.45,y,.58),(.45,y,0),.02,'steelD',6); rod((-.5,y,.2),(-.5,y,0),.02,'steelD',6); rod((-.55,y,.02),(.55,y,.02),.02,'steelD',6)
@tpl('tank')
def _(): prof=[(.12,-.95),(.42,-.86),(.5,-.7),(.5,.7),(.42,.86),(.12,.95)]; n=18; vs=[(r*math.cos(2*math.pi*j/n),y,.62+r*math.sin(2*math.pi*j/n)) for r,y in prof for j in range(n)]; add(vs,[tuple(range(n)),tuple(reversed(range(5*n,6*n)))]+[(i*n+(j+1)%n,i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n) for i in range(5) for j in range(n)],'white'); [b(-.4,y-.06,.4,y+.06,0,.3,'steelD') for y in(-.55,.55)]
# ---------------------------------------------------------------- a warm place to sit
def cushion(x,y,z,c,t=.0,w=.23): sq(x,y,z,.085,w,.21,c,.6,.45,12,6)
@tpl('rsofa',(1.0,2.55,.62))
def _():
    b(-.46,-1.22,.42,1.22,.14,.26,'dwood'); b(-.5,-1.24,-.42,1.24,.14,.82,'dwood')
    for s in(-1,1):
        b(-.46,s*1.2-.035,.42,s*1.2+.035,.26,.58,'brown'); rod((-.48,s*1.2,.61),(.44,s*1.2,.61),.055,'dwood',10); rod((.42,s*1.2,.14),(.42,s*1.2,.6),.045,'dwood',8)
        for x in(-.42,.38): rod((x,s*1.14,.16),(x,s*1.14,0),.035,'dwood',8)
    for y in(-.77,0,.77): sq(.02,y,.37,.42,.385,.1,'cream',.35,.25,16,6); sq(-.31,y,.67,.12,.38,.25,'cream',.45,.35,16,8)
    for y,c in((-.98,'teal'),(-.62,'white'),(.66,'pink'),(1.0,'baf')): cushion(-.13,y,.64,c)
@tpl('rchair',(.8,.8,.62))
def _():
    for s in(-1,1):
        rod((.34,s*.36,0),(.3,s*.36,.6),.024,'brown',8); rod((-.4,s*.36,0),(-.26,s*.36,.58),.024,'brown',8); b(-.36,s*.36-.035,.38,s*.36+.035,.58,.615,'brown'); rod((.32,s*.33,.27),(-.34,s*.33,.24),.022,'brown',6)
    rod((-.3,-.33,.26),(-.46,-.33,1.0),.022,'brown',6); rod((-.3,.33,.26),(-.46,.33,1.0),.022,'brown',6); sq(.02,0,.35,.35,.31,.08,'lgrey',.35,.25,16,6)
    for z,x in((.55,-.27),(.72,-.31),(.89,-.35)): sq(x,0,z,.075,.31,.105,'lgrey',.5,.25,16,6)
    cushion(-.14,0,.58,'ochre',w=.2)
@tpl('rtable',(.74,1.35,.45))
def _():
    b(-.36,-.67,.36,.67,.38,.44,'wood'); b(-.3,-.6,.3,.6,.3,.38,'wood'); [b(x-.045,y-.045,x+.045,y+.045,0,.38,'wood') for x in(-.28,.28) for y in(-.58,.58)]
    b(-.17,-.67,.17,.67,.44,.446,'white'); lathe(0,.18,[(.05,.446),(.075,.5),(.06,.6),(.075,.66)],'steel',14)
    for k in range(9): a=k*2.4; e=.045*math.sqrt(k); p=(e*math.cos(a)*1.25,.18+e*math.sin(a)*1.25,.82+.05*math.cos(k)); rod((e*.3*math.cos(a),.18+e*.3*math.sin(a),.62),p,.006,'leaf',4); sq(*p,.055,.055,.045,'white',.9,.9,8,5)
    for k in range(8): a=k*math.pi/4; cone((0,.18,.64),(.2*math.cos(a),.18+.2*math.sin(a),.76),.03,.004,'leaf',4)
    lathe(0,-.22,[(.1,.446),(.11,.456)],'ochre',16); lathe(0,-.22,[(.05,.456),(.055,.53)],'orange',14); b(-.1,-.5,.08,-.36,.446,.47,'navy')
@tpl('rlamp',(.5,.5,.55))
def _():
    b(-.23,-.23,.23,.23,.06,.5,'brown'); b(-.26,-.26,.26,.26,.5,.54,'dwood'); [b(x-.03,y-.03,x+.03,y+.03,0,.06,'dwood') for x in(-.2,.2) for y in(-.2,.2)]; b(.23,-.18,.238,.18,.12,.44,'ochre')
    lathe(0,0,[(.08,.54),(.1,.57),(.1,.76),(.06,.8),(.03,.84)],'white',16); lathe(0,0,[(.23,.86),(.19,1.14)],'bulb',20)
@tpl('rdine',(.78,1.5,.75))
def _(): b(-.38,-.75,.38,.75,.7,.75,'wood'); b(-.32,-.68,.32,.68,.62,.7,'wood'); [b(x-.035,y-.035,x+.035,y+.035,0,.7,'wood') for x in(-.31,.31) for y in(-.67,.67)]; lathe(0,0,[(.09,.75),(.16,.8),(.17,.82)],'white',16); [sq(x,y,.84,.045,.045,.045,c,.9,.9,8,6) for x,y,c in((.05,.03,'orange'),(-.05,.04,'orange'),(0,-.06,'red'))]
@tpl('chairwood',(.42,.42,.46))
def _():
    b(-.21,-.21,.21,.21,.42,.46,'ochre'); sq(.0,0,.47,.19,.19,.022,'cream',.4,.3,12,4)
    for y in(-.18,.18): rod((.18,y,.42),(.19,y,0),.02,'ochre',6); rod((-.2,y,0),(-.2,y,.44),.02,'ochre',6); rod((-.2,y,.44),(-.26,y,.98),.02,'ochre',6)
    for z,x in((.6,-.22),(.76,-.235),(.92,-.253)): b(x-.012,-.18,x+.012,.18,z-.035,z+.035,'ochre')
@tpl('sillpot')
def _():
    lathe(0,0,[(.055,0),(.075,.12),(.065,.125)],'ochre',14); [cone((0,0,.12),(.13*math.cos(a),.13*math.sin(a),.24+.05*math.sin(3*a)),.022,.003,'leaf',4) for a in(.3,1.4,2.5,3.7,5.1)]
    rod((0,0,.12),(.03,.02,.42),.005,'leaf',4); [sq(.03+x,.02+y,z,.032,.032,.028,'pink',.9,.9,8,5) for x,y,z in((0,0,.44),(.05,.0,.4),(-.03,.045,.38),(.03,-.04,.34))]

LV='4 Roof'; z=Z[4]
# LEET, to be read from the front. every stroke is a row of dark panels
def strip(x,y,w,d):
    n=max(1,round(max(w,d)/1.05))
    for k in range(n): a,b_=(k/n,(k+1)/n); box(*((x+w*a+.02,y+.02,x+w*b_-.02,y+d-.02) if w>d else (x+.02,y+d*a+.02,x+w-.02,y+d*b_-.02)),z+.01,z+.05,'p_dark',False)
def letter(c,x,y=1.1,w=3.5,h=6.1,t=.95):
    if c=='T': strip(x,y+h-t,w,t); strip(x+(w-t)/2,y,t,h-t); return
    strip(x,y,t,h); strip(x+t,y,w-t,t)
    if c=='E': strip(x+t,y+(h-t)/2,w*.85-t,t); strip(x+t,y+h-t,w-t,t)
for c,x in(('L',4.6),('E',11.0),('E',20.6),('T',28.0)): letter(c,x)
for y in(1.7,2.95,4.2,5.45): put('solarpan',17.6,y,z,75)
# air conditioning at both ends, with the pipes that join each row
def row(xs,y,r=-90):
    for x in xs: put('acunit',x,y,z,r)
    e=y-.62*math.copysign(1,r); box(xs[0]-.4,e-.07,xs[-1]+.6,e+.07,z+.16,z+.26,'alu',False); [box(x-.03,e-.05,x+.03,e+.05,z,z+.16,'steelD',False) for x in(xs[0]-.3,xs[-1]+.5)]
row((-4.1,-2.85,-1.6,-.35),16.7); box(.5,16.0,1.75,17.4,z,z+1.5,'alu'); box(.6,15.985,1.65,16.0,z+.25,z+1.3,'dark',False)
row((-3.5,-2.25,-1.0),13.3)
row((37.2,38.45,39.7,40.95),4.4); row((37.6,38.85,40.1,41.35),7.6); row((40.4,41.65),10.6)
for x0,y0,x1_,y1_ in((-3.6,9.4,-3.3,11.6),(-2.6,9.4,-2.3,11.0),(39.0,1.0,41.2,1.3)): box(x0,y0,x1_,y1_,z+.25,z+.5,'white'); box(x0+.05,y0+.05,x0+.15,y0+.15,z,z+.25,'steelD',False); box(x1_-.15,y1_-.15,x1_-.05,y1_-.05,z,z+.25,'steelD',False)
# ducts beside the room over the stairs, tanks on top of it
box(17.5,14.6,19.1,16.6,z,z+1.5,'alu'); box(17.6,14.585,19.0,14.6,z+.3,z+1.3,'dark',False); box(14.6,12.5,19.35,13.1,z+.4,z+.95,'alu'); box(13.6,12.2,14.6,13.4,z+.05,z+1.2,'alu'); box(18.0,13.1,18.6,14.6,z+.4,z+.95,'alu')
for x in(15.4,17.4): box(x-.04,12.55,x+.04,13.05,z,z+.4,'steelD',False)
box(25.55,12.5,26.7,14.3,z,z+1.35,'alu'); box(26.7,12.7,26.715,14.1,z+.3,z+1.15,'dark',False)
q=RT+.18; [put('tank',x,y,q,r,False) for x,y,r in((21.0,14.3,80),(23.2,13.2,95))]; [put('acunit',x,17.9,q,90,False) for x in(20.4,21.7,23.0)]; box(23.8,17.4,24.9,18.6,q,q+1.0,'alu',False)

# the glass room. a hexagon with a round front, open towards the pools
gx=31.8; GP=[(28.3,18.6),(28.3,13.3),(gx-1.7,10.9),(gx+1.7,10.9),(35.3,13.3),(35.3,18.6)]; SILL,TRAN,EAVE,TOPZ=z+.58,z+1.9,z+2.5,z+3.6; R1,R2=(gx,13.7,TOPZ),(gx,16.9,TOPZ)
prism(GP,z,z+.012,'tile',False)
def side(p,q,s0,s1):
    seg(p,q,s0,s1,.13,z,SILL-.05,'grey'); seg(p,q,s0,s1,.34,SILL-.05,SILL,'white',False); seg(p,q,s0,s1,.03,SILL,EAVE,'glass'); n=max(1,round((s1-s0)/.95)); g=(s1-s0)/n
    for k in range(n+1): s=s0+k*g; seg(p,q,max(s0,s-.03),min(s1,s+.03),.08,SILL,EAVE,'white',False)
    for k in range(n): s=s0+(k+.5)*g; seg(p,q,s-.012,s+.012,.05,TRAN,EAVE,'white',False)
    seg(p,q,s0,s1,.09,TRAN-.03,TRAN+.03,'white',False); seg(p,q,s0,s1,.05,(TRAN+EAVE)/2-.012,(TRAN+EAVE)/2+.012,'white',False)
for p,q_ in zip(GP,GP[1:]+GP[:1]):
    L=math.dist(p,q_)
    if p==GP[2]:
        side(p,q_,.05,.9); side(p,q_,L-.9,L-.05); [seg(p,q_,s-.05,s+.05,.14,z,EAVE,'white') for s in(.95,L-.95)]
    else: side(p,q_,.05,L-.05)
    seg(p,q_,-.05,L+.05,.2,EAVE,EAVE+.14,'white',False)
for x,y in GP: cyl(x,y,.1,z,EAVE+.14,'white',12)
# its roof: glass, rafters that meet at the ridge, and cloth under the two long slopes
E_=[(x,y,EAVE+.14) for x,y in GP]; mix_=lambda p,q,t:tuple(lerp(u,v,t) for u,v in zip(p,q))
for f in((E_[1],E_[0],R2,R1),(E_[5],E_[4],R1,R2),(E_[0],E_[5],R2),(E_[2],E_[1],R1),(E_[3],E_[2],R1),(E_[4],E_[3],R1)): add([(x,y,h+.03) for x,y,h in f],[tuple(reversed(range(len(f))))],'glass')
rod(R1,R2,.06,'white',10)
for a,e in((E_[1],E_[0]),(E_[4],E_[5])):
    for k in range(7): rod(mix_(a,e,k/6),mix_(R1,R2,k/6),.035,'white',8)
    lo,hi=[mix_(a,R1,.06),mix_(e,R2,.06)],[mix_(e,R2,.72),mix_(a,R1,.72)]; c=[(x,y,h-.07) for x,y,h in lo+hi]; c2=[(x,y,h-.015) for x,y,h in c]; o=(3,2,1,0) if a is E_[1] else (0,1,2,3); add(c+c2,[o,tuple(4+i for i in reversed(o))],'o_canvas')
for a,e,m,n in((E_[1],E_[2],R1,4),(E_[2],E_[3],R1,4),(E_[3],E_[4],R1,4),(E_[0],E_[5],R2,6)):
    for k in range(1,n): rod(mix_(a,e,k/n),m,.03,'white',8)
for e in(E_[2],E_[3]): rod(e,R1,.035,'white',8)
# small round lamps on a wire below the ridge and along the front
def wire(p,q,n,sag=.22):
    pt=lambda t:tuple(lerp(u,v,t)-(4*sag*t*(1-t) if i==2 else 0) for i,(u,v) in enumerate(zip(p,q))); T=[pt(k/(2*n)) for k in range(2*n+1)]
    for u,v in zip(T,T[1:]): rod(u,v,.006,'black',4)
    for k in range(n): x,y,h=T[2*k+1]; sq(x,y,h-.06,.05,.05,.055,'bulb',.95,.95,10,6)
@tpl('fairy')   # one piece for this room, so it comes with the furniture and not before the start
def _():
    o=lambda p,dx,h,y=None:(p[0]+dx-gx,(p[1] if y is None else y)-14.7,h-z)
    for a,e in((E_[1],E_[5]),(E_[0],E_[4])): wire(o(a,.1,EAVE),o(e,-.1,EAVE),7)
    wire(o(GP[2],0,EAVE+.05,10.75),o(GP[3],0,EAVE+.05,10.75),4,.12)
put('fairy',gx,14.7,z)
box(28.95,13.95,32.75,17.45,z+.012,z+.02,'cream',False); box(29.1,14.1,32.6,17.3,z+.02,z+.024,'ochre',False); box(29.2,14.2,32.5,17.2,z+.024,z+.028,'cream',False)
put('rsofa',29.2,15.7,z); put('rtable',30.75,15.7,z); put('rchair',32.05,14.95,z,172); put('rchair',32.05,16.5,z,188); put('rlamp',29.0,17.75,z); put('rlamp',33.2,17.95,z,-90)
put('rdine',34.6,15.6,z); [put('chairwood',x,y,z,r) for x,y,r in((33.95,15.2,0),(33.95,16.0,0),(34.6,14.55,90),(34.6,16.65,-90))]
put('yucca',29.1,13.4,z); put('yucca',34.6,13.4,z,90); [put('plant',x,10.45,z,r) for x,r in((gx-1.25,0),(gx+1.25,70))]
for x,y,r in((28.45,14.2,0),(28.45,17.0,60),(35.15,15.1,200),(35.15,16.2,20),(30.4,18.45,90),(31.8,18.45,10),(33.9,18.45,140)): put('sillpot',x,y,SILL,r)
# two places at the edge, looking down on the pools
[put('rchair',x,.2,z,r) for x,r in((33.6,-84),(35.4,-96))]; put('smalltable',34.5,.1,z); put('sillpot',34.5,.1,z+.45); put('bench',26.3,-.2,z,90)
