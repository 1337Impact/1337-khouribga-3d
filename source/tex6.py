# Pictures for the parking under the building and its ramp. Run: v/bin/python tex6.py
import numpy as np, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src=open(os.path.dirname(os.path.abspath(__file__))+'/tex2.py').read(); exec(src[:src.index('def edges')])   # its noise, blur and save
R=np.random.default_rng(42); F=lambda s,b=True:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
# polished concrete, eight metres wide: clouds, old drips of oil, joints every four metres
n=1024; c=noise(n,3,5)*.6+noise(n,24,3)*.4; g=138+(c-.5)*46+R.normal(0,2.2,(n,n)); s=noise(n,6,3); g-=np.clip(s-.66,0,1)*150
a=np.stack([g*1.0,g*1.005,g*1.0],-1); im=Image.fromarray(np.clip(a,0,255).astype('uint8')); d=ImageDraw.Draw(im,'RGBA')
for k in(0,512): d.line([(k,0),(k,n)],fill=(40,40,42,170),width=2); d.line([(0,k),(n,k)],fill=(40,40,42,170),width=2)
save('p_floor',np.asarray(im,float),84)
# painted wall that still shows the boards it was cast in, three metres
n=512; c=noise(n,4,4); g=205+(c-.5)*22+R.normal(0,1.6,(n,n));
for y in range(0,n,128): g[y:y+2]-=26; g[y+2:y+4]+=7
for x,y in R.integers(0,n,(260,2)): g[y%n,x%n]-=R.uniform(15,60)
save('p_wall',np.stack([g,g*.992,g*.972],-1),84)
# yellow and black stripes for pillars and kerbs
im=Image.new('RGB',(256*4,256*4),'#e9b412'); d=ImageDraw.Draw(im)
for k in range(-4,8,2): d.polygon([(k*256,1024),(k*256+256,1024),(k*256+1280,0),(k*256+1024,0)],fill='#17181a')
b=np.asarray(im.resize((256,256),Image.LANCZOS),float); b-=np.clip(noise(256,8,4)-.62,0,1)[...,None]*190; save('p_stripe',b,86)
# brushed concrete with grooves across, so tyres grip on the slope. three metres
n=512; c=noise(n,4,5); y=np.arange(n)[:,None]; g=150+(c-.5)*40+R.normal(0,4,(n,n))-26*((y%16)<4)+9*((y%16)==4); save('o_ramp',np.stack([g*1.02,g,g*.95],-1),82)
def sign(w,h,bg,k=2): im=Image.new('RGB',(w*k,h*k),bg); return im,ImageDraw.Draw(im),k
def done(im,n,w,q=88): im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(T+n+'.jpg',quality=q)
im,d,k=sign(1024,256,'#1c3f94'); d.rounded_rectangle([24*k,24*k,232*k,232*k],26*k,fill='white'); d.text((128*k,126*k),'P',font=F(190*k),fill='#1c3f94',anchor='mm'); d.text((270*k,92*k),'PARKING 1337',font=F(70*k),fill='white',anchor='lm'); d.text((272*k,186*k),'Hauteur max 2,30 m',font=F(46*k,False),fill='#cfe0ff',anchor='lm'); d.ellipse([850*k,52*k,1000*k,202*k],fill='#c8202b'); d.ellipse([870*k,72*k,980*k,182*k],fill='white'); d.text((925*k,127*k),'20',font=F(66*k),fill='#111',anchor='mm'); done(im,'p_gate',768)
im,d,k=sign(640,200,'#0b7a43'); d.text((210*k,100*k),'SORTIE',font=F(92*k),fill='white',anchor='mm'); d.polygon([(560*k,40*k),(620*k,100*k),(560*k,160*k),(560*k,120*k),(440*k,120*k),(440*k,80*k),(560*k,80*k)],fill='white'); done(im,'p_exit',384)
im,d,k=sign(640,200,'#0b7a43'); d.text((430*k,100*k),'SORTIE',font=F(92*k),fill='white',anchor='mm'); d.polygon([((640-x)*k,y*k) for x,y in((560,40),(620,100),(560,160),(560,120),(440,120),(440,80),(560,80))],fill='white'); done(im,'p_exitl',384)
im,d,k=sign(512,512,'#1c3f94'); d.rounded_rectangle([20*k,20*k,492*k,492*k],34*k,outline='white',width=10*k); d.text((180*k,235*k),'P',font=F(300*k),fill='white',anchor='mm'); d.polygon([(392*k,340*k),(330*k,250*k),(372*k,250*k),(372*k,110*k),(412*k,110*k),(412*k,250*k),(454*k,250*k)],fill='white'); d.text((256*k,425*k),'PARKING',font=F(74*k),fill='white',anchor='mm'); done(im,'p_down',256)
im,d,k=sign(512,512,'#f2f3f1'); d.rounded_rectangle([26*k,26*k,486*k,486*k],30*k,outline='#1c3f94',width=12*k); d.rectangle([150*k,90*k,362*k,330*k],outline='#1c3f94',width=12*k); d.line([(256*k,90*k),(256*k,330*k)],fill='#1c3f94',width=8*k); d.polygon([(203*k,140*k),(236*k,196*k),(170*k,196*k)],fill='#1c3f94'); d.polygon([(309*k,280*k),(342*k,224*k),(276*k,224*k)],fill='#1c3f94'); d.text((256*k,400*k),'P  G  1  2  3',font=F(60*k),fill='#1c3f94',anchor='mm'); done(im,'p_lift',256)
# bay numbers, one row of ten digits. white paint a little worn
im=Image.new('L',(1280,192),0); d=ImageDraw.Draw(im); [d.text((64+i*128,96),str(i),font=F(150),fill=255,anchor='mm') for i in range(10)]
w=np.concatenate([noise(192,20,3) for _ in range(7)],1)[:, :1280]; al=np.asarray(im,float)*np.clip(1.35-np.clip(w-.52,0,1)*4.5,0,1); Image.merge('RGBA',[Image.new('L',im.size,238)]*3+[Image.fromarray(np.clip(al,0,255).astype('uint8'))]).resize((640,96),Image.LANCZOS).save(T+'p_num.png')
# floor paint: an arrow, a bicycle, a motorbike word
def floor(n,w,h,fn):
    im=Image.new('L',(w*2,h*2),0); fn(ImageDraw.Draw(im)); m=max(w,h)*2; m+=(-m)%2; q=noise(512,24,3); q=np.asarray(Image.fromarray((q*255).astype('uint8')).resize((w*2,h*2)),float)/255; al=np.asarray(im,float)*np.clip(1.3-np.clip(q-.5,0,1)*4,0,1); Image.merge('RGBA',[Image.new('L',im.size,236)]*3+[Image.fromarray(np.clip(al,0,255).astype('uint8'))]).resize((w,h),Image.LANCZOS).save(T+n+'.png')
floor('p_arrow',128,384,lambda d:d.polygon([(128,10),(236,300),(158,300),(158,758),(98,758),(98,300),(20,300)],fill=255))
def two(d):
    W=12
    for x in(120,392): d.ellipse([x-92,150,x+92,334],outline=255,width=W)
    for p,q in(((120,242),(200,110)),((200,110),(350,110)),((350,110),(256,242)),((256,242),(120,242)),((256,242),(200,110)),((392,242),(340,70)),((340,70),(385,62)),((200,110),(190,84)),((160,84),(222,84))): d.line([p,q],fill=255,width=W)
    d.text((256,420),'2 ROUES',font=F(88),fill=255,anchor='mm')
floor('p_bike',256,256,two)
# the long wall: 1337 in blocks over running bits, in the colours of the school
W,H=2048,512; im=Image.new('RGB',(W*2,H*2),'#101317'); d=ImageDraw.Draw(im); f=F(34,False)
for y in range(0,H*2,44):
    for x in range(0,W*2,30): v=int(R.integers(0,2)); e=R.random(); d.text((x,y),str(v),font=f,fill=(24+int(e*22),52+int(e*62),58+int(e*52)))
G={'1':['010','110','010','010','111'],'3':['111','001','111','001','111'],'7':['111','001','010','010','010']}; u=150; x=720
for ch,co in zip('1337',('#00babc','#ffffff','#ffffff','#00babc')):
    for ry,row in enumerate(G[ch]):
        for rx,v in enumerate(row):
            if v=='1': d.rectangle([x+rx*u,137+ry*u,x+rx*u+u-10,137+ry*u+u-10],fill=co)
    x+=u*3+90
d.rectangle([0,0,W*2,14],fill='#00babc'); d.rectangle([0,H*2-14,W*2,H*2],fill='#00babc'); d.text((3010,230),'PARKING',font=F(150),fill='white',anchor='lm'); d.text((3010,400),'NIVEAU  -1',font=F(110),fill='#00babc',anchor='lm'); d.text((3014,540),'sudo drift --careful',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',70),fill='#7f8b93',anchor='lm')
im.resize((1536,384),Image.LANCZOS).save(T+'p_mural.jpg',quality=84)
