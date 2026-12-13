"""Generate the closing card's vector paths and companion PNG without online services."""
import json, qrcode
from pathlib import Path
url='https://parallex-iqoo.vercel.app/'
code=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q,box_size=20,border=4)
code.add_data(url)
code.make(fit=True)
grid=code.get_matrix()
d=''.join(f'M{x} {y}h1v1h-1z' for y,row in enumerate(grid) for x,v in enumerate(row) if v)
Path('assets/visit.json').write_text(json.dumps(dict(url=url,size=len(grid),d=d)))
code.make_image(fill_color='black',back_color='white').save('assets/PARALLAX_QR.png')
print(len(grid),'modules including margin')