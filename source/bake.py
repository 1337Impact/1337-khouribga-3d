# Bakes sunlight, sky and lamps into one light picture per floor. Run: v/bin/python bake.py out/full.blend <0|1|2|3|arcade|site|around|town|home|yard|park|room|dorm> <samples> [size]
# With NIGHT=1 it bakes the light without the sun. Then every colour means something else: red is the light of yellow lamps, green of white lamps, blue of the sky. sky.js gives each its colour, so one picture does for dusk, night and dawn.
import bpy,sys,math,time,os,json,numpy as np
from mathutils import Vector
F,A,SPP=sys.argv[-4:-1] if sys.argv[-1].isdigit() and sys.argv[-2].isdigit() else sys.argv[-3:]; SZ=int(sys.argv[-1]) if sys.argv[-1].isdigit() and sys.argv[-2].isdigit() else 2048; SPP=int(SPP); NIGHT=os.environ.get('NIGHT')=='1'; SZ={'site':1024,'around':3072}.get(A,SZ); t0=time.time()
bpy.ops.wm.open_mainfile(filepath=os.path.abspath(F),load_ui=False); sc=bpy.context.scene; sc.frame_set(1); OUT=os.path.dirname(os.path.abspath(F))
DORM=A in('room','dorm')   # the inside of the student residence, see dorm.py. nothing else is near enough to matter
OUTD=A in('site','around','town','home','yard','park'); SUN,SKY,LAMP=(8.0,1.1,24.0) if OUTD else (5.5,2.2,24.0)   # outside the sun is much stronger than the sky, so trees throw clear shadows
mine=[o for o in sc.objects if o.type=='MESH' and o.get('atlas')==A]; dg=bpy.context.view_layer
im=bpy.data.images.new('light',SZ,SZ,float_buffer=True,is_data=True)
for m in bpy.data.materials:
    if not m.node_tree: continue
    nt=m.node_tree; s=nt.nodes.get('Principled BSDF')
    if not s: continue
    s.inputs['Metallic'].default_value=0
    for l in list(s.inputs['Normal'].links): nt.links.remove(l)
    if NIGHT:   # all paint turns grey, or it would mix the three kinds of light
        c=s.inputs['Base Color']
        if c.is_linked: g=nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(c.links[0].from_socket,g.inputs[0]); nt.links.new(g.outputs[0],c)
        else: k=c.default_value; v=.2126*k[0]+.7152*k[1]+.0722*k[2]; c.default_value=(v,v,v,1)
        c=s.inputs['Emission Color']
        if c.is_linked: [nt.links.remove(l) for l in list(c.links)]; s.inputs['Emission Strength'].default_value*=.3
        c.default_value=(1,0,0,1) if m.name in('glow','bulb','o_d_led') else (0,1,0,1)
        if m.name not in('lamp','glow','bulb','o_d_led'): m.cycles.emission_sampling='NONE'   # hundreds of screens would take the samples away from the lamps
    e=s.inputs['Emission Strength']
    if m.name in('lamp',): e.default_value=300 if DORM else LAMP   # the lamps in there are only 9 cm wide
    elif m.name=='o_d_led': e.default_value=9 if NIGHT else 12
    elif m.name=='glow': e.default_value=3
    elif m.name=='bulb': e.default_value=40   # the small warm lamps on the roof
    elif m.name.startswith('img:') and e.default_value: e.default_value*=.8
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; nt.nodes.active=t; [setattr(n,'select',n==t) for n in nt.nodes]
# far floors and far furniture only cost time
LAMPS={'disc','tube','star','sqlamp','framelamp','spot'}
lv={'0':(-1,5.4),'1':(-1,8.7),'2':(5,11.9),'3':(8.2,17),'arcade':(-1,40),'site':(-1,40),'around':(-1,60),'town':(-1,60),'home':(-1,60),'yard':(-1,60),'park':(-5,-.5),'room':(-1,60),'dorm':(-1,60)}[A]
for o in sc.objects:
    if o.type=='LIGHT': o.data.energy=SUN; o.data.angle=.02; o.data.color=(1,.93,.82)
    if o.type!='MESH': continue
    if DORM or o.name.startswith('6 '): o.hide_render=o.get('atlas')!=A and not(DORM and o.name.startswith('6 ') and o.get('atlas') is None and (o.name[2:6] in('Room','Door'))==(A=='room')); continue
    if A=='around' and o.name.startswith('0 Yard'): o.hide_render=True; continue   # lies 2 mm above the edge of the school ground
    if '|' in o.name:   # cull distant building shells (school and student residence are ~300 m apart)
        if A=='park' and (o.name[0] in '1234' or o.name.startswith(('0 Town','0 Home','0 Yard'))): o.hide_render=True
        elif A in('0','1','2','3','arcade','site') and o.name.startswith(('0 Home','0 Yard')): o.hide_render=True
        elif A in('home','yard') and (o.name[0] in '12345' or o.name.startswith(('0 Ground','0 Arcade','0 Deck','0 Outside','0 Town'))): o.hide_render=True
        continue
    if not o.name.startswith('D'):
        x,y,z=o.matrix_world.translation; n=o.name.split('.')[0]
        if NIGHT and n in LAMPS and lv[0]<0 and not (A in('home','yard') and y>-150) and not (A in('site','arcade','town') and y<-150): continue   # from outside you see the light of the rooms
        if NIGHT and n in('o_lamp','o_street','o_column'): o.hide_render=True
        if A in('arcade','site','around','town','home','yard') and abs(x-20)<27 and -1.5<y<21 and z<15 or not lv[0]-.4<z<lv[1]: o.hide_render=True
        elif A in('0','1','2','3') and not(-35<x<75 and -55<y<55): o.hide_render=True
        elif A in('arcade','site') and y<-150: o.hide_render=True
        elif A in('home','yard') and y>-150: o.hide_render=True
w=sc.world; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(.72,.82,1,1) if OUTD else (.62,.78,1,1); b.inputs[1].default_value=SKY
if NIGHT:
    b.inputs[0].default_value=(0,0,1,1); b.inputs[1].default_value=1
    for x,y,z,k,c,w in [] if DORM else json.load(open(OUT+'/full.json'))['lamps']:
        if A=='park' and z>=0: continue   # outdoor lamps cannot reach underground parking
        if A in('0','1','2','3') and not(-25<x<67 and -45<y<45): continue   # too far to reach a room
        if A in('arcade','site','town') and y<-150: continue   # student residence lamps (~300 m away)
        if A in('home','yard') and y>-150: continue   # school/town lamps (~300 m away)
        l=bpy.data.lights.new('n','SPOT' if k in(1,3,4) else 'POINT'); l.energy=w; l.color=(0,1,0) if c else (1,0,0); l.shadow_soft_size=.07
        if l.type=='SPOT': l.spot_size=math.radians(150); l.spot_blend=.7
        o=bpy.data.objects.new('n',l); o.location=(x,y,z); sc.collection.objects.link(o)
if DORM:   # shut the doors, or the sky shines through the walls
    D=json.load(open(OUT+'/full.json'))['dorm']; P=[('6 Floor',x+(d if k==0 else -d-.9),D['cor'][0 if x<D['stair'][0] else 2]-.065 if k==0 else D['cor'][1]+.065) for k,x,_ in D['slots'] for d in(D['size'][k][2],)] if A=='dorm' else [('6 Room'+'AB'[k],D['size'][k][2],D['size'][k][1]+.03) for k in(0,1)]
    for n,x,y in P: W_=next(o for o in sc.objects if o.name.startswith(n+'|')).matrix_world; b_=bpy.data.meshes.new('shut'); b_.from_pydata([W_@Vector(p) for p in((x-.05,y,-.05),(x+.95,y,-.05),(x+.95,y,2.2),(x-.05,y,2.2))],[],[(0,1,2,3)]); sc.collection.objects.link(bpy.data.objects.new('shut',b_))
s=sc.objects['Sun']; s.hide_render=NIGHT; s.rotation_euler=(Vector((-18,-52,48))-Vector((20,6,4))).to_track_quat('Z','Y').to_euler()
for o in mine:
    me=o.data; me.uv_layers.active=me.uv_layers['Light']; me.uv_layers['UVMap'].active_render=True
c=sc.cycles; sc.render.engine='CYCLES'; c.device='CPU'; c.samples=SPP; c.use_adaptive_sampling=SPP>16 and not DORM;   # it gives up too early on black furniture, and leaves it full of spots
c.adaptive_threshold=.015; c.adaptive_min_samples=min(8,SPP); c.max_bounces=7; c.diffuse_bounces=5; c.transparent_max_bounces=16; c.sample_clamp_indirect=6; c.use_light_tree=True; c.caustics_reflective=c.caustics_refractive=False
if os.environ.get('CPU')!='1' and (os.environ.get('GPU')=='1' or sys.platform=='darwin' or os.path.exists('/dev/nvidia0') or os.path.exists('/dev/kfd')):
    prefs=bpy.context.preferences.addons['cycles'].preferences
    for bk in('OPTIX','CUDA','HIP','ONEAPI','METAL'):
        try:
            prefs.compute_device_type=bk; prefs.get_devices()
            devs=[d for d in prefs.devices if d.type==bk]
            if devs:
                for d in prefs.devices: d.use=d.type==bk
                c.device='GPU'; print('cycles GPU',bk,len(devs)); break
        except Exception: pass
r=sc.render.bake; r.use_pass_direct=r.use_pass_indirect=True; r.use_pass_color=False; r.margin=0; r.use_clear=True
# one mesh is much faster than hundreds of separate bakes
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in mine]; bpy.context.view_layer.objects.active=mine[0]
for o in mine: o.data=o.data.copy() if o.data.users>1 else o.data
bpy.ops.object.join(); j=bpy.context.view_layer.objects.active; j.data.uv_layers.active=j.data.uv_layers['Light']; j.data.uv_layers['UVMap'].active_render=True; print('ready',round(time.time()-t0),'s',len(j.data.polygons))
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); print('baked',round(time.time()-t0),'s')
a=np.empty(SZ*SZ*4,'f4'); im.pixels.foreach_get(a); a=a.reshape(SZ,SZ,4)
# patch number per texel, used to keep the noise filter inside each patch
np.save(f"{OUT}/{'night' if NIGHT else 'light'}_{A}.npy",a.astype('f2')); json.dump(json.load(open(f'{OUT}/full_layout.json'))[A],open(f"{OUT}/bake_{'night_'*NIGHT}{A}.json",'w')); print('mean',a[...,:3][a[...,3]>0].mean(),'p99',np.percentile(a[...,:3][a[...,3]>0],99))
