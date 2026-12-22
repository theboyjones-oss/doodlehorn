import re,time,math
import base64
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
def g(p,l=0,w=0):
    p,l,w=map(math.radians,(p,l,w)); x,y,z=-math.sin(p)*math.sin(l),math.cos(p),math.sin(p)*math.cos(l); return [9.81*(x*math.cos(w)-y*math.sin(w)),9.81*(x*math.sin(w)+y*math.cos(w)),9.81*z]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.2); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(90000); er=[]; pg.on('pageerror',lambda e: er.append(str(e)+(e.stack or '')[:200])); T=lambda *a: pg.evaluate("v=>{TL=v}",g(*a)); s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=88); C=lambda: [round(v,2) for v in pg.evaluate("[HH.Ctl.gas,HH.Ctl.steer]")]; M=lambda: pg.evaluate("HH.G.mode"); X=lambda: pg.inner_text('#rm')
    W=lambda t: pg.wait_for_function("t=>document.querySelector('#rm').textContent.includes(t)",arg=t)
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(2); pg.evaluate("HH.G.lg.open=4;HH.G.set.tuned=1;HH.G.seen=1")
    Q='''async([id,sec])=>{HH.start(HH.trackOf(id),{quick:1});await new Promise(r=>{const f=()=>HH.G.mode==='ready'?r():setTimeout(f,50);f()});const v=HH.view,R=HH.G.race;v.lock=1;document.querySelector('#rg').click();HH.G.auto=1;R.me.kind='ai';R.me.skill=.9;const rd=v.r.render;v.r.render=()=>{};HH.G.mode='ride';HH.G.hold=true;for(let i=0;i<60*sec;i++){R.step(1/60);v.frame(R,1/60,i*16,'ride',1)}R.me.kind='me';v.r.render=rd;HH.G.hold=false;return 1}'''
    for i,(t,sec) in enumerate([('l0r0',5),('l1r0',12),('l2r1',20),('l3r1',33),('l1r3',52),('l4r1',16)]):
        pg.evaluate(Q,[t,sec]); time.sleep(1.2); s(f'M{i}'); 
        print(pg.evaluate('''()=>{const M=HH.G.M,R=HH.G.race,me=R.me,h=HH.view.hd,V=HH.view.cam.position.clone();let bad=0,n=0;HH.view.cam.updateMatrixWorld();for(const q of R.riders.slice(1)){const dx=q.x-me.x,dz=q.z-me.z,rt=dx*Math.cos(h)-dz*Math.sin(h),up=dx*Math.sin(h)+dz*Math.cos(h);V.set(-q.x,q.y+1,q.z).project(HH.view.cam);const m=V.clone().set(-me.x,me.y+1,me.z).project(HH.view.cam);if(up>2&&Math.abs(V.x)<1&&Math.abs(rt)>1){n++;if(Math.sign(V.x-m.x)!==Math.sign(rt))bad++}}return 'riders ahead checked '+n+', on the wrong side of the map '+bad}'''))
        pg.evaluate("HH.home()")
    print('ERR',er); b.close()
