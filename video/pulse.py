"""Original 120 BPM edit. Remains in sync with the site's existing transition and receipt cues."""
import subprocess as sp
import numpy as np
from scipy.signal import butter,sosfilt
from pathlib import Path
S=48000; N=S*114
rng=np.random.default_rng(163)
def read(name,n):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',name,'-ar','48000','-ac',str(n),'-f','f32le','-']),np.float32).reshape((-1,n))
def save(name,x):
 sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','pcm_s24le',name],input=x.astype(np.float32).tobytes(),check=True)
def rms(x):
 y=sosfilt(butter(2,90,fs=S,btype='highpass',output='sos'),x,axis=0)
 return np.sqrt(np.mean(y*y))
def level(x,dB):return x*(10**(dB/20)/rms(x))
def seconds(d):return np.arange(round(S*d))/S
def hz(m):return 440*2**((m-69)/12)
pi=np.pi
score=np.zeros((N,2),np.float32)
def play(a,x,pan=0):
 start=round(S*a);n=min(len(x),N-start)
 if n<1:return
 for i,p in enumerate([-pan,pan]):score[start:start+n,i]+=x[:n]*np.sqrt(1+p)
def noise(n,lo,hi):
 x=sosfilt(butter(2,[lo,hi],fs=S,btype='bandpass',output='sos'),rng.normal(size=n))
 return x/x.std()
def kick(a,g):
 t=seconds(.37)
 phi=2*pi*(53*t-2*np.exp(-t*49))
 x=np.tanh(1.25*np.sin(phi)+.25*np.sin(phi*2))+.09*noise(len(t),1200,4000)*np.exp(-t*155)
 play(a,g*x*np.minimum(1,t*680)*np.exp(-t*13.4)*np.minimum(1,(.37-t)*40))
def snap(a,v):
 t=seconds(.22)
 body=np.sin(2*pi*(176*t-.45*np.exp(-t*69)))*np.exp(-t*29)
 for pan in [-.57,.57]:
  hiss=noise(len(t),920,7200)
  env=sum(np.where(t>=s,np.exp(-(t-s)*k),0) for s,k in [(0,145),(.009,170),(.018,33)])
  play(a+.004*pan,v*(.29*hiss*env+.27*body),pan)
def hat(a,v,pan,decay):
 t=seconds(.19)
 play(a,v*noise(len(t),6300,14800)*np.minimum(1,t*1650)*np.exp(-t*decay),pan)
def pluck(a,m,v,pan,d):
 t=seconds(d);w=2*pi*hz(m)*t
 x=(np.sin(w+1.1*np.exp(-t*24)*np.sin(2.002*w))+.22*np.sin(2.003*w)+.06*np.sin(3*w))
 x*=v*(1-np.exp(-t*266))*np.exp(-t*5/d)*np.minimum(1,(d-t)*32)
 play(a,x,pan);play(a+.375,x*.21,-pan);play(a+.75,x*.075,pan)
def bass(a,m,v,d):
 t=seconds(d);w=2*pi*hz(m)*t
 x=np.tanh(np.sin(w)+.5*np.sin(2*w)+.22*np.sin(3*w)+.095*np.sin(4*w))
 play(a,v*x*(1-np.exp(-t*125))*np.exp(-t*2.1)*np.minimum(1,(d-t)*17))
chords=[[38,45,52,53,60,64],[34,41,50,53,57,60],[41,48,55,57,60,64],[36,43,50,52,55,62],[38,45,50,53,57,64],[34,41,48,53,57,62],[43,50,53,57,62,65],[36,43,50,55,60,64]]
def chord(a,c,g):
 t=seconds(4.18)
 env=np.minimum(1,t/.52)*np.minimum(1,(4.18-t)/1.22)*(1-.21*np.exp(-(t%.5)*12))
 for k in c[1:]:
  w=2*pi*hz(k)*t
  for p in [-1,1]:
   play(a,g*.042*env*(np.sin((1+.002*p)*w+.17*np.sin(t*2))+.17*np.sin(2.002*w)),.72*p)
for j in range(33):
 a=7+3*j;c=chords[j%8]
 g=.75 if j<2 else .64 if j in (12,13,16,22,23) else 1
 chord(a,c,g)
 if j%2==0:
  for i,k in enumerate([c[3]+12,c[4]+12,c[2]+12]):pluck(a+.25*i,k,.087*g,(-1)**i*.39,1.04)
 for k in range(6):
  b=6*j+k;s=7+.5*b
  if s>105.6 or 43.4<s<46.7 or 58.25<s<59.8 or 76.75<s<78:continue
  if b%2==0 or (s>=25 and s<43) or (s>=61 and b%4==3):kick(s,.36*g if b%2==0 else .24*g)
  if b%2 and s>=10:snap(s,.155*g)
  if s>9:
   hat(s+.25,.044*g,.31*(-1)**k,37 if k%4==3 else 68)
   hat(s+.008,.022*g,-.25,100)
   if b%4==3:hat(s+.38,.022*g,.45,88)
  if k in (0,2,4):bass(s+.043,c[0],.205*g,.38)
  if k in (1,3,5):bass(s+.25,c[0]+(12 if k==3 else 0),.148*g,.22)
  if s>12 and j not in (12,13,16,23):
   note=c[([1,3,4,2,3,4] if j%2==0 else [2,4,3,1,2,3])[k]]
   pluck(s+.25,note+12,.069*g,(-1)**k*.55,.52)
   if k in (1,4) and j%3:pluck(s+.125,c[2]+12,.04*g,.32,.29)
for a in (7,25.35,44,59,77.42,94,106.65):
 t=seconds(1.2);play(a-1.05,.028*noise(len(t),320,5200)*np.sin(pi*t/1.2)**4)
# Give the original two-note logo sound space.
t=seconds(7.3)
for m in [38,45,52,57,62,64]:
 play(106.62,.106*np.sin(2*pi*hz(m)*t)*(1-np.exp(-t*2))*np.exp(-t*.36)*np.minimum(1,(7.3-t)*1.1))
kick(106.68,.32)
voice=read('audio/narration.wav',1)
fx=read('audio/effects.wav',2)
# Smooth envelope over spoken passages. Bring the score up in the gaps.
powers=np.sqrt(np.mean(voice.reshape(-1,960)**2,axis=1))
env=np.convolve(np.clip(powers*37,0,1),np.hanning(31)/15,'same')
duck=np.interp(np.arange(N),np.arange(len(env))*960,np.clip(env*1.55,0,1)).astype(np.float32)
score=level(score,-29.1)*(1-.31*duck[:,None])
bed=score+level(fx,-38.3)
save('audio/QR_score.wav',score)
premix=level(voice,-19.8)+bed
print('Premix peak',np.max(np.abs(premix)),'RMS contrast dB',20*np.log10(rms(level(voice,-19.8))/rms(score)),flush=True)
save('work/pulse.wav',premix/max(1,np.max(np.abs(premix))*1.03))
sp.run(['ffmpeg','-loglevel','error','-y','-i','work/pulse.wav','-af','loudnorm=I=-16:TP=-1.8:LRA=9','-ar','48000','-c:a','pcm_s24le','public/QR_mix.wav'],check=True)
