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
ALL={x['name']:tris(x) for x in J['nodes'] if 'mesh' in x}; SOLID=ALL.pop('COLLIDER'); TPL={k[2:]:v for k,v in ALL.items() if k.startswith('T|')}; STILL=np.concatenate([v for k,v in ALL.items() if not k.startswith('T|') and not (k[0]=='D' and k[1:].isdigit()) and k[:2]!='6 '])   # the inside of the residence lies at the origin until dorm.js places it
WATER=np.concatenate([v for k,v in ALL.items() if 'water' in k.lower()])
# Precompute triangle AABBs once for static arrays
STILL_BB=(STILL.min(1),STILL.max(1)); SOLID_BB=(SOLID.min(1),SOLID.max(1)); WATER_BB=(WATER.min(1),WATER.max(1))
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
def min_dist(way,mask,lo,cell):   # exact Euclidean distance from each way point to nearest True cell in mask via 2D block pruning
    Y,X=np.nonzero(mask)
    if not len(X): return np.full(len(way),9.0)
    B=16; H,W=mask.shape; BW=(W+B-1)//B
    O=np.stack([X,Y],1)*cell+lo
    bid=(Y//B)*BW+(X//B); order=np.argsort(bid); bid=bid[order]; O=O[order]
    ub,starts,counts=np.unique(bid,return_index=True,return_counts=True)
    bx=(ub%BW)*B*cell+lo[0]; by=(ub//BW)*B*cell+lo[1]; bs=B*cell
    # AABB lower bound and upper bound from every way point to every non-empty block
    dx0=np.maximum(0.0,np.maximum(bx[None,:]-way[:,0:1],way[:,0:1]-(bx[None,:]+bs)))
    dy0=np.maximum(0.0,np.maximum(by[None,:]-way[:,1:2],way[:,1:2]-(by[None,:]+bs)))
    d_lo=dx0*dx0+dy0*dy0
    cx=bx+bs*.5; cy=by+bs*.5
    # Exact distance to first point in nearest block gives a tight upper bound per way point
    near_b=np.argmin(d_lo,axis=1)
    best=np.sum((way-O[starts[near_b]])**2,axis=1)
    # Also test against block-center nearest block to tighten further when way is inside a block
    near_c=np.argmin((way[:,0:1]-cx[None,:])**2+(way[:,1:2]-cy[None,:])**2,axis=1)
    best=np.minimum(best,np.sum((way-O[starts[near_c]])**2,axis=1))
    room=np.empty(len(way))
    for i in range(len(way)):
        p=way[i]; d2=best[i]
        cands=np.nonzero(d_lo[i]<=d2+1e-12)[0]
        if len(cands):
            cands=cands[np.argsort(d_lo[i,cands])]
            for b in cands:
                if d_lo[i,b]>d2: break
                pts=O[starts[b]:starts[b]+counts[b]]
                m=np.min((pts[:,0]-p[0])**2+(pts[:,1]-p[1])**2)
                if m<d2: d2=m
        room[i]=math.sqrt(d2)
    return room
bad=0
for c in C:
    if only and c['name'] not in only: continue
    way,stop=smooth(c['way']); z=c['z']; lo=way.min(0)-1; hi=way.max(0)+1; W,H=np.ceil((hi-lo)/CELL).astype(int)+1; full=np.zeros((H,W),bool); door=full.copy(); top={'seen':np.full((H,W),-9.),'solid':np.full((H,W),-9.)}
    def near_idx(T,z0,z1,bb=None):
        a,b=bb if bb is not None else (T.min(1),T.max(1))
        m=(a[:,0]<hi[0])&(b[:,0]>lo[0])&(a[:,1]<hi[1])&(b[:,1]>lo[1])&(a[:,2]<z1)&(b[:,2]>z0)
        return T[m],a[m],b[m]
    def draw(T,grid,z0,z1,height=None,bb=None):
        if not len(T): return
        inv=1.0/CELL
        Tn,a_,b_=near_idx(T,z0,z1,bb)
        if not len(Tn): return
        fin=(a_[:,0]>=lo[0])&(b_[:,0]<=hi[0])&(a_[:,1]>=lo[1])&(b_[:,1]<=hi[1])&(a_[:,2]>=z0)&(b_[:,2]<=z1)
        # Fast vectorized path for triangles completely inside the box and <= 1 cell wide (most furniture/foliage triangles)
        tiny=fin&((b_[:,0]-a_[:,0])<=CELL)&((b_[:,1]-a_[:,1])<=CELL)
        if tiny.any():
            Tt=Tn[tiny].reshape(-1,3)
            tx=np.rint((Tt[:,0]-lo[0])*inv).astype(int)
            ty=np.rint((Tt[:,1]-lo[1])*inv).astype(int)
            if height is None: grid[ty,tx]=True
            else: np.maximum.at(height,(ty,tx),Tt[:,2])
        rem=np.nonzero(~tiny)[0]
        for idx in rem:
            t=Tn[idx]
            if fin[idx]: P=[t[0],t[1],t[2]]
            else:
                P=list(t)
                for ax,at,k in((2,z0,1),(2,z1,-1),(0,lo[0],1),(0,hi[0],-1),(1,lo[1],1),(1,hi[1],-1)):
                    P=clip(P,ax,at,k)
                    if not P: break
                if not P: continue
            # Rasterize polygon boundary edges (captures vertical walls & thin slivers accurately)
            nP=len(P)
            for k in range(nP):
                e0,e1=P[k],P[(k+1)%nP]
                dx,dy,dz=e1[0]-e0[0],e1[1]-e0[1],e1[2]-e0[2]
                steps=int(math.hypot(dx,dy)*inv*2)+1
                if steps<=1:
                    ex0=int(round((e0[0]-lo[0])*inv)); ey0=int(round((e0[1]-lo[1])*inv))
                    ex1=int(round((e1[0]-lo[0])*inv)); ey1=int(round((e1[1]-lo[1])*inv))
                    ex0=0 if ex0<0 else W-1 if ex0>=W else ex0; ey0=0 if ey0<0 else H-1 if ey0>=H else ey0
                    ex1=0 if ex1<0 else W-1 if ex1>=W else ex1; ey1=0 if ey1<0 else H-1 if ey1>=H else ey1
                    if height is None: grid[ey0,ex0]=True; grid[ey1,ex1]=True
                    else:
                        if e0[2]>height[ey0,ex0]: height[ey0,ex0]=e0[2]
                        if e1[2]>height[ey1,ex1]: height[ey1,ex1]=e1[2]
                else:
                    s=np.arange(steps+1,dtype=float)/steps
                    ex=np.clip(np.rint((e0[0]+dx*s-lo[0])*inv).astype(int),0,W-1)
                    ey=np.clip(np.rint((e0[1]+dy*s-lo[1])*inv).astype(int),0,H-1)
                    if height is None: grid[ey,ex]=True
                    else: np.maximum.at(height,(ey,ex),e0[2]+dz*s)
            # Rasterize interior of each triangle using tight 2D pixel AABB + barycentric test
            a=P[0]
            for i in range(1,nP-1):
                b,d=P[i],P[i+1]
                v0x,v0y=b[0]-a[0],b[1]-a[1]; v1x,v1y=d[0]-a[0],d[1]-a[1]
                det=v0x*v1y-v1x*v0y
                if abs(det)<1e-10: continue   # vertical/degenerate in XY: already covered by edge pass
                ix0=max(0,int(math.floor((min(a[0],b[0],d[0])-lo[0])*inv)))
                ix1=min(W-1,int(math.ceil((max(a[0],b[0],d[0])-lo[0])*inv)))
                iy0=max(0,int(math.floor((min(a[1],b[1],d[1])-lo[1])*inv)))
                iy1=min(H-1,int(math.ceil((max(a[1],b[1],d[1])-lo[1])*inv)))
                if ix1<ix0 or iy1<iy0: continue
                px=(np.arange(ix0,ix1+1)*CELL+lo[0]-a[0])[None,:]
                py=(np.arange(iy0,iy1+1)*CELL+lo[1]-a[1])[:,None]
                invd=1.0/det
                u=(px*v1y-py*v1x)*invd; v=(v0x*py-v0y*px)*invd
                inside=(u>=-1e-9)&(v>=-1e-9)&(u+v<=1.0+1e-9)
                if not inside.any(): continue
                if height is None: grid[iy0:iy1+1,ix0:ix1+1]|=inside
                else:
                    sub=height[iy0:iy1+1,ix0:ix1+1]
                    zz=a[2]+u*(b[2]-a[2])+v*(d[2]-a[2])
                    sub[inside]=np.maximum(sub[inside],zz[inside])
    own_inst=[]
    for i in D['inst']:
        if i[0] in TPL and lo[0]-2<i[2]<hi[0]+2 and lo[1]-2<i[3]<hi[1]+2 and abs(i[4]-z)<4: a=math.radians(i[5]); s=i[6] if len(i)>6 else 1; T=TPL[i[0]]*s; own_inst.append(np.stack([T[...,0]*math.cos(a)-T[...,1]*math.sin(a)+i[2],T[...,0]*math.sin(a)+T[...,1]*math.cos(a)+i[3],T[...,2]+i[4]],-1))
    inst_t=np.concatenate(own_inst) if own_inst else np.empty((0,3,3))
    inst_bb=(inst_t.min(1),inst_t.max(1)) if len(inst_t) else None
    draw(STILL,full,z+LOW,z+HIGH,bb=STILL_BB); draw(SOLID,full,z+LOW,z+HIGH,bb=SOLID_BB); draw(inst_t,full,z+LOW,z+HIGH,bb=inst_bb)
    draw(STILL,None,z-.3,z+LOW,top['seen'],bb=STILL_BB); draw(inst_t,None,z-.3,z+LOW,top['seen'],bb=inst_bb); draw(SOLID,None,z-.3,z+LOW,top['solid'],bb=SOLID_BB)
    for d in D['dyn']:
        if abs(d['c'][2]-z)<1 and len(d['b'])>5:
            rad=max(d['b'][3]-d['b'][0],d['b'][4]-d['b'][1])*.6
            ix0=max(0,int(math.floor((d['c'][0]-rad-lo[0])/CELL))); ix1=min(W-1,int(math.ceil((d['c'][0]+rad-lo[0])/CELL)))
            iy0=max(0,int(math.floor((d['c'][1]-rad-lo[1])/CELL))); iy1=min(H-1,int(math.ceil((d['c'][1]+rad-lo[1])/CELL)))
            if ix1>=ix0 and iy1>=iy0:
                dx=(np.arange(ix0,ix1+1)*CELL+lo[0]-d['c'][0])[None,:]
                dy=(np.arange(iy0,iy1+1)*CELL+lo[1]-d['c'][1])[:,None]
                door[iy0:iy1+1,ix0:ix1+1]|=(dx*dx+dy*dy)<rad*rad
    wet=np.zeros((H,W),bool); draw(WATER,wet,z-1.5,z+.1,bb=WATER_BB)
    room=min_dist(way,full|wet,lo,CELL); ij=((way-lo)/CELL).round().astype(int).T; ground={k:v[ij[1],ij[0]] for k,v in top.items()}; bend=np.diff(np.unwrap(np.arctan2(*np.diff(np.vstack([way,way[:2]]),axis=0).T[::-1]))); step=np.hypot(*np.diff(np.vstack([way,way[:1]]),axis=0).T); L=step.sum(); r=(step/np.maximum(abs(bend),1e-6)).min(); w=int(room.argmin()); d=door[ij[1],ij[0]].any(); flat=ground['solid'].max()-ground['solid'].min(); gap=abs(ground['solid']-ground['seen']).max(); ok=room.min()>=ROOM and not d and flat<.12 and gap<.05 and r>.12 and abs(ground['solid'].mean()-z)<.05; bad+=not ok
    print(('ok   ' if ok else 'FAIL ')+f"{c['name']:9s} {L:5.1f} m, room {room.min():.2f} at {way[w].round(1).tolist()}, floor {ground['solid'].min():.3f} to {ground['solid'].max():.3f}, seen {gap*1000:.0f} mm beside it, tightest turn {r:.2f} m"+(', a DOOR' if d else ''))
    im=np.full((H,W,3),255,'u1'); im[door]=(150,190,255); im[wet]=(120,200,230); im[full]=0; k=max(1,int(1000/max(H,W))); I=Image.fromarray(im[::-1]).resize((W*k,H*k),0); g=ImageDraw.Draw(I); P=[((p[0]-lo[0])/CELL*k,(H-(p[1]-lo[1])/CELL)*k) for p in way]; g.line(P+P[:1],(230,30,30),3)
    for i,p in zip(stop,c['way']): x,y=P[i]; q=7 if len(p)>2 else 3; g.ellipse([x-q,y-q,x+q,y+q],(20,170,60) if len(p)>2 else (230,30,30)); 
    for v in range(math.ceil(lo[0]),math.floor(hi[0])+1): x=(v-lo[0])/CELL*k; g.line([x,0,x,H*k],(200,200,200)); g.text((x+2,1),str(v),(200,0,200))
    for v in range(math.ceil(lo[1]),math.floor(hi[1])+1): y=(H-(v-lo[1])/CELL)*k; g.line([0,y,W*k,y],(200,200,200)); g.text((2,y+1),str(v),(200,0,200))
    os.makedirs(HERE+'/out/cats',exist_ok=True); I.save(f"{HERE}/out/cats/{c['name']}.png")
print('all fine' if not bad else f'{bad} to fix'); sys.exit(bad>0)
