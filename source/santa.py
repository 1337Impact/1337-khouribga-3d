# Makes Santa: his body with a belly, his beard, and the hat, coat, trousers and boots that anybody can wear.
# Nobody made these for MakeHuman, so they grow out of files that are in people/ already. It needs no download:  v/bin/python santa.py && node thumbs.js
# humans.py runs it at its end. In wear.json these garments carry "made":"santa", so humans.py itself leaves them out. Lengths are metres.
import gzip,json,os,struct,subprocess
import numpy as np
from PIL import Image,ImageFilter
OUT='people'; TMP='out/santa'; os.makedirs(TMP,exist_ok=True); WEAR=json.load(open('wear.json')); NUMBER=next(i for i,c in enumerate(WEAR['cast']) if c.get('name')=='Santa')
for f in os.listdir(TMP): os.remove(f'{TMP}/{f}')
rng=np.random.default_rng(24); smooth=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def read(n):   # the way wear.js reads a file
    b=gzip.decompress(open(f'{OUT}/{n}.bin','rb').read()); k=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+k]); at=4+k; o={}
    for m,t,w,c in h['arrays']: d=np.dtype('<'+t); q=w*d.itemsize; o[m]=np.frombuffer(b[at:at+q*c],'u1').reshape(q,c).T.copy().view(d).reshape(c,w); at+=q*c
    return h,o
HB,B=read('base'); MEAN=np.cumsum(B['mean'].astype(int),0); SKIN=HB['skin']; BONES=[b[0] for b in json.load(open(OUT+'/moves.json'))['bones']]; IDX={n:i for i,n in enumerate(BONES)}
wide=lambda si,sw:(lambda K:(np.add.at(K,(np.repeat(np.arange(len(si)),4),si.reshape(-1)),sw.reshape(-1)/255),K)[1])(np.zeros((len(si),len(BONES))))
W=wide(B['si'],B['sw']); TRI=B['src'][B['idx'][:HB['lod'][0]],0].astype(int).reshape(-1,3); TUV=(B['uv']/65535)[B['idx'][:HB['lod'][0],0]].reshape(-1,3,2)
def body(i): h,p=read(f'body_{i}'); return h,(MEAN+np.cumsum(p['pos'].astype(int),0))*HB['step']
def garment(n,P):
    h,g=read(n); s=np.array([abs(P[q[0],k]-P[q[1],k])/q[2] for k,q in enumerate(h['scale'])]); w=g['w']*h['wide']; w=np.c_[w,1-w.sum(1)]; R=g['ref'].astype(int); off=g['off']*h['off']; I=g['idx'][:h['lod'][0],0].astype(int)
    return dict(X=(P[R]*w[...,None]).sum(1)+off*s,R=R,w=w,off=off,s=s,scale=h['scale'],F=g['src'][I,0].astype(int).reshape(-1,3),uv=(g['uv']/65535)[I].reshape(-1,3,2),W=wide(g['si'],g['sw']),hide=g['hide'][:,0]>0)
# everything is cut on this man of 1.88 m. he is also the one Santa grows out of
FROM=10; H,P=body(FROM); J={n:np.array(H['joints'][i]) for n,i in IDX.items()}; skin=P[:SKIN]; E=read('eyes'); eyes=[P[E[1]['ref'].astype(int)][:,0]][0]; EYE=np.array([0,eyes[:,1].mean(),eyes[:,2].mean()])
TORSO=W[:,[IDX[s+b] for s in('Left','Right') for b in('Arm','ForeArm','Hand')]].sum(1)<.3; HEAD=W[:,IDX['Head']]>.3

# ------------------------------------------------------------ tools
def normals(X,F): n=np.zeros_like(X); f=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]); [np.add.at(n,F[:,k],f) for k in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def dense(X,F,n=5):   # many points on a surface, not only its corners
    a=[(i/n,j/n) for i in range(n+1) for j in range(n+1-i)]; return np.concatenate([X[F[:,0]]*(1-u-v)+X[F[:,1]]*u+X[F[:,2]]*v for u,v in a])
def reach(pts,y,an,c,dy=.022,da=.13):   # how far the points go from an axis, in each direction at one height
    q=pts[abs(pts[:,1]-y)<dy]; a=np.arctan2(q[:,0]-c[0],q[:,2]-c[1]); r=np.hypot(q[:,0]-c[0],q[:,2]-c[1]); return np.array([max(r[abs(np.angle(np.exp(1j*(a-t))))<da],default=np.nan) for t in an])
def ring(v,k=1):   # smooth a closed row, and fill its gaps
    v=np.array(v,float); bad=np.isnan(v); i=np.arange(len(v)); v[bad]=np.interp(i[bad],i[~bad],v[~bad],period=len(v)) if bad.any() else v[bad]
    for _ in range(k): v=(np.roll(v,1)+2*v+np.roll(v,-1))/4
    return v
class Part:   # corners, triangles with their place in the picture, and a zone. zone 1 keeps the colours of the picture
    def __init__(s): s.X=[];s.F=[];s.U=[];s.Z=[];s.n=0
    def add(s,X,F,U,z=0): s.X.append(np.asarray(X,float)); s.F.append(np.asarray(F,int)+s.n); s.U.append(np.asarray(U,float)); s.Z.append(np.full(len(F),z)); s.n+=len(X); return s
    def grid(s,G,box,z=0,round=True,mid=None,turns=1):   # rows of points, joined to a skin. box: x0 y0 x1 y1 in the picture. mid: the inside, so that the skin faces away from it
        G=np.asarray(G,float); m,n,_=G.shape; N=n if round else n-1; F=[];U=[]; x0,y0,x1,y1=box; u=lambda i:x0+(x1-x0)*(lambda t:t if turns==1 else 1-abs(1-t*turns%2))(i/N); v=lambda k:y0+(y1-y0)*k/(m-1)
        for k in range(m-1):
            for i in range(N): j=(i+1)%n; q=[(k*n+i,u(i),v(k)),(k*n+j,u(i+1),v(k)),(k*n+n+j,u(i+1),v(k+1)),(k*n+n+i,u(i),v(k+1))]; [(F.append([q[w][0] for w in t]),U.append([q[w][1:] for w in t])) for t in((0,1,2),(0,2,3))]
        X=G.reshape(-1,3); F=np.array(F);U=np.array(U); mid=X.mean(0) if mid is None else np.broadcast_to(np.asarray(mid,float),G.shape).reshape(-1,3)
        if ((X-mid)*normals(X,F)).sum()<0: F=F[:,::-1];U=U[:,::-1]
        return s.add(X,F,U,z)
    def fur(s,path,r,box,closed=True,flat=1,up=None,lump=.0032,n=10):   # a soft roll along a line. flat: how thick it is towards up
        path=np.asarray(path,float); m=len(path); G=[]; M=[]
        for i,p in enumerate(path):
            d=path[(i+1)%m]-path[i-1] if closed else path[min(i+1,m-1)]-path[max(i-1,0)]; d/=np.linalg.norm(d); a=np.asarray(up[i] if up is not None else [0,1,0],float); a=a-d*(a@d); a/=np.linalg.norm(a); b=np.cross(d,a); q=1 if closed else np.sqrt(np.clip(1-abs(2*i/(m-1)-1)**8,.02,1)); t=np.arange(n)*2*np.pi/n+np.pi
            G.append([p+q*r*(1+(rng.random()-.5)*2*lump/r)*(a*np.cos(x)*flat+b*np.sin(x)) for x in t]); M.append([p]*n)
        if closed: G.append(G[0]);M.append(M[0])
        G=np.array(G); q=len(G)-1; at=s.n; x0,y0,x1,y1=box; y2=y0+(y1-y0)*(n-1)/n; s.grid(G.transpose(1,0,2),(x0,y0,x1,y2),1,False,np.array(M).transpose(1,0,2)); K=(m+1 if closed else m)
        # close the roll around, and the line where it began
        F=[];U=[]
        for i in range(K-1): F+=[(at+(n-1)*K+i,at+(n-1)*K+i+1,at+i+1),(at+(n-1)*K+i,at+i+1,at+i)]; a,b=x0+(x1-x0)*i/(K-1),x0+(x1-x0)*(i+1)/(K-1); U+=[((a,y2),(b,y2),(b,y1)),((a,y2),(b,y1),(a,y1))]
        F=np.array(F);U=np.array(U); X=np.concatenate(s.X); f=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]); c=np.array(M)[:,0]; o=X[F].mean(1)-c[np.repeat(np.arange(K-1),2)]
        if (f*o).sum()<0: F=F[:,::-1];U=U[:,::-1]
        s.F.append(F);s.U.append(U);s.Z.append(np.ones(len(F))); return s
    def all(s): return np.concatenate(s.X),np.concatenate(s.F),np.concatenate(s.U),np.concatenate(s.Z).astype(int)
def hang(X):   # like hang in humans.py: three corners of the skin for each point, and what is left over
    a,b,c=(P[TRI[:,k]] for k in range(3)); cen=(a+b+c)/3; R=[];S=[]
    for x in X:
        best=None
        for t in np.argsort(((cen-x)**2).sum(1))[:16]:
            u,v,w=b[t]-a[t],c[t]-a[t],x-a[t]; g=np.linalg.lstsq(np.stack([u,v],1),w,rcond=None)[0]; g=np.clip(g,0,1); g=g/max(1,g.sum()); d=((w-u*g[0]-v*g[1])**2).sum()
            if best is None or d<best[0]: best=(d,t,g)
        _,t,g=best; R.append(TRI[t]); S.append((1-g.sum(),g[0],g[1]))
    return np.array(R),np.array(S)
at_skin=lambda R,w:(P[R]*w[...,None]).sum(1)
def raw(name,head,**arrays):
    T={'f':'<f4','i':'<u4','b':'u1'}; A=[(k[:-2],k[-1],np.asarray(v,T[k[-1]])) for k,v in arrays.items()]; h=json.dumps({**head,'arrays':[[n,t,int(np.prod(a.shape[1:],initial=1)),len(a)] for n,t,a in A]}).encode(); h+=b' '*(-len(h)%4)
    with open(f'{TMP}/{name}.raw','wb') as f:
        f.write(struct.pack('<I',len(h))+h)
        for n,t,a in A: b=a.tobytes(); f.write(b+b'\0'*(-len(b)%4))
def item(name,X,F,U,Z,R,w,off,K,scale,hide=None,**head):
    used=np.unique(F); at=np.zeros(len(X),int); at[used]=np.arange(len(used)); F=at[F]; K=K[used]/K[used].sum(1,keepdims=True); o=np.argsort(-K,1)[:,:4]; q=np.take_along_axis(K,o,1); q/=q.sum(1,keepdims=True); q8=np.floor(q*255).astype(int); q8[:,0]+=255-q8.sum(1)
    key=np.concatenate([F.reshape(-1,1),np.round(np.clip(U,0,1).reshape(-1,2)*65535).astype(int),np.repeat(Z,3)[:,None]],1); u,inv=np.unique(key,axis=0,return_inverse=True)
    raw(name,dict(kind='item',scale=[[int(a),int(b),float(c)] for a,b,c in scale],**head),pos_f=X[used],ref_i=R[used],w_f=w[used],off_f=off[used],si_b=o,sw_b=q8,src_i=u[:,0],uv_f=u[:,1:3]/65535,zone_b=u[:,3],idx_i=inv.reshape(-1),hide_b=np.zeros(SKIN) if hide is None else hide); print(name,len(used),'corners',len(F),'triangles')
def save(rgb,name,q=60): Image.fromarray(np.clip(rgb,0,255).astype('u1')).save(f'{OUT}/{name}.avif',quality=q,speed=3)
blur=lambda a,r:np.asarray(Image.fromarray(np.clip(a,0,255).astype('u1')).filter(ImageFilter.GaussianBlur(r)),float)
def noise(h,w,rx,ry): f=rng.normal(0,1,(h,w)); g=np.fft.rfft2(f)*np.exp(-2*np.pi**2*((np.fft.fftfreq(h)[:,None]*ry)**2+(np.fft.rfftfreq(w)[None]*rx)**2)); f=np.fft.irfft2(g,(h,w)); return f/f.std()
three=lambda g:np.repeat(np.asarray(g,float)[...,None],3,2)
furry=lambda h,w:three(190+9*noise(h,w,1.3,1.3)+9*noise(h,w,3.5,3.5))*[1,.985,.955]   # the page makes a grey picture 1.64 times lighter, so white is not 255 in here
felt=lambda h,w:200+4*noise(h,w,.8,.8)+3*noise(h,w,9,9)

# ------------------------------------------------------------ the hat. it only knows the size of the head, so it keeps its form on everybody
def hat():
    REF=[(max if k else min)(np.where(HEAD)[0],key=lambda i:P[i,0]) for k in(0,1)]; top=int(np.argmax(skin[:,1])); R0=np.array([REF[0],REF[1],REF[0]]); hs=read('hair_short')[0]['scale']; scale=[[a,b,abs(P[a,k]-P[b,k])] for k,(a,b,_) in enumerate(hs)]; O=(P[REF[0]]+P[REF[1]])/2
    C=np.array([0,EYE[1]+.048,.054]); tilt=.24; rx,rz=.091,.122; n=40; an=np.arange(n)*2*np.pi/n; plane=lambda z:C[1]+tilt*(z-C[2]); p=Part()
    # the middle of the hat goes up and then falls over to one side
    line=np.array([[0,-.005,0],[0,.035,0],[.002,.072,-.003],[.012,.107,-.008],[.034,.137,-.014],[.066,.152,-.019],[.099,.144,-.022],[.124,.117,-.023],[.139,.082,-.022],[.146,.046,-.020]]); size=[1,.985,.90,.76,.60,.46,.34,.245,.17,.10]; G=[];M=[]
    for k,(l,q) in enumerate(zip(line,size)):
        d=line[min(k+1,len(line)-1)]-line[max(k-1,0)]; d/=np.linalg.norm(d); d=d if k>1 else np.array([0,1,0.]); a=np.cross(d,[0,0,1]); a/=np.linalg.norm(a); b=np.cross(a,d); fold=.055*smooth(1,4,k)*(1-smooth(7,9,k)); c=C+l
        row=[c+a*np.sin(t)*rx*q*(1+fold*np.sin(3*t+k*1.7))+b*np.cos(t)*(rx+(rz-rx)*(1-smooth(1,6,k)))*q*(1+fold*np.cos(2*t+k*2.1)) for t in an]
        if k<3: row=[r+[0,tilt*(r[2]-C[2])*(1-k/3),0] for r in row]
        G.append(row);M.append([c]*n)
    p.grid(G,(.01,.01,.99,.60),0,True,M)
    brim=np.array([[rx*1.03*np.sin(t),0,C[2]+rz*1.03*np.cos(t)] for t in an+np.pi]); brim[:,1]=plane(brim[:,2])+.004; out=brim-C; out[:,1]=0; p.fur(brim,.024,(.01,.66,.99,.96),flat=.62,up=out,lump=.0026)
    c=C+line[-1]+[.004,-.022,0]; m=9; ball=[[c+(.029+.0022*rng.normal()*(0<k<m-1))*np.array([np.sin(np.pi*k/(m-1))*np.sin(t),np.cos(np.pi*k/(m-1)),np.sin(np.pi*k/(m-1))*np.cos(t)]) for t in np.arange(14)*2*np.pi/14] for k in range(m)]; p.grid(ball,(.01,.66,.6,.96),1,True,c)
    X,F,U,Z=p.all(); N=len(X); K=np.zeros((N,len(BONES))); K[:,IDX['Head']]=1; hide=HEAD&(skin[:,1]>plane(skin[:,2])+.012)
    # cap: the room for the hair, from the same zero as the corners. middle, tilt, half width, half length, height
    item('hats_santa',X,F,U,Z,np.tile(R0,(N,1)),np.tile([.5,.5,0],(N,1)),X-O,K,scale,hide,cap=[*(C-O).round(4).tolist(),tilt,rx,rz,.115])
    # how much of the head would look out, if it were not hidden
    s=skin[HEAD&(skin[:,1]>plane(skin[:,2]))]; print('  room between head and brim',round(float((1-np.hypot(s[:,0]/rx,(s[:,2]-C[2])/rz)).min()),3))
    h=256; a=np.zeros((h,h,3)); a[:]=three(felt(h,h)); y=int(h*.63); a[y:]=furry(h-y,h); save(a,'hats_santa')

# ------------------------------------------------------------ the beard, a thick shell that starts on the cheeks and hangs over the collar
def beard():
    pts=dense(skin,TRI[HEAD[TRI].all(1)],4); c=(0,.045); n=57; an=np.linspace(-1.42,1.42,n); b=abs(an); top=EYE[1]+np.interp(b,[0,.14,.27,.5,.9,1.2,1.42],[-.100,-.099,-.090,-.070,-.048,-.022,-.004]); low=EYE[1]+np.interp(b,[0,.3,.6,.9,1.2,1.42],[-.325,-.310,-.268,-.205,-.142,-.095]); jaw=EYE[1]-.112
    HY=np.arange(jaw,EYE[1]+.02,.008); T=np.array([reach(pts,y,an,c,.008,.10) for y in HY]); T=np.array([np.interp(np.arange(n),np.arange(n)[~np.isnan(t)],t[~np.isnan(t)]) for t in T]); T=np.array([np.convolve(np.pad(t,2,'edge'),[.1,.2,.4,.2,.1],'valid') for t in T]); R=lambda i,y:min(np.interp(y,HY,T[:,i]),np.interp(b[i],[1,1.2,1.42],[.2,.092,.082]))   # and not around the ears
    ROW=np.r_[np.linspace(0,1,17)]; G=[];phase=rng.random(3)*6
    for v in ROW:
        row=[]
        for i,t in enumerate(an):
            y=top[i]+(low[i]-top[i])*v; thick=.046*(1-.80*smooth(.7,1.42,b[i])); puff=-.003+thick*np.sin(np.pi*min(1,v*.92+.02)**.62)**.8 if v<1 else .004; r=R(i,y)+puff; lock=.0034*smooth(.12,.6,v)*(np.sin(t*15+v*3.5+phase[0])+.6*np.sin(t*27-v*5+phase[1])); under=max(0,jaw-y); r+=lock; pull=1-.34*smooth(.02,.22,under)
            row.append([np.sin(t)*r*pull,y+.007*np.sin(t*13+phase[2])*smooth(.75,1,v),c[1]+np.cos(t)*r*(1-.10*smooth(0,.2,under))])
        G.append(row)
    G=np.array(G); back=[]   # and back up behind the chin, so nobody looks into it from below
    for q in(.35,.7,1): back.append(np.stack([G[-1][:,0]*(1-.35*q),G[-1][:,1]+(jaw-.012-G[-1][:,1])*q*np.clip((jaw-G[-1][:,1])/.03,0,1),G[-1][:,2]*(1-q*.30)],1))
    p=Part(); p.grid(G,(.01,.0,.99,1),0,False,[[[0,G[k,0,1],.03]]*n for k in range(len(G))]); p.grid(np.concatenate([G[-1:],back]),(.01,.45,.99,.75),0,False,[[[0,EYE[1]-.12,.12]]*n]*4)
    for s in(1,-1):   # the moustache
        t=np.linspace(0,1,13); x=s*(.002+.066*t); y=EYE[1]-.069-.004*np.sin(t*np.pi)-.034*t**1.7+.012*smooth(.8,1,t); r=.0135*np.sin(np.pi*(t*.80+.20))**.75+.0008; Q=[];M=[]
        z=np.array([c[1]+np.sqrt(max(0,np.interp(abs(np.arctan2(xx,.12)),an[n//2:],[R(i,yy) for i in range(n//2,n)])**2-xx*xx)) for xx,yy in zip(x,y)])+.005; z=np.polyval(np.polyfit(t,z,3),t)
        for k in range(13): m=np.array([x[k],y[k],z[k]]); Q.append([m+r[k]*np.array([-.35*s*np.cos(a),np.cos(a),.82*np.sin(a)])*(1+.07*np.sin(a*4+k)) for a in np.arange(12)*np.pi/6]); M.append([m]*12)
        p.grid(np.array(Q),(.1,.35,.9,.6),0,True,M)
    X,F,U,Z=p.all(); Rf,w=hang_head(X); K=np.zeros((len(X),len(BONES))); down=.45*smooth(EYE[1]-.17,EYE[1]-.32,X[:,1]); K[:,IDX['Head']]=1-down; K[:,IDX['Neck']]=down; hs=read('hair_short')[0]['scale']; item('whiskers_santa',X,F,U,Z,Rf,w,X-at_skin(Rf,w),K,[[a,b,abs(P[a,k]-P[b,k])] for k,(a,b,_) in enumerate(hs)])
    h,wd=384,384; yy=np.arange(h)[:,None]/h; hair=noise(h,wd,1.0,22)+.8*noise(h,wd,2.6,40); wave=(np.arange(wd)[None]+4*np.sin(yy*11)+1.2*np.sin(yy*29+1)).astype(int)%wd; hair=hair[np.arange(h)[:,None],wave]; g=236+13*hair; g*=.93+.07*smooth(.0,.25,yy); al=np.clip(.5+(yy-.035)*22+.28*hair,0,1)*np.clip(.5+(.955-yy)*16+.42*hair,0,1); al[int(h*.3):int(h*.8)]=1
    save(np.dstack([three(g),al*255]),'whiskers_santa',55)
def hang_head(X):   # one frame for the whole beard, so it keeps its form: the two sides of the head and the chin
    a,b=[f(np.where(HEAD&(abs(skin[:,1]-EYE[1]+.05)<.012))[0],key=lambda i:P[i,0]) for f in(min,max)]; q=np.where(HEAD&(abs(skin[:,0])<.006)&(skin[:,1]<EYE[1]-.10)&(skin[:,1]>EYE[1]-.14))[0]; c=max(q,key=lambda i:P[i,2]); n=len(X); return np.tile([a,b,c],(n,1)),np.tile([.2,.2,.6],(n,1))

# ------------------------------------------------------------ the coat: the long sleeves, wider, with a skirt, a belt and fur
CUT=dict(cloth=(0,0,1,.70),skirt=(.01,.715,.99,.80),fur=(.01,.825,.99,.90),black=(.01,.925,.99,.945),gold=(.01,.965,.99,.985))
def coat():
    g=garment('tops_long',P); X0=g['X']; F=g['F']; y=X0[:,1]; N=normals(X0,F); arm=g['W'][:,[IDX[s+b] for s in('Left','Right') for b in('Arm','ForeArm','Hand')]].sum(1); belt=1.10; c=(0,.02)
    X=X0+N*(.013-.007*smooth(1.50,1.62,y)*(abs(X0[:,0])<.13))[:,None]; keep=(X[F][:,:,1]>belt-.05).any(1)
    p=Part(); p.add(X,F[keep],g['uv'][keep]*[1,.70]); own=len(X); body_=dense(X,F[(arm[F]<.25).all(1)]); legs=dense(garment('legs_pleat',P)['X'],garment('legs_pleat',P)['F'],3); n=64; an=np.arange(n)*2*np.pi/n; R=lambda h,k=3:ring(reach(body_,h,an,c),k)
    pt=lambda r,h:np.stack([c[0]+np.sin(an)*r,np.broadcast_to(h,(n,)),c[1]+np.cos(an)*r],1); mid=lambda h:[[c[0],h,c[1]]]*n
    r=R(belt)+.001; G=[pt(r,belt)]; hs=np.linspace(belt,.735,12)[1:]
    for h in hs: leg=ring(reach(legs,h,an,c,.022,.16),4); r=np.maximum(r+.0028,np.minimum(leg+.018,r+.022)); r=ring(r,2); t=(belt-h)/(belt-.735); G.append(pt(r+.006*t*np.sin(an*9),h))
    p.grid(G,CUT['skirt'],0,True,[mid(q[0][1]) for q in G]); hem=np.array(G[-1])+[0,.004,0]; out=hem-np.array([c[0],hem[0,1],c[1]]); p.fur(hem,.030,CUT['fur'],flat=.6,up=out); skirt=(own,p.n)
    b=R(belt,4); lo=.031; p.grid([pt(b+q,belt+h) for q,h in((-.004,lo),(.009,lo-.002),(.012,lo*.4),(.012,-lo*.4),(.010,-lo+.002),(-.004,-lo))],CUT['black'],1,True,[mid(belt)]*6)
    belts=[p.n-6*n]
    # the buckle: a square frame and its pin. all of it hangs on one point, so no belly bends it
    zb=z=c[1]+b[0]+.016; w,h,k=.046,.041,.0085
    def bar(x0,y0,x1,y1): Q=[[[x,yy,z+d] for x,yy in((x0,y0),(x1,y0),(x1,y1),(x0,y1))] for d in(-.008,.003)]; q=np.array([[x0+.002,y0+.002],[x1-.002,y0+.002],[x1-.002,y1-.002],[x0+.002,y1-.002]]); Q.append([[*v,z+.006] for v in q]); m=[(x0+x1)/2,(y0+y1)/2,z]; Q.append([[m[0],m[1],z+.006]]*4); p.grid(Q,CUT['gold'],1,True,m)
    for q in((-w,h-k,w,h),(-w,-h,w,-h+k),(-w,-h,-w+k,h),(w-k,-h,w,h),(-w,-.003,.012,.003)): bar(q[0],belt+q[1],q[2],belt+q[3])
    belts.append(p.n); buckle=np.arange(belts[0]+6*n,p.n)-own
    # fur down the front, around the neck and the hands
    front=lambda h:max(reach(body_,h,[0],c,.02,.12)[0],0)+c[1]; hh=np.linspace(1.575,belt+.02,20); z=np.array([front(h) for h in hh]); z=np.convolve(np.pad(z,2,'edge'),[.1,.2,.4,.2,.1],'valid'); p.fur(np.stack([0*hh,hh,z+.003],1),.034,CUT['fur'],False,.42,[[0,.0,1]]*20)
    strip=p.n; p.fur([[0,q[0][1],q[0][2]+.010] for q in G[1:]],.034,CUT['fur'],False,.42,[[0,0,1]]*(len(G)-1)); strip=(strip,p.n)
    e=np.sort(F[:,[0,1,1,2,2,0]].reshape(-1,2),1); u,k=np.unique(e,axis=0,return_counts=True); rim=np.unique(u[k==1]); neck=rim[(X[rim,1]>1.54)&(abs(X[rim,0])<.13)]; m=X[neck].mean(0); a=np.arctan2(X[neck,0],X[neck,2]-m[2]); o=np.argsort(a); t=np.arange(36)*2*np.pi/36; f=lambda v:ring(np.interp(t,a[o]%(2*np.pi),v[o],period=2*np.pi),3); rr,yy=f(np.hypot(X[neck,0],X[neck,2]-m[2])),f(X[neck,1])
    line=np.stack([np.sin(t)*(rr+.012),yy-.002,m[2]+np.cos(t)*(rr+.012)],1); p.fur(line,.031,CUT['fur'],flat=.8,up=line-[0,0,m[2]]-np.stack([0*t,line[:,1],0*t],1)+[0,.0,0])
    for s in('Left','Right'):
        d=J[s+'Hand']-J[s+'ForeArm']; d/=np.linalg.norm(d); q=rim[(np.sign(X[rim,0])==np.sign(J[s+'Hand'][0]))&(abs(X[rim,0])>.35)]; m=X[q].mean(0)-d*.012; a=np.cross(d,[0,0,1]); a/=np.linalg.norm(a); b=np.cross(d,a); v=X[q]-m; r1=np.hypot(v@a,v@b).max(); t=np.arange(20)*2*np.pi/20; C=np.array([m+(a*np.cos(x)+b*np.sin(x))*(r1-.001) for x in t]); p.fur(C,.027,CUT['fur'],flat=.62,up=C-m)
    X1,F1,U1,Z1=p.all(); Rn,wn=hang(X1[own:]); mid_=buckle[np.argmin(abs(X1[own:][buckle]-[0,belt,zb]).sum(1))]; Rn[buckle]=Rn[mid_]; wn[buckle]=wn[mid_]
    # between the legs there is no skin to hang on. so the front hangs between the fronts of both thighs
    for i in range(skirt[1]-own):
        x,y_,z_=X1[own+i]
        if z_<.05 or abs(x)>.1 or y_>.99: continue
        two=[max(np.where((abs(skin[:,1]-y_)<.03)&(abs(skin[:,0]-sg*.1)<.03)&TORSO)[0],key=lambda j:skin[j,2]) for sg in(1,-1)]; a=np.clip((x-skin[two[1],0])/(skin[two[0],0]-skin[two[1],0]),0,1); Rn[i]=[two[0],two[1],two[0]]; wn[i]=[a,1-a,0]
    q=np.arange(*strip)-own; to=np.array([np.argmin(((X1[skirt[0]:skirt[0]+n*len(G)]-v)**2).sum(1)) for v in X1[own:][q]]); Rn[q]=Rn[to]; wn[q]=wn[to]   # the fur on the skirt goes where the skirt goes
    K=np.concatenate([g['W'],(W[Rn]*wn[...,None]).sum(1)]); no=np.arange(len(X1))>=own; high=no&(X1[:,1]>1.5)&(abs(X1[:,0])<.16); K[high,IDX['Spine2']]+=K[high,IDX['Head']]+.6*K[high,IDX['Neck']]; K[high,IDX['Neck']]*=.4; K[high,IDX['Head']]=0
    # the belt stays with the hips. the skirt turns with the legs under it, at each height as much as they do
    LEG=[IDX['LeftUpLeg'],IDX['RightUpLeg']]; i=np.arange(belts[0],belts[1]); K[i,IDX['Hips']]+=K[i][:,LEG].sum(1); K[np.ix_(i,LEG)]=0
    i=np.r_[np.arange(*skirt),np.arange(*strip)]; th=TORSO&(abs(skin[:,2]-.02)<.2)&(skin[:,2]>.05); hh=np.linspace(.70,belt,14); lw=np.array([W[th&(abs(skin[:,1]-h)<.03)][:,LEG].sum(1).mean() for h in hh]); t=np.interp(X1[i,1],hh,np.minimum.accumulate(lw)); t*=1-smooth(belt-.05,belt-.005,X1[i,1]); side=smooth(-.10,.10,X1[i,0]); K[i]=0; K[i,IDX['Hips']]=1-t; K[i,LEG[0]]=t*side; K[i,LEG[1]]=t*(1-side)
    item('tops_santa',X1,F1,U1,Z1,np.concatenate([g['R'],Rn]),np.concatenate([g['w'],wn]),np.concatenate([g['off']+(X-X0)/g['s'],(X1[own:]-at_skin(Rn,wn))/g['s']]),K,g['scale'],g['hide'])
    h,wd=640,480; A=three(felt(h,wd)); v=lambda q:int(q*h); cloth=np.asarray(Image.open(f'{OUT}/tops_long.avif').convert('L').resize((wd,v(.70)))); A[:v(.70)]*=(blur(cloth,5)/cloth.mean())[...,None]; q=slice(v(.705),v(.81)); A[q]*=(1-.10*np.clip(np.sin(np.arange(wd)/wd*2*np.pi*9),0,1)**2)[None,:,None]; A[v(.812):v(.912)]=furry(v(.912)-v(.812),wd); A[v(.912):v(.955)]=[27,25,24]; A[v(.955):]=[176,136,52]; save(A,'tops_santa')

# ------------------------------------------------------------ the trousers end in the boots
def trousers():
    g=garment('legs_pleat',P); X=g['X'].copy(); y=X[:,1]
    for s in(1,-1):
        mine=np.sign(X[:,0])==s; leg=skin[(np.sign(skin[:,0])==s)]
        for i in np.where(mine&(y<.52))[0]: q=leg[abs(leg[:,1]-y[i])<.03]; m=(q.max(0)+q.min(0))/2; d=X[i]-m; d[1]=0; l=np.hypot(*d[[0,2]]); a=np.arctan2(q[:,0]-m[0],q[:,2]-m[2])-np.arctan2(d[0],d[2]); near=abs(np.angle(np.exp(1j*a)))<.35; r=np.hypot(q[:,0]-m[0],q[:,2]-m[2])[near].max(initial=.03)+.007; X[i]+=d/l*(min(l,r)-l)*smooth(.52,.42,y[i])
    f=(y[g['F']]>.36).any(1); X[:,1]=np.maximum(X[:,1],.36); item('legs_santa',X,g['F'][f],g['uv'][f],np.zeros(f.sum(),int),g['R'],g['w'],g['off']+(X-g['X'])/g['s'],g['W'],g['scale'],g['hide']&(skin[:,1]>.45))
    im=Image.open(f'{OUT}/legs_pleat.avif').convert('L'); im=im.crop((0,im.height//2,im.width,im.height)).resize((360,256),Image.LANCZOS); a=np.clip(blur(im,2),188,215); save(three(a*(felt(256,360)/200)),'legs_santa')

# ------------------------------------------------------------ the boots: the black shoes with a shaft and fur
def boots():
    g=garment('shoes_s3',P); p=Part(); p.add(g['X'],g['F'],g['uv']*[1,.55]); own=len(g['X']); leg=np.concatenate([dense(skin,TRI[(skin[TRI][:,:,1]<.6).all(1)],3),dense(g['X'],g['F'],3)]); n=28; an=np.arange(n)*2*np.pi/n
    for s in(1,-1):
        q=leg[np.sign(leg[:,0])==s]; G=[];M=[]
        for h in np.linspace(.40,.10,11): sk=skin[(np.sign(skin[:,0])==s)&(abs(skin[:,1]-max(h,.17))<.03)]; m=(sk.max(0)+sk.min(0))/2; r=ring(reach(q,h,an,(m[0],m[2]),.02,.3),3); r=np.minimum(r,.085)+np.interp(h,[.10,.17,.28,.40],[-.006,.009,.012,.018]); G.append(np.stack([m[0]+np.sin(an)*r,np.full(n,h),m[2]+np.cos(an)*r],1)); M.append([[m[0],h,m[2]]]*n)
        G=np.array(G); G[1:-1]=(G[:-2]+2*G[1:-1]+G[2:])/4; p.grid(G,(.01,.58,.99,.78),0,True,M); C=G[0]-[0,.006,0]; p.fur(C,.026,(.01,.84,.99,.98),flat=.62,up=C-np.array(M[0]))
    X,F,U,Z=p.all(); Rn,wn=hang(X[own:]); item('shoes_santa',X,F,U,Z,np.concatenate([g['R'],Rn]),np.concatenate([g['w'],wn]),np.concatenate([g['off'],(X[own:]-at_skin(Rn,wn))/g['s']]),np.concatenate([g['W'],(W[Rn]*wn[...,None]).sum(1)]),g['scale'],g['hide'],tall=.33)
    h,wd=360,200; A=three(200+5*noise(h,wd,2,2)); im=Image.open(f'{OUT}/shoes_s3.avif').convert('L'); im=im.crop((0,im.height//2,im.width,im.height)).resize((wd,int(h*.55)),Image.LANCZOS); A[:int(h*.55)]=three(150+.22*np.asarray(im,float)); y=int(h*.81); A[y:]=furry(h-y,wd); save(A,'shoes_santa')

# ------------------------------------------------------------ the man himself
def man():
    Q=P.copy(); S=.965; mid=np.array([0,0,.03]); d=Q-mid; r=np.hypot(d[:,0],d[:,2]); face=np.clip(d[:,2]/np.maximum(r,1e-6),0,1); a=.105*np.exp(-((Q[:,1]-1.15)/np.where(Q[:,1]>1.15,.19,.135))**2)*(.22+.78*face)*smooth(.36,.27,abs(Q[:,0])); Q[:,[0,2]]+=d[:,[0,2]]/np.maximum(r,1e-6)[:,None]*a[:,None]; Q*=S
    raw(f'body_{NUMBER}',dict(kind='body',joints=(np.array(H['joints'])*S).round(4).tolist(),height=round(H['height']*S,3),skin=H['skin']),pos_f=Q)
    # white eyebrows and red cheeks. for every pixel of the face its place on the head
    im=np.asarray(Image.open(f'{OUT}/body_{FROM}.avif').convert('RGBA'),float).copy(); n=im.shape[0]; pos=np.full((n,n,3),9.); f=HEAD[TRI].all(1)&(skin[TRI][:,:,2].mean(1)>.06)
    for t,v in zip(TUV[f]*n-.5,skin[TRI[f]]-EYE):
        x0,y0=np.maximum(np.floor(t.min(0)).astype(int),0); x1,y1=np.minimum(np.ceil(t.max(0)).astype(int)+1,n); x,y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); D=(t[1,1]-t[2,1])*(t[0,0]-t[2,0])+(t[2,0]-t[1,0])*(t[0,1]-t[2,1])
        if abs(D)<1e-9 or not x.size: continue
        l=((t[1,1]-t[2,1])*(x-t[2,0])+(t[2,0]-t[1,0])*(y-t[2,1]))/D; m=((t[2,1]-t[0,1])*(x-t[2,0])+(t[0,0]-t[2,0])*(y-t[2,1]))/D; k=(l>-.02)&(m>-.02)&(l+m<1.02); pos[y[k],x[k]]=l[k][:,None]*v[0]+m[k][:,None]*v[1]+(1-l-m)[k][:,None]*v[2]
    x,y=abs(pos[...,0]),pos[...,1]; lum=im[...,:3].mean(-1); hairs=np.clip((blur(lum,18)+2-lum)/12,0,1)*smooth(.010,.016,x)*smooth(.064,.056,x)*smooth(.007,.012,y)*smooth(.045,.036,y); im[...,:3]+=(np.array([232,228,221.])-im[...,:3])*hairs[...,None]*.9
    red=.34*np.exp(-((x-.048)**2+(y+.040)**2)/.020**2)+.26*np.exp(-(x**2+(y+.038)**2)/.014**2); im[...,:3]+=(np.array([206,92,78.])-im[...,:3])*red[...,None]; save(im,f'body_{NUMBER}',62); print('body',NUMBER)

hat(); beard(); coat(); trousers(); boots(); man(); subprocess.run(['node','humans.mjs','add'],check=True)
