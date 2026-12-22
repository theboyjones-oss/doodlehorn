from playwright.sync_api import sync_playwright
import base64,os
from PIL import Image
js='''()=>{const S=864,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');['#f7c08a','#f6c896','#f5d0a2','#f4d9ae','#f3e2bd'].forEach((k,i)=>{g.fillStyle=k;g.fillRect(0,130+i*88-(i?0:130),S,S)});
g.fillStyle='#e8442e';g.beginPath();g.arc(560,330,118,0,7);g.fill();const poly=(k,p)=>{g.fillStyle=k;g.beginPath();p.forEach(q=>g.lineTo(...q));g.fill()};
poly('#b9718a',[[0,620],[110,500],[190,560],[300,430],[640,520],[740,440],[864,560],[864,864],[0,864]]);
const T=[[60,700],[150,560],[205,630],[270,440],[325,540],[410,262],[486,470],[540,392],[600,560],[660,500],[800,700]];poly('#4c5a9a',[...T,[864,740],[864,864],[0,864],[0,740]]);
poly('#fff8ea',[[410,262],[486,470],[500,560],[462,520],[448,600],[424,500],[414,540]]);poly('#fff8ea',[[540,392],[600,560],[612,630],[576,590],[562,640],[546,540]]);poly('#fff8ea',[[270,440],[325,540],[330,600],[304,570],[290,610],[274,520]]);poly('#fff8ea',[[660,500],[800,700],[742,670],[720,700],[684,610],[668,640]]);poly('#fff8ea',[[150,560],[205,630],[196,670],[172,640],[154,650]]);
g.fillStyle='#fff8ea';g.beginPath();g.moveTo(0,700);g.bezierCurveTo(260,630,560,690,864,760);g.lineTo(864,864);g.lineTo(0,864);g.fill();return c.toDataURL()}'''
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();open('/tmp/ic.png','wb').write(base64.b64decode(g.evaluate(js).split(',')[1]));b.close()
f=Image.open('/tmp/ic.png').convert('RGB')
for d,s in dict(mdpi=108,hdpi=162,xhdpi=216,xxhdpi=324,xxxhdpi=432).items(): os.makedirs(f'app/src/main/res/mipmap-{d}',exist_ok=True); f.resize((s,s),Image.LANCZOS).save(f'app/src/main/res/mipmap-{d}/ic_fore.png')
f.crop((144,144,720,720)).resize((512,512),Image.LANCZOS).save('icon512.png')
