import re,time,json
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':400,'height':400},device_scale_factor=1.5); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(90000); pg.on('pageerror',lambda e: print('PAGE',e,(e.stack or '')[:300]))
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(4)
    V=[dict(body=1,hair=2,hairC=3,helmet=1,hel=5,hel2=10,pat=2,jer=9,jer2=10,skin=0,leg=7,legs=1,frame=5,trim=9,name='ISLA',num=22),dict(body=1,hair=3,hairC=4,helmet=2,hel=2,hel2=13,pat=3,jer=7,jer2=2,skin=2,leg=13,frame=2,trim=13,name='NOVA',num=8),dict(body=0,hair=5,hairC=0,helmet=2,hel=13,hel2=2,pat=5,jer=10,jer2=13,skin=5,leg=12,legs=1,frame=10,trim=0,name='ZEKE',num=51),dict(body=1,hair=4,hairC=0,helmet=1,hel=8,hel2=1,pat=4,jer=8,jer2=2,skin=4,leg=10,frame=1,trim=8,name='PRIYA',num=3)]
    pg.evaluate("V=>{HH.G.mode='x';document.querySelector('#home').style.display='none';document.querySelector('#gl').style.visibility='visible';HH.view.lock=1}",V)
    for i,v in enumerate(V):
        for j,(y,z) in enumerate([(0.55,1),(2.45,.35),(1.4,0)]):
            pg.evaluate("([v,y,z])=>{const l=Object.assign({},HH.G.look,v);HH.view.gz=z;for(let i=0;i<30;i++)HH.view.studio(l,.03,i*30,y,z,1,'#31406f')}",[v,y,z]); d=pg.evaluate("([v,y,z])=>{HH.view.studio(HH.view.gl0,.01,900,y,z,1,'#31406f');return HH.view.c.toDataURL('image/jpeg',.9)}",[v,y,z]); import base64; open(f'/tmp/s/L{i}{j}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
