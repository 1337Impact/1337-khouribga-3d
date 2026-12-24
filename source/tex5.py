# Makes the pictures of the vending machines: tex/items.png with every product, tex/items.json with their outlines, and the fronts: tex/necta.jpg, tex/coffee.jpg and tex/fronts.json.
# Run: python3 tex5.py [folder with 1.png to 5.png, the product photos at four times their size]. Without a folder it only draws the fronts again.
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
# ---------------------------------------------------------------- the fronts of the machines
# tex/necta.jpg holds every picture on the Necta machines (coffeeart is a Necta Kikko, snackc a Snakky), tex/coffee.jpg those of the coffee machine on floors 2 and 3. tex/fronts.json says where each part sits.
# lib/artofbreak.jpg holds the two "Art of the Break" posters from Necta's own leaflet. lib/hand.woff is the font Architects Daughter
PART={}
def part(im,name,sheet,x,y): sheet.paste(im,(x,y)); PART[name]=[(x+.5)/sheet.width,1-(y+im.height-.5)/sheet.height,(x+im.width-.5)/sheet.width,1-(y+.5)/sheet.height]
def fit(d,text,font,size,wide):
    while d.textlength(text,font=font(size))>wide: size-=1
    return font(size)
hand=lambda s:ImageFont.truetype(T+'../lib/hand.woff',s)
ITEM=lambda n:CAT['items'][n]['name']
def lines(d,text,font,size,wide):   # one line, or two when the name is long
    if d.textlength(text,font=font(size))<=wide: return [text],font(size)
    a,b=text.split(' ',1); return [a,b],fit(d,max(a,b,key=len),font,size,wide)
# the nine bars of the Kikko. every bar is 432 by 52 units: a silver shape that narrows to the ends, two cream fields and a round button at each end. furn.py cuts the same shape out of steel
def bars(m,k=2,up=3):
    w,h=432*k*up,54*k*up; out=Image.new('RGB',(432*k,54*k*9)); ends=np.linspace(0,1,40)
    side=lambda x:h/2*(.66+.34*(1-(2*x-1)**2))
    for r in range(9):
        im=Image.new('RGB',(w,h),'#d9dadb'); d=ImageDraw.Draw(im); sugar=r==0; fill,ink='#4a332c' if sugar else '#f1d5c1','#f3e7dc' if sugar else '#4a3a34'
        for i in range(w): d.line([(i,0),(i,h)],fill=tuple(int(v+16*np.cos((i/w-.5)*9)) for v in(222,223,225)))
        for s in(0,1):
            X=lambda x:x if not s else w-x; e=lambda x,f:side(x/w)*f
            for x0,x1,cut in((.018*w,.128*w,0),(.133*w,.487*w,1)):
                n=60; xs=np.linspace(x0,x1,n); rr=.055*w; f=lambda x:e(x,.86)*(1 if not cut else np.sqrt(max(0,1-max(0,(x-(x1-rr))/rr,(x0+rr*.7-x)/(rr*.7))**2.6))); d.polygon([(X(x),h/2-f(x)) for x in xs]+[(X(x),h/2+f(x)) for x in xs[::-1]],fill=fill)
            c=X(.04*w); R=.0215*w; d.ellipse([c-R,h/2-R,c+R,h/2+R],fill='#f7e6d3' if sugar else '#2a1712'); 
            if not sugar: d.ellipse([c-R*.55,h/2-R*.3,c+R*.75,h/2+R*.75],fill='#5e2f1c')
            t=('- SUGAR','+ SUGAR')[s] if sugar else ITEM(CAT['coffees'][s][r-1]).lower(); L,f=lines(d,t,hand,round(h*.40),.31*w); c=X(.31*w)
            if len(L)==2: f=hand(min(f.size,round(h*.34)))
            for i,q in enumerate(L): d.text((c,h/2+(i-(len(L)-1)/2)*h*.36),q,font=f,fill=ink,anchor='mm',stroke_width=1,stroke_fill=ink)
        out.paste(im.resize((432*k,54*k),Image.LANCZOS),(0,r*54*k))
    return out
def badge(t):
    a=np.linspace(214,150,128)[:,None,None]*np.ones((1,220,3))*np.array([1,1.005,1.015]); im=Image.fromarray(np.clip(a,0,255).astype('uint8')); s=Image.new('L',im.size,0); f=fit(ImageDraw.Draw(im),t,lambda s:ImageFont.truetype(FD.replace('Sans','Serif')%'-Bold',s),58,190); ImageDraw.Draw(s).text((112,66),t,font=f,fill=130,anchor='mm'); im.paste('#5a5e63',(0,0),s.filter(ImageFilter.GaussianBlur(4))); ImageDraw.Draw(im).text((110,63),t,font=f,fill='#ffffff',anchor='mm'); return im
def screen(*L):
    im=Image.new('RGB',(248,64),'#1d3fc4'); d=ImageDraw.Draw(im); f=ImageFont.truetype(FD.replace('Sans','SansMono')%'-Bold',24)
    for i,t in enumerate(L): d.text((10,17+i*29),t,font=f,fill='#e8eeff',anchor='lm')
    return im
def plate():   # which coins it takes
    im=Image.new('RGB',(248,210),'#0c0d0e'); d=ImageDraw.Draw(im); d.text((124,62),'DH',font=F(70),fill='#d6d9dc',anchor='mm')
    for y,L in((138,('0.50','1','2')),(180,('5','10'))): [d.text((124+(i-(len(L)-1)/2)*72,y),t,font=F(27),fill='#d6d9dc',anchor='mm') for i,t in enumerate(L)]
    return im
def keys():
    im=Image.new('RGB',(240,264),'#0c0d0e'); d=ImageDraw.Draw(im)
    for r in range(4):
        for c in range(3): x,y=40+c*80,33+r*66; d.rounded_rectangle([x-31,y-25,x+31,y+25],12,fill='#3c62ff'); d.rounded_rectangle([x-27,y-21,x+27,y+21],10,fill='#0f1c5c'); d.text((x,y),'123456789C0E'[r*3+c],font=F(30),fill='#cfdcff',anchor='mm')
    return im
def necta():
    s=Image.new('RGB',(1600,972),'#1a1c1e'); part(bars(CAT['machines']['coffeeart']),'bars',s,0,0); a=Image.open(T+'../lib/artofbreak.jpg').convert('RGB'); part(a.crop((0,0,338,285)).resize((470,396),Image.LANCZOS),'top',s,870,0); part(a.crop((338,0,676,467)).resize((410,566),Image.LANCZOS),'low',s,870,402)
    for im,n,y in((badge('Kikko'),'kikko',0),(badge('Snakky'),'snakky',134),(screen('CHOOSE A DRINK','Price: 1.00 DH'),'lcd',268),(screen('CHOOSE A SNACK','from 2.00 DH'),'lcds',338),(plate(),'coins',408),(keys(),'keys',624)): part(im,n,s,1346,y)
    s.save(T+'necta.jpg',quality=90,subsampling=0)
def glow(im,cx,cy,rx,ry,c): a=np.asarray(im).astype(float); yy,xx=np.mgrid[0:im.height,0:im.width]; a+=np.exp(-((xx-cx)/rx)**2-((yy-cy)/ry)**2)[...,None]*np.array(c); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def swirl(w,h):   # coffee that turns around in a wide cup, as on the front of the machine on floor 3
    yy,xx=np.mgrid[0:h,0:w].astype(float); x=(xx-w*.5)/(w*.40); y=(yy-h*.62)/(h*.27); r=np.hypot(x,y); a=np.arctan2(y,x); im=np.zeros((h,w,3))+[13,11,11]; im+=(np.exp(-(r/1.15)**4)*np.clip(np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy))/60,0,1))[...,None]*[34,16,8]
    lay=lambda m,c:im.__setitem__(slice(None),im*(1-m[...,None])+np.array(c)*m[...,None]); edge=lambda v,s=.02:np.clip(v/s,0,1)
    body=edge(1-r); lay(body,[70,33,17]); arms=(.5+.5*np.cos(a*2-r*7.5))**5*np.exp(-((r-.55)/.36)**2); lay(np.clip(arms,0,1)*body*.75,[196,132,82]); lay(np.clip((.5+.5*np.cos(a*2-r*7.5+1.1))**9*np.exp(-((r-.7)/.3)**2),0,1)*body*.55,[232,190,140])
    rim=np.exp(-((r-1.03)/.035)**2); lay(rim*(.35+.65*np.clip(.5+.5*np.cos(a+2.6),0,1)**2),[205,190,178]); j=np.exp(-((x-.10-.05*np.sin(y*5))/.05)**2)*(yy<h*.60); lay(np.clip(j*np.clip(yy/(h*.12),0,1),0,1)*.8,[150,92,54]); return Image.fromarray(np.clip(im,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1))
def first(m):   # black, white letters that glow, two lit rows of buttons in the middle with the names beside them
    k=1000; w,h=600,1710; a=Image.new('RGB',(w,h),'#0d0b0b'); a.paste(swirl(560,560),(20,1090)); L=Image.new('RGB',(w,h)); d=ImageDraw.Draw(L); [d.text((52,42+i*72),t,font=F(76),fill='#ffffff') for i,t in enumerate(('BUT','FIRST','COFFEE.'))]; g=np.asarray(a).astype(float)+np.asarray(L.filter(ImageFilter.GaussianBlur(9))).astype(float)*.28; a=Image.fromarray(np.clip(g,0,255).astype('uint8')); a.paste('#fbfdff',(0,0),L.convert('L'))
    K=2800; y0,y1,z0,z1=m['cols'][0]-m['w']/2-.006,m['cols'][1]+m['w']/2+.006,m['rows'][-1]-.03,m['rows'][0]+.066; b=Image.new('RGB',(round((y1-y0)*K),round((z1-z0)*K)),'#0d0b0b'); d=ImageDraw.Draw(b); px=lambda y:(y-y0)*K; pz=lambda z:(z1-z)*K; c=(m['cols'][0]+m['cols'][1])/2; lit=[]
    for s,col in zip((-1,1),CAT['coffees']):
        for n,z in zip(col,m['rows']):
            in_,out=c+s*.047,c+s*(.0845+m['w']/2-.001); x0,x1=sorted((px(in_),px(out))); d.rounded_rectangle([x0,pz(z+.0205),x1,pz(z-.0205)],8,fill='#3a3a3e'); q,f=lines(d,ITEM(n),lambda s:F(s),32,x1-x0-20)
            for i,t in enumerate(q): d.text(((x0+x1)/2,pz(z)+(i-(len(q)-1)/2)*f.size*1.12),t,font=f,fill='#f2f3f5',anchor='mm')
            lit.append((c+s*.0255,z,.0165,.0185))
    lit+=[(c+i*.024,m['rows'][0]+.047,.0085,.010) for i in(-1,0,1)]; q=Image.new('L',b.size,0); e=ImageDraw.Draw(q); [e.rounded_rectangle([px(y-w_),pz(z+h_),px(y+w_),pz(z-h_)],10,fill=255) for y,z,w_,h_ in lit]; b=Image.fromarray(np.clip(np.asarray(b).astype(float)+np.asarray(q.filter(ImageFilter.GaussianBlur(16))).astype(float)[...,None]*.22,0,255).astype('uint8')); b.paste('#f8fbff',(0,0),q)
    s=Image.new('RGB',(w+8+b.width,h),'#0d0b0b'); part(a,'first',s,0,0); part(b,'names',s,w+8,0); part(screen('CHOOSE A DRINK','Price: 1.00 DH'),'lcd3',s,w+8,b.height+8); PART['box']=[y0,y1,z0,z1]; s.save(T+'coffee.jpg',quality=88,subsampling=0)
necta(); first(CAT['machines']['coffee']); json.dump({k:[round(v,5) for v in q] for k,q in PART.items()},open(T+'fronts.json','w'),separators=(',',':'))
