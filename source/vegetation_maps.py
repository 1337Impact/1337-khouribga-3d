"""Original procedural vegetation atlases. Python 3, Pillow, numpy.

Regeneration order: run the legacy outside texture generator first if rebuilding all outside pictures,
then this standalone vegetation generator from source/:
    v/bin/python -I vegetation_maps.py
It writes the nine o_* vegetation maps under tex/ (o_bark, o_barkn, o_frond, o_leaf, o_palm,
o_shade, o_turf, o_turfn, o_weep) and overwrites the o_tex.py versions of those files.
"""
import math,random
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
out=Path(__file__).resolve().parent/'tex'
out.mkdir(exist_ok=True)
R=random.Random(5317); U=R.uniform
rng=np.random.default_rng(5317)
def rgb(c):return tuple(np.clip(c,1,254).astype(int))+(255,)
def start():
 global im,d
 im=Image.new('RGBA',(1536,1536));d=ImageDraw.Draw(im)
def pt(p):return tuple((p*1536).astype(int))
def line(a,b,c,w):d.line([pt(a),pt(b)],rgb(c),max(1,int(w*1536)))
def card(name,N,col):
 a=np.array(im.resize((N,N),Image.Resampling.LANCZOS)); mask=a[:,:,3]>96
 b=a[:,:,:3].astype(float);b+=np.array(col)-b[mask].mean(0)
 a[:,:,:3]=np.clip(b,0,255);a[a[:,:,3]<16,:3]=col
 Image.fromarray(a).save(out/(name+'.png'));print(name,round(mask.mean(),3))
def vec(t):return np.array([math.cos(t),math.sin(t)])
def blade(p,t,L,w,c,curve,fan=False):
 v=vec(t)*L;s=vec(t+math.pi/2)
 def mid(f):return p+v*f+s*curve*f*f
 def edge(f):return w*max(0,math.sin(math.pi*f**(.9 if fan else .78)))**(.62 if fan else .85)*(1+.7*f if fan else 1)
 for sign in [-1,1]:
  for j in range(12):
   x,y=j/12,(j+1)/12
   dark=(.70+.4*math.sin(x*2.3))*(1+sign*.135)
   co=c*dark
   if fan and j>=11:co=co*.65+np.array([156,126,63])*.35
   d.polygon([pt(q) for q in (mid(x),mid(y),mid(y)+s*sign*edge(y),mid(x)+s*sign*edge(x))],rgb(co))
  if not fan:
   for f in (.19,.34,.5,.66):
    line(mid(f),mid(f+.17)+s*sign*edge(f+.17)*.84,c*1.14,.00065)
 for f in range(11):line(mid(f/12),mid((f+1)/12),c*1.32,w*.045)
for name,N,col in [('o_leaf',512,[70,95,53]),('o_shade',512,[83,98,61]),('o_weep',384,[129,134,72])]:
 start();weep=name=='o_weep';small=name=='o_shade'
 for k in range(11 if weep else 17 if small else 11):
  t=U(1.36,1.78) if weep else k*2.4
  p=np.array([(k+.5)/11,U(-.04,.03)] if weep else [U(.42,.58),U(.42,.58)])
  reach=U(.58,.92) if weep else U(.25,.414)
  J=15 if weep else 7 if small else 5
  c=np.array(col)*U(.67,1.24)+np.array([U(-7,9),0,0])
  for j in range(J):
   q=p+vec(t)*reach/J;line(p,q,np.array([99,86,45]),.004*(1-j/J)+.001)
   for sign in [-1,1]:
    l=(.083 if weep else .102 if small else .145)*U(.69,1.23)
    blade(q,t+sign*U(.44,1.36 if not weep else .85),l,l*U(.165,.287)*(.64 if weep else 1),c*U(.8,1.22),U(-.014,.014))
   p=q;t+=U(-.09,.09)
 card(name,N,col)
start()
p=np.array([.5,.68])
for i in range(55):
 t=-3.56+i*3.98/54+U(-.012,.012)
 l=U(.85,1)*(.49+.20*max(0,-math.sin(t))**2)
 blade(p,t,l,.012,np.array([114,127,68])*U(.71,1.21),U(-.043,.043),True)
line(np.array([.5,1]),p,np.array([136,132,65]),.019)
card('o_frond',512,[112,125,72])
N=512;y,x=np.mgrid[:N,:N]/N
def cloud(nx,ny):
 z=rng.normal(size=(ny,nx));u=x*nx;v=y*ny;i=u.astype(int);j=v.astype(int);a=u-i;b=v-j
 return (z[j,i]*(1-a)+z[j,(i+1)%nx]*a)*(1-b)+(z[(j+1)%ny,i]*(1-a)+z[(j+1)%ny,(i+1)%nx]*a)*b
def jpg(name,z):
 Image.fromarray(np.clip(z,0,255).astype('uint8')).save(out/(name+'.jpg'),quality=94,subsampling=0)
def finish(name,c,h,strength):
 jpg(name,c-c.mean((0,1))+{'o_bark':[95,82,66],'o_palm':[99,87,76],'o_turf':[102,112,58]}[name])
 if strength:
  dx,dy=[(np.roll(h,-1,i)-np.roll(h,1,i))*strength for i in (1,0)]
  norm=np.dstack([-dx,dy,np.ones_like(x)]); norm/=np.linalg.norm(norm,axis=2,keepdims=True)
  jpg(name+'n',127.5+127.5*norm)
for palm in [True,False]:
 r=cloud(47,9);grain=cloud(240,87);warp=cloud(8,8)
 if palm:
  b=y*14+.24*warp+.13*r+.04*grain
  scar=np.exp(-((b%1-.15)/.1)**2)
  h=1-scar+.12*grain+.17*r+.13*cloud(180,10)
 else:
  f=x*23+.48*warp+.25*r+.05*grain
  h=np.abs(np.sin(np.pi*f))**.36+.22*r+.14*grain+.13*cloud(145,12)
 finish('o_palm' if palm else 'o_bark',h[:,:,None]*[51,48,41]+cloud(14,12)[:,:,None]*[9,7,5]+130,h,0 if palm else .94)
turf=Image.new('RGB',(N,N),(64,76,35));pen=ImageDraw.Draw(turf)
for i in range(94000):
 a,b=U(0,N),U(0,N);m=U(-3,3);l=U(-5,5);c=rgb(np.array([99+U(-12,22),111,56])*U(.55,1.45))[:3]
 for u in ([a,a+N] if a<5 else [a,a-N] if a>N-5 else [a]):
  for v in ([b,b+N] if b<6 else [b,b-N] if b>N-6 else [b]):
   pen.line([(u,v),(u+m*.7,v+l*.43),(u+m,v+l)],c,1)
c=np.array(turf)*.72+cloud(8,8)[:,:,None]*[7,8,4]+cloud(30,30)[:,:,None]*[6,6,3]+30
finish('o_turf',c,c[:,:,1]/90,1.14)
