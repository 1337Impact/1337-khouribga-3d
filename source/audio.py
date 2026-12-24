# Makes the recorded sounds in audio/ with the ElevenLabs sound effects API. You only need it to change them.
#   v/bin/python audio.py takes [name ...]      asks for three takes of each sound, into out/takes. this costs credits
#   v/bin/python audio.py use name take         turns one take into audio/name.mp3. sound.js hides the seam of a loop
#   v/bin/python audio.py use                   does that for the takes in USED
# This file did not make audio/tyres.mp3 and audio/engine_*.mp3. ElevenLabs made the first in its own app, engines.py made the others.
# In a cloud session the proxy adds the key. Anywhere else, put it in ELEVENLABS_API_KEY.
import sys,os,json,subprocess,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
import numpy as np
END=', natural field recording, no music, no voices'
SOUNDS={ # name: (kind, seconds, how closely to follow the text, text). loop repeats for ever, shot plays once, steps is cut into single steps, single is one step in each take
 'fountain':('loop',22,.45,'Close field recording of a small garden fountain jet, clear water falling back into a shallow stone pool, soft splashing and trickling droplets, calm sunny plaza, steady and continuous, natural, no music, no voices, no birds, no wind'),
 'leaves':('loop',22,.45,'Leaves of a small tree rustling gently in a light breeze, close and soft, dry leaves brushing each other, steady and continuous, no birds, no traffic'+END),
 'wind':('loop',22,.4,'Wind around the corner of a building on a high roof, airy whooshing gusts that rise and fall slowly, mid range whoosh, sound effect for a film, no rain, no birds, no music, no voices'),
 'air':('loop',22,.5,'Office air conditioning vent blowing, constant steady airflow, smooth broad white noise, no beeps, no people'+END),
 'ride':('loop',14,.5,'Inside a modern passenger elevator while it is moving, smooth low electric motor hum and soft air rush, steady, no doors, no bell, no beeps'+END),
 'bulbul':('single',4,.5,'A single common bulbul bird singing one short melodic whistled phrase from a nearby tree, clear and natural, quiet background, no other birds'+END),
 'dooropen':('shot',1.5,.6,'Interior wooden office door being opened once, metal handle turned and latch click, light swing, close up, dry room'+END),
 'doorshut':('shot',1.5,.6,'Interior wooden office door closing once, one soft solid thud and latch click, close up, dry room'+END),
 'cubicleopen':('shot',1.2,.6,'Light toilet cubicle door unlatched and opened once, small metal bolt slide and click, tiled bathroom, close up'+END),
 'cubicleshut':('shot',1.2,.6,'Light toilet cubicle door closing once, thin hollow panel knock and small latch click, tiled bathroom, close up'+END),
 'slideopen':('shot',1.4,.6,'Automatic glass sliding door opening once, smooth quiet electric motor whoosh on a rail, soft stop, close up, indoor'+END),
 'slideshut':('shot',1.4,.6,'Automatic glass sliding door closing once, smooth quiet electric motor whoosh on a rail, soft rubber bump at the end, close up, indoor'+END),
 'liftopen':('shot',1.8,.6,'Modern elevator metal doors sliding open once, smooth mechanical roll on a track with a soft clunk at the end, close up, no bell'+END),
 'liftshut':('shot',1.8,.6,'Modern elevator metal doors sliding closed once, smooth mechanical roll on a track with a soft clunk when they meet, close up, no bell'+END),
 'stepsin':('steps',8,.6,'One person walking slowly in sneakers on a hard polished tile floor indoors, clear separate single footsteps, even pace, close up, quiet room'+END),
 'stepsout':('steps',8,.6,'One person walking slowly in sneakers on outdoor stone paving, clear separate single footsteps with slight grit, even pace, close up, quiet'+END),
 'stepsrun':('steps',8,.6,'One person jogging in sneakers on outdoor stone paving, clear separate single footfalls, even pace, close up, quiet, no breathing'+END),
 'stepsgrass':('single',1,.6,'One single footstep on dry grass, one short soft crunch and swish, very close, then silence'+END),
 'stepscab':('steps',8,.7,'Foley footsteps in sneakers on a hollow steel plate, one person, clear separate dull metallic thumps with silence between them, even slow pace, very close microphone, silent background, no machine, no hum'+END),
}
USED={'fountain':2,'leaves':2,'wind':1,'air':2,'ride':1,'dooropen':1,'doorshut':3,'cubicleopen':1,'cubicleshut':1,'slideopen':1,'slideshut':3,'liftopen':2,'liftshut':3,'stepsin':3,'stepsout':2,'stepsrun':2,'stepscab':1,'stepsgrass':0,'bulbul':0} # 0 is all of them
# the raw takes hiss or rumble, and gusts are uneven. sound.js makes its own gusts
EQ={'fountain':'treble=g=-7:f=5500','leaves':'highpass=f=200,treble=g=-5:f=6500,dynaudnorm=f=700:g=9:m=6','wind':'highpass=f=90,dynaudnorm=f=700:g=9:m=8','air':'highpass=f=90','ride':'highpass=f=55,bass=g=-7:f=150','stepsgrass':'highpass=f=150,treble=g=-4:f=7000','bulbul':'highpass=f=800'}
SLOT={'bulbul':4} # seconds between two pieces in one file. half a second for steps. SLOT in sound.js must say the same
RATE,TAKES=44100,3
def ask(job):
    name,k=job; kind,sec,follow,text=SOUNDS[name]; h={'Content-Type':'application/json','xi-api-key':os.environ.get('ELEVENLABS_API_KEY','added-by-the-proxy')}
    q=urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192',json.dumps({'text':text,'duration_seconds':sec,'prompt_influence':follow,'loop':kind=='loop','model_id':'eleven_text_to_sound_v2'}).encode(),h)
    try: d=urllib.request.urlopen(q,timeout=180).read()
    except urllib.error.HTTPError as e: return print(f'FAILED {name} {k}: HTTP {e.code} {e.read()[:300].decode(errors="replace")}',flush=True)
    os.makedirs('out/takes',exist_ok=True); open(f'out/takes/{name}_{k}.mp3','wb').write(d)
def read(f,eq,ch): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-af',eq,'-f','f32le','-ac',str(ch),'-ar',str(RATE),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).copy()
def envelope(a,ms=10): n=RATE*ms//1000; return np.array([np.abs(a[i:i+n]).max() for i in range(0,len(a)-n,n)]),n
def fade(a,i,o): i,o=int(i*RATE),int(o*RATE); a[:i]*=np.linspace(0,1,i)[:,None]; a[-o:]*=np.linspace(1,0,o)[:,None]**2; return a
def trim(a,start=.05,end=.012):   # from just before the first sound to where the tail is gone
    e,n=envelope(a); on=np.flatnonzero(e>e.max()*start)[0]; off=np.flatnonzero(e>e.max()*end)[-1]; return fade(a[max(0,on-1)*n:(off+2)*n],.004,.06)
def cut(a,want=8):   # single steps out of a walk: the ones closest to the usual loudness
    e,n=envelope(a); p=[]
    for i in np.argsort(e)[::-1]:
        if e[i]<e.max()*.18: break
        if all(abs(i-j)>28 for j in p) and 4<i<len(e)-30: p.append(i)
    m=np.median(e[p]); p=sorted(sorted(p,key=lambda i:abs(np.log(e[i]/m)))[:want]); o=[]
    for i in p:
        s=i
        while s>i-9 and e[s-1]>e[i]*.1: s-=1
        q=a[max(0,s-1)*n:max(0,s-1)*n+int(.42*RATE)]; o.append(fade(q/np.abs(q).max(),.004,.12))
    return o
def crunch(a):   # a grass step swishes for long. keep the part around its loudest moment, so quick steps stay apart
    e,n=envelope(a); i=max(0,int(np.argmax(np.convolve(e,np.ones(5),'same')))-7)*n; q=a[i:i+int(.27*RATE)]; return fade(q/np.abs(q).max(),.03,.17)
def use(name,k):
    kind=SOUNDS[name][0]; os.makedirs('audio',exist_ok=True); f=lambda k:f'out/takes/{name}_{k}.mp3'; eq=EQ.get(name,'anull')
    if kind=='loop':
        a=read(f(k),eq,2); a=a[int(.05*RATE):-int(.05*RATE)]; a-=a.mean(0); a*=.04/np.sqrt((a**2).mean())  # same loudness for every loop
    elif kind=='shot': a=trim(read(f(k),eq,1)); a*=.8/np.abs(a).max()
    else:
        P=cut(read(f(k),eq,1)) if kind=='steps' else [crunch(read(f(i),eq,1)) if name=='stepsgrass' else (lambda q:q/np.abs(q).max())(trim(read(f(i),eq,1),.12)) for i in range(1,7) if os.path.exists(f(i))]
        n=int(SLOT.get(name,.5)*RATE); a=np.zeros((n*len(P),1),np.float32)
        for i,q in enumerate(P): q=q[:n-RATE//50]; q=fade(q.copy(),.004,.05); a[i*n+RATE//100:i*n+RATE//100+len(q)]=q*.8
    a=np.clip(a,-.98,.98); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(RATE),'-ac',str(a.shape[1]),'-i','-','-b:a','112k' if kind=='loop' else '80k','-map_metadata','-1',f'audio/{name}.mp3'],input=a.astype(np.float32).tobytes(),check=True)
    print(f'audio/{name}.mp3 {len(a)/RATE:.2f} s, {os.path.getsize(f"audio/{name}.mp3")//1024} KiB'+('' if kind in('loop','shot') else f', {len(P)} pieces'))
if __name__=='__main__':
    if sys.argv[1]=='use': [use(*j) for j in ([(sys.argv[2],int(sys.argv[3]))] if len(sys.argv)>3 else USED.items())]
    else:
        with ThreadPoolExecutor(3) as p: list(p.map(ask,[(n,k) for n in (sys.argv[2:] or SOUNDS) for k in range(1,(6 if n=='stepsgrass' else TAKES)+1) if not os.path.exists(f'out/takes/{n}_{k}.mp3')]))
