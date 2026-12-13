"""Check QR readability on decoded delivery frames, confirm clean caption area and audio."""
import hashlib,json,re,subprocess as sp
from pathlib import Path
import cv2,numpy as np
URL="https://parallex-iqoo.vercel.app/"
decoder=cv2.QRCodeDetector()
def check(path,width,upsample=1):
 info=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))
 v,a=info['streams']
 assert len(info['streams'])==2 and v['codec_name']=='h264' and v['width']==width and v['height']==width*9//16
 assert v['avg_frame_rate']=='30/1' and v['nb_frames']=='3420' and a['codec_name']=='aac' and a['sample_rate']=='48000' and abs(float(a['duration'])-114)<.03
 assert v['color_space']==v['color_primaries']==v['color_transfer']=='bt709'
 # Decode every frame; inspect the old caption band and the closing QR.
 raw=sp.check_output(['ffmpeg','-v','error','-xerror','-i',str(path),'-map','0:v','-vf',r"select=eq(n\,904)+eq(n\,3240)+eq(n\,3300)+eq(n\,3360)+eq(n\,3419),scale=960:540:flags=lanczos,format=gray",'-fps_mode','passthrough','-f','rawvideo','-'])
 frames=np.frombuffer(raw,np.uint8).reshape(5,540,960)
 assert frames[0,470:499].max()<120
 for im in frames[1:]:
  if upsample!=1:im=cv2.resize(im,None,fx=upsample,fy=upsample,interpolation=cv2.INTER_CUBIC)
  url,pts,_=decoder.detectAndDecode(im)
  assert url==URL,(path,url,upsample)
 out=sp.check_output(['ffmpeg','-nostats','-hide_banner','-xerror','-i',str(path),'-vn','-af','ebur128=peak=true:framelog=verbose','-f','null','-'],stderr=sp.STDOUT).decode('utf8','ignore')
 audio={k:float(re.findall(r'\b'+k+r':\s+([-\d.]+)',out)[-1]) for k in ('I','Peak')}
 assert -17.5<audio['I']<-14.5 and audio['Peak']<=-1
 with path.open('rb') as f:sha=hashlib.file_digest(f,'sha256').hexdigest()
 print(path.name,path.stat().st_size,audio,'QR passed',flush=True)
 return dict(bytes=path.stat().st_size,width=width,frames=3420,fps=30,seconds=114,sha256=sha,audio=audio,qr_frames=[3240,3300,3360,3419],qr_target=URL,qr_detect_scale=upsample)
files={'exports/PARALLAX_Demo_QR_1080p.mp4':(1920,1),'exports/PARALLAX_Demo_QR_4K.mp4':(3840,1),'preview/PARALLAX_Demo_QR_540p.mp4':(960,2)}
Path('QA_QR.json').write_text(json.dumps({p:check(Path(p),w,u) for p,(w,u) in files.items()},indent=2))
