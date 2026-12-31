# Puts the website together. out/site is what goes online: a small page and one file for each thing it loads. out/walk2.html is the same walkthrough in one file, for the tests.
import base64,json,gzip,struct,hashlib,os,re,shutil
rd=lambda f:open(f,'rb').read()
LAY=json.load(open('out/full_layout.json')); PICS=json.load(open('out/pics.json')); ORDER=json.load(open('out/order.json'))
for k in LAY:
    for d,b in(('light',''),('night','NIGHT=1 ')):
        if json.load(open(f'light/{d}_{k}.json'))['layout']!=LAY[k]: print(f'WARNING the shapes in part "{k}" changed, so its {d} is wrong. Bake it again: {b}ATLAS={k} bash pack2.sh --bake')
S='out/site'; shutil.rmtree(S,ignore_errors=True); os.makedirs(S+'/a'); FILES={}; RAW={}; Z=1 if os.environ.get('FAST')=='1' else 9
def add(name,b,ext):   # the name changes with the contents, so a browser can keep every file for good
    f=f'a/{name.replace(":","_").replace("/","_")}.{hashlib.md5(b).hexdigest()[:8]}.{ext}'; open(f'{S}/{f}','wb').write(b); FILES[name]=[f,len(b)]; RAW[name]=b; return f
# what comes after the start: furniture, full pictures, sounds
add('mac',rd('out/mac.min.js'),'js'); add('drive',rd('out/drive.min.js'),'js'); add('rides',gzip.compress(rd('lib/rides.bin'),Z,mtime=0),'bin'); add('furn',gzip.compress(rd('out/furn.glb'),Z,mtime=0),'bin'); add('park',gzip.compress(rd('out/park.glb'),Z,mtime=0),'bin'); add('dorm',gzip.compress(rd('out/dorm.glb'),Z,mtime=0),'bin'); add('dormcol',gzip.compress(rd('out/dormcol.json'),Z,mtime=0),'bin')
for n,p in PICS.items(): add(n,rd(p['full']),'avif')
for f in sorted(os.listdir('audio')): add('audio/'+f[:-4],rd('audio/'+f),'mp3')
add('ps',rd('out/ps.min.js'),'js')   # the games on the PlayStations, see ps.js
# the cats, see cats.py
add('cats',rd('out/cats.min.js'),'js')
for f in sorted(os.listdir('cats')):
    n,ext=f.rsplit('.',1)
    if ext!='json': add('cats:'+n+(':pic' if ext=='avif' else ''),rd('cats/'+f),ext)
# the characters and their clothes. wear.js asks for a file when somebody here wears it
add('people:moves',gzip.compress(rd('people/moves.json'),Z,mtime=0),'bin')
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
DORM=[k for k in PICS if k.startswith('o_d_') or k[:6] in('light:','night:') and k[6:] in('room','dorm')]   # the inside of the student residence brings its own too, see dorm.js
# the stand-ins for the light of the night come in a pack of their own, and only visitors in the dark ask for it
N=[k for k in PICS if k[:6]=='night:' and k not in DORM]; q=[rd(PICS[k]['small']) for k in N]; h=json.dumps({k:[sum(map(len,q[:i])),len(q[i])] for i,k in enumerate(N)},separators=(',',':')).encode(); dusk=struct.pack('<I',len(h))+h+b''.join(q); add('dusk',dusk,'bin')
head={'park':PARK,'dorm':DORM,'shell':blob(rd('out/shell.glb')),'data':json.load(open('out/full.json')),'files':dict(FILES),'small':{n:blob(rd(p['small'])) for n,p in PICS.items() if 'small' in p and n not in PARK+N+DORM},'light':{k:[PICS['light:'+k]['range'],PICS['night:'+k]['range']] for k in LAY},'order':['light:'+k for k in('0','site','town','around','arcade','yard','home','1','2','3') if k in LAY]+[n for n in ORDER if n not in PARK+DORM]}
h=json.dumps(head,separators=(',',':')).encode(); core=add('core',gzip.compress(struct.pack('<I',len(h))+h+b''.join(parts),Z,mtime=0),'bin')
js=rd('out/app2.min.js'); app=add('app',js,'js'); t=open('page2.html').read().replace('@@POSTHOG@@',open('posthog.js').read()); fill=lambda v:__import__('functools').reduce(lambda s,q:s.replace(f'@@{q[0]}@@',q[1]),v,t)
# the picture that Discord, X and others show under a link. they want a full address. deploy.yml puts in another one for a test link and for staging
HOME='https://1337-campus.benkhattab.com/'; b=rd('share.jpg'); pic=f'a/share.{hashlib.md5(b).hexdigest()[:8]}.jpg'; open(f'{S}/{pic}','wb').write(b)
SHARE={'og:type':'website','og:title':'1337 Khouribga campus','og:description':'Walk around the 1337 campus in Khouribga in 3D. Meet friends, drive the cars, play chess and pool, and pet the cats.','og:image':HOME+pic,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':'The 1337 campus in Khouribga with its pools and fountains'}
card=lambda path:''.join(f'<meta property="{k}" content="{v}">' for k,v in {**SHARE,'og:url':HOME+path}.items())+f'<meta name="description" content="{SHARE["og:description"]}"><meta name="twitter:card" content="summary_large_image">'
# right after a deploy a server of Cloudflare can still miss the new program. it then sends the page instead and keeps that for a year, and so does the browser. so the page asks again at another address. files.js does the same for everything else
AGAIN="let tries=0; function again(old){if(tries>5)return LOAD.fail('The campus did not load. Reload the page in a minute.'); setTimeout(()=>{const s=document.createElement('script'); s.onerror=()=>again(s); s.src=old.src.split('?')[0]+'?'+Date.now(); document.body.append(s)},500*2**tries++)}"
font=rd('font/quicksand.woff2'); face=add('font',font,'woff2'); del FILES['font']; web=fill([('N','0'),('FONT',face),('PRELOAD',f'<link rel="preload" href="{core}" as="fetch" crossorigin><link rel="preload" href="{app}" as="script">'),('PACKS',f'<script>window.FILES={json.dumps({k:FILES[k] for k in("core","dusk")})}</script>'),('APP',f'<script>{AGAIN}</script><script src="{app}" onerror="again(this)"></script>')]); web,away=[web.replace('@@SHARE@@',card(p)) for p in('','dormitory')]; open(S+'/index.html','w').write(web); open(S+'/dormitory.html','w').write(away)   # /dormitory is the same page. it starts at the student residence
P=[k for k in RAW if k not in('app','font') and not k.startswith('people:')]; P.sort(key=lambda k:k!='core'); one=fill([('N',str(len(P))),('FONT','data:font/woff2;base64,'+base64.b64encode(font).decode()),('PRELOAD',''),('SHARE',''),('PACKS',''.join(f'<script type="text/plain" class="pack" data-n="{k}">{base64.b64encode(RAW[k]).decode()}</script>' for k in P)),('APP','<script>'+js.decode().replace('</script','<\\/script')+'</script>')]); open('out/walk2.html','w').write(one)
M=2**20; z=lambda b:len(gzip.compress(b,6)); first=z(web.encode())+z(js)+len(RAW['core'])+len(font); total=first+sum(len(RAW[k]) for k in P if k!='core' and not k.endswith('@half')); big=max(os.path.getsize(f'{S}/{f}') for f in ['index.html']+['a/'+f for f in os.listdir(S+'/a')])
print(f'to start walking {first/M:.2f} MiB: page {z(web.encode())/1024:.0f} KiB, program {z(js)/1024:.0f} KiB, first pack {len(RAW["core"])/1024:.0f} KiB'); print(f'at night {len(dusk)/1024:.0f} KiB more'); print(f'everything {total/M:.1f} MiB in {len(P)+3} files'); men=[len(b) for k,b in RAW.items() if k.startswith('people:') and not k.endswith('@half')]; print(f'and {sum(men)/M:.1f} MiB for the characters and all their clothes'); print(f'page {len(one)/M:.1f} MiB in one file, {25-big/M:.1f} MiB left under the Cloudflare limit for the largest file')
