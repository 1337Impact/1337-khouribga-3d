# Cleans the baked light and writes it to light/light_<n>.jpg, with its brightness range and layout in light/light_<n>.json. Run: v/bin/python light.py out 0 1 2 3 arcade site
import bpy,sys,os,json,numpy as np
from PIL import Image
i=next(k for k,v in enumerate(sys.argv) if v.endswith('light.py')); OUT=os.path.abspath(sys.argv[i+1]); TO=os.path.dirname(os.path.abspath(__file__))+'/light'; os.makedirs(TO,exist_ok=True)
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
bpy.ops.wm.read_factory_settings(use_empty=True)
for k in sys.argv[i+2:]:
    f=f'{OUT}/light_{k}.npy'
    x=np.load(f).astype('f4'); m=x[...,3]>0; a=np.nan_to_num(x[...,:3]); a=spread(a,m,3); raw=a.copy(); d=denoise(a); d=np.maximum(d,0); assert d.mean()>raw.mean()*.7,(d.mean(),raw.mean()); d=spread(d,m,4)
    R=float(max(1,np.percentile(d[m],99.7))); v=np.clip(d/R,0,1); s=np.where(v<=.0031308,v*12.92,1.055*v**(1/2.4)-.055); Image.fromarray((s[::-1]*255+.5).astype('uint8')).save(f'{TO}/light_{k}.jpg',quality=80 if k in('site','around','town','home','yard') else 88,subsampling=2 if k in('site','around','town','home','yard') else 0); json.dump({'range':round(R,3),'layout':json.load(open(f'{OUT}/bake_{k}.json'))},open(f'{TO}/light_{k}.json','w')); print(k,'range',R,'mean',d[m].mean(),os.path.getsize(f'{TO}/light_{k}.jpg'))
