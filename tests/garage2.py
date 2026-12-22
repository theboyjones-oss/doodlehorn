import re,time,json
from playwright.sync_api import sync_playwright
MOCK=re.search(r"MOCK='''(.*?)'''",open('tests/race.py').read(),re.S).group(1)
U='file:///home/claude/doodlehorn/app/src/main/assets/www/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':360,'height':700},has_touch=True); c.add_init_script(MOCK); pg=c.new_page(); pg.set_default_timeout(60000); er=[]; pg.on('pageerror',lambda e: er.append(str(e)))
    L=lambda: pg.evaluate('HH.G.look'); pg.goto(U); time.sleep(3); f0=pg.evaluate("document.querySelector('#face').src.length"); pg.click('#ride'); time.sleep(.5)
    n=0
    for t in ['Rider','Helmet','Kit','Bike']:
        pg.click(f'.tabs [data-t={t}]')
        for q in pg.evaluate("[...document.querySelectorAll('.opts [data-k]')].map(b=>[b.dataset.k,+b.dataset.i])"):
            pg.evaluate("([k,i])=>document.querySelector(`.opts [data-k=${k}][data-i=\"${i}\"]`).click()",q); n+=1; assert L()[q[0]]==q[1],q
    print('options tried',n,'errors',er)
    y=pg.evaluate('HH.Q.to'); pg.mouse.move(100,150); pg.mouse.down(); pg.mouse.move(200,150,steps=4); pg.mouse.up(); print('drag turns rider',round(pg.evaluate('HH.Q.to')-y,2))
    pg.click('.tabs [data-t=Name]'); pg.fill('#gn','Gareth'); pg.fill('#gm','99'); pg.click('[data-n="1"]'); a=L()['num']; pg.click('[data-n="-1"]'); print('name',L()['name'],'99+1 =',a,'back =',L()['num']); pg.fill('#gm','42'); pg.fill('#gn',''); print('blank name ok',repr(L()['name'])); pg.fill('#gn','<b>&"'); 
    pg.click('#gr'); print('surprise keeps name, number, body',L()['name'],L()['num'],L()['body']); w=L(); wide=pg.evaluate("document.documentElement.scrollWidth"); pg.click('#gb'); time.sleep(1.5); print('home shows',pg.inner_text('#ride b'),'| page width',wide,'| home',pg.evaluate('HH.G.mode')); pg.fill
    pg.reload(); time.sleep(3); print('kept after restart',L()==w); pg.click('#ride'); pg.evaluate("HH.onPause();HH.onResume()"); print('back button',pg.evaluate("[HH.back(),HH.G.mode]"))
    bad=pg.evaluate("""()=>{let bad=0,min=999;const C=['#e8442e','#ff8a3d','#f7c531','#b6d94c','#2fa866','#19b5b0','#3a8fe0','#2b4aa0','#7b4fd0','#e0559b','#f6efe0','#9aa4ad','#3b4350','#17181d'];for(const L of HH.LEAGUES)for(let j=0;j<14;j++){const r=HH.rivalLooks(L.riders,Object.assign({},HH.G.look,{jer:j})),s=new Set([j,...r.map(q=>q.jer)]);if(s.size<6)bad++}return bad}"""); print('races where two jerseys match',bad,'of 70'); print('ERR',er); b.close()
