import bpy as b,json,math,os
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
def material(n):
 m=b.data.materials.new('img:'+n+':0:0');m.use_nodes=True;t=m.node_tree;im=t.nodes.new('ShaderNodeTexImage');im.image=b.data.images.load(os.path.abspath(n+'.jpg'));im.image.pack();bs=t.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.38;t.links.new(im.outputs[0],bs.inputs['Base Color']);return m
def layer(rings):
 start=len(v);n=len(rings[0])
 for ring in rings:v.extend(ring)
 f.append(list(range(start,start+n))[::-1])
 for j in range(len(rings)-1):
  a=start+j*n
  for i in range(n):
   k=(i+1)%n;f.append([a+i,a+k,a+n+k,a+n+i])
 f.append(list(range(len(v)-n,len(v))))
def rect(x,y,w,h,r,z,steps):
 points=[]
 for j,(a,c) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
  for i in range(steps+1):
   t=(j+i/steps)*math.pi/2;X=x+a*(w/2-r)+r*math.cos(t);Y=y+c*(h/2-r)+r*math.sin(t);points.append((X,Y,z+(Y+64)*.072 if z else 0))
 return points
def finish(n,m,w,h,lo):
 me=b.data.meshes.new(n);me.from_pydata([(-y*.001,x*.001,z*.001) for x,y,z in v],[],f);me.update();me.materials.append(m);uv=me.uv_layers.new()
 for l in me.loops:
  x,y,z=v[l.vertex_index];uv.data[l.index].uv=(.5+x/w,.5+y/h)
 for p in me.polygons:p.use_smooth=n.startswith('mouse') and len(p.vertices)==4
 ob=b.data.objects.new(n,me);s.collection.objects.link(ob);ob.hide_render=lo;ob.hide_set(lo);ob.location=(.32,0,0) if w==280 else (.33,.24,.003)
 print(n,sum(len(p.vertices)-2 for p in me.polygons))
for name in ['kb','mouse']:
 m=material(name)
 for lo in [False,True]:
  v=[];f=[];n=name+('~lo' if lo else '')
  if name=='kb':
   layer([rect(0,0,278,126,5,0,2),rect(0,0,279.6,127,5,3.2,2),rect(0,0,278,126,4.5,4,2)])
   if not lo:
    for x,y,w,h in json.load(open('keys.json')):
     layer([rect(x,y,w,h,1.8,3.95,1),rect(x,y,w-.9,h-.9,1.5,6.3,1)])
   finish(n,m,280,128,lo)
  else:
   steps=10 if lo else 24
   def shell(rx,ry,dy,z):
    ret=[]
    for i in range(steps):
     t=2*math.pi*i/steps;sn=math.sin(t);cs=math.cos(t)
     ret.append((rx*cs*(1+.18*sn**2),ry*sn+dy,z-ry*sn*.085 if z>7 else z))
    return ret
   dims=[(25,51,0,0),(29,56,0,8),(22,40,-4,23),(7,13,-9,30)] if lo else [(24,49,0,0),(27,53,0,2),(29,56,0,8),(29,56,0,11),(28,54,-1,14),(24,47,-2,20),(19,36,-4,25),(12,23,-7,29),(5,9,-9,30.5)]
   layer([shell(*r) for r in dims]);finish(n,m,60,113.6,lo)
b.ops.mesh.primitive_plane_add(size=3,location=(.32,.08,-.0002));o=b.context.object;o.name='Preview desk';m=b.data.materials.new('Slate');m.diffuse_color=(.055,.07,.09,1);o.data.materials.append(m)
b.ops.mesh.primitive_cube_add(size=1,location=(.33,.24,.0015));o=b.context.object;o.name='Preview pad';o.dimensions=(.18,.20,.003);m=b.data.materials.new('Graphite');m.diffuse_color=(.012,.017,.024,1);o.data.materials.append(m)
target=Vector((.32,.066,.005))
def aim(o):o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(.69,-.045,.475));s.camera=b.context.object;aim(s.camera);s.camera.data.type='ORTHO';s.camera.data.ortho_scale=.57;s.camera.data.clip_start=.001
for loc,pow in [((.12,-.15,.45),5),((.55,.36,.37),3)]:
 b.ops.object.light_add(type='AREA',location=loc);o=b.context.object;aim(o);o.data.energy=pow;o.data.size=.32
s.world=b.data.worlds.new('Studio');s.world.color=(.26,)*3
s.render.engine='CYCLES';s.cycles.use_denoising=False;s.cycles.samples=12;s.render.resolution_x=1200;s.render.resolution_y=650;s.render.resolution_percentage=100;s.render.filepath=os.path.abspath('Preview.png')
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Cluster-Peripherals.blend'),compress=True)
b.ops.render.render(write_still=True)
