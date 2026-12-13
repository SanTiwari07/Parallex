"""Encode distribution variants once from the clean 4K sequence."""
from pathlib import Path
import shlex, shutil, subprocess as sp, sys
def run(args):
 sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y']+shlex.split(args),check=True)
Path('work/fonts').mkdir(exist_ok=True)
shutil.copyfile('work/Inter.ttf','work/fonts/Inter.ttf')
ass='ass=captions/open.ass:fontsdir=work/fonts'
def output(name,level='4.1',cap=16):
 enc='-c:v h264_nvenc -preset p6 -tune hq -rc vbr -cq 15 -b:v 0 -spatial-aq 1 -aq-strength 5' if '--cpu' not in sys.argv else '-c:v libx264 -preset fast -crf 15'
 return f'{enc} -maxrate {cap}M -bufsize {cap*2}M -profile:v high -level:v {level} -g 60 -pix_fmt yuv420p -color_primaries bt709 -colorspace bt709 -color_trc bt709 -color_range tv -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0 -fps_mode cfr -c:a aac -b:a 224k -ar 48000 -metadata:s:a:0 language=eng -movflags +faststart -metadata title="PARALLAX | Beyond the Reach of Networks" -metadata comment="Independent Round 1 concept. Illustrative device and simulated interactions." exports/PARALLAX_Demo_{name}.mp4'
source='-i work/master.mp4 -i public/mix.wav'
hd='scale=1920:1080:flags=lanczos+accurate_rnd,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709'
print('Preparing captioned and clean 1080p encodes',flush=True)
run(f'{source} -filter_complex "{hd},split=2[clean][sub];[sub]{ass}[open]" -map "[open]" -map 1:a {output("1080p")} -map "[clean]" -map 1:a {output("No_Captions")}')
run('-i exports/PARALLAX_Demo_1080p.mp4 -i audio/instrumental.wav -map 0:v -map 1:a -c:v copy -c:a aac -ar 48000 -b:a 224k -movflags +faststart exports/PARALLAX_Demo_No_Voice.mp4')
print('Encoding captioned 4K',flush=True)
run(f'{source} -map 0:v -map 1:a -vf "{ass},setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709" {output("4K","5.1",56)}')
print('Deriving review cut and current storyboard from final film',flush=True)
run('-i exports/PARALLAX_Demo_1080p.mp4 -vf "fps=15,scale=960:540:flags=lanczos" -c:v libx264 -preset veryfast -crf 17 -c:a copy -movflags +faststart preview/PARALLAX_review.mp4')
run('-i thumbnail/PARALLAX_Thumbnail.png -vf scale=1280:720:flags=lanczos thumbnail/PARALLAX_Thumbnail_1280x720.png')
for frame in Path('storyboard').glob('*.png'):
 run(f'-ss {float(frame.stem)} -i exports/PARALLAX_Demo_No_Captions.mp4 -frames:v 1 {frame.as_posix()}')
