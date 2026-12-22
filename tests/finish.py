import re,time,io
from PIL import Image,ImageStat
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':360,'height':700}); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(90000); er=[]; pg.on('pageerror',lambda e: er.append(str(e))); pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(2)
    pg.evaluate("HH.G.set.tuned=1;HH.G.seen=1;HH.K=[];if(window.Native){const k=Native.keepOn;Native.keepOn=v=>{HH.K.push([HH.G.mode,v]);k&&k(v)}};HH.start(HH.trackOf('l0r0'),{league:0,quick:1})"); pg.wait_for_function("HH.G.mode=='ready'"); pg.click('#rg'); pg.wait_for_function("HH.G.mode=='ride'"); pg.evaluate("const v=HH.view;v.lock=1;v.pr=.6;v.r.setPixelRatio(.6);v.w=0;v.sk.plan({now:'sun'});HH.G.r.s=HH.G.M.finish-45;HH.G.r.v=26;HH.G.r.y=HH.G.M.ground(HH.G.r.s,0);HH.G.auto=1")
    t=time.time(); last=None
    for i in range(30):
        d=pg.screenshot(type='jpeg',quality=80); im=Image.open(io.BytesIO(d)); q=pg.evaluate("[HH.G.mode,HH.G.r.done,document.body.className,HH.view.sk.ou.mul.value.toFixed(3)]"); br=ImageStat.Stat(im.convert('L')).mean[0]; k=(q[0],q[1])
        if k!=last or i%8==0: print(round(time.time()-t,1),q,'brightness',round(br)); im.save(f'/tmp/s/F{i:02d}.jpg'); last=k
        if q[0]=='page': time.sleep(2.5); pg.screenshot(path='/tmp/s/Fend.jpg',type='jpeg',quality=88); im=Image.open('/tmp/s/Fend.jpg'); print('results page brightness',round(ImageStat.Stat(im.convert('L')).mean[0])); pg.click('#tb'); time.sleep(1.5); pg.screenshot(path='/tmp/s/Fleague.jpg',type='jpeg',quality=88); im=Image.open('/tmp/s/Fleague.jpg'); print('league page brightness',round(ImageStat.Stat(im.convert('L')).mean[0])); pg.click('#go'); pg.wait_for_function("HH.G.mode=='map'"); time.sleep(3); pg.screenshot(path='/tmp/s/Fnext.jpg',type='jpeg',quality=88); print('next race: awake',pg.evaluate('HH.K.slice(-2)'),'view reset',pg.evaluate('!HH.view.vo')); break
        time.sleep(.15)
    print('screen kept awake',pg.evaluate("HH.K"),'ERR',er); b.close()
