# Makes audio/pool*.mp3 from real recordings. You only need it to change them. They are in the public domain (CC0), CREDITS.md names them.
#   v/bin/python -I cues.py folder     folder holds the unpacked pack with ball_collide_ball_1.wav and so on
import sys,glob,os,subprocess
import numpy as np
R=44100
# name: (seconds between two pieces, the same as SLOT in sound.js, how long a piece is, the recordings)
SETS={'poolhit':(.25,.16,['collide_ball_1','collide_ball_2','collide_ball_3','collide_ball_4','collide_ball_5']),'poolcue':(.25,.16,['shoot_1','shoot_2','shoot_3','shoot_4']),'pooledge':(.35,.3,['collide_wall_1','collide_wall_2','collide_wall_3']),'pooldrop':(1,.95,['dropped_in_hole'])}
def load(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',glob.glob(f'{sys.argv[1]}/**/ball_{n}.wav',recursive=True)[0],'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
for name,(slot,dur,L) in SETS.items():
    out=np.zeros(int(round(slot*len(L)*R)))
    for k,n in enumerate(L):
        a=load(n); on=max(0,np.flatnonzero(np.abs(a)>np.abs(a).max()*.06)[0]-int(.001*R)); q=a[on:on+int(dur*R)].copy(); q-=np.linspace(q[:20].mean(),q[-200:].mean(),len(q)); q[:20]*=np.linspace(0,1,20); f=int(.05*R); q[-f:]*=np.linspace(1,0,f)**2
        i=int(round(k*slot*R))+int(.004*R); out[i:i+len(q)]=q/np.abs(q).max()*.85   # four milliseconds of silence first, so no hit loses its start
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','128k','-map_metadata','-1',f'audio/{name}.mp3'],input=out.astype(np.float32).tobytes(),check=True); print(name,len(L),'pieces',os.path.getsize(f'audio/{name}.mp3')//1024,'KiB')
