# Makes light, web sized versions of the cars, the motorbike and the bicycle. Run: v/bin/python -I rides.py <folder with golf.blend m4.blend getz.blend moto.blend bike.blend>
# Writes out/rides.json and out/rides.raw. rides.mjs packs them into lib/rides.bin, which the page loads. You only need it to change a vehicle.
# A vehicle stands on z 0 and looks along +y, its middle between the axles. One mesh for all plain parts: the colour, the shine and the metal sit in its corners.
# The fourth colour value says what a corner is: 0 plain, 1 paint, 2 head lamp, 3 tail lamp, 4 cloth of the rider
import bpy,bmesh,sys,os,json,math
import numpy as np
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
SRC=sys.argv[-1]; ONLY=os.environ.get('RIDE','').split(',') if os.environ.get('RIDE') else None
RUB=((.012,.012,.013),.86,0,0); BLK=((.018,.018,.02),.5,0,0); GLOSS=((.008,.008,.009),.12,0,0); CHR=((.75,.76,.78),.12,1,0); ALU=((.55,.56,.58),.3,1,0); INT=((.05,.05,.055),.85,0,0); PAINT=((1,1,1),.3,0,1); HEAD=((.9,.92,1),.1,.3,2); TAIL=((.55,.012,.01),.18,0,3); AMB=((.9,.25,.02),.2,0,0); GLASS='glass'; MIR=((.7,.75,.8),.03,1,0); UND=((.012,.012,.012),.95,0,0)
def m4(n):
    if n.startswith('car_paint'): return PAINT
    return {'Black_mat':BLK,'Solid_black':UND,'Piano_Black':GLOSS,'glass':GLASS,'chrome':CHR,'chrome_headlight':ALU,'chrome_red':TAIL,'rearlight_red':TAIL,'tailights':TAIL,'light':HEAD,'light_blue':HEAD,'Material':HEAD,'Miror':MIR,'Reflectors':ALU,'Interior':INT,'rim':((.16,.165,.17),.25,1,0),'rim.001':BLK,'rim_screw.001':ALU,'tire_rubber':RUB,'BMWBlue':((.06,.3,.79),.3,0,0),'BMWWhite':((.9,.9,.9),.3,0,0),'BMWSilver':ALU}.get(n,BLK)
def golf(n): return {'Carpaint':PAINT,'Chrome':CHR,'Alloys':ALU,'Glass-light-cover':GLASS,'Headlight1':HEAD,'Headlight2':HEAD,'Plates':None,'Rear-lights':TAIL,'Wheel-centre':ALU,'Wheel-nuts':ALU,'Brake-discs':ALU,'Windows-glass':((.006,.007,.008),.04,0,0),'Wing-mirror':MIR,'Car-undercarriage':UND,'Clay-Shader-white.001':UND}.get(n,BLK)
def getz(n):
    for k,v in (('Основная краска',PAINT),('Стекло',GLASS),('Дефлектора',GLOSS),('Белая',HEAD),('Белые фон',((.8,.8,.82),.12,1,0)),('Желт',AMB),('Крас',TAIL),('Металл для',ALU),('Темный',((.1,.1,.1),.3,1,0)),('Металл',CHR),('Зеркало',MIR),('Номера',None),('Арки',UND),('Светлый',((.35,.33,.3),.8,0,0)),('Серый',((.2,.2,.2),.7,0,0)),('Сиденья св',((.16,.17,.21),.95,0,0)),('Сиденья',((.05,.06,.07),.95,0,0)),('Аварийка',TAIL)):
        if n.startswith(k): return v
    return BLK
def moto(n):
    if n.startswith('METALred'): return PAINT
    if n.startswith(('TIRE','Material.012','Material.013')): return RUB
    if n.startswith('PLASTIC BLACK.003'): return TAIL
    if n.startswith('PLASTIC BLACK'): return BLK
    if n.startswith('METAL BLACK'): return GLOSS
    return {'metal_black':((.8,.58,.12),.28,.9,0),'metal_black.001':BLK,'metal_black.002':BLK,'cep':((.2,.17,.14),.3,1,0),'cep.001':((.08,.08,.08),.3,1,0),'GLASS':None,'front_light':HEAD,'FLASH WITHE FRONT':HEAD,'flash WIGHT.001':((.8,.7,.5),.6,0,0),'flash red':TAIL,'flash':AMB,'PLASTIC wight':((.85,.85,.85),.3,0,0),'PLASTIC YELOO':((.8,.55,.05),.6,0,0),'Material.001':((.42,.42,.43),.5,.9,0),'Material.019':ALU,'Material.015':BLK,'Material.022':BLK,'Material.023':((.5,.5,.5),.5,0,0),'gauge_rpm_silver':ALU,'METAL SELVER 1':CHR,'metal_silver':ALU}.get(n,CHR if n.startswith('Material') else BLK)
def bike(n): return {'metal':PAINT,'Chrome':((.6,.61,.63),.2,1,0),'chrome2':((.5,.51,.53),.34,1,0),'metal3':ALU,'opona':RUB,'obrecz':((.05,.05,.055),.32,.8,0),'silverplastic':ALU,'redplastic':((.3,.01,.01),.4,0,0),'q':TAIL,'black metal':((.03,.03,.032),.35,.6,0),'black metal 2':((.03,.03,.032),.45,.6,0)}.get(n,BLK)

# ---------------------------------------------------------------- reading a file
def load(f,skip,size,turn,mat,want,part,level=1):
    """every visible object as pieces: (part, points, faces, corner normals, material of each face), already turned, scaled and thinned"""
    bpy.ops.wm.open_mainfile(filepath=f,load_ui=False,use_scripts=False); s=bpy.context.scene; bpy.context.preferences.filepaths.use_scripts_auto_execute=False
    P=[]
    for o in list(s.objects):
        if o.type not in('MESH','CURVE','SURFACE','FONT') or o.hide_render or o.name in skip or any(o.name.startswith(k[:-1]) for k in skip if k.endswith('*')): continue
        raw=len(o.data.polygons) if o.type=='MESH' else 0
        for m in o.modifiers:
            if m.type=='SUBSURF': m.levels=m.render_levels=min(max(m.levels,m.render_levels),level if raw>140 else level+1)
            if m.type in('BEVEL',) and raw>60: m.show_viewport=False
        if o.type!='MESH' and hasattr(o.data,'resolution_u'): o.data.resolution_u=min(o.data.resolution_u,6); o.data.bevel_resolution=min(o.data.bevel_resolution,2)
        P.append(o)
    dg=bpy.context.evaluated_depsgraph_get(); dg.update(); T=[]
    for o in P:
        e=o.evaluated_get(dg); me=bpy.data.meshes.new_from_object(e,preserve_all_data_layers=False,depsgraph=dg)
        if not me or not me.polygons: continue
        me.transform(turn@o.matrix_world);
        if o.matrix_world.determinant()<0: me.flip_normals()
        n=[m.name if m else '' for m in me.materials] or ['']; T.append((o.name,me,n))
    area=[sum(p.area for p in me.polygons)*size*size for _,me,_ in T]; tris=[sum(len(p.vertices)-2 for p in me.polygons) for _,me,_ in T]
    w=[a**.55*(3.2 if part(name,size) in('front','rear') else 1) for a,(name,_,_) in zip(area,T)]; k=want/sum(w)
    for _ in range(12): k*=want/sum(min(t,k*x) for t,x in zip(tris,w)) if sum(min(t,k*x) for t,x in zip(tris,w))<want else 1
    out=[]; col=bpy.data.collections.new('x'); s.collection.children.link(col)
    for (name,me,n),t,x in zip(T,tris,w):
        goal=max(12,k*x); src=me; hi=None
        smooth(me)
        if t>goal*1.05:
            hi=me.copy(); o=bpy.data.objects.new('t',me); col.objects.link(o); d=o.modifiers.new('d','DECIMATE'); d.ratio=goal/t; g=bpy.context.evaluated_depsgraph_get(); g.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(g)); inside(me,hi); smooth(me)
        if len(me.polygons): out+=[(part(name,size),*arrays(me,hi,size),[mat(z) for z in n])]
    return out
def inside(me,hi,guard=False):
    q=np.array([v.co[:] for v in hi.vertices]); lo,up=q.min(0),q.max(0); e=(up-lo).max()*.02+1e-6; E=np.array([v.vertices[:] for v in hi.edges]); long=max(np.linalg.norm(q[E[:,0]]-q[E[:,1]],axis=1).max()*2.5,np.linalg.norm(up-lo)*.12); bm=bmesh.new(); bm.from_mesh(me);
    bad=[v for v in bm.verts if any(v.co[i]<lo[i]-e or v.co[i]>up[i]+e for i in range(3))]; bmesh.ops.delete(bm,geom=bad,context='VERTS'); guard and bmesh.ops.delete(bm,geom=[e for e in bm.edges if e.calc_length()>long],context='EDGES'); bm.to_mesh(me); bm.free()
def smooth(me,ang=38):
    me.shade_smooth(); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces)
    for e in bm.edges: e.smooth=len(e.link_faces)==2 and e.calc_face_angle(3)<math.radians(ang)
    bm.to_mesh(me); bm.free()
def arrays(me,hi,size):
    V=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',V); V=V.reshape(-1,3)*size; F=np.empty(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',F); F=F.reshape(-1,3)
    N=np.array([c.vector[:] for c in me.corner_normals],np.float32).reshape(-1,3,3); M=np.empty(len(me.polygons),np.int32); me.polygons.foreach_get('material_index',M)
    N0=N.copy()
    if hi:   # take the normals of the full shape, or the paint looks dented
        b=BVHTree.FromPolygons([v.co[:] for v in hi.vertices],[p.vertices[:] for p in hi.polygons]); H=[c.vector.copy() for c in hi.corner_normals]
        for i,p in enumerate(me.polygons):
            c=p.center
            for j,l in enumerate(p.loop_indices):
                q=me.vertices[me.loops[l].vertex_index].co; q=q.lerp(c,.12); loc,fn,k,d=b.find_nearest(q)
                if k is None: continue
                hp=hi.polygons[k]; a,bb,cc=(hi.vertices[x].co for x in hp.vertices); v0,v1,v2=bb-a,cc-a,loc-a; d00,d01,d11,d20,d21=v0.dot(v0),v0.dot(v1),v1.dot(v1),v2.dot(v0),v2.dot(v1); D=d00*d11-d01*d01
                if abs(D)<1e-18: continue
                y,z=(d11*d20-d01*d21)/D,(d00*d21-d01*d20)/D; n=H[hp.loop_start]*(1-y-z)+H[hp.loop_start+1]*y+H[hp.loop_start+2]*z
                if n.length>.01 and n.normalized().dot(p.normal)>.55: N[i,j]=n.normalized()
        key=np.concatenate([F.reshape(-1,1),np.round(N0.reshape(-1,3)*50)],1).astype(np.int32); _,g=np.unique(key,axis=0,return_inverse=True); g=g.ravel(); A=np.zeros((g.max()+1,3)); np.add.at(A,g,N.reshape(-1,3)); A/=np.maximum(1e-9,np.linalg.norm(A,axis=1))[:,None]; N=A[g].reshape(-1,3,3).astype(np.float32)   # corners that belong to one smooth patch share one
    return V,F,N,M

# ---------------------------------------------------------------- own shapes, in metres
def grid(rows,closed=True,mat=RUB,tag='body'):
    """a skin over rings of points"""
    n=len(rows[0]); V=np.array([p for r in rows for p in r],np.float32); F=[]
    for i in range(len(rows)-1):
        for j in range(n if closed else n-1): a,b=i*n+j,i*n+(j+1)%n; F+=[(a,b,b+n),(a,b+n,a+n)]
    me=bpy.data.meshes.new('g'); me.from_pydata([tuple(map(float,p)) for p in V],[],F); smooth(me); return (tag,*arrays(me,None,1),[mat])
def tyre(r,w,rim,tag,mat=RUB,seg=44):   # a ring around the x axis with a real shoulder, two grooves and a side wall
    h=w/2; P=[(rim,-h*.72),(rim+(r-rim)*.45,-h),(r-.022,-h*.94),(r-.004,-h*.74),(r,-h*.36),(r-.007,-h*.34),(r-.007,-h*.26),(r,-h*.24),(r,h*.24),(r-.007,h*.26),(r-.007,h*.34),(r,h*.36),(r-.004,h*.74),(r-.022,h*.94),(rim+(r-rim)*.45,h),(rim,h*.72)]
    return grid([[(x,q*math.cos(-a*math.tau/seg),q*math.sin(-a*math.tau/seg)) for a in range(seg)] for q,x in P],mat=mat,tag=tag)
def barrel(r,w,tag,seg=30): return grid([[(x,q*math.cos(-a*math.tau/seg),q*math.sin(-a*math.tau/seg)) for a in range(seg)] for q,x in((r,w/2),(r*.97,w*.3),(r*.93,-w*.1),(r*.92,-w*.36),(r*.5,-w*.4),(.01,-w*.4))],mat=((.05,.05,.052),.5,.6,0),tag=tag)

# ---------------------------------------------------------------- putting a vehicle together
OUT={}; BLOB=[]; at=0
def keep(a):
    global at
    b=a.tobytes(); BLOB.append(b); at+=len(b); return at-len(b)
def emit(name,pieces,ao=None,share=1.):
    P,N,C,S=[],[],[],[]
    for _,V,F,NN,M,mats in pieces:
        for m in range(len(mats)):
            q=mats[m]
            if q is None or q=='glass' and not name.endswith(':glass') or q!='glass' and name.endswith(':glass'): continue
            f=M==m;
            if m==len(mats)-1: f=M>=m
            if not f.any(): continue
            c=((.02,.024,.026),.04,0,0) if q=='glass' else q
            P.append(V[F[f]].reshape(-1,3)); N.append(NN[f].reshape(-1,3)); k=int(f.sum())*3; C.append(np.tile([*c[0],c[3]],(k,1))); S.append(np.tile(c[1:3],(k,1)))
    if not P: return
    P,N,C,S=(np.concatenate(x).astype(np.float64) for x in(P,N,C,S))
    area=np.linalg.norm(np.cross(P[1::3]-P[::3],P[2::3]-P[::3]),axis=1)>1e-10; f=np.repeat(area,3); P,N,C,S=P[f],N[f],C[f],S[f]
    N/=np.maximum(1e-9,np.linalg.norm(N,axis=1))[:,None]
    key=np.concatenate([np.round(P*4000),np.round(N*24),np.round(C*250),np.round(S*100)],1).astype(np.int32); _,i,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.ravel()
    P,N,C,S=P[i],N[i],C[i],S[i]
    if ao: # how much sky a corner sees, up to half a metre away
        rng=np.random.default_rng(7); U=rng.normal(size=(26,3)); U/=np.linalg.norm(U,axis=1)[:,None]; A=np.ones(len(P))
        for j in range(len(P)):
            n=N[j]; q=Vector(P[j]+n*.006); D=U+n*1.05; D/=np.linalg.norm(D,axis=1)[:,None]; s=0
            for d in D:
                h=ao.ray_cast(q,Vector(d),.7); s+=1 if h[0] is None else min(1,h[3]/.7)**.8*.75
            A[j]=.12+.88*s/len(D)
        C[:,:3]*=A[:,None]
    # to three.js: x, z, -y
    P=np.stack([P[:,0],P[:,2],-P[:,1]],1); N=np.stack([N[:,0],N[:,2],-N[:,1]],1)
    col=np.concatenate([np.round(np.sqrt(np.clip(C[:,:3],0,1))*255),C[:,3:]*50],1).astype(np.uint8); s8=np.round(np.clip(S,0,1)*255).astype(np.uint8)
    OUT[name]=dict(n=len(P),t=len(inv)//3,pos=keep(P.astype(np.float32)),nor=keep(N.astype(np.float32)),col=keep(col),mat=keep(np.concatenate([s8,s8*0],1)),idx=keep(inv.astype(np.uint32)),box=[P.min(0).round(4).tolist(),P.max(0).round(4).tolist()])
    print(f'{name:16s} {len(inv)//3:6d} triangles {len(P):6d} corners  {np.round(P.min(0),2)} {np.round(P.max(0),2)}',flush=True)
def bvh(pieces):
    V=np.concatenate([p[1] for p in pieces]); o=0; F=[]
    for p in pieces: F.append(p[2]+o); o+=len(p[1])
    return BVHTree.FromPolygons([tuple(map(float,v)) for v in V],np.concatenate(F).tolist())
def shift(p,d): return (p[0],p[1]+np.array(d,np.float32),*p[2:])
def thin(pieces,want):   # one coarse shape for far away
    r=[]; tot=sum(len(p[2]) for p in pieces)
    for tag,V,F,N,M,mats in pieces:
        me=bpy.data.meshes.new('l'); me.from_pydata([tuple(map(float,v)) for v in V],[],F.tolist()); me.polygons.foreach_set('material_index',M);
        for _ in mats: me.materials.append(None)
        o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); w=o.modifiers.new('w','WELD'); w.merge_threshold=.004; d=o.modifiers.new('d','DECIMATE'); d.ratio=min(1,want/tot*1.0); g=bpy.context.evaluated_depsgraph_get(); g.update(); e=bpy.data.meshes.new_from_object(o.evaluated_get(g)); bpy.data.objects.remove(o)
        if len(e.polygons)<2: continue
        smooth(e,50); r.append((tag,*arrays(e,None,1),mats))
    return r
def car(name,body,wheel,ax):
    emit(name+':body',body,bvh(body)); emit(name+':glass',body); w=bvh(wheel); emit(name+':wheel',wheel,w)
    b=bvh(body); ax['plates']=[]
    for z,s in ax.pop('at'): h=[b.ray_cast(Vector((.17,s*4,z+d)),Vector((0,-s,0)))[0] for d in(-.045,.045)]; ax['plates'].append([round(max(h[0].y*s,h[1].y*s)*s+s*.012,3),z,round((h[1].y-h[0].y)*.8,3)])
    print(name,'plates',ax['plates']); OUT[name]=ax
go=lambda n: ONLY is None or n in ONLY
f=lambda n: os.path.join(SRC,n+'.blend')
R=lambda a: Matrix.Rotation(math.radians(a),4,'Z')
if go('golf'):   # looks along -x, three quarters of the real size
    k=1.125; T=Matrix.Translation((0,0,0)); mid=(1.09-1.16)/2
    turn=Matrix(((0,1,0,0),(-1,0,0,mid+0.0),(0,0,1,-.435),(0,0,0,1)))
    P=load(f('golf'),{'Plane.001','Plane.002','Plane.003','Plane.005','Plane.006','Studio-Floor-Bckgrnd','Rear-Left-*','Ariel','Plastic-trim.001','Front-number-plat.000','Front-number-plate'},k,turn,golf,20000,lambda n,s:'body')
    W=load(f('golf'),set(),k,Matrix(((0,1,0,-.62),(-1,0,0,1.09),(0,0,1,-.72),(0,0,0,1))),golf,60000,lambda n,s:'w' if n in('Rear-Left-Alloy.001','Rear-Left-Disc.001','Rear-Left-Logo.001','Rear-Left-Nuts.001') else 'x'); W=[p for p in W if p[0]=='w']
    W=[*thin(W,3400),tyre(.317,.2,.215,'w'),barrel(.212,.19,'w')]
    car('golf',P,W,dict(r=.317,front=1.265,rear=-1.265,track=.76,w=.2,at=[(.484,1),(.47,-1)]));
if go('m4'):
    turn=R(180)@Matrix.Translation((0,.12,-.06)); wx=.71
    P=load(f('m4'),{'Ground','Duplication_Plane_*','Windscreen_for_lattice','Rim','Rim_cap','Tyre','BMWBlack','Main_Body.004'},1.02,turn,m4,23000,lambda n,s:'body')
    W=load(f('m4'),set(),1.02,Matrix.Translation((-.71,1.52,-.365)),m4,60000,lambda n,s:'w' if n in('Rim','Rim_cap') else 'x'); W=[p for p in W if p[0]=='w']
    W=[*thin(W,4200),tyre(.335,.25,.245,'w'),barrel(.242,.235,'w')]
    car('m4',P,W,dict(r=.335,front=1.42,rear=-1.42,track=.785,w=.25,at=[(.40,1),(.62,-1)]))
if go('getz'):
    turn=Matrix.Translation((0,.09,0))
    P=load(f('getz'),{'Plane','Резина*','Диск*','Тормозной*','Колодка','Пружина*'},1.012,turn,getz,23000,lambda n,s:'body')
    W=load(f('getz'),{'Резина*'},1.012,Matrix.Translation((-.71,1.31,-.303)),getz,24000,lambda n,s:'w' if n=='Диск задний' else 'x'); W=[p for p in W if p[0]=='w']
    w=[]
    for tag,V,F,N,M,mats in W: c=V[F][:,:,0].min(1)>-.3; w.append((tag,V,F[c],N[c],M[c],mats))
    W=[*thin(w,3600),tyre(.3,.185,.205,'w'),barrel(.2,.175,'w')]
    car('getz',P,W,dict(r=.3,front=1.236,rear=-1.236,track=.73,w=.185,at=[(.47,1),(.76,-1)]))
def two(name,P,ax):
    for t in ('frame','fork','front','rear','crank'):
        q=[p for p in P if p[0]==t]
        if q: d={'frame':(0,0,0),'fork':(0,0,0),'front':(0,-ax['front'],-ax['r']),'rear':(0,-ax['rear'],-ax['r']),'crank':(0,-ax.get('bb',(0,0))[0],-ax.get('bb',(0,0))[1])}[t]; q=[shift(p,d) for p in q]; emit(f'{name}:{t}',q,bvh(q))
    OUT[name]=ax
TWO=Matrix(((0,-1,0,0),(1,0,0,0),(0,0,1,0),(0,0,0,1)))
if go('moto'):
    k=.252
    def part(n,s):
        x0,x1,z0,z1=BOX[n]
        if n in('Cylinder.024','Cube.004','Torus.002','Cylinder.001','Cylinder.017','Cylinder.021'): return 'front'
        if n in('Cylinder.034','Cube.023','Torus.004','Cylinder.005','Cylinder.038','Cylinder.040','Cylinder.044'): return 'rear'
        return 'fork' if n not in('Cylinder.097','Cylinder.048') and (x1>-1.3 or z0>2.5 and x1>-1.7) else 'frame'
    bpy.ops.wm.open_mainfile(filepath=f('moto'),load_ui=False,use_scripts=False); dg=bpy.context.evaluated_depsgraph_get(); BOX={}
    for o in bpy.context.scene.objects:
        if o.type in('MESH','CURVE','SURFACE'):
            e=o.evaluated_get(dg); c=[e.matrix_world@Vector(b) for b in e.bound_box]; BOX[o.name]=(min(v.x for v in c),max(v.x for v in c),min(v.z for v in c),max(v.z for v in c))
    P=load(f('moto'),{'Spiral.002'},k,Matrix.Translation((0,2.52,1.285))@TWO,moto,30000,part)
    P+=[shift(tyre(.322,.1,.225,'front',seg=48),(0,.64,.322)),shift(tyre(.322,.115,.225,'rear',seg=48),(0,-.632,.322))]
    two('moto',P,dict(r=.322,front=.64,rear=-.632,w=.1,steer=[.33,.98,.64,.322]))
if go('bike'):
    k=.2; bpy.ops.wm.open_mainfile(filepath=f('bike'),load_ui=False,use_scripts=False); dg=bpy.context.evaluated_depsgraph_get(); BOX={}
    for o in bpy.context.scene.objects:
        if o.type in('MESH','CURVE','SURFACE'):
            e=o.evaluated_get(dg); c=[e.matrix_world@Vector(b) for b in e.bound_box]; BOX[o.name]=(min(v.x for v in c),max(v.x for v in c),min(v.z for v in c),max(v.z for v in c))
    def part(n,s):
        x0,x1,z0,z1=BOX[n]
        if n in('Plane','Cylinder.018','Cylinder.019','Circle'): return 'front'
        if n in('Plane.001','Cylinder.021','Cylinder.022','Circle.002','Plane.009'): return 'rear'
        if n.startswith(('pedal','ped2','ped3','tarcza','trzym')) or n in('Cylinder.051','Cylinder.052'): return 'crank'
        return 'fork' if n!='Cylinder.004' and (x0>1.3 or x0>1.1 and z1>1.2) else 'frame'
    P=load(f('bike'),{'Plane.002','Plane.003','p9','och2','Circle.001','Cylinder.020','lancuch*','Cylinder.018','Cylinder.019','Cylinder.021','Cylinder.022','Cylinder.070','Cylinder.071','Cylinder.085','Cylinder.089','Cylinder.090','Cylinder.091','Cylinder.086','Cylinder.069','Cylinder.088','Cylinder.084','Cylinder.078'},k,Matrix.Translation((0,-.19,3.275))@TWO,bike,24000,part)
    bb=(-.129,.312); hub=(-.539,.335); c=[]   # the chain, around the big ring and the small one
    for r,q in ((.092,bb),(.034,hub)):
        for i in range(15): a=math.radians((-90+i*180/14) if q is bb else (90+i*180/14)); c.append((q[0]+r*math.cos(a),q[1]+r*math.sin(a)))
    c.append(c[0]); P.append(grid([[(x,y+dy,z+dz) for x,dy,dz in((.052,0,.004),(.06,0,.004),(.06,0,-.004),(.052,0,-.004))] for y,z in c],mat=((.2,.2,.21),.35,.9,0),tag='frame'))
    for t,y in(('front',.537),('rear',-.539)):   # thirty two spokes, crossed as on a real wheel
        for i in range(32):
            a=i*math.tau/32; b=a+(.5 if i%4<2 else -.5); s=1 if i%2 else -1; p=np.array([s*.031,.02*math.cos(b),.02*math.sin(b)]); q=np.array([0,.312*math.cos(a),.312*math.sin(a)]); u=np.array([0,-math.sin(a),math.cos(a)])*.0011; v=np.array([.0011,0,0]); o=np.array([0,y,.338]); P.append(grid([[tuple(c+o+d) for d in(u+v,-u+v,-u-v,u-v)] for c in(p,q)],mat=((.6,.61,.63),.25,1,0),tag=t))
    two('bike',P,dict(r=.338,front=.537,rear=-.539,w=.036,bb=bb,steer=[.30,.95,.49,.42]))

# ---------------------------------------------------------------- who rides
if go('rider'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    JAC,JEA,SKN,SHO,HEL,VIS,BAG=((.5,.5,.5),.85,0,4),((.035,.05,.095),.9,0,0),((.36,.2,.13),.6,0,0),((.6,.6,.6),.6,0,0),((.03,.03,.035),.18,0,0),((.01,.012,.02),.05,0,0),((.03,.03,.035),.9,0,0)
    def skin(tag,pts,edges,mat,want,root=0):   # a body drawn as a stick figure with a thickness at every joint
        me=bpy.data.meshes.new('s'); me.from_pydata([p[:3] for p in pts],edges,[]); o=bpy.data.objects.new('s',me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active=o; o.modifiers.new('k','SKIN')
        for v,p in zip(me.skin_vertices[0].data,pts): v.radius=(p[3],p[4] if len(p)>4 else p[3])
        me.skin_vertices[0].data[root].use_root=True; q=o.modifiers.new('u','SUBSURF'); q.levels=q.render_levels=2; g=bpy.context.evaluated_depsgraph_get(); g.update(); e=bpy.data.meshes.new_from_object(o.evaluated_get(g)); t=sum(len(p.vertices)-2 for p in e.polygons); bpy.data.objects.remove(o)
        o=bpy.data.objects.new('d',e); bpy.context.scene.collection.objects.link(o); d=o.modifiers.new('d','DECIMATE'); d.ratio=min(1,want/t); g=bpy.context.evaluated_depsgraph_get(); g.update(); m=bpy.data.meshes.new_from_object(o.evaluated_get(g)); bpy.data.objects.remove(o); inside(m,e); smooth(m,80); return (tag,*arrays(m,None,1),[mat])
    def ball(c,r,mat,tag='t',seg=20,cut=None):
        rows=[]; n=seg//2
        for i in range(n+1):
            a=math.pi*i/n; rows.append([(c[0]+r[0]*max(.002,math.sin(a))*math.cos(b*math.tau/seg),c[1]+r[1]*max(.002,math.sin(a))*math.sin(b*math.tau/seg),c[2]-r[2]*math.cos(a)) for b in range(seg)])
        if cut: rows=[[p if cut(p) else None for p in r] for r in rows]
        p=grid([[q or c for q in r] for r in rows],mat=mat,tag=tag); return p
    def limb(P,mat,seg=16,n=5):   # a smooth sleeve through (y, z, width, depth), from the lowest point to the highest, with round ends
        P=np.array([(p[0],p[1],p[2],p[3] if len(p)>3 else p[2]) for p in P],float); Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); C=[]
        for i in range(1,len(Q)-2):
            for t in np.linspace(0,1,n,endpoint=i==len(Q)-3): a,b,c,d=Q[i-1:i+3]; C.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
        cap=lambda p,s:[(p[0],p[1]+s*p[2]*.8*math.sin(a),p[2]*math.cos(a)+.0004,p[3]*math.cos(a)+.0004) for a in (1.5,1.05,.5)]
        C=cap(C[0],-1)+C+cap(C[-1],1)[::-1]; return grid([[(w*math.cos(b*math.tau/seg),y+d*math.sin(b*math.tau/seg),z) for b in range(seg)] for y,z,w,d in C],mat=mat,tag='t')
    def upper(name,hip,chest,neck,head,grip,elbow,visor):
        x=.19; h,c,k=hip,chest,neck; P=[(0,h[0],h[1],.17,.125),(0,(h[0]+c[0])/2,(h[1]+c[1])/2,.165,.12),(0,c[0],c[1],.19,.125),(0,k[0],k[1]-.03,.10,.09)]; E=[(0,1),(1,2),(2,3)]
        for s in(1,-1): i=len(P); P+=[(s*x,c[0]+.0,c[1]+.09,.07),(s*(x+elbow[2]),elbow[0],elbow[1],.05),(s*(grip[2]),grip[0]-.05,grip[1]+.02,.036)]; E+=[(2,i),(i,i+1),(i+1,i+2)]
        L=[skin('t',P,E,JAC,2600)]
        for s in(1,-1): L.append(ball((s*grip[2],grip[0],grip[1]+.012),(.05,.045,.036),SKN,seg=10))
        L+=[limb([(k[0]-.02,k[1]-.10,.085,.08),(k[0]-.005,k[1]-.01,.07,.068),(head[1]-.02,head[2]-.07,.058,.062)],JAC if visor else SKN),limb([(k[0]-.03,k[1]-.13,.12,.1),(k[0]-.015,k[1]-.045,.076,.074)],JAC)]
        if visor: L+=[ball(head,(.122,.15,.145),HEL,seg=26),ball((0,head[1]+.034,head[2]+.014),(.115,.14,.072),VIS,seg=22)]
        else: L+=[ball((0,head[1],head[2]-.02),(.078,.1,.125),SKN,seg=18),ball((0,head[1]-.012,head[2]+.045),(.1,.138,.09),HEL,seg=22),ball((0,head[1]+.1,head[2]-.03),(.014,.022,.02),SKN,seg=8)]
        u=Vector((0,c[0]-h[0],c[1]-h[1])).normalized(); q=Vector((0,-u.z,u.y)); m=Vector((0,(h[0]+c[0])/2,(h[1]+c[1])/2))+u*.07+q*.17; p=ball((0,0,0),(.15,.085,.215),BAG,seg=18); A=np.array([(1,0,0),(0,-q.y,-q.z),(0,u.y,u.z)],np.float32); L.append((p[0],p[1]@A+np.array(m,np.float32),p[2],p[3]@A,*p[4:])); emit(name,L,bvh(L))
    # hip, chest, neck and head as (y, z). grip and elbow also say how far out
    upper('rider:moto',(-.35,.80),(-.17,1.26),(-.10,1.46),(0,-.06,1.61),(.19,1.13,.40),(-.02,1.12,.17),True)
    upper('rider:bike',(-.54,.945),(-.25,1.37),(-.13,1.53),(0,-.07,1.655),(.20,1.045,.30),(.01,1.15,.13),False)
    emit('rider:thigh',[limb([(0,-.43,.060,.064),(.004,-.30,.068,.074),(0,-.12,.082,.090),(0,.02,.086,.096)],JEA)],None)
    emit('rider:shin',[limb([(0,-.40,.047,.050),(-.008,-.27,.052,.056),(-.018,-.13,.060,.066),(0,0,.059,.063)],JEA)],None)
    emit('rider:foot',[ball((0,.045,-.045),(.047,.135,.040),SHO,seg=16),ball((0,-.04,-.03),(.045,.06,.05),SHO,seg=14)],None)
os.makedirs('out/rides',exist_ok=True); tag=os.environ.get('RIDE','all').replace(',','_'); json.dump(OUT,open(f'out/rides/{tag}.json','w')); open(f'out/rides/{tag}.raw','wb').write(b''.join(BLOB))
