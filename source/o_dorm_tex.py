# Draws the pictures for the rooms of the student residence into tex/o_d_*.jpg. Run: v/bin/python o_dorm_tex.py
# Everything is made from numbers, so it needs no photos. dorm.py uses the pictures, and SIGN below says where each word of the signs lies.
import json,math,os,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
T=os.path.dirname(os.path.abspath(__file__))+'/tex/'; R=np.random.default_rng(1337)
def save(a,n,q=88): (a if isinstance(a,Image.Image) else Image.fromarray(np.clip(a*255+.5,0,255).astype('u1'))).convert('RGB').save(T+n+'.jpg',quality=q,subsampling=0)
def noise(h,w,fy,fx,o=4,seed=0):   # soft noise that repeats at the edges
    r=np.random.default_rng(seed); a=np.zeros((h,w)); k=1.
    for i in range(o):
        gy,gx=max(1,fy*2**i),max(1,fx*2**i); g=r.random((gy,gx)); y,x=np.arange(h)/h*gy,np.arange(w)/w*gx; y0,x0=y.astype(int),x.astype(int); s=lambda t:t*t*(3-2*t); v,u=s(y-y0)[:,None],s(x-x0)[None]; y1,x1=(y0+1)%gy,(x0+1)%gx
        a+=k*((g[y0][:,x0]*(1-u)+g[y0][:,x1]*u)*(1-v)+(g[y1][:,x0]*(1-u)+g[y1][:,x1]*u)*v); k*=.5
    return (a-a.min())/(a.max()-a.min())
col=lambda h:np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
mix=lambda a,b,t:a+(b-a)*t[...,None]
def oak(S=1024,n=10):   # 2 m of planks, 20 cm wide. they run along y
    out=np.zeros((S,S,3)); w=S/n
    for i in range(n):
        a,b=round(i*w),round((i+1)*w); cut=int(R.integers(0,S)); grain=noise(S,b-a,3,14,4,100+i)*.6+noise(S,b-a,2,40,3,200+i)*.4; ring=.5+.5*np.sin((grain*7+np.linspace(0,2,b-a)[None])*math.pi*2)
        for k,(y0,y1) in enumerate(((0,S//2),(S//2,S))):
            t=R.uniform(-.05,.05); p=mix(col('b48a5f'),col('d6b48a'),grain[y0:y1])*(1+t)-.045*ring[y0:y1][...,None]; p[:3]*=.62; p[:,:2]*=.62; p[:,-1:]*=.8; out[y0:y1,a:b]=p
        out[:,a:b]=np.roll(out[:,a:b],cut,0)
    return out
def marble(S=768):
    v=noise(S,S,3,3,5,7); w=noise(S,S,2,2,4,8); y,x=np.mgrid[:S,:S]/S; vein=0
    for k,(p,q,b,t) in enumerate(((1,1,.5,.05),(2,1,.42,.022),(1,2,.35,.016))): l=np.abs(((p*x+q*y+b*(v-.5)*2.2+k*.37+.5)%1)-.5)*2; vein=np.maximum(vein,np.exp(-(l/t)**2)*(.9 if k==0 else .5)*np.clip(w*2.4-.6,0,1))   # soft veins that run one way
    a=mix(col('efece6'),col('dedad2'),w); a=mix(a,col('a39a8e'),vein*.5)
    for k in range(2): p=k*S//2; a[p:p+2]*=.86; a[:,p:p+2]*=.86
    return a
def rubber(S=512):
    a=np.ones((S,S,3))*col('26282b')*(.9+.2*noise(S,S,16,16,3,3))[...,None]; m=R.random((S,S))
    for lo,hi,c in((0,.012,'8d949a'),(.012,.02,'3aa58f'),(.02,.032,'55595e')): q=(m>=lo)&(m<hi); q=q|np.roll(q,1,0)&(R.random((S,S))<.6); a[q]=col(c)
    a[:3]*=.6; a[:,:3]*=.6; return a
def rug(S=512):
    y,x=np.mgrid[:S,:S]; w=.5+.5*np.sin(x/S*math.pi*2*64)*np.sin(y/S*math.pi*2*64); n=noise(S,S,10,10,4,11); return mix(col('6f7274'),col('a5a6a4'),n*.75+.25*w)
def swirl(S=1024):   # the round light trails behind the bed. grey, because every room gives it its own colour
    y,x=np.mgrid[:S,:S]/S-.5; x-=.04; y+=.02; r=np.hypot(x,y); a=np.arctan2(y,x); v=np.zeros((S,S))
    for k in range(38): r0=.12+.0125*k+R.uniform(-.004,.004); q=r0*(1+.05*np.sin(a+k*.13+R.uniform(0,.5))+.02*np.sin(2*a+k*.3)); w=R.uniform(.0008,.0034); v+=R.uniform(.2,1)*np.exp(-((r-q)/w)**2)*(.35+.65*(.5+.5*np.sin(a*1+k*.21+R.uniform(0,1.2)))**1.5)
    glow=np.exp(-((r-.27)/.13)**2)*.42+np.exp(-((r-.17)/.03)**2)*.3; d=R.random((S,S)); dots=np.clip((d-.9988)/.0012,0,1)*(r<.5); dots=np.asarray(Image.fromarray((dots*255).astype('u1')).filter(ImageFilter.GaussianBlur(.9)),'f4')/255*3
    g=np.clip(.34+glow*.8+v*.55+dots,0,1); return np.repeat(g[...,None],3,2)*np.array([1,1,1])
def pano(w=1024,h=208):   # dunes at dusk, in the long black frame on the wall
    y=np.linspace(0,1,h)[:,None]*np.ones((1,w)); a=mix(col('33507e'),col('f2a765'),np.clip(y*1.5,0,1)); x=np.linspace(0,1,w); sun=np.exp(-(((x[None]-.68)*w/h)**2+((y-.42))**2)/.012); a=mix(a,col('fff0c8'),np.clip(sun,0,1))
    for k,(b,c) in enumerate((( .56,'b5714c'),(.68,'8a4d3b'),(.82,'4d2f33'))): l=b+.07*np.sin(x*math.pi*2*(1.3+k*.7)+k*2)+.03*np.sin(x*math.pi*2*(3.1+k)+k); m=np.clip((y-l[None])*60,0,1); a=mix(a,col(c)*(1.05-.35*np.clip(y-l[None],0,1)[...,None]),m)
    return a
def art():   # four prints, two by two
    S=512; im=Image.new('RGB',(S*2,S*2),'#eee7da'); d=ImageDraw.Draw(im,'RGBA'); L=['#d9643a','#1f4d5c','#e8b04b','#23262b','#7f9b86','#c98d6b']
    d.rectangle((0,0,S,S),fill='#efe8db'); d.ellipse((120,70,400,350),fill=L[0]); d.pieslice((70,230,430,590),180,360,fill=L[1]); d.rectangle((0,410,S,S),fill='#efe8db'); d.line((60,410,450,410),fill=L[3],width=6)
    d.rectangle((S,0,2*S,S),fill='#23343b'); [d.arc((S+256-r,300-r,S+256+r,300+r),180,360,fill=('#e8b04b','#d9643a','#efe8db')[k%3],width=13) for k,r in enumerate(range(40,250,26))]
    d.rectangle((0,S,S,2*S),fill='#dcd3c2'); [d.rounded_rectangle((60+k*78,S+90+(k*53)%130,112+k*78,2*S-60),26,fill=L[k%6]) for k in range(5)]
    d.rectangle((S,S,2*S,2*S),fill='#e9dfcc'); [d.polygon([(S+30+k*60,2*S-60),(S+150+k*70,S+110+k*46),(S+290+k*62,2*S-60)],fill=(L[1],L[4],L[2],L[0])[k]+'e0') for k in range(4)]; d.ellipse((S+350,S+60,S+430,S+140),fill=L[0]); return im
F=lambda s,b=True:ImageFont.truetype(next(p for p in('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/Library/Fonts/Arial Bold.ttf') if os.path.exists(p)),s) if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') or os.path.exists('/Library/Fonts/Arial Bold.ttf') else ImageFont.load_default(s)
def screens():   # left: the TV. right, from top to bottom: a treadmill, code
    im=Image.new('RGB',(1024,512),'#0a0d12'); d=ImageDraw.Draw(im); g=mix(col('0c1c2c'),col('1b6f73'),noise(288,512,2,3,3,21)); im.paste(Image.fromarray((g*255).astype('u1')).resize((512,288)),(0,0)); d.text((34,30),'1337',font=F(44),fill='#fff'); d.text((34,86),'Good evening, student',font=F(19),fill='#d8f3ee')
    for k,c in enumerate(('#d9643a','#e8b04b','#3f8f84','#5b6fd0')): d.rounded_rectangle((34+k*116,170,136+k*116,240),9,fill=c)
    d.rectangle((512,0,1024,256),fill='#0b1116'); d.line([(540+i*8,170-34*math.sin(i*.35)-18*math.sin(i*.9)) for i in range(57)],fill='#35d6b5',width=6); [d.text((540+k*156,196),t,font=F(30),fill='#fff') for k,t in enumerate(('5.2 km','24:10','312'))]; d.text((540,24),'RUN',font=F(40),fill='#35d6b5')
    d.rectangle((512,256,1024,512),fill='#14171d')
    for k in range(14): x=534+int(R.integers(0,4))*22; [d.rounded_rectangle((x+a,272+k*16,x+a+b,280+k*16),3,fill=c) for a,b,c in((0,int(R.integers(30,90)),'#57c7ff'),(110,int(R.integers(40,140)),'#e8e6df'),(270,int(R.integers(20,90)),'#ff9f6b'))]
    return im
def books():
    im=Image.new('RGB',(1024,256),'#191512'); d=ImageDraw.Draw(im); x=0; C=['#a63d2f','#1f4d5c','#e0c08a','#33363c','#6f8f7a','#c98d6b','#e9e2d3','#2f3f73','#8c2f4a']
    while x<1024: w=int(R.integers(14,34)); h=int(R.integers(170,244)); c=C[int(R.integers(0,9))]; d.rectangle((x,256-h,x+w-2,256),fill=c); d.rectangle((x+4,256-h+22,x+w-6,256-h+30),fill='#f3ead2'); x+=w
    return im
SIGN=['Gym','Cinema','Games','Study','Laundry','Prayer room','Kitchen','Reception','Welcome home','Rooms','Lounge','Quiet, please','Stairs','Train like a coder','Restaurant','Exit']
def signs():   # white words on black, two columns of eight
    im=Image.new('RGB',(1024,1024),'#121315'); d=ImageDraw.Draw(im)
    for k,t in enumerate(SIGN):
        s=84
        while d.textlength(t,font=F(s))>470: s-=2
        d.text((256+512*(k%2),64+128*(k//2)),t,font=F(s),fill='#f5f3ee',anchor='mm')
    return im
if __name__=='__main__':
    save(oak(),'o_d_oak'); save(marble(),'o_d_marb'); save(rubber(),'o_d_rub'); save(rug(),'o_d_rug'); save(swirl(),'o_d_swirl'); save(pano(),'o_d_pano'); save(art(),'o_d_art'); save(screens(),'o_d_scr'); save(books(),'o_d_books'); save(signs(),'o_d_sign',92)
