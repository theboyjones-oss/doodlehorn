import sys,time
from playwright.sync_api import sync_playwright
MOCK='''const st={};window.TL=[0,6.5,7.3];window.ST=st;window.Native={load:k=>st[k]||null,save:(k,v)=>{st[k]=v},haptic(){},keepOn(){},shareFile(n,m,b){window.shared=[n,b.length]},ready(){},version:()=>'t',hasTilt:()=>true,tiltOn(v){window.TO=v},tilt:()=>TL.join(',')};'''
pid,T=sys.argv[1],sys.argv[2]; stops=[float(x) for x in sys.argv[3].split(',')]; full=len(sys.argv)>4
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); c=b.new_context(viewport={'width':400,'height':870},device_scale_factor=1.25); c.add_init_script(MOCK); pg=c.new_page(); errs=[]; pg.on('console',lambda m: errs.append(m.text[:700]) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)+(e.stack or '')[:300])); s=lambda n: pg.screenshot(path=f'/tmp/s/{T}{n}.jpg',type='jpeg',quality=85)
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); pg.evaluate('HH.insets(28,0);HH.G.auto=true;HH.G.seen=1;HH.G.set.tuned=1')
    try:
        time.sleep(2.5); s('home'); l=pid[1]; pg.evaluate("id=>{const t=HH.trackOf(id);HH.G.lg.open=Math.max(HH.G.lg.open,t.l);HH.leaguePage(t.l)}",pid); s('lg')
        pg.evaluate("id=>{const t=HH.trackOf(id);HH.G.lg.s[t.l].round=t.r;HH.start(t,{league:t.l})}",pid); pg.wait_for_function("HH.G.mode=='map'",timeout=30000); pg.evaluate("HH.view.lock=1;HH.view.pr=1;HH.view.r.setPixelRatio(1);HH.view.w=0"); pg.wait_for_function("HH.view.u.front.value>HH.G.M.len||HH.G.mode!='map'",timeout=90000); s('map'); pg.wait_for_function("HH.G.mode=='dive'",timeout=90000); time.sleep(.9); s('dive'); pg.wait_for_function("HH.G.mode=='ready'",timeout=60000); pg.click('#rg'); pg.wait_for_function("HH.G.mode=='grid'",timeout=60000); time.sleep(.4); s('grid')
        for i,z in enumerate(stops): pg.wait_for_function(f"HH.G.r.s>{z}||!['grid','ride'].includes(HH.G.mode)",timeout=180000); s(f'r{i}')
        if full: pg.wait_for_function("HH.G.r.done",timeout=300000); time.sleep(.7); s('fin'); pg.wait_for_function("HH.G.mode=='page'",timeout=60000); time.sleep(.6); s('res'); print(pg.inner_text('.wrap').replace('\n',' | ')); pg.click('#tb'); s('tab'); print(pg.inner_text('.wrap').replace('\n',' | ')); pg.evaluate("HH.settings()"); s('set')
    except Exception as e: print(str(e)[:300])
    print('ERR',errs[:4]); b.close()
