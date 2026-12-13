"""Parallel, frame-addressable renderer for the same React tree as Remotion Studio."""
from pathlib import Path
import sys,json,subprocess,asyncio,time,os
from playwright.async_api import async_playwright
mode=sys.argv[1]
timeline=json.loads(Path('src/time.json').read_text('utf8'))
N=timeline['frames']
W={'preview':960,'keys':1920,'master':3840,'hd':1920,'bench':3840,'qr':3840,'qrkey':1920}[mode]
stride=2 if mode=='preview' else 1
workers=int(os.getenv('PAGES','5'))
folder=Path('work/'+mode)
folder.mkdir(exist_ok=True)
async def main():
    subprocess.run(['node','build.cjs'],check=True)
    start=time.time()
    async with async_playwright() as p:
        browser=await p.chromium.launch(args=['--disable-background-timer-throttling','--disable-renderer-backgrounding','--allow-file-access-from-files','--force-color-profile=srgb'])
        ctx=await browser.new_context(viewport={'width':W,'height':W*9//16},device_scale_factor=1)
        async def init():
            page=await ctx.new_page()
            page.on('pageerror',lambda e:print(e,flush=True))
            await page.goto(Path('work/player.html').resolve().as_uri()+('?qr' if mode.startswith('qr') else ''))
            await page.evaluate('s=>{document.getElementById("mount").style.cssText="transform-origin:0 0;transform:scale("+s+")"}',W/1920)
            await page.evaluate("async()=>{draw(360);await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()));draw(600);await document.fonts.ready}")
            return page,await ctx.new_cdp_session(page)
        async def frame(page,cdp,n,png=False):
            import base64
            await page.evaluate('f=>{draw(f);void document.body.offsetHeight}',n)
            opts={'format':'png'} if png else {'format':'jpeg','quality':98 if W>1000 else 92,'optimizeForSpeed':True}
            return base64.b64decode((await cdp.send('Page.captureScreenshot',opts))['data'])
        if mode=='qrkey':
            pair=await init()
            Path('preview/QR_Closing.png').write_bytes(await frame(*pair,3360,True))
            await browser.close()
            return
        if mode=='keys':
            pair=await init()
            for s in map(float,sys.argv[2:]):
                path=Path('thumbnail/PARALLAX_Thumbnail.png' if s<0 else 'storyboard/%06.2f.png'%s)
                path.write_bytes(await frame(*pair,round(s*30),True))
            await browser.close()
            return
        jobs=asyncio.Queue()
        chunk=30 if mode=='bench' else 44 if mode=='qr' else 180
        ranges=list(range(3200 if mode=='qr' else 0,N,chunk)) if mode!='bench' else [90,270,930,1490,1920,2430]
        for i,a in enumerate(ranges):jobs.put_nowait((i,a))
        async def run():
            pair=await init()
            while not jobs.empty():
                i,a=jobs.get_nowait()
                target=folder/('%03d.mp4'%i)
                cmd=['ffmpeg','-y','-loglevel','error','-threads','2','-f','image2pipe','-framerate',str(30//stride),'-vcodec','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:v','libx264','-threads','3','-preset','veryfast' if W<1000 else 'ultrafast','-crf','16' if W<1000 else '11',str(target)]
                proc=await asyncio.create_subprocess_exec(*cmd,stdin=asyncio.subprocess.PIPE)
                last=None
                holds=[(6.1,6.69),(17.42,19.69),(19.85,22.29),(23.1,25.04),(27.15,28.48),(30.99,31.59),(34.63,35.18),(37.68,38.74),(43.23,43.7),(54.49,55.2),(57.52,58.68),(72.7,74.7),(75.35,77.12),(81.25,81.99),(84.39,85.17),(86.92,87.41),(88.35,89.06),(90.68,91.71),(92.22,93.69),(101.2,102.74),(102.91,104.36),(104.58,106.3)]
                for f in range(a,min(a+chunk,N),stride):
                    hold=next((l for l,r in holds if l<=f/30<=r),None)
                    if hold is None or hold!=last:
                        packet=await frame(*pair,f)
                    last=hold
                    proc.stdin.write(packet)
                    await proc.stdin.drain()
                proc.stdin.close()
                code=await proc.wait()
                if code:raise RuntimeError('ffmpeg failed')
                print(mode,i,'of',len(ranges),round(time.time()-start,2),flush=True)
        await asyncio.gather(*(run() for _ in range(workers)))
        await browser.close()
        (folder/'list.txt').write_text(''.join("file '%03d.mp4'\n"%i for i in range(len(ranges))))
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(folder/'list.txt'),'-c','copy','work/'+mode+'.mp4'],check=True)
asyncio.run(main())
