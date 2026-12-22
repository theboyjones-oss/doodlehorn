import re,time,math
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.3); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(60000); er=[]; pg.on('pageerror',lambda e: er.append(str(e)+(e.stack or '')[:300])); s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=88)
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(2); pg.evaluate("HH.G.set.tuned=1;HH.G.seen=1;HH.insets&&HH.insets(24,16)"); pg.click('#draw'); time.sleep(1.9); s('D0'); print('button off at first',pg.is_disabled('#up'))
    bx=pg.locator('#live').bounding_box(); y0,y1=bx['y']+24+90,bx['y']+bx['height']-30; X=lambda v:bx['x']+26+v*(bx['width']-52); Y=lambda u:y0+u*(y1-y0); f=lambda u:.5+.36*math.sin(u*13)*(1-.35*u)
    pg.mouse.move(X(f(0)),Y(0)); pg.mouse.down()
    for i in range(1,45): pg.mouse.move(X(f(i/100)),Y(i/100))
    pg.mouse.up(); time.sleep(.3); s('D1'); print('half drawn:',pg.inner_text('#rt'),pg.is_disabled('#up')); pg.mouse.move(X(f(.44)),Y(.44)); pg.mouse.down()
    for i in range(44,101): pg.mouse.move(X(f(i/100)),Y(i/100))
    pg.mouse.up(); time.sleep(.4); s('D2'); print('natural:',pg.inner_text('#rt').replace('\n',' '))
    for v,n in((0,'D3'),(25,'D3b'),(75,'D4b'),(100,'D4')):
        pg.evaluate("v=>{const e=document.querySelector('#tw');e.value=v;e.dispatchEvent(new Event('input'))}",v); time.sleep(.6); s(n); print(pg.inner_text('#tn')+':',pg.inner_text('#rt').replace('\n',' '))
    pg.click('#up'); pg.wait_for_function("HH.G.mode=='map'"); print('saved with',pg.evaluate("[HH.G.own[0].t,HH.G.own[0].name]")); pg.evaluate("HH.view.lock=1"); pg.wait_for_function("HH.view.u.front.value>HH.G.M.len"); time.sleep(.3); s('D5'); n=pg.evaluate("HH.G.M.corners.map(c=>c.level).join('')"); pg.mouse.click(180,300); pg.wait_for_function("HH.G.mode=='ready'"); pg.click('#rg'); pg.wait_for_function("HH.G.mode=='ride'"); time.sleep(2); s('D6'); pg.evaluate("HH.home()"); time.sleep(.6); s('D7'); print('corners on track',n,'ERR',er); b.close()
