# The cats: shapes, moves and coats. Run: v/bin/python -I cats.py <folder with kitten.glb slim.glb fold.glb>, then node cats.mjs
# Writes out/cats/<kind>.raw and cats/<coat>.avif. cats.mjs packs the shapes into cats/<kind>.bin. You only need both to change a cat. See ../CREDITS.md for the models.
# A cat stands on y 0 and looks along +z. All bones start unturned in the pose of the first frame, so a turn always means "away from standing".
# The recordings hold standing, sitting, washing and playing, but no steps. walk() makes those: it moves the feet and works out the legs from there.
import sys,os,json,struct,io,math,numpy as np
from PIL import Image
SRC=sys.argv[-1]; HERE=os.path.dirname(os.path.abspath(__file__)); os.makedirs(HERE+'/out/cats',exist_ok=True); os.makedirs(HERE+'/cats',exist_ok=True)
FPS=15
# ------------------------------------------------------------ reading a file
def read(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=np.dtype({5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']]); w={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride',0) or t.itemsize*w
        return np.stack([np.frombuffer(B,t,a['count'],o+k*t.itemsize) if s==0 else np.ndarray((a['count'],),t,B,o+k*t.itemsize,(s,)) for k in range(w)],1).copy()
    return j,B,acc
def quat(q):   # turning matrices out of x y z w
    x,y,z,w=np.moveaxis(q/np.linalg.norm(q,axis=-1,keepdims=True),-1,0); return np.stack([1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w),2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w),2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)],-1).reshape(q.shape[:-1]+(3,3))
def toquat(R):
    K=np.empty(R.shape[:-2]+(4,4)); m=lambda i,k:R[...,i,k]
    K[...,0,0]=m(0,0)-m(1,1)-m(2,2); K[...,1,1]=m(1,1)-m(0,0)-m(2,2); K[...,2,2]=m(2,2)-m(0,0)-m(1,1); K[...,3,3]=m(0,0)+m(1,1)+m(2,2)
    for a,b,v in ((0,1,m(0,1)+m(1,0)),(0,2,m(0,2)+m(2,0)),(1,2,m(1,2)+m(2,1)),(0,3,m(2,1)-m(1,2)),(1,3,m(0,2)-m(2,0)),(2,3,m(1,0)-m(0,1))): K[...,a,b]=K[...,b,a]=v
    q=np.linalg.eigh(K)[1][...,:,3]; return q*np.where(q[...,3:]<0,-1,1)
def cat(f):
    j,B,acc=read(f); N=j['nodes']; up={c:i for i,x in enumerate(N) for c in x.get('children',[])}; node=next(x for x in N if 'skin' in x); s=j['skins'][node['skin']]; p=j['meshes'][node['mesh']]['primitives'][0]; A=p['attributes']; J=s['joints']
    an=j['animations'][0]; end=max(j['accessors'][x['input']]['max'][0] for x in an['samplers']); F=int(round(end*FPS)); T=np.arange(F)*end/F
    tr={}
    for c in an['channels']:
        x=an['samplers'][c['sampler']]; t,v=acc(x['input'])[:,0],acc(x['output']).astype(float)
        if c['target']['path']=='rotation':
            for i in range(1,len(v)):
                if v[i]@v[i-1]<0: v[i]*=-1
        tr[c['target']['node'],c['target']['path']]=np.stack([np.interp(T,t,v[:,k]) for k in range(v.shape[1])],1)
    memo={}
    def world(i):
        if i in memo: return memo[i]
        x=N[i]; M=np.tile(np.eye(4),(F,1,1))
        if 'matrix' in x and not any((i,k) in tr for k in('rotation','translation','scale')): M[:]=np.array(x['matrix']).reshape(4,4).T
        else:
            g=lambda k,d:tr.get((i,k),np.tile(np.array(x.get(k,d),float),(F,1)))
            M[:,:3,:3]=quat(g('rotation',[0,0,0,1]))*g('scale',[1,1,1])[:,None,:]; M[:,:3,3]=g('translation',[0,0,0])
        memo[i]=world(up[i])@M if i in up else M; return memo[i]
    ib=acc(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1).astype(float); W=np.stack([world(i) for i in J],1); S=W@ib   # frame, bone
    P=acc(A['POSITION']).astype(float); nn=acc(A['NORMAL']).astype(float); jn=acc(A['JOINTS_0']).astype(int); w=acc(A['WEIGHTS_0']).astype(float); w/=w.sum(1,keepdims=True)
    M=np.einsum('vk,vkab->vab',w,S[0][jn]); pos=np.einsum('vab,vb->va',M[:,:3,:3],P)+M[:,:3,3]; nor=np.einsum('vab,vb->va',M[:,:3,:3],nn); nor/=np.linalg.norm(nor,axis=1,keepdims=True)
    D=S@np.linalg.inv(S[0]); size=np.cbrt(np.linalg.det(D[...,:3,:3])); R=D[...,:3,:3]/size[...,None,None]; at=W[0][:,:3,3]; now=np.einsum('fjab,jb->fja',D[...,:3,:3],at)+D[...,:3,3]
    names=[N[i]['name'].rsplit('_',1)[0] for i in J]; par=[J.index(up[i]) if up.get(i) in J else -1 for i in J]
    deep=lambda i:0 if par[i]<0 else 1+deep(par[i]); O=sorted(range(len(J)),key=deep); to=np.argsort(O); names=[names[i] for i in O]; par=[int(to[par[i]]) if par[i]>=0 else -1 for i in O]; R,at,now,jn=R[:,O],at[O],now[:,O],to[jn]   # parents first
    img=j['images'][j['textures'][j['materials'][p['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]; v=j['bufferViews'][img['bufferView']]; pic=Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB')
    print(os.path.basename(f),'corners',len(pos),'frames',F,'bones',len(J),'size changes by',round(float(abs(size-1).max()),3),'box',pos.min(0).round(3),pos.max(0).round(3))
    return dict(pos=pos,nor=nor,uv=acc(A['TEXCOORD_0']).astype(float),idx=acc(p['indices'])[:,0].astype('u4'),jn=jn,w=w,names=names,par=par,R=R,at=at,now=now,pic=pic)
# turns and places of each bone as its parent sees them. bones that never move join their parent
def prune(c,keep):
    n=len(c['names']); R,now,par=c['R'],c['now'],c['par']; inv=lambda i:np.swapaxes(R[:,i],1,2)
    lr=np.empty_like(R); lt=np.empty_like(now)
    for i in range(n):
        p=par[i]; lr[:,i]=R[:,i] if p<0 else inv(p)@R[:,i]; lt[:,i]=now[:,i] if p<0 else np.einsum('fab,fb->fa',inv(p),now[:,i]-now[:,p])
    rest=np.array([c['at'][i]-(c['at'][par[i]] if par[i]>=0 else 0) for i in range(n)]); turn=np.degrees(np.arccos(np.clip((np.trace(lr,axis1=2,axis2=3)-1)/2,-1,1))).max(0); slide=np.linalg.norm(lt-rest,axis=2).max(0)
    to=list(range(n)); used=np.bincount(c['jn'].ravel(),c['w'].ravel(),n)>0
    for i in range(n):
        if par[i]>=0 and c['names'][i] not in keep and turn[i]<1.2 and slide[i]<.0008: to[i]=to[par[i]]
    left=[i for i in range(n) if to[i]==i]
    while True:   # a bone at the end that holds no skin
        kids={par[i] for i in left}; dead=[i for i in left if i not in kids and not used[[k for k in range(n) if to[k]==i]].any() and c['names'][i] not in keep]
        if not dead: break
        left=[i for i in left if i not in dead]
    at={b:k for k,b in enumerate(left)}
    def home(i): 
        while i>=0 and to[i] not in at: i=par[to[i]]
        return at[to[i]] if i>=0 else -1
    # after joining, count the turns against the new parent
    up=[home(par[i]) if par[i]>=0 else -1 for i in left]; R2,now2=R[:,left],now[:,left]; q=[];t=[]
    for k,p in enumerate(up): q.append(R2[:,k] if p<0 else np.swapaxes(R2[:,p],1,2)@R2[:,k]); t.append(now2[:,k] if p<0 else np.einsum('fab,fb->fa',np.swapaxes(R2[:,p],1,2),now2[:,k]-now2[:,p]))
    c.update(names=[c['names'][i] for i in left],par=up,at=c['at'][left],jn=np.vectorize(home)(c['jn']),q=toquat(np.stack(q,1)),t=np.stack(t,1)); print('  bones left',len(left))
# ------------------------------------------------------------ steps
RIG={'kitten':dict(root='PelvisSkinJnt',spine=['Spine1SkinJnt','Spine2SkinJnt','Spine3SkinJnt','Spine4SkinJnt'],neck=['NeckSkinJnt'],head='HeadSkinJnt',tail=[f'Tail{i}SkinJnt' for i in range(1,9)],eyes=['LeftEyeSkinJnt','RightEyeSkinJnt'],
      fore=[[s+n+'SkinJnt' for n in('Clavicle','Shoulder','Elbow','Wrist','Hand1','Hand2')] for s in('Left','Right')],hind=[[s+n+'SkinJnt' for n in('Hip','Knee','Ankle','Toe1','Toe2')] for s in('Left','Right')])}
long=lambda tail,neck:dict(root='Root_M',spine=['Spine1_M','Spine2_M','Spine3_M','Chest_M'],neck=neck,head='Head_M',tail=tail,eyes=['Eye_L','Eye_R'],fore=[[n+s for n in('Scapula','Shoulder','Elbow','Wrist','Fingers1','MiddleFinger1')] for s in('_L','_R')],hind=[[n+s for n in('Hip','Knee','Ankle','Toes1','MiddleToe1')] for s in('_L','_R')])
RIG['slim']=long(['Tail0_M']+[f'Tail{i}_M' for i in range(12,18)],['Neck_M','Neck1_M','Neck2_M']); RIG['fold']=long([f'Tail{i}_M' for i in range(6)],['Neck_M','Neck1_M','Neck2_M'])
rx=lambda a:np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]); ry=lambda a:np.array([[math.cos(a),0,math.sin(a)],[0,1,0],[-math.sin(a),0,math.cos(a)]]); rz=lambda a:np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]])
ang=lambda v:math.atan2(v[2],v[1]); wrap=lambda a:(a+math.pi)%(2*math.pi)-math.pi; deg=math.radians
def curve(keys,u):   # a closed soft line through (when, value)
    k=[(a-1,v) for a,v in keys]+list(keys)+[(a+1,v) for a,v in keys]; i=next(i for i in range(len(k)-1) if k[i][0]<=u<k[i+1][0]); (a,p),(b,q)=k[i],k[i+1]; m0=(q-k[i-1][1])/(b-k[i-1][0]); m1=(k[i+2][1]-p)/(k[i+2][0]-a); h=b-a; s=(u-a)/h
    return p*(2*s**3-3*s*s+1)+m0*h*(s**3-2*s*s+s)+q*(3*s*s-2*s**3)+m1*h*(s**3-s*s)
def steps(c,rig,g,n=24):
    """one round of steps in n pictures. a leg is worked out from the paw up, seen from the side: where the paw is, how the long foot stands on it, then hip and knee"""
    ix={b:i for i,b in enumerate(c['names'])}; at,par=c['at'],c['par']; Q=[];TR=[]; miss=0
    for f in range(n):
        t=f/n; D={}; root=ix[rig['root']]; w=2*math.pi*t; move=np.array([0,g['down']+g['bob']*math.cos(2*w+g['late']),0])
        D[root]=ry(g['yaw']*math.sin(w))@rz(g['roll']*math.sin(w+.6))@rx(g['pitch'])
        for k,b in enumerate(rig['spine']): D[ix[b]]=ry(g['yaw']*math.sin(w)*(.5-.5*k))@rz(g['roll']*math.sin(w+.6)*(1-.6*k))@rx(g['pitch'])
        for k,b in enumerate(rig['neck']): D[ix[b]]=rx(g['neck']+g['nod']*math.cos(2*w))
        D[ix[rig['head']]]=rx(g['head']+g['nod']*.4*math.cos(2*w))
        for k,b in enumerate(rig['tail']): s=(k+1)/len(rig['tail']); D[ix[b]]=ry(g['wag']*s*math.sin(w-1.6*s))@rx(g['tail']*min(1,s*2.2)+.05*s*math.sin(2*w-2*s))
        pos=np.zeros_like(at); full=[None]*len(at)
        def place(i):
            p=par[i]; full[i]=D.get(i,full[p] if p>=0 else np.eye(3)); pos[i]=at[i]+move if i==root or p<0 else pos[p]+full[p]@(at[i]-at[p])
        for i in range(len(at)): place(i)
        for legs,hind in((rig['hind'],True),(rig['fore'],False)):
            for side,L in enumerate(legs):
                L=[ix[b] for b in L if b in ix]
                if not hind: blade,L=L[0],L[1:]
                a,b,k,toe=L[:4]; tip=L[4] if len(L)>4 else None; u=(t+g['hind' if hind else 'fore'][side])%1; du=g['duty']; reach=g['stride']*du
                if u<du: z=reach*(.5-u/du); y=0
                else: s=(u-du)/(1-du); e=s*s*(3-2*s); z=reach*(e-.5); y=g['lift'][0 if hind else 1]*math.sin(math.pi*s**.85)**1.3
                goal=np.array([0,at[toe][1]+y,at[a][2]+g['set'][0 if hind else 1]+z])
                if hind: foot=curve([(0,-40),(du*.5,-30),(du*.93,8),(du+(1-du)*.35,28),(du+(1-du)*.8,-28)],u)
                else:
                    foot=curve([(0,-14),(du*.5,2),(du*.95,30),(du+(1-du)*.35,72),(du+(1-du)*.8,8)],u); full[blade]=rx(g['blade']*-z/reach*2)@full[par[blade]]; D[blade]=full[blade]; pos[a]=pos[blade]+full[blade]@(at[a]-at[blade])
                l3=math.hypot(*(at[k]-at[toe])[1:]); l1=math.hypot(*(at[b]-at[a])[1:]); l2=math.hypot(*(at[k]-at[b])[1:]); far=(l1+l2)*.985
                def hocks(turn): h=goal+np.array([0,math.cos(deg(turn))*l3,math.sin(deg(turn))*l3]); d=h-pos[a]; return d,math.hypot(d[1],d[2])
                foot=min((foot+x for x in np.arange(-40,40.1,.5)),key=lambda v:(max(0,hocks(v)[1]-far)*4e3+abs(v-foot))); d,r=hocks(foot); foot=deg(foot)   # when the leg is too short, the heel comes up
                miss=max(miss,r-far); r=min(r,far)
                bend=math.acos(max(-1,min(1,(l1*l1+r*r-l2*l2)/(2*l1*r)))); dirn=ang(d)+(-bend if hind else bend)   # the knee points forward, the elbow back
                pa=pos[a][1:]; kn=pa+l1*np.array([math.cos(dirn),math.sin(dirn)]); hk=pa+r*np.array([math.cos(ang(d)),math.sin(ang(d))]); down=ang(np.r_[0,hk-kn])
                D[a]=rx(wrap(dirn-ang(at[b]-at[a]))); D[b]=rx(wrap(down-ang(at[k]-at[b]))); D[k]=rx(wrap(foot+math.pi-ang(at[toe]-at[k])))
                if u<du*.8: flat=0
                elif u<du: flat=(u-du*.8)/(du*.2)*.5
                else: s=(u-du)/(1-du); flat=.5+.6*math.sin(math.pi*min(1,s*1.1)) if s<.5 else max(0,(1-s)*2.1)
                D[toe]=rx(flat*.9)
        for i in range(len(at)): p=par[i]; full[i]=D.get(i,full[p] if p>=0 else np.eye(3))
        Q.append(toquat(np.stack([full[i] if par[i]<0 else full[par[i]].T@full[i] for i in range(len(at))]))); TR.append(move)
    if miss>.004: print('   a leg is',round(miss*1000),'mm too short')
    return np.stack(Q),np.stack(TR)
def dance(c,rig,g,beats=8,per=10):
    """eight beats on the hind legs for disco mode. the paws stay where they are, the hips sway and the body bounces. first the front paws take turns, then both wave from side to side"""
    ix={b:i for i,b in enumerate(c['names'])}; at,par=c['at'],c['par']; root=ix[rig['root']]; Q=[];TR=[]; miss=0; pi=math.pi; soft=lambda x:(lambda t:t*t*(3-2*t))(min(1,max(0,x)))
    for f in range(beats*per):
        b=f/per; wave=soft((b-3.6)/.8)*(1-soft((b-7.4)/.6)); D={}; hop=math.cos(2*pi*b); side=math.sin(pi*b); up=-g['up']; full=[None]*len(at); pos=np.zeros_like(at)
        move=np.array([g['sway']*side,g['down']+g['bob']*hop,g['back']]); body=lambda k:ry(.10*side*(1-k))@rz(.13*side*(1-1.7*k))@rx(up*(g['hips']+(1-g['hips'])*min(1,k*1.4))+.03*hop)
        D[root]=body(0); n=len(rig['spine'])
        for k,x in enumerate(rig['spine']): D[ix[x]]=body((k+1)/n)
        n=len(rig['neck'])
        for k,x in enumerate(rig['neck']): D[ix[x]]=ry(.10*side)@rz(-.10*side)@rx(up*.45*(1-(k+1)/(n+1))-.05*hop)
        D[ix[rig['head']]]=ry(.12*side)@rz(-.17*side)@rx(-.06-.10*hop)
        n=len(rig['tail'])
        for k,x in enumerate(rig['tail']): s=(k+1)/n; D[ix[x]]=ry(.55*s*math.sin(pi*b-1.8*s))@rx(g['tail']*min(1,s*2.2))
        def place(i):
            p=par[i]; full[i]=D.get(i,full[p] if p>=0 else np.eye(3)); pos[i]=at[i]+move if i==root or p<0 else pos[p]+full[p]@(at[i]-at[p])
        for i in range(len(at)): place(i)
        for legs,hind in((rig['hind'],True),(rig['fore'],False)):
            for q,L in enumerate(legs):
                L=[ix[x] for x in L if x in ix]
                if hind:
                    a,k,h,toe=L[:4]; goal=np.array([at[toe][0]*g['wide'],at[toe][1],at[a][2]+g['set']]); l1,l2,l3=(math.hypot(*(at[y]-at[x])[1:]) for x,y in((a,k),(k,h),(h,toe))); far=(l1+l2)*.985
                    roll=math.atan2(goal[0]-pos[a][0]-(at[toe]-at[a])[0],pos[a][1]-goal[1]); tall=(pos[a][1]-goal[1])/math.cos(roll); foot=deg(g['foot'])
                    d=np.array([-tall+math.cos(foot)*l3,goal[2]-pos[a][2]+math.sin(foot)*l3]); r=math.hypot(*d); miss=max(miss,r-far); r=min(r,far); bend=math.acos(max(-1,min(1,(l1*l1+r*r-l2*l2)/(2*l1*r)))); t=math.atan2(d[1],d[0]); dirn=t-bend
                    kn=l1*np.array([math.cos(dirn),math.sin(dirn)]); hk=r*np.array([math.cos(t),math.sin(t)]); down=math.atan2(*(hk-kn)[::-1]); R=rz(roll)
                    D[a]=R@rx(wrap(dirn-ang(at[k]-at[a]))); D[k]=R@rx(wrap(down-ang(at[h]-at[k]))); D[h]=R@rx(wrap(foot+pi-ang(at[toe]-at[h]))); D[toe]=np.eye(3)
                else:
                    blade,a,k,h=L[:4]; out=1 if at[a][0]>0 else -1; turn=.5+.5*math.cos(pi*b+(0 if q else pi)); lift=(1-wave)*turn+wave*(.80+.2*side*out); chest=full[blade]; swing=wave*.55*side
                    D[blade]=chest@rx(-.25*lift); D[a]=rz(swing+out*.10)@chest@rx(g['arm'][0]+(g['arm'][1]-g['arm'][0])*lift); D[k]=rz(swing*1.4+out*.06)@chest@rx(g['fold'][0]+(g['fold'][1]-g['fold'][0])*lift); D[h]=rz(swing*1.2)@chest@rx(g['paw'][0]+(g['paw'][1]-g['paw'][0])*lift)
        for i in range(len(at)): p=par[i]; full[i]=D.get(i,full[p] if p>=0 else np.eye(3))
        Q.append(toquat(np.stack([full[i] if par[i]<0 else full[par[i]].T@full[i] for i in range(len(at))]))); TR.append(move)
    if miss>.002: print('   a dancing leg is',round(miss*1000),'mm too short')
    return np.stack(Q),np.stack(TR)
def purr(c,rig,g,n=36):
    """one stroke of a hand from the head to the tail, for a cat that stands. it pushes the head up into the hand, the back follows the hand, and at the end the hips come up. the front paws knead a little"""
    ix={b:i for i,b in enumerate(c['names'])}; at,par=c['at'],c['par']; root=ix[rig['root']]; Q=[];TR=[]; miss=0; pi=math.pi; hill=lambda t,m,w:math.exp(-((((t-m+.5)%1)-.5)/w)**2)
    for f in range(n):
        t=f/n; D={}; full=[None]*len(at); pos=np.zeros_like(at); face,back,rump=hill(t,.07,.13),hill(t,.33,.13),hill(t,.58,.12); w=2*pi*t
        move=np.array([0,g['down']-.004*g['h']*back+.012*g['h']*rump,.006*g['h']*math.sin(w)]); lean=.05*rump-.05*face
        D[root]=ry(.03*math.sin(w))@rx(lean+.05*rump); m=len(rig['spine'])
        for k,x in enumerate(rig['spine']): s=(k+1)/m; D[ix[x]]=ry(.03*math.sin(w-s))@rx(lean+.05*rump*(1-s)-.07*face*s+.05*back*(1-2*s))
        m=len(rig['neck'])
        for k,x in enumerate(rig['neck']): s=(k+1)/m; D[ix[x]]=ry(.05*math.sin(w+1))@rz(.10*s*math.sin(w+.6))@rx(g['neck']-.20*face*s-.05*back)
        D[ix[rig['head']]]=ry(.08*math.sin(w+1))@rz(.17*math.sin(w+.6))@rx(g['head']-.36*face-.10*rump)
        m=len(rig['tail'])
        for k,x in enumerate(rig['tail']): s=(k+1)/m; D[ix[x]]=ry(.22*s*math.sin(w-2.2*s))@rx(g['tail']*min(1,s*2.4)*(1+.10*rump)+g['hook']*max(0,s-.6)*(1+.5*math.sin(w-1)))
        def place(i):
            p=par[i]; full[i]=D.get(i,full[p] if p>=0 else np.eye(3)); pos[i]=at[i]+move if i==root or p<0 else pos[p]+full[p]@(at[i]-at[p])
        for i in range(len(at)): place(i)
        for legs,hind in((rig['hind'],True),(rig['fore'],False)):
            for q,L in enumerate(legs):
                L=[ix[b] for b in L if b in ix]
                if not hind: L=L[1:]
                a,b,k,toe=L[:4]; up=0 if hind else .010*g['h']*max(0,math.sin(2*w+(0 if q else pi)))**2; goal=np.array([0,at[toe][1]+up,at[toe][2]]); l1,l2,l3=(math.hypot(*(at[y]-at[x])[1:]) for x,y in((a,b),(b,k),(k,toe))); far=(l1+l2)*.99
                def reach(v): h=goal+np.array([0,math.cos(v)*l3,math.sin(v)*l3]); d=h-pos[a]; return d,math.hypot(d[1],d[2])
                own=ang(at[k]-at[toe]); foot=min((own+deg(x) for x in np.arange(-25,25.1,.5)),key=lambda v:max(0,reach(v)[1]-far)*4e3+abs(v-own)); d,r=reach(foot); miss=max(miss,r-far); r=min(r,far)
                bend=math.acos(max(-1,min(1,(l1*l1+r*r-l2*l2)/(2*l1*r)))); dirn=ang(d)+(-bend if hind else bend); pa=pos[a][1:]; kn=pa+l1*np.array([math.cos(dirn),math.sin(dirn)]); hk=pa+r*np.array([math.cos(ang(d)),math.sin(ang(d))]); down=ang(np.r_[0,hk-kn])
                D[a]=rx(wrap(dirn-ang(at[b]-at[a]))); D[b]=rx(wrap(down-ang(at[k]-at[b]))); D[k]=rx(wrap(foot+pi-ang(at[toe]-at[k]))); D[toe]=rx(.35*up/(.010*g['h']))
        for i in range(len(at)): p=par[i]; full[i]=D.get(i,full[p] if p>=0 else np.eye(3))
        Q.append(toquat(np.stack([full[i] if par[i]<0 else full[par[i]].T@full[i] for i in range(len(at))]))); TR.append(move)
    if miss>.002: print('   a leg is',round(miss*1000),'mm too short while the cat purrs')
    return np.stack(Q),np.stack(TR)
def moves(kind,c):
    rig=RIG[kind]; h=c['at'][c['names'].index(rig['hind'][0][0])][1]/.2   # long legs take long steps
    look={'kitten':dict(neck=.10,head=.05,tail=0),'slim':dict(neck=.12,head=.05,tail=-.0),'fold':dict(neck=.10,head=.02,tail=.75)}[kind]
    walk=dict(stride=.31*h,duty=.62,hind=(0,.5),fore=(.75,.25),lift=(.028,.030),set=(-.012,-.008*h),yaw=deg(4),roll=deg(2.5),pitch=0,down=-.016*h,bob=.003,late=.8,nod=deg(1.6),blade=deg(15),wag=deg(10),**look)
    trot=dict(walk,stride=.46*h,duty=.46,hind=(0,.5),fore=(.5,0),lift=(.045,.048),bob=.008,late=2.4,yaw=deg(2.5),nod=deg(1),blade=deg(18),down=-.02*h)
    jig=dict(up=deg(86),hips=.74,sway=.020,bob=.009*h,down=-.014*h,back=.0,set=.045*h,wide=1.1,foot=-38,tail=look['tail'],arm=(.48,-.48),fold=(-.30,-1.0),paw=(.9,.1))
    glad=dict(h=h,down=dict(kitten=-.006,slim=-.006,fold=-.017)[kind]*h,neck=look['neck']*.4,head=0,tail=dict(kitten=.12,slim=1.75,fold=1.7)[kind],hook=dict(kitten=0,slim=-.5,fold=.5)[kind])
    return {**{n:(*steps(c,rig,g),g['stride']) for n,g in(('walk',walk),('trot',trot))},'dance':(*dance(c,rig,jig),0),'purr':(*purr(c,rig,glad),0)}
# ------------------------------------------------------------ coats
def coats(kind,im):
    a=np.asarray(im,'f4')/255; hi,lo=a.max(2),a.min(2); sat=(hi-lo)/np.maximum(hi,.02); lum=a@np.array([.3,.59,.11],'f4'); out={}; H=im.height; mix=lambda x,y,m:x*(1-m[...,None])+y*m[...,None]; step=lambda p,q,v:(lambda t:t*t*(3-2*t))(np.clip((v-p)/(q-p),0,1))
    yy,xx=np.mgrid[0:H,0:im.width]/H; box=lambda x0,y0,x1,y1:(xx>=x0)&(xx<=x1)&(yy>=y0)&(yy<=y1)
    ramp=lambda l,stops:np.stack([np.interp(l,[s[0] for s in stops],[s[1][k] for s in stops]) for k in range(3)],2).astype('f4')
    if kind=='kitten':
        # only the ginger hair changes: orange, not pink, and not the eye
        hue=(a[...,1]-a[...,2])/np.maximum(hi-lo,.02); gin=step(.22,.42,sat)*step(.30,.48,hue)*(a[...,0]>a[...,1]); gin[box(.70,.74,.87,.93)]=0; out['ginger']=a
        warm=step(.10,.24,hue)*step(.05,.16,sat)*(1-gin); warm[box(.70,.74,.87,.93)]=0; b=mix(a,np.repeat(lum[...,None],3,2)*np.array([1,.985,.96],'f4'),warm*.85)   # no ginger seam where the white begins
        out['tabby']=mix(b,ramp(lum,[(0,(.03,.03,.03)),(.38,(.10,.095,.09)),(.52,(.25,.235,.22)),(.66,(.47,.45,.42)),(.85,(.72,.70,.67))]),gin)
        dark=box(0,.6,1,.80)&(lum<.8)&(hue>.1); t=gin.copy(); t[dark]=1; out['tuxedo']=mix(b,ramp(lum,[(0,(.01,.01,.01)),(.5,(.035,.034,.036)),(.7,(.085,.083,.085)),(.9,(.2,.2,.2))]),gin)
    if kind=='slim':
        fur=(1-step(.30,.45,sat))*step(.0,.05,lum); fur[box(0,0,.22,.36)&(lum>.4)]=0; fur*=1-step(.06,.14,a[...,0]-a[...,1]); fur[box(.31,.88,.47,1)&(lum>.25)]=0; out['black']=a*.8
        out['blue']=mix(a,ramp(lum,[(0,(.05,.055,.065)),(.15,(.22,.24,.275)),(.26,(.38,.41,.455)),(.45,(.60,.63,.67)),(.7,(.75,.77,.8))]),fur)
    if kind=='fold':
        fur=(1-step(.22,.36,sat))*step(.10,.2,lum); fur[box(.68,0,.86,.25)]=0; out['silver']=a
        out['cream']=mix(a,ramp(lum,[(0,(.16,.07,.03)),(.25,(.50,.27,.12)),(.45,(.76,.50,.28)),(.62,(.90,.70,.48)),(.85,(.97,.90,.80))]),fur)
    for n,x in out.items(): Image.fromarray((np.clip(x,0,1)*255+.5).astype('u1')).save(f'{HERE}/cats/{n}.avif',quality=62,speed=3)
    return list(out)
for kind in('kitten','slim','fold'):
    c=cat(f'{SRC}/{kind}.glb'); rig=RIG[kind]; prune(c,{rig['root'],rig['head'],*rig['spine'],*rig['neck'],*rig['tail'],*(b for l in rig['fore']+rig['hind'] for b in l)})
    m=moves(kind,c); names=c['names']; eyes=[names.index(b) for b in rig['eyes'] if b in names]; wet=(c['w']*np.isin(c['jn'],eyes)).sum(1)>.5
    arr=[('pos',c['pos'],'<f4'),('nor',c['nor'],'<f4'),('uv',c['uv'],'<f4'),('jn',c['jn'],'u1'),('w',c['w'],'<f4'),('wet',wet,'u1'),('idx',c['idx'],'<u4'),('q',c['q'],'<f4'),('t',c['t'],'<f4')]+[(n+k,x,'<f4') for n,(q,t,_) in m.items() for k,x in(('Q',q),('T',t))]
    head=dict(names=names,up=c['par'],at=c['at'].round(5).tolist(),frames=len(c['q']),fps=FPS,steps={n:len(x[0]) for n,x in m.items()},stride={n:round(x[2],4) for n,x in m.items()},root=names.index(rig['root']),head=names.index(rig['head']),neck=[names.index(b) for b in rig['neck']],eyes=eyes,arrays=[[n,t,list(np.shape(x))] for n,x,t in arr],coats=coats(kind,c['pic']))
    h=json.dumps(head).encode(); h+=b' '*(-len(h)%4); open(f'{HERE}/out/cats/{kind}.raw','wb').write(struct.pack('<I',len(h))+h+b''.join((lambda b:b+b'\0'*(-len(b)%4))(np.asarray(x).astype(t).tobytes()) for _,x,t in arr))
