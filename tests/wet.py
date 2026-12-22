import re,time
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
JS='''async([wx,next])=>{HH.G.lg.open=4;HH.G.set.tuned=1;HH.G.seen=1;HH.start(HH.trackOf('l1r0'),{});await new Promise(r=>{const f=()=>HH.G.mode==='map'?r():setTimeout(f,50);f()});const v=HH.view;v.lock=1;v.pr=.5;v.r.setPixelRatio(.5);v.w=0;v.sk.plan({now:wx,next:next,at:3});return document.querySelector('.wx').textContent}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':360,'height':700}); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(90000); er=[]; pg.on('pageerror',lambda e: er.append(str(e))); pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(2)
    pg.evaluate("const o=Math.random;window.__r=o"); 
    for wx,nx in [('rain',None),('sun',None),('clouds','rain')]:
        print(wx,'then',nx); pg.evaluate(JS,[wx,nx]); pg.evaluate("HH.G.auto=1;HH.G.r&&(HH.G.r.kind='me')"); pg.mouse.click(180,300); pg.wait_for_function("HH.G.mode=='ready'"); pg.click('#rg'); pg.wait_for_function("HH.G.mode=='ride'"); seen={}; t=time.time()
        while time.time()-t<(26 if nx else 9):
            q=pg.evaluate("[document.querySelector('#tip').textContent,+HH.G.r.w.toFixed(2),document.querySelector('#note').className+':'+document.querySelector('#note b').textContent]")
            if q[0] and q[0] not in seen: seen[q[0]]=q[1]
            time.sleep(.15)
        print('  tips',seen,'| wetness for all riders',pg.evaluate("HH.G.race.riders.map(r=>+r.w.toFixed(2))")); pg.evaluate("HH.back()")
    tx=set()
    for i in range(14): pg.evaluate("HH.start(HH.trackOf('l0r0'),{})"); tx.add(pg.inner_text('.wx')); pg.evaluate("HH.home()"); time.sleep(.1)
    print(tx,'ERR',er); b.close()
