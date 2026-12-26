# The built-in music of disco mode, made with maths, so it belongs to nobody else.   v/bin/python disco.py   writes audio/disco.mp3
# 32 bars at BPM beats a minute, which start over without a seam. The file holds PAD seconds more at both ends, taken from the other end, because mp3 adds some silence. disco.js cuts them off and must say the same BPM, BARS and PAD.
import numpy as np,subprocess,os
SR=44100; BPM=118; BARS=32; PAD=.5; BEAT=60/BPM; N=round(BARS*4*BEAT*SR); R=np.random.default_rng(1337); TAU=2*np.pi
def env(n,a,d,s=0,r=.02,hold=0):   # attack, decay to s, release at the end
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.where(t<a+hold,1,s+(1-s)*np.exp(-(t-a-hold)/d)); k=min(n,int(r*SR)); e[-k:]*=np.linspace(1,0,k); return e
def _smooth(n):
    best=1<<n.bit_length()
    p5=1
    while p5<best:
        p3=p5
        while p3<best:
            m=p3
            while m<n: m<<=1
            if m<best: best=m
            p3*=3
        p5*=5
    return best
def band(x,lo,hi,wrap=False):
    n=len(x)
    if wrap and n>65536:
        M=_smooth(n+4096); pad=M-n; p0=pad>>1; p1=pad-p0
        y=np.concatenate([x[-p0:],x,x[:p1]]) if p0 else np.concatenate([x,x[:p1]])
        f=np.fft.rfftfreq(M,1/SR); g=1/np.sqrt(1+(f/hi)**6); g=g*(1/np.sqrt(1+(lo/np.maximum(f,1))**6) if lo else 1)
        return np.fft.irfft(np.fft.rfft(y)*g,M)[p0:p0+n]
    f=np.fft.rfftfreq(n,1/SR); g=1/np.sqrt(1+(f/hi)**6); g=g*(1/np.sqrt(1+(lo/np.maximum(f,1))**6) if lo else 1); return np.fft.irfft(np.fft.rfft(x)*g,n)
hz=lambda m:440*2**((m-69)/12)
_SAW_TAB={}; _SAW_M=4096
def saw(f,n,cut,ph=None):   # bandlimited sawtooth via single-cycle IFFT wavetable + linear interpolation
    key=(round(f,2),cut); tab=_SAW_TAB.get(key)
    if tab is None:
        K=int(min(15000,cut*3)/f); S=np.zeros(_SAW_M//2+1,complex)
        if K>=1:
            k=np.arange(1,K+1,dtype=float)
            S[1:K+1]=-0.5j*_SAW_M*(0.6/(k*np.sqrt(1.0+(f*k/cut)**4)))
        t=np.fft.irfft(S,_SAW_M); tab=np.empty(_SAW_M+1); tab[:-1]=t; tab[-1]=t[0]; _SAW_TAB[key]=tab
    pos=((np.arange(n)*(f/SR)+(0.0 if ph is None else ph/TAU))%1.0)*_SAW_M
    i0=pos.astype(np.int32); frac=pos-i0
    return tab[i0]+frac*(tab[i0+1]-tab[i0])
L=np.zeros((N,2))
def put(bus,x,beat,g=1,pan=0):   # the end of a note goes on at the start of the loop
    i=int(round(beat*BEAT*SR))%N; m=len(x); gl=g*np.cos((pan+1)*np.pi/4)*1.414; gr=g*np.sin((pan+1)*np.pi/4)*1.414
    if i+m<=N: bus[i:i+m,0]+=x*gl; bus[i:i+m,1]+=x*gr
    else:
        k=N-i; bus[i:,0]+=x[:k]*gl; bus[i:,1]+=x[:k]*gr; bus[:m-k,0]+=x[k:]*gl; bus[:m-k,1]+=x[k:]*gr
bus=lambda:np.zeros((N,2)); drums,bass,keys,strs,lead=[bus() for _ in range(5)]
# drums
n=int(.34*SR); t=np.arange(n)/SR; kick=np.sin(TAU*(48*t+(150/38)*(1-np.exp(-38*t))))*np.exp(-t*9)+band(R.normal(size=n),2000,7000)*np.exp(-t*300)*.25; kick=np.tanh(kick*1.5)*env(n,.001,9)
n=int(.26*SR); t=np.arange(n)/SR; clap=band(R.normal(size=n),900,5200)*(sum(np.exp(-np.maximum(t-d,0)*260)*(t>=d) for d in(0,.011,.022))*.6+np.exp(-np.maximum(t-.03,0)*24)*(t>=.03)); clap/=np.abs(clap).max()
hat=lambda d:(lambda n:band(R.normal(size=n),7500,15000)*env(n,.001,d))(int(d*5*SR)); shut=[hat(.022) for _ in range(6)]; wide=[hat(.085) for _ in range(4)]
crash=band(R.normal(size=int(2.4*SR)),4200,14000)*env(int(2.4*SR),.002,.55)
# the chords: two bars each. the bass plays the root, the rest the upper notes
CH=[(45,(57,60,64,67,71)),(50,(57,60,62,66,69)),(41,(57,60,64,65,69)),(43,(55,59,62,66,71))]*4   # Am9, D7, Fmaj7, G maj7
for bar in range(BARS):
    q=bar*4; part=bar//8; brk=bar in range(16,22)   # a break in the middle: no drums, only the strings and the bass
    root,ch=CH[bar//2]
    if not brk:
        for b in range(4): put(drums,kick,q+b,.95)
        for b in(1,3): put(drums,clap,q+b,.5,.05)
        for b in range(4): put(drums,wide[(bar+b)%4],q+b+.5,.55,.12)
        for s in range(16):
            if s%4!=2: put(drums,shut[(s*5+bar)%6],q+s/4+(.018 if s%2 else 0),(.34,.16,.0,.22)[s%4],-.25)
        if bar%8==7: [put(drums,clap,q+3+k/4,.16+.07*k,.1-.1*k) for k in range(4)]
    else:
        for b in(1,3): put(drums,clap,q+b,.2,.05)
        for s in range(8): put(drums,shut[s%6],q+s/2,.2,-.25)
    if bar in(0,8,22): put(drums,crash,q,.33,-.1)
    # an octave bass that leaves room for the kick
    for b,o,d in((0,0,.4),(.75,0,.2),(1.5,12,.3),(2,0,.35),(2.5,12,.22),(3.25,7,.2),(3.5,12,.3)) if bar%4!=3 else((0,0,.4),(.5,12,.3),(1.5,12,.3),(2,0,.3),(2.5,7,.2),(3,10,.25),(3.5,12,.25)):
        n=int(d*BEAT*1.15*SR); f=hz(root+o-(12 if root>46 else 0)); x=saw(f,n,620)*env(n,.004,.16,.45,.03)+np.sin(TAU*f*np.arange(n)/SR)*env(n,.004,.3,.5,.03)*.9; put(bass,np.tanh(x*1.2),q+b,.42)
    # the choppy guitar of every disco song, on the sixteenths
    for s,g in((2,.8),(3,.4),(6,1),(9,.5),(10,.9),(14,.8),(15,.45)):
        n=int(.13*SR); x=sum(saw(hz(m+12)*(1+R.normal()*8e-4),n,2600,R.uniform(0,6)) for m in ch[1:4])*env(n,.002,.035,0,.02); put(keys,band(x,500,6000),q+s/4,.3*g,.45)
    # strings, from the second part on
    if part>0 and bar%2==0:
        n=int(8*BEAT*SR*1.02)
        for m in ch:
            for dt,pan in((-.0035,-.7),(.0008,0),(.004,.7)): put(strs,saw(hz(m+12)*(1+dt),n,1900 if brk else 3200,R.uniform(0,6))*env(n,.18,9,.8,.35),q,.05,pan)
    # a bright line on top, in the third and the last part
    if part==3 or brk or part==1 and bar%8>3:
        for k,(b,i,o) in enumerate(((0,4,12),(.75,3,12),(1.5,4,12),(2.25,2,12),(3,3,12),(3.5,1,24))):
            if (bar+k)%5==4: continue
            n=int(.62*BEAT*SR); f=hz(ch[i]+o); t=np.arange(n)/SR; x=(np.sin(TAU*f*t+1.6*np.exp(-t*9)*np.sin(TAU*2*f*t))+.25*saw(f,n,3000))*env(n,.004,.16,.12,.05)
            for e in range(3): put(lead,x,q+b+e*.75,.17*.42**e,(-.3,.5,-.6)[e])
# the kick pushes everything else down for a moment
ph=(np.arange(N)/SR/BEAT)%1; on=np.repeat([0 if b in range(16,22) else 1 for b in range(BARS)],4); on=on[np.minimum((np.arange(N)/SR/BEAT).astype(int),BARS*4-1)]; duck=(1-.62*on*np.exp(-ph*5.5))[:,None]
out=drums*.9+bass*(.35+.65*duck)+keys*(.5+.5*duck)+strs*duck+lead*(.6+.4*duck)
wet=np.zeros_like(out); src=keys*.5+strs*.5+lead*.8+drums*.05; ir=R.normal(size=(int(1.6*SR),2))*np.exp(-np.arange(int(1.6*SR))/SR*4.2)[:,None]   # a room, around the end of the loop as well
# N=2870237 is prime; linear convolution at smooth FFT length M wrapped mod N is exact and avoids Bluestein fallback
M_conv=_smooth(N+len(ir)-1)
for c in(0,1):
    y=np.fft.irfft(np.fft.rfft(src[:,c],M_conv)*np.fft.rfft(band(ir[:,c],250,6500),M_conv),M_conv)
    wet[:,c]=y[:N]; wet[:len(ir)-1,c]+=y[N:N+len(ir)-1]
out+=wet*.018; mid=out.mean(1,keepdims=True); low=np.stack([band(out[:,c]-mid[:,0],140,20000,wrap=True) for c in(0,1)],1); out=mid+low   # the lowest notes stay in the middle
out*=.17/np.sqrt((out**2).mean()); out=np.tanh(out*1.05)*.94
p=int(PAD*SR); a=np.concatenate([out[-p:],out,out[:p]]).astype(np.float32); os.makedirs('audio',exist_ok=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a','112k','-map_metadata','-1','audio/disco.mp3'],input=a.tobytes(),check=True)
print(f'audio/disco.mp3 {N/SR:.2f} s, {os.path.getsize("audio/disco.mp3")//1024} KiB, loudest {np.abs(out).max():.2f}')
