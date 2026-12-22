import time,re,math
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
def tl(roll,p):
    p,a=math.radians(p),math.radians(roll); return [-9.81*math.sin(p)*math.sin(a),9.81*math.cos(p),9.81*math.sin(p)*math.cos(a)]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for hold,sgn in((82,1),(40,1),(60,-1)):
        c=b.new_context(viewport={'width':360,'height':700}); c.add_init_script(MOCK); pg=c.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)+(e.stack or '')[:200])); T=lambda r,q: pg.evaluate("v=>{TL=v}",tl(r,q)); s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=85)
        pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); pg.wait_for_function("window.HH&&HH.G.mode=='home'"); T(0,hold); pg.click('#lgo'); pg.click('#go'); pg.wait_for_selector('.tune'); time.sleep(.5); s(f'T{hold}a'); pg.click('#ok'); time.sleep(.3); T(0,hold+4*sgn); time.sleep(.7); mid=pg.inner_text('.tune h2'); T(0,hold+13*sgn); time.sleep(1.4); s(f'T{hold}b'); print(f'held {hold}, forward is {"+" if sgn>0 else "-"}: small tip ->',repr(mid),'| full tip ->',repr(pg.inner_text('.tune h2')),pg.evaluate("[HH.G.set.flip,HH.G.set.fwd]")); T(0,hold); pg.click('#ok'); pg.wait_for_function("HH.G.mode=='map'",timeout=30000); pg.evaluate("HH.view.lock=1;HH.view.pr=.4;HH.view.r.setPixelRatio(.4);HH.view.w=0"); pg.mouse.click(180,200); pg.wait_for_function("HH.G.mode=='ready'",timeout=60000); pg.click('#rg'); pg.wait_for_function("document.querySelector('#msg').textContent=='1'",timeout=60000); T(0,hold+13*sgn) # leaning in early, before Go
        pg.wait_for_function("HH.G.mode=='ride'",timeout=60000); print('   resting angle kept despite leaning early:',round(pg.evaluate("HH.Ctl.p0"),1),'gas at Go',round(pg.evaluate("HH.Ctl.gas"),2))
        def run(roll,q,sec):
            T(roll,q); time.sleep(.5); return pg.evaluate("""n=>{const R=HH.G.race,r=R.me;HH.G.hold=true;Object.assign(r,{s:60,d:0,a:0,v:18,air:false,tumble:0,steer:0,gas:HH.Ctl.gas});const e=r.help;let i=0;const k=HH.G.M.kap;HH.G.M.kap=()=>0;for(;i<n*120;i++)r.step(1/120);HH.G.M.kap=k;HH.G.hold=false;return Math.round(r.v*2.1)}""",sec)
        print('   km/h after 4s on a straight: forward',run(0,hold+13*sgn,4),' level',run(0,hold,4),' back (1s)',run(0,hold-13*sgn,1)); T(18,hold); time.sleep(.5); print('   leaning right only: steer',round(pg.evaluate("HH.Ctl.steer"),2),'gas',round(pg.evaluate("HH.Ctl.gas"),2)); T(0,hold+13*sgn); time.sleep(.5); s(f'T{hold}c'); print('   ERR',errs); c.close()
    b.close()
