# Makes the characters in people/: 20 bodies with bones, the clothes, shoes and hair they can wear, and the walk and run of real people.
# Clothes are not made for one body. Every corner of a garment hangs on three corners of the skin, so the page fits each garment to each body, see wear.js.
# You only need this to change them. It takes the free MakeHuman bodies, clothes and hair (CC0) as prepared by the npm package ara3d-data,
# and the CMU motion capture recordings that the npm package ara3d carries. It only reads their files and never runs their code.
#   npm pack ara3d-data@1.4.0 ara3d@0.34.0, unpack both, then:  v/bin/python humans.py <ara3d-data>/assets <ara3d>/dist/index.js [tops_tee,hair_bob]
# The names at the end make only those files again. That works after one full run, which takes three minutes.
# santa.py makes Santa and what he wears from the files of this one.
# cast.py holds the bodies, wear.json the clothes, the colours and what each character wears first. Afterwards run node thumbs.js for the pictures in the menu.
import sys,os,re,json,gzip,struct,base64,subprocess,io
import numpy as np
from PIL import Image,ImageFilter
D=sys.argv[1].rstrip('/')+'/'; JS=sys.argv[2]; WEAR=json.load(open('wear.json')); ONLY=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None; todo=lambda n:ONLY is None or n in ONLY
OUT='people'; TMP='out/people'; os.makedirs(OUT,exist_ok=True); os.makedirs(TMP,exist_ok=True); SIZE=1024
def pack(f):
    b=open(D+f,'rb').read(); b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
    n=struct.unpack('<I',b[4:8])[0]; j=json.loads(b[8:8+n]); T=dict(Uint32Array='<u4',Uint16Array='<u2',Int16Array='<i2',Uint8Array='u1',Float32Array='<f4')
    return j['meta'],{a['name']:np.frombuffer(b,T[a['type']],a['length'],8+n+a['offset']) for a in j['arrays']}
CAT=json.load(open(D+'catalog.json')); find=lambda kind,i:next(x for x in CAT[kind] if x['id']==i)
BM,BA=pack('base.pack'); TM,TA=pack('targets.pack'); NV=BM['vertexCount']; BASE=BA['positions'].reshape(-1,3).astype(float)
def target(n):
    at,k,scale=TM['targets'][n]; d=np.stack([np.cumsum(TA[c+'lo'][at:at+k].astype(np.int64)|TA[c+'hi'][at:at+k].astype(np.int64)<<8).astype(np.uint16).astype(np.int16) for c in 'xyz'],1)
    return np.cumsum(TA['idx'][at:at+k].astype(int)),d*scale

# ------------------------------------------------------------ bones. every MakeHuman bone hands its weight to one of these
BONES=[('Hips',None,'spine05'),('Spine',0,'spine04'),('Spine1',1,'spine03'),('Spine2',2,'spine01'),('Neck',3,'neck01'),('Head',4,'head')]
for s,S in (('L','Left'),('R','Right')):
    n=len(BONES); BONES+=[(S+'Shoulder',3,'clavicle.'+s),(S+'Arm',n,'upperarm01.'+s),(S+'ForeArm',n+1,'lowerarm01.'+s),(S+'Hand',n+2,'wrist.'+s),(S+'UpLeg',0,'upperleg01.'+s),(S+'Leg',n+4,'lowerleg01.'+s),(S+'Foot',n+5,'foot.'+s),(S+'ToeBase',n+6,'toe2-1.'+s)]
IDX={b[0]:i for i,b in enumerate(BONES)}
def owner(n):
    s={'L':'Left','R':'Right'}.get(n[-1] if n[-2:-1]=='.' else '')
    for k,b in (('spine05','Hips'),('root','Hips'),('pelvis','Hips'),('spine04','Spine'),('spine03','Spine1'),('spine02','Spine2'),('spine01','Spine2'),('breast','Spine2'),('neck','Neck')):
        if n.startswith(k):return IDX[b]
    for k,b in (('clavicle','Shoulder'),('shoulder','Shoulder'),('upperarm','Arm'),('lowerarm','ForeArm'),('wrist','Hand'),('metacarpal','Hand'),('finger','Hand'),('upperleg','UpLeg'),('lowerleg','Leg'),('foot','Foot'),('toe','ToeBase')):
        if n.startswith(k):return IDX[s+b]
    return IDX['Head']
OWN=np.array([owner(b['name']) for b in BM['bones']]); W=np.zeros((NV,len(BONES))); vi=np.repeat(np.arange(NV),np.diff(BA['wOff'].astype(int))); np.add.at(W,(vi,OWN[BA['wBone']]),BA['wVal']); W/=np.maximum(W.sum(1,keepdims=True),1e-9)
FINE=np.zeros((NV,len(BM['bones']))); np.add.at(FINE,(vi,BA['wBone']),BA['wVal']); BN={b['name']:i for i,b in enumerate(BM['bones'])}
joint=lambda P,n:P[BM['joints'][n]].mean(0)

# ------------------------------------------------------------ the shape of a body
def shape(c):
    g=c['sex']; race=c['race']; old=max(0,(c.get('age',24)-25)/65); ages={'young':1-old,'old':old}; ramp=lambda v:{'max':max(0,v*2-1),'min':max(0,1-v*2),'average':1-abs(v*2-1)}
    mus=ramp(c.get('muscle',.5)); wei=ramp(c.get('weight',.5)); P=BASE.copy()
    def add(n,w):
        if w>1e-4 and n in TM['targets']: i,d=target(n); P[i]+=d*w
    for a,wa in ages.items():
        for r,wr in race.items(): add(f'macrodetails/{r}-{g}-{a}',wa*wr)
        for m,wm in mus.items():
            for k,wk in wei.items(): add(f'macrodetails/universal-{g}-{a}-{m}muscle-{k}weight',wa*wm*wk); add(f'macrodetails/proportions/{g}-{a}-{m}muscle-{k}weight-idealproportions',wa*wm*wk*.5)
    for n,w in c.get('face',{}).items():
        assert n in TM['targets'],n
        add(n,w)
    tall=lambda P:P[:13380,1].max()-P[:13380,1].min(); now=tall(P); goal=c['height']*10
    if abs(goal-now)>.01:   # the height targets are linear, so one try tells how much is needed
        way='max' if goal>now else 'min'; Q=P; P=P.copy()
        for a,wa in ages.items():
            for m,wm in mus.items():
                for k,wk in wei.items(): add(f'macrodetails/height/{g}-{a}-{m}muscle-{k}weight-{way}height',wa*wm*wk)
        w=min(1.15,(goal-now)/(tall(P)-now)); P=Q+(P-Q)*w
    # the hands hang half open
    for s,sx in (('L',1),('R',-1)):
        wr=joint(P,f'wrist.{s}____head'); mid=joint(P,f'finger3-1.{s}____head')-wr; across=joint(P,f'finger2-1.{s}____head')-joint(P,f'finger5-1.{s}____head'); pal=np.cross(mid,across); pal/=np.linalg.norm(pal); pal*=np.sign(pal@np.array([-sx,-1,0]))
        for f in range(2,6):
            for q,ang in ((1,16+f*2),(2,24+f*2),(3,14)):
                h=joint(P,f'finger{f}-{q}.{s}____head'); d=joint(P,f'finger{f}-{q}.{s}____tail')-h; ax=np.cross(d,pal); ax/=np.linalg.norm(ax); t=np.radians(ang); w=FINE[:,[BN[f'finger{f}-{k}.{s}'] for k in range(q,4)]].sum(1); hit=w>0; hit|=np.isin(np.arange(NV),sum((BM['joints'][f'finger{f}-{k}.{s}____{e}'] for k in range(q,4) for e in ('head','tail')),[]))&(w==0)
                w=np.where((w==0)&hit,1,w); v=P-h; r=v*np.cos(t)+np.cross(ax,v)*np.sin(t)+np.outer(v@ax,ax)*(1-np.cos(t)); P=np.where(hit[:,None],h+v*(1-w[:,None])+r*w[:,None],P)
    P[:,1]-=P[:13380,1].min(); return P*.1

# ------------------------------------------------------------ the parts: body, clothes, hair. each has corners, faces and a picture
def quads(sizes,V,T):
    F=[];U=[];at=0
    for n in map(int,sizes):
        for k in range(1,n-1): F.append((V[at],V[at+k],V[at+k+1])); U.append((T[at],T[at+k],T[at+k+1]))
        at+=n
    return np.array(F,int),np.array(U,int)
img=lambda n:Image.open(D+'textures/'+n)
def tint(im,col,k=1): a=np.asarray(im.convert('RGBA'),float); c=np.array([int(col[i:i+2],16) for i in (1,3,5)]); a[...,:3]=np.clip(a[...,:3]*(c/255)*k,0,255); return Image.fromarray(a.astype('u1'))
# corners of a picture back to places on the body: for every pixel the mixed values of the three corners of its triangle
def spread(uv,val,size):
    out=np.zeros((size,size,val.shape[-1]),'f4'); hit=np.zeros((size,size),bool); q=np.stack([uv[...,0]*size-.5,(1-uv[...,1])*size-.5],-1)
    for a,v in zip(q,val):
        x0,y0=np.maximum(np.floor(a.min(0)).astype(int)-1,0); x1,y1=np.minimum(np.ceil(a.max(0)).astype(int)+2,size)
        if x1<=x0 or y1<=y0:continue
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); d=(a[1,1]-a[2,1])*(a[0,0]-a[2,0])+(a[2,0]-a[1,0])*(a[0,1]-a[2,1])
        if abs(d)<1e-9:continue
        l=((a[1,1]-a[2,1])*(X-a[2,0])+(a[2,0]-a[1,0])*(Y-a[2,1]))/d; m=((a[2,1]-a[0,1])*(X-a[2,0])+(a[0,0]-a[2,0])*(Y-a[2,1]))/d; n=1-l-m; e=1.5/max(abs(d)**.5,1); k=(l>-e)&(m>-e)&(n>-e); out[Y[k],X[k]]=l[k,None]*v[0]+m[k,None]*v[1]+n[k,None]*v[2]; hit[Y[k],X[k]]=True
    return out,hit
hexa=lambda c:np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
smooth=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def pieces(F,n):   # which corners hang together
    lab=np.arange(n)
    while True:
        m=lab[F].min(1); new=lab.copy(); [np.minimum.at(new,F[:,k],m) for k in range(3)]; new=new[new]
        if (new==lab).all():return lab
        lab=new
def proxy(P,kind,i,colour=None,lift=0,plain=False,bright=1):
    it=find(kind,i); m,a=pack(it['file']); R=a['refs'].reshape(-1,3); w=a['weights'].reshape(-1,3); s=np.array([abs(P[q[0],k]-P[q[1],k])/q[2] if q else .1 for k,q in enumerate(m['scale'])])
    X=(P[R]*w[...,None]).sum(1)+a['offsets'].reshape(-1,3)*s; K=(W[R]*w[...,None]).sum(1); K=np.clip(K,0,None); K/=K.sum(1,keepdims=True); F,U=quads(a['faceSizes'],a['faceVerts'],a['faceUVs']); M=it['material']
    im=img(M['solid' if plain and 'solid' in M else 'dye'] if colour and 'dye' in M else M['diffuse']).convert('RGBA'); im=tint(im,colour,bright) if colour else im
    if M['alpha']=='opaque': im.putalpha(255)
    return dict(X=X,W=K,F=F,U=U,uv=a['uvs'].reshape(-1,2),im=im,hide=a['deleteVerts'],name=kind)
SKINS={}
def skin(c):
    g=c['sex']; parts=[]
    for r,w in c['race'].items():
        if w: n='skin_'+c.get('skinage','young')+f"_{r}_{g}"+('_bare' if c.get('bare',True) else '')+'.jpg'; im=img(n).convert('RGB'); parts.append((w,np.asarray(im.resize((2048,2048)) if im.width!=2048 else im,float)))
    a=sum(w*p for w,p in parts)/sum(w for w,_ in parts); return Image.fromarray(np.clip(a*np.array(c.get('tone',(1,1,1))),0,255).astype('u1')).convert('RGBA')
def flat(p,x0,x1,y0,y1,step):   # a small part seen from the front, as a picture
    w,h=int((x1-x0)/step),int((y1-y0)/step); T=np.asarray(p['im'],float); q=np.stack([(p['X'][p['F']][...,0]-x0)/(x1-x0),(p['X'][p['F']][...,1]-y0)/(y1-y0)*h/w+1-h/w],-1); uv,hit=spread(q,p['uv'][p['U']],w); uv=uv[:h]; hit=hit[:h]; s=T.shape; o=T[np.clip(((1-uv[...,1])*s[0]).astype(int),0,s[0]-1),np.clip((uv[...,0]*s[1]).astype(int),0,s[1]-1)]; o[...,3]*=hit; o[...,:3]*=o[...,3:]/255; o=np.asarray([np.asarray(Image.fromarray(o[...,k].astype('u1')).filter(ImageFilter.GaussianBlur(1.6)),float) for k in range(4)]).transpose(1,2,0); return o
def scalp(P,hair):   # how much hair lies over each corner of the head, from 0 to 1. the skin takes the colour of the hair there
    eye=(joint(P,'eye.L____head')+joint(P,'eye.R____head'))/2; ex=np.zeros(NV)
    if hair is not None:
        T=np.asarray(hair['im'],float); a=np.zeros(len(hair['X'])); u=hair['uv'][hair['U']]; a[hair['F'].reshape(-1)]=T[np.clip(((1-u[...,1])*T.shape[0]).astype(int),0,T.shape[0]-1),np.clip((u[...,0]*T.shape[1]).astype(int),0,T.shape[1]-1),3].reshape(-1); cen=hair['X'][hair['F']].mean(1); H=np.concatenate([hair['X'][a>60],cen[a[hair['F']].mean(1)>90]]); v=np.where((W[:,IDX['Head']]>.3)&(np.arange(NV)<13380))[0]; dist=np.concatenate([np.sqrt(((P[s][:,None]-H[None])**2).sum(-1).min(1)) for s in np.array_split(v,40)]); y=P[v]-eye
        zone=np.maximum(smooth(.028,.045,y[:,1]),smooth(-.075,-.095,y[:,2])*smooth(-.045,-.02,y[:,1])); ex[v]=(1-smooth(.009,.021,dist))*zone
    return ex
def make_up(P,F,U,c,parts):   # brows and lashes go into the picture of the skin. a beard goes into its alpha, so everybody can grow or shave one
    im=np.asarray(skin(c),float).copy(); size=im.shape[0]; uv=BA['uvs'].reshape(-1,2); eye=(joint(P,'eye.L____head')+joint(P,'eye.R____head'))/2; f=(F<13380).all(1)&(W[F][:,:,IDX['Head']].min(1)>.3)
    n=normals(P,F[(F<13380).all(1)]); pos,hit=spread(uv[U[f]],np.concatenate([P[F[f]],n[F[f]]],-1),size); d=pos[...,:3]-eye; rng=np.random.default_rng(3); noise=np.asarray(Image.fromarray(rng.integers(0,255,(size,size),'u1')).filter(ImageFilter.GaussianBlur(.8)),float); noise=(noise-noise.mean())/noise.std()
    dark=hexa(c.get('hairdye','#2a2220')) if c.get('hairdye') else np.array([40,32,28.])
    if 1:
        x,y,z=abs(d[...,0]),d[...,1],d[...,2]; edge=np.interp(z,[-.085,-.066,-.045,-.022,0],[.0,-.030,-.052,-.064,-.0605]); m=smooth(.008,-.012,y-edge)*smooth(-.088,-.074,z)*smooth(.076,.068,x); lip=im[...,0]-im[...,1]; mouth=(x<.030)&(abs(y+.083)<.012)&hit; low=np.percentile(lip[hit&(x<.03)&(abs(y+.083)<.02)],72); red=np.asarray(Image.fromarray(((lip>low)&mouth).astype('u1')*255).filter(ImageFilter.GaussianBlur(3)),float)/255; m*=1-np.clip(red*1.6,0,1); m*=1-smooth(-.128,-.150,y); m*=hit
        im[...,3]=255*(1-.6*np.clip(m*(1+.38*noise),0,1))   # never down to 0, because some browsers forget the colour of a pixel nobody can see
    for p,force in parts:
        x0,x1=-.08,.08; y0,y1=eye[1]-.04,eye[1]+.06; o=flat(p,x0,x1,y0,y1,.00016); X=((pos[...,0]-x0)/(x1-x0)*o.shape[1]).astype(int); Y=((y1-pos[...,1])/(y1-y0)*o.shape[0]).astype(int); k=hit&(X>=0)&(X<o.shape[1])&(Y>=0)&(Y<o.shape[0])&(pos[...,5]>.05)&(d[...,2]>-.05); s=o[Y[k],X[k]]; a=np.clip(s[:,3:]/255*force,0,1); col=s[:,:3]/np.maximum(s[:,3:]/255,.02); im[k,:3]=im[k,:3]*(1-a)+np.minimum(col,dark*1.1+10)*a
    return Image.fromarray(np.clip(im,0,255).astype('u1'))
def glasses(P,col='#22201f'):
    e=[joint(P,f'eye.{s}____head') for s in 'LR']; f=P[:13380]; X=[];F=[]; z=max(f[(abs(f[:,0]-e[0][0])<.02)&(abs(f[:,1]-e[0][1])<.03),2].max(),0)+.006
    def tube(pts,r,closed=False):
        pts=np.array(pts); n=len(pts); b=len(X)
        for i,p in enumerate(pts):
            d=pts[(i+1)%n]-pts[i-1] if closed else pts[min(i+1,n-1)]-pts[max(i-1,0)]; d=d/np.linalg.norm(d); u=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]); u/=np.linalg.norm(u); v=np.cross(d,u)
            for k in range(5): X.append(p+r*(u*np.cos(k*2*np.pi/5)+v*np.sin(k*2*np.pi/5)))
        for i in range(n if closed else n-1):
            for k in range(5): a,b1,c_,d_=b+i*5+k,b+i*5+(k+1)%5,b+(i+1)%n*5+(k+1)%5,b+(i+1)%n*5+k; F.extend([(a,b1,c_),(a,c_,d_)])
    for s,p in ((1,e[0]),(-1,e[1])):
        tube([[p[0]+s*.002+.0245*np.cos(t)*(1+.05*np.cos(2*t)),p[1]-.003+.0195*np.sin(t),z-.004*max(0,np.cos(t)*s)] for t in np.linspace(0,2*np.pi,22,endpoint=False)],.0013,True)
        side=f[(abs(f[:,1]-p[1])<.012)&(abs(f[:,2]-(z-.09))<.02)]; w=abs(side[:,0]).max()+.004; tube([[p[0]+s*.0275,p[1]+.004,z-.005],[s*max(w-.004,abs(p[0])+.031),p[1]+.005,z-.028],[s*w,p[1]+.004,z-.095],[s*(w-.002),p[1]-.012,z-.115]],.0014)
    tube([[e[0][0]-.022,e[0][1]+.002,z],[0,e[0][1]+.005,z+.003],[e[1][0]+.022,e[0][1]+.002,z]],.0013)
    X=np.array(X); K=np.zeros((len(X),len(BONES))); K[:,IDX['Head']]=1; F=np.array(F); return dict(X=X,W=K,F=F,U=np.zeros_like(F),uv=np.array([[.5,.5]]),im=Image.new('RGBA',(8,8),col),hide=[],name='glasses')

# ------------------------------------------------------------ pictures
def bleed(im):   # give the see through pixels the colour of their neighbours, so hair gets no white edge
    a=np.asarray(im,float); al=a[...,3:]/255
    if al.min()>.99:return im
    c=a[...,:3]*al; k=al.copy(); C=c; K=k
    def box(x,r): p=np.pad(x,((r+1,r),(r+1,r),(0,0)),'edge').cumsum(0).cumsum(1); q=2*r+1; return (p[q:,q:]-p[:-q,q:]-p[q:,:-q]+p[:-q,:-q])/q**2
    for r in (2,6,18): cc,kk=box(c,r),box(k,r); C=np.where(K>.02,C,cc); K=np.where(K>.02,K,kk)
    mean=c.sum((0,1))/max(k.sum(),1); rgb=np.where(K>.004,C/np.maximum(K,.004),mean); return Image.fromarray(np.dstack([np.clip(rgb,0,255),a[...,3]]).astype('u1'))
def tiles_of(p):   # the skin in four parts: the head, two arms and the rest, each with its own corner of the picture
    F,U=p['F'],p['U']; x=p['X'][F].mean(1); hand=p['W'][F].mean(1)[:,[IDX['LeftHand'],IDX['LeftForeArm'],IDX['LeftArm'],IDX['RightHand'],IDX['RightForeArm'],IDX['RightArm']]]; lab=np.where(hand[:,:3].sum(1)>.5,1,np.where(hand[:,3:].sum(1)>.5,2,np.where(p['W'][F].mean(1)[:,IDX['Head']]>.3,0,3))); tiles=[]
    for l in np.unique(lab):
        f=lab==l; t=p['uv'][U[f]]; uv=t.reshape(-1,2); lo=np.clip(uv.min(0),0,1); hi=np.clip(uv.max(0),0,1); d={0:1700,1:430,2:430,3:230}[l]; k=dense(p,f)*d; tiles.append(dict(f=f,lo=lo,hi=hi,w=max(6,(hi[0]-lo[0])*k),h=max(6,(hi[1]-lo[1])*k)))
    tiles.sort(key=lambda t:-t['h']); PAD=4
    def lay(s):   # skyline packing: always the lowest free place
        sky=np.zeros(SIZE,int)
        for t in tiles:
            w,h=int(t['w']*s)+PAD*2,int(t['h']*s)+PAD*2
            if w>SIZE:return False
            top=np.lib.stride_tricks.sliding_window_view(sky,w).max(1); x=int(np.argmin(top)); y=int(top[x])
            if y+h>SIZE:return False
            t['at']=(x,y,w,h); sky[x:x+w]=y+h
        return True
    a,b=.2,1.6
    for _ in range(14): m=(a+b)/2; a,b=(m,b) if lay(m) else (a,m)
    lay(a); print('skin picture scale',round(a,2)); out=np.zeros((len(F),3,2))
    for t in tiles: x,y,w,h=t['at']; uv=np.clip(p['uv'][U[t['f']]],t['lo'],t['hi']); q=(uv-t['lo'])/np.maximum(t['hi']-t['lo'],1e-9); out[t['f']]=np.stack([(x+PAD+q[...,0]*(w-PAD*2))/SIZE,(y+PAD+(1-q[...,1])*(h-PAD*2))/SIZE],-1)
    return tiles,out
def dense(p,f):   # how many units of the picture one metre covers
    X=p['X'][p['F'][f]]; t=p['uv'][p['U'][f]]; area=np.linalg.norm(np.cross(X[:,1]-X[:,0],X[:,2]-X[:,0]),axis=1).sum()/2; ua=abs((t[:,1,0]-t[:,0,0])*(t[:,2,1]-t[:,0,1])-(t[:,1,1]-t[:,0,1])*(t[:,2,0]-t[:,0,0])).sum()/2; return np.sqrt(area/max(ua,1e-9))
def crop(im,lo,hi,w,h,pad=0):   # a part of a picture in another size. lo and hi count from the bottom left, like the corners do
    sx=(hi[0]-lo[0])*im.width/(w-pad*2); sy=(hi[1]-lo[1])*im.height/(h-pad*2); x0=lo[0]*im.width-pad*sx; y0=(1-hi[1])*im.height-pad*sy; big=Image.fromarray(np.pad(np.asarray(im),((64,64),(64,64),(0,0)),'edge')); return big.resize((w,h),Image.LANCZOS,box=(max(0,x0+64),max(0,y0+64),min(big.width,x0+64+w*sx),min(big.height,y0+64+h*sy)))
def skin_picture(im,tiles):
    A=np.zeros((SIZE,SIZE,4),'u1'); A[...,:3]=90; A[...,3]=255
    for t in tiles: x,y,w,h=t['at']; A[y:y+h,x:x+w]=np.asarray(crop(im,t['lo'],t['hi'],w,h,4))
    return Image.fromarray(A)
def normals(X,F): n=np.zeros_like(X); f=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]); [np.add.at(n,F[:,k],f) for k in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)

# ------------------------------------------------------------ what the page gets. humans.mjs makes it small
def raw(name,head,**arrays):
    T={'f':'<f4','i':'<u4','b':'u1'}; A=[(k[:-2],k[-1],np.asarray(v,T[k[-1]])) for k,v in arrays.items()]; h=json.dumps({**head,'arrays':[[n,t,int(np.prod(a.shape[1:],initial=1)),len(a)] for n,t,a in A]}).encode(); h+=b' '*(-len(h)%4)
    with open(f'{TMP}/{name}.raw','wb') as f:
        f.write(struct.pack('<I',len(h))+h)
        for n,t,a in A: b=a.tobytes(); f.write(b+b'\0'*(-len(b)%4))
def four(K): o=np.argsort(-K,1)[:,:4]; w=np.take_along_axis(K,o,1); w/=w.sum(1,keepdims=True); w8=np.floor(w*255).astype(int); w8[:,0]+=255-w8.sum(1); return o,w8
def corners(F,uv,zone=None):   # every corner with one place in the picture and one colour zone
    z=np.zeros(len(F),int) if zone is None else zone; key=np.concatenate([F.reshape(-1,1),np.round(uv.reshape(-1,2)*65535).astype(int),np.repeat(z,3)[:,None]],1); u,inv=np.unique(key,axis=0,return_inverse=True); return dict(src_i=u[:,0],uv_f=u[:,1:3]/65535,zone_b=u[:,3],idx_i=inv.reshape(-1))
def hang(P,X,F):   # the three corners of the skin nearest to each point, how much each one counts, and what is left over
    T=F[(F<13380).all(1)]; a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; cen=(a+b+c)/3; R=[];S=[];O=[]
    for x in X:
        best=None
        for t in np.argsort(((cen-x)**2).sum(1))[:24]:
            u,v,w=b[t]-a[t],c[t]-a[t],x-a[t]; g=np.linalg.lstsq(np.stack([u,v],1),w,rcond=None)[0]; g=np.clip(g,0,1); g=g/max(1,g.sum()); q=a[t]+u*g[0]+v*g[1]; d=((x-q)**2).sum()
            if best is None or d<best[0]: best=(d,t,g,x-q)
        _,t,g,o=best; R.append(T[t]); S.append((1-g.sum(),g[0],g[1])); O.append(o)
    return np.array(R),np.array(S),np.array(O)
def item(name,p,f,uv,zone=None,scale=None,refs=None,hide=None,scalp=None,**head):   # one garment. f picks its faces
    F=p['F'][f]; used=np.unique(F); at=np.zeros(len(p['X']),int); at[used]=np.arange(len(used)); R,w,o=[q[used] for q in refs]; si,sw=four(p['W'][used]); flag=np.zeros(NV); flag[np.asarray([] if hide is None else hide,int)]=1
    raw(name,dict(kind='item',scale=scale,**head),pos_f=p['X'][used],ref_i=R,w_f=w,off_f=o,si_b=si,sw_b=sw,**corners(at[F],uv,zone),hide_b=flag[:13380],scalp_b=np.round((np.zeros(NV) if scalp is None else scalp)[:13380]*255))
def made_of(kind,i): m,a=pack(find(kind,i)['file']); return dict(refs=(a['refs'].reshape(-1,3),a['weights'].reshape(-1,3),a['offsets'].reshape(-1,3)),scale=[list(q) if q else None for q in m['scale']])
def save(im,name,q=60): im.save(f'{OUT}/{name}.avif',quality=q,speed=3)
gray=lambda im:np.asarray(im.convert('RGB'),float).mean(-1)
def garment(slot,x,ref):   # tops, legs and shoes. a garment with a picture of its own has that above and a grey one below, and the page colours the grey one
    kind='shoes' if slot=='shoes' else 'outfits'; P=ref['female' if x['src'].startswith('female') or 'dress' in x['src'] or 'kimono' in x['src'] or 'toigo_female' in x['src'] else 'male']; p=proxy(P,kind,x['src']); M=find(kind,x['src'])['material']; lab=pieces(p['F'],len(p['X'])); waist=joint(P,'spine04____head')[1]; y=p['X'][:,1]; fl=lab[p['F'][:,0]]
    high={l:y[lab==l].mean()>waist for l in np.unique(lab)}; up=np.array([high[l] for l in fl]); f=np.ones(len(fl),bool) if slot=='shoes' or x.get('whole') else up if slot=='tops' else ~up; zone=np.zeros(len(fl),int); hide=np.asarray(p['hide'],int)
    if x['id']=='shirt': zone=(y[p['F']].mean(1)<waist-.02).astype(int)
    if x['id']=='overall': big=max(np.unique(lab),key=lambda l:np.ptp(y[lab==l])); zone=(up&(fl!=big)&np.array([np.sum(lab==l)>200 for l in fl])).astype(int)
    if x['id']=='field': size={l:(lab==l).sum() for l in np.unique(lab)}; shirt=sorted((l for l in size if high[l]),key=size.get)[-2]; zone=(fl==shirt).astype(int)
    if slot!='shoes' and not x.get('whole'): ys=y[np.unique(p['F'][f])]; hide=hide[P[hide,1]>ys.min()+.01] if slot=='tops' else hide[P[hide,1]<ys.max()-.01]
    t=p['uv'][p['U'][f]]; lo,hi=np.clip(t.reshape(-1,2).min(0)-.004,0,1),np.clip(t.reshape(-1,2).max(0)+.004,0,1); k=dense(p,f)*(330 if slot=='shoes' else 520); s=min(k,(320 if slot=='shoes' else 720)/max(hi-lo)); w,h=[int(np.ceil(v*s/8)*8) for v in hi-lo]
    g=gray(img(M[x['gray']]) if 'gray' in x else img(M.get('solid',M['diffuse']))); n=g.shape[0]; own=np.asarray(p['im'].convert('RGB').resize((n,n)),float); G=np.zeros((n,n)); _,all_=spread(t,np.zeros((f.sum(),3,1)),n); G[:]=g/np.percentile(g[all_],70)*204
    for z in (0,1):
        q=f&(zone==z)
        if q.any() and zone[f].any(): _,hit=spread(p['uv'][p['U'][q]],np.zeros((q.sum(),3,1)),n); grown=np.asarray(Image.fromarray(hit.astype('u1')*255).filter(ImageFilter.MaxFilter(9)))>0; G[grown]=(g/np.percentile(g[hit],70)*204)[grown]
    keep=np.zeros((n,n))
    if x.get('key'): med=np.median(own[all_],0); keep=smooth(38,85,np.linalg.norm(own-med,axis=-1)); keep=np.asarray(Image.fromarray((keep*255).astype('u1')).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5)),float)/255   # a shirt and a tie keep their colours when the jacket changes
    A=np.full((n,n),255.)
    if x.get('print'):   # 1337 on the chest, as a mask in the alpha
        from PIL import ImageDraw,ImageFont
        pos,hit=spread(t,np.concatenate([p['X'][p['F'][f]],normals(p['X'],p['F'])[p['F'][f]]],-1),n); pw,ph=600,240; s_=Image.new('L',(pw,ph),0); ImageDraw.Draw(s_).text((pw/2,ph/2),'1337',fill=255,anchor='mm',font=ImageFont.load_default(190)); s_=np.asarray(s_,float)/255; cy=joint(P,'spine01____head')[1]+(.03 if P is ref['female'] else .075)
        a=((pos[...,0]/.21+.5)*pw).astype(int); b=((cy-pos[...,1])/.084*ph+ph/2).astype(int); k=hit&(a>=0)&(a<pw)&(b>=0)&(b<ph)&(pos[...,5]>.2); A[k]=255*(1-.6*s_[b[k],a[k]])
    pic=lambda rgb,a:np.asarray(crop(Image.fromarray(np.clip(np.dstack([rgb,a]),0,255).astype('u1')),lo,hi,w,h)); gg=pic(np.repeat(G[...,None],3,2),A if not x.get('own') else 255*(1-.6*keep)); save(Image.fromarray(np.concatenate([pic(own,A),gg]) if x.get('own') else gg),f"{slot}_{x['id']}")
    uv=np.stack([(t[...,0]-lo[0])/(hi[0]-lo[0]),(hi[1]-t[...,1])/(hi[1]-lo[1])],-1); item(f"{slot}_{x['id']}",p,f,np.clip(uv,0,1),zone[f],hide=hide,own=int(bool(x.get('own'))),**made_of(kind,x['src'])); print(slot,x['id'],'picture',w,h)
# the staff hoodie. nobody made one for MakeHuman, so this one grows out of the long sleeves: wider, with a hood that lies on the back, a pocket, ribs and strings.
# its picture holds the sleeves and the body above, and one strip of plain cloth for the hood and the strings below
def hoodie(x,ref,F):
    from PIL import ImageDraw,ImageFont
    P=ref['male']; p=proxy(P,'outfits',x['src']); G=made_of('outfits',x['src']); s=np.array([abs(P[q[0],k]-P[q[1],k])/q[2] if q else .1 for k,q in enumerate(G['scale'])]); y=p['X'][:,1]; lab=pieces(p['F'],len(y)); waist=joint(P,'spine04____head')[1]; high={l:y[lab==l].mean()>waist for l in np.unique(lab)}
    f=np.array([high[l] for l in lab[p['F'][:,0]]]); T=p['F'][f]; used=np.unique(T); X=p['X'].copy(); N=normals(X,T)
    # the edges: the longest way around is the hem, the highest is the neck, the other two are the cuffs
    E=np.sort(T[:,[0,1,1,2,2,0]].reshape(-1,2),1); u,c=np.unique(E,axis=0,return_counts=True); rim=u[c==1]; l=pieces(np.concatenate([rim,rim[:,:1]],1),len(X)); loops=[np.unique(rim[l[rim[:,0]]==q]) for q in np.unique(l[rim[:,0]])]; loops=sorted([q for q in loops if len(q)>8],key=lambda q:X[q,1].mean()); neck=loops[-1]; cuffs=[q for q in loops if abs(X[q,0].mean())>.2]; hem=next(q for q in loops if abs(X[q,0].mean())<.05)
    far=lambda A,q:np.sqrt(((A[...,None,:]-X[q])**2).sum(-1)).min(-1); X0=X.copy(); at=lambda A:(np.minimum(*[far(A,q) for q in cuffs]),A[...,1]-X0[hem,1].mean(),far(A,neck)); toC,toH,toN=at(X)
    wide=.013*smooth(.0,.09,toN)*smooth(.02,.075,toC)*smooth(.02,.085,toH)+.004*smooth(0,.03,toN); wide+=.010*np.exp(-((toC-.095)/.03)**2)+.009*np.exp(-((toH-.10)/.035)**2); wide*=1-.6*smooth(.17,.25,abs(X[:,0])); X+=N*wide[:,None]; X[:,1]-=.022*smooth(.22,0,toH)*(abs(X[:,0])<.3)
    # the hood lies folded around the neck. each cut through it goes from the neck over the fold and down to the back
    q=X[neck]; mid=q.mean(0); A=40; an=np.linspace(-np.pi,np.pi,A,endpoint=False)+np.pi/A; qa=np.arctan2(q[:,0]-mid[0],q[:,2]-mid[2]); o=np.argsort(qa); per=lambda v:np.interp(an,np.r_[qa[o]-2*np.pi,qa[o],qa[o]+2*np.pi],np.tile(v[o],3)); r0=per(np.hypot(q[:,0]-mid[0],q[:,2]-mid[2])); y0=per(q[:,1]); r0=(np.roll(r0,1)+r0+np.roll(r0,-1))/3; y0=(np.roll(y0,1)+y0+np.roll(y0,-1))/3
    b=(1-np.cos(an))/2; b=b**1.4; CUT=[(-.006,-.012,0,0),(-.002,.006,-.004,.012),(.004,.016,.006,.030),(.013,.019,.022,.036),(.022,.012,.040,.026),(.027,.000,.052,.000),(.027,-.010,.054,-.045),(.022,-.018,.047,-.095),(.013,-.024,.034,-.135),(.002,-.027,.014,-.158),(-.004,-.024,-.004,-.140)]
    body=X[used]; H=[]
    for i,a in enumerate(an):
        d=np.array([np.sin(a),0,np.cos(a)]); rel=body-[mid[0],0,mid[2]]; side=abs(rel@np.array([d[2],0,-d[0]])); out=rel@d
        for r,h,r1,h1 in CUT:
            yy=y0[i]+h+h1*b[i]; near=(side<.035)&(abs(body[:,1]-yy)<.03)&(out>0); base=r0[i] if yy>y0[i]-.004 or not near.any() else max(r0[i],np.median(np.sort(out[near])[-4:])); base=min(base,r0[i]+.006+.075*b[i]**.7); H.append(np.array([mid[0],yy,mid[2]])+d*(base+r+r1*b[i]))
    n=len(CUT); H=np.array(H).reshape(A,n,3)
    for _ in range(2): H=(np.roll(H,1,0)+2*H+np.roll(H,-1,0))/4
    HF=[];HU=[]
    for i in range(A):
        for k in range(n-1):
            j=(i+1)%A; q=[i*n+k,j*n+k,j*n+k+1,i*n+k+1]; t=[(i/A,k/(n-1)),((i+1)/A,k/(n-1)),((i+1)/A,(k+1)/(n-1)),(i/A,(k+1)/(n-1))]
            for w in ((0,1,2),(0,2,3)): HF.append([q[v] for v in w]); HU.append([t[v] for v in w])
    V=[H.reshape(-1,3)]; FF=[np.array(HF)]; UU=[np.array(HU)*[.86,1]+[.01,0]]; count=A*n
    for sg in (1,-1):   # two strings that hang from the front of the hood
        i=int(np.argmin(abs(an-sg*.30))); top=H[i,4].copy(); L=[]
        for t in np.linspace(0,1,9): yy=top[1]-.15*t; near=(abs(body[:,0]-top[0]-sg*.004*t)<.02)&(abs(body[:,1]-yy)<.02); z=body[near,2].max()+.006 if near.any() else top[2]; L.append([top[0]+sg*.004*t,yy,max(z,top[2]-.002 if t<.05 else z)])
        ring=[]; L=np.array(L); L[:,2]=np.polyval(np.polyfit(L[:,1],L[:,2],2),L[:,1])+.002
        for t,c0 in enumerate(L): R=.0030 if t<7 else .0040; ring+=[c0+R*np.array([np.cos(v),0,np.sin(v)]) for v in np.arange(5)*2*np.pi/5]
        sf=[(t*5+k,t*5+(k+1)%5,t*5+5+(k+1)%5,t*5+5+k) for t in range(8) for k in range(5)]; sf=np.array([w for q in sf for w in ((q[0],q[1],q[2]),(q[0],q[2],q[3]))]); V.append(np.array(ring)); FF.append(sf+count); UU.append(np.stack([np.full((len(sf),3),.94),np.broadcast_to(np.array([.3,.5,.7]),(len(sf),3))],-1)); count+=len(ring)
    V=np.concatenate(V); NF=np.concatenate(FF); NU=np.concatenate(UU); nx=normals(V,NF)
    if ((V[:A*n]-V[:A*n].mean(0))*nx[:A*n]).sum()<0: NF[:len(HF)]=NF[:len(HF),::-1]; NU[:len(HF)]=NU[:len(HF),::-1]
    R,w,off=hang(P,V,F); K=(W[R]*w[...,None]).sum(1); K[:,IDX['Spine2']]+=K[:,IDX['Head']]+K[:,IDX['Neck']]*.55; K[:,IDX['Neck']]*=.45; K[:,IDX['Head']]=0   # the head turns, the hood stays
    # the picture: cloth with its folds, and on it the ribs, the pocket and the word
    M=find('outfits',x['src'])['material']; t=p['uv'][p['U'][f]]; lo,hi=np.clip(t.reshape(-1,2).min(0)-.004,0,1),np.clip(t.reshape(-1,2).max(0)+.004,0,1); g=gray(img(M.get('solid',M['diffuse'])).resize((2048,2048),Image.LANCZOS)); m=g.shape[0]; pos,hit=spread(t,np.concatenate([X0[T],normals(X0,T)[T]],-1),m); g=np.clip(g/np.percentile(g[hit],60),.55,1.2)
    qx,qy,qz,nz=pos[...,0],pos[...,1],pos[...,2],pos[...,5]; dc=np.full((m,m),9.); I=np.argwhere(hit); PP=pos[hit][:,:3].astype(float); arm=abs(PP[:,0])>.25; dd=np.full(len(PP),9.); dd[arm]=np.minimum(*[far(PP[arm],q) for q in cuffs]); dc[hit]=dd; dh=np.where(hit&(dc>1)|(abs(qx)<.25),qy-X0[hem,1].mean(),9.); grain=np.random.default_rng(3).normal(0,1,(m,m)); grain=np.asarray(Image.fromarray(np.uint8(np.clip(grain*40+128,0,255))).filter(ImageFilter.GaussianBlur(.8)),float)/128-1; g=g*(1+.10*grain)
    seam=lambda d,r=.0016:np.exp(-(d/r)**2); arch=np.arctan2(qx,qz-X0[used,2].mean()); g*=np.where(dc<.055,.90+.10*np.sign(np.sin(np.arctan2(qy-qy[hit].mean(),qz)*260)),1); g*=np.where((dh<.06)&(dh>-.1),.90+.10*np.sign(np.sin(arch*230)),1); g*=1-.45*seam(dc-.056)-.45*seam(dh-.061)
    front=hit&(nz>.1); ph=.20; pw=.155; v=(dh-.066)/ph; ax=abs(qx); edge=np.where(v<.42,pw,pw-(v-.42)/.58*.062); ins=front&(v>0)&(v<1)&(ax<edge); g*=np.where(ins,1.035,1); line=np.minimum(abs(ax-edge),abs(v-1)*ph); open_=(v>.42)&(v<1)&(abs(ax-edge)<.0045); g*=np.where(front&(v>0)&(v<1.01)&(ax<edge+.004),1-.5*seam(line)-.22*seam(line-.007,.0012),1); g*=np.where(front&open_,.62,1)
    word=Image.new('L',(1200,360),0); font=ImageFont.load_default(300); ImageDraw.Draw(word).text((600,180),'STAFF',fill=255,anchor='mm',font=font,stroke_width=9,stroke_fill=255); bx=word.getbbox(); word=np.asarray(word.crop(bx),float)/255; ww=.27; wh=ww*word.shape[0]/word.shape[1]; cy=y0.max()-.275; a=((-qx/ww+.5)*word.shape[1]).astype(int); b_=((cy-qy)/wh*word.shape[0]+word.shape[0]/2).astype(int); k=hit&(nz<-.15)&(a>=0)&(a<word.shape[1])&(b_>=0)&(b_<word.shape[0]); ink=np.zeros((m,m)); ink[k]=word[b_[k],a[k]]
    cloth=hexa(x['colour0']); green=hexa('#86dc5c'); own=g[...,None]*cloth*1.0; own=own*(1-ink[...,None])+green*np.clip(g,.85,1.06)[...,None]*ink[...,None]; G2=np.clip(g*204,0,255)
    kk=dense(p,f)*760; sc=min(kk,1000/max(hi-lo)); w_,h_=[int(np.ceil(v*sc/8)*8) for v in hi-lo]; low=128; cut=lambda rgb,al:np.asarray(crop(Image.fromarray(np.clip(np.dstack([rgb,al]),0,255).astype('u1')),lo,hi,w_,h_)); full_=np.full((m,m),255.)
    yy,xx=np.mgrid[0:low,0:w_]; v=yy/low; u=xx/w_; hg=(.70+.34*smooth(0,.30,v))*(1-.16*smooth(.62,1,v))*(1-.4*seam(v-.40,.012)-.25*seam(v-.44,.010)); hg*=1+.05*np.random.default_rng(4).normal(0,1,hg.shape); st=u>.89; hrgb=np.where(st[...,None],np.array([226,226,218.]),hg[...,None]*cloth); hgr=np.repeat(np.where(st,226,np.clip(hg*204,0,255))[...,None],3,2)
    strip=lambda rgb,al:np.clip(np.dstack([rgb,al]),0,255).astype('u1'); top_=np.concatenate([cut(own,full_),strip(hrgb,np.full((low,w_),255.))]); bot=np.concatenate([cut(np.repeat(G2[...,None],3,2),255*(1-.6*ink)),strip(hgr,np.where(st,102.,255.))]); save(Image.fromarray(np.concatenate([top_,bot])),f"tops_{x['id']}",66)
    share=h_/(h_+low); uv=np.stack([(t[...,0]-lo[0])/(hi[0]-lo[0]),(hi[1]-t[...,1])/(hi[1]-lo[1])*share],-1); uv2=np.stack([NU[...,0],share+(NU[...,1]*.92+.04)*(1-share)],-1)
    hide=np.asarray(p['hide'],int); hide=hide[P[hide,1]>y[used].min()+.01]; allX=np.concatenate([X,V]); q=dict(X=allX,W=np.concatenate([p['W'],K]),F=np.concatenate([T,NF+len(X)])); R0,w0,o0=G['refs']; o1=o0+(X-X0)/s
    item(f"tops_{x['id']}",q,np.ones(len(q['F']),bool),np.clip(np.concatenate([uv,uv2]),0,1),hide=hide,own=1,refs=(np.concatenate([R0,R]),np.concatenate([w0,w]),np.concatenate([o1,off/s])),scale=G['scale']); print('tops',x['id'],'picture',w_,(h_+low)*2)
def main():
    F,U=quads(BA['faceSizes'] if 'faceSizes' in BA else [4]*BM['faceCount'],BA['faceVerts'],BA['faceUVs']); skinny=(F<13380).all(1); F,U=F[skinny],U[skinny]; uv=BA['uvs'].reshape(-1,2); ref=dict(male=shape(dict(sex='male',height=1.75,race=ca(.3))),female=shape(dict(sex='female',height=1.66,race=ca(.3))))
    Ps=[shape(c) for c in CAST]; mean=sum(Ps)/len(Ps); tiles,at=tiles_of(dict(X=mean,W=W,F=F,U=U,uv=uv)); face=max(tiles,key=lambda t:t['h']*t['w']); si,sw=four(W[:13380]); raw('base',dict(kind='base'),pos_f=mean,si_b=si,sw_b=sw,**corners(F,at))
    for i,(c,P) in enumerate(zip(CAST,Ps)):
        if not todo(f'body_{i}'): continue
        im=make_up(P,F,U,c,[(proxy(P,'eyebrows',c.get('brows','eyebrow001')),1.25),(proxy(P,'eyelashes','eyelashes01'),.8)]); pic=skin_picture(im,tiles); save(pic,f'body_{i}',62); x,y,w,h=face['at']; a=np.asarray(pic,float)[y+h//3:y+h*2//3,x+w//3:x+w*2//3,:3]
        J=np.array([joint(P,b[2]+'____head') for b in BONES]); raw(f'body_{i}',dict(kind='body',joints=np.round(J,4).tolist(),height=round(float(P[:13380,1].max()),3),skin='#%02x%02x%02x'%tuple(int(v) for v in np.median(a.reshape(-1,3),0))),pos_f=P); print('body',i,c['sex'],c['height'])
    for slot in ('tops','legs','shoes'):
        for x in WEAR[slot]:
            if 'made' not in x and todo(f"{slot}_{x['id']}"): hoodie(x,ref,F) if x['id']=='hoodie' else garment(slot,x,ref)
    for x in WEAR['hair']:
        if not x['src'] or not todo(f"hair_{x['id']}"): continue
        P=ref['male' if x['id'] in('crop','short','fringe','slick','tousled') else 'female']; p=proxy(P,'hair',x['src'],'#ffffff'); t=p['uv'][p['U']]; lo,hi=np.clip(t.reshape(-1,2).min(0),0,1),np.clip(t.reshape(-1,2).max(0),0,1); every=np.ones(len(t),bool); s=min(dense(p,every)*620,640/max(hi-lo)); w,h=[int(np.ceil(v*s/8)*8) for v in hi-lo]; save(crop(bleed(p['im']),lo,hi,w,h),f"hair_{x['id']}",55)
        item(f"hair_{x['id']}",p,every,np.stack([(t[...,0]-lo[0])/(hi[0]-lo[0]),(hi[1]-t[...,1])/(hi[1]-lo[1])],-1).clip(0,1),hide=p['hide'],scalp=scalp(P,p),**made_of('hair',x['src'])); print('hair',x['id'],'picture',w,h)
    P=ref['male']; p=glasses(P); item('glasses',p,np.ones(len(p['F']),bool),np.full((len(p['F']),3,2),.5),refs=hang(P,p['X'],F)); save(Image.new('RGBA',(8,8),'#cccccc'),'glasses')
    m,a=pack('proxies/eyes_low-poly.pack'); s=np.array([abs(P[q[0],k]-P[q[1],k])/q[2] if q else .1 for k,q in enumerate(m['scale'])]); R=a['refs'].reshape(-1,3); w=a['weights'].reshape(-1,3); X=(P[R]*w[...,None]).sum(1)+a['offsets'].reshape(-1,3)*s; Fe,Ue=quads(a['faceSizes'],a['faceVerts'],a['faceUVs']); K=np.zeros((len(X),len(BONES))); K[:,IDX['Head']]=1; t=a['uvs'].reshape(-1,2)[Ue]
    item('eyes',dict(X=X,W=K,F=Fe),np.ones(len(Fe),bool),np.stack([t[...,0],1-t[...,1]],-1).clip(0,1),refs=(R,w,a['offsets'].reshape(-1,3)),scale=[list(q) if q else None for q in m['scale']])
    E=192; sheet=Image.new('RGB',(E*4,E*3)); [sheet.paste(img(find('eyes',x['src'])['material']['diffuse']).convert('RGB').resize((E,E),Image.LANCZOS),(i%4*E,i//4*E)) for i,x in enumerate(WEAR['eyes'])]; save(sheet,'eyes',70)
    json.dump(dict(bones=[[b[0],b[1] if b[1] is not None else -1] for b in BONES],moves=moves()),open(OUT+'/moves.json','w'),separators=(',',':')); subprocess.run(['node','humans.mjs'],check=True); subprocess.run([sys.executable,'santa.py'],check=True)   # Santa grows out of the finished files

# ------------------------------------------------------------ who they are. race mixes the three MakeHuman bodies and skins, so the tones run from light to very dark
ca=lambda a,s=0:{'caucasian':1-a-s,'african':a,'asian':s}
m=lambda h,a,**k:dict(sex='male',height=h,race=ca(a),**k); f=lambda h,a,**k:dict(sex='female',height=h,race=ca(a),**k)
exec(open('cast.py').read())
def moves():
    s=open(JS).read(); out={}
    for name in ('walk','run'):
        k=re.search(r'[{,]'+name+r':\{duration:([\d.]+),loop:!\d,travel:(\[[^\]]*\]),frames:(\d+),bones:(\[[^\]]*\]),rot:`([^`]*)`,hips:`([^`]*)`,dir:(\{.*?\]\}),bias:(\{.*?\]\})',s); d,tr,n,bones,rot,hips,di,bi=k.groups(); n=int(n); js=lambda t:json.loads(re.sub(r'(?<![\d])(-?)\.(\d)',r'\g<1>0.\2',re.sub(r'(\w+):',r'"\1":',t).replace('`','"')))
        bones=js(bones); q=np.frombuffer(base64.b64decode(rot),'<i2').reshape(n,len(bones),4)/32767; h=np.frombuffer(base64.b64decode(hips),'<i2').reshape(n,3)/10000; use=[b for b in bones if b in IDX]; M=33; at=np.linspace(0,n-1,M); a=at.astype(int); b=np.minimum(a+1,n-1); t=(at-a)[:,None,None]; q=q[:,[bones.index(x) for x in use]]; qa,qb=q[a],q[b]; qb=np.where((qa*qb).sum(-1,keepdims=True)<0,-qb,qb); Q=qa*(1-t)+qb*t; Q/=np.linalg.norm(Q,axis=-1,keepdims=True); H=h[a]*(1-t[:,0])+h[b]*t[:,0]
        out[name]=dict(sec=float(d),travel=js(tr),bones=use,rot=np.round(Q,4).reshape(-1).tolist(),hips=np.round(H,4).reshape(-1).tolist(),dir=js(di),bias={k_:v for k_,v in js(bi).items() if k_ in IDX}); print(name,n,'frames',use,js(tr),'hips',H.min(0).round(3),H.max(0).round(3))
    return out
if __name__=='__main__': main()
