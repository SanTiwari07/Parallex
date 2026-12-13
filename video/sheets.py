from PIL import Image
from pathlib import Path
import sys,math
files=sorted(Path(sys.argv[1]).glob('*.png'))
if sys.argv[1]=='storyboard':files+=[Path('thumbnail/PARALLAX_Thumbnail.png')]
w=int(sys.argv[2]);h=w*9//16
for j in range(0,len(files),12):
 group=files[j:j+12];im=Image.new('RGB',(w*3,math.ceil(len(group)/3)*h))
 for i,f in enumerate(group):
  im.paste(Image.open(f).resize((w,h),Image.Resampling.LANCZOS),(w*(i%3),h*(i//3)))
 im.save('work/sheet%d.jpg'%(j//12),quality=93)