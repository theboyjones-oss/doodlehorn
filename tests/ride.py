import re,time,base64
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
JS='''async([id,want])=>{HH.G.lg.open=4;HH.G.set.tuned=1;HH.start(HH.trackOf(id),{quick:1});await new Promise(r=>{const f=()=>HH.G.mode==='ready'?r():setTimeout(f,50);f()});HH.G.hold=true;const v=HH.view,R=HH.G.race,me=R.me,M=HH.G.M;v.lock=1;const rd=v.r.render,out={};const shot=(k,i,cam)=>{v.r.render=function(s,c){if(cam){cam(c);c.updateMatrixWorld()}rd.call(v.r,s,c)};v.frame(R,.001,i*16.7,'ride',1);out[k]=v.c.toDataURL('image/jpeg',.9);v.r.render=()=>{}};
v.r.render=()=>{};for(let i=0;i<30;i++)v.frame(R,1/60,i*16,'ride',1);shot('grid',30);me.kind='ai';me.skill=.93;const th=()=>[-Math.sin(me.th),Math.cos(me.th)],front=c=>{const t=th();c.position.set(-me.x+t[0]*5+t[1]*2.2,me.y+1.9,me.z+t[1]*5-t[0]*2.2);c.fov=45;c.updateProjectionMatrix();c.up.set(0,1,0);c.lookAt(-me.x,me.y+1.3,me.z)};let tri=0;
for(let i=0;i<60*150&&!me.done;i++){R.step(1/120);R.step(1/120);v.frame(R,1/60,i*16.7,'ride',1);if(!out.pack&&me.t>5)shot('pack',i);if(!out.cover&&me.t>4&&R.riders.some((q,k)=>k&&me.s-q.s>1.5&&me.s-q.s<3&&Math.abs(q.d-me.d)<.7)){for(let z=0;z<12;z++)v.frame(R,1/60,i*16.7,'ride',1);shot('cover',i)};if(!out.straight&&me.t>9&&Math.abs(me.lean)<.1&&!me.air)shot('straight',i),shot('front',i,front);if(!out.corner&&Math.abs(me.lean)>.7&&me.v<23&&!me.air&&me.t>8)shot('corner',i),shot('cornerF',i,front);if(!out.air&&me.air&&me.y-M.ground(me.s,me.d)>1.2)shot('air',i),shot('airF',i,front);if(!out.brake&&me.gas<-.6&&me.v>15&&!me.air&&me.t>8)shot('brake',i)}
for(let i=0;i<50;i++){R.step(1/60);v.frame(R,1/60,i*16.7,'ride',1)}shot('won',50);shot('wonF',50,front);v.r.render=rd;const o=v.r.info;let t=0;rd.call(v.r,v.s,v.cam);out.info=[o.render.triangles,o.render.calls];return out}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':700},device_scale_factor=1.5); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(200000); pg.on('pageerror',lambda e: print('PAGE',e,(e.stack or '')[:300]))
    pg.goto('file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'); time.sleep(3); pg.evaluate("Object.assign(HH.G.look,{body:1,hair:2,hairC:4,helmet:1,name:'GARETH'})")
    o=pg.evaluate(JS,['l1r0','']); print(o.pop('info'))
    for k,v in o.items(): open(f'/tmp/s/R{k}.jpg','wb').write(base64.b64decode(v.split(',')[1]))
    print(list(o)); b.close()
