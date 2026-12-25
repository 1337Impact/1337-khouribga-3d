# Makes the web versions of every picture in tex and light. Run: v/bin/python pics.py
# out/pics/<name>.avif is the full picture. out/pics/<name>.<size>.avif is a tiny one that arrives with the buildings and stands in until the full one is there.
# out/pics/<name>.half.avif is the full picture at half the size, for phones. The big pictures of the characters and the cats get one too. out/halves.json lists them.
# It only makes what changed: every file is named after its contents and its settings. out/pics.json says which file belongs to which picture.
import io,os,json,struct,hashlib,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
os.makedirs('out/pics',exist_ok=True)
b=open('out/full.glb','rb').read(); J=json.loads(b[20:20+struct.unpack('<I',b[12:16])[0]]); LAY=json.load(open('out/full_layout.json'))
relief={J['images'][J['textures'][m['normalTexture']['index']]['extensions']['EXT_texture_webp']['source']]['name'] for m in J['materials'] if 'normalTexture' in m}
def save(im,f,**k):
    if not os.path.exists(f): o=io.BytesIO(); im.save(o,f.rsplit('.',1)[1].upper(),**k); open(f+'~','wb').write(o.getvalue()); os.replace(f+'~',f)
    return f
def small(im,s): k=min(1,s/max(im.size)); return im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS)
HALF={}
def half(n,im,base,**k):   # nothing gets smaller than 512, and the light keeps a bit more because a whole floor shares one picture
    m=max(im.size); s=1280 if n[:6] in('light:','night:') else max(512,m//2)
    if s>=m: return
    size=[max(1,round(x*s/m)) for x in im.size]; HALF[n]=save(Image.merge(im.mode,[c.resize(size,Image.LANCZOS) for c in im.split()]),f'{base}.half{s}.avif',**k)   # one channel at a time, because the alpha is not always see-through. on a face it says where the beard grows
def one(n):
    light=n[:6] in('light:','night:'); f=f'light/{n[:5]}_{n[6:]}.jpg' if light else next(f'tex/{n}{e}' for e in('.png','.jpg') if os.path.exists(f'tex/{n}{e}'))
    raw=open(f,'rb').read(); im=Image.open(io.BytesIO(raw)); im=im.convert('RGBA' if im.mode in('RGBA','LA','PA') or 'transparency' in im.info else 'RGB'); q=74 if light else 65
    if light:   # AVIF makes everything a third of a step greener, and dark stairs show it. push the other way, with fine noise because the steps are whole numbers
        a=np.asarray(im,'f4'); im=Image.fromarray(np.clip(np.floor(a+np.array([.46,-.48,.42],'f4')+np.random.default_rng(1).random(a.shape[:2]+(1,),'f4')),0,255).astype('u1'))
    base=f'out/pics/{n.replace(":","_")}.{hashlib.md5(raw+b"3").hexdigest()[:8]}'
    full=save(im,base+'.avif',quality=q,speed=5,subsampling='4:4:4' if light or n in relief else '4:2:0')   # patches of light must not bleed colour into each other
    half(n,im,base,quality=q,speed=5,subsampling='4:4:4' if light or n in relief else '4:2:0')
    if n in relief: return n,{'full':full,'relief':1}
    # leaves need their outline, the light needs enough detail to keep its patches apart
    s,q=(96 if n in('light:home','light:yard') else (1024 if n[:5]=='light' or n[6:] in('0','site') else 512) if n[6:]!='arcade' else 512,42) if light else (256,45) if im.mode=='RGBA' and n[:2]=='o_' else (96,45)
    out={'full':full,'small':save(small(im,s),f'{base}.{s}.avif',quality=q,speed=4)}
    if light: out['range']=json.load(open(f'light/{n[:5]}_{n[6:]}.json'))['range']
    else:   # the average colour, for furniture seen from far away
        a=np.asarray(small(im,64).convert('RGBA'),'f4')/255; w=a[...,3:]+1e-6; l=np.where(a[...,:3]<=.04045,a[...,:3]/12.92,((a[...,:3]+.055)/1.055)**2.4); out['mean']=[round(float(x),4) for x in (l*w).sum((0,1))/w.sum()]
    return n,out
def dress(f): raw=open(f,'rb').read(); d,n=f[:-5].split('/'); half(f'{d}:{n}:pic',Image.open(io.BytesIO(raw)),f'out/pics/{d}_{n}.{hashlib.md5(raw+b"1").hexdigest()[:8]}',quality=65,speed=5)
with ThreadPoolExecutor(os.cpu_count()) as p: list(p.map(dress,[f'{d}/{f}' for d in('people','cats') for f in sorted(os.listdir(d)) if f.endswith('.avif') and f!='thumbs.avif'])); P=dict(p.map(one,[i['name'] for i in J['images']]+[d+k for d in('light:','night:') for k in LAY]))
json.dump(P,open('out/pics.json','w')); json.dump(HALF,open('out/halves.json','w'))
for k in {f for f in os.listdir('out/pics')}-{os.path.basename(v[x]) for v in P.values() for x in('full','small') if x in v}-{os.path.basename(f) for f in HALF.values()}: os.remove('out/pics/'+k)   # leftovers of older pictures
s=lambda k:sum(os.path.getsize(v[k]) for v in P.values() if k in v); print(f'pictures {len(P)}, full {s("full")/2**20:.2f} MiB, stand-ins {s("small")/2**10:.0f} KiB, half {sum(map(os.path.getsize,HALF.values()))/2**20:.2f} MiB')
