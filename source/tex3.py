# Leaves, palm fans, water spray and rusted steel. Run: python3 -I tex3.py
import math,random,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
T=os.path.dirname(os.path.abspath(__file__))+'/tex/'; R=random.Random(7); rn=np.random.default_rng(7)
def bleed(im):   # leaf colour under the empty part, so edges stay green
    a=np.asarray(im).astype(float); m=a[...,3:]/255; c=Image.fromarray((a[...,:3]*m).astype('uint8')).filter(ImageFilter.GaussianBlur(14)); w=Image.fromarray((a[...,3]).astype('uint8')).filter(ImageFilter.GaussianBlur(14)); f=np.asarray(c)/np.maximum(np.asarray(w)[...,None]/255,.02); return Image.fromarray(np.dstack([np.clip(a[...,:3]*m+f*(1-m),0,255),a[...,3]]).astype('uint8'),'RGBA')
# twig with glossy oval leaves
S=1024; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
for _ in range(9): a=R.uniform(0,6.28); d.line([(512,512),(512+430*math.cos(a),512+430*math.sin(a))],fill=(70,58,38,255),width=9)
for k in range(150):
    r=440*math.sqrt(R.random()); t=R.uniform(0,6.28); x,y=512+r*math.cos(t),512+r*math.sin(t); a=t+R.uniform(-1,1); L=R.uniform(62,100); w=L*.27; g=R.uniform(.55,1.15); c=(int(52*g),int(88*g),int(34*g),255)
    p=[(x+u*L*math.cos(a)-v*math.sin(a),y+u*L*math.sin(a)+v*math.cos(a)) for u,v in[(i/8-.5,w*math.sin(math.pi*i/8)) for i in range(9)]+[(i/8-.5,-w*math.sin(math.pi*i/8)) for i in range(8,-1,-1)]]
    d.polygon(p,fill=c); q=p[:9]+[p[8],p[0]]; d.polygon(q,fill=tuple(int(min(255,v*1.22)) for v in c[:3])+(255,)); d.line([p[0],p[8]],fill=(150,165,95,255),width=3)
bleed(im).resize((512,512),Image.LANCZOS).save(T+'foli.png')
# fan leaf of a Washingtonia palm, stalk at the bottom middle
im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); O=(512,960)
for k in range(46):
    t=-math.pi/2+(k-22.5)/22.5*1.72; L=R.uniform(.88,1)*880*(1-.46*abs(k-22.5)/22.5); g=R.uniform(.75,1.1); n=(-math.sin(t),math.cos(t)); P=lambda s,w,b=0:(O[0]+L*s*math.cos(t)+n[0]*w+b*math.cos(t)*0,O[1]+L*s*math.sin(t)+n[1]*w+b)
    dr=R.uniform(0,90); d.polygon([P(0,0),P(.55,27),P(.82,13,dr*.4),P(1,0,dr),P(.82,-13,dr*.4),P(.55,-27)],fill=(int(66*g),int(98*g),int(44*g),255)); d.polygon([P(0,0),P(.55,27),P(.82,13,dr*.4),P(1,0,dr)],fill=(int(92*g),int(124*g),int(58*g),255))
d.line([(512,1024),(512,900)],fill=(140,140,70,255),width=26); bleed(im).resize((512,512),Image.LANCZOS).save(T+'fan.png')
a=np.asarray(Image.open(T+'fan.png')).astype(float).copy(); a[...,:3]=a[...,:3].mean(2,keepdims=True)*np.array([1.45,1.15,.8]); Image.fromarray(np.clip(a,0,255).astype('uint8'),'RGBA').resize((256,256),Image.LANCZOS).save(T+'fandry.png')
# fountain spray
W,H=256,768; al=np.zeros((H*2,W*2))
im=Image.new('L',(W*2,H*2),0); d=ImageDraw.Draw(im)
for k in range(9000):
    v=R.random()**.7; y=H*2*(1-v*.97); sp=(14+100*v*v*(1.15-v)+(70*(1-v)**6)); x=W+R.gauss(0,sp*.55); r=R.choice([1,1,1,2,2,3])*(1 if v<.85 else .8); d.ellipse([x-r,y-r*R.uniform(1,3.5),x+r,y+r*R.uniform(1,3.5)],fill=R.randint(110,255))
co=Image.new('L',im.size,0); d=ImageDraw.Draw(co); d.polygon([(W-13,H*2),(W+13,H*2),(W+34,H*.75),(W+22,H*.2),(W-18,H*.2),(W-32,H*.75)],fill=150); al=np.asarray(im).astype(float)*.95+np.asarray(co.filter(ImageFilter.GaussianBlur(14))).astype(float); al=np.asarray(Image.fromarray(np.clip(al,0,255).astype('uint8')).resize((W,H),Image.LANCZOS)); Image.fromarray(np.dstack([np.full((H,W,3),250,'uint8'),al]),'RGBA').save(T+'spray.png')
# palm trunk
im=Image.new('RGB',(256,512),'#5b4a39'); d=ImageDraw.Draw(im)
for y in range(-40,560,26):
    for x in range(-40,300,32): o=16*((y//26)%2); g=R.uniform(.7,1.25); d.polygon([(x+o,y),(x+o+34,y),(x+o+25,y+38),(x+o+9,y+40)],fill=(int(104*g),int(84*g),int(64*g))); d.line([(x+o+9,y+40),(x+o+25,y+38)],fill='#241b13',width=5)
im.filter(ImageFilter.GaussianBlur(.8)).save(T+'trunk.jpg',quality=84)
# rusted steel with rows of round holes near the top, 3 m wide and 6 m high
n=np.zeros((1024,512))
for f in(4,8,16,32,64,128): n+=np.asarray(Image.fromarray(rn.random((f*2,f)).astype('f4')).resize((512,1024),Image.BICUBIC))/f**.55
n=(n-n.min())/(n.max()-n.min()); st=np.asarray(Image.fromarray(rn.random((6,128)).astype('f4')).resize((512,1024),Image.BICUBIC)); n=n*.75+st*.25; c=np.array([92,42,28])*(1-n[...,None])+np.array([176,88,54])*n[...,None]; im=Image.fromarray(c.astype('uint8')); d=ImageDraw.Draw(im)
for x in(0,171,341): d.line([(x,0),(x,1024)],fill='#4a2418',width=2)
for y in(0,256,512,768): d.line([(0,y),(512,y)],fill='#4a2418',width=2)
im.save(T+'t_rust.jpg',quality=84)
for y in range(20,1024,44):
    for x in range(22,512,43):
        if R.random()<.62: r=R.choice([6,8,10]); d.ellipse([x-r,y-r,x+r,y+r],fill='#160d0a')
im.save(T+'t_rusth.jpg',quality=84)
# shard walls again, with clean edges
SH=['#c8202f','#1f9d55','#0f9fd8','#f2c417','#f07a22','#16408f','#1a1a1a','#5b1f63']
def shards(n,w,h,k,big,seed):
    R=random.Random(seed); q=4; i=Image.new('RGB',(w*q,h*q),'#f1efe9'); d=ImageDraw.Draw(i); P=lambda l,c:d.polygon([(x*q,y*q) for x,y in l],fill=c)
    for _ in range(k): x,y=R.uniform(0,w),R.uniform(h*.1,h*1.1); s=h*big*R.uniform(.3,1); P([(x+R.uniform(-s,s),y+R.uniform(-s,s)) for _ in range(R.choice([3,3,4]))],R.choice(SH))
    for _ in range(14): x,y=R.uniform(0,w),R.uniform(0,h*.7); P([(x,y),(x+R.uniform(40,130),y+R.uniform(-14,14)),(x+30,y+7)],R.choice(SH))
    i.resize((w*2,h*2),Image.LANCZOS).save(T+n+'.jpg',quality=90,subsampling=0)
shards('shard1',1024,512,17,.55,3); shards('shard2',1024,512,18,.55,11); shards('shard3',512,512,9,.6,8)
