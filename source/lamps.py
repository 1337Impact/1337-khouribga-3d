# ---------------------------------------------------------------- the lamps outside, for the night
# mk.py joins this file into full.py after outside.py. It adds no shapes, so the light pictures of the day still fit.
# NL lists every lamp: x, y, z, kind, colour, watts. bake.py puts a light at each place and sky.js draws its glow. Both read the list from out/full.json.
# kinds: 0 lantern, 1 street lamp, 2 post at the residence, 3 mast at a court, 4 spot in the arcade of 1337, 5 lamp under a ceiling, 6 light column. colours: 0 yellow, 1 the blue white of a street LED
NL=[]
def nl(p,z,kind,col): NL.append([round(p[0],2),round(p[1],2),round(z,2),kind,col])
_n=0
for i in INST:
    if i[0]=='o_lamp':   # the tall lanterns of the garden are yellow. along the paths every second one is
        s=i[6]; nl((i[2],i[3]),i[4]+3.87*s,0,0 if s>1.1 else _n%2); _n+=s<=1.1
    elif i[0]=='o_street':
        c,s=math.cos(math.radians(i[5])),math.sin(math.radians(i[5])); nl((i[2]+c,i[3]+s),5.9,1,1); nl((i[2]-.55*c,i[3]-.55*s),4.15,1,1)
for i in INST:
    if i[0]=='o_column': nl((i[2],i[3]),i[4]+1.75,6,1)   # the round light columns of the garden
for k,p in enumerate(hm.POST): nl(os_(p),4.9,2,k%2)
for k,P_ in hm.COURTS:   # the same places as the masts in residence.py
    Q=ooff(osp(P_),0); ax=(0,1) if math.dist(Q[0],Q[1])>math.dist(Q[1],Q[2]) else (1,2); f=OFace(Q[ax[0]],Q[ax[1]]); W=math.dist(Q[ax[1]],Q[(ax[1]+1)%4])
    for s in((0,f.L) if k!='padel' else (f.L*.5,)):
        for d in(.5,-W-.5): nl(f.at(s,d),7.45,3,1)
for i in range(len(P)-1):
    for y in(1.0,3.1): nl(((P[i]+P[i+1])/2,y),TOP-.12,4,0)
for Q,ab in((OBARS[0],((3,0),(1,2))),(OBARS[1],((0,3),(2,1)))):   # under the long buildings, a yellow lamp in every third bay
    for a,b_ in ab:
        f=OFace(Q[a],Q[b_]); n=round(f.L/4.95)
        for k in range(1,n,3): nl(f.at((k+.5)*f.L/n,-2.1),4.8,5,0)
for n in hm.BARS:
    for v,g in((hm.V0,-1),(hm.V1,1)):   # the galleries of the residence
        for k in range(4):
            for u in range(4,int(hm.LEN),11): nl(os_(hm.at(n,u,v+g*hm.GAL*.5)),hm.Z[k]+2.7,5,(k+u)%3==0)
for P_ in(hm.REST,hm.GATEW,hm.GATES,hm.GATEE,hm.KIOSK):   # beside the doors of the restaurant and the gatehouses
    for p,q in zip(ooff(osp(P_),.6),(lambda l:l[1:]+l[:1])(ooff(osp(P_),.6))): nl(((p[0]+q[0])/2,(p[1]+q[1])/2),2.6,5,0)
NL=[[*l[:4],int(l[4]),(300,900,340,2600,1300,130,150)[l[3]]] for l in NL]; print('lamps',len(NL))
