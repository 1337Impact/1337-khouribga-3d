import numpy as np, glob, random, math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
R=random.Random(7); N=np.random.default_rng(7)
K=lambda n:Image.open(glob.glob(f'../k/K{n}_*')[0]).convert('RGB')
F=lambda s,f='DejaVuSans-Bold':ImageFont.truetype(f'/usr/share/fonts/truetype/dejavu/{f}.ttf',s)
def save(im,n,q=84): im.convert('RGB').save(f'tex/{n}.jpg',quality=q)
def warp(im,q,w,h):   # q: TL TR BR BL as fractions
    W,H=im.size; pad=int(max(W,H)*.25); b=Image.fromarray(np.pad(np.asarray(im),((pad,pad),(pad,pad),(0,0)),'edge')); src=[(x*W+pad,y*H+pad) for x,y in q]; dst=[(0,0),(w,0),(w,h),(0,h)]
    A=[];B=[]
    for (X,Y),(x,y) in zip(dst,src): A+=[[X,Y,1,0,0,0,-x*X,-x*Y],[0,0,0,X,Y,1,-y*X,-y*Y]]; B+=[x,y]
    return b.transform((w,h),Image.PERSPECTIVE,np.linalg.solve(np.array(A,float),np.array(B,float)),Image.BICUBIC)
def white(im,at=None,to=(241,239,233),pct=92):   # neutralise the warm light using a white wall sample
    a=np.asarray(im).astype(float); h,w=a.shape[:2]
    ref=np.percentile(a.reshape(-1,3),pct,0) if at is None else np.median(a[int(at[1]*h):int(at[3]*h),int(at[0]*w):int(at[2]*w)].reshape(-1,3),0)
    return Image.fromarray(np.clip(a*np.array(to)/ref,0,255).astype('uint8'))
def feather(im,to=(241,239,233),m=.07):
    w,h=im.size; y,x=np.mgrid[0:h,0:w]; d=np.minimum(np.minimum(x,w-1-x)/(w*m),np.minimum(y,h-1-y)/(h*m)); k=np.clip(d,0,1)[...,None]; k=k*k*(3-2*k)
    return Image.fromarray((np.asarray(im)*k+np.array(to)*(1-k)).astype('uint8'))
box=lambda a,b,c,d:[(a,b),(c,b),(c,d),(a,d)]
save(white(warp(K('08'),[(.282,0),(.725,0),(.745,.80),(.28,.80)],820,1000),(.02,.55,.10,.70)),'homer')
save(warp(K('09'),[(.13,.05),(.735,.03),(.62,.64),(.13,.70)],1024,760),'graffiti')
save(feather(white(warp(K('10'),box(.17,.11,.90,.555),1100,450),(.23,.05,.30,.12))),'peaks')
save(warp(K('13'),box(.045,0,.252,.285),640,496),'troop1'); save(warp(K('13'),box(.428,.0,.588,.31),640,496),'troop2')
save(warp(K('17'),box(.02,.13,.98,.70),1200,475),'invader'); save(warp(K('18'),[(.10,.30),(.86,.30),(.86,.76),(.10,.78)],1100,460),'zelda')
save(feather(white(warp(K('19'),box(.03,.03,.95,.88),1000,660),(.85,.55,.98,.8)),m=.1),'hood')
a=np.asarray(warp(K('20'),box(.05,.17,.88,.87),700,624).convert('L')).astype(float); m=np.clip((a-70)/60,0,1)[...,None]; save(Image.fromarray((np.array([38,60,52])*(1-m)+np.array([241,239,233])*m).astype('uint8')),'curious')
save(feather(white(warp(K('26'),[(.412,.065),(.608,.07),(.608,.47),(.412,.465)],600,850),None)),'vader')
save(feather(white(warp(K('27'),[(.331,.08),(.679,.08),(.748,.82),(.252,.82)],720,870),(.02,.8,.2,.95))),'robot')
save(warp(K('29'),[(.185,.08),(.505,.17),(.505,.66),(.185,.80)],620,1000),'mermaid'); save(warp(K('30'),[(.095,.07),(.605,.17),(.605,.90),(.095,.93)],930,1000),'octopus')
save(feather(white(warp(K('32'),box(.395,.325,.735,.655),1000,650),None,pct=88)),'galaxy')
save(warp(K('34'),box(0,.04,1,1),1200,780),'ctrl'); save(warp(K('35'),box(0,.03,1,1),1100,750),'mario')
save(feather(white(warp(K('39'),[(.355,.09),(.75,-.10),(.75,.835),(.355,.665)],800,810),(.02,.05,.10,.30)),m=.16),'cap')
v=Image.open('vf/t284.3.jpg'); save(warp(v,[(.036,.275),(.128,.30),(.128,.70),(.034,.735)],500,620),'dolphin')
# the 1337 lettering
def logo(d,x,y,h,c,w=None,s='1337'):
    w=w or h*.16; g=h*.45+w*1.65
    for ch in s:
        L={'1':[[(0,.0),(.3,.0),(.3,1)]],'3':[[(0,0),(.5,0),(.5,1),(0,1)],[(.12,.5),(.5,.5)]],'7':[[(0,.28),(0,0),(.5,0),(.5,1)]]}[ch]
        for q in L: d.line([(x+a*h*.9,y+b*h) for a,b in q],fill=c,width=int(w),joint='curve'); [d.rectangle([x+a*h*.9-w/2,y+b*h-w/2,x+a*h*.9+w/2,y+b*h+w/2],fill=c) for a,b in q]
        x+=g-(h*.18 if ch=='1' else 0)
def new(w,h,c): i=Image.new('RGB',(w,h),c); return i,ImageDraw.Draw(i)
def tc(d,x,y,t,f,c): d.text((x,y),t,font=f,fill=c,anchor='mm')
for n,s in(('p13','13'),('p37','37')):
    i,d=new(640,560,'#f3f1ec'); d.rectangle([0,0,639,559],outline='#141414',width=46); d.line([(320,0),(320,560)],fill='#bbb',width=3); logo(d,185 if s=='13' else 160,150,260,'#141414',50,s); d.polygon([(594,200),(560,280),(594,360)],fill='#e0379b') if s=='13' else d.polygon([(46,200),(80,280),(46,360)],fill='#e0379b'); save(i,n)
rows=[[14,27,33,56,2,47,61,21],[32,38,41,19,31,37,44,18],[51,9,6,64,50,12,5,63],[3,57,54,16,4,58,55,13],[48,22,25,35,45,23,26,36],[30,40,43,17,29,39,42,20],[49,11,8,62,52,10,7,1],[24,60,15,46,34,59,28,53]]
i,d=new(1024,1024,'#101112')
for r in range(8):
    for c in range(8):
        n=rows[r][c]; hot=n in(13,37); d.rectangle([c*128+3,r*128+3,c*128+124,r*128+124],fill='#f4ecb0' if hot else '#26282a'); tc(d,c*128+64,r*128+64,str(n),ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf',62),'#1a1a1a' if hot else '#76797c')
save(i,'numbers')
# screens
def poly(w,h,cols,bg,n=46):
    i,d=new(w,h,bg)
    for _ in range(n):
        x,y=R.uniform(0,w),h*(.6+R.gauss(0,.14)); s=h*.22; d.polygon([(x+R.uniform(-s,s)*1.5,y+R.uniform(-s,s)) for _ in range(3)],fill=R.choice(cols))
    return i,d
i,d=poly(512,288,['#3a2a78','#6b3fa0','#c2452f','#e0703a','#7a1f2a','#2a3f9a','#48205c'],'#15122e'); logo(d,175,58,58,'#fff',8); save(i,'imac')
i,d=new(1024,576,'#0b1020')
def land(): 
    for cx,cy,rx,ry,n in((230,190,120,90,46),(310,380,55,110,34),(520,180,60,50,26),(545,330,75,110,38),(740,200,150,90,60),(850,420,60,40,20)):
        P=[(cx+R.gauss(0,.5)*rx,cy+R.gauss(0,.5)*ry) for _ in range(n)]
        for p in P:
            for q in sorted(P,key=lambda q:math.dist(p,q))[1:4]: d.line([p,q],fill='#1f8f4c')
        for p in P: d.ellipse([p[0]-3,p[1]-3,p[0]+3,p[1]+3],fill='#46f07f')
land(); logo(d,40,34,44,'#fff',6); d.text((40,520),'42 NETWORK',font=F(26),fill='#fff'); save(i,'map')
i,d=poly(1024,512,['#1d2d6b','#27459a','#3b69c9','#141d45','#5a2f8f'],'#0b1130',60); logo(d,300,160,170,'#fff',24); save(i,'stage')
i,d=new(512,288,'#1f8f45'); [d.rectangle([k*64,0,k*64+32,288],fill='#24a04e') for k in range(8)]; d.rectangle([16,16,496,272],outline='#fff',width=3); d.line([(256,16),(256,272)],fill='#fff',width=3); d.ellipse([206,94,306,194],outline='#fff',width=3); [d.ellipse([x,y,x+9,y+14],fill=c) for x,y,c in[(R.randint(30,470),R.randint(30,250),R.choice(['#d22','#fff'])) for _ in range(20)]]; save(i,'game')
i,d=new(512,288,'#141a3a'); [d.rectangle([x,y,x+w,y+16],fill=R.choice(['#3bb273','#e0527a','#3b7fd1','#2b356b'])) for y in range(20,270,26) for x,w in((16,R.randint(40,120)),(170,R.randint(60,140)),(340,R.randint(40,150)))]; save(i,'dash')
# machines
i,d=new(384,768,'#0e1116'); d.rectangle([18,18,290,640],fill='#16324d')
for r in range(7):
    for c in range(6): d.rounded_rectangle([28+c*43,34+r*86,62+c*43,92+r*86],6,fill=R.choice(['#d8322f','#f1c21b','#2e9e5b','#2f6fd0','#f08a24','#e9e6df','#8e3fb0']))
    d.rectangle([22,96+r*86,286,102+r*86],fill='#9fd3ff')
d.rectangle([306,90,366,220],fill='#29b6f6'); d.rectangle([306,250,366,330],fill='#333'); d.rectangle([30,670,280,740],fill='#050505'); save(i,'snack')
i,d=new(384,768,'#131313'); [d.text((40,60+k*54),t,font=F(50),fill='#fff') for k,t in enumerate(('BUT','FIRST','COFFEE.'))]; [d.rounded_rectangle([150+c*50,290+r*40,190+c*50,318+r*40],4,fill='#dfe7ee') for r in range(5) for c in range(2)]; d.ellipse([60,600,324,720],fill='#5a2f18'); d.ellipse([100,618,284,702],fill='#8a4e2a'); d.rectangle([110,520,274,590],fill='#000'); save(i,'coffee')
i,d=new(256,768,'#aeb4b9')
for k,s in enumerate('321G'): d.ellipse([58,40+k*180,198,180+k*180],fill='#f4f6f7',outline='#4b5563',width=8); tc(d,128,110+k*180,s,F(78),'#16324d')
save(i,'panel'); i,d=new(128,192,'#aeb4b9'); d.ellipse([24,56,104,136],fill='#f4f6f7',outline='#2f6fd0',width=8); d.polygon([(64,74),(84,112),(44,112)],fill='#2f6fd0'); save(i,'call'); i,d=new(128,64,'#0a0a0a'); save(i,'ind')
i,d=new(384,512,'#050505'); [d.rectangle([20,20+k*30,364,42+k*30],fill='#17191c') or [d.rectangle([30+j*22,28+k*30,36+j*22,34+k*30],fill=R.choice(['#25e06b','#25e06b','#2aa3ff','#f0a020','#222'])) for j in range(15)] for k in range(16)]; save(i,'rack')
# wall graphics
SH=['#c8202f','#1f9d55','#0f9fd8','#f2c417','#f07a22','#16408f','#1a1a1a','#5b1f63']
def shards(n,w,h,k,big=.5):
    i,d=new(w,h,'#f1efe9')
    for _ in range(k):
        x,y=R.uniform(0,w),R.uniform(h*.1,h*1.1); s=h*big*R.uniform(.3,1); d.polygon([(x+R.uniform(-s,s),y+R.uniform(-s,s)) for _ in range(R.choice([3,3,4]))],fill=R.choice(SH))
    for _ in range(14): x,y=R.uniform(0,w),R.uniform(0,h*.7); d.polygon([(x,y),(x+R.uniform(40,130),y+R.uniform(-14,14)),(x+30,y+7)],fill=R.choice(SH))
    save(i,n)
shards('shard1',1024,512,9); shards('shard2',1024,512,10); shards('shard3',512,512,6,.6)
def pix(name,art,cols,bg='#f1efe9',s=32):
    h,w=len(art),max(map(len,art)); i,d=new(w*s,h*s,bg); [d.rectangle([x*s,y*s,x*s+s-1,y*s+s-1],fill=cols[c]) for y,r in enumerate(art) for x,c in enumerate(r) if c in cols]; save(i,name)
pix('pacman',['....yyyyy....','..yyyyyyyyy..','.yyyyyyyyyyy.','.yyyyykyyyyy.','yyyyyyyyyyy..','yyyyyyyyy....','yyyyyyy......','yyyyyyyyy....','yyyyyyyyyyy..','.yyyyyyyyyyy.','.yyyyyyyyyyy.','..yyyyyyyyy..','....yyyyy....'],{'y':'#f2c417','k':'#fff'})
pix('ghost',['.....bbbb.....','...bbbbbbbb...','..bbbbbbbbbb..','.bbwwbbbbwwbb.','.bwwwwbbwwwwb.','.bwwkkbbwwkkb.','bbwwkkbbwwkkbb','bbbwwbbbbwwbbb','bbbbbbbbbbbbbb','bbbbbbbbbbbbbb','bbbbbbbbbbbbbb','bb.bbb..bbb.bb','b...bb..bb...b'],{'b':'#a9bcc4','w':'#fff','k':'#c07a1e'})
pix('tomato',['.....ggg......','...gggggg.....','..rrgggrrrr...','.rrrrrrrrrrr..','rrwwrrrrrrrrr.','rrwwrrrrrrrrr.','rrwrrrrrrrrrr.','rrrrrrrrrrrrr.','.rrrrrrrrrrr..','.rrrrrrrrrrr..','...rrrrrrr....'],{'g':'#2e8f4a','r':'#d2232a','w':'#fff'})
i,d=new(1024,512,'#f1efe9')
for _ in range(110): x,y,s=R.uniform(0,1024),R.uniform(0,512),R.uniform(6,24); a=R.uniform(-.2,.2); d.polygon([(x,y),(x+s,y+s*a),(x+s,y+s+s*a),(x,y+s)],fill=R.choice(['#f07a22','#f2a922','#f2c417','#e2572b','#2f93a8']))
save(i,'squares')
i,d=new(1024,512,'#f1f2f0')
for _ in range(60):
    x,y=R.uniform(0,960),R.uniform(20,480); c=R.choice(['#3a7bd5','#2b2b2b','#d3455b','#2f9e62','#d9c62a'])
    if R.random()<.55: q=[(x,y)]; [q.append((q[-1][0]+R.uniform(6,16),y+R.uniform(-7,7))) for _ in range(12)]; d.line(q,fill=c,width=2)
    else: d.text((x,y),R.choice(['O(n log n)','while(1)','malloc?','*ptr++','printf','a^2+b^2','git push','{ }','norminette','segfault']),font=F(R.randint(12,22),'DejaVuSans-Oblique' if 0 else 'DejaVuSans'),fill=c)
save(i,'doodle')
h=512; g=np.linspace(0,1,h)[:,None,None]; sea=(np.array([24,150,205])*(1-g)+np.array([10,52,110])*g)*np.ones((h,1024,3)); i=Image.fromarray(sea.astype('uint8')); d=ImageDraw.Draw(i)
for _ in range(60): x,y,r=R.uniform(0,1024),R.uniform(0,400),R.uniform(3,12); d.ellipse([x-r,y-r,x+r,y+r],outline='#9fe0f5',width=2)
for _ in range(70):
    x=R.uniform(0,1024); H=R.uniform(40,170); d.line([(x+math.sin(k*.6+x)*6,h-k*H/10) for k in range(11)],fill=R.choice(['#0a3a66','#0b2f5a','#125a7a']),width=R.randint(4,9))
for _ in range(14): x,y=R.uniform(20,1000),R.uniform(60,340); d.ellipse([x,y,x+22,y+9],fill='#0c3f74'); d.polygon([(x,y+4),(x-9,y-1),(x-9,y+10)],fill='#0c3f74')
save(i,'sea')
i,d=new(1024,640,'#2c7fc0' if 0 else '#1d5fa8')
for _ in range(120): x,y=R.randrange(0,1024,64)+R.choice([0,32]),R.randrange(0,640,32); d.rounded_rectangle([x,y+3,x+R.choice([40,56]),y+26],8,fill=R.choice(['#2f7fc4','#2a70b5','#4fb3cf','#174f93']))
save(i,'bluebrick')
i,d=new(1024,640,'#12232f'); [d.rectangle([x,y,x+s,y+s],fill=c) for x,y,s,c in[(R.randint(0,1020),R.randint(0,630),R.choice([4,6,9,14]),R.choice(['#27566e','#1d3f52','#7fb8cc','#335f73'])) for _ in range(260)]]; save(i,'night')
i,d=new(1024,640,'#f1efe9'); s=80
for r in range(8):
    for c in range(-1,26):
        x=c*s/2; y=r*s; t=[(x,y+s),(x+s,y+s),(x+s/2,y)] if (c+r)%2 else [(x,y),(x+s,y),(x+s/2,y+s)]; d.polygon(t,fill=R.choice(['#0f86b8','#12313f','#5fc3dc','#f1efe9','#f1efe9','#1f5f86']))
save(i,'tri')
i,d=new(1024,130,'#f4f2ed'); 
for k in range(5):
    x=90+k*205
    if k%3==0: d.pieslice([x-50,20,x+50,110],180,360,fill='#d9913a'); d.rectangle([x-50,66,x+50,76],fill='#4d9a3c'); d.rectangle([x-50,76,x+50,88],fill='#6b3a1e'); d.rounded_rectangle([x-50,88,x+50,104],7,fill='#d9913a')
    elif k%3==1: d.polygon([(x-50,30),(x+50,30),(x,110)],fill='#f0b62e'); [d.ellipse([x+a,40+b,x+a+16,56+b],fill='#c8302a') for a,b in((-28,0),(6,2),(-10,26))]
    else: d.polygon([(x-30,60),(x+30,60),(x+22,112),(x-22,112)],fill='#c8302a'); [d.rectangle([x-28+j*10,24+(j%3)*8,x-21+j*10,62],fill='#f0c23a') for j in range(6)]
save(i,'food')
i,d=new(900,260,'#c49a5e'); a=np.asarray(i).astype(float)
def osb(w,h):
    i,d=new(w,h,'#c0955a')
    for _ in range(int(w*h/260)): x,y,a,l=R.uniform(0,w),R.uniform(0,h),R.uniform(0,3.14),R.uniform(10,34); dx,dy=math.cos(a)*l/2,math.sin(a)*l/2; [d.line([(x+ox-dx,y+oy-dy),(x+ox+dx,y+oy+dy)],fill=R.choice(['#d8b077','#a87a42','#caa066','#b98a4e','#e0bc86','#96692f']),width=R.randint(3,8)) for ox in(-w,0,w) for oy in(-h,0,h) if -40<x+ox<w+40 and -40<y+oy<h+40]
    return i
save(osb(512,512),'osb'); i=osb(900,260); d=ImageDraw.Draw(i); tc(d,225,130,'G3T',F(120),'#241607'); tc(d,670,130,'R34DY',F(110),'#241607'); save(i,'ready')
i,d=new(420,560,'#a9743d'); d.rounded_rectangle([110,150,310,400],16,fill='#f3efe6'); d.regular_polygon((210,235,62),8,outline='#6a5a3a',width=8) ; tc(d,210,345,'OCP',F(58),'#4a3b22'); save(i,'ocp')
i,d=new(512,512,'#f1efe9')
for _ in range(16):
    c=R.choice(['#e8742a','#e8742a','#5fae3a','#f0b21e']); x=R.randrange(20,500,28); y=R.randrange(0,480,32); q=[(x,y)]; [q.append((q[-1][0]+R.choice([-28,0,28]),q[-1][1]+R.choice([32,64]))) for _ in range(5)]; d.line(q,fill=c,width=9); [d.ellipse([p[0]-10,p[1]-10,p[0]+10,p[1]+10],fill=c) for p in(q[0],q[-1])]
save(i,'circuit')
# transparent floor and glass stickers
def clear(w,h): i=Image.new('RGBA',(w,h),(0,0,0,0)); return i,ImageDraw.Draw(i)
i,d=clear(1024,460); logo(d,60,60,320,'#f5e02a',62); i.save('tex/f1337.png')
i,d=clear(1024,300); d.text((60,20),'ECOLE',font=F(110),fill='#23365f'); logo(d,560,40,80,'#23365f',15); [d.polygon([(20+k*26,300),(34+k*26,300),(70+k*26,170),(56+k*26,170)],fill='#23365f') for k in range(6)]; [d.polygon([(990-k*26,300),(1004-k*26,300),(968-k*26,170),(954-k*26,170)],fill='#23365f') for k in range(6)]; i.save('tex/ecole.png')
i,d=clear(700,700); 
for k in range(18):
    a=k*math.pi/9; c,s=math.cos(a),math.sin(a); o=lambda r,t:(350+c*r-s*t,350+s*r+c*t); t=R.choice([-34,34]); q=[o(180,0),o(235,0),o(262,t),o(320,t)]; d.line(q,fill='#1c1c1c',width=13); d.ellipse([q[-1][0]-15,q[-1][1]-15,q[-1][0]+15,q[-1][1]+15],fill='#1c1c1c')
i.save('tex/circ.png')
# tiling surfaces
def noise(n,oct=((4,1),(8,.6),(16,.4),(64,.35))):
    o=np.zeros((n,n))
    for f,a in oct:
        g=N.random((f,f)); g=np.pad(g,((0,1),(0,1)),'wrap'); o+=a*np.asarray(Image.fromarray((g*255).astype('uint8')).resize((n+n//f,n+n//f),Image.BICUBIC))[:n,:n]/255
    return (o-o.min())/(o.max()-o.min())
def tint(c,v,amp): return np.clip(np.array(c)[None,None]*(1+amp*(v[...,None]-.5)),0,255)
n=512
def blocks(name,c,rows,cols,amp,joint,var,gap=3,sh=.5):
    a=tint(c,noise(n,((8,.5),(32,.8),(128,.9))),amp); rh=n//rows
    for r in range(rows):
        cw=n//cols
        for k in range(cols): x0=int(k*cw+(r%2)*cw*sh)%n; f=1+var*(N.random()-.5); xs=np.arange(x0,x0+cw)%n; a[r*rh:(r+1)*rh,xs]*=f; a[r*rh:(r+1)*rh,xs[:gap]]*=joint
        a[r*rh:r*rh+gap]*=joint
    save(Image.fromarray(np.clip(a,0,255).astype('uint8')),name,80)
blocks('t_stone',(222,203,168),4,2,.34,.80,.07); blocks('t_slate',(142,112,80),16,3,.5,.42,.75,2,.37); blocks('t_tile',(205,186,154),2,2,.16,.86,.05,2,0)
save(Image.fromarray(tint((196,198,197),noise(n,((4,1),(8,.6),(16,.3),(128,.25))),.12).astype('uint8')),'t_floor',80)
save(Image.fromarray(tint((186,174,156),noise(n,((4,1),(8,.7),(16,.4),(128,.3))),.2).astype('uint8')),'t_floorB',80)
save(Image.fromarray(tint((184,150,118),noise(n,((64,.6),(128,1))),.22).astype('uint8')),'t_plaza0',80); blocks('t_plaza',(186,160,132),8,4,.2,.84,.12,2)
save(Image.fromarray(tint((92,140,45),noise(n,((32,.6),(128,1.6),(256,1))),1.1).astype('uint8')),'t_moss',78)
a=tint((128,132,142),noise(n,((128,1),(256,1))),.2); C=[(38,96,150),(58,130,180),(84,96,120),(30,70,120)]
for _ in range(15): x,y=N.integers(0,8,2)*64; w,h=((64,128),(128,64))[N.integers(0,2)]; c=C[N.integers(0,4)]; a[np.ix_(np.arange(y,y+h)%n,np.arange(x,x+w)%n)]=tint(c,noise(n,((128,1),(256,1)))[:h,:w],.22)
save(Image.fromarray(np.clip(a,0,255).astype('uint8')),'t_carpet',80)
i,d=new(256,256,'#d9d6cc' if 0 else '#6f7072'); [d.line([(x,-20),(x+300,280)],fill='#141415',width=9) or d.line([(x,280),(x+300,-20)],fill='#141415',width=9) for x in range(-320,320,32)]; save(i,'t_mesh',84)
a=tint((190,140,84),noise(n,((4,.5),(128,.4))),.2); a*=1+.10*np.sin(np.linspace(0,60*np.pi,n)+3*noise(n,((4,1),(8,.4))))[...,None]; save(Image.fromarray(np.clip(a,0,255).astype('uint8')),'t_wood',80)
a=tint((38,92,84),noise(n,((128,1),(256,1))),.25); 
for k in range(4): a[k*128:k*128+5]=(214,190,120); a[k*128+58:k*128+61]*=1.35
save(Image.fromarray(np.clip(a,0,255).astype('uint8')),'t_prayer',80)
fs=sorted(glob.glob('tex/*.*')); W=8; im=Image.new('RGB',(W*250,-(-len(fs)//W)*210),'#888')
for k,f in enumerate(fs): a=Image.open(f).convert('RGBA'); a.thumbnail((244,190)); im.paste(a,(k%W*250,k//W*210+14),a); ImageDraw.Draw(im).text((k%W*250+2,k//W*210),f[4:],fill='white')
im.save('out/tex.png')
import os; print(len(fs),sum(map(os.path.getsize,fs))//1024,'KB')
