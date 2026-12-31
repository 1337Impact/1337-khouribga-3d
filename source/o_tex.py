# Makes the pictures for the outside: tex/o_*. Leaves are modelled and photographed in Blender. Run: v/bin/python o_tex.py [name ...]
import bpy,math,random,sys,os,numpy as np
from PIL import Image,ImageFilter
T=os.path.dirname(os.path.abspath(__file__))+'/tex/'; want=[a for a in sys.argv[1:] if not a.startswith('-') and not a.endswith('.py')]
R=random.Random(5); N=np.random.default_rng(5)
# ---------------------------------------------------------------- flat pictures that repeat
def noise(n,b,lo=1,hi=1e9):   # soft random clouds without seams. b is how fast fine detail fades
    f=np.hypot(*np.meshgrid(np.fft.fftfreq(n)*n,np.fft.fftfreq(n)*n)); f[0,0]=1; a=np.fft.ifft2(np.fft.fft2(N.normal(size=(n,n)))*np.where((f>=lo)&(f<=hi),f**-b,0)).real; return (a-a.mean())/a.std()
def save(n,a,q=90): Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8')).save(T+n+'.jpg',quality=q)
def relief(n,h,k,size=512):
    h=np.asarray(Image.fromarray(h.astype('f4')).resize((size,size),Image.BOX)); dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; l=np.sqrt(dx*dx+dy*dy+1); save(n,np.dstack([-dx/l,dy/l,1/l])*.5+.5,92)
C=lambda h:np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
def brick():
    n=1024; u=16; c=n//u; y,x=np.mgrid[0:n,0:n]; i,j=x//c,y//c; k=(i-j)%4; fx,fy=(x%c)/c,(y%c)/c
    hor=k<2; bi=np.where(k==1,i-1,i)%u; bj=np.where(k==2,j-1,j)%u; s=np.where(hor,np.where(k==0,fx,fx+1)/2,np.where(k==3,fy,fy+1)/2); t=np.where(hor,fy,fx)
    e=np.minimum(np.minimum(s,1-s)*2,np.minimum(t,1-t)); v=N.random((u,u,2)); v1,v2=v[bi,bj,0]*.99+hor*.01,v[bi,bj,1]
    a=C('a97c62')[None,None]*(.82+.3*v1[...,None]); a=a*(1-.3*v2[...,None])+C('937d6b')*.3*v2[...,None]; g=noise(n,.7,8); b=noise(n,1.4,1,30); a=a*(1+.05*g+.05*b)[...,None]
    m=np.clip((e-.035)/.04,0,1)[...,None]; a=a*m+C('8b8075')*(1+.06*g[...,None])*(1-m); save('o_brick',a,88); relief('o_brickn',np.clip(e/.09,0,1)*1.+.05*g+.12*v1,1.6)
def slab():
    n=1024; y,x=np.mgrid[0:n,0:n]; r=y//128; xx=(x+(r%2)*128)%n; q=xx//256; e=np.minimum(np.minimum(xx%256,255-xx%256),np.minimum(y%128,127-y%128)); v=N.random((8,4))[r,q]; g=noise(n,.8,6); b=noise(n,1.5,1,24)
    a=C('c8b48f')*(.93+.12*v+.025*g+.045*b)[...,None]; m=np.clip((e-1)/2.5,0,1)[...,None]; save('o_slab',a*m+C('938771')*(1-m),88); relief('o_slabn',np.clip(e/5,0,1)*.9+.06*g+.06*v,1.3)
def soil():
    n=512; b=noise(n,1.5,1,40); g=noise(n,.55,10); a=C('a98f68')*(1+.07*g+.08*b)[...,None]; p=noise(n,.2,60,240); m=np.clip((p-1.9)*2,0,1)[...,None]; a=a*(1-m*.4)+C('cdbd9c')*m*.4
    d=noise(n,.35,30,220)+.9*noise(n,1.6,1,14); m=np.clip((d-.9)*1.1,0,.75)[...,None]; a=a*(1-m)+C('87814a')*(.8+.2*g[...,None])*m; save('o_soil',a,84)
def turf():
    n=512; g=noise(n,.45,20); b=noise(n,1.3,1,20); y,x=np.mgrid[0:n,0:n]
    # short blades in three tones of the same palette, laid diagonally, plus dry patches where the ground shows
    ang=N.random((n,n))*.9-.45; st=np.sin((x*1.0+y*.55)*.55+noise(n,1.1,1,12)*2.2+ang)
    blade=np.clip(st*1.15+.15,0,1); dark=np.clip(noise(n,.7,12,90)*.5+.5,0,1)
    a=C('66733a')*(1+.11*g+.08*b)[...,None]; a=a*(.86+.20*blade)[...,None]+C('4f5e30')*(.10*blade*dark)[...,None]
    m=np.clip(noise(n,.8,3,160)*.5-.25,0,.6)[...,None]; a=a*(1-m)+C('9c8f5a')*(1+.11*g[...,None])*m
    save('o_turf',a,84)
    relief('o_turfn',g*.55+blade*.35+b*.2,1.25)
def grille():
    n=512; y,x=np.mgrid[0:n,0:n]; s=(y%32)/32; f=np.clip(np.minimum(s-.3,1-s)*12,0,1); o=((x//64+(y//32)%2)%2)*.16; a=C('6b4031')*(.72+.35*s+o+.05*noise(n,1))[...,None]; save('o_grille',a*f[...,None]+C('160e0b')*(1-f[...,None]),88)
def rust():   # weathered steel panels, and the same with star shaped holes that get fewer toward the bottom
    h,w=1024,512; y,x=np.mgrid[0:h,0:w]; big=noise(1024,1.5,1,30)[:h,:w]; g=noise(1024,.7,8)[:h,:w]; st=noise(1024,1.1,2,200).mean(0)[:w]; st=(st-st.mean())/st.std()
    a=C('7d4c39')*(1+.10*big+.05*g+.045*st)[...,None]; m=np.clip(big*.5-.2,0,.6)[...,None]; a=a*(1-m)+C('5a372c')*m; m=np.clip(-big*.4-.35,0,.5)[...,None]; a=a*(1-m)+C('a0644a')*m
    def seams(a,nx,ny): e=np.minimum(np.minimum(x%(w//nx),w//nx-1-x%(w//nx)),np.minimum(y%(h//ny),h//ny-1-y%(h//ny))); return a*(.55+.45*np.clip(e/2.,0,1))[...,None]
    save('o_rustp',seams(a,2,4),84); b=seams(a,2,8)
    for j in range(26):
        for i in range(7):
            cy,cx=22+j*38,36+i*73+(j%2)*14
            if N.random()>(1 if j<3 else .8-.7*(j/26)): continue
            r0=9 if j%3 else 11; dy,dx=y-cy,x-cx; an=np.arctan2(dy,dx)+N.uniform(0,1); rr=np.hypot(dx,dy); k=np.clip((r0*(.62+.38*np.cos(an*5))-rr)/1.5,0,1)[...,None]; b=b*(1-k)+C('1a100d')*k
    save('o_rusth',b,84)
def win():   # one bay of the ribbon windows on the long buildings, 5 m by 1.9 m
    w,h=1024,400; a=np.zeros((h,w,3)); y,x=np.mgrid[0:h,0:w]; a[:]=C('2a2f31'); a+=((1-y/h)**1.5*.24)[...,None]*C('b4c0c6'); a+=noise(1024,1.6,1,12)[:h,:w][...,None]*.02
    for k in range(7): cx=int(N.integers(20,w-120)); cy=int(N.integers(30,120)); a[cy:cy+7,cx:cx+int(N.integers(50,110))]+=.35*C('fff2d8')
    for i in(1,4): x0=i*w//6; a[8:int(h*N.uniform(.35,.7)),x0:x0+w//6]=C('b9b3a4')*.62
    for k in range(7): c=int(k*w/6); a[:,max(0,c-5):c+5]=C('3a2a26')
    for c in(0,int(h*.68),h): a[max(0,c-6):c+6]=C('3a2a26')
    for i in(0,2,3,5): c=i*w//6; a[int(h*.12):int(h*.68),c+12:c+17]=C('3a2a26')
    Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(T+'o_win.jpg',quality=86)
def bark():
    n=512; g=noise(n,.9,4); y,x=np.mgrid[0:n,0:n]
    # vertical plates: strong ridges, fine furrows and a few knots, with the old colour range
    r=np.sin((x/n*14+.5*noise(n,1.6,1,10))*2*np.pi); f=np.sin((x/n*46+.8*noise(n,1.2,4,30))*2*np.pi)
    kx,ky=(.22*n,.55*n); k=np.hypot(((x-kx+n/2)%n-n/2),(y-ky)); knot=np.exp(-(k/(.045*n))**2)
    h=np.clip(.55+.25*r+.12*f+.10*g,0,1)*(1-.45*knot)
    a=C('7b6a56')*(.80+.20*r+.10*g+.06*f)[...,None]*(.86+.18*h)[...,None]
    save('o_bark',a,84); relief('o_barkn',h*1.1+g*.25,1.35)
def palm():   # rings left by old leaves, with cracks and loose fibre
    n=512; y,x=np.mgrid[0:n,0:n]; g=noise(n,.8,6); wob=noise(n,1.6,1,8); t=(y/n*11+.22*wob+.10*np.sin(x/n*2*np.pi*3))%1; ring=np.clip(np.minimum(t,1-t)*9,0,1); f=np.fft.fft2(N.normal(size=(n,n))); ky,kx=np.meshgrid(np.fft.fftfreq(n)*n,np.fft.fftfreq(n)*n,indexing='ij'); cr=np.fft.ifft2(f*np.exp(-(ky/9)**2-((abs(kx)-34)/18)**2)).real; cr/=cr.std()
    a=C('75675a')*(.68+.20*ring+.13*(t-.5)+.07*g+.07*cr)[...,None]; m=np.clip(-cr-1.3,0,1)[...,None]*.7; save('o_palm',a*(1-m)+C('35291f')*m,84)
def gravel():   # fine crushed stone, about 1.5 cm a piece
    n=1024; c=8; g=n//c; y,x=np.mgrid[0:n,0:n]; P_=N.random((g,g,2)); size=.8+.45*N.random((g,g)); f1=np.full((n,n),9.); f2=f1.copy(); wi=np.zeros((n,n),int)
    for dy in(-1,0,1):
        for dx in(-1,0,1):
            i,j=y//c+dy,x//c+dx; k=(i%g)*g+j%g; q=P_[i%g,j%g]; d=np.hypot((i+q[...,0])-y/c,(j+q[...,1])-x/c)/size[i%g,j%g]; m=d<f1; f2=np.where(m,f1,np.minimum(f2,d)); wi=np.where(m,k,wi); f1=np.where(m,d,f1)
    col=np.array([C(h) for h in('c3b394','ae9d80','d6cab0','948672','bda27c','a39c90','cbb691')])[N.integers(0,7,g*g)]*(.86+.26*N.random((g*g,1))); e=np.clip((f2-f1)/.42,0,1); h=e*(1-.35*np.clip(f1,0,1)**2)
    a=col[wi]*(.42+.58*e**.6)[...,None]*(1+.035*noise(n,.6,20)+.03*noise(n,1.3,2,30))[...,None]; save('o_gravel',a,84); relief('o_graveln',h*.9+.25*N.random(g*g)[wi],1.5)
def drain():   # one metre of the steel grate, two rows of slots
    w,h=512,320; y,x=np.mgrid[0:h,0:w]; s=(x%32)/32; r=np.minimum(y%160,159-y%160); f=np.clip(np.minimum(np.minimum(s-.34,1-s)*22,(r-13)/3),0,1); a=C('8a7d6f')*(.86+.10*noise(512,1)[:h,:w])[...,None]; a[np.minimum(y,h-1-y)<6]*=.7; save('o_drain',a*(1-f[...,None])+C('1c1815')*f[...,None],86)
def flora():   # the mixed shrubs: the shade leaf in olive and brown, with small white flowers
    im=Image.open(T+'o_shade.png').resize((384,384),Image.LANCZOS); a=np.asarray(im).astype('f4')/255; al=a[...,3]; l=a[...,:3].mean(2,keepdims=True); b=noise(384,1.4,1,9)[...,None]; t=np.clip(.45+.35*b,0,1); c=l*(C('8fa35a')*(1-t)+C('9a7f52')*t)*1.65
    y,x=np.mgrid[0:384,0:384]; R.seed(12); k=0
    while k<46:
        p,q=R.randrange(20,364),R.randrange(20,364)
        if al[p,q]<.9: continue
        d=np.hypot(y-p,x-q); an=np.arctan2(y-p,x-q); m=np.clip((5.2+1.6*np.cos(an*5)-d)/1.2,0,1)[...,None]; c=c*(1-m)+C('f1eee4')*m; m=np.clip((1.7-d),0,1)[...,None]; c=c*(1-m)+C('d8b64a')*m; k+=1
    Image.fromarray((np.dstack([c,al])*255+.5).clip(0,255).astype('uint8'),'RGBA').save(T+'o_flora.png',optimize=True)
def root():   # old wood for the tree root. dark hollows on the left, pale edges on the right, long cracks along the grain
    r=np.random.default_rng(5); W,H=256,1024
    def ring(n,b):   # smooth noise that repeats along the height
        a=np.fft.rfft(r.normal(size=(H,)),axis=0); f=np.fft.rfftfreq(H)*H; a*=np.exp(-((f-n)/b)**2); v=np.fft.irfft(a,H); return v/np.abs(v).max()
    g=.5*ring(14,10)+.6*ring(45,25)+.5*ring(120,60); x=np.linspace(0,1,W)
    stops=np.array([[0,20,13,8],[.2,44,29,18],[.42,82,57,36],[.65,122,93,66],[.85,156,128,97],[1,178,155,125]])
    wob=np.cumsum(r.normal(size=(H,W)),1)*.004
    t=np.clip(x[None]+.13*g[:,None]+wob*.7,0,1); im=np.stack([np.interp(t,stops[:,0],stops[:,i]) for i in(1,2,3)],-1)
    fine=np.asarray(Image.fromarray((r.random((H,W))*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.1)),float)/255-.5; im*=(1+.9*fine)[...,None]
    for y in r.integers(0,H,34):   # long cracks along the grain, each one starts and ends somewhere
        a,b=np.sort(r.random(2)); m=np.clip(np.minimum((x-a)/.05,(b+.12-x)/.05),0,1); w=r.uniform(1.2,3.2); yy=y+np.cumsum(r.normal(size=W))*.5; d=np.abs((np.arange(H)[:,None]-yy[None]+H/2)%H-H/2); im*=(1-.72*m[None]*np.exp(-(d/w)**2))[...,None]
    Image.fromarray(np.clip(im,0,255).astype('u1')).save(T+'o_root.jpg',quality=86)
# ---------------------------------------------------------------- leaves
def home():   # the student residence: patterned panels on the end walls, red paving along the road, container steel, screens with zeros and ones
    n=512; k=16; c=n//k; v=N.random((k,k)); lab=np.arange(k*k).reshape(k,k)   # squares of 24 cm that melt into L and Z shapes
    for i in range(k):
        for j in range(k):
            if v[i,j]<.62: lab[i,j]=lab[(i+(v[i,j]<.31))%k,(j+(v[i,j]>=.31))%k]
    y,x=np.mgrid[0:n,0:n]; L=lab[y//c,x//c]; e=np.full((n,n),99.)
    for d in range(1,5):
        for ax in(0,1):
            for s in(-d,d): e=np.minimum(e,np.where(np.roll(L,s,ax)!=L,d,99))
    h=np.clip((e-1)/3,0,1); lev=N.random(k*k+1)[L]; g=noise(n,.7,8); a=C('a87a5c')*(.80+.22*lev+.03*g)[...,None]; m=h[...,None]; save('o_hpatt',a*m+C('6e4c39')*(1-m),86); relief('o_hpattn',h*(.6+.5*lev)+.03*g,2.4)
    n=512; y,x=np.mgrid[0:n,0:n]; r=y//32; xx=(x+(r%2)*32)%n; e=np.minimum(np.minimum(xx%64,63-xx%64),np.minimum(y%32,31-y%32)); v=N.random((16,8))[r,xx//64]; a=C('b4654e')*(.88+.18*v+.03*noise(n,.7,8)+.04*noise(n,1.5,1,16))[...,None]; m=np.clip((e-.5)/1.5,0,1)[...,None]; save('o_hpave',a*m+C('8d6353')*(1-m),84)
    w=np.abs(((x%64)/64)-.5)*2; h=np.clip((w-.3)/.35,0,1); a=C('414c58')*(.9+.12*h+.02*noise(n,1,2)+.04*noise(n,1.6,1,10))[...,None]; save('o_hcont',a,84); relief('o_hcontn',h,5)
    a=np.ones((n,n,3))*C('eceae4'); bits=N.random((16,32))<.5   # one screen is 2 by 2 metres
    for i in range(16):
        for j in range(32):
            cy,cx=i*32+16,j*16+8; q=(np.abs(y-cy)<9)&(np.abs(x-cx)<(2 if bits[i,j] else 5))
            if not bits[i,j]: q&=~((np.abs(y-cy)<6)&(np.abs(x-cx)<2))
            a[q]=C('3a3d42')
    save('o_hperf',a,86)
def shoot(n,V,F,cols,w,size,dark=.55):   # straight down photo of a flat spray of leaves, clear background
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; me=bpy.data.meshes.new('l'); me.from_pydata(V,[],F); ca=me.color_attributes.new('c','FLOAT_COLOR','CORNER'); ca.data.foreach_set('color',[c for f,q in zip(F,cols) for _ in f for c in(*q,1)]); o=bpy.data.objects.new('l',me); sc.collection.objects.link(o)
    m=bpy.data.materials.new('m'); m.use_nodes=True; nt=m.node_tree; s=nt.nodes['Principled BSDF']; s.inputs['Roughness'].default_value=.55; s.inputs['Specular IOR Level'].default_value=.25; a=nt.nodes.new('ShaderNodeVertexColor'); a.layer_name='c'; nt.links.new(a.outputs[0],s.inputs['Base Color']); me.materials.append(m)
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=w; co=bpy.data.objects.new('c',c); co.location=(0,0,5); sc.collection.objects.link(co); sc.camera=co
    s=bpy.data.lights.new('s','SUN'); s.energy=1.5; s.angle=.6; so=bpy.data.objects.new('s',s); so.rotation_euler=(.6,.5,0); sc.collection.objects.link(so); W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); W.node_tree.nodes['Background'].inputs[1].default_value=.75
    sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=48; sc.cycles.use_denoising=False; sc.render.film_transparent=True; sc.view_settings.view_transform='Standard'; sc.render.resolution_x=sc.render.resolution_y=size*2; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'; sc.render.filepath=f=T+'_l.png'; bpy.ops.render.render(write_still=True)
    im=Image.open(f).convert('RGBA'); a=np.asarray(im).astype('f4')/255; os.remove(f); rgb,al=a[...,:3]*a[...,3:],a[...,3]
    r=lambda q:np.asarray(Image.fromarray(q.astype('f4')).resize((size,size),Image.BOX)); al2=r(al); c=np.dstack([r(rgb[...,i]) for i in range(3)])/np.maximum(al2,1e-4)[...,None]; ok=al2>.35; base=c.copy()
    k=1; fill=np.where(ok[...,None],c,0); wt=ok.astype('f4')      # spread leaf colour under the clear parts, so far away leaves get no pale edge
    while not (wt>0).all():
        s_=sum(np.roll(fill,(dy,dx),(0,1)) for dy in(-k,0,k) for dx in(-k,0,k)); w_=sum(np.roll(wt,(dy,dx),(0,1)) for dy in(-k,0,k) for dx in(-k,0,k)); n_=(wt==0)&(w_>0); fill[n_]=s_[n_]/w_[n_][:,None]; wt[n_]=1; k=min(k*2,64)
    Image.fromarray((np.dstack([fill,al2])*255+.5).clip(0,255).astype('uint8'),'RGBA').save(T+n+'.png',optimize=True); print(n,'cover',round(float((al2>.42).mean()),2),os.path.getsize(T+n+'.png')//1024,'KB')
lin=lambda h,k=1:tuple(((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4)*k for c in C(h))
class Spray:
    def __init__(s): s.V=[];s.F=[];s.C=[]
    def leaf(s,p,a,L,W,col,z=0,tilt=0,curl=.2):   # one leaf from its stalk, with a fold along the middle
        n=6; b=len(s.V); ca,sa=math.cos(a),math.sin(a)
        for i in range(n+1):
            t=i/n; w=W*math.sin(math.pi*min(1,t*.93+.03))**.8*(1-.25*t) if 0<i<n else .02*W; x=L*t; h=z-curl*L*t*t
            for q in(-1,0,1): yy=q*w; s.V.append((p[0]+x*ca-yy*sa,p[1]+x*sa+yy*ca,h+abs(q)*w*.45+q*w*tilt))
        for i in range(n):
            for q in(0,1): s.F.append((b+i*3+q,b+i*3+3+q,b+i*3+4+q,b+i*3+1+q)); s.C.append(tuple(c*(1.12 if q else .92) for c in col))
    def twig(s,p,q,r0,r1,col,z=0):
        d=math.atan2(q[1]-p[1],q[0]-p[0]); nx,ny=-math.sin(d),math.cos(d); b=len(s.V); s.V+=[(p[0]+nx*r0,p[1]+ny*r0,z),(p[0]-nx*r0,p[1]-ny*r0,z),(q[0]-nx*r1,q[1]-ny*r1,z),(q[0]+nx*r1,q[1]+ny*r1,z)]; s.F.append((b,b+1,b+2,b+3)); s.C.append(col)
def cluster(name,cols,L,W,twigs,per,size=512,seed=1):
    global R; R=random.Random(seed); s=Spray(); k=0
    for i in range(twigs):
        a=i*2.4+R.uniform(-.3,.3); p=(0,0); ln=R.uniform(.55,.92); m=7
        for j in range(m):
            a+=R.uniform(-.28,.28); q=(p[0]+ln/m*math.cos(a),p[1]+ln/m*math.sin(a)); s.twig(p,q,.011*(1-j/m)+.004,.011*(1-(j+1)/m)+.004,lin('5a4a36'),-.02)
            for u in range(per):
                sd=1 if (u+j)%2 else -1; b=a+sd*R.uniform(.35,1.35); t=R.random(); o=(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t); l=L*R.uniform(.7,1.15); e=(o[0]+l*math.cos(b),o[1]+l*math.sin(b))
                if math.hypot(*e)>.985: continue
                s.leaf(o,b,l,W*R.uniform(.8,1.15),tuple(c*R.uniform(.75,1.2) for c in lin(R.choice(cols))),R.uniform(0,.12),R.uniform(-.7,.7),R.uniform(.05,.4)); k+=1
            p=q
    shoot(name,s.V,s.F,s.C,2,size)
def frond():   # fan leaf of a Washingtonia palm. the stalk comes in at (0.5, 0.32) of the picture
    R.seed(3); s=Spray(); n=62; V,F,Cl=s.V,s.F,s.C; oy=-.36
    for i in range(n):
        a=math.radians(90-128+256*(i+.5)/n)+R.uniform(-.012,.012); L=(1.02+.26*math.cos(a-math.pi/2))*R.uniform(.9,1.03)*(.86 if abs(a-math.pi/2)>1.9 else 1); hw=math.radians(256/n)/2; b=len(V); m=9; bend=R.uniform(-.09,.09); col=tuple(c*R.uniform(.82,1.15) for c in lin(R.choice(['6d7f42','627539','778549'])))
        for j in range(m+1):
            t=j/m; r=.03+L*t; w=r*math.sin(hw)*1.04 if t<.5 else L*.5*math.sin(hw)*1.1*max(.03,(1-(t-.5)/.5))**.75; aa=a+bend*max(0,t-.5)**1.3*2
            for q in(-1,0,1): V.append((r*math.cos(aa)-q*w*math.sin(aa),oy+r*math.sin(aa)+q*w*math.cos(aa),(.0 if q else .55*w)+R.uniform(0,.004)+.01*(i%2)))
        for j in range(m):
            tip=lin('a89b62') if j==m-1 and R.random()<.6 else col
            for q in(0,1): F.append((b+j*3+q,b+j*3+3+q,b+j*3+4+q,b+j*3+1+q)); Cl.append(tuple(c*(1.22 if q else .78) for c in tip))
        if i%3==0: r=.03+L*R.uniform(.55,.8); s.leaf((r*math.cos(a+hw),oy+r*math.sin(a+hw)),a+R.uniform(-.8,.8),R.uniform(.12,.25),.003,lin('c9bd95'),.03,0,0)   # loose threads
    s.twig((0,-1),(0,oy+.05),.026,.018,lin('8d8a4a'),.03); shoot('o_frond',V,F,Cl,2,512)
def weep():    # hanging strands of a pepper tree
    R.seed(9); s=Spray()
    for i in range(30):
        x=-.9+1.8*(i+.5)/30+R.uniform(-.04,.04); y=R.uniform(.75,.97); a=-math.pi/2+R.uniform(-.12,.12); ln=R.uniform(1.0,1.8); m=26; p=(x,y); cl=R.choice(['8a9348','78873f','9a9b50'])
        for j in range(m):
            a+=R.uniform(-.07,.07)+(-math.pi/2-a)*.15; q=(p[0]+ln/m*math.cos(a),p[1]+ln/m*math.sin(a))
            if q[1]<-.93 or abs(q[0])>.95: break
            s.twig(p,q,.004,.004,lin('7c6c42'),0)
            for sd in(-1,1): s.leaf(q,a+sd*R.uniform(.45,.85),R.uniform(.07,.12),.0085,tuple(c*R.uniform(.75,1.25) for c in lin(cl)),R.uniform(0,.06),R.uniform(-.5,.5),.1)
            p=q
    shoot('o_weep',s.V,s.F,s.C,2,384)
ALL=dict(home=home,brick=brick,slab=slab,soil=soil,turf=turf,grille=grille,rust=rust,win=win,bark=bark,palm=palm,gravel=gravel,drain=drain,flora=flora,root=root,frond=frond,weep=weep,leaf=lambda:cluster('o_leaf',['4d6a35','3f5b2c','587740'],.25,.062,17,4,512,4),shade=lambda:cluster('o_shade',['5d7040','6a7a48','4f6338'],.17,.036,20,6,512,7))
for k in want or ALL: ALL[k]()
