# Bakes sunlight, sky and lamps into one light picture per floor. Run: v/bin/python bake.py out/full.blend <0|1|2|3|arcade|site|around|town|home|yard|park> <samples> [size]
import bpy,sys,math,time,os,numpy as np
from mathutils import Vector
F,A,SPP=sys.argv[-4:-1] if sys.argv[-1].isdigit() and sys.argv[-2].isdigit() else sys.argv[-3:]; SZ=int(sys.argv[-1]) if sys.argv[-1].isdigit() and sys.argv[-2].isdigit() else 2048; SPP=int(SPP); SZ={'site':1024,'around':3072}.get(A,SZ); t0=time.time()
bpy.ops.wm.open_mainfile(filepath=os.path.abspath(F),load_ui=False); sc=bpy.context.scene; sc.frame_set(1); OUT=os.path.dirname(os.path.abspath(F))
OUTD=A in('site','around','town','home','yard','park'); SUN,SKY,LAMP=(8.0,1.1,24.0) if OUTD else (5.5,2.2,24.0)   # outside the sun is much stronger than the sky, so trees throw clear shadows
mine=[o for o in sc.objects if o.type=='MESH' and o.get('atlas')==A]; dg=bpy.context.view_layer
im=bpy.data.images.new('light',SZ,SZ,float_buffer=True,is_data=True)
for m in bpy.data.materials:
    if not m.node_tree: continue
    nt=m.node_tree; s=nt.nodes.get('Principled BSDF')
    if not s: continue
    s.inputs['Metallic'].default_value=0
    for l in list(s.inputs['Normal'].links): nt.links.remove(l)
    e=s.inputs['Emission Strength']
    if m.name in('lamp',): e.default_value=LAMP
    elif m.name=='glow': e.default_value=3
    elif m.name.startswith('img:') and e.default_value: e.default_value*=.8
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; nt.nodes.active=t; [setattr(n,'select',n==t) for n in nt.nodes]
# far floors and far furniture only cost time
lv={'0':(-1,5.4),'1':(-1,8.7),'2':(5,11.9),'3':(8.2,17),'arcade':(-1,40),'site':(-1,40),'around':(-1,60),'town':(-1,60),'home':(-1,60),'yard':(-1,60),'park':(-5,-.5)}[A]
for o in sc.objects:
    if o.type=='LIGHT': o.data.energy=SUN; o.data.angle=.02; o.data.color=(1,.93,.82)
    if o.type=='MESH' and '|' not in o.name and not o.name.startswith('D'):
        z=o.matrix_world.translation.z
        if A in('arcade','site','around','town','home','yard') and abs(o.location.x-20)<27 and -1.5<o.location.y<21 and z<15 or not lv[0]-.4<z<lv[1]: o.hide_render=True
        if A=='around' and o.name.startswith('0 Yard'): o.hide_render=True   # lies 2 mm above the edge of the school ground
w=sc.world; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(.72,.82,1,1) if OUTD else (.62,.78,1,1); b.inputs[1].default_value=SKY
s=next(o for o in sc.objects if o.type=='LIGHT'); s.rotation_euler=(Vector((-18,-52,48))-Vector((20,6,4))).to_track_quat('Z','Y').to_euler()
for o in mine:
    me=o.data; me.uv_layers.active=me.uv_layers['Light']; me.uv_layers['UVMap'].active_render=True
c=sc.cycles; sc.render.engine='CYCLES'; c.device='CPU'; c.samples=SPP; c.use_adaptive_sampling=False; c.max_bounces=7; c.diffuse_bounces=5; c.transparent_max_bounces=16; c.sample_clamp_indirect=6; c.use_light_tree=True; c.caustics_reflective=c.caustics_refractive=False
r=sc.render.bake; r.use_pass_direct=r.use_pass_indirect=True; r.use_pass_color=False; r.margin=0; r.use_clear=True
# one mesh is much faster than hundreds of separate bakes
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in mine]; bpy.context.view_layer.objects.active=mine[0]
for o in mine: o.data=o.data.copy() if o.data.users>1 else o.data
bpy.ops.object.join(); j=bpy.context.view_layer.objects.active; j.data.uv_layers.active=j.data.uv_layers['Light']; j.data.uv_layers['UVMap'].active_render=True; print('ready',round(time.time()-t0),'s',len(j.data.polygons))
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); print('baked',round(time.time()-t0),'s')
a=np.empty(SZ*SZ*4,'f4'); im.pixels.foreach_get(a); a=a.reshape(SZ,SZ,4)
# patch number per texel, used to keep the noise filter inside each patch
np.save(f'{OUT}/light_{A}.npy',a.astype('f2')); import json; json.dump(json.load(open(f'{OUT}/full_layout.json'))[A],open(f'{OUT}/bake_{A}.json','w')); print('mean',a[...,:3][a[...,3]>0].mean(),'p99',np.percentile(a[...,:3][a[...,3]>0],99))
