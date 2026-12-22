import re,sys,time
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1.5); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(60000); pg.on('pageerror',lambda e: print('PAGE',e,(e.stack or '')[:300])); pg.on('console',lambda m: print('LOG',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else 0)
    s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=88,timeout=60000)
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(4); s('G0'); pg.click('#ride'); time.sleep(3); s('G1')
    for i,t in enumerate(['Helmet','Kit','Bike','Name']): pg.click(f'.tabs [data-t={t}]'); time.sleep(3); s(f'G{i+2}')
    b.close()
