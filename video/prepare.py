"""Extract the authored device, screens, symbols and seeded landscape without changing the site."""
import base64, json, re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
site=Path('../proposal/site').resolve()
def uri(file,mime):return 'data:'+mime+';base64,'+base64.b64encode(file.read_bytes()).decode()
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={'width':1920,'height':1080},device_scale_factor=2)
    page.goto((site/'index.html').as_uri())
    data=page.evaluate("""() => {
      landscape()
      const out={land:canvas.toDataURL(),sprites:$('.sprites').outerHTML, phone:rotor.innerHTML.split('<div class="front">')[0],bar, main:observation(),offline:observation(true),chip:chip()}
      active=3;place=0;render();out.marker=$('#station').innerHTML
      for(let i=0;i<6;i++){
        step=i;relay()
        out['r'+i]=[$('#otherA'),display,$('#otherC')].map(el=>el.innerHTML)
      }
      for(const [n,pageId,s,l,r,t] of [['zone','map'],['fix','map',0,0,0,1],['nearby','network'],['report','report'],['wait','log',1],['carry','network',1,1],['done','log',1,1,1]]){
        panel=pageId;saved=s;linked=l;received=r;tracking=t;app();out[n]=display.innerHTML
      }
      return out
    }""")
    browser.close()
Path('assets/terrain.png').write_bytes(base64.b64decode(data.pop('land').split(',')[1]))
for f in (site/'assets').glob('*'):shutil.copyfile(f,'assets/'+f.name)
font=TTFont('assets/inter.woff2')
if 'fvar' in font:instantiateVariableFont(font,{'wght':530},inplace=True)
font.flavor=None
font.save('work/Inter.ttf')
style=(site/'style.css').read_text('utf8').split('header,')[0]
style+='\n'+(site/'device.css').read_text('utf8').split('@media')[0]
style+='\nsmall{font:500 12px/1.45 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--sun)}'
data['css']=style
data['terrain']='assets/terrain.png'
data['mark']='assets/mark.svg'
data['mapArt']=re.sub(r'<g class="trail">.*','</g></svg>',Path('assets/plan.svg').read_text(),flags=re.S)
out=json.dumps(data,ensure_ascii=False).replace('Ground floor','Lower level').replace('GROUND FLOOR','LOWER LEVEL')
for name,mime in [('mark.svg','image/svg+xml'),('plan.svg','image/svg+xml'),('inter.woff2','font/woff2'),('unbounded.woff2','font/woff2'),('terrain.png','image/png')]:
    out=out.replace('assets/'+name,uri(Path('assets')/name,mime))
Path('assets/site.json').write_text(out,'utf8')
