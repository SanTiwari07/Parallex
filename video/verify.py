"""Decode the exports, audit frame timing, audio and caption safe areas. All checks run locally."""
import subprocess as sp, json, re, hashlib
from pathlib import Path
import numpy as np
from PIL import Image
def digest(p):
 with open(p,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def check(cmd):
 return sp.check_output(cmd,stderr=sp.STDOUT)
def audio_stats(p):
 r=check(['ffmpeg','-nostats','-hide_banner','-i',str(p),'-vn','-af','ebur128=peak=true:framelog=verbose','-f','null','-']).decode('utf8','ignore')
 return {s:float(re.findall(r'\b'+s+r':\s+([-\d.]+)',r)[-1]) for s in ['I','LRA','Peak']}
def parse(tc):
 h,m,s,ms=map(int,re.split('[:,]',tc))
 return h*3600+60*m+s+ms/1000
cues=[(parse(x),parse(y),s) for x,y,s in re.findall(r'([\d:,]+) --> ([\d:,]+)\n(.+)',Path('exports/PARALLAX_Subtitles.srt').read_text('utf8'))]
assert len(cues)==42 and all(0<=a<b<=114 and (not i or a>=cues[i-1][1]) for i,(a,b,s) in enumerate(cues))
r={'cues':len(cues),'max_cps':round(max(len(s)/(b-a) for a,b,s in cues),2),'exports':{}}
def decoded(p,size='160:90'):
 # ffmpeg validates every compressed frame on the way to a small luma proxy.
 y=check(['ffmpeg','-v','error','-xerror','-i',str(p),'-map','0:v','-vf','scale='+size+':flags=fast_bilinear,format=gray','-fps_mode','passthrough','-f','rawvideo','-'])
 return np.frombuffer(y,np.uint8).reshape(-1,90,160)
for p in sorted(Path('exports').glob('*.mp4')):
 if '_QR_' in p.name:continue  # Handled by verify_qr.py
 info=json.loads(check(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
 v,a=info['streams']
 assert (v['width'],v['height'])==((3840,2160) if '4K' in p.name else (1920,1080))
 assert v['r_frame_rate']==v['avg_frame_rate']=='30/1' and v['pix_fmt']=='yuv420p' and v['codec_name']=='h264'
 assert v['color_space']==v['color_transfer']==v['color_primaries']=='bt709'
 assert a['codec_name']=='aac' and int(a['sample_rate'])==48000 and a['channels']==2
 assert abs(float(a['duration'])-114)<.03 and abs(float(v['duration'])-114)<.01
 pts=check(['ffprobe','-v','error','-select_streams','v:0','-show_entries','packet=pts_time','-of','csv=p=0',str(p)]).decode()
 pts=sorted(float(t.split(',')[0]) for t in pts.splitlines() if t)
 assert len(pts)==3420 and np.max(np.abs(np.array(pts)-np.arange(3420)/30))<.0001
 y=decoded(p)
 assert len(y)==3420 and np.min(y.max(axis=(1,2)))>55
 l=audio_stats(p)
 assert l['Peak']<=-1.0
 with open(p,'rb') as f:
  header=f.read(5000000)
  assert header.find(b'moov')>0 and header.find(b'mdat')>header.find(b'moov')
 r['exports'][p.name]={'sha256':digest(p),'bytes':p.stat().st_size,'decoded':len(y),'audio':l,'minimum_frame_highlight':int(y.max(axis=(1,2)).min()),'video':{k:v[k] for k in ['codec_name','profile','width','height','duration','pix_fmt','avg_frame_rate','color_space','color_transfer','color_primaries','bit_rate']},'audio_format':{k:a[k] for k in ['codec_name','sample_rate','channels','duration','bit_rate']}}
 print(p,len(y),l,flush=True)
 if '1080p' in p.name:sub=y
 elif 'No_Captions' in p.name:clean=y
 elif 'No_Voice' in p.name:mute=y
assert np.array_equal(mute,sub)
mask=np.abs(sub[:,75:85].astype(int)-clean[:,75:85])>48
for x,y,s in cues:
 i=round(15*(x+y))
 assert mask[i,:,11:-11].sum()>8 and mask[i,:,:8].sum()<4 and mask[i,:,-8:].sum()<4,(s,i)
r['open_caption_centres_checked']=len(cues)
for p in Path('thumbnail').glob('*.png'):
 im=Image.open(p)
 assert im.size==((1280,720) if '1280' in p.name else (1920,1080))
 im.verify()
r['files']={p.as_posix():digest(p) for g in ['thumbnail/*.png','exports/*.srt','narration/*/*.wav','audio/*.wav','public/*.wav','src/*','assets/*','*.py','*.cjs','package-lock.json','../proposal/site/*.js','../proposal/site/*.css','../proposal/site/*.html','../*.pdf'] for p in Path('.').glob(g)}
Path('QA.json').write_text(json.dumps(r,indent=2),'utf8')
print('All distribution checks passed.')
