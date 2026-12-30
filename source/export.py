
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
    pic={}
    if tx:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=image(tx)
        if em: nt.links.new(t.outputs[0],s.inputs['Emission Color']); s.inputs['Emission Color'].default_value=(1,1,1,1); s.inputs['Emission Strength'].default_value=em; s.inputs['Base Color'].default_value=(.02,.02,.02,1); s.inputs['Roughness'].default_value=.25; pic['emissive']=tx
        else: nt.links.new(t.outputs[0],s.inputs['Base Color']); s.inputs['Base Color'].default_value=(1,1,1,1); pic['map']=tx
        if al=='1': nt.links.new(t.outputs[1],s.inputs['Alpha'])
    if n in REL: rn,rs=REL[n]; q=nt.nodes.new('ShaderNodeTexImage'); q.image=image(rn); q.image.colorspace_settings.name='Non-Color'; w=nt.nodes.new('ShaderNodeNormalMap'); w.inputs[0].default_value=rs; nt.links.new(q.outputs[0],w.inputs[1]); nt.links.new(w.outputs[0],s.inputs['Normal']); pic['normal']=rn; (pic.update(bump=float(rs)) if rs!=1 else None)
    if pic: m['pic']=pic
    if gl: s.inputs['Emission Color'].default_value=(*c,1); s.inputs['Emission Strength'].default_value=gl
    if a<1 or al=='1': m.surface_render_method='BLENDED'
    bm[n]=m; return m
def boxuv(v,f,n):   # picture laid flat on each face, never mirrored
    _,sx,sz,z0=TEX[n]; out=[]
    for q in f:
        a,b_,c=v[q[0]],v[q[1]],v[q[2]]; u=[b_[i]-a[i] for i in range(3)]; w=[c[i]-a[i] for i in range(3)]; N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]; A=[abs(i) for i in N]; k=A.index(max(A)); g=1 if (N[0]>0 if k==0 else N[1]<0) else -1
        for i in q: x,y,z=v[i]; out.append((x/sx,y/sz) if k==2 else (g*(y if k==0 else x)/sx,(z-z0)/sz))
    return out
def mesh(name,parts,org=(0,0,0)):   # parts: [(material, verts, faces, uv or None)]
    V=[];Fc=[];MI=[];U=[]; me=bpy.data.meshes.new(name)
    for i,(n,v,f,uv) in enumerate(parts):
        o=len(V); V+=[(x-org[0],y-org[1],z-org[2]) for x,y,z in v]; Fc+=[tuple(o+j for j in q) for q in f]; MI+=[i]*len(f)
        U+=uv if uv and not isinstance(uv[0][0],tuple) and len(uv)==sum(map(len,f)) else [uv[j] for q in f for j in q] if uv else boxuv(v,f,n) if n in TEX else [(0,0)]*sum(map(len,f)); me.materials.append(mat(n))
    me.from_pydata(V,[],Fc); me.polygons.foreach_set('material_index',MI); l=me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv',[c for p in U for c in p]); me.polygons.foreach_set('use_smooth',[True]*len(Fc)); me.update(); me.set_sharp_from_angle(angle=math.radians(75 if name[:4]=='T:o_' or name[:6] in('T:tree','T:palm') else 38)); return me
from mathutils import Matrix
with bpy.data.libraries.load(HERE+'/lib/lib.blend') as (src,dst): dst.meshes=list(src.meshes)
LM={m.name:m for m in dst.meshes}
def libparts(L,lo,swap={}):
    out=[]
    for n,x,y,z,r,s in L:
        me=LM.get(n+'~lo' if lo else n) or LM[n]; X=Matrix.Translation((x,y,z))@Matrix.Rotation(math.radians(r),4,'Z')@Matrix.Scale(s,4); vs=[tuple(X@v.co) for v in me.vertices]; uv=me.uv_layers.active.data
        for i,m in enumerate(me.materials):
            mn=m.name.split('.00')[0]; mn=swap.get(mn,mn); ps=[p for p in me.polygons if p.material_index==i]
            if not ps: continue
            ids=sorted({j for p in ps for j in p.vertices}); q={j:k for k,j in enumerate(ids)}; out.append((mn,[vs[j] for j in ids],[tuple(q[j] for j in p.vertices) for p in ps],None if mn in TEX else [tuple(uv[k].uv) for p in ps for k in p.loop_indices]))
    return out
SOFT={'palm','tree','jet','snack','disc','discw','ring','tube','star','sqlamp','framelamp','spot','boxbaf','bafb','bafl','bafw','imac','snackc','coffee','coffeeart','chess'}|{n for n in FOOT if n[:5]=='item_'}
import bmesh,numpy as np
def soften(ps):   # small rounded edges, so light catches them (in-memory bmesh, no depsgraph rebuild)
    out=[]; ang=math.radians(52)
    for n,v,f,uv in ps:
        if n.startswith('img:'): out.append((n,v,f,uv)); continue
        bm_=bmesh.new()
        for co in v: bm_.verts.new(co)
        bm_.verts.ensure_lookup_table()
        for q in f:
            try: bm_.faces.new([bm_.verts[i] for i in q])
            except ValueError: pass
        bm_.normal_update()
        edges=[e for e in bm_.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>ang]
        if edges: bmesh.ops.bevel(bm_,geom=edges,offset=.007,offset_type='OFFSET',segments=2,profile=.5,affect='EDGES',clamp_overlap=True)
        bm_.verts.index_update()
        out.append((n,[tuple(x.co) for x in bm_.verts],[tuple(x.index for x in p.verts) for p in bm_.faces],None)); bm_.free()
    return out
cols={}
def link(o,coll):
    c=cols.get(coll)
    if not c: c=cols[coll]=bpy.data.collections.new(coll); sc.collection.children.link(c)
    c.objects.link(o); return o
G_={}
for (lv,n),(v,f) in sorted(M.items()): G_.setdefault(lv,[]).append((n,v,f,UV.get((lv,n))))
tri=lambda ps:sum(len(q)-2 for p in ps for q in p[2]); main=[]; T_={}; DO={}; STAT=[]
for n in LIB: G_.setdefault('T:'+n,[])
for lv,ps in G_.items():
    if lv.startswith('T:'):
        n=lv[2:]; ps=ps if n in SOFT or n[:2]=='o_' or n[-3:]=='~lo' else soften(ps)
        if n in LIB:
            sw={'chairmesh':'baf'} if n=='bluechair' else {}; ps=ps+libparts(LIB[n],False,sw)
            if any(k[0]+'~lo' in LM for k in LIB[n]): lo=libparts(LIB[n],True,sw); T_[n+'~lo']=(mesh(lv+'~lo',lo),tri(lo))
        T_[n]=(mesh(lv,ps),tri(ps))
    elif lv[0]=='D' and lv[1:].isdigit(): d=DYN[int(lv[1:])]; o=bpy.data.objects.new(lv,mesh(lv,ps,d['o'])); o.location=d['o']; DO[lv]=link(o,'Moving parts'); main.append(o)
    else:
        for p in ps: o=link(bpy.data.objects.new(f'{lv}|{p[0]}',mesh(f'{lv}|{p[0]}',[p])),lv); main.append(o); STAT.append((lv,p[0],o))
# room for baked light: every flat face gets its own patch in the light picture of its floor
def charts(me):   # flat faces one by one. the sides of round things roll out into one strip
    E={}; P=me.polygons; V=me.vertices
    for p in P:
        for k in p.edge_keys: E.setdefault(k,[]).append(p.index)
    seen=set()
    for p0 in P:
        if p0.index in seen: continue
        vs=[V[i].co for i in p0.vertices]; e=max(((vs[(i+1)%len(vs)]-vs[i]) for i in range(len(vs))),key=lambda q:q.length); seen.add(p0.index)
        if e.length<1e-6: continue
        ax=None
        for k in p0.edge_keys:   # is there a neighbour that bends a little? then its shared edge is the axis
            for j in E[k]:
                if j!=p0.index and j not in seen and len(E[k])==2 and .02<p0.normal.angle(P[j].normal,9)<.75: q=(V[k[1]].co-V[k[0]].co); ax=q.normalized() if ax is None or q.length>ax_l else ax; ax_l=q.length
        if ax is None:
            e=e.normalized(); f=p0.normal.cross(e); yield [(p0,[(v.dot(e),v.dot(f)) for v in vs])]; continue
        s=ax.cross(p0.normal).normalized(); out=[(p0,[(v.dot(s),v.dot(ax)) for v in vs])]; todo=[(p0,out[0][1])]
        while todo:
            p,c=todo.pop(0); at=dict(zip(p.vertices,c))
            for k in p.edge_keys:
                d=V[k[1]].co-V[k[0]].co
                if len(E[k])!=2 or d.length<1e-6 or abs(d.normalized().dot(ax))<.9995: continue
                j=[x for x in E[k] if x!=p.index]
                if not j or j[0] in seen: continue
                q=P[j[0]]
                if abs(q.normal.dot(ax))>.02 or q.normal.angle(p.normal,9)>.75: continue
                x0=at[k[0]][0]; side=1 if sum(x for x,_ in c)/len(c)<x0 else -1; o=V[k[0]].co; l=[(x0+side*((V[i].co-o)-ax*(V[i].co-o).dot(ax)).length,V[i].co.dot(ax)) for i in q.vertices]; seen.add(q.index); out.append((q,l)); todo.append((q,l))
        yield out
def inside(x,y): return (y-ff(x))>-.05 and (rf(x)-y)>-.05 and x-eL(y)>-.05 and eR(y)-x>-.05
NOLM={'glass','frost','water','o_water','lamp','glow','led','bulb','scr','o_hnet','o_spoil','o_d_led','o_d_frost'}; ATL={}; HX={}; SIZE=2048; GRD=[[],[],[],[],[]]
for lv,n,o in STAT:
    if n in NOLM or n.startswith('img:') and float(n.split(':')[2])>0: continue
    a={'0 Outside':'site','0 Around':'around','0 Town':'town','0 Home':'home','0 Yard':'yard'}[lv] if lv in('0 Outside','0 Around','0 Town','0 Home','0 Yard') else 'arcade' if lv in('0 Arcade','4 Roof') else 'park' if lv[0]=='5' else ('room' if lv[2:] in('RoomA','RoomB','Door') else 'dorm') if lv[0]=='6' else lv[0]; me=o.data; me.uv_layers.new(name='Light'); o['atlas']=a
    if a=='yard':   # the ground of the student residence, and the land beyond everything
        for p in me.polygons: GRD[4 if p.area>9e3 else 3].extend((me,i,*me.vertices[me.loops[i].vertex_index].co[:2]) for i in p.loop_indices)
        continue
    if a=='around':   # the ground is one flat picture from above, in three steps of detail
        for p in me.polygons: k=0 if -75<p.center.x<75 and -100<p.center.y<22 else 1 if -160<p.center.x<112 and -195<p.center.y<116 else 2; GRD[k].extend((me,i,*me.vertices[me.loops[i].vertex_index].co[:2]) for i in p.loop_indices)
        continue
    for grp in charts(me):
        ps=[q for q,_ in grp]; A_=sum(q.area for q in ps)
        if A_<1e-9: continue
        u=[c[0] for _,l in grp for c in l]; w=[c[1] for _,l in grp for c in l]; p=max(ps,key=lambda q:q.area); N_=p.normal; c=p.center+N_*.12; m=1
        if a=='town': m=.12 if n.startswith('o_lou') else .3 if n in('o_soffit','o_grille','o_sand','o_cream2','o_rust') or not(-142<p.center.x<20 and -100<p.center.y<22) else 1
        elif a=='home': m=.15 if n in('o_slat','o_hbox','o_lou3','steel','steelD','alu','grey','o_hgrey','o_hblue') else .4 if n in('o_hroof','o_conc','o_pane') or N_.z<-.5 or c.z>14.6 else .1 if hfarp(p.center) else 1
        elif a in('site','arcade'): m=.12 if n.startswith('o_lou') else .6 if n!='plaza' or -30<p.center.x<72 and -62<p.center.y<30 else .01
        elif a=='park': m=.02 if N_.z<-.9 and n=='p_floor' or n in('p_wall','p_floor') and (c.x<PX0-.1 or c.x>PX1+.1 or c.y<PY0-.1 or c.y>PY1+.3 and not PT0-.1<c.x<PT1+.1) else .3 if N_.z<-.5 or n in('steel','steelD','red','dark') else 1
        elif a in('room','dorm'): m=1 if A_>.25 else .7 if A_>.03 else .4   # each part lies around its own zero
        elif not inside(c.x,c.y): m=.45
        elif abs(N_.z)<.1 and A_<.02: m=.6
        if n=='plaza' and N_.z<.9 or lv[2:]=='Floor' and N_.z<-.5 and n not in('slab','dark'): m=.02
        HX.setdefault(a,[]).append((n,round(c.x,2),round(c.y,2),round(c.z,2))); ATL.setdefault(a,[]).append((max(u)-min(u),max(w)-min(w),m,me,[i for q in ps for i in q.loop_indices],[(x-min(u),y-min(w)) for x,y in zip(u,w)]))
for k,L in enumerate(GRD):
    if L: xs,ys=[q[2] for q in L],[q[3] for q in L]; x0_,y0_=min(xs),min(ys); a='around' if k<3 else 'yard'; HX.setdefault(a,[]).append((k,len(L),round(sum(xs),1),round(sum(ys),1))); ATL.setdefault(a,[]).append((max(xs)-x0_,max(ys)-y0_,(1,.5,.04,1,.02)[k],None,[(q[0].name,q[1]) for q in L],[(q[2]-x0_,q[3]-y0_) for q in L]))
def pack(L,d,W):
    it=sorted(((min(W-4,math.ceil(w*d*m))+3,math.ceil(h*d*m)+3,i) for i,(w,h,m,*_) in enumerate(L)),key=lambda q:-q[1]); x=y=H=0; P={}
    for w,h,i in it:
        if x+w>W: x=0; y+=H; H=0
        if not H: H=h
        if y+h>W: return None
        P[i]=(x,y,w,h); x+=w
    return P
import hashlib; LAY={}; SIZES={'site':1024,'around':3072}
for a,L in ATL.items():
    SIZE=SIZES.get(a,2048)
    lo,hi,best=1,400,None
    for _ in range(14):
        d=(lo+hi)/2; P_=pack(L,d,SIZE)
        if P_: lo,best=d,(d,P_)
        else: hi=d
    d,P_=best; LAY[a]=hashlib.md5(repr((sorted((i,*P_[i]) for i in P_),HX[a])).encode()).hexdigest()[:12]; print('light picture',a,'faces',len(L),'texels per metre',round(d,1))
    for i,(w,h,m,me,li_,uv) in enumerate(L):
        x,y,pw,ph=P_[i]; k=d*m; sx_=min(k,(pw-3)/max(w,1e-9)); l=me and me.uv_layers['Light'].data; g_={} if me else {n:bpy.data.meshes[n].uv_layers['Light'].data for n in {q[0] for q in li_}}
        for li,(u,v) in zip(li_,uv): (l[li] if l else g_[li[0]][li[1]]).uv=((x+1.5+u*sx_)/SIZE,(y+1.5+v*k)/SIZE)
cm=bpy.data.meshes.new('COLLIDER'); cm.from_pydata(COL[0],[],COL[1]); cm.polygons.foreach_set('use_smooth',[True]*len(COL[1])); co=link(bpy.data.objects.new('COLLIDER',cm),'Collider'); main.append(co)
tm=[]
for n,(me,_) in T_.items(): o=link(bpy.data.objects.new('T|'+n,me),'Library'); tm.append(o); main.append(o)
ao_dir=os.path.join(os.path.dirname(os.path.abspath(OUT)),'ao_cache'); os.makedirs(ao_dir,exist_ok=True); ao_mem={}; ao_ready=False; gp=None
def ao_hash(me):
    h=hashlib.md5(b'ao24_0.45_v1')
    v=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',v); h.update(v.tobytes())
    l=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',l); h.update(l.tobytes())
    p=np.empty(len(me.polygons),'i4'); me.polygons.foreach_get('loop_total',p); h.update(p.tobytes())
    return h.hexdigest()[:16]
for o in tm:
    n=o.name[2:]
    if n in SOFT-{'imac','chess'} or n[:2]=='o_' or n[-3:]=='~lo': continue
    me=o.data; ca=me.color_attributes.new('Col','BYTE_COLOR','POINT'); me.color_attributes.active_color=ca
    h=ao_hash(me); cf=os.path.join(ao_dir,h+'.npy'); q=ao_mem.get(h)
    if q is None and os.path.exists(cf):
        try:
            q=np.load(cf)
            if len(q)!=4*len(ca.data): q=None
        except Exception: q=None
    if q is None:
        if not ao_ready:
            sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=24; w=bpy.data.worlds.new('ao'); sc.world=w; w.light_settings.distance=.45
            gpm=bpy.data.meshes.new('gp'); gpm.from_pydata([(-4,-4,-.001),(4,-4,-.001),(4,4,-.001),(-4,4,-.001)],[],[(0,1,2,3)]); gp=bpy.data.objects.new('gp',gpm); sc.collection.objects.link(gp)
            for u in main: u.hide_render=True
            ao_ready=True
        o.hide_render=False; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
        bpy.ops.object.bake(type='AO',target='VERTEX_COLORS'); o.hide_render=True
        q=np.empty(4*len(ca.data),'f4'); ca.data.foreach_get('color',q); q=q.reshape(-1,4); q[:,:3]=.28+.72*np.minimum(1.0,q[:,:3]*1.05); q[:,3]=1.0; q=q.ravel()
        np.save(cf,q)
    ao_mem[h]=q; ca.data.foreach_set('color',q)
if ao_ready: bpy.data.objects.remove(gp); [setattr(o,'hide_render',False) for o in main]
json.dump(LAY,open(OUT+'_layout.json','w'))   # says which light pictures still fit
print('triangles building',sum(tri(p) for l,p in G_.items() if l[0]!='T'),'pieces',sum(T_[i[0]][1] for i in INST),'collider',sum(len(q)-2 for q in COL[1]))
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in main]
bpy.ops.export_scene.gltf(filepath=OUT+'.glb',export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_extras=True,export_image_format='NONE',export_vertex_color='ACTIVE',export_active_vertex_color_when_no_material=True)
json.dump(DORMCOL,open(os.path.dirname(OUT)+'/dormcol.json','w'),separators=(',',':'))   # what stops you in there, for dorm.js
json.dump({'dyn':DYN,'inst':[[i[0],int(i[1]),*[round(c,3) for c in i[2:]]] for i in INST],'lamps':NL,'dorm':DORM},open(OUT+'.json','w'),separators=(',',':'))
for lv,n,o in STAT:   # the page puts the inside of the residence where it needs it. here it stands where its light is baked
    if lv in HPLACE: x,y,z,r_=HPLACE[lv]; o.location=(x,y,z); o.rotation_euler=(0,0,math.radians(r_))
for o in tm: bpy.data.objects.remove(o)
bpy.data.collections.remove(cols.pop('Library'))
for k,(n,lv,x,y,z,r,*s_) in enumerate(INST): o=bpy.data.objects.new(n,T_[n][0]); o.location=(x,y,z); o.scale=(s_[0] if s_ else 1,)*3; o.rotation_euler=(0,0,math.radians(r)); link(o,f'{lv} Furniture')
co.hide_render=True; co.hide_viewport=True
# elevator run on the timeline: every stop, doors open and close
FPS=24; sc.render.fps=FPS; t=1; stops=[0,1,2,3,2,1,0,4,0]; H=[0,5.3,8.55,11.8,-3.5]
cabs=[DO[d['n']] for d in DYN if d['k'].startswith('cab')]; cd=[(DO[d['n']],d) for d in DYN if d['k']=='cabdoor']; ld={k:[(DO[d['n']],d) for d in DYN if d['g']==f'lift{k}'] for k in range(5)}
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
