"""Assemble pre-aligned NarraReel takes at native speed, score and sound design."""
import numpy as np, json,subprocess as sp,re,shutil
from scipy.signal import butter,sosfilt
from pathlib import Path
S=48000
N=114*S
np.random.seed(16)
def save(path,x):
 x=np.array(x,dtype=np.float32)
 sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac',str(1 if x.ndim==1 else 2),'-i','-','-c:a','pcm_s24le',str(path)],input=x.tobytes(),check=True)
def read(path):
 return np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(path),'-ar','48000','-ac','1','-f','f32le','-']),np.float32)
def tc(sec,ass=False):
 unit=100 if ass else 1000
 time=round(sec*unit)
 return ('0:%02d:%02d.%02d' if ass else '00:%02d:%02d,%03d')%(time//(60*unit),time//unit%60,time%unit)
voice=np.zeros(N,np.float32)
lines=[]
takes=[]
for source in ['take','pickups']:
 folder=Path('narration')/source
 takes.append((read(folder/'voice.wav'),json.loads((folder/'words.json').read_text('utf8'))))
# Desired onset, first word, exclusive last word, optional caption splits, take
edits=[(.47,0,7,[]),(3.68,7,13,[]),(8.61,13,16,[]),(10.43,16,25,[19]),(15.14,25,38,[29]),(20.15,38,44,[]),(22.8,44,52,[]),(25.91,52,60,[]),(29.42,60,72,[66]),(34.26,72,83,[78]),(38.75,83,94,[86]),(44.4,94,99,[]),(46.38,99,111,[106]),(51.29,111,118,[]),(54.13,118,129,[121]),(59.52,129,134,[]),(61.69,134,150,[138,143]),(69.02,150,157,[]),(71.74,0,8,[],1),(74.98,8,14,[],1),(77.94,171,174,[]),(79.41,174,181,[]),(82.76,181,189,[]),(86.46,189,196,[]),(89.67,196,200,[]),(91.81,200,204,[]),(94.58,204,217,[210]),(100.36,14,33,[23,27],1),(108.37,234,235,[]),(109.77,235,240,[])]
md=['# PARALLAX · Voice edit','','Sanskar Tiwari · Local NarraReel / Chatterbox · English · Energy 0.35 · Natural speed. The brand reads “eye koo sixteen.” Times mark spoken onsets.','']
for start,b,c,splits,*take in edits:
 samples,words=takes[take[0] if take else 0]
 offset=start-words[b]['start']
 lo=round((words[b]['start']-.145)*S)
 hi=round((words[c]['start']-.18)*S) if c<len(words) else len(samples)
 out=lo+round(offset*S)
 clip=samples[lo:hi].copy()
 clip[:480]*=np.linspace(0,1,480);clip[-480:]*=np.linspace(1,0,480)
 voice[out:out+len(clip)]+=clip
 def phrase(b,c):
  s=' '.join(w['text'] for w in words[b:c])
  return s.replace('Parallax','PARALLAX').replace('eye koo sixteen','iQOO 16').replace('bay two','Bay 2').replace('on device A I','on-device AI').replace('Beyond the reach of networks','Beyond the Reach of Networks')
 md.append('**%05.2f s**  %s\n'%(start,phrase(b,c)))
 for i,j in zip([b]+splits,splits+[c]):
  lines.append([words[i]['start']+offset-.045,words[j-1]['end']+offset+.31,phrase(i,j)])
Path('PARALLAX_Narration.md').write_text('\n'.join(md),'utf8')
ass="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Open,Inter,54,&H00F6F9FA,&H0028C3FF,&HBD090909,&H70090909,0,0,0,0,100,100,0,0,1,1,2,2,110,110,94,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
srt=''
for i,(a,b,s) in enumerate(lines):
 b=min(max(b,a+1.26),lines[i+1][0]-.035 if i+1<len(lines) else 112.32)
 if len(s)/(b-a)>22:print('fast',round(len(s)/(b-a)),s)
 srt+=f'{i+1}\n{tc(a)} --> {tc(b)}\n{s}\n\n'
 ass+=f'Dialogue: 0,{tc(a,1)},{tc(b,1)},Open,,0,0,0,,{s}\n'
Path('captions/open.ass').write_text(ass,'utf8')
Path('exports/PARALLAX_Subtitles.srt').write_text(srt,'utf8')
save('audio/narration.wav',voice)
# Original score. Voiced fifths and ninths over a soft quarter-note pulse.
music=np.zeros((N,2),np.float32)
fx=np.zeros_like(music)
pi=np.pi
def pitch(k):return 440*2**((k-69)/12)
def time(d):return np.arange(round(S*d))/S
def add(dst,at,x,pan=0):
 a=round(at*S);m=min(len(x),N-a)
 for j,p in enumerate([-pan,pan]):dst[a:a+m,j]+=x[:m]*np.sqrt(1+p)
def ring(dst,at,k,level,d=1.8,pan=0):
 t=time(d);w=2*pi*pitch(k)*t
 x=np.sin(w+.45*np.sin(2*w)*np.exp(-t*8))+.24*np.sin(w*2.003)+.09*np.sin(w*3.99)
 add(dst,at,x*level*(1-np.exp(-t*120))*np.exp(-t*4.8/d)*np.minimum(1,(d-t)*12),pan)
def wash(dst,a,d,level,low,high,pan=0):
 t=time(d)
 z=sosfilt(butter(3,[low,high],fs=S,btype='bandpass',output='sos'),np.random.randn(len(t)))
 add(dst,a,z/np.std(z)*level*np.sin(pi*t/d)**1.85,pan)
def beat(a,g):
 t=time(.64);add(music,a,g*np.sin(2*pi*(52*t-1.42*np.exp(-t*40)))*np.exp(-t*9)*(1-np.exp(-t*180)))
chords=[[38,45,52,53,60,64],[34,41,50,53,57,60],[41,48,55,57,60,64],[36,43,50,52,55,62],[38,45,50,53,57,64],[34,41,48,53,57,62],[43,50,53,57,62,65],[36,43,50,55,60,64]]
for j in range(33):
 a=7+3*j;c=chords[j%8];m=.86 if j<5 else 1.1 if j<12 else .76 if j<17 else 1.04
 for i,k in enumerate(c):
  d=4.9;t=time(d);w=2*pi*pitch(k)*t
  env=np.minimum(1,t/.94)*np.minimum(1,(d-t)/2.08)
  for p in (-1,1):
   x=np.sin(w*(1+.0016*p)+.18*np.sin(2*t+i))+.18*np.sin(w*2.001)+.07*np.sin(w*3.003)
   add(music,a,x*env*m*(.044 if i==0 else .017),.8*p)
 if j in [0,2,5,9,12,14,17,21,24,26,29,31]:
  for n,k in enumerate([c[3]+12,c[4]+12,c[2]+12]):
   ring(music,a+.375*n,k,.041,2.55,.35*(-1)**n)
 if j>=4 and j not in [12,13,16,23,32]:
  for n in range(4):
   beat(a+.75*n,.095 if n%2==0 else .046)
   ring(music,a+.75*n+.37,c[1+(n%3)],.036,.78,.24*(-1)**n)
  for n in range(8):
   wash(music,a+.375*n,.072,.006 if n%2 else .003,4400,9100,.33*(-1)**n)
for j in range(2):
 wash(fx,.01,5.94,.016,70,340,.6*(-1)**j)
wash(fx,1.86,1.35,.014,400,3800)
for a,k in [(1.4,74),(2.28,69),(2.72,62)]:ring(fx,a,k,.038,.59)
for a in [7,14.7,25.4,44,46,59.2,61.35,69,77.43,94,106.75]:
 wash(fx,a-.62,1.62,.014,100,1400,-.2);ring(fx,a,38,.14,2.6)
for a,k in [(7.25,69),(7.7,76),(27,62),(29.56,69),(30.98,74),(35.33,69),(37.22,74),(38.94,76),(40.13,69),(41.7,76),(42.77,74),(43,81),(47,81),(51.35,67),(55.9,74),(56.24,81),(61.66,62),(66.21,65),(71.8,69),(79.5,81),(84.93,65),(88,69),(89.73,74),(90.02,81)]:
 ring(fx,a,k,.052,1.36,.17)
for a in [29.26,35.16,38.83,41.52]:
 wash(fx,a,.88,.012,560,3600,.33 if a<38 else -.33)
for k in [38,45,52,57,62,64]:
 t=time(7.2);add(music,106.62,.076*np.sin(2*pi*pitch(k)*t)*(1-np.exp(-t*2))*np.exp(-t*.39)*np.minimum(1,(7.2-t)*1.1))
for a,k in [(106.86,69),(107.34,76),(111.69,69),(112.03,76),(112.43,86)]:ring(fx,a,k,.082 if k<80 else .037,2.46)
for track in [music,fx]:track[-48000:]*=np.linspace(1,0,48000)[:,None]
save('audio/score.wav',music);save('audio/effects.wav',fx)
def level(x,target):
 from scipy.signal import sosfilt
 y=sosfilt(butter(2,85,fs=S,btype='highpass',output='sos'),x,axis=0)
 return x*10**(target/20)/np.sqrt(np.mean(y*y))
bed=level(music,-34.8)+level(fx,-38.5)
save('audio/bed.wav',bed)
save('audio/premix.wav',level(voice,-19.8)[:,None]+bed)
Path('public').mkdir(exist_ok=True)
for input,output,target in [('audio/premix.wav','public/mix.wav',-16),('audio/bed.wav','audio/instrumental.wav',-20)]:
 sp.run(['ffmpeg','-y','-v','error','-i',input,'-af',f'loudnorm=I={target}:TP=-1.8:LRA=10','-ar','48000','-c:a','pcm_s24le',output],check=True)
