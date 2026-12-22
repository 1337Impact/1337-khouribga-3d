
# ================================================================ to Blender
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.unit_settings.system='METRIC'; HERE=os.path.dirname(os.path.abspath(__file__))
lin=lambda c:((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4); IM={}
def image(n):
    if n not in IM: f=f'{HERE}/tex/{n}'; IM[n]=bpy.data.images.load(f+('.png' if os.path.exists(f+'.png') else '.jpg')); IM[n].pack()
    return IM[n]
bm={}
def mat(n):
    if n in bm: return bm[n]
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; s=nt.nodes['Principled BSDF']
    if n.startswith('img:'): _,im,em,al=n.split(':'); em=float(em); h,a,ro,me,gl='ffffff',1,.6,0,0; tx=im
    else: h,a,ro,me,gl=MATS[n]; em=0; al='0'; tx=TEX.get(n,(None,))[0]
    c=[lin(int(h[i:i+2],16)/255) for i in(0,2,4)]; s.inputs['Base Color'].default_value=(*c,1); s.inputs['Roughness'].default_value=ro; s.inputs['Metallic'].default_value=me; s.inputs['Alpha'].default_value=a; m.diffuse_color=(*c,a)
    if tx:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=image(tx)
        if em: nt.links.new(t.outputs[0],s.inputs['Emission Color']); s.inputs['Emission Strength'].default_value=em; s.inputs['Base Color'].default_value=(.02,.02,.02,1); s.inputs['Roughness'].default_value=.25
        else: nt.links.new(t.outputs[0],s.inputs['Base Color'])
        if al=='1': nt.links.new(t.outputs[1],s.inputs['Alpha'])
    if gl: s.inputs['Emission Color'].default_value=(*c,1); s.inputs['Emission Strength'].default_value=gl
    if a<1 or al=='1': m.surface_render_method='BLENDED'
    bm[n]=m; return m
def boxuv(me,v,f,n):
    _,sx,sz,z0=TEX[n]; out=[]
    for q in f:
        a,b_,c=v[q[0]],v[q[1]],v[q[2]]; u=[b_[i]-a[i] for i in range(3)]; w=[c[i]-a[i] for i in range(3)]; N=[abs(u[1]*w[2]-u[2]*w[1]),abs(u[2]*w[0]-u[0]*w[2]),abs(u[0]*w[1]-u[1]*w[0])]; k=N.index(max(N))
        for i in q: x,y,z=v[i]; out.append((x/sx,y/sz) if k==2 else ((y if k==0 else x)/sx,(z-z0)/sz))
    return out
def mesh(name,parts,org=(0,0,0)):   # parts: [(material, verts, faces, uv or None)]
    V=[];Fc=[];MI=[];U=[]; me=bpy.data.meshes.new(name)
    for i,(n,v,f,uv) in enumerate(parts):
        o=len(V); V+=[(x-org[0],y-org[1],z-org[2]) for x,y,z in v]; Fc+=[tuple(o+j for j in q) for q in f]; MI+=[i]*len(f)
        U+=[uv[j] for q in f for j in q] if uv else boxuv(me,v,f,n) if n in TEX else [(0,0)]*sum(map(len,f)); me.materials.append(mat(n))
    me.from_pydata(V,[],Fc); me.polygons.foreach_set('material_index',MI); l=me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv',[c for p in U for c in p]); me.polygons.foreach_set('use_smooth',[True]*len(Fc)); me.update(); me.set_sharp_from_angle(angle=math.radians(38)); return me
cols={}
def link(o,coll):
    c=cols.get(coll)
    if not c: c=cols[coll]=bpy.data.collections.new(coll); sc.collection.children.link(c)
    c.objects.link(o); return o
G_={}
for (lv,n),(v,f) in sorted(M.items()): G_.setdefault(lv,[]).append((n,v,f,UV.get((lv,n))))
tri=lambda ps:sum(len(q)-2 for p in ps for q in p[2]); main=[]; T_={}; DO={}
for lv,ps in G_.items():
    if lv.startswith('T:'): T_[lv[2:]]=(mesh(lv,ps),tri(ps))
    elif lv[0]=='D' and lv[1:].isdigit(): d=DYN[int(lv[1:])]; o=bpy.data.objects.new(lv,mesh(lv,ps,d['o'])); o.location=d['o']; DO[lv]=link(o,'Moving parts'); main.append(o)
    else:
        for p in ps: o=link(bpy.data.objects.new(f'{lv}|{p[0]}',mesh(f'{lv}|{p[0]}',[p])),lv); main.append(o)
cm=bpy.data.meshes.new('COLLIDER'); cm.from_pydata(COL[0],[],COL[1]); co=link(bpy.data.objects.new('COLLIDER',cm),'Collider'); main.append(co)
tm=[]
for n,(me,_) in T_.items(): o=link(bpy.data.objects.new('T|'+n,me),'Library'); tm.append(o); main.append(o)
print('triangles building',sum(tri(p) for l,p in G_.items() if l[0]!='T'),'pieces',sum(T_[i[0]][1] for i in INST),'collider',sum(len(q)-2 for q in COL[1]))
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in main]
bpy.ops.export_scene.gltf(filepath=OUT+'.glb',export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_image_format='AUTO')
json.dump({'dyn':DYN,'inst':[[i[0],int(i[1]),*[round(c,3) for c in i[2:]]] for i in INST]},open(OUT+'.json','w'),separators=(',',':'))
for o in tm: bpy.data.objects.remove(o)
bpy.data.collections.remove(cols.pop('Library'))
for k,(n,lv,x,y,z,r) in enumerate(INST): o=bpy.data.objects.new(n,T_[n][0]); o.location=(x,y,z); o.rotation_euler=(0,0,math.radians(r)); link(o,f'{lv} Furniture')
co.hide_render=True; co.hide_viewport=True
# soft floor shadows for the browser version
if '--bake' in sys.argv:
    sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=40; w=bpy.data.worlds.new('w'); sc.world=w; w.light_settings.distance=1.1
    hid=[o for o in sc.objects if o.type=='MESH' and any(m and m.name in('glass','frost') for m in o.data.materials) and '|' in o.name]; [setattr(o,'hide_render',True) for o in hid]
    for k in range(4):
        im=bpy.data.images.new(f'ao{k}',1344,624); m=bpy.data.materials.new(f'ao{k}'); m.use_nodes=True; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=im; m.node_tree.nodes.active=t
        me=bpy.data.meshes.new('ao'); z=Z[k]+.012; me.from_pydata([(-8,-4,z),(48,-4,z),(48,22,z),(-8,22,z)],[],[(0,1,2,3)]); me.uv_layers.new().data.foreach_set('uv',[0,0,1,0,1,1,0,1]); me.materials.append(m); o=bpy.data.objects.new('ao',me); sc.collection.objects.link(o)
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.bake(type='AO',margin=2); im.filepath_raw=f'{OUT}_ao{k}.png'; im.file_format='PNG'; im.save(); bpy.data.objects.remove(o); bpy.data.images.remove(im); bpy.data.materials.remove(m)
    [setattr(o,'hide_render',False) for o in hid]
# elevator run on the timeline: every stop, doors open and close
FPS=24; sc.render.fps=FPS; t=1; stops=[0,1,2,3,2,1,0]; H=[0,5.3,8.55,11.8]
cabs=[DO[d['n']] for d in DYN if d['k'].startswith('cab')]; cd=[(DO[d['n']],d) for d in DYN if d['k']=='cabdoor']; ld={k:[(DO[d['n']],d) for d in DYN if d['g']==f'lift{k}'] for k in range(4)}
def key(o,f): o.keyframe_insert('location',frame=f)
def doors(k,f,op,z):
    for o,d in cd+ld[k]: q=z if d['k']=='cabdoor' else 0; o.location=(d['o'][0]+d['d'][0]*op,d['o'][1],d['o'][2]+q); key(o,f)
for i,k in enumerate(stops):
    z=H[k]
    for o in cabs: o.location=(o.location[0],o.location[1],z); key(o,t); key(o,t+84)
    doors(k,t,0,z); doors(k,t+18,1,z); doors(k,t+66,1,z); doors(k,t+84,0,z)
    if i<len(stops)-1: t+=84+int(FPS*(1+abs(H[stops[i+1]]-z)/1.6))
sc.frame_end=t+84; sc.frame_set(1)
s=bpy.data.lights.new('Sun','SUN'); s.energy=3.5; s.angle=.02; so=bpy.data.objects.new('Sun',s); so.rotation_euler=(math.radians(50),0,math.radians(-28)); sc.collection.objects.link(so)
w=bpy.data.worlds.new('Sky'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.72,.95,1); w.node_tree.nodes['Background'].inputs[1].default_value=.9
for n,loc,rot,lens in(('Front',(4,-48,9),(88,0,-20),28),('Hall',(16.5,5.2,1.7),(90,0,-50),20),('Cantine',(13.6,6,1.7),(92,0,62),20),('Cluster 1',(18.4,11.4,7.1),(84,0,108),20),('Playground 1',(31.2,8.6,7),(88,0,-85),20),('Events area',(31,12.6,13.6),(84,0,-120),20),('Lounge',(12.4,6.2,13.6),(82,0,70),20)):
    cam=bpy.data.cameras.new(n); cam.lens=lens; ca=bpy.data.objects.new(n,cam); ca.location=loc; ca.rotation_euler=[math.radians(a) for a in rot]; sc.collection.objects.link(ca); sc.camera=sc.camera or ca
bpy.ops.wm.save_as_mainfile(filepath=OUT+'.blend',compress=True)
