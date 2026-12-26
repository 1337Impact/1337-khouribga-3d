# The ways of the cats. Run: v/bin/python -I cats_way.py [name]   after pack2.sh built the model
# Reads cats/cats.json and the model with all its furniture, and says for every cat how much room it has, how flat its floor is and how long one round takes. Pictures go to out/cats/<name>.png:
# white is free floor, black stands in the way, blue is a door, red is the way and green a place where the cat stops. Every line must say ok before you merge.
import sys,os,json,struct,math,numpy as np
from PIL import Image,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__)); only=sys.argv[1:]; CELL=.025; LOW,HIGH=.05,.40; ROOM=.13   # half a cat with some air
b=open(HERE+'/out/full.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); B=b[28+n:]; D=json.load(open(HERE+'/out/full.json')); C=json.load(open(HERE+'/cats/cats.json'))
def acc(i):
    a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; t={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']]; w={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]; return np.frombuffer(B,t,a['count']*w,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,w)
def tris(x):   # in the axes of the plan
    o=[]
    for p in J['meshes'][x['mesh']]['primitives']:
        P=acc(p['attributes']['POSITION']).astype('f8')+x.get('translation',[0,0,0]); assert 'rotation' not in x and 'scale' not in x and 'matrix' not in x; o.append(np.stack([P[:,0],-P[:,2],P[:,1]],1)[acc(p['indices'])[:,0].reshape(-1,3)])
    return np.concatenate(o)
ALL={x['name']:tris(x) for x in J['nodes'] if 'mesh' in x}; SOLID=ALL.pop('COLLIDER'); TPL={k[2:]:v for k,v in ALL.items() if k.startswith('T|')}; STILL=np.concatenate([v for k,v in ALL.items() if not k.startswith('T|') and not (k[0]=='D' and k[1:].isdigit())])
WATER=np.concatenate([v for k,v in ALL.items() if 'water' in k.lower()])
def smooth(P,step=.05):   # the same closed line as in cats.js
    n=len(P); out=[]; stop=[]; P=np.array([p[:2] for p in P],float)
    for i in range(n):
        a,b,c,d=(P[(i+k)%n] for k in(-1,0,1,2)); t=[0]; stop.append(len(out))
        for u,v in((a,b),(b,c),(c,d)): t.append(t[-1]+math.hypot(*(v-u))**.5)
        m=max(2,math.ceil(math.hypot(*(c-b))/step))
        for k in range(m):
            s=t[1]+(t[2]-t[1])*k/m; l=lambda p,q,i,j:p*(t[j]-s)/(t[j]-t[i])+q*(s-t[i])/(t[j]-t[i]); x,y,z=l(a,b,0,1),l(b,c,1,2),l(c,d,2,3); out.append(l(l(x,y,0,2),l(y,z,1,3),1,2))
    return np.array(out),stop
def clip(P,ax,at,keep):   # cut a polygon with a plane
    o=[]
    for i in range(len(P)):
        p,q=P[i-1],P[i]; a,b=(p[ax]-at)*keep,(q[ax]-at)*keep
        if (a>=0)!=(b>=0): o.append(p+(q-p)*a/(a-b))
        if b>=0: o.append(q)
    return o
bad=0
for c in C:
    if only and c['name'] not in only: continue
    way,stop=smooth(c['way']); z=c['z']; lo=way.min(0)-1; hi=way.max(0)+1; W,H=np.ceil((hi-lo)/CELL).astype(int)+1; full=np.zeros((H,W),bool); door=full.copy(); top={'seen':np.full((H,W),-9.),'solid':np.full((H,W),-9.)}
    def near(T,z0,z1): a,b=T.min(1),T.max(1); return T[(a[:,0]<hi[0])&(b[:,0]>lo[0])&(a[:,1]<hi[1])&(b[:,1]>lo[1])&(a[:,2]<z1)&(b[:,2]>z0)]
    def draw(T,grid,z0,z1,height=None):
        for t in near(T,z0,z1):
            P=list(t)
            for ax,at,k in((2,z0,1),(2,z1,-1),(0,lo[0],1),(0,hi[0],-1),(1,lo[1],1),(1,hi[1],-1)):
                P=clip(P,ax,at,k)
                if not P: break
            for i in range(1,len(P)-1):
                a,b,d=P[0],P[i],P[i+1]; m=int(max(np.linalg.norm(b-a),np.linalg.norm(d-a),np.linalg.norm(d-b))/CELL*1.5)+1; u,v=np.meshgrid(np.arange(m+1)/m,np.arange(m+1)/m); k=u+v<=1; Q=a+(b-a)*u[k][:,None]+(d-a)*v[k][:,None]; x,y=((Q[:,:2]-lo)/CELL).round().astype(int).T
                if height is None: grid[y,x]=True
                else: np.maximum.at(height,(y,x),Q[:,2])
    own=[STILL,SOLID]
    for i in D['inst']:
        if i[0] in TPL and lo[0]-2<i[2]<hi[0]+2 and lo[1]-2<i[3]<hi[1]+2 and abs(i[4]-z)<4: a=math.radians(i[5]); s=i[6] if len(i)>6 else 1; T=TPL[i[0]]*s; own.append(np.stack([T[...,0]*math.cos(a)-T[...,1]*math.sin(a)+i[2],T[...,0]*math.sin(a)+T[...,1]*math.cos(a)+i[3],T[...,2]+i[4]],-1))
    for T in own: draw(T,full,z+LOW,z+HIGH)
    draw(np.concatenate([STILL]+own[2:]),None,z-.3,z+LOW,top['seen']); draw(SOLID,None,z-.3,z+LOW,top['solid'])
    for d in D['dyn']:
        if abs(d['c'][2]-z)<1:
            yy,xx=np.mgrid[0:H,0:W]; door|=np.hypot(xx*CELL+lo[0]-d['c'][0],yy*CELL+lo[1]-d['c'][1])<max(d['b'][3]-d['b'][0],d['b'][4]-d['b'][1])*.6 if len(d['b'])>5 else door
    wet=np.zeros((H,W),bool); draw(WATER,wet,z-1.5,z+.1)
    Y,X=np.nonzero(full|wet); O=np.stack([X,Y],1)*CELL+lo; room=np.array([np.hypot(*(O-p).T).min() if len(O) else 9 for p in way]); ij=((way-lo)/CELL).round().astype(int).T; ground={k:v[ij[1],ij[0]] for k,v in top.items()}; bend=np.diff(np.unwrap(np.arctan2(*np.diff(np.vstack([way,way[:2]]),axis=0).T[::-1]))); step=np.hypot(*np.diff(np.vstack([way,way[:1]]),axis=0).T); L=step.sum(); r=(step/np.maximum(abs(bend),1e-6)).min(); w=int(room.argmin()); d=door[ij[1],ij[0]].any(); flat=ground['solid'].max()-ground['solid'].min(); gap=abs(ground['solid']-ground['seen']).max(); ok=room.min()>=ROOM and not d and flat<.12 and gap<.05 and r>.12 and abs(ground['solid'].mean()-z)<.05; bad+=not ok
    print(('ok   ' if ok else 'FAIL ')+f"{c['name']:9s} {L:5.1f} m, room {room.min():.2f} at {way[w].round(1).tolist()}, floor {ground['solid'].min():.3f} to {ground['solid'].max():.3f}, seen {gap*1000:.0f} mm beside it, tightest turn {r:.2f} m"+(', a DOOR' if d else ''))
    im=np.full((H,W,3),255,'u1'); im[door]=(150,190,255); im[wet]=(120,200,230); im[full]=0; k=max(1,int(1000/max(H,W))); I=Image.fromarray(im[::-1]).resize((W*k,H*k),0); g=ImageDraw.Draw(I); P=[((p[0]-lo[0])/CELL*k,(H-(p[1]-lo[1])/CELL)*k) for p in way]; g.line(P+P[:1],(230,30,30),3)
    for i,p in zip(stop,c['way']): x,y=P[i]; q=7 if len(p)>2 else 3; g.ellipse([x-q,y-q,x+q,y+q],(20,170,60) if len(p)>2 else (230,30,30)); 
    for v in range(math.ceil(lo[0]),math.floor(hi[0])+1): x=(v-lo[0])/CELL*k; g.line([x,0,x,H*k],(200,200,200)); g.text((x+2,1),str(v),(200,0,200))
    for v in range(math.ceil(lo[1]),math.floor(hi[1])+1): y=(H-(v-lo[1])/CELL)*k; g.line([0,y,W*k,y],(200,200,200)); g.text((2,y+1),str(v),(200,0,200))
    os.makedirs(HERE+'/out/cats',exist_ok=True); I.save(f"{HERE}/out/cats/{c['name']}.png")
print('all fine' if not bad else f'{bad} to fix'); sys.exit(bad>0)
