import re,time,base64,sys
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
JS='''async([id,wx,secs])=>{HH.G.lg.open=4;HH.G.set.tuned=1;HH.start(HH.trackOf(id),{quick:1});await new Promise(r=>{const f=()=>HH.G.mode==='ready'?r():setTimeout(f,50);f()});HH.G.hold=true;const v=HH.view,R=HH.G.race,me=R.me;v.lock=1;v.sk.plan({now:wx});const rd=v.r.render;v.r.render=()=>{};me.kind='ai';me.skill=.9;let i=0;for(;i<60*secs;i++){R.step(1/120);R.step(1/120);v.frame(R,1/60,i*16.7,'ride',1);if(wx==='storm'&&i>60*(secs-1)&&v.sk.fl>.7)break;if(wx==='storm'&&i===60*secs-50)v.sk.bt=0;}
v.r.render=rd;v.frame(R,.001,i*16.7,'ride',1);const u=v.c.toDataURL('image/jpeg',.9);HH.G.hold=false;HH.home();return [u,v.sk.fk.map(f=>f.on?f.key:'-').join()]}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(200000); pg.on('pageerror',lambda e: print('PAGE',e,(e.stack or '')[:300])); pg.on('console',lambda m: print('LOG',m.text[:1500]) if m.type in('error','warning') and 'GPU stall' not in m.text else 0)
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(3)
    for n,(t,w,s) in enumerate([('l0r1','sun',7),('l0r0','clouds',9),('l1r1','windy',8),('l1r2','grey',9),('l0r3','rain',9),('l2r0','storm',8),('l3r1','mist',8),('l0r2','clearing',12),('l2r2','clouds',12),('l4r1','sun',9)]):
        u,k=pg.evaluate(JS,[t,w,s]); print(w,k); open(f'/tmp/s/W{n}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
    b.close()
