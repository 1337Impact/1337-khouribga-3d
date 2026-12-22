set -e; cd "$(dirname "$0")"; mkdir -p out; PY=${PY:-v/bin/python}; $PY -I mk.py; $PY -I -c "t=open('full.py').read(); open('full.py','w').write(t.replace('OUT=sys.argv[-1]','OUT=sys.argv[1]'))"; $PY -I full.py out/full $1 > out/log.txt 2>&1 || { tail -8 out/log.txt; exit 1; }; grep -a "^seats\|^triangles\|Traceback\|Error" out/log.txt || true
npx esbuild app2.js --bundle --minify --format=iife --outfile=out/app2.min.js --log-level=error
$PY -I -c "
import base64,os,json,io
from PIL import Image,ImageFilter
A=[]
for k in range(4):
    f=f'out/full_ao{k}.png'
    if os.path.exists(f): b=io.BytesIO(); Image.open(f).convert('L').filter(ImageFilter.GaussianBlur(1.1)).point([int(255*min(1,(v/255)**1.7)) for v in range(256)]).save(b,'JPEG',quality=80); A.append('data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode())
    else: A.append('')
t=open('page2.html').read(); g=base64.b64encode(open('out/full.glb','rb').read()).decode(); j=open('out/app2.min.js').read().replace('</script','<\\\\/script')
open('out/walk2.html','w').write(t.replace('@@GLB@@',g).replace('@@DATA@@',open('out/full.json').read()).replace('@@AO@@',json.dumps(A)).replace('@@JS@@',j))"
ls -la out/walk2.html | awk '{print $5}'
