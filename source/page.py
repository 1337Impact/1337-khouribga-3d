# Puts the website together. out/site is what goes online: a small page and one file for each thing it loads. out/walk2.html is the same walkthrough in one file, for the tests.
import base64,json,gzip,struct,hashlib,os,re,shutil
rd=lambda f:open(f,'rb').read()
S='out/site'; os.makedirs(S+'/a',exist_ok=True); os.makedirs('out/gz_cache',exist_ok=True)
Z=1 if os.environ.get('FAST')=='1' else 9
MAKE_ONE=os.environ.get('NO_WALK2')!='1'
def gz(b):
    k=f'out/gz_cache/{hashlib.md5(b).hexdigest()}_z{Z}.gz'
    if os.path.exists(k): return rd(k)
    c=gzip.compress(b,Z,mtime=0); open(k,'wb').write(c); return c
FILES={}; RAW={}; WANT=set()
def add(name,b,ext):   # the name changes with the contents, so a browser can keep every file for good
    f=f'a/{name.replace(":","_").replace("/","_")}.{hashlib.md5(b).hexdigest()[:8]}.{ext}'; WANT.add(f); p=f'{S}/{f}'
    if not (os.path.exists(p) and os.path.getsize(p)==len(b)): open(p,'wb').write(b)
    FILES[name]=[f,len(b)]
    if MAKE_ONE or name in('core','dusk','app','font'): RAW[name]=b
    return f
def link_or_copy(src,dst):
    if os.path.exists(dst) and os.path.getsize(dst)==os.path.getsize(src): return
    try:
        if os.path.exists(dst): os.unlink(dst)
        os.link(src,dst)
    except OSError:
        shutil.copy2(src,dst)
FROM_SITE=not os.path.exists('out/shell.glb') and os.path.exists('../site/index.html')
if FROM_SITE:
    # Fast JS/HTML/CSS-only rebuild seeded from the committed site/ when no local Blender build exists in out/
    idx=open('../site/index.html').read(); m=re.search(r'window\.FILES=(\{[^<]+\})',idx); base_files=json.loads(m.group(1))
    raw_core=gzip.decompress(rd('../site/'+base_files['core'][0])); hl=struct.unpack_from('<I',raw_core,0)[0]
    head=json.loads(raw_core[4:4+hl]); tail=raw_core[4+hl:]
    for name,(rel,sz) in head['files'].items():
        if name in('mac','drive','cats','ps','core','dusk','app','font'): continue
        src='../site/'+rel; dst=f'{S}/{rel}'; WANT.add(rel); link_or_copy(src,dst); FILES[name]=[rel,sz]
        if MAKE_ONE and not name.startswith('people:'): RAW[name]=rd(src)
    dusk_rel=base_files['dusk'][0]; dusk_b=rd('../site/'+dusk_rel); WANT.add(dusk_rel); link_or_copy('../site/'+dusk_rel,f'{S}/{dusk_rel}'); FILES['dusk']=[dusk_rel,len(dusk_b)]; RAW['dusk']=dusk_b; dusk=dusk_b
    add('mac',rd('out/mac.min.js'),'js'); add('drive',rd('out/drive.min.js'),'js'); add('ps',rd('out/ps.min.js'),'js'); add('cats',rd('out/cats.min.js'),'js')
    head['files']=dict(FILES); h=json.dumps(head,separators=(',',':')).encode(); core=add('core',gz(struct.pack('<I',len(h))+h+tail),'bin')
    P=[k for k in FILES if k not in('app','font') and not k.startswith('people:')]
else:
    LAY=json.load(open('out/full_layout.json')); PICS=json.load(open('out/pics.json')); ORDER=json.load(open('out/order.json'))
    for k in LAY:
        for d,b in(('light',''),('night','NIGHT=1 ')):
            if json.load(open(f'light/{d}_{k}.json'))['layout']!=LAY[k]: print(f'WARNING the shapes in part "{k}" changed, so its {d} is wrong. Bake it again: {b}ATLAS={k} bash pack2.sh --bake')
    # what comes after the start: furniture, full pictures, sounds
    add('mac',rd('out/mac.min.js'),'js'); add('drive',rd('out/drive.min.js'),'js'); add('rides',gz(rd('lib/rides.bin')),'bin'); add('furn',gz(rd('out/furn.glb')),'bin'); add('park',gz(rd('out/park.glb')),'bin')
    for n,p in PICS.items(): add(n,rd(p['full']),'avif')
    for f in sorted(os.listdir('audio')): add('audio/'+f[:-4],rd('audio/'+f),'mp3')
    add('ps',rd('out/ps.min.js'),'js')   # the games on the PlayStations, see ps.js
    # the cats, see cats.py
    add('cats',rd('out/cats.min.js'),'js')
    for f in sorted(os.listdir('cats')):
        n,ext=f.rsplit('.',1)
        if ext!='json': add('cats:'+n+(':pic' if ext=='avif' else ''),rd('cats/'+f),ext)
    # the characters and their clothes. wear.js asks for a file when somebody here wears it
    add('people:moves',gz(rd('people/moves.json')),'bin')
    for f in sorted(os.listdir('people')):
        n,ext=f.rsplit('.',1)
        if ext!='json': add('people:'+n+(':pic' if ext=='avif' else ''),rd('people/'+f),ext)
    for n,f in sorted(json.load(open('out/halves.json')).items()): add(n+'@half',rd(f),'avif')   # what a phone takes instead of the big one, see files.js
    # the first pack: a list in front, then the buildings and the stand-ins
    parts=[]; at=0
    def blob(b):
        global at
        parts.append(b); at+=len(b); return [at-len(b),len(b)]
    PARK=[k for k in PICS if k in('light:park','night:park') or k.startswith('p_')]   # the pictures of the parking come with the parking
    # the stand-ins for the light of the night come in a pack of their own, and only visitors in the dark ask for it
    N=[k for k in PICS if k[:6]=='night:']; q=[rd(PICS[k]['small']) for k in N]; h=json.dumps({k:[sum(map(len,q[:i])),len(q[i])] for i,k in enumerate(N)},separators=(',',':')).encode(); dusk=struct.pack('<I',len(h))+h+b''.join(q); add('dusk',dusk,'bin')
    head={'park':PARK,'shell':blob(rd('out/shell.glb')),'data':json.load(open('out/full.json')),'files':dict(FILES),'small':{n:blob(rd(p['small'])) for n,p in PICS.items() if 'small' in p and n not in PARK+N},'light':{k:[PICS['light:'+k]['range'],PICS['night:'+k]['range']] for k in LAY},'order':['light:'+k for k in('0','site','town','around','arcade','yard','home','1','2','3') if k in LAY]+[n for n in ORDER if n not in PARK]}
    h=json.dumps(head,separators=(',',':')).encode(); core=add('core',gz(struct.pack('<I',len(h))+h+b''.join(parts)),'bin')
    P=[k for k in FILES if k not in('app','font') and not k.startswith('people:')]
js=rd('out/app2.min.js'); app=add('app',js,'js'); t=open('page2.html').read().replace('@@POSTHOG@@',open('posthog.js').read()); fill=lambda v:__import__('functools').reduce(lambda s,q:s.replace(f'@@{q[0]}@@',q[1]),v,t)
font=rd('font/quicksand.woff2'); face=add('font',font,'woff2'); del FILES['font']; web=fill([('N','0'),('FONT',face),('PRELOAD',f'<link rel="preload" href="{core}" as="fetch" crossorigin><link rel="preload" href="{app}" as="script">'),('PACKS',f'<script>window.FILES={json.dumps({k:FILES[k] for k in("core","dusk")})}</script>'),('APP',f'<script src="{app}"></script>')]); [open(f'{S}/{n}.html','w').write(web) for n in('index','dormitory')]   # /dormitory is the same page. it starts at the student residence
for f in os.listdir(S+'/a'):
    if 'a/'+f not in WANT: os.unlink(f'{S}/a/{f}')
if MAKE_ONE:
    P.sort(key=lambda k:k!='core'); one=fill([('N',str(len(P))),('FONT','data:font/woff2;base64,'+base64.b64encode(font).decode()),('PRELOAD',''),('PACKS',''.join(f'<script type="text/plain" class="pack" data-n="{k}">{base64.b64encode(RAW[k]).decode()}</script>' for k in P)),('APP','<script>'+js.decode().replace('</script','<\\/script')+'</script>')]); open('out/walk2.html','w').write(one)
M=2**20; z=lambda b:len(gzip.compress(b,6)); first=z(web.encode())+z(js)+len(RAW['core'])+len(font); total=first+sum(FILES[k][1] for k in P if k!='core' and not k.endswith('@half')); big=max(os.path.getsize(f'{S}/{f}') for f in ['index.html']+['a/'+f for f in os.listdir(S+'/a')])
print(f'to start walking {first/M:.2f} MiB: page {z(web.encode())/1024:.0f} KiB, program {z(js)/1024:.0f} KiB, first pack {len(RAW["core"])/1024:.0f} KiB'); print(f'at night {len(dusk)/1024:.0f} KiB more'); print(f'everything {total/M:.1f} MiB in {len(P)+3} files'); men=[v[1] for k,v in FILES.items() if k.startswith('people:') and not k.endswith('@half')]; print(f'and {sum(men)/M:.1f} MiB for the characters and all their clothes')
if MAKE_ONE: print(f'page {len(one)/M:.1f} MiB in one file, {25-big/M:.1f} MiB left under the Cloudflare limit for the largest file')
else: print(f'{25-big/M:.1f} MiB left under the Cloudflare limit for the largest file (skipped walk2.html)')
