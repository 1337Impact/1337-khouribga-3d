# The inside of the student residence. outside.py runs this file after residence.py, so every helper from build.py, furn.py and outside.py is here.
# The five bars are the same building, so their inside is drawn once, in its own metres: x is u and y is v of site_plan/home.py. dorm.js puts it into the bar you are in.
# LV names what it is. '6 Ground' the ground floor, '6 Floor' floors 1 to 3, '6 Stair' the stairs from 1 to 2 and 2 to 3, '6 Top' what only floor 3 has, '6 Door' one door,
# '6 RoomA' and '6 RoomB' one furnished room of each kind, '6 Rest' the restaurant. Rooms and doors use the light picture 'room', the rest 'dorm'.
# A paint called o_d_tint, o_d_tintc or img:o_d_swirl takes the colour of the room, see TINTS in dorm.js.
# The walls of the bars in residence.py only show from outside, so from in here you look through them into the garden.
HM_,HCOR,HA2=2.85,(8.5,10.3),7.6   # height of a room, the corridor from v to v, where the corridor of the second half begins
HRA=[.2+4.48*i for i in range(6)]+[46.6+4.48*i for i in range(5)]; HRB=[.2+5.8*i for i in range(4)]+[34.4+5.8*i for i in range(6)]   # where the rooms begin, front and back
AW,AD,BW,BD=4.36,6.75,5.68,5.1   # inner size of the two kinds of room
ADOOR,BDOOR=(.3,1.2),(.45,1.35); DOORH=2.12
DCOL={}; SEAT=[]; MIR=[]; DSEAT={}; DMIR={}   # places to sit: x, y, floor, height, the way you look in degrees, kind. mirrors: middle, width, height, the way they face

# ---------------------------------------------------------------- small helpers
def ds(fn,x,y,rot=0,z=0,k=1):   # draw something and carry it to its place, with what stops you
    global M,UV,COL
    old=M,UV,COL; ns,nm=len(SEAT),len(MIR); M,UV,COL={},{},[[],[]]; fn(); m,u,c=M,UV,COL; M,UV,COL=old; C_,S_=math.cos(math.radians(rot)),math.sin(math.radians(rot)); t=lambda p:(x+k*(p[0]*C_-p[1]*S_),y+k*(p[0]*S_+p[1]*C_),z+k*p[2])
    for (l,n),(vs,fs) in m.items():
        if (l,n) in u: UV.setdefault((l,n),[]).extend(u[l,n])
        add([t(p) for p in vs],fs,n)
    addc([t(p) for p in c[0]],c[1])
    for L,n,a in((SEAT,ns,4),(MIR,nm,5)):
        for q in L[n:]: q[:3]=t(q[:3]); q[a]+=rot
def sit_(x,y,h,deg=-90,kind='back'): SEAT.append([x,y,0,h,deg,kind])
def mirr(x0,x1,y,z0,z1): bx(x0,y,x1,y+.01,z0,z1,'o_d_mirr'); MIR.append([(x0+x1)/2,y-.004,(z0+z1)/2,x1-x0,z1-z0,-90])   # you look into it from -y
def bx(x0,y0,x1,y1,z0,z1,m): box(x0,y0,x1,y1,z0,z1,m,False)
def stop(x0,y0,x1,y1,z0,z1): box(x0,y0,x1,y1,z0,z1,None)
def pw(p,q,z0,z1,m,holes=()):   # flat wall seen from one side. p is its left end as you see it. holes: from s, to s, from z, to z
    L=math.dist(p,q); at=lambda s:(p[0]+(q[0]-p[0])*s/L,p[1]+(q[1]-p[1])*s/L); f=lambda a,b_,c,d:add([(*at(a),c),(*at(b_),c),(*at(b_),d),(*at(a),d)],[(0,1,2,3)],m) if b_-a>1e-3 and d-c>1e-3 else None; s=0
    for a,b_,c,d in sorted(holes): f(s,a,z0,z1); f(a,b_,z0,c); f(a,b_,d,z1); s=b_
    f(s,L,z0,z1)
def cw(p,q,z0,z1,holes=(),t=.12,off=0):   # what stops you there, on the line itself
    L=math.dist(p,q); s=0
    for a,b_,c,d in sorted(holes):
        if a>s+1e-3: seg(p,q,s,a,t,z0,z1,None,True,off)
        if c>z0+.05: seg(p,q,a,b_,t,z0,c,None,True,off)
        if d<z1-.05: seg(p,q,a,b_,t,d,z1,None,True,off)
        s=b_
    if L>s+1e-3: seg(p,q,s,L,t,z0,z1,None,True,off)
def fl(x0,y0,x1,y1,z,m,up=True): add([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],[(0,1,2,3) if up else (3,2,1,0)],m)
def im(p,q,z0,z1,n,uv=(0,0,1,1),em=0,al=0): a,b_,c,d=uv; skin([(*p,z0),(*q,z0),(*q,z1),(*p,z1)],[(0,1,2,3)],[(a,b_),(c,b_),(c,d),(a,d)],f'img:{n}:{em}:{al}')   # a picture, p is its left end as you see it
def sign(k,p,q,z0,z1): u,v=k%2,k//2; im(p,q,z0,z1,'o_d_sign',(u*.5+.01,1-(v+1)/8+.008,u*.5+.49,1-v/8-.008))
def disc(p,q,r,m,n=18): cone(p,q,r,r,m,n)
def spot_(x,y,z=HM_): lathe(x,y,[(.062,z-.012),(.062,z)],'o_d_black',14); add([(x+.045*math.cos(-a*math.pi/6),y+.045*math.sin(-a*math.pi/6),z-.014) for a in range(12)],[tuple(range(12))],'lamp')
def frame(p,q,z0,z1,w=.05,t=.07,m='o_d_black',mull=0,sill=True):   # a black steel frame round an opening
    L=math.dist(p,q); [seg(p,q,a,a+w,t,z0,z1,m,False) for a in(0,L-w)]; seg(p,q,w,L-w,t,z1-w,z1,m,False); seg(p,q,w,L-w,t,z0,z0+w,m,False) if sill else None
    for i in range(1,mull): s=L*i/mull; seg(p,q,s-w/2,s+w/2,t*.8,z0+(w if sill else 0),z1-w,m,False)
def glaz(p,q,z0,z1,m='glass'): pw(p,q,z0,z1,m)
def cushion(x,y,z,a,b_,c,m,n=12,k=6): sq(x,y,z,a,b_,c,m,.35,.28,n,k)
def curtain(x0,x1,y,z0,z1,m='o_d_sheer',n=26):   # soft folds along x
    vs=[(x0+(x1-x0)*i/n,y+.035*math.sin(i*1.9)+.012*math.sin(i*.7),z) for z in(z0,z1) for i in range(n+1)]; fs=[(i,i+1,n+2+i,n+1+i) for i in range(n)]; add(vs,fs+[f[::-1] for f in fs],m)
def leafy_(x,y,z,h,n,l,m='leaf',seed=1):   # leaves on thin stalks, each a bent blade seen from both sides
    r=random.Random(seed)
    for k in range(n):
        a=k*2.39996+r.uniform(-.3,.3); t=.25+.75*((k+.5)/n); L=l*r.uniform(.8,1.15); H=h*r.uniform(.75,1); c,s=math.cos(a),math.sin(a); g=lambda d,w,q:(x+c*d-s*w,y+s*d+c*w,z+q); w=L*.2; d=[.02,.12*t+L*.18,.12*t+L*.62,.12*t+L]; q=[0,H*(1.05-.35*t),H*(1.22-.55*t),H*(1.1-.85*t)]
        vs=[g(d[0],-.005,q[0]),g(d[0],.005,q[0]),g(d[1],-w*.35,q[1]),g(d[1],w*.35,q[1]),g(d[2],-w,q[2]),g(d[2],w,q[2]),g(d[3],0,q[3])]; fs=[(0,1,3,2),(2,3,5,4),(4,5,6)]; add(vs,fs+[f[::-1] for f in fs],m if k%3 else 'leaf2')
def pot(x,y,h=1.1,r=.17,m='o_d_white',seed=1): lathe(x,y,[(r*.7,0),(r,.03),(r*1.12,.34),(r,.34),(r*.95,.3)],m,18); leafy_(x,y,.3,h-.35,15 if h>1.3 else 11,min(.42,h*.24),seed=seed); stop(x-r,y-r,x+r,y+r,0,1)

# ---------------------------------------------------------------- furniture. the back lies at y=0, you use it from -y
def sofa(w=2.2,m='o_d_sofa',tint=True):
    def f():
        for x in(-w/2+.12,w/2-.12):
            for y in(-.85,-.1): rod((x,y,0),(x,y,.13),.018,'o_d_black',8)
        cushion(0,-.47,.22,w/2,.46,.1,m,20); n=max(1,round((w-.4)/.85)); g=(w-.44)/n
        for i in range(n): x=-w/2+.22+g*(i+.5); cushion(x,-.56,.4,g/2-.004,.37,.1,m,16); cushion(x,-.2,.64,g/2-.01,.12,.23,m,16); sit_(x,-.52,.52)
        for s in(-1,1): cushion(s*(w/2-.11),-.47,.4,.11,.46,.22,m,14)
        cushion(0,-.07,.42,w/2-.05,.08,.33,m,16)
        for i,(x,c,t) in enumerate(((-w/2+.42,'o_d_char',.2),(-w/2+.74,'o_d_tintc' if tint else 'o_d_rust',-.15),(w/2-.44,'o_d_char',-.2),(w/2-.8,'o_d_bed',.1))[:4 if w>1.6 else 2]): ds(lambda c=c:sq(0,0,0,.2,.075,.19,c,.75,.55,14,8),x,-.4,t*70,.67)
        stop(-w/2,-.93,w/2,0,0,.5); stop(-w/2,-.2,w/2,0,.5,.85)
    return f
def easy(m='o_d_char'):
    def f(): [rod((x,y,0),(x*.8,y,.2),.014,'o_d_black',8) for x in(-.3,.3) for y in(-.68,-.12)]; cushion(0,-.4,.32,.36,.36,.12,m,16); cushion(0,-.1,.56,.36,.12,.32,m,16); [cushion(s*.36,-.4,.42,.07,.34,.16,m,12) for s in(-1,1)]; sit_(0,-.42,.46); stop(-.4,-.76,.4,0,0,.6)
    return f
def seat_(m='o_d_char',leg='o_d_black'):   # a shell chair, its middle at 0,0
    def f(): cushion(0,0,.45,.23,.23,.04,m,14); ds(lambda:cushion(0,0,0,.22,.035,.2,m,14),0,.21,0,.68); [rod((sx*.14,sy*.14,.43),(sx*.21,sy*.21,0),.011,leg,6) for sx in(-1,1) for sy in(-1,1)]; sit_(0,-.02,.5); stop(-.2,-.2,.2,.2,0,.47)
    return f
def barstool(m='o_d_char'):
    def f(): lathe(0,0,[(.2,0),(.2,.012),(.03,.03),(.025,.6)],'o_d_black',18); cushion(0,0,.65,.2,.19,.05,m,14); ds(lambda:cushion(0,0,0,.19,.03,.12,m,14),0,.17,0,.8); sit_(0,0,.71); stop(-.17,-.17,.17,.17,0,.7)
    return f
def coffee(r=.42,m='o_d_white'):
    def f(): lathe(0,0,[(r-.01,.36),(r,.37),(r,.39),(r-.01,.395)],m,6); lathe(0,0,[(.035,.03),(.035,.36)],'o_d_black',10); [ds(lambda:bx(0,-.02,r*.72,.02,0,.025,'o_d_black'),0,0,a*90+20) for a in range(4)]; ds(lambda:(bx(-.14,-.1,.14,.1,.396,.408,'o_d_tint'),bx(-.12,-.02,.1,.07,.408,.41,'o_d_white')),.05,.05,25); stop(-r*.8,-r*.8,r*.8,r*.8,0,.39)
    return f
def rounded(r=.4,h=.42,m='o_d_oak'):
    def f(): lathe(0,0,[(r-.01,h-.03),(r,h-.02),(r,h-.004),(r-.006,h)],m,28); [rod((.12*math.cos(a),.12*math.sin(a),h-.03),(r*.75*math.cos(a),r*.75*math.sin(a),0),.01,'o_d_black',6) for a in(0,2.1,4.2)]; stop(-r*.8,-r*.8,r*.8,r*.8,0,h)
    return f
def tv(w=1.25,em=.8):
    h=w*.5625
    def f(): bx(-w/2-.012,-.075,w/2+.012,-.04,-h/2-.012,h/2+.012,'o_d_black'); bx(-.2,-.04,.2,0,-.15,.15,'o_d_black'); im((-w/2,-.0765),(w/2,-.0765),-h/2,h/2,'o_d_scr',(0,.4375,.5,1),em)
    return f
def laptop(): bx(-.16,-.11,.16,.11,0,.014,'alu'); ds(lambda:(bx(-.16,-.006,.16,0,0,.21,'alu'),im((-.15,-.0065),(.15,-.0065),.01,.2,'o_d_scr',(.5,0,1,.5),.8)),0,.12)
def desklamp(): lathe(0,0,[(.07,0),(.07,.015),(.01,.02)],'o_d_black',14); rod((0,0,.015),(0,.1,.32),.008,'o_d_black',6); rod((0,.1,.32),(0,-.12,.42),.008,'o_d_black',6); cone((0,-.12,.43),(0,-.15,.36),.025,.06,'o_d_black',12); lathe(0,-.15,[(.05,.357),(.05,.362)],'o_d_led',12)
def desk_(w=1.3,d=.55):
    def f(): bx(-w/2,-d,w/2,0,.71,.745,'o_d_oakd'); [bx(x-.015,y-.015,x+.015,y+.015,0,.71,'o_d_black') for x in(-w/2+.03,w/2-.03) for y in(-d+.03,-.03)]; bx(w/2-.42,-d+.04,w/2-.05,-.02,.56,.71,'o_d_black'); ds(laptop,-.1,-.27,0,.745); ds(desklamp,-w/2+.16,-.16,0,.745); bx(w/2-.3,-.24,w/2-.1,-.08,.745,.79,'o_d_tint'); stop(-w/2,-d,w/2,0,0,.75)
    return f
def sconce(): bx(-.055,-.11,.055,0,-.06,.06,'o_d_black'); [fl(-.04,-.1,.04,-.02,z,'o_d_led',u) for z,u in((.0605,True),(-.0605,False))]
def kitchen(w,dark=True,fridge=True):   # base units, marble top, light under the wall units
    c,u=('o_d_black','o_d_black') if dark else('o_d_sand','o_d_sand')
    def f():
        bx(-w/2,-.56,w/2,0,.08,.86,c); bx(-w/2,-.5,w/2,0,0,.08,'o_d_black'); bx(-w/2-.005,-.6,w/2+.005,0,.86,.9,'o_d_marb'); n=max(2,round(w/.55)); g=w/n
        for i in range(n): x=-w/2+g*i; bx(x+.006,-.578,x+g-.006,-.56,.1,.85,c); bx(x+.05,-.592,x+g-.05,-.578,.8,.815,'o_d_brass')
        pw((-w/2,-.004),(w/2,-.004),.9,1.45,'o_d_tint' if dark else 'o_d_marb'); bx(-w/2,-.34,w/2,0,1.46,2.12,u); [bx(-w/2+g*i+.006,-.356,-w/2+g*(i+1)-.006,-.34,1.47,2.11,u) for i in range(n)]; bx(-w/2+.03,-.3,w/2-.03,-.27,1.447,1.46,'o_d_led')
        x=-w/2+.42; bx(x-.22,-.48,x+.22,-.12,.86,.903,'steelD'); bx(x-.19,-.45,x+.19,-.15,.88,.9045,'o_d_black'); path([(x,-.08,.9),(x,-.08,1.17),(x,-.14,1.21),(x,-.24,1.2),(x,-.25,1.12)],.011,'o_d_black',8)
        x=w/2-.36; bx(x-.26,-.52,x+.26,-.08,.9,.906,'gloss'); [lathe(a,b_,[(.075,.9065),(.075,.9075)],'steelD',18) for a,b_ in((x-.12,-.19),(x+.12,-.19),(x-.12,-.4),(x+.12,-.4))]
        lathe(.12,-.16,[(.065,.9),(.075,.93),(.06,1.06),(.035,1.09)],'alu',16); [lathe(.33+k*.1,-.13,[(.03,.9),(.035,.99),(.03,.99)],('o_d_white','o_d_tint')[k%2],12) for k in range(2)] if w>1.7 else None
        stop(-w/2,-.58,w/2,0,0,.9); stop(-w/2,-.3,w/2,0,1.5,2.1)
    return f
def fridge_(): bx(-.3,-.6,.3,0,.03,1.8,'gloss'); [bx(-.295,-.625,.295,-.6,a,b_,'gloss') for a,b_ in((.04,1.14),(1.16,1.79))]; [bx(-.27,-.655,-.25,-.625,a,b_,'steel') for a,b_ in((.7,1.1),(1.2,1.5))]; stop(-.3,-.64,.3,0,0,1.8)
def basin(w=.8): bx(-w/2,-.44,w/2,0,.45,.78,'o_d_oakd'); bx(-w/2-.01,-.46,w/2+.01,0,.78,.81,'o_d_marb'); lathe(0,-.23,[(.1,.812),(.17,.83),(.2,.9),(.185,.9),(.15,.84)],'o_d_white',22); path([(0,-.03,.95),(0,-.15,.95),(0,-.16,.92)],.012,'o_d_black',8); bx(-w/2,-.025,w/2,-.005,1.1,1.95,'o_d_led'); mirr(-w/2+.02,w/2-.02,-.035,1.12,1.93); lathe(w/2-.1,-.12,[(.03,.81),(.03,.93),(.012,.95),(.012,.98)],'o_d_tint',12); stop(-w/2,-.46,w/2,0,0,.9)
def toilet(): bx(-.27,-.12,.27,0,0,1.15,'o_d_marb'); sq(0,-.36,.33,.18,.27,.1,'o_d_white',.5,.8,20,8); sq(0,-.37,.435,.185,.255,.018,'o_d_white',.5,.8,20,6); bx(-.12,-.127,.12,-.12,.92,1.06,'o_d_black'); stop(-.2,-.62,.2,0,0,.45)
def bath(w,d,s0):   # a bathroom from 0,0 to w,d. its door opening is in the side x=0, from s0 to s0+.8. shower at the far end
    H=2.45; m='o_d_marb'; g=w-.92
    fl(0,0,w,d,.006,'o_d_slate'); fl(0,0,w,d,H,'o_d_ceil',False); pw((0,d),(w,d),0,H,m); pw((w,d),(w,0),0,H,'o_d_tint'); pw((w,0),(0,0),0,H,m); pw((0,0),(0,d),0,H,m,[(s0,s0+.8,0,2.08)])
    ds(basin,.74,d-.005); ds(toilet,1.6 if w>2.7 else 1.5,d)
    bx(g-.005,d*.44,g+.005,d,.03,2.05,'glass'); bx(g-.012,d*.44-.012,g+.012,d*.44+.012,0,2.07,'o_d_black'); bx(g-.012,d*.44,g+.012,d,2.05,2.075,'o_d_black'); stop(g-.02,d*.44,g+.02,d,0,2.05)
    path([(w-.03,d*.6,1.0),(w-.05,d*.6,2.12),(w-.36,d*.6,2.14)],.011,'o_d_black',8); disc((w-.36,d*.6,2.1),(w-.36,d*.6,2.125),.12,'o_d_black',22); bx(w-.05,d*.6-.1,w-.02,d*.6+.1,1.05,1.1,'o_d_black'); bx(w-.1,d*.2,w,d*.36,1.1,1.12,'o_d_black'); [lathe(w-.05,d*(.23+.05*k),[(.022,1.12),(.022,1.27),(.01,1.29)],('o_d_tint','o_d_white')[k%2],10) for k in range(3)]
    for x,y in((.7,d*.45),(1.6,d*.45),(w-.45,d*.5)): spot_(x,y,H)
    bx(w-.02,.02,w-.005,d-.02,H-.05,H-.03,'o_d_led'); rod((.2,.07,1.25),(.62,.07,1.25),.009,'o_d_black',8); bx(.24,.055,.58,.085,.75,1.262,'o_d_tintc')
def bed(l,w,at_right=True):   # platform with light below it. the pillows lie at +x, or at +y when you turn it
    bx(0,.03,l,w-.0,.09,.3,'o_d_black'); bx(.06,.09,l,w-.06,.05,.085,'o_d_led'); sq(l/2+.02,w/2,.42,l/2-.03,w/2-.03,.14,'o_d_bed',.18,.14,28,8); sq(l*.36,w/2,.47,l*.37,w/2+.0,.125,'o_d_bed2',.25,.16,28,8); sq(l*.16,w/2,.5,.19,w/2+.012,.115,'o_d_tintc',.3,.16,24,8)
    for y in(w*.27,w*.73): ds(lambda:sq(0,0,0,.13,w*.215,.2,'o_d_bed',.6,.5,16,8),l-.2,y,0,.68); ds(lambda:sq(0,0,0,.09,w*.16,.15,'o_d_char',.7,.5,14,8),l-.42,y,0,.66)
    sit_(l*.4,.22,.56,-90); stop(0,0,l,w,0,.55)
def window(w,x0,x1,z0,z1,m='o_d_wall'):   # the outer wall along y=0, seen from the room
    pw((w,0),(0,0),0,HM_,m,[(w-x1,w-x0,z0,z1)]); d=-.1; add([(x0,0,z0),(x1,0,z0),(x1,d,z0),(x0,d,z0)],[(3,2,1,0)],'o_d_black'); add([(x0,0,z1),(x1,0,z1),(x1,d,z1),(x0,d,z1)],[(0,1,2,3)],'o_d_black'); pw((x0,d),(x0,0),z0,z1,'o_d_black'); pw((x1,0),(x1,d),z0,z1,'o_d_black')
    frame((x0,-.06),(x1,-.06),z0,z1,.05,.06,mull=max(2,round((x1-x0)/1.1))); glaz((x1,-.06),(x0,-.06),z0,z1); cw((0,-.06),(w,-.06),0,HM_)
def shellroom(w,d,door,floor_='o_d_oak'):   # floor, side walls and the wall with the door, and what stops you
    fl(0,0,w,d,0,floor_); stop(-.06,-.1,w+.06,d+.1,-.2,0); stop(-.06,-.1,w+.06,d+.1,HM_,HM_+.1); cw((-.06,0),(-.06,d),0,HM_); cw((w+.06,0),(w+.06,d),0,HM_); pw((0,d),(w,d),0,HM_,'o_d_wall',[(*door,0,DOORH)]); bx(0,d-.012,door[0]-.07,d,0,.07,'o_d_black') if door[0]>.1 else None

# ---------------------------------------------------------------- the rooms. y=0 is the window, the door is at the far end on the left
def roomA():   # the owner's first photo: bed in a black niche, round light on the wall behind it, sofa on a wall in one strong colour
    w,d=AW,AD; shellroom(w,d,ADOOR); window(w,.55,3.8,.28,2.5); yb=5.25; xb=1.55
    pw((0,0),(0,d),0,HM_,'o_d_wall'); pw((w,d),(w,0),0,HM_,'o_d_tint'); fl(0,0,w,3.3,HM_,'o_d_ceil',False); fl(0,3.3,w,d,2.6,'o_d_ceil',False); pw((0,3.3),(w,3.3),2.6,HM_,'o_d_ceil'); bx(.05,3.2,w-.05,3.23,HM_-.05,HM_-.02,'o_d_led')
    # the block of the bathroom, and the niche in front of it
    pw((xb,yb),(w,yb),0,2.6,'o_d_black'); im((2.17,yb-.004),(w,yb-.004),.3,2.6,'o_d_swirl',(.0,.0,.9524,1)); pw((xb,d),(xb,yb),0,2.6,'o_d_black',[(d-yb-.35-.8,d-yb-.35,0,2.08)]); cw((xb,yb+.06),(w,yb+.06),0,2.6); cw((xb+.06,yb),(xb+.06,d),0,2.6,[(.35,1.15,0,2.08)]); ds(lambda:bath(w-xb-.12,d-yb-.12,.23),xb+.12,yb+.12)
    for y in(yb+.35,yb+1.15): bx(xb-.01,y-.03,xb+.12,y+.03,0,2.11,'o_d_black')
    bx(xb-.01,yb+.32,xb+.12,yb+1.18,2.08,2.11,'o_d_black'); ds(lambda:bed(2.16,1.5),2.2,3.72)
    bx(xb,3.7,2.17,yb,0,2.6,'o_d_black'); mirr(xb+.05,2.12,3.683,.06,2.54); [bx(xb-.018,3.72+.51*i,xb,4.2+.51*i,.05,2.55,'o_d_black') for i in range(3)]; [bx(xb-.045,y,xb-.018,y+.018,.9,1.35,'o_d_brass') for y in(4.17,4.24,5.19)]; stop(xb-.03,3.68,2.17,yb,0,2.6)
    frame((3.05,3.64),(w-.01,3.64),0,2.6,.035,.035,sill=False); bx(3.05,3.625,w,3.655,.98,1.015,'o_d_black'); bx(3.085,3.635,w-.03,3.645,.05,.98,'o_d_frost'); [bx(3.085+k*.062,3.628,3.095+k*.062,3.652,.05,.98,'o_d_black') for k in range(1,20)]; stop(3.03,3.61,w,3.67,0,1.0); stop(3.03,3.61,3.09,3.67,1,2.6)
    ds(sconce,w-.02,4.9,-90,1.45)
    # living room
    ds(sofa(2.25),w-.02,1.95,-90); bx(1.55,.85,3.35,3.05,.002,.014,'o_d_rug'); ds(coffee(),2.45,1.95); [ds(sconce,w,y,-90,1.95) for y in(2.55,2.98)]
    bx(w-.035,.85,w,2.35,1.33,1.7,'o_d_black'); im((w-.037,2.3),(w-.037,.9),1.375,1.655,'o_d_pano',em=.7); 
    ds(tv(1.3),0,2.5,90,1.45); bx(0,1.85,.24,3.15,.78,.83,'o_d_black'); bx(.02,1.9,.05,3.1,.772,.78,'o_d_led'); bx(.05,2.2,.2,2.42,.83,.88,'o_d_tint'); lathe(.13,2.9,[(.04,.83),(.055,.9),(.025,1.0),(.03,1.02)],'o_d_white',16); stop(0,1.85,.22,3.15,.7,.85)
    ds(desk_(1.25),0,.95,90); ds(seat_(),.72,.95,100); ds(kitchen(1.5),0,4.3,90); pot(.25,3.36,1.15,.13,seed=3)
    [curtain(a,b_,.12,.02,HM_-.03) for a,b_ in((.08,.62),(3.72,4.28))]; bx(.05,.09,w-.05,.15,HM_-.03,HM_,'o_d_black')
    for x,y,z in((1.1,.9,HM_),(1.1,2.4,HM_),(3.1,.9,HM_),(3.1,2.4,HM_),(.8,4.1,2.6),(.8,5.9,2.6),(3.2,4.4,2.6)): spot_(x,y,z)
    bx(1.33,d-.02,1.41,d,1.1,1.22,'o_d_black'); bx(.25,d-.5,1.25,d-.06,.002,.012,'o_d_rug'); [bx(0,y,.09,y+.02,1.72,1.74,'o_d_brass') for y in(5.5,5.7,5.9)]; bx(0,5.4,.02,6.0,1.7,1.76,'o_d_oakd')
def roomB():   # the owner's second photo: pale kitchen with a bar, a partition of steel and ribbed glass that carries the TV, bed behind it
    w,d=BW,BD; shellroom(w,d,BDOOR); window(w,.7,5.2,.28,2.5); yb,x0,x1=3.7,1.5,4.02
    pw((0,0),(0,d),1.3,HM_,'o_d_wall'); pw((0,0),(0,d),0,1.3,'o_d_tint'); pw((w,d),(w,0),1.3,HM_,'o_d_wall'); pw((w,d),(w,0),0,1.3,'o_d_tint'); fl(0,0,w,2.9,HM_,'o_d_ceil',False); fl(0,2.9,w,d,2.6,'o_d_ceil',False); pw((0,2.9),(w,2.9),2.6,HM_,'o_d_ceil'); bx(.05,2.8,w-.05,2.83,HM_-.05,HM_-.02,'o_d_led')
    pw((x0,yb),(x1,yb),0,2.6,'o_d_wall'); pw((x0,yb-.003),(x1,yb-.003),2.1,2.6,'o_d_tint'); pw((x0,d),(x0,yb),0,2.6,'o_d_wall',[(d-yb-.3-.8,d-yb-.3,0,2.08)]); pw((x1,yb),(x1,d),0,2.6,'o_d_black'); cw((x0,yb+.06),(x1,yb+.06),0,2.6); cw((x0+.06,yb),(x0+.06,d),0,2.6,[(.3,1.1,0,2.08)]); cw((x1-.06,yb),(x1-.06,d),0,2.6); ds(lambda:bath(x1-x0-.24,d-yb-.12,.18),x0+.12,yb+.12)
    for y in(yb+.3,yb+1.1): bx(x0-.01,y-.03,x0+.12,y+.03,0,2.11,'o_d_black')
    bx(x0-.01,yb+.27,x0+.12,yb+1.13,2.08,2.11,'o_d_black')
    ds(kitchen(1.85,False),2.43,yb); ds(fridge_,3.69,yb-.01); bx(1.6,1.72,3.15,2.12,.98,1.02,'o_d_white'); [bx(x,1.78,x+.05,2.06,0,.98,'o_d_white') for x in(1.66,3.04)]; stop(1.6,1.72,3.15,2.12,0,1.02); [ds(barstool(),x,1.5,180) for x in(2.05,2.7)]
    # the bed, its head at the wall of the corridor
    ds(lambda:bed(2.05,1.5),4.1+1.5,3.02,90); pw((x1,d-.004),(w,d-.004),0,2.6,'o_d_black'); im((4.03,d-.008),(w,d-.008),.55,2.2,'o_d_swirl',(.0,.0,1,1)); ds(sconce,w,3.35,-90,1.3)
    # the partition
    y0,y1=1.75,yb; px=x1-.03; frame((px,y0),(px,y1),0,2.6,.045,.045,sill=False); [bx(px-.02,y-.02,px+.02,y+.02,0,2.6,'o_d_black') for y in(2.4,2.95)]; bx(px-.02,y0,px+.02,2.4,1.3,1.34,'o_d_black'); bx(px-.02,y0,px+.02,y1,.0,.05,'o_d_black')
    [bx(px-.008,y0+.05+k*.055,px+.008,y0+.062+k*.055,1.34,2.55,'o_d_black') for k in range(1,11)]; bx(px-.006,y0+.03,px+.006,2.39,.05,1.3,'o_d_frost'); bx(px-.02,2.42,px+.02,2.93,.05,2.55,'o_d_sand'); bx(px-.006,2.97,px+.006,y1,.05,2.55,'o_d_frost'); stop(px-.03,y0,px+.03,y1,0,2.6); ds(tv(1.05),px-.02,2.3,-90,1.55)
    # living room
    ds(sofa(2.25),.02,1.55,90); bx(.95,.35,2.75,1.2,.002,.014,'o_d_rug'); ds(rounded(.36),1.5,.82); ds(desk_(1.2,.5),w,1.0,-90); ds(seat_(),w-.75,1.0,-80)
    bx(0,2.85,.48,4.05,0,2.55,'o_d_oakd'); [bx(.48,2.87+.6*i,.5,3.43+.6*i,.05,2.5,'o_d_oakd') for i in range(2)]; ds(lambda:mirr(2.92,3.38,-.512,.1,2.45),0,0,90); [bx(.5,y,.53,y+.018,.95,1.4,'o_d_black') for y in(3.42,3.49)]; stop(0,2.85,.52,4.05,0,2.55)
    [curtain(a,b_,.12,.02,HM_-.03) for a,b_ in((.1,.8),(5.0,5.6))]; bx(.05,.09,w-.05,.15,HM_-.03,HM_,'o_d_black'); pot(3.35,.4,1.2,.14,seed=8); bx(0,1.0,.02,2.1,1.55,2.35,'o_d_black'); im((.022,1.03),(.022,2.07),1.58,2.32,'o_d_art',(.5,.1,1,.45))
    [ds(sconce,0,y,90,2.0) for y in(.62,2.45)]
    for x,y,z in((1.2,.9,HM_),(2.9,.9,HM_),(4.8,.9,HM_),(1.2,2.3,HM_),(2.9,2.4,HM_),(1.0,4.7,2.6),(4.85,3.4,2.6)): spot_(x,y,z)
    bx(.45,d-.55,1.35,d-.08,.002,.012,'o_d_rug')

# ---------------------------------------------------------------- the gym
def rail_(x0,y,x1,z0,z1): [path([(x0,s*y,z0),(x0+.05,s*y,z1),(x1,s*y,z1-.05)],.018,'steelD',8) for s in(-1,1)]
def treadmill(): bx(-.4,-1.75,.4,-.15,.06,.2,'o_d_black'); bx(-.26,-1.72,.26,-.35,.2,.206,'o_d_rub'); [bx(s*.33-.06,-1.72,s*.33+.06,-.2,.2,.225,'steelD') for s in(-1,1)]; bx(-.36,-.42,.36,-.12,.2,.32,'o_d_grey'); [rod((s*.36,-.2,.2),(s*.36,-.3,1.25),.028,'steelD',10) for s in(-1,1)]; bx(-.4,-.4,.4,-.27,1.12,1.2,'o_d_black'); [rod((s*.36,-.32,1.02),(s*.36,-.85,1.0),.02,'o_d_black',8) for s in(-1,1)]; ds(lambda:(bx(-.28,-.02,.28,.02,0,.34,'o_d_black'),im((-.26,-.021),(.26,-.021),.02,.32,'o_d_scr',(.5,.5,1,1),.9)),0,-.3,0,1.2); stop(-.42,-1.75,.42,-.1,0,.22); stop(-.42,-.45,.42,-.1,.2,1.5)
def bike(): bx(-.25,-.98,.25,-.9,0,.06,'o_d_black'); bx(-.25,-.12,.25,-.04,0,.06,'o_d_black'); bx(-.05,-.95,.05,-.08,.04,.12,'o_d_grey'); disc((-.05,-.28,.33),(.05,-.28,.33),.25,'steelD',24); disc((-.055,-.28,.33),(.055,-.28,.33),.07,'o_d_mint',16); rod((0,-.7,.1),(0,-.72,.88),.035,'o_d_black',10); sq(0,-.76,.92,.11,.16,.045,'o_d_char',.5,.7,14,6); rod((0,-.4,.1),(0,-.2,1.05),.035,'o_d_black',10); path([(-.24,-.42,1.12),(-.2,-.22,1.08),(.2,-.22,1.08),(.24,-.42,1.12)],.018,'o_d_black',8); disc((-.1,-.52,.32),(.1,-.52,.32),.09,'o_d_black',14); ds(lambda:im((-.13,0),(.13,0),0,.18,'o_d_scr',(.5,.5,1,1),.9),0,-.24,0,1.12); bx(-.14,-.235,.14,-.21,1.11,1.31,'o_d_black'); sit_(0,-.76,.98,90); stop(-.25,-.98,.25,-.05,0,1.1)
def cross(): bx(-.32,-1.6,.32,-1.5,0,.07,'o_d_black'); bx(-.32,-.12,.32,-.02,0,.07,'o_d_black'); bx(-.05,-1.55,.05,-.05,.05,.13,'o_d_grey'); disc((-.09,-.35,.42),(.09,-.35,.42),.3,'o_d_black',26); disc((-.095,-.35,.42),(.095,-.35,.42),.16,'o_d_mint',22); rod((0,-.4,.4),(0,-.5,1.4),.04,'steelD',10); [(rod((s*.2,-.35,.3+.1*s),(s*.2,-1.45,.24),.03,'steelD',8),bx(s*.2-.09,-1.15,s*.2+.09,-.8,.3+.05*s,.34+.05*s,'o_d_black'),path([(s*.24,-.45,.5),(s*.26,-.55,1.2),(s*.22,-.75,1.6)],.02,'o_d_black',8)) for s in(-1,1)]; bx(-.16,-.52,.16,-.48,1.35,1.6,'o_d_black'); im((-.14,-.522),(.14,-.522),1.38,1.57,'o_d_scr',(.5,.5,1,1),.9); stop(-.32,-1.6,.32,0,0,1.4)
def rower(): bx(-.05,-2.1,.05,-.3,.24,.31,'steelD'); bx(-.28,-2.1,.28,-2.03,0,.05,'o_d_black'); rod((0,-2.06,.05),(0,-2.06,.27),.025,'o_d_black',8); bx(-.3,-.5,.3,-.43,0,.05,'o_d_black'); rod((0,-.46,.05),(0,-.4,.3),.03,'o_d_black',8); disc((-.07,-.25,.36),(.07,-.25,.36),.27,'o_d_black',26); sq(0,-1.5,.35,.15,.14,.035,'o_d_char',.4,.6,14,6); [bx(s*.13-.05,-.78,s*.13+.05,-.7,.2,.42,'o_d_black') for s in(-1,1)]; rod((-.22,-.62,.52),(.22,-.62,.52),.015,'o_d_mint',8); rod((0,-.2,.5),(0,-.3,.95),.02,'o_d_black',8); bx(-.1,-.33,.1,-.3,.9,1.05,'o_d_black'); sit_(0,-1.5,.4,90); stop(-.25,-2.1,.25,0,0,.38)
def plates(x,y,z,s,k=2): [disc((x+s*.055*i,y,z),(x+s*(.055*i+.045),y,z),(.225,.225,.17,.12)[i],('o_d_black','o_d_mint','o_d_black','o_d_red')[i],26) for i in range(k)]
def barbell(z,y,k=2): rod((-1.1,y,z),(1.1,y,z),.015,'steel',10); [(rod((s*.68,y,z),(s*1.1,y,z),.025,'steel',10),plates(s*.7,y,z,s,k)) for s in(-1,1)]
def benchp(back=0):   # a flat bench, lying along y
    bx(-.13,-.55,.13,.55,.4,.47,'o_d_char'); sq(0,0,.45,.15,.58,.045,'o_d_char',.2,.15,18,6); [(bx(-.25,y-.03,.25,y+.03,0,.04,'o_d_black'),bx(-.03,y-.03,.03,y+.03,.04,.42,'o_d_black')) for y in(-.42,.42)]; sit_(0,-.3,.5); stop(-.18,-.58,.18,.58,0,.48)
def press(): ds(benchp,0,-.75); [(bx(s*.55-.035,-.2,s*.55+.035,-.13,0,1.15,'o_d_black'),bx(s*.55-.035,-.55,s*.55+.035,.2,0,.05,'o_d_black'),bx(s*.55-.03,-.25,s*.55+.03,-.2,1.0,1.03,'steel'),stop(s*.55-.05,-.55,s*.55+.05,.2,0,1.2)) for s in(-1,1)]; barbell(1.05,-.23,3); stop(-1.1,-.4,-.6,-.05,.8,1.3); stop(.6,-.4,1.1,-.05,.8,1.3)
def cage():   # power rack with a bar
    for x in(-.6,.6):
        for y in(-1.2,-.05): bx(x-.035,y-.035,x+.035,y+.035,0,2.35,'o_d_black'); stop(x-.05,y-.05,x+.05,y+.05,0,2.35)
        bx(x-.03,-1.17,x+.03,-.08,2.27,2.34,'o_d_black'); bx(x-.03,-1.17,x+.03,-.08,0,.06,'o_d_black'); bx(x-.02,-1.15,x+.02,-.1,.75,.8,'steel'); [bx(x-.036,-1.236,x+.036,-1.234,.3+.1*k,.33+.1*k,'steel') for k in range(18)]; plates(x+(.04 if x>0 else -.04),-.05,.6,1 if x>0 else -1,2); plates(x+(.04 if x>0 else -.04),-.05,1.15,1 if x>0 else -1,3)
    for y,z in((-1.2,2.3),(-.05,2.3)): bx(-.6,y-.03,.6,y+.03,z-.03,z+.03,'o_d_black')
    rod((-.6,-1.28,2.2),(.6,-1.28,2.2),.018,'steel',10); barbell(1.35,-1.27,2); bx(-.8,-1.6,.8,.1,.0,.025,'o_d_rub'); stop(-1.1,-1.35,-.62,-1.2,1,1.6); stop(.62,-1.35,1.1,-1.2,1,1.6)
def stack(x,y,w=.28,h=1.3): [bx(x-w/2,y-.09,x+w/2,y+.09,.12+k*.05,.165+k*.05,'o_d_black' if k!=9 else 'o_d_mint') for k in range(int((h-.3)/.05))]; [rod((x+s*.09,y,.08),(x+s*.09,y,2.1),.012,'steel',8) for s in(-1,1)]
def cable():   # two towers with pulleys and a bar for pull-ups between them
    for s in(-1,1): x=s*1.35; [bx(x+a-.03,-.45+b_-.03,x+a+.03,-.45+b_+.03,0,2.3,'o_d_black') for a,b_ in((-.18,.3),(.18,.3))]; bx(x-.25,-.65,x+.25,-.05,0,.07,'o_d_black'); bx(x-.22,-.2,x+.22,-.1,2.24,2.32,'o_d_black'); stack(x,-.15); rod((x-s*.12,-.42,.06),(x-s*.12,-.42,2.28),.022,'steel',10); bx(x-s*.12-.05,-.5,x-s*.12+.05,-.36,1.5,1.65,'o_d_grey'); path([(x-s*.12,-.5,1.55),(x-s*.3,-.66,1.3)],.005,'o_d_black',6); rod((x-s*.36,-.62,1.24),(x-s*.24,-.72,1.26),.016,'o_d_mint',8); stop(x-.28,-.68,x+.28,0,0,2.3)
    bx(-1.35,-.2,1.35,-.12,2.24,2.32,'o_d_black'); [rod((s*.3,-.16,2.24),(s*.55,-.42,2.12),.017,'steel',8) for s in(-1,1)]; rod((-.55,-.42,2.12),(.55,-.42,2.12),.017,'steel',8)
def pulldown(): stack(0,-.15); bx(-.3,-.05,.3,0,0,2.2,'o_d_black'); bx(-.05,-1.4,.05,-.1,.0,.08,'o_d_black'); bx(-.04,-1.15,.04,-.05,2.12,2.2,'o_d_black'); bx(-.03,-1.1,.03,-1.04,.06,.44,'o_d_black'); sq(0,-1.08,.48,.2,.19,.045,'o_d_char',.3,.3,16,6); [disc((s*.05,-.82,.66),(s*.24,-.82,.66),.06,'o_d_char',14) for s in(-1,1)]; rod((0,-.82,.08),(0,-.82,.66),.025,'o_d_black',8); path([(0,-1.1,2.12),(0,-1.1,1.85)],.005,'o_d_black',6); path([(-.55,-1.1,1.74),(-.35,-1.1,1.85),(.35,-1.1,1.85),(.55,-1.1,1.74)],.015,'steel',8); sit_(0,-1.08,.54,90); stop(-.3,-1.3,.3,0,0,.5); stop(-.3,-.3,.3,0,.5,2.2)
def legpress(): bx(-.4,-2.1,.4,-1.9,0,.08,'o_d_black'); bx(-.5,-.3,.5,-.1,0,.08,'o_d_black'); [bx(s*.42-.03,-2.05,s*.42+.03,-.1,.08,.14,'o_d_black') for s in(-1,1)]; [rod((s*.36,-1.45,.35),(s*.36,-.1,1.55),.03,'steel',10) for s in(-1,1)]; ds(lambda:sq(0,0,0,.24,.09,.42,'o_d_char',.25,.3,16,8),0,-1.95,0,.62); sq(0,-1.62,.33,.24,.26,.06,'o_d_char',.3,.3,16,6); add([(-.36,-.75,.75),(.36,-.75,.75),(.36,-.5,1.35),(-.36,-.5,1.35),(-.36,-.71,.73),(.36,-.71,.73),(.36,-.46,1.33),(-.36,-.46,1.33)],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],'steelD'); [plates(s*.42,-.5,1.05,s,2) for s in(-1,1)]; stop(-.45,-2.1,.45,-.1,0,.9); stop(-.6,-.85,.6,-.1,.9,1.5)
def dumb(x,y,z,k): r=.045+.007*k; [disc((x,y+s*.06,z),(x,y+s*(.1+.008*k),z),r,'o_d_black',12) for s in(-1,1)]; rod((x,y-.07,z),(x,y+.07,z),.014,'steel',8)
def dumbrack(n=9,w=2.6):
    for z,y in((.35,-.42),(.68,-.3),(1.0,-.18)): bx(-w/2,y-.17,w/2,y+.13,z,z+.03,'steelD'); [dumb(-w/2+.17+(w-.34)*i/(n-1),y,z+.03+.045+.007*(6-6*(z>.4)*.5-3*(z>.9)),6-3*(z>.4)-2*(z>.9)) for i in range(n)]
    [(bx(s*(w/2)-.03,-.5,s*(w/2)+.03,0,0,.05,'o_d_black'),bx(s*(w/2)-.03,-.09,s*(w/2)+.03,-.03,.05,1.12,'o_d_black')) for s in(-1,1)]; stop(-w/2,-.6,w/2,0,0,1.1)
def kettles():
    bx(-.7,-.4,.7,0,.28,.31,'steelD'); bx(-.7,-.4,.7,0,.68,.71,'steelD'); [bx(s*.68-.02,-.38,s*.68+.02,-.02,0,.71,'o_d_black') for s in(-1,1)]
    for z in(.31,.71): [(sq(-.55+.22*i,-.2,z+.08,.075,.075,.08,('o_d_black','o_d_mint','o_d_red','o_d_black','o_d_brass','o_d_black')[i],.9,1,14,8),path([(-.55+.22*i-.045,-.2,z+.14),(-.55+.22*i-.04,-.2,z+.21),(-.55+.22*i+.04,-.2,z+.21),(-.55+.22*i+.045,-.2,z+.14)],.012,'steelD',6)) for i in range(6)]
    stop(-.7,-.4,.7,0,0,.9)
def bagpost(): bx(-.05,-.1,.05,0,0,2.6,'o_d_black'); bx(-.04,-.7,.04,0,2.5,2.58,'o_d_black'); rod((0,-.62,2.5),(0,-.62,2.0),.008,'steel',6); lathe(0,-.62,[(.1,.75),(.17,.8),(.18,1.4),(.17,1.92),(.08,2.0)],'o_d_red',22); lathe(0,-.62,[(.182,1.3),(.182,1.42)],'o_d_white',22); stop(-.18,-.8,.18,0,0,2)
def gym(x0,y0,x1,y1,h):   # the room from x0 to x1. windows at y0, the corridor at y1
    fl(x0,y0,x1,y1,.0,'o_d_rub'); w=x1-x0; bx(x0+.6,y0+2.9,x1-1.0,y0+3.0,.001,.006,'o_d_mint'); mats=((x1-5.6,y0+.55),(x1-4.4,y0+.55),(x1-3.2,y0+.55),(x1-2.0,y0+.55))
    for i in range(6): ds(treadmill,x0+1.1+1.15*i,y0+.35,180)   # you run towards the garden
    for i in range(3): ds(cross,x0+8.3+1.05*i,y0+.35,180)
    for i in range(4): ds(bike,x0+11.6+.85*i,y0+.35,180)
    for i in range(2): ds(rower,x0+15.4+1.0*i,y0+.35,180)
    ds(cage,x0+1.7,y1-.25); ds(cage,x0+4.6,y1-.25); ds(press,x0+7.6,y1-.4); ds(press,x0+10.3,y1-.4)
    for i,(x,c) in enumerate(zip(mats,('o_d_mint','o_d_rust','o_d_mint','o_d_rust'))): bx(x[0]-.32,x[1],x[0]+.32,x[1]+1.8,.002,.014,c)
    ds(lambda:lathe(0,0,[(.09,0),(.09,.62)],'o_d_mint',14),x1-.35,y0+.4); [sq(x1-.45,y0+1.15+.72*k,.33,.33,.33,.33,c,1,1,22,14) for k,c in enumerate(('o_d_mint','o_d_grey','o_d_rust'))]; stop(x1-.78,y0+.8,x1-.1,y0+2.95,0,.6)
def gymback(x0,x1,y1): ds(lambda:dumbrack(11,3.0),x0+1.7,y1-.2); ds(cable,x0+5.2,y1-.15); ds(pulldown,x0+7.9,y1-.15); ds(legpress,x0+9.4,y1-.15)

# ---------------------------------------------------------------- the other rooms for everybody
def dine(n=2,l=2.4,m='o_d_oakd'):   # a long table along x with n chairs on each side
    def f(): bx(-l/2,-.42,l/2,.42,.71,.75,m); [bx(s*(l/2-.25)-.03,-.36,s*(l/2-.25)+.03,.36,0,.71,'o_d_black') for s in(-1,1)]; [ds(seat_(('o_d_char','o_d_rust')[(i+(s>0))%2]),-l/2+l*(i+.5)/n,s*.68,0 if s>0 else 180) for i in range(n) for s in(-1,1)]; stop(-l/2,-.42,l/2,.42,0,.75)
    return f
def pend(x,y,z,h=.9,r=.19,m='o_d_black',c=HM_): rod((x,y,z+.2),(x,y,c),.004,'o_d_black',4); lathe(x,y,[(r,z),(r*.92,z+.08),(r*.4,z+.18),(.03,z+.22)],m,20); add([(x+r*.9*math.cos(-a*math.pi/8),y+r*.9*math.sin(-a*math.pi/8),z+.004) for a in range(16)],[tuple(range(16))],'o_d_led')
def shelf_(w=1.8,h=2.1,m='o_d_oakd'):
    def f():
        bx(-w/2,-.02,w/2,0,0,h,m); n=5; [bx(-w/2,-.32,w/2,0,z*h/n,z*h/n+.03,m) for z in range(n+1)]; [bx(x-.015,-.32,x+.015,0,0,h+.03,m) for x in(-w/2,0,w/2)]
        for k in range(n): im((-w/2+.03,-.2),(w/2-.03 if k%2 else .3,-.2),k*h/n+.03,k*h/n+.32,'o_d_books',(.1*k,0,.1*k+(.5 if k%2 else .3),1))
        lathe(w/2-.3,-.17,[(.05,.445),(.08,.5),(.03,.62),(.04,.64)],'o_d_rust',16); stop(-w/2,-.32,w/2,0,0,h)
    return f
def station(em=1): ds(desk_(1.3,.65),0,0); bx(-.3,-.16,.3,-.13,.88,1.24,'o_d_black'); im((-.285,-.1605),(.285,-.1605),.9,1.22,'o_d_scr',(.5,0,1,.5),.8); bx(-.02,-.13,.02,-.1,.75,1.0,'o_d_black'); bx(-.1,-.2,.1,-.05,.745,.755,'o_d_black')
def washer(k=0): bx(-.3,-.62,.3,0,0,.86,'o_d_white'); disc((0,-.655,.42),(0,-.62,.42),.2,'o_d_black',26); disc((0,-.662,.42),(0,-.655,.42),.155,'gloss',26); bx(-.28,-.63,.28,-.62,.72,.84,'o_d_grey'); disc((-.18,-.645,.78),(-.18,-.63,.78),.03,'steel',14); bx(.0,-.633,.2,-.63,.75,.81,'o_d_led')
def laundry(x0,x1,y):   # washers below, dryers on top of them
    n=int((x1-x0)/.63)
    for i in range(n): ds(washer,x0+.32+.63*i,y); ds(washer,x0+.32+.63*i,y,0,.88)
    stop(x0,y-.65,x0+.63*n,y,0,1.8)
def pool():   # billiard table along x
    bx(-1.25,-.68,1.25,.68,.55,.78,'o_d_oakd'); bx(-1.12,-.55,1.12,.55,.78,.785,'o_d_felt'); [bx(*q,.78,.83,'o_d_oakd') for q in((-1.25,-.68,1.25,-.55),(-1.25,.55,1.25,.68),(-1.25,-.55,-1.12,.55),(1.12,-.55,1.25,.55))]; [bx(sx*1.05-.07,sy*.5-.07,sx*1.05+.07,sy*.5+.07,0,.55,'o_d_black') for sx in(-1,1) for sy in(-1,1)]; [lathe(x,y,[(.06,.831),(.06,.832)],'o_d_black',14) for x in(-1.13,0,1.13) for y in(-.57,.57)]
    c=['o_d_red','o_d_brass','o_d_mint','o_d_black','o_d_rust','o_d_white']; k=0
    for i in range(5):
        for j in range(i+1): sq(.45+i*.052,(j-i/2)*.06,.812,.027,.027,.027,c[k%6],1,1,10,6); k+=1
    sq(-.6,.05,.812,.027,.027,.027,'o_d_white',1,1,10,6); rod((-1.0,.12,.85),(-.65,.06,.83),.009,'o_d_oakd',8); stop(-1.25,-.68,1.25,.68,0,.83)
def soccer():   # table football along x
    bx(-.7,-.38,.7,.38,.55,.9,'o_d_black'); bx(-.62,-.31,.62,.31,.9,.902,'o_d_felt'); bx(-.72,-.4,.72,-.35,.86,.97,'o_d_oakd'); bx(-.72,.35,.72,.4,.86,.97,'o_d_oakd'); [bx(sx*.62-.04,sy*.3-.04,sx*.62+.04,sy*.3+.04,0,.55,'o_d_black') for sx in(-1,1) for sy in(-1,1)]
    for i in range(8): x=-.54+.155*i; g=1 if i%2 else -1; rod((x,-.6 if g>0 else -.45,.98),(x,.45 if g>0 else .6,.98),.008,'steel',8); rod((x,g*-.62,.98),(x,g*-.5,.98),.016,'o_d_black',8); [bx(x-.013,y-.018,x+.013,y+.018,.91,1.02,'o_d_red' if i%2 else 'baf') for y in(-.18,0,.18)]
    stop(-.7,-.42,.7,.42,0,.95)
def reception(): bx(-1.6,-.75,1.6,-.68,0,1.1,'o_d_slats'); [bx(-1.6+.08*k,-.775,-1.56+.08*k,-.75,.03,1.08,'o_d_oakd') for k in range(40)]; bx(-1.65,-.82,1.65,-.4,1.1,1.14,'o_d_marb'); bx(-1.6,-.68,1.6,.0,.72,.75,'o_d_oakd'); bx(-1.6,-.7,1.6,-.66,.02,.05,'o_d_led'); [ds(laptop,x,-.25,180,.75) for x in(-.6,.7)]; lathe(1.2,-.6,[(.05,1.14),(.07,1.2),(.04,1.36)],'o_d_rust',16); leafy_(1.2,-.6,1.32,.3,9,.24,seed=6); stop(-1.65,-.82,1.65,0,0,1.14)
def mailbox(n=12,m=5): bx(-n*.1,-.3,n*.1,0,.5,.5+m*.26,'o_d_black'); [bx(-n*.1+.2*i+.008,-.312,-n*.1+.2*i+.192,-.3,.508+.26*j,.752+.26*j,'o_d_brass' if (i*3+j*5)%11==0 else 'o_d_grey') for i in range(n) for j in range(m)]; stop(-n*.1,-.31,n*.1,0,0,1.8)
def island(w=2.6): bx(-w/2,-.45,w/2,.45,0,.88,'o_d_tintw'); bx(-w/2-.05,-.5,w/2+.05,.5,.88,.93,'o_d_marb'); lathe(.5,0,[(.05,.93),(.17,.97),(.2,1.02),(.18,1.02)],'o_d_white',20); [sq(.5+.09*math.cos(a),.09*math.sin(a),1.03,.045,.045,.045,c,1,1,10,6) for a,c in((0,'o_d_rust'),(2,'o_d_red'),(4,'o_d_rust'))]; stop(-w/2,-.5,w/2,.5,0,.93)

# ---------------------------------------------------------------- the floors of a bar
SX0,SX1=29.0,33.0; VB=15.53
def hole(x,w,z=2.5): return (x,x+w,0,z)
def outerwin(x0,x1,v,out,h,m='o_d_wall',ops=(),wins=()):   # the outer wall of a big room at v. out: -1 when the garden lies at smaller v. ops: door openings, wins: windows from x to x
    H=[(a,b_,0,2.5) for a,b_ in ops]+[(a,b_,.35,2.5) for a,b_ in wins]; L=x1-x0
    if out<0: pw((x1,v),(x0,v),0,h,m,[(x1-b_,x1-a,c,d) for a,b_,c,d in H])
    else: pw((x0,v),(x1,v),0,h,m,[(a-x0,b_-x0,c,d) for a,b_,c,d in H])
    for a,b_ in wins: y=v+out*.05; frame((a,y),(b_,y),.35,2.5,.05,.1,mull=max(1,round((b_-a)/1.25))); glaz((b_,y),(a,y),.35,2.5) if out<0 else glaz((a,y),(b_,y),.35,2.5)
def portal(x0,x1,v,k,h,face_,glass=0):   # the opening of a big room to the corridor: steel frame and its name above. face_: -1 when you read it from smaller v
    fl(x0,v-.1,x1,v+.1,.002,'o_d_black'); frame((x0,v),(x1,v),0,2.5,.06,.2,sill=False); c=(x0+x1)/2; y=v+face_*.075
    if h>2.6: s=(c-.62,c+.62); p,q=((s[0],y),(s[1],y)) if face_<0 else ((s[1],y),(s[0],y)); bx(c-.66,min(v,y)-.0,c+.66,max(v,y),2.53,2.83,'o_d_black') ; y2=y+face_*.003; p,q=(p[0],y2),(q[0],y2); sign(k,p,q,2.545,2.815)
def corr(h,z0hole,opsF,opsB,doorsA,doorsB,floor_):   # the corridor of one floor. opsF, opsB: openings (x0,x1) in its front and back wall
    a,b_,c=HCOR[0],HCOR[1],HA2; xs=34.4; L=69.1; X0=.14; ce='o_d_ceil'
    fl(X0,a,xs,b_,0,floor_); fl(xs,c,L,b_,0,floor_); fl(X0,a,SX0,b_,h,ce,False); fl(SX0,a,xs,b_,h,ce,False); fl(xs,c,L,b_,h,ce,False)
    top=lambda q:(q[0],q[1],0,2.5 if len(q)<3 else q[2])
    F1=[top(q) for q in opsF if q[1]<=SX0]+[(x+ADOOR[0],x+ADOOR[1],0,DOORH) for x in doorsA if x<SX0]; F2=[top(q) for q in opsF if q[0]>=xs]+[(x+ADOOR[0],x+ADOOR[1],0,DOORH) for x in doorsA if x>=xs]
    pw((SX0,a),(X0,a),0,h,'o_d_wall',[(SX0-q[1],SX0-q[0],*q[2:]) for q in F1]); pw((L,c),(xs,c),0,h,'o_d_wall',[(L-q[1],L-q[0],*q[2:]) for q in F2]); cw((X0,a-.065),(SX0,a-.065),0,h,[(q[0]-X0,q[1]-X0,*q[2:]) for q in F1],.13); cw((xs,c-.065),(L,c-.065),0,h,[(q[0]-xs,q[1]-xs,*q[2:]) for q in F2],.13)
    pw((xs,a),(SX1,a),0,h,'o_d_wall'); pw((xs,c),(xs,a),0,h,'o_d_wall'); cw((SX1,a-.065),(xs,a-.065),0,h,(),.13); cw((xs-.065,c),(xs-.065,a),0,h,(),.13)
    G=[top(q) for q in opsB]+[(x+BW-BDOOR[1],x+BW-BDOOR[0],0,DOORH) for x in doorsB]; pw((X0,b_),(L,b_),0,h,'o_d_wall',[(q[0]-X0,q[1]-X0,*q[2:]) for q in G]); cw((X0,b_+.065),(L,b_+.065),0,h,[(q[0]-X0,q[1]-X0,*q[2:]) for q in G],.13)
    pw((X0,a),(X0,b_),0,h,'o_d_tintw'); pw((L,b_),(L,c),0,h,'o_d_tintw'); cw((X0-.06,a),(X0-.06,b_),0,h); cw((L+.06,c),(L+.06,b_),0,h)
    for x,y,s in[(x+ADOOR[0],a if x<SX0 else c,-1) for x in doorsA]+[(x+BW-BDOOR[1],b_,1) for x in doorsB]:   # frames, a panel of slats and a small light at each door
        w=.9; y0,y1=(y-.15,y+.012) if s<0 else(y-.012,y+.15); [bx(q-.05,y0,q,y1,0,DOORH+.05,'o_d_black') for q in(x,x+w+.05)]; bx(x,y0,x+w,y1,DOORH,DOORH+.05,'o_d_black'); fl(x,min(y0,y1),x+w,max(y0,y1),.003,'o_d_black')
        yy=(y,y+.02) if s<0 else(y-.02,y); [bx(x+w+.08+.06*k,yy[0],x+w+.11+.06*k,yy[1],0,h,'o_d_oakd') for k in range(9)]
    z=h-.03   # two lines of light, and small lamps
    for x0,x1,y in((X0,xs,a+.06),(xs,L,c+.06),(X0,L,b_-.06)): bx(x0,y-.012,x1,y+.012,z,h-.002,'o_d_led')
    for i in range(23): x=1.6+3.0*i; spot_(x,(b_+(a if x<xs else c))/2,h)
    pot(X0+.45,b_-.4,1.5,.17,seed=31); pot(L-.45,b_-.4,1.5,.17,seed=32)
    for x0,x1 in((X0,xs),(xs,L)): y0=a if x0<xs else c; fl(x0+.3,b_-1.35,x1-.3,b_-.45,.004,'o_d_rug')
def stairs(z1,first=False):   # two flights and a landing with a window, from this floor to the one z1 higher
    m=z1/2; n=10 if first else 10; y0,y1=7.3,4.4; xa,xb=SX0+.1,SX1-.1; w=1.78; ca,cb=xa+w/2,xb-w/2
    flight((ca,y0),(ca,y1),w,0,m,n,'o_d_oakd'); flight((cb,y1),(cb,y0),w,m,z1,n,'o_d_oakd'); box(SX0,1.62,SX1,y1,m-.18,m,'o_d_oakd'); box(SX0,y0,SX1,HCOR[0],z1-.2,z1,'o_d_terr')
    for x,(ya,za),(yb,zb) in((ca+w/2+.03,(y0,0),(y1,m)),(cb-w/2-.03,(y1,m),(y0,z1))):   # glass and a brass rail
        P_=[(x,ya,za+.08),(x,yb,zb+.08),(x,yb,zb+.95),(x,ya,za+.95)]; add(P_,[(0,1,2,3)],'glass'); rod((x,ya,za+.98),(x,yb,zb+.98),.022,'o_d_brass',10); prism([(x-.03,ya),(x+.03,ya),(x+.03,yb),(x-.03,yb)],0,1.0,None,True,[za+1,za+1,zb+1,zb+1])
        [rod((x,lerp(ya,yb,t),lerp(za,zb,t)),(x,lerp(ya,yb,t),lerp(za,zb,t)+.98),.012,'o_d_black',8) for t in(.02,.35,.67,.98)]
    ds(lambda:pot(0,0,1.3,.18,'o_d_white',5),SX0+.45,2.1,0,m); ds(easy('o_d_rust'),SX1-.7,1.75,180,m)
def well(h,ground=False):   # the walls round the stairs, one floor high
    for z0,z1 in((0,h),): pw((SX0,1.62),(SX0,HCOR[0]),z0,z1,'o_d_tintw'); pw((SX1,HCOR[0]),(SX1,1.62),z0,z1,'o_d_wall'); pw((SX1,1.62),(SX0,1.62),z0,z1,'o_d_wall',[(.5,3.5,h/2+.45,h/2+2.3 if h/2+2.3<h else h-.05)] )
    zt=min(h-.05,h/2+2.3); frame((SX0+.5,1.57),(SX1-.5,1.57),h/2+.45,zt,.05,.1,mull=3); glaz((SX1-.5,1.57),(SX0+.5,1.57),h/2+.45,zt); cw((SX0-.06,1.5),(SX0-.06,HCOR[0]-.13),0,h); cw((SX1+.06,1.5),(SX1+.06,HCOR[0]-.13),0,h); cw((SX0,1.56),(SX1,1.56),0,h)
    im((SX0+.006,3.4),(SX0+.006,5.0),h/2+1.0 if not ground else 2.0,h/2+1.6+1.0 if not ground else 3.4,'o_d_art',(0,0,.5,.5)); [bx(SX0+.1+.0,y,SX0+.12,y+.6,h-.35,h-.32,'o_d_led') for y in(2.2,5.8)]
def ground():
    h=2.9; opsF=[(4.0,6.4),(19.6,22.0),(39.2,42.4),(52.0,54.4)]; opsB=[(4.6,7.0),(16.6,19.0),(27.3,30.8),(37.4,39.4),(46.2,47.8),(58.8,61.8)]
    corr(h,0,opsF,opsB,[],[],'o_d_terr'); stop(0,.3,69.2,15.6,-.3,0); a,b_,c=HCOR[0],HCOR[1],HA2; v0,v1=1.62,.72; f=a-.13; f2=c-.13; g=b_+.13
    for x0,x1,o,k in((4.0,6.4,a-.065,0),(19.6,22.0,a-.065,0),(52.0,54.4,c-.065,3)): portal(x0,x1,o,k,h,1)
    portal(39.2,42.4,c-.065,8,h,1)
    for x0,x1,k in((4.6,7.0,1),(16.6,19.0,2),(27.3,30.8,10),(37.4,39.4,4),(46.2,47.8,5),(58.8,61.8,6)): portal(x0,x1,b_+.065,k,h,-1)
    def big(x0,x1,y0,y1,ops,wins,out,fm,wl='o_d_wall',wr='o_d_wall',wi='o_d_wall',door=(),H=h):   # one big room: floor, ceiling, walls. y0 is its lower side
        fl(x0,y0,x1,y1,0,fm) if fm else None; fl(x0,y0,x1,y1,H,'o_d_ceil',False); pw((x0,y0),(x0,y1),0,H,wl); pw((x1,y1),(x1,y0),0,H,wr); cw((x0-.06,y0),(x0-.06,y1),0,H); cw((x1+.06,y0),(x1+.06,y1),0,H)
        if out<0: outerwin(x0,x1,y0,-1,H,wi,door,wins); cw((x0,y0-.06),(x1,y0-.06),0,H,[(a_-x0,q-x0,0,2.5) for a_,q in door]); pw((x0,y1),(x1,y1),0,H,'o_d_wall',[(a_-x0,q-x0,0,2.5) for a_,q in ops])
        else: outerwin(x0,x1,y1,1,H,wi,door,wins); cw((x0,y1+.06),(x1,y1+.06),0,H,[(a_-x0,q-x0,0,2.5) for a_,q in door]); pw((x1,y0),(x0,y0),0,H,'o_d_wall',[(x1-q,x1-a_,0,2.5) for a_,q in ops])
    for x0,x1,y0,y1 in((39.6,42.0,-1.4,v1),(27.85,30.25,VB,17.65)):   # the way in, from the tan panels to the wall
        fl(x0,y0,x1,y1,.004,'o_d_slate'); fl(x0,y0,x1,y1,2.5,'o_d_oakd',False); pw((x0,y0),(x0,y1),0,2.5,'o_d_oakw'); pw((x1,y1),(x1,y0),0,2.5,'o_d_oakw'); cw((x0-.06,y0),(x0-.06,y1),0,2.6); cw((x1+.06,y0),(x1+.06,y1),0,2.6); stop(x0,y0-.3,x1,y1,-.3,0); [spot_(x,(y0+y1)/2,2.5) for x in(x0+.6,x1-.6)]; [frame((x0,y),(x1,y),0,2.5,.06,.12,sill=False) for y in(v1-.05,VB+.05) if y0-.1<y<y1+.1]
    # gym
    x0,x1=.2,26.9; big(x0,x1,v0,f,[(4.0,6.4),(19.6,22.0)],[(.8+3.3*i,3.6+3.3*i) for i in range(8)],-1,None,'o_d_mintw','o_d_mintw'); gym(x0,v0,x1,f,h); 
    ds(cage,x0+8.4,f-.2); ds(press,x0+11.2,f-.35); ds(press,x0+13.9,f-.35); ds(lambda:dumbrack(9,2.6),x0+17.6,f-.05) ; ds(cable,x0+24.6,f-.05)
    ds(pulldown,x0+.12,f-3.2,90); ds(legpress,x1-.1,v0+4.3,-90); ds(kettles,x0+2.6,f-.05); ds(lambda:ds(bagpost,0,0),x0+1.2,f-.05)
    for q,w in((9.0,6.4),(15.8,3.4)): mirr(q,q+w,f-.015,.45,2.45); bx(q-.03,f-.02,q+w+.03,f-.012,.42,.45,'o_d_black'); bx(q-.03,f-.02,q+w+.03,f-.012,2.45,2.48,'o_d_black')
    sign(13,(x0+.004,v0+1.0),(x0+.004,v0+4.2),1.9,2.7); ds(tv(1.6),x1,v0+1.9,-90,2.0)
    [spot_(x0+2.6+2.95*i,y,h) for i in range(9) for y in(v0+.8,v0+3.1,v0+5.7)]
    for i in range(9):
        for y in(v0+1.6,v0+4.6): bx(x0+1.2+2.95*i-.6,y-.04,x0+1.2+2.95*i+.6,y+.04,h-.05,h-.01,'o_d_led')
    # lobby at the front door
    x0,x1=34.4,46.48; big(x0,x1,v1,f2,[(39.2,42.4)],[(35.6,38.6),(43.0,46.0)],-1,'o_d_terr','o_d_slats','o_d_slats','o_d_wall',[(39.6,42.0)])
    ds(reception,36.8,3.9,90) ; [bx(x0,v1+.2+.09*k,x0+.03,v1+.24+.09*k,0,h,'o_d_oakd') for k in range(70)]; sign(7,(x0+.05,3.0),(x0+.05,4.8),1.7,2.2); bx(x0+.03,2.9,x0+.045,4.9,1.66,2.24,'o_d_black'); ds(mailbox,x1,2.9,-90); ds(sofa(2.4,'o_d_sofa',False),44.4,f2-.05); ds(rounded(.45),44.4,f2-1.5); ds(easy('o_d_rust'),45.95,f2-1.75,-90); bx(43.0,f2-2.4,45.8,f2-.9,.002,.014,'o_d_rug'); pot(43.0,1.1,1.6,.2,seed=2); pot(38.9,1.1,1.6,.2,seed=4); [pend(36.75,y,1.95) for y in(3.0,3.9,4.8)]
    [spot_(x,y,h) for x in(38.6,40.8,43,45.2) for y in(2.4,5.0)]; bx(39.9,1.0,41.7,2.2,.003,.013,'o_d_rug')
    for a_,q in((34.9,38.8),(42.8,46.2)): bx(a_,f2-.03,q,f2,0,h,'o_d_tintw'); bx(a_,f2-.05,q,f2-.03,2.72,2.74,'o_d_led')
    sign(8,(35.6,f2-.034),(38.1,f2-.034),1.75,2.3); bx(43.3,f2-.05,45.7,f2-.03,1.3,2.4,'o_d_black'); im((43.33,f2-.052),(45.67,f2-.052),1.33,2.37,'o_d_art',(0,.02,1,.48))
    for x0_,y0_,x1_,y1_ in((38.6,2.0,43.0,4.8),(39.1,2.5,42.5,4.3)): [bx(*q,h-.09,h-.04,'o_d_led') for q in((x0_,y0_,x1_,y0_+.05),(x0_,y1_-.05,x1_,y1_),(x0_,y0_,x0_+.05,y1_),(x1_-.05,y0_,x1_,y1_))]
    for k,(x,y,s) in enumerate(((9.4,a,-1),(13.4,a,-1),(24.8,a,-1),(9.4,b_,1),(13.2,b_,1),(21.6,b_,1),(48.6,c,-1),(58.4,c,-1),(64.2,c,-1),(42.4,b_,1),(55.0,b_,1),(66.0,b_,1))):   # pictures on panels of oak along the corridor
        p,q=((x+1.0,y),(x-1.0,y)) if s<0 else((x-1.0,y),(x+1.0,y)); e=-s*.03; bx(x-1.4,min(y,y+e),x+1.4,max(y,y+e),0,h-.05,('o_d_oakw','o_d_tintw','o_d_oakw')[k%3]); e*=1.9; bx(x-1.04,min(y,y+e),x+1.04,max(y,y+e),1.1,2.0,'o_d_black'); e*=1.05; im((p[0],p[1]+e),(q[0],q[1]+e),1.13,1.97,'o_d_art',((0,.52,1,.98),(0,.02,1,.48))[k%2])
    # study
    x0,x1=46.6,69.08; big(x0,x1,v1,f2,[(52.0,54.4)],[(47.4+3.6*i,50.4+3.6*i) for i in range(6)],-1,'o_d_oak','o_d_tintw','o_d_navy')
    for i in range(6): ds(station,48.2+1.7*i if i<2 else 55.8+1.7*(i-2),f2); ds(seat_('o_d_char'),48.2+1.7*i if i<2 else 55.8+1.7*(i-2),f2-1.0,175)
    [ds(dine(3,3.0),x,2.7) for x in(49.6,54.2,58.8)]; [pend(x+s,2.7,1.8) for x in(49.6,54.2,58.8) for s in(-.8,.8)]; [ds(shelf_(1.8),x1,y,-90) for y in(1.8,3.7,5.6)]; ds(easy('o_d_mint'),64.6,2.2,60); ds(easy('o_d_rust'),64.4,4.6,120); ds(rounded(.35),65.9,3.4); bx(63.6,1.7,67.2,5.2,.002,.014,'o_d_rug'); ds(sofa(2.0,'o_d_char',False),65.6,f2-.02); pot(62.3,1.2,1.7,.2,seed=9); sign(11,(x0+.004,2.6),(x0+.004,5.0),1.7,2.3); [spot_(x,y,h) for x in range(48,69,3) for y in(1.8,5.2)]
    # cinema
    x0,x1=.2,11.94; big(x0,x1,g,VB,[(4.6,7.0)],[],1,'o_d_carp','o_d_night','o_d_night','o_d_night'); im((x0+.08,g+.75),(x0+.08,VB-.75),.75,.75+3.6*.5625,'o_d_scr',(0,.4375,.5,1),1.2); bx(x0,g+.68,x0+.078,VB-.68,.68,.82+3.6*.5625,'o_d_black')
    for j,x in enumerate((4.9,7.4,9.9)): ds(sofa(3.3,'o_d_night2',False),x+.4,(g+VB)/2+.35,-90)
    [bx(x,VB-.05,x+1.1,VB,.7,2.3,'o_d_night2') for x in(1.6,3.6,5.6,7.6,9.6)]; [ds(sconce,x,VB,0,1.9) for x in(3.15,5.15,7.15,9.15)]; bx(x0+.03,g,x1,g+.02,h-.06,h-.03,'o_d_led'); bx(x0,VB-.02,x1,VB,h-.06,h-.03,'o_d_led'); [spot_(x,13,h) for x in(3,6,9)]
    # games
    x0,x1=12.06,23.64; big(x0,x1,g,VB,[(16.6,19.0)],[(12.8,15.8),(16.4,19.4),(20,23)],1,'o_d_oak','o_d_rustw','o_d_navy'); ds(pool,14.6,13.3); [pend(x,13.3,1.75,r=.24) for x in(14.0,15.2)]; ds(soccer,18.2,14.0); ds(tv(1.6),x1,13.0,-90,1.5); ds(sofa(2.2,'o_d_char',False),20.9,13.0,90); ds(rounded(.38),22.6,13.0); bx(21.0,11.7,23.2,14.3,.002,.014,'o_d_rug'); [ds(barstool('o_d_rust'),x,g+.35,0) for x in(12.6,13.3,14.0)]; bx(x0+.0,g+1.6,x0+.02,g+3.6,1.0,2.3,'o_d_black'); im((x0+.022,g+1.65),(x0+.022,g+3.55),1.05,2.25,'o_d_art',(.0,.52,1,.98)); [spot_(x,y,h) for x in(12.9,17,19.4,22.4) for y in(11.7,14.6)]
    # lounge at the back door
    x0,x1=23.76,34.28; big(x0,x1,g,VB,[(27.3,30.8)],[(24.2,27.2),(31.0,33.9)],1,'o_d_terr','o_d_wall','o_d_tintw','o_d_wall',[(27.85,30.25)]); ds(sofa(2.6,'o_d_sofa',False),25.3,g+.02,180); ds(rounded(.45),25.3,g+1.6); ds(easy('o_d_mint'),25.3,g+3.3,0); ds(lambda:kitchen(2.2,True)(),x1,13.0,-90); [ds(barstool(),32.0,y,-90) for y in(12.3,13.1,13.9)]; bx(32.3,11.9,32.7,14.3,1.0,1.04,'o_d_marb'); bx(32.45,12.0,32.55,14.2,0,1.0,'o_d_black'); stop(32.3,11.9,32.7,14.3,0,1.04); pot(24.2,VB-.4,1.6,.2,seed=12); pot(31.0,VB-.45,1.5,.18,seed=13); [pend(32.5,y,1.85) for y in(12.5,13.7)]; [spot_(x,y,h) for x in(25,28,30.2) for y in(11.8,14.2)]; bx(28.2,VB-1.7,29.9,VB-.4,.003,.013,'o_d_rug')
    # laundry
    x0,x1=34.4,43.0; big(x0,x1,g,VB,[(37.4,39.4)],[(35.2,38.2),(39.0,42.2)],1,'o_d_marb','o_d_mintw','o_d_mintw'); ds(lambda:laundry(0,3.15,0),x0,VB-4.2,90); ds(lambda:laundry(0,3.15,0),x1,VB-.6,-90); bx(37.4,12.6,40.0,13.5,.86,.9,'o_d_oakd'); bx(37.5,12.7,39.9,13.4,0,.86,'o_d_white'); stop(37.4,12.6,40.0,13.5,0,.9); [bx(37.6+.5*k,12.85,37.95+.5*k,13.2,.9,.96+.04*(k%3),c) for k,c in enumerate(('o_d_bed','o_d_mint','o_d_rust','o_d_bed'))]; [spot_(x,y,h) for x in(36.2,38.7,41.2) for y in(11.7,14.4)]
    # prayer room
    x0,x1=43.12,51.4; big(x0,x1,g,VB,[(46.2,47.8)],[(44,46.6),(48,50.6)],1,'prayer','o_d_oakw','o_d_oakw'); 
    for k in range(3): r=.75-.12*k; pts=[(x1-.02-.02*k,13+r*math.cos(t*math.pi/12),1.25+r*math.sin(t*math.pi/12)) for t in range(13)]+[(x1-.02-.02*k,13-r,0),(x1-.02-.02*k,13+r,0)]; add(pts,[tuple(range(15))],('o_d_brass','o_d_mintw','o_d_wall')[k]) ; add(pts,[tuple(range(15))[::-1]],('o_d_brass','o_d_mintw','o_d_wall')[k])
    bx(x0,g+.6,x0+.32,g+1.8,0,1.0,'o_d_oakd'); im((x0+.325,g+.65),(x0+.325,g+1.75),.55,.9,'o_d_books',(0,0,.5,1)); stop(x0,g+.6,x0+.32,g+1.8,0,1); [spot_(x,y,h) for x in(44.6,47.2,49.8) for y in(11.8,14.4)]; bx(x0+.1,VB-.03,x1-.1,VB-.01,h-.06,h-.03,'o_d_led')
    # kitchen for everybody
    x0,x1=51.52,69.08; big(x0,x1,g,VB,[(58.8,61.8)],[(52.2+3.4*i,55.0+3.4*i) for i in range(5)],1,'o_d_oak','o_d_tintw','o_d_rustw'); ds(kitchen(3.6,False),x0,12.95,90); ds(kitchen(3.6,True),56.0,g+.0,180); ds(island,55.2,13.2); [ds(barstool('o_d_rust'),x,14.05,0) for x in(54.4,55.2,56.0)]; ds(fridge_,53.3,g+.02,180) ; ds(fridge_,58.3,g+.02,180); [ds(dine(3,2.8),x,y) for x in(60.6,64.4) for y in(13.6,)]; ds(dine(2,1.9),67.6,13.4,90); [pend(x+s,13.6,1.8) for x in(60.6,64.4) for s in(-.7,.7)]; [pend(x,13.2,1.8) for x in(54.5,55.9)]; ds(sofa(2.6,'o_d_char',False),65.4,g+.02,180); [spot_(x,y,h) for x in(53,57.5,62,66) for y in(11.7,14.8)]; bx(x1-.02,11.6,x1,13.4,1.2,2.2,'o_d_black'); im((x1-.022,13.35),(x1-.022,11.65),1.25,2.15,'o_d_art',(0,.02,1,.48))
def upper():   # floors 1 to 3
    h=2.75; opsF=[(37.6,43.4)]; opsB=[(26.4,31.6)]; corr(h,0,opsF,opsB,HRA,HRB,'o_d_terr'); a,b_,c=HCOR[0],HCOR[1],HA2; f2=c-.13; g=b_+.13
    stop(0,a,SX0,b_,-.3,0); stop(SX0,a,34.4,b_,-.3,0); stop(34.4,.6,46.5,b_,-.3,0); stop(46.5,c,69.2,b_,-.3,0); stop(23.7,b_,34.3,15.6,-.3,0)
    portal(37.6,43.4,c-.065,6,2.5,1); portal(26.4,31.6,b_+.065,3,2.5,-1)
    # a kitchen and living room for the floor
    x0,x1=34.4,46.48; y0=.72; fl(x0,y0,x1,f2,0,'o_d_oak'); fl(x0,y0,x1,f2,HM_,'o_d_ceil',False); pw((x0,y0),(x0,f2),0,HM_,'o_d_tintw'); pw((x1,f2),(x1,y0),0,HM_,'o_d_wall'); outerwin(x0,x1,y0,-1,HM_,wins=[(35.4,38.4),(39.2,42.4),(43.2,46.2)]); cw((x0-.06,y0),(x0-.06,f2),0,HM_); cw((x1+.06,y0),(x1+.06,f2),0,HM_); cw((x0,y0-.06),(x1,y0-.06),0,HM_); pw((x0,f2),(x1,f2),0,HM_,'o_d_wall',[(3.2,9.0,0,2.5)])
    ds(kitchen(3.4),x0,3.3,90); ds(fridge_,x0,5.4,90); ds(lambda:island(2.0),37.0,3.2,90); [ds(barstool('o_d_rust'),37.85,y,90) for y in(2.6,3.3,4.0)]; ds(dine(3,2.6),40.9,2.6); [pend(x,2.6,1.8) for x in(40.2,41.6)]; ds(sofa(2.4,'o_d_sofa',False),x1-.02,3.0,-90); ds(rounded(.45),44.5,3.0); ds(easy('o_d_mint'),44.7,5.4,-10); bx(43.6,1.6,45.7,4.5,.002,.014,'o_d_rug'); pot(43.0,1.05,1.6,.2,seed=15); [spot_(x,y) for x in(36,39,42,45) for y in(1.9,5.4)]
    # a quiet corner to read
    x0,x1=23.76,34.28; fl(x0,g,x1,VB,0,'o_d_oak'); fl(x0,g,x1,VB,HM_,'o_d_ceil',False); pw((x0,g),(x0,VB),0,HM_,'o_d_navy'); pw((x1,VB),(x1,g),0,HM_,'o_d_wall'); outerwin(x0,x1,VB,1,HM_,wins=[(24.4,27.4),(28.0,31.0),(31.6,33.9)]); cw((x0-.06,g),(x0-.06,VB),0,HM_); cw((x1+.06,g),(x1+.06,VB),0,HM_); cw((x0,VB+.06),(x1,VB+.06),0,HM_); pw((x1,g),(x0,g),0,HM_,'o_d_wall',[(x1-31.6,x1-26.4,0,2.5)])
    [ds(shelf_(1.7),x0,y,90) for y in(11.5,13.3)]; ds(easy('o_d_rust'),25.6,14.6,20) ; ds(easy('o_d_mint'),25.7,11.9,160); ds(rounded(.35),26.1,13.1); bx(24.6,11.4,27.2,14.8,.002,.014,'o_d_rug'); [ds(station,x1,y,-90) for y in(11.4,13.0,14.6)]; [ds(seat_(),x1-1.0,y,-90) for y in(11.4,13.0,14.6)]; ds(dine(2,2.0),30.0,13.6); [pend(x,13.6,1.8) for x in(29.5,30.5)]; pot(27.7,VB-.4,1.5,.18,seed=17); [spot_(x,y) for x in(25.2,28.4,31.6) for y in(11.6,14.6)]
def topfloor():   # above the last stairs
    fl(SX0,1.62,SX1,HCOR[0],2.75,'o_d_ceil',False); x=SX0+.1+1.78+.03; y=7.3; add([(SX0,y,.08),(x,y,.08),(x,y,.95),(SX0,y,.95)],[(0,1,2,3)],'glass'); rod((SX0,y,.98),(x,y,.98),.022,'o_d_brass',10); stop(SX0,y-.04,x,y+.04,0,1.05); [spot_(q,5.4,2.75) for q in(30,32)]
def leaf():   # one door, its hinge at 0,0 and the wall along x. it opens towards the room at +y
    bx(0,-.025,.9,.025,.01,DOORH,'o_d_black'); [bx(.1,s*.031-.006,.8,s*.031+.006,z,z+.012,'o_d_brass') for s in(-1,1) for z in(.35,1.75)]
    for s in(-1,1): bx(.78,s*.032-.008,.85,s*.032+.008,.93,1.18,'steelD'); y=s*.07; bx(.68,y-.009,.83,y+.009,1.0,1.022,'steel'); bx(.8,min(0,y),.822,max(0,y),1.0,1.022,'steel'); disc((.815,s*.04,1.13),(.815,s*.043,1.13),.017,'o_d_led',12)

# ---------------------------------------------------------------- the restaurant. x runs along its first wall
def restaurant(w,d,doors):
    H=3.6; fl(0,0,w,d,0,'o_d_terr'); fl(0,0,w,d,H,'o_d_ceil',False); stop(-.5,-.5,w+.5,d+.5,-.3,0); P4=[(0,0),(w,0),(w,d),(0,d)]
    for i in range(4):
        p,q=P4[i],P4[(i+1)%4]; L=math.dist(p,q); o=[(a,b_) for k,a,b_ in doors if k==i]; n=int(L/3.4); g=L/n; win=[((k+.12)*g,(k+.88)*g) for k in range(n) if not any((k+.05)*g<b_ and (k+.95)*g>a for a,b_ in o)]
        H4=[(a,b_,0,2.5) for a,b_ in o]+([(a,b_,.4,2.9) for a,b_ in win] if i!=3 else []); u=((q[0]-p[0])/L,(q[1]-p[1])/L); at=lambda s,e=0:(p[0]+u[0]*s+u[1]*e,p[1]+u[1]*s-u[0]*e)
        pw(q,p,0,H,'o_d_rustw' if i==3 else 'o_d_wall',[(L-b_,L-a,c,e) for a,b_,c,e in H4]); cw(at(0,.07),at(L,.07),0,H,[(a,b_,0,2.5) for a,b_ in o])
        for a,b_,c,e in H4: frame(at(a,.05),at(b_,.05),c,e,.06,.12,mull=2 if c else 0,sill=c>0); glaz(at(b_,.05),at(a,.05),c,e) if c else None
    # where the food is, along the wall x=0
    L=min(12.0,d-6); y0=(d-L)/2
    bx(2.0,y0,2.9,y0+L,0,.86,'o_d_slats'); bx(1.9,y0-.05,3.0,y0+L+.05,.86,.92,'o_d_marb'); [bx(2.9,y0+.1*k,2.925,y0+.1*k+.05,.03,.84,'o_d_oakd') for k in range(int(L/.1))]; bx(3.0,y0,3.3,y0+L,.8,.83,'steel'); bx(2.88,y0,2.92,y0+L,.03,.06,'o_d_led'); bx(2.35,y0,2.37,y0+L,1.35,1.4,'o_d_black'); bx(2.2,y0,2.75,y0+L,1.4,1.42,'glass'); bx(2.3,y0,2.42,y0+L,1.34,1.36,'o_d_led'); [rod((2.36,y0+t*L,.92),(2.36,y0+t*L,1.4),.012,'o_d_black',8) for t in(.01,.25,.5,.75,.99)]; stop(1.9,y0-.05,3.1,y0+L+.05,0,1.4)
    for k in range(int(L/.8)): y=y0+.45+.8*k; bx(2.15,y-.3,2.75,y+.3,.921,.935,'steel'); sq(2.45,y,.945,.24,.24,.04,('o_d_rust','o_d_mint','o_d_brass','o_d_red','o_d_sand')[k%5],.5,.3,16,6)
    ds(kitchen(min(5.4,L*.45),True),0,y0+L*.24,90); ds(kitchen(min(5.4,L*.45),True),0,y0+L*.76,90); sign(14,(.012,d/2-1.8),(.012,d/2+1.8),2.4,3.3)
    nx,ny=int((w-6.5)/4.1),int((d-2)/2.75)
    for i in range(nx):
        for j in range(ny):
            x,y=6.3+4.1*i+.2,1.9+2.75*j+((d-2)-2.75*ny)/2
            if any((k==0 and y<3.2 and a-1.6<x<b_+1.6) or (k==2 and y>d-3.2 and a-1.6<w-x<b_+1.6) or (k==1 and x>w-3.5 and a-1<y<b_+1) for k,a,b_ in doors): continue
            ds(dine(3,2.4),x,y); pend(x,y,1.95,r=.26,c=H)
    for x,y in((w-.6,.6),(w-.6,d-.6),(4.2,.6),(4.2,d-.6)): pot(x,y,1.8,.22,seed=int(x*7+y))
    [spot_(x,y,H) for x in range(2,int(w),4) for y in range(2,int(d),4)]; [bx(a,b_,c,e,H-.05,H-.02,'o_d_led') for a,b_,c,e in((.1,.1,w-.1,.13),(.1,d-.13,w-.1,d-.1),(.1,.1,.13,d-.1),(w-.13,.1,w-.1,d-.1))]

# ---------------------------------------------------------------- put it together
def part(n,fn):
    global LV,COL
    k=LV,COL; LV,COL='6 '+n,[[],[]]; SEAT.clear(); MIR.clear(); fn(); DCOL[n]=COL; DSEAT[n]=[[*(round(v,3) for v in q[:4]),round(q[4],1),q[5]] for q in SEAT]; DMIR[n]=[[round(v,3) for v in q] for q in MIR]; LV,COL=k
part('Ground',lambda:(ground(),well(3.5,True),stairs(3.5,True))); part('Floor',upper); part('Stair',lambda:(well(3.4),stairs(3.4))); part('Top',lambda:(well(2.75),topfloor())); part('RoomA',roomA); part('RoomB',roomB); part('Door',leaf)
HRQ=ooff(ooff(osp(hm.REST),0),-1.5); HRW,HRD=math.dist(HRQ[0],HRQ[1])-.3,min(math.dist(HRQ[1],HRQ[2]),math.dist(HRQ[0],HRQ[3]))-.3
part('Rest',lambda:restaurant(HRW,HRD,[(i,a-1.65,b_-1.65) for i,a,b_ in HRDOOR]))
# where each building stands: x, y and the turn of its x axis in degrees. the light is baked where BAKE says, so the sun comes in through the windows
def hframe(p,q,dx=0,dy=0): a=math.atan2(q[1]-p[1],q[0]-p[0]); return [round(p[0]+dx*math.cos(a)-dy*math.sin(a),4),round(p[1]+dx*math.sin(a)+dy*math.cos(a),4),round(math.degrees(a),5)]
HFR={n:hframe(os_(hm.at(n,0,0)),os_(hm.at(n,1,0))) for n in hm.BARS}; HRF=hframe(HRQ[0],HRQ[1],.15,.15)
def hcarry(fr,x,y,z,r=0): a=math.radians(fr[2]); return [round(fr[0]+x*math.cos(a)-y*math.sin(a),4),round(fr[1]+x*math.sin(a)+y*math.cos(a),4),z,round(fr[2]+r,5)]
HSLOTS=[[0,round(x,3),1.62 if x<SX0 else .72] for x in HRA]+[[1,round(x+BW,3),VB] for x in HRB]   # kind, and where its 0,0 lies. kind 1 is turned round
HPLACE={'6 Ground':hcarry(HFR['B'],0,0,0),'6 Floor':hcarry(HFR['B'],0,0,3.5),'6 Stair':hcarry(HFR['B'],0,0,3.5),'6 Top':hcarry(HFR['B'],0,0,6.9),'6 RoomA':hcarry(HFR['B'],HRA[1],1.62,3.5),'6 RoomB':hcarry(HFR['A'],HRB[1]+BW,VB,3.5,180),'6 Door':hcarry(HFR['B'],HRA[1]+ADOOR[0],HCOR[0]-.09,3.5),'6 Rest':hcarry(HRF,0,0,0)}
DORM={'bars':[[n,*HFR[n]] for n in hm.BARS],'rest':[*HRF,round(HRW,3),round(HRD,3),[[i,round(a-1.65,3),round(b_-1.65,3)] for i,a,b_ in HRDOOR]],'z':list(HZ_[:4]),'slots':HSLOTS,'size':[[AW,AD,ADOOR[0]],[BW,BD,BDOOR[0]]],'cor':[*HCOR,HA2],'gone':[[3,5],[3,20]],'stair':[SX0,SX1],'gates':[[39.6,42.0,-1.4,-1],[27.85,30.25,17.65,1]]}
DORMCOL={n:{'v':[round(c,3) for v in vs for c in v],'f':[list(f) for f in fs],'seats':DSEAT[n],'mirrors':DMIR[n]} for n,(vs,fs) in DCOL.items()}
