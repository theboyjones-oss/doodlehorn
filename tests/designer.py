import re,time,math
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.3); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(40000); er=[]; pg.on('pageerror',lambda e: er.append(str(e)+(e.stack or '')[:300])); s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=88); R=lambda: pg.inner_text('#rt').replace('\n',' '); U=lambda: (pg.inner_text('#up'),pg.is_enabled('#up'),pg.inner_text('#ln'))
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(1.5); pg.evaluate("HH.G.set.tuned=1;HH.G.seen=1;HH.insets(24,16)"); pg.click('#draw'); time.sleep(.5)
    bx=pg.locator('#live').bounding_box(); y0=bx['y']+114; H=lambda: pg.locator('#live').bounding_box()['height']; X=lambda v:bx['x']+26+v*(bx['width']-52); Y=lambda u:y0+u*(H()-30-114); f=lambda u:.5+.36*math.sin(u*9)
    def part(k):
        pg.mouse.move(X(f(k)),Y(0)); pg.mouse.down()
        for i in range(1,51): pg.mouse.move(X(f(k+i/50)),Y(i/50))
        pg.mouse.up(); time.sleep(.3)
    pg.click('#mj'); print('jumps first:',R()); pg.click('#ml'); part(0); print('one part:',U(),R()); s('E0')
    pg.click('#mj'); time.sleep(.2); print(R()); n0=pg.evaluate("document.querySelectorAll('#rec').length&&HH.D.fit.length"); 
    def tap(u): 
        q=pg.evaluate("u=>{const S=HH.D.sh;const i=[...S.pz].findIndex(z=>z/1250>=u);return HH.lay()(i*3)}",u); pg.mouse.click(bx['x']+q[0],bx['y']+q[1]); time.sleep(.12); return R(),pg.evaluate("HH.D.fit.map(j=>j[1]).join('')")
    print('auto jumps',n0)
    for u in (.2,.2,.2,.34,.5,.62,.62,.86,.99): print('  tap',u,tap(u))
    s('E1'); pg.mouse.click(bx['x']+12,bx['y']+bx['height']-60); print('  tap off the track:',R())
    pg.click('#ml'); pg.click('#lp'); time.sleep(.3); print('longer:',U(),R()); s('E2'); part(1); print('two parts:',U()); s('E3'); pg.click('#lp'); part(2); print('three parts:',U(),R()); s('E4'); pg.click('#mj'); print('  tap in part 3',tap(2.3)); pg.click('.parts [data-k="1"]'); time.sleep(.2); print('up to part 2',pg.evaluate('HH.D.k')); pg.evaluate("()=>{const e=document.querySelector('#tw');e.value=100;e.dispatchEvent(new Event('input'))}"); time.sleep(.7); print('hairpins:',U(),R()); s('E5')
    pg.click('#up'); pg.wait_for_function("HH.G.mode=='map'"); w=pg.evaluate("[HH.G.own[0].prof.length,HH.G.own[0].j,HH.G.M.jumps.length,HH.G.M.big,HH.G.M.len]"); print('saved',w); pg.evaluate("HH.view.lock=1"); pg.wait_for_function("HH.view.u.front.value>HH.G.M.len"); s('E6'); pg.mouse.click(180,300); pg.wait_for_function("HH.G.mode=='ready'"); pg.click('#rg'); pg.wait_for_function("HH.G.mode=='ride'")
    pg.evaluate("()=>{const G=HH.G,R=G.race,v=HH.view,rd=v.r.render;G.hold=true;v.r.render=()=>{};R.me.kind='ai';R.me.skill=.9;const j=G.M.jumps[1];for(let i=0;i<9000&&R.me.s<j-28;i++){R.step(1/60);v.frame(R,1/60,i*16,'ride',1)}v.r.render=rd;v.frame(R,.001,1,'ride',1)}"); s('E7'); print('triangles',pg.evaluate("[HH.view.r.info.render.triangles,HH.view.r.info.render.calls]"))
    pg.evaluate("HH.G.hold=false;HH.home()"); time.sleep(.8); pg.evaluate("document.querySelector('.grid').scrollIntoView()"); time.sleep(.3); s('E8'); print('ERR',er); b.close()
