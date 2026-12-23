# Makes the recorded sounds in audio/ with the ElevenLabs sound effects API. You only need it to change them.
#   v/bin/python audio.py takes [name]          asks for several takes of each sound, into out/takes
#   v/bin/python audio.py use name take         turns one take into audio/name.mp3. sound.js hides the seam of the loop
# In a cloud session the proxy adds the key. Anywhere else, put it in ELEVENLABS_API_KEY.
import sys,os,json,subprocess,urllib.request,urllib.error
import numpy as np
SOUNDS={ # name: (seconds, how closely to follow the text, text)
 'fountain':(22,.45,'Close field recording of a small garden fountain jet, clear water falling back into a shallow stone pool, soft splashing and trickling droplets, calm sunny plaza, steady and continuous, natural, no music, no voices, no birds, no wind'),
 'fountains':(22,.45,'Several fountains in a wide shallow plaza pool heard from twenty metres away, soft low continuous rush of falling water, gentle and smooth, relaxing, open air, steady and continuous, natural field recording, no music, no voices, no birds, no wind, no traffic'),
}
RATE,TAKES=44100,3
def ask(name,k):
    sec,follow,text=SOUNDS[name]; h={'Content-Type':'application/json','xi-api-key':os.environ.get('ELEVENLABS_API_KEY','added-by-the-proxy')}
    q=urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192',json.dumps({'text':text,'duration_seconds':sec,'prompt_influence':follow,'loop':True,'model_id':'eleven_text_to_sound_v2'}).encode(),h)
    try: d=urllib.request.urlopen(q,timeout=180).read()
    except urllib.error.HTTPError as e: sys.exit(f'{name}: HTTP {e.code} {e.read()[:400].decode(errors="replace")}')
    os.makedirs('out/takes',exist_ok=True); open(f'out/takes/{name}_{k}.mp3','wb').write(d); print(name,k,len(d)//1024,'KiB',flush=True)
def read(f,eq='anull'): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-af',eq,'-f','f32le','-ac','2','-ar',str(RATE),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
def use(name,k):
    a=read(f'out/takes/{name}_{k}.mp3','treble=g=-7:f=5500').copy()  # the raw takes hiss
    loud=np.flatnonzero(np.abs(a).max(1)>.002); a=a[loud[0]:loud[-1]+1]
    a-=a.mean(0); a*=.04/np.sqrt((a**2).mean()); a=np.clip(a,-.98,.98)  # same loudness for every sound, with room for the splashes
    os.makedirs('audio',exist_ok=True); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(RATE),'-ac','2','-i','-','-b:a','128k','-map_metadata','-1',f'audio/{name}.mp3'],input=a.astype(np.float32).tobytes(),check=True); print(f'audio/{name}.mp3',f'{len(a)/RATE:.1f} s',os.path.getsize(f'audio/{name}.mp3')//1024,'KiB')
if __name__=='__main__':
    if sys.argv[1]=='use': use(sys.argv[2],sys.argv[3])
    else: [ask(n,k) for n in (sys.argv[2:] or SOUNDS) for k in range(1,TAKES+1)]
