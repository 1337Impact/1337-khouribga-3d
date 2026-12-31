# Cleans the baked light and writes it to light/light_<n>.jpg, with its brightness range and layout in light/light_<n>.json. With NIGHT=1 it does the same for light/night_<n>, where every colour has its own range. Run: v/bin/python light.py out 0 1 2 3 arcade site
import bpy,sys,os,json,numpy as np
from PIL import Image
i=next(k for k,v in enumerate(sys.argv) if v.endswith('light.py')); OUT=os.path.abspath(sys.argv[i+1]); NIGHT=os.environ.get('NIGHT')=='1'; KIND='night' if NIGHT else 'light'; TO=os.path.dirname(os.path.abspath(__file__))+'/light'; os.makedirs(TO,exist_ok=True)
def denoise(a):
    h,w=a.shape[:2]; sc=bpy.context.scene; f=OUT+'/_in.exr'; im=bpy.data.images.new('i',w,h,float_buffer=True,is_data=True); im.pixels.foreach_set(np.dstack([a,np.ones((h,w),'f4')]).astype('f4').ravel()); im.filepath_raw=f; im.file_format='OPEN_EXR'; im.save(); im=bpy.data.images.load(f); im.colorspace_settings.name='Linear Rec.709'
    t=bpy.data.node_groups.new('d','CompositorNodeTree'); t.interface.new_socket('Image',in_out='OUTPUT',socket_type='NodeSocketColor'); i=t.nodes.new('CompositorNodeImage'); i.image=im; d=t.nodes.new('CompositorNodeDenoise'); o=t.nodes.new('NodeGroupOutput'); t.links.new(i.outputs[0],d.inputs[0]); t.links.new(d.outputs[0],o.inputs[0]); sc.compositing_node_group=t; sc.render.use_compositing=True; sc.render.compositor_device='CPU'
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.resolution_percentage=100; sc.render.engine='CYCLES'; sc.cycles.samples=1; sc.cycles.use_denoising=False; sc.view_settings.view_transform='Raw'; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='32'; sc.render.filepath=OUT+'/_o.exr'
    if not sc.camera: c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera=c
    bpy.ops.render.render(write_still=True); r=bpy.data.images.load(OUT+'/_o.exr',check_existing=False); r.colorspace_settings.name='Linear Rec.709'; b=np.empty(w*h*4,'f4'); r.pixels.foreach_get(b); [os.remove(OUT+x) for x in('/_in.exr','/_o.exr')]; return b.reshape(h,w,4)[...,:3]
def spread(a,m,n):   # fill the gaps between patches from their edges
    a=a*m[...,None]; m=m.astype('f4')
    for _ in range(n):
        s=np.zeros_like(a); c=np.zeros_like(m)
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0),(1,1),(1,-1),(-1,1),(-1,-1)): s+=np.roll(a,(dy,dx),(0,1)); c+=np.roll(m,(dy,dx),(0,1))
        n_=(m==0)&(c>0); a[n_]=s[n_]/c[n_][:,None]; m[n_]=1
    return a
def around(a,m):   # the same for the night, which has more noise. one dark dot at an edge must not become a stripe, so every gap gets the average of what is near
    def blur(v,r):
        for ax in(0,1):
            c=np.cumsum(np.concatenate([np.zeros_like(v.take([0],ax)),np.pad(v,[(r,r) if i==ax else (0,0) for i in range(v.ndim)])],ax),ax,dtype='f8'); n=c.shape[ax]; v=((c.take(range(2*r+1,n),ax)-c.take(range(0,n-2*r-1),ax))/(2*r+1)).astype('f4')
        return v
    M=m.astype('f4')[...,None]; out=np.where(M>0,a,0); left=M==0
    for r in(3,12,48,160):
        A,W=a*M,M
        for _ in range(2): A,W=blur(A,r),blur(W,r)
        ok=left&(W>2e-3); out=np.where(ok,A/np.maximum(W,1e-6),out); left=left&~ok
    return out
def clean(n,m,k,r=6):   # the night leaves black spots inside, where the baker found little light. every patch gets smooth again on its own, so no light runs from one wall to the next, and the day picture says where the baker got nothing at all. n is linear light, the first row at the bottom like in the bake
    y=np.asarray(Image.open(f'{TO}/light_{k}.jpg').convert('RGB').resize(m.shape[::-1]))[::-1].astype('f4')/255; D=np.where(y<=.04045,y/12.92,((y+.055)/1.055)**2.4).mean(2)*json.load(open(f'{TO}/light_{k}.json'))['range']
    lab=np.zeros(m.shape,'i4'); par=[0]   # a number for every patch
    def top(x):
        while par[x]!=x: par[x]=par[par[x]]; x=par[x]
        return x
    for row in range(m.shape[0]):
        e=np.flatnonzero(np.diff(np.concatenate([[0],m[row].view('i1'),[0]])))
        for a,b in zip(e[::2],e[1::2]):
            up=[top(q) for q in np.unique(lab[row-1,a:b]) if q] if row else []
            if not up: up=[len(par)]; par.append(len(par))
            lab[row,a:b]=min(up)
            for u in up: par[u]=min(up)
    lab=np.array([top(i) for i in range(len(par))],'i4')[lab]; Y,X=np.nonzero(m); o=np.argsort(lab[Y,X],kind='stable'); Y,X=Y[o],X[o]; cut=np.flatnonzero(np.diff(lab[Y,X]))+1
    def box(v):
        for ax in(0,1):
            c=np.cumsum(np.pad(v,[(r+1,r) if i==ax else (0,0) for i in range(3)]),ax,dtype='f8'); w=c.shape[ax]; v=(c.take(range(2*r+1,w),ax)-c.take(range(0,w-2*r-1),ax)).astype('f4')
        return v
    both=np.dstack([n,D]).astype('f4'); out=both.copy()
    for y_,x_ in zip(np.split(Y,cut),np.split(X,cut)):
        y0,y1,x0,x1=y_.min(),y_.max()+1,x_.min(),x_.max()+1; M=(lab[y0:y1,x0:x1]==lab[y_[0],x_[0]]).astype('f4')[...,None]; A,W=both[y0:y1,x0:x1]*M,M
        for _ in range(2): A,W=box(A),box(W)
        out[y_,x_]=(A/np.maximum(W,1e-6))[y_-y0,x_-x0]
    s,Ds=out[...,:3],out[...,3:]; lit=m&(D>.03)
    s=np.maximum(s,np.median(s[lit],axis=0)*.4*np.clip(1-Ds/.03,0,1))   # black by day too: rails, ducts and vents, too thin for the baker. by day the page lights them anyway
    return np.where(m[...,None],s,n).astype('f4')
INSIDE={'0':6,'1':6,'2':6,'3':6,'arcade':6,'park':6,'room':3,'dorm':3}   # where clean runs, and how far it smooths. the residence has thin light strips that a wider one would blur
bpy.ops.wm.read_factory_settings(use_empty=True)
for k in sys.argv[i+2:]:
    f=f'{OUT}/{KIND}_{k}.npy'
    x=np.load(f).astype('f4'); m=x[...,3]>0; a=np.nan_to_num(x[...,:3]); a=around(a,m) if NIGHT else spread(a,m,3); raw=a.copy(); d=denoise(a); d=np.maximum(d,0); assert d.mean()>raw.mean()*.7,(d.mean(),raw.mean())
    if NIGHT and k in INSIDE: d=clean(d,m,k,INSIDE[k])
    d=spread(d,m,4)
    R=np.minimum(7 if k in('room','dorm') else 1e9,np.maximum(.02,np.percentile(d[m],99.7,axis=0))) if NIGHT else min(7 if k in('room','dorm') else 1e9,float(max(1,np.percentile(d[m],99.7)))); v=np.clip(d/R,0,1); s=np.where(v<=.0031308,v*12.92,1.055*v**(1/2.4)-.055); Image.fromarray((s[::-1]*255+.5).astype('uint8')).save(f'{TO}/{KIND}_{k}.jpg',quality=90 if NIGHT else 80 if k in('site','around','town','home','yard') else 88,subsampling=0 if NIGHT else 2 if k in('site','around','town','home','yard') else 0); json.dump({'range':[round(float(q),3) for q in R] if NIGHT else round(R,3),'layout':json.load(open(f"{OUT}/bake_{'night_'*NIGHT}{k}.json"))},open(f'{TO}/{KIND}_{k}.json','w')); print(k,'range',R,'mean',d[m].mean(),os.path.getsize(f'{TO}/{KIND}_{k}.jpg'))
