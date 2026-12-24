# Makes the sharper surface pictures and their relief (n_*) in tex/. Run: python3 tex2.py [folder with kb.png mouse.png yleaf.png ybark.png]
import numpy as np, sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R=np.random.default_rng(1337); T=os.path.dirname(os.path.abspath(__file__))+'/tex/'
def noise(n,f,o=4,ax=1,ay=1):   # tileable value noise
    out=np.zeros((n,n)); a=1; s=0
    for i in range(o):
        gx,gy=max(1,int(f*ax*2**i)),max(1,int(f*ay*2**i))
        if max(gx,gy)>n: break
        g=R.random((gy,gx)); y=np.arange(n)*gy/n; x=np.arange(n)*gx/n; y0,x0=y.astype(int),x.astype(int); fy,fx=y-y0,x-x0; fy=(fy*fy*(3-2*fy))[:,None]; fx=(fx*fx*(3-2*fx))[None]
        A=lambda dy,dx:g[(y0+dy)%gy][:,(x0+dx)%gx]; out+=a*((A(0,0)*(1-fx)+A(0,1)*fx)*(1-fy)+(A(1,0)*(1-fx)+A(1,1)*fx)*fy); s+=a; a*=.5
    return out/s
rgb=lambda h:np.array([int(h[i:i+2],16) for i in(0,2,4)],float)
def save(n,a,q=86): Image.fromarray(np.clip(a,0,255).astype('uint8')).save(T+n+'.jpg',quality=q)
def normal(n,h,s,size=None):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; l=np.sqrt(dx*dx+dy*dy+1); a=np.stack([-dx/l,dy/l,1/l],-1)*127.5+127.5; im=Image.fromarray(a.astype('uint8')); im=im.resize((size,size),Image.LANCZOS) if size else im; im.save(T+n+'.jpg',quality=88)
def blur(a,r):
    k=np.exp(-.5*(np.arange(-3*r,3*r+1)/r)**2); k/=k.sum(); 
    for ax in(0,1): a=sum(np.roll(a,i,ax)*w for i,w in zip(range(-3*r,3*r+1),k))
    return a
def edges(n,xs,ys,w):   # distance based grout mask, 1 inside the joint
    m=np.zeros((n,n)); i=np.arange(n)
    for x in xs: d=np.minimum(abs(i-x),n-abs(i-x)); m=np.maximum(m,np.clip(w+1-d,0,1)[None,:])
    for y in ys: d=np.minimum(abs(i-y),n-abs(i-y)); m=np.maximum(m,np.clip(w+1-d,0,1)[:,None])
    return m
N=1024
# speckled terrazzo tiles, 40 cm, picture covers 1.6 m
a=np.ones((N,N,3))*rgb('dfe0de')
im=Image.new('RGB',(N*2,N*2)); base=Image.fromarray(a.astype('uint8')).resize((N*2,N*2)); d=ImageDraw.Draw(base)
for k in range(9000):
    x,y=R.random(2)*N*2; r=R.exponential(3.2)+1.2; c=[(176,176,172),(150,150,148),(198,196,190),(235,235,232),(120,120,120),(205,198,184)][R.choice(6,p=[.26,.18,.2,.2,.06,.1])]; t=R.random()*6.3; p=[(r*(.6+.6*R.random())*np.cos(t+i*1.26),r*(.6+.6*R.random())*np.sin(t+i*1.26)) for i in range(5)]
    for ox in(-2*N,0,2*N):
        for oy in(-2*N,0,2*N):
            if -20<x+ox<2*N+20 and -20<y+oy<2*N+20: d.polygon([(x+ox+u,y+oy+v) for u,v in p],fill=c)
a=np.asarray(base.resize((N,N),Image.LANCZOS)).astype(float); j=edges(N,range(0,N,256),range(0,N,256),.6); sh=np.repeat(np.repeat(R.uniform(.97,1.02,(4,4)),256,0),256,1); a*=sh[...,None]; a=a*(1-j[...,None]*.38)+rgb('8d8f8e')*j[...,None]*.38; save('t_terrazzo',a,80)
normal('n_tile4',-blur(j,1),1.2,512)
# polished concrete, light and brown, 6 m
for n,c,s in(('t_floor','d0d3d2',1),('t_floorB','b9a288',1.5),('t_tile','bfa98a',1.2)):
    f=noise(N,3,6); g=noise(N,40,4); a=np.ones((N,N,3))*rgb(c); a*=(1+(f-.5)*.17*s+(g-.5)*.07*s)[...,None]; sp=(R.random((N,N))>.996); a-=blur(sp*1.,1)[...,None]*42; js=(0,512) if n!='t_floor' else (0,)
    j=edges(N,js,js,.7); a=a*(1-j[...,None]*.45)+a*.45*j[...,None]; save(n,a,82)
normal('n_conc',noise(N,24,4)*.6+noise(N,3,3),3.0,512)
# split faced travertine blocks, picture covers 3 x 2 m
rows=4; H=N//rows; h=np.zeros((N,N)); col=np.zeros((N,N,3)); jm=edges(N,[],range(0,N,H),2.2)
for r in range(rows):
    c=[(0,340,700),(170,560,860),(60,420,760),(230,520,900)][r]; jm[r*H:(r+1)*H]=np.maximum(jm[r*H:(r+1)*H],edges(N,c,[],2.2)[r*H:(r+1)*H]); xs=np.arange(N)
    idx=np.searchsorted(c,xs,'right')%len(c); t=R.uniform(.9,1.07,len(c)); b=[rgb(x) for x in('d9c5a0','d2bb93','dfceae')]; pick=[b[R.integers(3)] for _ in c]
    for i in range(len(c)): m=idx==i; col[r*H:(r+1)*H,m]=pick[i]*t[i]
rough=noise(N,14,6); fine=noise(N,70,3); pits=np.clip((noise(N,60,2,.5,1.6)-.66)*5,0,1); jb=blur(jm,2)
h=rough*1.0+fine*.35-pits*.35-jb*1.1; light=(np.roll(h,-3,0)-np.roll(h,3,0)); a=col*(1+(rough-.5)*.22+(fine-.5)*.16)[...,None]; a*=(1-pits*.25-jm*.42+np.clip(light,-.3,.3)*.4)[...,None]; save('t_stone',a,84); normal('n_stone',h,9)
# stacked ledge stone
h=np.zeros((N,N)); a=np.zeros((N,N,3)); y=0; k=0
while y<N:
    H=int(R.choice([26,34,42,50])); H=min(H,N-y); H=N-y if N-y-H<20 else H; x=int(R.integers(0,200)); x0=x
    while x<x0+N:
        w=int(R.integers(110,330)); w=min(w,x0+N-x); w=x0+N-x if x0+N-x-w<70 else w; c=rgb(R.choice(['9a8468','7d6a55','b39a78','6b5d4f','8c7a66','a58c69','5f554b']))*R.uniform(.85,1.12); z=R.uniform(.2,1); tl=R.uniform(-.25,.25); ix=np.arange(x,x+w)%N; yy=np.arange(H)
        e=np.minimum(np.minimum(np.arange(w),w-1-np.arange(w))[None,:]/7,np.minimum(yy,H-1-yy)[:,None]/5).clip(0,1); a[np.ix_(np.arange(y,y+H),ix)]=c; h[np.ix_(np.arange(y,y+H),ix)]=(z+tl*np.linspace(-1,1,w)[None])*e**.5; x+=w
    y+=H
g=noise(N,10,6,1,4); f=noise(N,80,3,.6,2); a*=(.72+.36*g+.22*f)[...,None]*(.35+.65*np.clip(h*2.2,0,1))[...,None]; save('t_slate',a,82); normal('n_slate',blur(h,1)*2.2+g*.8+f*.3,5)
# wood grain
g=noise(N,4,6,8,1); r=np.sin((noise(N,2,3,3,1)*14+np.arange(N)[None]*2*np.pi*6/N))*.5+.5; a=rgb('bf8a50')*(.78+.3*g+.12*r)[...,None]; save('t_wood',a,82); normal('n_wood',g+r*.15,2.0,512)
# woven fabric and carpet
i=np.arange(512); w=(np.sin(i*2*np.pi/8)[None]*np.sign(np.sin(i*2*np.pi/16))[:,None]+np.sin(i*2*np.pi/8)[:,None]*np.sign(np.sin(i*2*np.pi/16))[None]); h=w*.5+noise(512,128,1)*.8; normal('n_cloth',h,.9)
c=noise(N,200,2); old=Image.open(T+'t_carpet0.jpg').convert('RGB').resize((N,N),Image.LANCZOS)
a=np.asarray(old).astype(float)*(.78+.44*c)[...,None]; save('t_carpet',a,78)
# relief for painted brick, chipboard and moss, taken from the pictures
for n,o,s,b in(('bluebrick','n_bluebrick',2.2,2),('osb','n_osb',3,1),('t_moss','n_moss',5,1)):
    g=np.asarray(Image.open(T+n+'.jpg').convert('L').resize((512,512))).astype(float)/255; normal(o,blur(g,b),s)
normal('n_plaster',noise(N,30,4)+noise(N,120,2)*.5,1.1,512)
# plaza paving, 4 m
a=np.ones((N,N,3))*rgb('b7a58d'); j=edges(N,range(0,N,128),range(0,N,128),1.0); t=np.repeat(np.repeat(R.uniform(.88,1.1,(8,8)),128,0),128,1); a*=(t*(1+(noise(N,30,4)-.5)*.22))[...,None]; a*=(1-j*.4)[...,None]; save('t_plaza',a,80); normal('n_plaza',-blur(j,1)+noise(N,50,3)*.3,2,512)
# login picture on the iMacs: faceted red, orange and night blue
W,H=1280,720; S=3; im=Image.new('RGB',(W*1,H*1)); d=ImageDraw.Draw(im); gx,gy=15,9; P=[[((i+(R.random()-.5)*.95*(0<i<gx))*W/gx,(k+(R.random()-.5)*.95*(0<k<gy))*H/gy) for i in range(gx+1)] for k in range(gy+1)]
def shade(p):
    x,y=p[0]/W,p[1]/H; q=np.exp(-((x-.26)/.2)**2-((y-.55)/.34)**2)+np.exp(-((x-.76)/.2)**2-((y-.5)/.34)**2)+.25*np.exp(-((x-.5)/.5)**2-((y-.95)/.2)**2); q=np.clip(q*R.uniform(.55,1.25),0,1); k=[rgb('120c18'),rgb('4a1322'),rgb('a8242a'),rgb('e2572e'),rgb('f7b98a')]; f=q*(len(k)-1); i=min(int(f),len(k)-2); return tuple(int(v) for v in k[i]*(1-f+i)+k[i+1]*(f-i))
for k in range(gy):
    for i in range(gx):
        a,b,c,e=P[k][i],P[k][i+1],P[k+1][i+1],P[k+1][i]
        for t in((a,b,c),(a,c,e)) if R.random()<.5 else ((a,b,e),(b,c,e)): m=(sum(p[0] for p in t)/3,sum(p[1] for p in t)/3); d.polygon(t,fill=shade(m))
im=im.filter(ImageFilter.GaussianBlur(.6)); d=ImageDraw.Draw(im); u=15; x=W/2-3.55*4*u/2-20
G={'1':['010','110','010','010','010'],'3':['111','001','111','001','111'],'7':['111','001','001','001','001']}
for ch in '1337':
    for ry,row in enumerate(G[ch]):
        for rx,v in enumerate(row):
            if v=='1': d.rectangle([x+rx*u*1.25,96+ry*u*1.25,x+rx*u*1.25+u*1.27,96+ry*u*1.25+u*1.27],fill='white')
    x+=u*1.25*3+22
d.rounded_rectangle([W/2-95,H*.77,W/2+95,H*.77+30],5,fill='#e9e6ea'); d.rounded_rectangle([W/2-95,H*.77+40,W/2+95,H*.77+70],5,fill='#cfcad2'); im.save(T+'imac.jpg',quality=88)
# elevator panel, brushed steel with round buttons
F=lambda s,b=True:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
def steel(w,h): n=np.repeat(R.normal(0,1,(h,1)),w,1)*4+np.repeat(R.normal(0,1,(1,w)),h,0)*0+R.normal(0,1.5,(h,w)); g=np.linspace(-10,10,w)[None]; return Image.fromarray(np.clip(178+n+g,0,255).astype('uint8')).convert('RGB').filter(ImageFilter.GaussianBlur(.5))
im=steel(512,1536); d=ImageDraw.Draw(im); d.rectangle([6,6,505,1529],outline='#6f747a',width=5)
def btn(d,cx,cy,r,t,s):
    d.ellipse([cx-r-10,cy-r-10,cx+r+10,cy+r+10],fill='#767b81'); d.ellipse([cx-r-4,cy-r-4,cx+r+4,cy+r+4],fill='#2f3338'); d.ellipse([cx-r,cy-r,cx+r,cy+r],fill='#dfe3e6'); d.ellipse([cx-r+9,cy-r+9,cx+r-9,cy+r-9],fill='#c9ced3'); d.text((cx,cy-2),t,font=F(s),fill='#16181b',anchor='mm')
for i,t in enumerate('321GP'): btn(d,256,154+i*307,100,t,108)   # P is the parking
im.resize((384,1152),Image.LANCZOS).save(T+'panel.jpg',quality=88)
im=steel(256,384); d=ImageDraw.Draw(im); d.rectangle([4,4,251,379],outline='#6f747a',width=4); btn(d,128,192,66,'',10); d.polygon([(128,152),(164,214),(92,214)],fill='#1b1d20'); im.save(T+'call.jpg',quality=88)
# coffee machine front
W,H=600,1200; im=Image.new('RGB',(W,H),'#0e0d0d'); d=ImageDraw.Draw(im)
g=np.asarray(im).astype(float); yy,xx=np.mgrid[0:H,0:W]; g+=np.exp(-((xx-300)/330)**2-((yy-960)/190)**2)[...,None]*np.array([70,34,14]); im=Image.fromarray(np.clip(g,0,255).astype('uint8')); d=ImageDraw.Draw(im)
for i,t in enumerate(('BUT','FIRST','COFFEE.')): d.text((70,70+i*92),t,font=F(92),fill='#f4f1ec')
for k in range(8):
    for s in(0,1): x,y=205+s*110,470+k*42; d.rounded_rectangle([x,y,x+84,y+28],6,fill='#eceff2'); d.rounded_rectangle([x+6,y+8,x+44,y+13],2,fill='#6b6f75')
d.rounded_rectangle([425,470,520,560],8,fill='#173a4c'); d.text((472,515),'0.00',font=F(26),fill='#9ff0ff',anchor='mm'); d.rounded_rectangle([455,590,500,602],4,fill='#000'); d.rounded_rectangle([430,630,520,690],8,fill='#26282b')
d.ellipse([130,905,470,1075],fill='#efe8dd'); d.ellipse([150,918,450,1050],fill='#3a1c0d'); d.ellipse([168,928,432,1036],fill='#7a451f'); d.ellipse([205,944,395,1016],fill='#c08a4e'); d.ellipse([245,960,355,1000],fill='#e7c492')
im=im.filter(ImageFilter.GaussianBlur(.7)); im.save(T+'coffee.jpg',quality=86)
# pictures from the downloaded models
if len(sys.argv)>1:
    S=sys.argv[1]
    for n,w in(('kb',1024),('mouse',200)): i=Image.open(f'{S}/{n}.png').convert('RGB'); i.resize((w,round(w*i.height/i.width)),Image.LANCZOS).save(T+n+'.jpg',quality=90)
    for n in('yleaf','ybark'): i=Image.open(f'{S}/{n}.png').convert('RGB'); i.thumbnail((384,384)); i.save(T+n+'.jpg',quality=84)
