import base64,json
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
J=json.load(open('out/light.json')); L={k:['data:image/jpeg;base64,'+b(f'out/light_{k}.jpg'),J[k]] for k in J}
t=open('page2.html').read(); j=open('out/app2.min.js').read().replace('</script','<\\/script')
for k,v in(('GLB',b('out/full.glb')),('DATA',open('out/full.json').read()),('LIGHTS',json.dumps(L)),('JS',j)): t=t.replace(f'@@{k}@@',v)
open('out/walk2.html','w').write(t)
