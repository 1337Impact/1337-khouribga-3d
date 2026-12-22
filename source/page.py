import base64,json,gzip
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
LAY=json.load(open('out/full_layout.json')); L={}
for k in LAY:
    j=json.load(open(f'light/light_{k}.json')); L[k]=['data:image/jpeg;base64,'+b(f'light/light_{k}.jpg'),j['range']]
    if j['layout']!=LAY[k]: print(f'WARNING the shapes in part "{k}" changed, so its light is wrong. Bake it again: ATLAS={k} bash pack2.sh --bake')
t=open('page2.html').read(); j=open('out/app2.min.js').read().replace('</script','<\\/script')
for k,v in(('GLB',base64.b64encode(gzip.compress(open('out/full.glb','rb').read(),9,mtime=0)).decode()),('DATA',open('out/full.json').read()),('LIGHTS',json.dumps(L)),('JS',j)): t=t.replace(f'@@{k}@@',v)
open('out/walk2.html','w').write(t); n=len(t.encode()); print(f'page {n/2**20:.1f} MiB, {25-n/2**20:.1f} MiB left under the Cloudflare limit')
