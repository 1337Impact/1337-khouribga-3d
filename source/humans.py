# Makes the visitors in people/: 20 realistic humans with bones, and the walk and run of real people.
# You only need it to change them. It takes the free MakeHuman bodies, clothes and hair (CC0) as prepared by the npm package ara3d-data,
# and the CMU motion capture recordings that the npm package ara3d carries. It only reads their files and never runs their code.
#   npm pack ara3d-data@1.4.0 ara3d@0.34.0, unpack both, then:  v/bin/python humans.py <ara3d-data>/assets <ara3d>/dist/index.js [number,number]
import sys,os,re,json,gzip,struct,base64,subprocess,io
import numpy as np
from PIL import Image,ImageFilter
D=sys.argv[1].rstrip('/')+'/'; JS=sys.argv[2]; ONLY=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else None
OUT='people'; TMP='out/people'; os.makedirs(OUT,exist_ok=True); os.makedirs(TMP,exist_ok=True); SIZE=1024
def pack(f):
    b=open(D+f,'rb').read(); b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
    n=struct.unpack('<I',b[4:8])[0]; j=json.loads(b[8:8+n]); T=dict(Uint32Array='<u4',Uint16Array='<u2',Int16Array='<i2',Uint8Array='u1',Float32Array='<f4')
    return j['meta'],{a['name']:np.frombuffer(b,T[a['type']],a['length'],8+n+a['offset']) for a in j['arrays']}
CAT=json.load(open(D+'catalog.json')); item=lambda kind,i:next(x for x in CAT[kind] if x['id']==i)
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
def clothes(P,c):   # 'top' and 'legs' colour the shirt and the trousers apart, 'print' writes on the chest
    p=proxy(P,'outfits',c['outfit'],c.get('dye'),plain=c.get('plain',False),bright=c.get('bright',1)); M=item('outfits',c['outfit'])['material']; lab=pieces(p['F'],len(p['X'])); waist=joint(P,'spine04____head')[1]; high={l:p['X'][lab==l] for l in np.unique(lab)}; up=np.array([high[l][:,1].mean()>waist if np.ptp(high[l][:,1])<.95 else y>waist-.02 for l,y in zip(lab,p['X'][:,1])]); im=np.asarray(p['im'],float).copy(); size=im.shape[0]
    for k,sel,kind in (('top',up,c.get('cloth','solid')),('legs',~up,'dye')):
        if k in c:
            f=sel[p['F']].sum(1)>1; _,hit=spread(p['uv'][p['U'][f]],np.zeros((f.sum(),3,1)),size); core=hit; hit=np.asarray(Image.fromarray(hit.astype('u1')*255).filter(ImageFilter.MaxFilter(9)))>0; g=np.asarray(img(M[kind]).convert('RGB').resize((size,size)),float).mean(-1); g=g/np.percentile(g[core],70); im[hit,:3]=np.clip(hexa(c[k])*g[hit,None],0,255)
    if 'print' in c:
        from PIL import ImageDraw,ImageFont
        f=up[p['F'][:,0]]; pos,hit=spread(p['uv'][p['U'][f]],np.concatenate([p['X'][p['F'][f]],normals(p['X'],p['F'])[p['F'][f]]],-1),size); w,h=600,240; s=Image.new('L',(w,h),0); d=ImageDraw.Draw(s); d.text((w/2,h/2),c['print'][0],fill=255,anchor='mm',font=ImageFont.load_default(190)); s=np.asarray(s,float)/255; cy=joint(P,'spine01____head')[1]+.075
        x=((pos[...,0]/.21+.5)*w).astype(int); y=((cy-pos[...,1])/.084*h+h/2).astype(int); k=hit&(x>=0)&(x<w)&(y>=0)&(y<h)&(pos[...,5]>.2); al=s[y[k],x[k]][:,None]; im[k,:3]=im[k,:3]*(1-al)+hexa(c['print'][1])*al
    p['im']=Image.fromarray(im.astype('u1')); return p
def proxy(P,kind,i,colour=None,lift=0,plain=False,bright=1):
    it=item(kind,i); m,a=pack(it['file']); R=a['refs'].reshape(-1,3); w=a['weights'].reshape(-1,3); s=np.array([abs(P[q[0],k]-P[q[1],k])/q[2] if q else .1 for k,q in enumerate(m['scale'])])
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
def make_up(P,F,U,c,parts,hair):   # brows, lashes, the skin under the hair and a beard go into the picture of the skin
    im=np.asarray(skin(c),float).copy(); size=im.shape[0]; uv=BA['uvs'].reshape(-1,2); eye=(joint(P,'eye.L____head')+joint(P,'eye.R____head'))/2; f=(F<13380).all(1)&(W[F][:,:,IDX['Head']].min(1)>.3); ex=np.zeros(NV)
    if hair is not None:
        T=np.asarray(hair['im'],float); a=np.zeros(len(hair['X'])); u=hair['uv'][hair['U']]; a[hair['F'].reshape(-1)]=T[np.clip(((1-u[...,1])*T.shape[0]).astype(int),0,T.shape[0]-1),np.clip((u[...,0]*T.shape[1]).astype(int),0,T.shape[1]-1),3].reshape(-1); cen=hair['X'][hair['F']].mean(1); H=np.concatenate([hair['X'][a>60],cen[a[hair['F']].mean(1)>90]]); v=np.where((W[:,IDX['Head']]>.3)&(np.arange(NV)<13380))[0]; dist=np.concatenate([np.sqrt(((P[s][:,None]-H[None])**2).sum(-1).min(1)) for s in np.array_split(v,40)]); y=P[v]-eye
        zone=np.maximum(smooth(.028,.045,y[:,1]),smooth(-.075,-.095,y[:,2])*smooth(-.045,-.02,y[:,1])); ex[v]=(1-smooth(.009,.021,dist))*zone
    n=normals(P,F[(F<13380).all(1)]); pos,hit=spread(uv[U[f]],np.concatenate([P[F[f]],n[F[f]],ex[F[f]][...,None]],-1),size); d=pos[...,:3]-eye; rng=np.random.default_rng(3); noise=np.asarray(Image.fromarray(rng.integers(0,255,(size,size),'u1')).filter(ImageFilter.GaussianBlur(.8)),float); noise=(noise-noise.mean())/noise.std()
    dark=hexa(c.get('hairdye','#2a2220')) if c.get('hairdye') else np.array([40,32,28.])
    if hair is not None: T=np.asarray(hair['im'],float); q=T[T[...,3]>200][:,:3]; dark=q.mean(0) if len(q) else dark
    k=hit[...,None]*np.clip(pos[...,6:7],0,1)*.9; im[...,:3]=im[...,:3]*(1-k)+dark*(.8+.06*noise[...,None])*k
    if c.get('beard'):
        x,y,z=abs(d[...,0]),d[...,1],d[...,2]; edge=np.interp(z,[-.085,-.066,-.045,-.022,0],[.0,-.030,-.052,-.064,-.0605]); m=smooth(.008,-.012,y-edge)*smooth(-.088,-.074,z)*smooth(.076,.068,x); lip=im[...,0]-im[...,1]; mouth=(x<.030)&(abs(y+.083)<.012)&hit; low=np.percentile(lip[hit&(x<.03)&(abs(y+.083)<.02)],72); red=np.asarray(Image.fromarray(((lip>low)&mouth).astype('u1')*255).filter(ImageFilter.GaussianBlur(3)),float)/255; m*=1-np.clip(red*1.6,0,1); m*=1-smooth(-.128,-.150,y); m*=hit
        k=np.clip(m*c['beard']*(1+.38*noise),0,1)[...,None]*.92; im[...,:3]=im[...,:3]*(1-k)+dark*.75*k
    for p,force in parts:
        x0,x1=-.08,.08; y0,y1=eye[1]-.04,eye[1]+.06; o=flat(p,x0,x1,y0,y1,.00016); X=((pos[...,0]-x0)/(x1-x0)*o.shape[1]).astype(int); Y=((y1-pos[...,1])/(y1-y0)*o.shape[0]).astype(int); k=hit&(X>=0)&(X<o.shape[1])&(Y>=0)&(Y<o.shape[0])&(pos[...,5]>.05)&(d[...,2]>-.05); s=o[Y[k],X[k]]; a=np.clip(s[:,3:]/255*force,0,1); col=s[:,:3]/np.maximum(s[:,3:]/255,.02); im[k,:3]=im[k,:3]*(1-a)+np.minimum(col,dark*1.1+10)*a
    return Image.fromarray(np.clip(im,0,255).astype('u1'))
def eyes(P,c):
    m,a=pack('proxies/eyes_low-poly.pack'); R=a['refs'].reshape(-1,3); w=a['weights'].reshape(-1,3); s=np.array([abs(P[q[0],k]-P[q[1],k])/q[2] if q else .1 for k,q in enumerate(m['scale'])]); X=(P[R]*w[...,None]).sum(1)+a['offsets'].reshape(-1,3)*s; F,U=quads(a['faceSizes'],a['faceVerts'],a['faceUVs']); K=np.zeros((len(X),len(BONES))); K[:,IDX['Head']]=1
    im=img(item('eyes',c.get('eyes','brown'))['material']['diffuse']).convert('RGBA'); im.putalpha(255); return dict(X=X,W=K,F=F,U=U,uv=a['uvs'].reshape(-1,2),im=im,hide=[],name='eyes')
# a headscarf: the skin of the head without the face, pushed out and smoothed, with the shoulders under it
def scarf(P,F,c):
    nk=joint(P,'neck01____head'); hd=joint(P,'head____head'); top=P[:13380,1].max(); eye=(joint(P,'eye.L____head')+joint(P,'eye.R____head'))/2; hh=top-hd[1]; chin=P[:13380][(abs(P[:13380,0])<.01)&(P[:13380,2]>eye[2]-.01)&(P[:13380,1]<eye[1]-.05)&(P[:13380,1]>eye[1]-.16)]
    cy=(top+eye[1])/2-.02; low=eye[1]-.118*hh/.2
    # rings from the crown down to the chest. each ring follows the furthest skin in its direction
    A=60; rows=50; B=P[:13380]; w=W[:13380]; arm=w[:,[IDX[s+b] for s in('Left','Right') for b in('Arm','ForeArm','Hand')]].sum(1); near=B[(B[:,1]>nk[1]-.26)&(arm<.35)]; cen=lambda y:np.array([0,y,np.interp(y,[nk[1]-.1,nk[1],hd[1],eye[1],top],[nk[2],nk[2],hd[2]+.012,eye[2]-.075,eye[2]-.085])])
    CR=11; dome=top-.055; ys=np.r_[dome+(.055+.006)*np.cos(np.linspace(0,np.pi/2,CR)),np.linspace(dome-.008,nk[1]-.085,rows-CR)]; ang=np.linspace(0,2*np.pi,A,endpoint=False); Rr=np.zeros((rows,A)); Y=np.repeat(ys[:,None],A,1)-smooth(nk[1]+.03,nk[1]-.085,ys)[:,None]*(.085*np.clip(np.cos(ang),0,1)**1.5+.05*np.clip(-np.cos(ang),0,1)-.047*np.abs(np.sin(ang))**3)
    for i in range(rows):
        for j,a in enumerate(ang):
            y=min(Y[i,j],dome); C=cen(y); q=near[abs(near[:,1]-y)<.011]; d=q-C; t=np.arctan2(d[:,0],d[:,2]); r=np.hypot(d[:,0],d[:,2])
            k=abs((t-a+np.pi)%(2*np.pi)-np.pi)<.16; Rr[i,j]=r[k].max() if k.any() else np.nan
        ok=~np.isnan(Rr[i]); Rr[i]=np.interp(ang,ang[ok],Rr[i][ok],period=2*np.pi) if ok.any() else .02
        if i<CR: Rr[i]*=np.sin(np.linspace(0,np.pi/2,CR))[i]
    for i in range(CR,rows):   # the cloth falls from the cheeks and the back of the head, it does not follow the neck
        if ys[i]<eye[1]-.03: Rr[i]=np.maximum(Rr[i],Rr[i-1]*(.968 if ys[i]>nk[1]+.02 else .99))
    for _ in range(4): Rr[CR:]=(np.roll(Rr[CR:],1,1)+2*Rr[CR:]+np.roll(Rr[CR:],-1,1))/4; Rr[CR:-1]=(Rr[CR-1:-2]+2*Rr[CR:-1]+Rr[CR+1:])/4
    for q in range(14): e=smooth(hd[1]-.02,nk[1]-.04,ys)[:,None]; Rr+=e*((np.roll(Rr,1,1)+2*Rr+np.roll(Rr,-1,1))/4-Rr)
    chinline=low-.006
    def fold(y,a,s):   # soft creases, a tail thrown over the shoulder, and two layers wrapped under the chin
        x=np.sin(a)*.09; z=np.cos(a); f=.0022*np.sin(a*3+y*62)+.0012*np.sin(a*8-y*95); q1=(y-chinline+.022)+.62*x; q2=(y-chinline+.075)+.45*x; under=smooth(chinline+.015,chinline-.012,y)*smooth(-.35,.25,z)
        return f*(.5+1.6*s)+under*(.0085*smooth(-.006,.006,q1)+.0075*smooth(-.006,.006,q2)+.0025*np.sin(q1*210))
    X=[];K=[]
    for i in range(rows):
        for j,a in enumerate(ang):
            y=Y[i,j]; C=cen(y); s=np.clip((hd[1]+.02-y)/.12,0,1); s2=np.clip((nk[1]+.01-y)/.09,0,1); out=min(1,i/3)
            r=Rr[i,j]+(.011+fold(y,a,s))*out+.006*s+.012*s2; X.append(C+[np.sin(a)*r,0,np.cos(a)*r]); k=np.zeros(len(BONES)); k[IDX['Head']]=1-s; k[IDX['Neck']]=s*(1-s2); k[IDX['Spine2']]=s*s2; K.append(k)
    X=np.array(X); K=np.array(K); Fc=[];Uc=[];uv=[]
    for i in range(rows):
        for j in range(A+1): uv.append((j/A,1-i/(rows-1)))
    OPEN=.84   # the opening for the face is an oval between the forehead and the chin
    y0=eye[1]+.052; y1=low; mid=(y0+y1)/2; half=(y0-y1)/2
    rim=[]
    for i in range(rows):
        t=(ys[i]-mid)/half; rim.append(np.sqrt(1-t*t)*OPEN if abs(t)<1 else 0)
    for i in range(rows-1):
        for j in range(A):
            a=(j+.5)/A*2*np.pi; a=min(a,2*np.pi-a); y=(ys[i]+ys[i+1])/2; t=(y-mid)/half
            if abs(t)<1 and a<np.sqrt(1-t*t)*OPEN: continue
            p,q,r_,s_=i*A+j,i*A+(j+1)%A,(i+1)*A+(j+1)%A,(i+1)*A+j; u=lambda I,J:I*(A+1)+J
            Fc+=[(p,s_,r_),(p,r_,q)]; Uc+=[(u(i,j),u(i+1,j),u(i+1,j+1)),(u(i,j),u(i+1,j+1),u(i,j+1))]
    # move the steps of the edge onto the oval, and pull the cloth close to the skin there
    edge={}; 
    for f in Fc:
        for a_,b_ in ((f[0],f[1]),(f[1],f[2]),(f[2],f[0])): edge[tuple(sorted((a_,b_)))]=edge.get(tuple(sorted((a_,b_))),0)+1
    for v in {v for e,n in edge.items() if n==1 for v in e}:
        i,j=divmod(v,A)
        if i in(0,rows-1):continue
        a=ang[j]; sg=1 if a<np.pi else -1; aa=min(a,2*np.pi-a); y=ys[i]; t=np.arctan2((y-mid)/half,aa/OPEN); y=mid+half*np.sin(t); aa=OPEN*np.cos(t); C=cen(y); r=np.interp(aa*sg%(2*np.pi),ang,[np.interp(-y,-ys,Rr[:,k]) for k in range(A)],period=2*np.pi)+.005; X[v]=C+[np.sin(aa)*sg*r,0,np.cos(aa)*r]
    n=256; yy,xx=np.mgrid[0:n,0:n]/n; base=np.array([int(c[i:i+2],16) for i in(1,3,5)]); sh=1+.07*np.sin(xx*2*np.pi*3+yy*22)+.05*np.sin(xx*2*np.pi*7-yy*33)+np.random.default_rng(5).normal(0,.018,(n,n)); im=Image.fromarray(np.clip(base*sh[...,None],0,255).astype('u1')).convert('RGBA')
    return dict(X=X,W=K,F=np.array(Fc),U=np.array(Uc),uv=np.array(uv),im=im,hide=np.where((P[:,1]>y0+.03)&(W[:,IDX['Head']]>.9)&(np.arange(NV)<13380)|((np.arange(NV)<13380)&(W[:,IDX['Head']]>.6)&(P[:,2]<eye[2]-.10)))[0],name='scarf')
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

# ------------------------------------------------------------ one picture for the whole person
DENS={'body':1700,'hands':430,'outfits':380,'shoes':300,'hair':560,'eyes':2000,'scarf':300,'glasses':100}   # pixels for a metre
def bleed(im):   # give the see through pixels the colour of their neighbours, so hair gets no white edge
    a=np.asarray(im,float); al=a[...,3:]/255
    if al.min()>.99:return im
    c=a[...,:3]*al; k=al.copy(); C=c; K=k
    def box(x,r): p=np.pad(x,((r+1,r),(r+1,r),(0,0)),'edge').cumsum(0).cumsum(1); q=2*r+1; return (p[q:,q:]-p[:-q,q:]-p[q:,:-q]+p[:-q,:-q])/q**2
    for r in (2,6,18): cc,kk=box(c,r),box(k,r); C=np.where(K>.02,C,cc); K=np.where(K>.02,K,kk)
    mean=c.sum((0,1))/max(k.sum(),1); rgb=np.where(K>.004,C/np.maximum(K,.004),mean); return Image.fromarray(np.dstack([np.clip(rgb,0,255),a[...,3]]).astype('u1'))
def atlas(parts):
    tiles=[]
    for p in parts:
        F,U=p['F'],p['U']; lab=np.zeros(len(F),int)
        if p['name']=='body':   # what the clothes leave: the head and two hands, each with its own corner of the picture
            x=p['X'][F].mean(1); hand=p['W'][F].mean(1)[:,[IDX['LeftHand'],IDX['LeftForeArm'],IDX['LeftArm'],IDX['RightHand'],IDX['RightForeArm'],IDX['RightArm']]]; lab=np.where(hand[:,:3].sum(1)>.5,1,np.where(hand[:,3:].sum(1)>.5,2,np.where(x[:,1]<.75,3,0)))
        im=bleed(p['im'])
        for l in np.unique(lab):
            f=lab==l; uv=p['uv'][U[f]].reshape(-1,2); lo=np.clip(uv.min(0),0,1); hi=np.clip(uv.max(0),0,1); X=p['X'][F[f]]; area=np.linalg.norm(np.cross(X[:,1]-X[:,0],X[:,2]-X[:,0]),axis=1).sum()/2; t=p['uv'][U[f]]; ua=abs((t[:,1,0]-t[:,0,0])*(t[:,2,1]-t[:,0,1])-(t[:,1,1]-t[:,0,1])*(t[:,2,0]-t[:,0,0])).sum()/2; d=DENS['hands' if p['name']=='body' and l else p['name']]
            k=np.sqrt(area/max(ua,1e-9))*d; tiles.append(dict(p=p,f=f,lo=lo,hi=hi,w=min(max(6,(hi[0]-lo[0])*k),(hi[0]-lo[0])*im.width+4),h=min(max(6,(hi[1]-lo[1])*k),(hi[1]-lo[1])*im.height+4),im=im))
    tiles.sort(key=lambda t:-t['h']); PAD=4
    def lay(s):
        # skyline packing: always the lowest free place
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
    lay(a); A=np.zeros((SIZE,SIZE,4),'u1'); A[...,:3]=90; A[...,3]=255
    for t in tiles:
        x,y,w,h=t['at']; im=t['im']; iw,ih=w-PAD*2,h-PAD*2; sx=(t['hi'][0]-t['lo'][0])*im.width/iw; sy=(t['hi'][1]-t['lo'][1])*im.height/ih; x0=t['lo'][0]*im.width-PAD*sx; y0=(1-t['hi'][1])*im.height-PAD*sy
        big=np.pad(np.asarray(im),((64,64),(64,64),(0,0)),'edge'); c=Image.fromarray(big).crop((int(x0+64),int(y0+64),int(np.ceil(x0+64+w*sx)),int(np.ceil(y0+64+h*sy)))).resize((w,h),Image.LANCZOS); A[y:y+h,x:x+w]=np.asarray(c)
        uv=t['p']['uv'][t['p']['U'][t['f']]]; uv=np.clip(uv,t['lo'],t['hi']); q=(uv-t['lo'])/np.maximum(t['hi']-t['lo'],1e-9); t['uv']=np.stack([(x+PAD+q[...,0]*iw)/SIZE,(y+PAD+(1-q[...,1])*ih)/SIZE],-1)
    return tiles,Image.fromarray(A),a
def normals(X,F): n=np.zeros_like(X); f=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]); [np.add.at(n,F[:,k],f) for k in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)

def person(i,c):
    P=shape(c); F,U=quads(BA['faceSizes'] if 'faceSizes' in BA else [4]*BM['faceCount'],BA['faceVerts'],BA['faceUVs']); parts=[]
    hair=None; parts+=[clothes(P,c),proxy(P,'shoes',c['shoes'],c.get('shoedye'))]; hem=parts[0]['X'][:,1].min()
    if hem<.16: s=parts[1]; k=s['X'][s['F'],1].min(1)<hem+.022; s['F']=s['F'][k]; s['U']=s['U'][k]   # no socks through the trousers
    if 'scarf' in c: parts.append(scarf(P,F,c['scarf']))
    elif c.get('hair'): hair=proxy(P,'hair',c['hair'],c.get('hairdye'),bright=c.get('hairbright',1)); parts.append(hair)
    parts.append(eyes(P,c)); paint=[(proxy(P,'eyebrows',c.get('brows','eyebrow001')),1.25),(proxy(P,'eyelashes','eyelashes01'),.8)]
    if c.get('glasses'): parts.append(glasses(P))
    gone=np.zeros(NV,bool); [gone.__setitem__(np.asarray(p['hide'],int),True) for p in parts if len(p['hide'])]; gone[13380:]=True; keep=~gone[F].all(1)&(F<13380).all(1)
    parts.append(dict(X=P[:NV],W=W,F=F[keep],U=U[keep],uv=BA['uvs'].reshape(-1,2),im=make_up(P,F,U,c,paint,hair),hide=[],name='body'))
    tiles,im,s=atlas(parts); V=[];N=[];T=[];K=[];I=[]; at=0
    for p in parts: p['N']=normals(p['X'],p['F'])
    body=parts[-1]; body['N']=normals(P,F[(F<13380).all(1)])
    for t in tiles:
        p=t['p']; f=p['F'][t['f']]; key=np.concatenate([f.reshape(-1,1),np.round(t['uv'].reshape(-1,2)*65535).astype(int)],1); u,inv=np.unique(key,axis=0,return_inverse=True); V.append(p['X'][u[:,0]]); N.append(p['N'][u[:,0]]); K.append(p['W'][u[:,0]]); T.append(u[:,1:]); I.append(inv.reshape(-1,3)+at); at+=len(u)
    V,N,T,K,I=map(np.concatenate,(V,N,T,K,I)); o=np.argsort(-K,1)[:,:4]; w=np.take_along_axis(K,o,1); w/=w.sum(1,keepdims=True); w8=np.floor(w*255).astype(int); w8[:,0]+=255-w8.sum(1)
    J=np.array([joint(P,b[2]+'____head') for b in BONES]); head=dict(v=len(V),f=len(I),joints=np.round(J,4).tolist(),height=round(float(V[:,1].max()),3),eye=round(float(joint(P,'eye.L____head')[1]),3),dot=c.get('scarf') or c.get('dot') or c.get('dye') or '#888888',lo=V.min(0).tolist(),hi=V.max(0).tolist())
    with open(f'{TMP}/{i}.raw','wb') as f:
        h=json.dumps(head).encode(); h+=b' '*(-len(h)%4); f.write(struct.pack('<I',len(h))+h); [f.write(a.tobytes()) for a in (V.astype('<f4'),N.astype('<f4'),(T/65535).astype('<f4'),o.astype('u1'),w8.astype('u1'),I.astype('<u4'))]
    im.save(f'{TMP}/{i}.png'); im.save(f'{OUT}/{i}.avif',quality=62,speed=3); print(i,c['sex'],'height',head['height'],'eyes',head['eye'],'corners',len(V),'triangles',len(I),'picture scale',round(s,2),'KiB',os.path.getsize(f'{OUT}/{i}.avif')//1024)

# ------------------------------------------------------------ who they are. race mixes the three MakeHuman bodies and skins, so the tones run from light to very dark
ca=lambda a,s=0:{'caucasian':1-a-s,'african':a,'asian':s}
m=lambda h,a,outfit,shoes,hair,**k:dict(sex='male',height=h,race=ca(a),outfit=outfit,shoes=shoes,hair=hair,**k); f=lambda h,a,outfit,shoes,hair,**k:dict(sex='female',height=h,race=ca(a),outfit=outfit,shoes=shoes,hair=hair,**k)
exec(open('cast.py').read())
def moves():
    s=open(JS).read(); out={}
    for name in ('walk','run'):
        k=re.search(r'[{,]'+name+r':\{duration:([\d.]+),loop:!\d,travel:(\[[^\]]*\]),frames:(\d+),bones:(\[[^\]]*\]),rot:`([^`]*)`,hips:`([^`]*)`,dir:(\{.*?\]\}),bias:(\{.*?\]\})',s); d,tr,n,bones,rot,hips,di,bi=k.groups(); n=int(n); js=lambda t:json.loads(re.sub(r'(?<![\d])(-?)\.(\d)',r'\g<1>0.\2',re.sub(r'(\w+):',r'"\1":',t).replace('`','"')))
        bones=js(bones); q=np.frombuffer(base64.b64decode(rot),'<i2').reshape(n,len(bones),4)/32767; h=np.frombuffer(base64.b64decode(hips),'<i2').reshape(n,3)/10000; use=[b for b in bones if b in IDX]; M=33; at=np.linspace(0,n-1,M); a=at.astype(int); b=np.minimum(a+1,n-1); t=(at-a)[:,None,None]; q=q[:,[bones.index(x) for x in use]]; qa,qb=q[a],q[b]; qb=np.where((qa*qb).sum(-1,keepdims=True)<0,-qb,qb); Q=qa*(1-t)+qb*t; Q/=np.linalg.norm(Q,axis=-1,keepdims=True); H=h[a]*(1-t[:,0])+h[b]*t[:,0]
        out[name]=dict(sec=float(d),travel=js(tr),bones=use,rot=np.round(Q,4).reshape(-1).tolist(),hips=np.round(H,4).reshape(-1).tolist(),dir=js(di),bias={k_:v for k_,v in js(bi).items() if k_ in IDX}); print(name,n,'frames',use,js(tr),'hips',H.min(0).round(3),H.max(0).round(3))
    return out
if __name__=='__main__':
    todo=ONLY if ONLY is not None else range(len(CAST))
    for i in todo: person(i,CAST[i])
    json.dump(dict(bones=[[b[0],b[1] if b[1] is not None else -1] for b in BONES],moves=moves()),open(OUT+'/moves.json','w'),separators=(',',':'))
    subprocess.run(['node','humans.mjs',*map(str,todo)],check=True)
