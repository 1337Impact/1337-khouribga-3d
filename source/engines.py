# Makes audio/engine_*.mp3 from real recordings. You only need it to change them. All of them are in the public domain (CC0) on freesound.org, CREDITS.md names them.
#   v/bin/python -I engines.py folder [m4 golf getz moto]     folder holds one directory for each recording: 335345/a.mp3 and so on
# An engine never holds its speed in a recording. So this follows the bangs, stretches time until every turn takes equally long, and then joins short runs of turns into a loop that does not repeat itself soon.
# Each file holds its loops one after the other. Every loop goes on for PAD seconds at both ends, so a cut at any place in there fits. The start of the engine comes last. engine.js knows the speeds (at) and the length (LEN).
import sys,subprocess,numpy as np
R=32000; LEN=2.4; PAD=.1; SRC=sys.argv[1]; rng=np.random.default_rng(1337)
def load(i): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{SRC}/{i}/a.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def band(x,lo,hi=1e9):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1e-3))**4))*(1/(1+(f/hi)**4)),len(x))
# per: bangs in one cycle of two turns. guide: [seconds, bangs per second], read from a picture of the tones. returns the sound with equally long cycles, SP samples each, and the turns per minute of each cycle
SP=2048
def cycles(x,guide,per):
    T,G=np.array(guide,float).T; s,e=T[0],T[-1]; n=int(2**np.clip(np.round(np.log2(7*R/np.median(G))),11,14)); hop=128; y=np.pad(x[int(s*R):int(e*R)],n//2); w=np.hanning(n); t=np.arange(0,len(y)-n,hop); S=np.abs(np.fft.rfft(np.stack([y[i:i+n]*w for i in t]),8*n)); S=np.log1p(S/np.median(S,1)[:,None])
    g=np.interp(t/R+s,T,G); q=np.linspace(-.13,.13,105); C=np.zeros((len(t),len(q)))
    for h in range(1,9):
        k=g[:,None]*(1+q)*h*8*n/R; i=k.astype(int); r=k-i; C+=(np.take_along_axis(S,i,1)*(1-r)+np.take_along_axis(S,i+1,1)*r)/h**.4
    D=C[0]; B=[]
    for c in C[1:]:
        o=np.stack([np.concatenate([np.full(max(0,d),-1e9),D[max(0,-d):len(D)-max(0,d)],np.full(max(0,-d),-1e9)])-.15*abs(d) for d in range(-4,5)]); b=o.argmax(0); B.append(b); D=o.max(0)+c
    p=[int(D.argmax())]
    for b in B[::-1]: p.append(p[-1]-(b[p[-1]]-4))
    f=g*(1+q[np.array(p[::-1])]); f=np.convolve(np.pad(f,8,'edge'),np.hanning(17)/np.hanning(17).sum(),'valid'); z=x[int(s*R):int(e*R)]; F=np.interp(np.arange(len(z)),t,f); ph=2*np.pi*np.cumsum(F)/R
    up=8; Z=np.fft.irfft(np.fft.rfft(z),len(z)*up)*up; c=ph/2/np.pi/per
    for step in range(7):   # the picture is a little blurred. so every cycle slides until it fits its neighbours
        n0,n1=int(np.ceil(c[0])),int(np.floor(c[-1])); at=np.interp(np.arange(n0*SP,n1*SP)/SP,c,np.arange(len(z))); out=np.interp(at*up,np.arange(len(Z)),Z).reshape(-1,SP); m=len(out)
        if step==6 or m<4: break
        Q=out-out.mean(1,keepdims=True); Q/=np.linalg.norm(Q,axis=1)[:,None]+1e-9; W=np.fft.rfft(Q); W[:,int(90 if per>1 else 60):]=0; j=np.arange(m); K=np.exp(-((j[:,None]-j)/(3.5-.3*step))**2)*(j[:,None]!=j); co=np.fft.irfft(W*np.conj(K@W)); lim=int(SP*(.42-.04*step)/max(per,3)); r=np.arange(-lim,lim+1); d=r[co[:,r].argmax(1)]/SP; v=np.pad(d,2,'edge'); d=np.median(np.stack([v[i:i+m] for i in range(5)]),0)*.6+d*.4 if m>6 else d
        c=c-np.interp(c,n0+j+.5,d-d.mean())
    rpm=120*R/np.diff(np.append(at[::SP],at[-1]+at[-1]-at[-2])); return out,rpm
# how loud each region of tones is, smoothed
def shape(x,n=4096):
    w=np.hanning(n); P=np.mean([np.abs(np.fft.rfft(x[i:i+n]*w))**2 for i in range(0,len(x)-n,n//4)],0); f=np.fft.rfftfreq(n,1/R); c=np.geomspace(40,R/2*.98,44); return c,np.array([np.log(np.mean(P[(f>k/1.22)&(f<k*1.22+8)])+1e-12) for k in c])/2
def filt(x,c,g):   # a loop goes in, a loop comes out
    f=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(np.fft.rfft(x)*np.exp(np.interp(np.log(np.maximum(f,1)),np.log(c),g)),len(x))
# one loop at a speed. pool: pieces of cycles. near: how far their own speed may be from src. steady loops keep long runs
def loop(pool,rpm,src=None,run=5,near=1.16,hot=0,keep=1.):
    src=src or rpm; n=int(round(LEN*rpm/120)); L=int(LEN*R); cand=[];
    while not cand:
        cand=[(p,i) for p,(c,r) in enumerate(pool) for i in range(1,len(c)-run-1) if src/near<r[i+run//2]<src*near and src/near<r[i]<src*near]; near*=1.06
    y=np.zeros(n*SP); w=np.zeros(n*SP); f=SP//2; k=0; past=[]
    while k<n:
        m=min(run,n-k); q=[c for c in cand if c not in past[-min(8,len(cand)//3):]] or cand; p,i=q[rng.integers(len(q))]; past.append((p,i)); a=pool[p][0].reshape(-1); s=a[i*SP-f//2:(i+m)*SP+f//2].copy(); s/=np.sqrt((s*s).mean())+1e-9; e=np.ones(len(s)); r=.5-.5*np.cos(np.linspace(0,np.pi,f)); e[:f]=r; e[-f:]=r[::-1]; j=(np.arange(len(s))+k*SP-f//2)%len(y); y[j]+=s*e; w[j]+=e; k+=m
    y/=w; F=np.fft.rfft(y); Y=np.zeros(L//2+1,complex); m=min(len(F),len(Y)); Y[:m]=F[:m]; y=np.fft.irfft(Y,L); y/=y.std()
    real=np.mean([pool[p][1][i] for p,i in past]); s=rpm/real   # played faster than it was, so its colour moved up. move it back
    if abs(np.log(s))>.03: c,g=shape(np.tile(y,2)); y=filt(y,c,np.clip(np.interp(np.log(c)+np.log(s),np.log(c),g)-g,-2.2,2.2)*keep); y/=y.std()
    if hot: y=np.tanh(y*hot); y-=y.mean(); y/=y.std()
    print(f'   {rpm:5d} from {real:5.0f}  {len(cand):3d} places, sharpest peak {np.abs(y).max():.1f}'); return y
def tone(y,pts): c,g=np.array(pts,float).T; return filt(y,c,g*np.log(10)/20)
# the engine starts: the same recording, from the first turn of the starter
def begin(x,s,n=1.5): y=x[int(s*R):int((s+n)*R)].copy(); k=int(.5*R); y[-k:]*=np.linspace(1,0,k)**1.5; y[:200]*=np.linspace(0,1,200); return y/np.sqrt((y*y).mean())*.12
def save(name,L,first):
    p=int(PAD*R); out=[]
    for y,v in L: y=y/y.std()*.16*v; y=np.where(np.abs(y)>.6,np.sign(y)*(.6+.35*np.tanh((np.abs(y)-.6)/.35)),y); out.append(np.concatenate([y[-p:],y,y[:p]]))
    out.append(np.clip(first,-.9,.9)); a=np.concatenate(out).astype(np.float32); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','72k','-map_metadata','-1',f'audio/{name}.mp3'],input=a.tobytes(),check=True); print(name,len(L),'loops')
want=sys.argv[2:] or ['m4','golf','getz','moto']
if 'm4' in want or 'golf' in want:   # a BMW M4 revved at a stand. six cylinders, 5300 turns at most
    x=band(load(335345),28); fall=[cycles(x,g,6) for g in ([(184.2,256),(184.6,208),(185,160),(185.5,113),(185.9,76)],[(159.5,208),(160,150),(160.5,99),(160.9,62)],[(156.4,226),(157,160),(157.6,96)],[(164.8,218),(165.3,160),(165.9,95)])]; rise=[cycles(x,g,6) for g in ([(159.05,125),(159.2,190),(159.3,220),(159.48,212)],[(183.72,150),(183.9,222),(184.08,264),(184.2,258)],[(182.1,140),(182.3,195),(182.45,196)])]; m4=[cycles(x,[(176,33.4),(177.5,32.4),(180.4,33)],6)]
if 'm4' in want:
    warm=[(50,7),(110,5),(250,1),(900,0),(3000,-1),(9000,-3)]
    save('engine_m4',[(tone(loop(m4,660,run=12),[(50,9),(120,3),(300,0),(9000,-3)]),.8),*[(tone(loop(rise+fall,a,s,run=k,hot=1),warm),1) for a,s,k in ((1900,2100,3),(3300,3300,3),(4900,4600,4),(6700,4700,4))],*[(tone(loop(fall,a,s,run=5),warm),1) for a,s in ((1900,1950),(3300,3200),(5000,4500))]],begin(x,4.0))
if 'golf' in want:   # a BMW 320 from 1988 at its exhaust, six cylinders as in the Golf R32
    x=band(load(173005),22); idle=[cycles(x,[(3,39),(4,38.3),(5.5,38)],6),cycles(x,[(23,34.5),(25.6,34)],6)]; up=[cycles(x,g,6) for g in ([(5.95,75),(6.1,98),(6.3,96)],[(7,88),(7.2,113),(7.5,104)],[(7.7,100),(8,121),(8.3,110),(8.6,124),(8.8,116),(9,127),(9.3,117),(9.6,123),(9.9,119)],[(17,110),(17.3,128),(17.5,121),(17.9,157),(18.3,153),(18.6,160),(18.8,162),(19,175)])]; down=[cycles(x,g,6) for g in ([(19.1,172),(19.5,148),(20,120),(20.5,98),(21,75)],[(10,118),(10.5,92),(11,69)])]; t=[(60,0),(200,2),(600,3),(1200,0),(2500,-4),(9000,-8)]
    save('engine_golf',[(tone(loop(idle,740,run=10),t),.8),*[(tone(loop(up,a,s,run=4,hot=.8),t),1) for a,s in ((1700,2300),(2700,2450),(3900,3200))],(tone(loop(rise+fall[:2],5600,4700,run=4,hot=.8),[(60,2),(200,3),(700,1),(2500,-2),(9000,-6)]),1),*[(tone(loop(down,a,s,run=5),t),1) for a,s in ((1700,1700),(3000,2700),(4800,2900))]],begin(x,.65))
if 'getz' in want:   # a small car with four cylinders, revved at its exhaust
    x=band(load(433584),25); idle=[cycles(x,[(3,48.5),(6,48),(9.8,48)],4)]; up=[cycles(x,g,4) for g in ([(10.4,55),(10.6,78),(10.85,98)],[(12.3,60),(12.6,69),(12.9,76),(13.1,74)],[(13.35,66),(13.6,88),(13.75,98),(14,92),(14.2,97),(14.5,89),(14.8,99),(14.95,96)],[(15.45,78),(15.7,99),(15.95,111)],[(16.6,92),(16.9,96),(17.2,98)])]; down=[cycles(x,g,4) for g in ([(10.95,96),(11.4,73),(12,57)],[(16,110),(16.3,98),(16.6,90)],[(17.4,93),(17.8,75),(18.3,60),(19,52)])]; t=[(60,0),(200,1),(700,3),(1500,1),(3000,-3),(9000,-7)]
    save('engine_getz',[(tone(loop(idle,1000,1430,run=12),t),.7),*[(tone(loop(up,a,s,run=4,hot=.7),t),1) for a,s in ((2000,2250),(2900,2750),(4200,2850),(5900,2900))],*[(tone(loop(down,a,s,run=5),t),1) for a,s in ((1900,1900),(3000,2500),(4800,2700))]],begin(x,1.35))
if 'moto' in want:   # a Honda with one cylinder of 250 cc, ridden through its gears
    x=band(load(361407),18); idle=[cycles(x,g,1) for g in ([(41,12.65),(44,12.65)],[(45.7,12.6),(48.4,12.6)],[(53.6,12.6),(56.5,12.6)])]; up=[cycles(x,g,1) for g in ([(19.35,33),(20,42),(20.65,51)],[(21.1,37),(22,43),(22.9,49)],[(25.5,31),(26.5,32.5),(27.3,38),(27.8,44),(28.4,51)])]; down=[cycles(x,g,1) for g in ([(28.95,36),(30,32.5),(31,30)],[(31.2,29.5),(32,27.5),(33,25)])]; t=[(40,-2),(120,0),(1000,1),(9000,0)]
    save('engine_moto',[(loop(idle,1500,run=9),.8),*[(tone(loop(up,a,s,run=9,hot=.7),t),1) for a,s in ((3900,4150),(5100,5100),(6600,5700),(8600,5750))],*[(tone(loop(down,a,s,run=9),t),1) for a,s in ((3500,3650),(5000,4000),(7500,4100))]],begin(x,3.35))
