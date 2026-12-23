import base64,json,gzip
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
LAY=json.load(open('out/full_layout.json')); L=''
for k in LAY:
    j=json.load(open(f'light/light_{k}.json')); L+=f'<script type="text/plain" class="part light" data-k="{k}" data-r="{j["range"]}">data:image/jpeg;base64,'+b(f'light/light_{k}.jpg')+'</script>'
    if j['layout']!=LAY[k]: print(f'WARNING the shapes in part "{k}" changed, so its light is wrong. Bake it again: ATLAS={k} bash pack2.sh --bake')
# the model goes in as small pieces. the loading screen counts them as they arrive. a multiple of 4 letters, so each piece unpacks on its own
z=base64.b64encode(gzip.compress(open('out/full.glb','rb').read(),9,mtime=0)).decode(); C=262144; G=[z[i:i+C] for i in range(0,len(z),C)]; G=''.join(f'<script type="text/plain" class="part glb">{p}</script>' for p in G)
t=open('page2.html').read(); l=open('out/load.min.js').read(); j=open('out/app2.min.js').read().replace('</script','<\\/script')
for k,v in(('LOAD',l),('N',str(G.count('</script>')+len(LAY))),('GLB',G),('DATA',open('out/full.json').read()),('LIGHTS',L),('JS',j)): t=t.replace(f'@@{k}@@',v)
open('out/walk2.html','w').write(t); n=len(t.encode()); print(f'page {n/2**20:.1f} MiB, {25-n/2**20:.1f} MiB left under the Cloudflare limit')
