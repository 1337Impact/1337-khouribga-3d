# Makes light, web sized versions of the BlendSwap models. Run: v/bin/python assets.py <folder with imac.blend kb.blend mouse.blend yucca.blend chair.blend>
# The result is lib/lib.blend and three pictures in tex/. See ../CREDITS.md for the authors and licences.
import bpy,sys,math,os,bmesh,mathutils as M
from mathutils import Matrix,Vector
SRC=sys.argv[-1]; HERE=os.path.dirname(os.path.abspath(__file__)); os.makedirs(HERE+'/lib',exist_ok=True); OUTM={}
def load(f): bpy.ops.wm.open_mainfile(filepath=f'{SRC}/{f}.blend',load_ui=False,use_scripts=False)
def grab(names,xf,mods=True,drop=()):   # evaluated copies joined, moved by xf. returns [(material name, bmesh)]
    dg=bpy.context.evaluated_depsgraph_get(); out={}
    for n in names:
        o=bpy.data.objects[n]; me=bpy.data.meshes.new_from_object(o.evaluated_get(dg) if mods else o,depsgraph=dg); me.transform(xf@o.matrix_world)
        sl=[s.material.name if s.material else '' for s in o.material_slots] or ['']
        for i,m in enumerate(sl):
            if m in drop: continue
            b=bmesh.new(); b.from_mesh(me); bmesh.ops.delete(b,geom=[f for f in b.faces if f.material_index!=i],context='FACES')
            if len(b.faces): out.setdefault(m,[]).append(b)
            else: b.free()
    r={}
    for m,l in out.items():
        me=bpy.data.meshes.new('j'); J=bmesh.new()
        for b in l: b.to_mesh(me); J.from_mesh(me); b.free()
        r[m]=J
    return r
def dec(b,n):   # collapse to about n triangles
    bmesh.ops.triangulate(b,faces=b.faces); me=bpy.data.meshes.new('d'); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); b.to_mesh(me); t=len(me.polygons)
    if t<=n: return me
    o=bpy.data.objects.new('d',me); bpy.context.scene.collection.objects.link(o); m=o.modifiers.new('d','DECIMATE'); m.ratio=n/t; m.use_collapse_triangulate=True
    r=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); return r
def keep(name,parts):   # parts [(target material, mesh)] stored as plain data so it survives loading the next file
    L=[]
    for mat,me in parts:
        uv=me.uv_layers.active; L.append((mat,[tuple(v.co) for v in me.vertices],[tuple(p.vertices) for p in me.polygons],[tuple(uv.data[i].uv) for i in range(len(me.loops))] if uv else None))
    OUTM[name]=L; print(name,'triangles',sum(len(f)-2 for p in L for f in p[2]))
def topmap(me,x0,x1,y0,y1):   # picture mapped from above
    u=me.uv_layers.active or me.uv_layers.new()
    for l in me.loops: c=me.vertices[l.vertex_index].co; u.data[l.index].uv=((c.x-x0)/(x1-x0),(c.y-y0)/(y1-y0))
    return me
def boxes(L):
    b=bmesh.new()
    for x0,x1,y0,y1,z0,z1 in L:
        v=[b.verts.new((x,y,z)) for z in(z0,z1) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))]; [b.faces.new([v[i] for i in q]) for q in((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
    me=bpy.data.meshes.new('b'); b.to_mesh(me); return me
def shot(names,cx,cy,w,h,px,path,samples=64):   # flat picture from straight above
    sc=bpy.context.scene
    for o in bpy.data.objects:
        if o.type not in('EMPTY',): o.hide_render=o.name not in names
    sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.render.resolution_x=px; sc.render.resolution_y=round(px*h/w); sc.render.resolution_percentage=100; sc.render.use_compositing=False; sc.render.use_sequencer=False; sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=0; sc.view_settings.gamma=1
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); wd.node_tree.nodes['Background'].inputs[1].default_value=1
    c=bpy.data.cameras.new('t'); c.type='ORTHO'; c.ortho_scale=max(w,h); co=bpy.data.objects.new('t',c); co.location=(cx,cy,60); c.clip_end=200; sc.collection.objects.link(co); sc.camera=co; sc.render.image_settings.file_format='PNG'; sc.render.filepath=path; bpy.ops.render.render(write_still=True)

# ---- iMac 27, screen towards +x, 65 cm wide
load('imac'); o=bpy.data.objects['Plane']; rz=o.matrix_world.to_euler().z
def ext(ns): P=[bpy.data.objects[n].matrix_world@Vector(c) for n in ns for c in bpy.data.objects[n].bound_box]; return P
k=.65/(.528*11.43); c=bpy.data.objects['Plane'].matrix_world@Vector((0,0,0)); xf=Matrix.Rotation(math.radians(90),4,'Z')@Matrix.Rotation(-rz,4,'Z')@Matrix.Scale(k,4)@Matrix.Translation((-c.x,-c.y,0))
g=grab(['Plane','Plane.021','Circle','Circle.002'],xf,True,('Glass',)); s=grab(['Plane.002'],xf)
sil,bg=g['Silver'],g['Black Glass']; blk=g.get('Diffuse Black')
scr=dec(s['Screen'],9)
# screen picture upright, left to right for someone in front of it
u=scr.uv_layers.active or scr.uv_layers.new(); ys=[v.co.y for v in scr.vertices]; zs=[v.co.z for v in scr.vertices]
for l in scr.loops: v=scr.vertices[l.vertex_index].co; u.data[l.index].uv=((v.y-min(ys))/(max(ys)-min(ys)),(v.z-min(zs))/(max(zs)-min(zs)))
scr.transform(Matrix.Translation((.0012,0,0)))
for nm,a,b_,d in(('imac',7000,1500,500),('imac~lo',620,150,40)):
    P=[('imacalu',dec(sil.copy(),a)),('gloss',dec(bg.copy(),b_)),('img:imac:0.95:0',scr)]
    if blk and nm=='imac': P.append(('black',dec(blk.copy(),d)))
    keep(nm,P)
# ---- keyboard, typing side towards +x
load('kb'); K=['Cylinder.001','Plane.072','Circle','Circle.001']; e=bpy.data.objects['Plane.072'].matrix_world; W=.279/8.7
for l in[o for o in bpy.data.objects if o.type=='LIGHT']: l.hide_render=True
shot(K,0,0,8.8,4.2,1024,'/tmp/_kb.png' if not os.path.isdir(SRC+'/lib') else SRC+'/lib/kb.png')
R=Matrix.Rotation(math.radians(90),4,'Z')@Matrix.Scale(W,4)   # its near edge (-y) goes to +x
gk=grab(['Plane.072'],Matrix.Identity(4),False,('Led',)); bm=gk['Keys']; bm.verts.ensure_lookup_table(); seen=set(); keys=[]
for v0 in bm.verts:   # one box per key
    if v0 in seen: continue
    st=[v0]; seen.add(v0); isl=[]
    while st:
        v=st.pop(); isl.append(v.co.copy())
        for ed in v.link_edges:
            q=ed.other_vert(v)
            if q not in seen: seen.add(q); st.append(q)
    a=[min(c[i] for c in isl) for i in range(3)]; b=[max(c[i] for c in isl) for i in range(3)]; keys.append((a,b))
print('keys',len(keys))
def kbmesh(full):
    zt=lambda y:.11+(y+1.9)/3.24*.40   # the case rises to the back
    b=bmesh.new(); pr=[(-1.98,0),(-1.98,.09),(1.55,zt(1.55)-.03),(1.98,.5),(2.02,.3),(1.95,.03)]
    L=[b.verts.new((-4.36,y,z)) for y,z in pr]; Q=[b.verts.new((4.36,y,z)) for y,z in pr]; n=len(pr); b.faces.new(L); b.faces.new(list(reversed(Q))); [b.faces.new([L[i],Q[i],Q[(i+1)%n],L[(i+1)%n]]) for i in range(n)]
    if full:
        for a,c in keys:
            if c[0]-a[0]<.15: continue
            y0,y1=a[1]+.02,c[1]-.02; x0,x1=a[0]+.02,c[0]-.02; i=.025; h=.075
            lo=[b.verts.new((x,y,zt(y)-.03)) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))]; hi=[b.verts.new((x,y,zt(y)+h-.03)) for x,y in((x0+i,y0+i),(x1-i,y0+i),(x1-i,y1-i),(x0+i,y1-i))]
            md=[b.verts.new((x,y,zt(y)+h-.055)) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))]
            b.faces.new(hi); [b.faces.new([p[j],p[(j+1)%4],q[(j+1)%4],q[j]]) for p,q in((lo,md),(md,hi)) for j in range(4)]
    bmesh.ops.recalc_face_normals(b,faces=b.faces); me=bpy.data.meshes.new('k'); b.to_mesh(me); topmap(me,-4.4,4.4,-2.1,2.1); me.transform(R); return me
keep('kb',[('img:kb:0:0',kbmesh(True))]); keep('kb~lo',[('img:kb:0:0',kbmesh(False))])
# ---- mouse, 11 cm long, buttons towards -x (away from the person)
load('mouse'); N='Magic Mouse'; shot([N],0,0,3.0,5.9,256,SRC+'/lib/mouse.png'); W=.1135/5.86
g=grab([N],Matrix.Identity(4),True,('plastic_green','sensor','switch_top','chrome')); J=bmesh.new(); t=bpy.data.meshes.new('t')
for m in g: g[m].to_mesh(t); J.from_mesh(t)
E=bpy.data.objects[N].matrix_world.to_euler(); 
for nm,a in(('mouse',900),('mouse~lo',90)): me=dec(J.copy(),a); topmap(me,-1.5,1.5,-2.95,2.95); me.transform(Matrix.Rotation(math.radians(90),4,'Z')@Matrix.Scale(W,4)); keep(nm,[('img:mouse:0:0',me)])
# ---- office chair, seat towards +x
load('chair'); A=['Column','Cube.001','Front adjuster thing','Legs','Mesh Seat','Seat and Back and Arm Supp','Seat Frame','Wtf is this','Wtf is this shell']; A=[o.name for o in bpy.data.objects if o.type=='MESH' and any(o.name.startswith(a[:20]) for a in A)]
for o in bpy.data.objects:
    for m in o.modifiers:
        if m.type=='SUBSURF': m.levels=min(m.levels,1)
        if m.type=='SOLIDIFY' and o.name.startswith('Mesh'): m.show_viewport=False
ms=bpy.data.objects['Mesh Seat']; P=[ms.matrix_world@v.co for v in ms.data.vertices]; top=[p for p in P if p.z>.95]; c=bpy.data.objects['Column'].matrix_world.translation; bk=sum(top,Vector())/len(top)-c; ang=math.atan2(-bk.y,-bk.x)
xf=Matrix.Rotation(-ang,4,'Z')@Matrix.Translation((-c.x,-c.y,0)); g=grab(A,xf); print({m:len(b.faces) for m,b in g.items()})
for nm,f in(('office',1),('office~lo',0)):
    T=[]
    for m,b in g.items():
        n={'Legs':(5200,520),'Mesh':(900,150),'Wheels':(900,110),'Black Coated Metal':(700,60),'Armrest Foam':(500,90)}.get(m,(60,0))[1-f]
        if n: T.append((('chairmesh' if m=='Mesh' else 'plastic'),dec(b.copy(),n)))
    keep(nm,T)
# ---- yucca in a tall white pot
load('yucca'); g1=grab(['Spike plant_1','Spike trunk_2'],Matrix.Identity(4)); g2=grab(['Spike plant_2','Spike trunk_1'],Matrix.Identity(4)); G={**g1,**g2}; S=1.62/11.3
xf=Matrix.Scale(S,4)@Matrix.Translation((-.45,-.4,-2.9)); 
def tr(b,n): me=dec(b.copy(),n); me.transform(xf); return me
leaf=[tr(G['Material.018'],1500),tr(G['Material.009'],1200)]; tk=[tr(G['Material'],260),tr(G['Material.008'],200)]
def up(me,z): me.transform(Matrix.Translation((0,0,z))); return me
keep('yuccatop',[('img:yleaf:0:0',up(m,.66)) for m in leaf]+[('img:ybark:0:0',up(m,.66)) for m in tk])
for im,n in(('grass_blade.jpg','yleaf'),('pine-tree-bark-texture.jpg','ybark')):
    I=bpy.data.images[im]; I=I.copy(); w,h=I.size; q=512/max(w,h); I.scale(max(8,round(w*q)),max(8,round(h*q))); I.filepath_raw=f'{SRC}/lib/{n}.png'; I.file_format='PNG'; I.save()
# ---- write the library
bpy.ops.wm.read_factory_settings(use_empty=True)
for n,L in OUTM.items():
    me=bpy.data.meshes.new(n); V=[];F=[];MI=[];U=[]
    for i,(m,v,f,uv) in enumerate(L):
        o=len(V); V+=v; F+=[tuple(o+j for j in q) for q in f]; MI+=[i]*len(f); U+=uv or [(0,0)]*sum(map(len,f)); me.materials.append(bpy.data.materials.get(m) or bpy.data.materials.new(m))
    me.from_pydata(V,[],F); me.polygons.foreach_set('material_index',MI); l=me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv',[c for p in U for c in p]); me.use_fake_user=True; me.update()
bpy.ops.wm.save_as_mainfile(filepath=HERE+'/lib/lib.blend',compress=True)
# Phase 5A: after rebuilding the library, re-apply the Cluster-Peripherals keyboard and mouse (lib/import_peripherals.py)
# so a future run of assets.py never silently restores the old BlendSwap peripherals. The script keeps every other mesh.
if os.path.exists(HERE+'/assets/cluster-peripherals/Cluster-Peripherals.blend'):
    exec(compile(open(HERE+'/lib/import_peripherals.py').read(),'lib/import_peripherals.py','exec'),{'__file__':HERE+'/lib/import_peripherals.py','__name__':'__main__'})
