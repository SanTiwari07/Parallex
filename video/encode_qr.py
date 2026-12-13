"""Re-use the clean original film until frame 3200. Encode both revised cuts from the 4K source."""
import subprocess as sp
from pathlib import Path
def run(*args):
 sp.run(['ffmpeg','-y','-v','error',*args],check=True)
def distribution(stream,name,rate,level,cq):
 return ['-map',stream,'-map','2:a','-c:v','h264_nvenc','-preset','p6','-tune','hq','-rc','vbr','-cq',cq,'-b:v','0','-spatial-aq','1','-aq-strength','5','-maxrate',f'{rate}M','-bufsize',f'{rate*2}M','-profile:v','high','-level:v',level,'-g','60','-pix_fmt','yuv420p','-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709','-color_range','tv','-bsf:v','h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0','-fps_mode','cfr','-c:a','aac','-b:a','224k','-ar','48000','-metadata:s:a:0','language=eng','-movflags','+faststart','-metadata','title=PARALLAX | Beyond the Reach of Networks','-metadata','comment=Independent concept. Illustrative handset and simulated interactions.','exports/PARALLAX_Demo_QR_'+name+'.mp4']
graph='[0:v]trim=end_frame=3200,setpts=PTS-STARTPTS[main];[1:v]setpts=PTS-STARTPTS[end];[main][end]concat=n=2:v=1:a=0,fps=30,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709,split=2[uhd][small];[small]scale=1920:1080:flags=lanczos+accurate_rnd[hd]'
run('-i','work/master.mp4','-i','work/qr.mp4','-i','public/QR_mix.wav','-filter_complex',graph,*distribution('[hd]','1080p',14,'4.1','17'),*distribution('[uhd]','4K',54,'5.1','16'))
print('Both encodes ready',flush=True)
run('-i','exports/PARALLAX_Demo_QR_1080p.mp4','-vf','scale=960:540:flags=lanczos','-c:v','libx264','-crf','19','-preset','veryfast','-c:a','copy','-movflags','+faststart','preview/PARALLAX_Demo_QR_540p.mp4')
