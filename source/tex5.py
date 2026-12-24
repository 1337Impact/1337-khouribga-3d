# Makes the pictures of the vending machines: tex/items.png with every product, tex/items.json with their outlines, and the two coffee fronts.
# Run: python3 tex5.py [folder with 1.png to 5.png, the product photos at four times their size]. Without a folder it only draws the coffee fronts again.
import json,os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
T=os.path.dirname(os.path.abspath(__file__))+'/tex/'; CAT=json.load(open(T+'../items.json')); R=np.random.default_rng(1337)
FD='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
def F(s,k='-Bold'): return ImageFont.truetype(FD%k,s)
# ---------------------------------------------------------------- products
# corners in the photo: top left, top right, bottom right, bottom left. line is the outline where the pack is not a rectangle. long: which way the pack is long
PACK={'betop':(1,(20,28.5),(167.5,51.5),(164.5,91),(14,68),None,'x',(.19,.058),'#123c9c'),'king':(1,(45,76),(168,101),(163.5,144.5),(36.5,119),None,'x',(.19,.06),'#141414'),'eyoo':(2,(4,14.5),(147.5,.6),(148.5,43),(6,51.5),None,'x',(.19,.06),'#0c2a78'),
 'capri':(3,(38,27),(262.5,75),(242,172.5),(17,126),[(38,27),(52,30),(68,41),(100,50),(150,59.5),(200,69),(222,74),(238,70),(262.5,75),(242,172.5),(228,169),(208,157),(180,149),(120,136),(90,132),(62,124),(45,125),(33,128),(17,126)],'x',(.165,.072),None),
 'genova':(3,(189,196),(277,258),(149,437),(60,373),[(189,196),(277,258),(269,269),(252,277),(243,290),(208,334),(160,402),(155,412),(155,428),(149,437),(60,373),(64,367),(78,360),(90,352),(112,320),(142,285),(177,235),(183,222),(181,206)],'y',(.165,.077),None),
 'bono':(4,(29,64),(238,4),(253,69),(47,129),[(29,64),(46,62.5),(55,65.5),(100,52),(150,38),(200,23),(212,17),(222,10),(238,4),(253,69),(243,70.5),(231,66.5),(205,74.5),(143,92.5),(100,103.5),(71,110.5),(61,123.5),(47,129)],'x',(.175,.056),None)}
# rows of a bottle: height in the photo, left edge, right edge. hide: columns that stand behind the next bottle and get a mirror image. neck: clear plastic in front of white
COLA=[(17,-16),(18,-17.5),(35,-17.5),(36,-15),(52,-16),(60,-19),(75,-27),(90,-33),(105,-36),(112,-36.5),(168,-36.5),(180,-34.5),(200,-31),(210,-30),(218,-30),(226,-31.5),(236,-35),(250,-36.5),(265,-35.5),(275,-33),(280,-29)]
two=lambda c,L:[(y,c+w,c-w) for y,w in L]
DRINK={'cola':(two(136,COLA),.215,None,(36,60)),'zero':(two(213.3,COLA),.215,None,(36,60)),
 'ciel':(two(78.5,[(43,-14),(44,-15.5),(60,-15.5),(61,-16.5),(63,-13),(72,-16),(80,-23),(90,-29),(100,-32),(157,-32),(170,-30.5),(190,-30),(203,-29),(222,-29),(230,-30.5),(250,-31),(262,-29),(268,-26),(270,-22)]),.21,(97,999),None),
 'pulpy':([(54,13,42.5),(55,11.5,44),(77,11.5,44.5),(78,14,41),(82,11,44),(90,5,46.5),(100,1,46.5),(140,.5,46.5),(253,.5,46.5),(257,2,45)],.2,None,None),
 'fanta':(two(271.5,[(44,-13),(45,-14),(59,-14.5),(61,-11.5),(70,-13),(76,-19),(83,-25),(92,-28.5),(105,-30),(160,-30),(180,-27.5),(190,-24.5),(200,-23),(208,-23.5),(222,-27),(240,-29.5),(255,-29.5),(265,-26),(269,-20)]),.21,(-9,250),(61,80)),
 'sprite':(two(321.8,[(53,-12),(54,-12.7),(71,-12.7),(72,-10.5),(85,-13.5),(100,-19.5),(112,-25),(120,-27.5),(172,-27.5),(190,-27),(240,-27),(252,-25.5),(256,-21)]),.21,(-9,302.5),None),
 'hawai':([(62,361,378),(63,360,378.5),(71.5,360,378.5),(72.5,363.5,374.5),(88,363,375.5),(97,359,380),(104,354.5,384),(110,352.5,388),(130,350.5,391),(170,350,392.5),(245,350,392.5),(249,354,389)],.21,None,(72,104.5)),
 'poms':([(72,400.5,420),(73,399.5,421),(90,399.5,421),(91,401,419),(105,396.5,425),(117,394,427),(135,391.5,431),(170,391.5,432.5),(225,393.5,431),(235,396,428),(240,400,423)],.2,None,None)}
def persp(im,q,w,h):   # the part of the photo between four corners, laid flat
    A=[];b=[]
    for (x,y),(X,Y) in zip(((0,0),(w,0),(w,h),(0,h)),q): A+=[[x,y,1,0,0,0,-X*x,-X*y],[0,0,0,x,y,1,-Y*x,-Y*y]]; b+=[X,Y]
    return np.linalg.solve(np.array(A,float),np.array(b,float))
def bleed(a,m,n=10):   # push the colours over the edge, so smaller copies do not get a dark rim
    a=a.astype(float); m=m.astype(float)
    for _ in range(n):
        s=np.zeros_like(a); k=np.zeros_like(m)
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0)): r=np.roll(m,(dy,dx),(0,1)); s+=np.roll(a,(dy,dx),(0,1))*r[...,None]; k+=r
        new=(m==0)&(k>0); a[new]=s[new]/k[new][:,None]; m[new]=1
    return a
def products(S):
    SRC={i:Image.open(f'{S}/{i}.png').convert('RGB') for i in range(1,6)}; W,H=1536,1024; sheet=np.zeros((H,W,4),'uint8'); OUT={}
    def place(n,a,m,x,y,long,size):
        h,w=m.shape; full=np.zeros((h+16,w+16,3)); fm=np.zeros((h+16,w+16)); full[8:-8,8:-8]=a; fm[8:-8,8:-8]=m>.5; full=bleed(full,fm); al=np.zeros((h+16,w+16)); al[8:-8,8:-8]=m
        sheet[y-8:y+h+8,x-8:x+w+8,:3]=np.clip(full,0,255); sheet[y-8:y+h+8,x-8:x+w+8,3]=np.clip(al*255,0,255)
        k=m if long=='y' else m.T; N=k.shape[0]; half=[k[min(N-1,int(i))].sum()/k.shape[1]/2 for i in range(N)]   # half the width, all along the pack
        P=[(0,half[1])]+[(i/N,half[i]) for i in sorted({int(N*(j+.5)/40) for j in range(40)})]+[(1,half[-2])]; keep=[P[0]]
        for i in range(1,len(P)-1):   # leave out points on a straight line
            a_,b_=keep[-1],P[i+1]
            if any(abs(q[1]-(a_[1]+(b_[1]-a_[1])*(q[0]-a_[0])/(b_[0]-a_[0])))>.006 for q in P if a_[0]<q[0]<b_[0]): keep.append(P[i])
        keep.append(P[-1]); OUT[n]={'cell':[round(v,5) for v in(x/W,y/H,(x+w)/W,(y+h)/H)],'long':long,'size':size,'line':[[round(s,4),round(v,4)] for s,v in keep]}
    at=[(16,16),(16,200),(16,384),(520,16),(1290,16),(520,250)]
    for (n,(i,*q,line,long,size,crimp)),(x,y) in zip(PACK.items(),at):
        L=460; w,h=(L,round(L*size[1]/size[0])) if long=='x' else (round(L*size[1]/size[0]),L); pad=round(L*.05) if crimp else 0; c=persp(None,[(X*4,Y*4) for X,Y in q],w-2*pad,h)
        im=np.asarray(SRC[i].transform((w-2*pad,h),Image.PERSPECTIVE,c,Image.BICUBIC)).astype(float); m=np.ones((h,w))
        if crimp:   # the pressed ends of the wrapper. the photo cuts them off or hides them
            col=np.array([int(crimp[k:k+2],16) for k in(1,3,5)],float); e=np.repeat(np.repeat((col*1.0)[None,None],h,0),pad,1); e=e*(1+.28*np.sin(np.arange(pad)*1.35))[None,:,None]+12; im=np.concatenate([e,im,e[:,::-1]],1); m[::9,:3]=0; m[::9,-3:]=0
        if line:
            M=np.array([[c[0],c[1],c[2]],[c[3],c[4],c[5]],[c[6],c[7],1]]); I=np.linalg.inv(M); P=[I@np.array([X*4,Y*4,1]) for X,Y in line]; k=Image.new('L',(w*4,h*4),0); ImageDraw.Draw(k).polygon([(p[0]/p[2]*4,p[1]/p[2]*4) for p in P],fill=255); m=np.asarray(k.resize((w,h),Image.LANCZOS))/255.
        place(n,im,m,x,y,long,list(size))
    x=24
    for n,(rows,tall,hide,neck) in DRINK.items():
        ph=np.asarray(SRC[5]).astype(float); y0,y1=rows[0][0],rows[-1][0]; h=460; wide=max(r-l for _,l,r in rows); w=round(h*wide/(y1-y0))//2*2; im=np.zeros((h,w,3)); m=np.zeros((h,w)); ys=[r[0] for r in rows]
        for j in range(h):
            y=y0+(j+.5)/h*(y1-y0); l,r=np.interp(y,ys,[q[1] for q in rows]),np.interp(y,ys,[q[2] for q in rows]); half=(r-l)/wide*w/2; t=np.arange(w)+.5-w/2; X=(l+r)/2+t/half*(r-l)/2*.985
            if hide: X=np.where((X>hide[0])&(X<hide[1]),l+r-X,X)
            f=X*4-.5; g=np.clip(np.floor(f).astype(int),0,ph.shape[1]-2); f=np.clip(f-g,0,1)[:,None]; row=ph[min(ph.shape[0]-1,int(y*4))]; im[j]=row[g]*(1-f)+row[g+1]*f; m[j]=np.clip(half-abs(t)+.5,0,1)
            if neck and neck[0]<=y<=neck[1]: s=np.clip(abs(t)/half,0,1)[:,None]; im[j]=im[j]*(np.array([.80,.85,.86])*(1-.42*s**3)-.10*np.exp(-((s-.55)/.12)**2))
        place(n,im,m,x,536,'y',[tall,round(tall*w/h,4)]); x+=w+28
    im=Image.fromarray(sheet); d=ImageDraw.Draw(im)
    for k,t in enumerate(('2 DH','4 DH')): X,Y=1376,560+k*90; d.rectangle([X-8,Y-8,X+136,Y+64],fill='#f7f5ee'); d.text((X+64,Y+28),t,font=F(44),fill='#17181a',anchor='mm'); OUT['tag'+t[0]]={'cell':[X/W,Y/H,(X+128)/W,(Y+56)/H]}
    im.save(T+'items.png',optimize=True); json.dump(OUT,open(T+'items.json','w'),separators=(',',':')); print('products',len(OUT),'last bottle ends at',x)
if len(sys.argv)>1: products(sys.argv[1])
# ---------------------------------------------------------------- coffee fronts. one metre is 1250 pixels, the picture covers y from -.36 to .36 and z from .06 to 1.82
K=1250; px=lambda y:(y+.36)*K; pz=lambda z:(1.82-z)*K
def glow(im,cx,cy,rx,ry,c): a=np.asarray(im).astype(float); yy,xx=np.mgrid[0:im.height,0:im.width]; a+=np.exp(-((xx-cx)/rx)**2-((yy-cy)/ry)**2)[...,None]*np.array(c); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def cup(im,cx,cy,r,tilt=.42,plate=True):   # a cup of coffee seen from above
    k=3; L=Image.new('RGBA',(im.width,im.height),(0,0,0,0)); s=Image.new('RGBA',(int(r*2.9*k),int(r*2.9*k)),(0,0,0,0)); d=ImageDraw.Draw(s); c=r*1.45*k; e=lambda q,f,dy=0:d.ellipse([c-q*r*k,c-q*r*k*tilt+dy*r*k,c+q*r*k,c+q*r*k*tilt+dy*r*k],fill=f)
    if plate: e(1.4,'#cfc6b8',.13); e(1.36,'#f3ede2',.10); e(.9,'#d9d0c2',.10)
    e(1.0,'#fbf7ef'); e(.92,'#5a2d13',.015); e(.88,'#8d5426',.02); e(.72,'#b57a40',.03); e(.5,'#cf9c62',.035); e(.28,'#e6c898',.04)
    s=s.resize((s.width//k,s.height//k),Image.LANCZOS); im.paste(s,(int(cx-s.width/2),int(cy-s.height/2)),s); return im
def button(d,box,text,dark,fill,lamp=None):
    x0,y0,x1,y1=box; d.rounded_rectangle([x0-3,y0-3,x1+3,y1+4],14,fill='#050505'); d.rounded_rectangle(box,12,fill=fill); d.rounded_rectangle([x0+5,y0+4,x1-5,y0+(y1-y0)*.42],8,fill=tuple(min(255,v+10) for v in ImageColor(fill))); s=25
    while d.textlength(text,font=F(s))>(x1-x0)-44: s-=1
    d.text((x0+16,(y0+y1)/2),text,font=F(s),fill=dark,anchor='lm'); d.ellipse([x1-20,(y0+y1)/2-5,x1-10,(y0+y1)/2+5],fill=lamp or '#e8a33a')
from PIL import ImageColor as IC
ImageColor=IC.getrgb
def buttons(d,m,fill,dark):
    for c,col in enumerate(CAT['coffees']):
        for r,n in enumerate(col): y,z=m['cols'][c],m['rows'][r]; button(d,[px(y-m['w']/2),pz(z+m['h']/2),px(y+m['w']/2),pz(z-m['h']/2)],CAT['items'][n]['name'].upper(),dark,fill)
def side(d,y,z,ink):   # display, coin slot, coin return and keypad on the right
    x=px(y); d.rounded_rectangle([x-62,pz(z)-32,x+62,pz(z)+32],6,fill='#0a1640'); d.text((x,pz(z)),'1 DH',font=F(34),fill=ink,anchor='mm'); d.rounded_rectangle([x-46,pz(z)+62,x+46,pz(z)+104],8,fill='#9aa0a6'); d.rounded_rectangle([x-22,pz(z)+79,x+22,pz(z)+87],3,fill='#08080a')
    for r in range(4):
        for c in range(3): X,Y=x-36+c*36,pz(z)+140+r*34; d.rounded_rectangle([X-13,Y-12,X+13,Y+12],4,fill='#c9ced3'); d.text((X,Y),'123456789*0#'[r*3+c],font=F(15),fill='#1a1b1e',anchor='mm')
W,H=round(.72*K),round(1.76*K)
def front(name,draw): m=CAT['machines'][name]; im=draw(m); y0,y1,z0,z1=m['niche']; d=ImageDraw.Draw(im); d.rounded_rectangle([px(y0)-14,pz(z1)-14,px(y1)+14,pz(z0)+14],12,outline='#3a3d42',width=8); im.save(T+name+'.jpg',quality=88)
def first(m):
    im=Image.new('RGB',(W,H),'#0e0d0d'); im=glow(im,W*.46,pz(.42),380,300,(74,36,14)); d=ImageDraw.Draw(im)
    for i,t in enumerate(('BUT','FIRST','COFFEE.')): d.text((74,58+i*112),t,font=F(112),fill='#f4f1ec')
    im=glow(im,px(-.085),pz(1.265),330,210,(26,28,32)); d=ImageDraw.Draw(im); buttons(d,m,'#eef1f4','#1b1c1f'); side(d,.255,1.34,'#9fb4ff'); return cup(im,W*.46,pz(.40),215)
def art(m):
    im=Image.new('RGB',(W,H),'#101012'); x1=px(.125)
    a=np.zeros((round(.33*K),round(x1-75),3)); yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]]; a[:]=np.array([176,150,122])-(xx/a.shape[1])[...,None]*50+(1-yy/a.shape[0])[...,None]*30; p=Image.fromarray(np.clip(a,0,255).astype('uint8')); q=p.resize((p.width*2,p.height*2)); d=ImageDraw.Draw(q); w,h=q.size
    # a woman in a hat who smells her coffee, in brown and cream like the real machine
    d.polygon([(w*.30,h),(w*.36,h*.74),(w*.50,h*.64),(w*.74,h*.68),(w*.92,h*.84),(w*.98,h)],fill='#4a3528'); d.ellipse([w*.52,h*.24,w*.86,h*.80],fill='#3a281e'); d.polygon([(w*.50,h*.55),(w*.66,h*.55),(w*.70,h*.80),(w*.48,h*.76)],fill='#b98f6d'); d.ellipse([w*.40,h*.22,w*.66,h*.68],fill='#d3ab88'); d.polygon([(w*.405,h*.40),(w*.365,h*.50),(w*.42,h*.52)],fill='#d3ab88')
    d.ellipse([w*.52,h*.26,w*.74,h*.62],fill='#5a3f2f'); d.arc([w*.425,h*.38,w*.49,h*.44],20,160,fill='#3a281e',width=7); d.arc([w*.41,h*.33,w*.50,h*.42],200,340,fill='#4a3324',width=6); d.arc([w*.395,h*.54,w*.45,h*.59],10,150,fill='#8c4a3a',width=7); d.ellipse([w*.28,h*.16,w*.86,h*.36],fill='#6e5340'); d.pieslice([w*.42,-h*.02,w*.78,h*.46],180,360,fill='#7d6049'); d.rectangle([w*.42,h*.19,w*.78,h*.235],fill='#3f2c21')
    d.polygon([(w*.20,h*.62),(w*.40,h*.62),(w*.375,h*.84),(w*.225,h*.84)],fill='#f4ecdf'); d.ellipse([w*.20,h*.585,w*.40,h*.655],fill='#fffaf0'); d.ellipse([w*.215,h*.595,w*.385,h*.645],fill='#6b3c1e'); d.polygon([(w*.36,h*.70),(w*.52,h*.78),(w*.46,h*.94),(w*.33,h*.84)],fill='#cda17c')
    q=q.filter(ImageFilter.GaussianBlur(5)); s=Image.new('L',q.size,0); e=ImageDraw.Draw(s)
    for k in range(3): e.line([(w*(.26+k*.04)+14*np.sin(t/9+k),h*.58-t*h*.0042) for t in range(70)],fill=150-k*20,width=14)
    q.paste('#fff6e8',(0,0),s.filter(ImageFilter.GaussianBlur(11))); im.paste(q.resize(p.size,Image.LANCZOS),(75,14))
    d=ImageDraw.Draw(im); d.rounded_rectangle([14,pz(1.475),x1,pz(1.155)],10,fill='#1c1b1b'); buttons(d,m,'#e9dfca','#2a1c12'); side(d,.245,1.36,'#6f8dff'); d.rounded_rectangle([px(.245)-62,24,px(.245)+62,84],6,fill='#e9e6dd'); d.text((px(.245),54),'COFFEE',font=F(24),fill='#2a1c12',anchor='mm')
    z0,z1=pz(.74),pz(.14); lower=Image.new('RGB',(round(x1-75),round(z0*0+z1-z0)),'#e6d2ac'); lower=glow(lower,lower.width*.75,lower.height*.45,260,260,(16,-8,-40)); cup(lower,lower.width*.72,lower.height*.46,170,.96,False); im.paste(lower,(75,round(z0)))
    for t,(a,b) in(('BREAK',(14,14+.33*K)),('ART OF',(z0,z1))):
        L=Image.new('RGB',(round(b-a),61),'#d9cfbf' if t=='BREAK' else '#e6d2ac'); s=70
        while ImageDraw.Draw(L).textlength(t,font=F(s))>L.width-16: s-=1
        ImageDraw.Draw(L).text((L.width/2,31),t,font=F(min(s,62)),fill='#241710',anchor='mm'); im.paste(L.rotate(90,expand=True),(14,round(a)))
    return im
front('coffee',first); front('coffeeart',art)
