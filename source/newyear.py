# The New Year's music, made with maths, so it belongs to nobody else.   v/bin/python newyear.py [song|box|fx|voice]   writes audio/newyear.mp3, audio/newyear_box.mp3, audio/newyear_fx.mp3 and audio/newyear_voice.mp3
# The melody is Auld Lang Syne, an old Scottish song that anybody may use. TEMPORARY: it goes away together with newyear.js.
# newyear.mp3 starts at midnight and lasts almost five minutes: 4 bars of bells, the song slowly, three times with drums and hand drums, slowly again, twice with everything, and an end. newyear_box.mp3 is a music box that loops beside the tree. newyear_fx.mp3 holds the noises of the fireworks, one after the other.
# ElevenLabs made the voice and the recordings of the fireworks. fx and voice read them from out/takes/newyear_*.mp3, which stays out of git. TAKES says which ones, with the text that made them.
import numpy as np,subprocess,os,sys
PART=sys.argv[1:] or ['song','box','fx','voice']
SR=44100; TAU=2*np.pi; R=np.random.default_rng(2027); hz=lambda m:440*2**((m-69)/12)
# beat, note, length in beats. it starts with one beat before the first bar. bars of four beats, in F
SONG=[(-1,60,1),
 (0,65,1.5),(1.5,65,.5),(2,65,1),(3,69,1),(4,67,1.5),(5.5,65,.5),(6,67,1),(7,69,1),(8,65,1.5),(9.5,65,.5),(10,69,1),(11,72,1),(12,74,3),(15,74,1),
 (16,72,1.5),(17.5,69,.5),(18,69,1),(19,65,1),(20,67,1.5),(21.5,65,.5),(22,67,1),(23,69,1),(24,65,1.5),(25.5,62,.5),(26,62,1),(27,60,1),(28,65,3),(31,74,1),
 (32,72,1.5),(33.5,69,.5),(34,69,1),(35,65,1),(36,67,1.5),(37.5,65,.5),(38,67,1),(39,74,1),(40,72,1.5),(41.5,69,.5),(42,69,1),(43,72,1),(44,74,3),(47,77,1),
 (48,72,1.5),(49.5,69,.5),(50,69,1),(51,65,1),(52,67,1.5),(53.5,65,.5),(54,67,1),(55,69,1),(56,65,1.5),(57.5,62,.5),(58,62,1),(59,60,1),(60,65,3)]
F,C7,B,DM,F7=(53,57,60,65),(52,58,60,67),(50,58,62,65),(50,57,62,65),(51,57,60,65)
CH=[F,C7,F,B,F,C7,B,F,F,C7,F7,B,F,C7,B,F]; ROOT=[41,36,41,46,41,36,46,41,41,36,41,46,41,36,46,41]   # one chord a bar
def tail(x,sec=.01): k=min(len(x),int(sec*SR)); x[-k:]*=np.linspace(1,0,k); return x
def bell(m,sec,bright=1):   # a big bell: partials that are not in tune with each other
    t=np.arange(int(sec*SR))/SR; f=hz(m); return tail(sum(a*np.sin(TAU*f*k*t+i)*np.exp(-t*d) for i,(k,a,d) in enumerate(((.5,.35,.7),(1,.8,1.1),(1.19,.35,1.6),(1.5,.25,1.9),(2,.55*bright,2.1),(2.74,.3*bright,3.2),(4.1,.16*bright,5))))*np.minimum(1,t/.002),.2)
def box(m,sec=2.2):   # a music box: a soft comb of steel
    t=np.arange(int(sec*SR))/SR; f=hz(m); return tail((np.sin(TAU*f*t)*np.exp(-t*2.4)+.28*np.sin(TAU*f*3.01*t)*np.exp(-t*7)+.12*np.sin(TAU*f*6.3*t)*np.exp(-t*18))*np.minimum(1,t/.0015),.1)
def lp(x,hi,lo=0):
    n=len(x); M=1<<(n-1).bit_length(); f=np.fft.rfftfreq(M,1/SR); g=1/np.sqrt(1+(f/hi)**6); g=g/np.sqrt(1+(lo/np.maximum(f,1))**6) if lo else g; return np.fft.irfft(np.fft.rfft(x,M)*g,M)[:n]
def horn(m,sec,cut=2300,att=.05):   # brass or strings: many harmonics, slightly apart, that open up
    n=int((sec+.18)*SR); t=np.arange(n)/SR; f=hz(m); x=np.zeros(n)
    for dt in(-.003,0,.0035):
        p=f*(1+dt)*t+R.uniform(); vib=.004*np.sin(TAU*5.2*t)*np.minimum(1,t/.5)*(f/60)
        for k in range(1,min(22,int(9000/f))+1): x+=np.sin(TAU*k*(p+vib/TAU))/k/np.sqrt(1+(k*f/cut)**4)
    return x*np.minimum(1,t/att)*np.where(t>sec,np.exp(-(t-sec)*22),1)*(.75+.25*np.exp(-t*3))*np.linspace(1,1-.0,n)*np.minimum(1,(n-np.arange(n))/(.02*SR))
def drum(f0,f1,sec,noise=.2,cut=3000): t=np.arange(int(sec*SR))/SR; return tail(np.sin(TAU*(f1*t+(f0-f1)/30*(1-np.exp(-30*t))))*np.exp(-t*7/sec*.6)+noise*lp(R.normal(size=len(t)),cut,200)*np.exp(-t*45))
def shot(sec,lo,hi,d): n=int(sec*SR); return tail(lp(R.normal(size=n),hi,lo)*np.exp(-np.arange(n)/SR*d))
class Mix:
    def __init__(s,sec): s.a=np.zeros((int(sec*SR),2)); s.wet=np.zeros_like(s.a)
    def put(s,x,at,g=1,pan=0,wet=.25):
        i=int(at*SR); x=x[-i:] if i<0 else x; i=max(0,i); x=x[:len(s.a)-i]; w=np.stack([np.cos((pan+1)*np.pi/4)*x,np.sin((pan+1)*np.pi/4)*x],1)*g*1.414; s.a[i:i+len(x)]+=w; s.wet[i:i+len(x)]+=w*wet
    def done(s,loop=0,room=2.6,level=.16):
        n=len(s.a); ir=R.normal(size=(int(room*SR),2))*np.exp(-np.arange(int(room*SR))/SR*6.9/room)[:,None]; M=1<<(n+len(ir)-1).bit_length()
        y=np.stack([np.fft.irfft(np.fft.rfft(s.wet[:,c],M)*np.fft.rfft(lp(ir[:,c],6000,200),M),M)[:n] for c in(0,1)],1); o=s.a+y*.03
        if loop: k=int(loop*SR); o[:n-k]+=o[k:]; o=o[:k]   # the last notes ring on at the start
        o*=level/np.sqrt((o**2).mean()); return np.tanh(o*1.05)*.94
def write(o,name,rate,ch):
    o=o if ch==2 else o.mean(1,keepdims=True); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i','-','-b:a',rate,'-map_metadata','-1',f'audio/{name}.mp3'],input=o.astype(np.float32).tobytes(),check=True); print(f'audio/{name}.mp3 {len(o)/SR:.2f} s, {os.path.getsize(f"audio/{name}.mp3")//1024} KiB, loudest {np.abs(o).max():.2f}')

if 'song' in PART:
# ---------------------------------------------------------------- midnight
    BPM=100; Q=60/BPM; m=Mix(120*4*Q+6); at=lambda bar,b=0:(bar*4+b)*Q
    big=drum(120,42,1.1,.25); snare=shot(.24,700,7000,16)+drum(230,180,.24,0)*.5; clap=shot(.2,900,5200,22); crash=shot(3.2,3500,15000,1.5); hat=[shot(.07,7000,15000,60) for _ in range(5)]
    dum=drum(150,72,.42,.12,900); tek=shot(.09,1500,6500,55)+.35*drum(520,430,.09,0); tak=shot(.06,2200,8000,80)   # the bendir and the darbuka
    for b in range(16):   # the bells of midnight run down the scale and turn round
        k=(77,72,69,65)[b%4] if b//4%2==0 else (65,69,72,77)[b%4]; m.put(bell(k+(12 if b%4==0 else 0),4.5),at(0,b),.5,(-.5,.5)[b%2],.6)
        if b%4==0: m.put(bell(41,6,.7),at(0,b),.9,0,.6); m.put(big,at(0,b),.9); m.put(crash,at(0,b),.35 if b==0 else .14,.2)
    for k in range(8): m.put(snare,at(3,2+k/4),.10+.05*k,.1)
    def verse(bar,up,full):   # full: 0 slow and solemn, 1 with drums, 2 and 3 with everything
        for b,n,d in SONG:
            if b<0 and full==0: pass
            m.put(horn(n+up,d*Q*.93,2600 if full else 1700,.03 if full else .07),at(bar,b),.17 if full else .2,-.1,.4)
            if full>1: m.put(horn(n+up+12,d*Q*.9,3600,.03),at(bar,b),.07,.35,.4)
            if full!=1: m.put(bell(n+up+12,2.6,.7),at(bar,b),.14,.4,.5)
            if full==3: m.put(horn(n+up-(3 if n%12 in(0,5,9) else 4)+0,d*Q*.9,1900),at(bar,b),.07,-.5,.4)
        for i in range(16):
            c=CH[i]; r=ROOT[i]+up
            for j,n in enumerate(c): m.put(horn(n+up,4*Q*.97,900 if full==0 else 1300,.18),at(bar+i),.05,(-.7,-.25,.25,.7)[j],.5)
            if full==0: m.put(horn(r,4*Q*.95,420,.08),at(bar+i),.2); (i%4==0) and m.put(big,at(bar+i),.5); continue
            for b,o in((0,0),(1,7),(2,12),(3,7)) : m.put(np.tanh(horn(r+(o if o<12 else 0)-(12 if r+o>50 else 0),Q*.7,520,.01)*1.2),at(bar+i,b),.24)
            for b in range(4): m.put(big if b%2==0 else snare,at(bar+i,b),.62 if b%2==0 else .34,0,.12)
            for b in(1,3): m.put(clap,at(bar+i,b),.26,.1)
            for s in range(8): m.put(hat[(s*3+i)%5],at(bar+i,s/2),.16 if s%2 else .09,-.35,.05)
            # hand drums in the way of a Moroccan street party: dum . tek dum . tek tek . over sixteenths
            for s,h,g in((0,dum,.55),(3,tek,.4),(4,tak,.2),(6,dum,.5),(8,tek,.42),(10,dum,.35),(11,tak,.22),(12,tek,.42),(14,tek,.3),(15,tak,.24)): m.put(h,at(bar+i,s/4+(.02 if s%2 else 0)),g*(1 if full>1 else .8),.45 if h is not dum else .3,.12)
            if full>1:
                for s in range(8): m.put(box(c[(s*3)%4]+up+24,1.1),at(bar+i,s/2+.25),.07,-.6 if s%2 else .6,.4)
            if i%8==7:
                for s in range(8): m.put(snare if s%2 else dum,at(bar+i,2+s/4),.14+.05*s,.2-.05*s)
        m.put(crash,at(bar),.32,-.2)
        if full: m.put(crash,at(bar+8),.24,.25)
    verse(4,0,0); verse(20,0,1); verse(36,0,2); verse(52,2,3); verse(68,2,0); verse(84,3,2); verse(100,5,3)
    for j,(b,c) in enumerate(((0,(43,55,59,62,67,71)),(4,(48,55,60,64,67,72)),(8,(43,55,59,62,67,74)))):   # the end: three big chords and every bell
        for n in c: m.put(horn(n+3,(3.6 if j<2 else 5.5)*Q,2400,.04),at(116,b),.13,R.uniform(-.6,.6),.5)
        m.put(big,at(116,b),1); m.put(crash,at(116,b),.4)
        for k in range(8 if j==2 else 4): m.put(bell((70,74,77,82)[k%4]+(12 if k>3 else 0),4),at(116,b+k/2),.3,(-.6,.6)[k%2],.6)
    write(m.done(),'newyear','96k',2)

if 'box' in PART:
# ---------------------------------------------------------------- the music box
    BPM=80; Q=60/BPM; n=16*4*Q; m=Mix(n+5)
    for b,k,d in SONG:
        b=b%64; m.put(box(k+12),b*Q+R.uniform(0,.012),.5,.1,.5)
    for i in range(16):
        c=CH[i]
        for s,j in enumerate((0,2,3,1,2,3) if i%4!=3 else (0,1,2,3)): m.put(box(c[j]+(12 if s else 0),1.8),(i*4+s*(4/6 if i%4!=3 else 1))*Q+R.uniform(0,.015),.2,(-.4,.4)[s%2],.5)
    write(m.done(loop=n,level=.11),'newyear_box','64k',1)

# ---------------------------------------------------------------- the recordings from ElevenLabs
TAKES={ # name: the text. sounds from eleven_text_to_sound_v3, the voice from eleven_v4 with the voice Jessica (r1KmysJdVYZjJCm4mL3b)
 'boom':'One single huge aerial firework shell exploding high in the night sky, sharp crack, very deep powerful bass boom, long rolling echo over an open city, realistic field recording, no voices',
 'lift':'One single professional firework mortar launch, deep hollow thump of the shell leaving the tube, short fizzing whoosh going up, no explosion, realistic close recording, no voices',
 'voice':'[excited, shouting to a huge crowd] Ten! ... Nine! ... Eight! ... Seven! ... Six! ... Five! ... Four! ... Three! ... Two! ... One! ... Happy New Year!'}
def take(name):
    f=f'out/takes/newyear_{name}.mp3'
    if not os.path.exists(f): sys.exit(f'{f} is missing, make it with ElevenLabs first')
    return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def loud(x,win=.01): n=int(win*SR); k=len(x)//n; return np.sqrt((x[:k*n].reshape(k,n)**2).mean(1)),n
def start(x,db=-14,lead=.004): e,n=loud(x); return max(0,int((np.argmax(e>e.max()*10**(db/20))-lead/.01)*n))   # where the noise begins
# ---------------------------------------------------------------- the fireworks. FX in newyear.js holds the same places
if 'fx' in PART:
    def env(n,att,dec): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t*dec)
    def hall(x,room,wet,hi=1800):   # the bang comes back from the buildings and the hills
        n=len(x); k=int(room*SR); ir=R.normal(size=k)*np.exp(-np.arange(k)/SR*5.5/room); ir[:int(.05*SR)]=0; ir=lp(ir,hi,40); M=1<<(n+k-1).bit_length(); w=np.fft.irfft(np.fft.rfft(x,M)*np.fft.rfft(ir,M),M)[:n]; return x+wet*w/np.abs(w).max()*np.abs(x).max()
    def bass(x,db): return x+lp(x,130)*(10**(db/20)-1)
    def roll(x,most,by=.38):   # the long rolling tail comes closer, as it does when you stand below
        e=np.sqrt(np.maximum(lp(x*x,6),0))+1e-6; return x*np.minimum(10**(most/20),(e/e.max())**-by)
    def boom(k):   # two recordings begin with the crack. the third one has none, so it lies under a slower one as the far rumble
        n=int(6*SR); x=[take(f'boom{i}') for i in(1,2,3)]
        if k<2: y=x[k+1]; y=y[start(y):]
        else:
            s=(.78,.68)[k-2]; y=x[k-1]; y=y[start(y):]; y=np.interp(np.arange(0,len(y)-1,s),np.arange(len(y)),y); r=x[0][:n]/np.abs(x[0]).max(); y=y[:n].copy(); y[:len(r)]+=r[:len(y)]*np.abs(y).max()*.3
        return tail(roll(bass(y[:n],5),14),2.2)
    def lift(k): x=take(f'lift{k+1}'); return tail(roll(bass(x[start(x):][:int(1.6*SR)],3),9),.5)
    def whistle(k):
        n=int(3.4*SR); t=np.arange(n)/SR; f=(900,1150)[k]+(1500,1100)[k]*np.sin(np.minimum(1,t/3.1)*np.pi*.62)+18*np.sin(TAU*23*t); p=TAU*np.cumsum(f)/SR; return tail((np.sin(p)+.25*np.sin(2*p)+.5*lp(R.normal(size=n),6000,1500))*np.minimum(1,t/.25)*np.clip((3.3-t)/1.6,0,1),.2)
    def crackle(k):
        n=int(3*SR); x=np.zeros(n)
        for a in np.clip(R.beta(1.7,2.6,size=(420,520)[k]),0,.96)*3*SR:
            a=int(a); l=min(int(R.uniform(.002,.009)*SR),n-a); x[a:a+l]+=R.normal(size=l)*np.exp(-np.arange(l)/l*5)*R.uniform(.15,1)**2
        return tail(hall(lp(x,9500,900),1.1,.25,5000),.3)
    def jet(k): n=int(2.2*SR); t=np.arange(n)/SR; return tail(lp(R.normal(size=n),900,80)*env(n,.004,9)*2+lp(R.normal(size=n),7500,1100)*env(n,.05,2.3)*.8,.3)
    def spring(k): n=int(6.8*SR); t=np.arange(n)/SR; x=lp(R.normal(size=n),8500,1800); return x*np.minimum(1,t/.5)*np.clip((6.7-t)/1.2,0,1)*(.7+.3*lp(np.abs(R.normal(size=n)),30)/.8)
    o=np.zeros((int(51.6*SR),2))
    for f,k,at_,level in ((boom,0,0,.95),(boom,1,6.2,.95),(boom,2,12.4,.95),(boom,3,18.6,.95),(lift,0,24.8,.8),(lift,1,26.6,.8),(whistle,0,28.4,.6),(whistle,1,32,.6),(crackle,0,35.6,.8),(crackle,1,38.8,.8),(jet,0,42,.8),(spring,0,44.4,.5)):
        x=f(k); i=int(at_*SR); o[i:i+len(x)]=(x/np.abs(x).max()*level)[:,None]
    write(o,'newyear_fx','80k',1)
# ---------------------------------------------------------------- the voice that counts down, as if she spoke into a microphone in front of big speakers. SAID in newyear.js holds the same places
if 'voice' in PART:
    v=take('voice'); e,n=loud(v); on=e>e.max()*.02; words=[]; i=0
    while i<len(on):   # what lies between two silences is one number
        if on[i]:
            j=i
            while j<len(on) and on[j:j+9].any(): j+=1
            if j-i>12: words.append((i,j))
            i=j
        else: i+=1
    print(len(words),'words',[(round(i*.01,2),round((j-i)*.01,2)) for i,j in words])
    if len(words)!=11: sys.exit('ten numbers and one greeting should be in there')
    SLOT=2.6; o=np.zeros((int((SLOT*10+5)*SR),2)); k=int(2.4*SR); ir=R.normal(size=(k,2))*np.exp(-np.arange(k)/SR*2.9)[:,None]; ir[:int(.03*SR)]=0; ir=np.stack([lp(ir[:,c],3200,300) for c in(0,1)],1)
    for q,(i,j) in enumerate(words):
        w=v[max(0,i-2)*n:(j+3)*n].copy(); w[:n]*=np.linspace(0,1,n); w=tail(w,.03); L=int((SLOT-.05 if q<10 else 4.9)*SR); w=np.pad(w,(0,L-len(w)))
        w=lp(w,5600,260); w+=.7*lp(w,3600,1500); w/=np.abs(w).max(); w=np.tanh(2.2*w)/np.tanh(2.2)   # the microphone and the horns of the speakers
        y=np.stack([w,w],1); 
        for d,g,hi,l,r in((.21,.34,3600,.55,1),(.43,.24,2600,1,.5),(.66,.15,1900,.5,1),(.9,.09,1400,1,.6)): m=int(d*SR); z=lp(w[:L-m],hi)*g; y[m:,0]+=z*l; y[m:,1]+=z*r   # the buildings answer
        M=1<<(L+k-1).bit_length(); f=np.fft.rfft(w,M); wet=np.stack([np.fft.irfft(f*np.fft.rfft(ir[:,c],M),M)[:L] for c in(0,1)],1); y+=wet/np.abs(wet).max()*.26
        y*=.9/np.abs(y).max(); y[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; a=int(q*SLOT*SR); o[a:a+L]=y
    write(o,'newyear_voice','96k',2)
