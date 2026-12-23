# The football game on the TVs, and the invader mural without the shelves that stood in the photo. Run: v/bin/python -I tex4.py
import math,random,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
T=os.path.dirname(os.path.abspath(__file__))+'/tex/'; R=random.Random(5); rn=np.random.default_rng(5)
# ---------------------------------------------------------------- football, seen from the stand like a console game
W,H=2048,1152; HOR=150
def P(x,y,z=0):   # pitch metres: x along the side line from the middle, y away from the camera, z up
    d=y+34; k=1750/d; return (W/2+(x+4)*k,HOR+(17-z)*k-40)
im=Image.new('RGB',(W,H),'#10141f'); d=ImageDraw.Draw(im)
for _ in range(26000):   # the crowd
    y=R.uniform(0,250); c=R.choice(['#c9402f','#d8d4cc','#2b3550','#8a8f9a','#b98a6a','#e0b23a','#394a3c','#6a2222']); x=R.uniform(0,W); d.ellipse([x-4,y-5,x+4,y+5],fill=c)
im=Image.blend(im,Image.new('RGB',(W,H),'#0c1020'),.42).filter(ImageFilter.GaussianBlur(1.6)); d=ImageDraw.Draw(im)
q=lambda x0,y0,x1,y1:[P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)]
d.polygon(q(-90,-14,90,76),fill='#3f8f35')
for k in range(-9,9): d.polygon(q(k*6,0,k*6+6,68),fill='#4a9f3c' if k%2 else '#3c8a33')
def line(pts,w=.14):
    for (a,b),(c,e) in zip(pts,pts[1:]): p,r=P(a,b),P(c,e); d.line([p,r],fill='#eef4ea',width=max(2,int(1750/((b+e)/2+34)*w)))
line([(-52.5,0),(52.5,0),(52.5,68),(-52.5,68),(-52.5,0)]); line([(0,0),(0,68)]); circ=lambda x,y,r,a0,a1:[(x+r*math.cos(math.radians(a)),y+r*math.sin(math.radians(a))) for a in range(a0,a1+1,4)]
line(circ(0,34,9.15,0,360))
for s in(-1,1): line([(s*52.5,13.84),(s*36,13.84),(s*36,54.16),(s*52.5,54.16)]); line([(s*52.5,24.84),(s*47,24.84),(s*47,43.16),(s*52.5,43.16)])
F=lambda n,b=True:ImageFont.load_default(n)
def board(x0,x1,txt,bg,fg):   # boards along the far side
    (a,b),(c,e)=P(x0,71,1.5),P(x1,71,0); d.rectangle([a,b,c,e],fill=bg); f=F(int((e-b)*.8)); l=d.textlength(txt,font=f); d.text(((a+c)/2-l/2,b),txt,fill=fg,font=f)
for i in range(-6,6): board(i*12,i*12+12,('1337','42 NETWORK','KHOURIBGA')[i%3],('#0d0f14','#f0b90b','#1b5fae')[i%3],('#35c9bb','#111','#fff')[i%3])
im=im.filter(ImageFilter.GaussianBlur(.6)); sh=Image.new('L',(W,H),0); ds=ImageDraw.Draw(sh)
men=[(R.uniform(-38,32),R.uniform(4,64),t) for t in(0,1) for _ in range(9)]+[(-1.5,22,0),(1.2,23.5,1),(-9,14,0),(8,12,1)]; men.sort(key=lambda m:-m[1])
for x,y,_ in men: a,b=P(x,y); k=1750/(y+34); ds.ellipse([a-k*.2,b-k*.12,a+k*1.5,b+k*.16],fill=130)
im=Image.composite(Image.new('RGB',(W,H),'#123012'),im,sh.filter(ImageFilter.GaussianBlur(3))); d=ImageDraw.Draw(im)
for i,(x,y,t) in enumerate(men):
    X,Y=P(x,y); k=1750/(y+34); g=R.choice([-1,1]); st=R.uniform(.15,.5); sk=R.choice(['#c58d63','#8a5a3a','#e2b48e','#5d3c28']); c1,c2,c3=(('#d42a35','#8f1620','#f4f4f4'),('#f5f5f5','#cfd4da','#1c2540'))[t]; pt=lambda u,z:(X+u*k,Y-z*k); w=lambda m:max(2,int(m*k))
    for s in(-1,1): kn=pt(g*st*s*.7+g*.1,.5); d.line([pt(0,.92),kn],fill=sk,width=w(.19)); fo=pt(g*st*s*1.1-(.12*g if s<0 else 0),.06 if s>0 else .2); d.line([kn,fo],fill=c1,width=w(.15)); d.line([fo,(fo[0]+g*.2*k,fo[1])],fill='#111',width=w(.1))
    d.polygon([pt(-.21,1.02),pt(.21,1.02),pt(.26,.68),pt(-.26,.68)],fill=c3); a=pt(g*.1,1.5); d.polygon([pt(-.2,.98),pt(.2,.98),pt(.27+g*.08,1.5),pt(-.27+g*.08,1.5)],fill=c1); d.polygon([pt(-.2,.98),pt(-.05,.98),pt(-.1+g*.08,1.5),pt(-.27+g*.08,1.5)],fill=c2)
    for s in(-1,1): e=pt(g*.08+s*.4,1.22); d.line([pt(g*.08+s*.24,1.45),e],fill=c1,width=w(.13)); d.line([e,pt(g*.3+s*.35,1.08)],fill=sk,width=w(.1))
    h=pt(g*.12,1.72); r=.125*k; d.ellipse([h[0]-r,h[1]-r*1.15,h[0]+r,h[1]+r*1.15],fill=sk); d.pieslice([h[0]-r,h[1]-r*1.25,h[0]+r,h[1]+r*.9],180,360,fill='#1a1412')
    if (x,y)==(-1.5,22): m=pt(g*.1,2.25); d.polygon([(m[0]-13,m[1]-12),(m[0]+13,m[1]-12),(m[0],m[1]+8)],fill='#ffd21a')
X,Y=P(-.3,21.3); d.ellipse([X-8,Y-15,X+8,Y+1],fill='#fff',outline='#333')
# score, clock and radar
o=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(o); d.rounded_rectangle([90,60,640,136],12,fill=(12,16,28,235)); d.rectangle([90,60,104,136],fill='#d42a35'); d.rectangle([626,60,640,136],fill='#f5f5f5'); d.text((125,70),'KHO',fill='#fff',font=F(52)); d.rectangle([262,60,470,136],fill='#f0b90b'); d.text((290,70),'2',fill='#111',font=F(52)); d.text((352,70),'1',fill='#111',font=F(52)) ; d.text((325,68),'-',fill='#111',font=F(48)); d.text((405,82),'67',fill='#111',font=F(36)); d.text((495,70),'BEN',fill='#fff',font=F(52))
d.rounded_rectangle([W/2-190,H-250,W/2+190,H-30],14,fill=(10,40,16,150),outline=(255,255,255,150),width=3); d.line([(W/2,H-250),(W/2,H-30)],fill=(255,255,255,150),width=3); d.ellipse([W/2-34,H-174,W/2+34,H-106],outline=(255,255,255,150),width=3)
for x,y,t in men: a,b=W/2+x*3.5,H-36-y*3.05; d.ellipse([a-8,b-8,a+8,b+8],fill=('#ff4b55','#ffffff')[t])
for x,n,p in((90,'9  AMINE',.8),(W-520,'5  YOUSSEF',.55)): d.rounded_rectangle([x,H-120,x+430,H-50],10,fill=(12,16,28,215)); d.text((x+20,H-116),n,fill='#fff',font=F(36)); d.rectangle([x+20,H-66,x+410,H-58],fill=(90,96,110,255)); d.rectangle([x+20,H-66,x+20+390*p,H-58],fill='#35c9bb')
im=Image.alpha_composite(im.convert('RGBA'),o).convert('RGB').resize((1024,576),Image.LANCZOS); im.save(T+'fc.jpg',quality=90)
# ---------------------------------------------------------------- the wall behind the shelves is filled with patches of the same wall
a=np.asarray(Image.open(T+'invader.jpg').convert('RGB')).astype(float); h,w,_=a.shape; hole=np.zeros((h,w),bool)
for x0,x1,y0 in((10,300,138),(866,1186,146)): hole[y0:,x0:x1]=1
hole[400:,330:520]=0; good=~hole; good[:,330:865]=0; good[:75,:150]=0; good[:90,1090:]=0; good[:,:4]=0   # patches come from the dark wall only, not from the lamps or the blue figure
good[:150,150:480]=1; good[20:150,540:720]=1; good[:145,785:1085]=1; good[395:,480:720]=0
S,O=46,16; I=np.pad(good.astype(int).cumsum(0).cumsum(1),((1,0),(1,0))); n=I[S:,S:]-I[:-S,S:]-I[S:,:-S]+I[:-S,:-S]; C=np.argwhere(n==S*S); out=a.copy(); done=~hole; print('patches to choose from',len(C))
ra=np.minimum(np.arange(S)+1,np.arange(S)[::-1]+1)/O; wt=np.clip(np.minimum(ra[:,None],ra[None]),0,1)
for y in range(118,h,S-O):
    for x in list(range(-6,310,S-O))+list(range(850,1200,S-O)):
        y_,x_=min(y,h-S),max(0,min(x,w-S)); m=done[y_:y_+S,x_:x_+S]
        if m.all(): continue
        pick=C[rn.choice(len(C),500)]; t=out[y_:y_+S,x_:x_+S]; e=[((a[p:p+S,q_:q_+S]-t)**2).sum(2)[m].mean() if m.any() else 0 for p,q_ in pick]; p,q_=pick[rn.choice(np.argsort(e)[:4])]; s=a[p:p+S,q_:q_+S]
        k=np.where(m,wt*.999,1)[...,None]; k=np.where(~hole[y_:y_+S,x_:x_+S][...,None],0,k); out[y_:y_+S,x_:x_+S]=t*(1-k)+s*k; done[y_:y_+S,x_:x_+S]=1
Image.fromarray(out.clip(0,255).astype('uint8')).save(T+'invader2.jpg',quality=90)
