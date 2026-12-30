(()=>{var ht=(i,t,e)=>i<t?t:i>e?e:i,It=(i,t,e)=>i+(t-i)*e,ye=(i,t,e)=>(e=ht((e-i)/(t-i),0,1),e*e*(3-2*e));function an(i){return i=i>>>0||1,()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Be=3,Jt=6.5,gi=Jt+6.6,De=3,Lf=.17,Rl=17,Me=160,Li=1250,Qr=5;function Il(i,t,e){for(let n=0;n<60;n++){let s=an(i*97+n*7919),r=[],a=(v,m)=>{for(let d=0;d<v;d++)r.push(m(d/v))},o=0,l=s()<.5?1:-1,c=0;for(a(26,()=>0);r.length*Be<e-150;){let v=s(),m=v<.3+t*.22?"slow":v<.66?"mid":"fast",d=m==="slow"?It(24,13.5,t)+s()*5:m==="mid"?It(52,32,t)+s()*14:85+s()*50,M=m==="slow"?It(70,135,t):m==="mid"?70:42,T=m==="slow"?55:24;l=o*l>.5||s()<.82?-l:l;let b=(T+s()*(M-T))*Math.PI/180,S=1.75;if(Math.abs(o+l*b)>S&&(Math.sign(o)===l&&(l=-l),b=Math.min(b,Math.abs(l*S-o))),b<.2)continue;let _=Math.max(4,Math.round(b*d*1.35/Be)),g=E=>ye(0,.3,E)*(1-ye(.7,1,E)),y=0;for(let E=0;E<_;E++)y+=g(E/_);let C=l*b/(y*Be);a(_,E=>C*g(E)),o+=l*b,m==="slow"&&c++,a(Math.round((m==="fast"?14:It(46,22,t))/Be+s()*(s()<.3?40:12)),()=>0)}a(24,v=>-o/(24*Be)),a(26,()=>0);let h=[[0,0]],f=0;for(let v of r){f+=v*Be;let m=h[h.length-1];h.push([m[0]+Math.sin(f)*Be,m[1]+Math.cos(f)*Be])}let u=h.map(v=>v[0]);if(Math.max(...u)-Math.min(...u)>330||c<1+t*3||h[h.length-1][1]<e*.3)continue;let x=!0;for(let v=0;v<h.length&&x;v+=3)for(let m=v+24;m<h.length;m+=3)if(Math.hypot(h[v][0]-h[m][0],h[v][1]-h[m][1])<36){x=!1;break}if(x)return h}return Il(i+1e3,Math.max(0,t-.15),e)}var Df=i=>i<.5?{A:It(190,270,i*2),R:80*Math.pow(17/80,i*2)}:{A:It(270,390,i*2-1),R:It(17,13.5,i*2-1)};function Pl(i,t){let e=t==null?.5:ht(t,0,1),n=t==null?0:55;if(e>.5){let o=Nf(i,.09),l=Math.pow(e*2-1,.75);i=Array.from(i,(c,h)=>It(c,o[h],l))}let{A:s,R:r}=Df(e),a=Wh(i,s,r,e,n);if(e<=.5)return a;for(let o=0;o<9&&(a.length*Be>4300*i.length/Me||Uf(a));o++)s*=.9,r=Math.min(20,r*1.05),a=Wh(i,s,r,e,n);return a}function Nf(i,t){let e=i.length,n=new Array(e),s=(r,a)=>{let o=0,l=-1;for(let c=r+1;c<a;c++){let h=Math.abs(i[c]-It(i[r],i[a],(c-r)/(a-r)));h>o&&(o=h,l=c)}if(o>t)s(r,l),s(l,a);else for(let c=r;c<=a;c++)n[c]=It(i[r],i[a],(c-r)/(a-r))};return s(0,e-1),n}function Uf(i){for(let t=0;t<i.length;t+=3)for(let e=t+22;e<i.length;e+=3)if(Math.hypot(i[t][0]-i[e][0],i[t][1]-i[e][1])<27)return!0;return!1}function Wh(i,t,e,n,s){let r=i.length,a=n<.5?Math.round(It(240,14,Math.sqrt(n*2))):14,o=[];for(let c=-8;c<r+8;c++)o.push([(.5-i[ht(c,0,r-1)])*t,c*Li/Me]);let l=c=>{let h=[c[0]],f=0;for(let u=1;u<c.length;u++){let p=Math.hypot(c[u][0]-c[u-1][0],c[u][1]-c[u-1][1]),x=Be-f;for(;x<=p;)h.push([It(c[u-1][0],c[u][0],x/p),It(c[u-1][1],c[u][1],x/p)]),x+=Be;f=p-(x-Be)}return h};o=l(o);for(let c=0;c<900;c++){let h=0,f=o.length,u=new Array(f);u[0]=o[0],u[f-1]=o[f-1];for(let p=1;p<f-1;p++){let x=Math.abs(Ff(o,p)),v=s&&(p<42||p>f-42)?Math.max(e,s):e;h=Math.max(h,x*v/e);let m=c<a||x>1/v?.5:x>1/(v*22/17)?.25:0;u[p]=m?[It(o[p][0],(o[p-1][0]+o[p+1][0])/2,m),It(o[p][1],(o[p-1][1]+o[p+1][1])/2,m)]:o[p]}if(o=u,c%25===24&&(o=l(o)),c>a&&h<17/(15*e))break}return l(o)}function Ff(i,t){let e=i[t-1],n=i[t],s=i[t+1],r=n[0]-e[0],a=n[1]-e[1],o=s[0]-n[0],l=s[1]-n[1],c=Math.hypot(r,a)||1;return Math.asin(ht((o*a-l*r)/(c*(Math.hypot(o,l)||1)),-1,1))/c}function nr(i){let t={},e=t.n=i.length,n=t.len=(e-1)*Be,s=t.px=new Float64Array(e),r=t.pz=new Float64Array(e),a=t.th=new Float64Array(e),o=t.k=new Float64Array(e),l=1e9,c=-1e9,h=1e9,f=-1e9;i.forEach(([p,x],v)=>{s[v]=p,r[v]=x,l=Math.min(l,p),c=Math.max(c,p),h=Math.min(h,x),f=Math.max(f,x)});for(let p=0;p<e;p++){let x=Math.max(0,p-1),v=Math.min(e-1,p+1);a[p]=Math.atan2(s[v]-s[x],r[v]-r[x])}for(let p=1;p<e;p++){for(;a[p]-a[p-1]>Math.PI;)a[p]-=2*Math.PI;for(;a[p]-a[p-1]<-Math.PI;)a[p]+=2*Math.PI}let u=new Float64Array(e);for(let p=1;p<e-1;p++)u[p]=(a[p+1]-a[p-1])/(2*Be);for(let p=0;p<e;p++){let x=0,v=0;for(let m=-2;m<=2;m++){let d=ht(p+m,0,e-1),M=3-Math.abs(m);x+=u[d]*M,v+=M}o[p]=x/v}t.corners=[];for(let p=0;p<e;p++)if(Math.abs(o[p])>1/150){let x=Math.sign(o[p]),v=p,m=0,d=p,M=0;for(;p<e&&o[p]*x>1/170;)Math.abs(o[p])>m&&(m=Math.abs(o[p]),d=p),M+=Math.abs(o[p])*Be,p++;if(M>.22){let T=qh(m);t.corners.push({a:v*Be,b:p*Be,apex:d*Be,dir:x,k:m,angle:M,v:T,level:T>34?0:T>23?1:2})}}return Object.assign(t,{x0:l,x1:c,z0:h,z1:f}),t}function Ll(i,t){let e=[],n=i.k,s=0;for(let r=110;r<i.len-170;r+=9)r-s>170&&Dl(i,r-24,r+62,200)&&t()<.8&&(e.push(r),s=r);return e}function Dl(i,t,e,n){for(let s=Math.max(0,t/Be|0);s<=Math.min(i.n-1,e/Be);s++)if(Math.abs(i.k[s])>1/n)return!1;return!0}var gs=(i,t)=>{let e=t*Li,n=0,s=i.n-1;for(;n<s;){let r=n+s>>1;i.pz[r]<e?n=r+1:s=r}return n*Be},ta=(i,t)=>i.pz[ht(Math.round(t/Be),0,i.n-1)]/Li,ea=(i,t,e)=>t<90?"start":t>i.len-(e>1?175:150)?"finish":Dl(i,t-22,t+(e>1?78:56),75)?"":"bend";function na(i,t){let e=[];for(let[n,s]of t.slice().sort((r,a)=>r[0]-a[0])){let r=gs(i,n);!ea(i,r,s)&&(!e.length||r-e[e.length-1][0]>62)&&e.push([r,s])}return e}function Xh(i,t,e){let n=nr(i),s=an(t),{n:r,len:a,px:o,pz:l,th:c,k:h,x0:f,x1:u,z0:p,z1:x}=n;n.seed=t;let v=n.e=new Float64Array(r),m=P=>-Lf*(P-p)-9*Math.sin((P-p)*.011+t);for(let P=0;P<r;P++)v[P]=m(l[P]);for(let P=0;P<6;P++)for(let z=1;z<r-1;z++)v[z]=(v[z-1]+2*v[z]+v[z+1])/4;let d=e?na(n,e):null;n.jumps=d?d.map(P=>P[0]):Ll(n,s),n.big=n.jumps.map((P,z)=>d&&d[z][1]>1?1.5:1),n.bumps=[];for(let P=90;P<a-120;P+=12)Dl(n,P-6,P+56,200)&&n.jumps.every(z=>Math.abs(z-P-20)>75)&&n.bumps.every(z=>Math.abs(z-P)>150)&&s()<.5&&n.bumps.push(P);let M=120,T=n.W=Math.ceil((u-f+2*M)/De)*De,b=n.D=Math.ceil((x-p+2*M)/De)*De,S=n.C=T/De+1,_=n.R=b/De+1,g=n.ox=f-M,y=n.oz=p-M,C=n.h=new Float32Array(S*_),E=n.dist=new Float32Array(S*_).fill(99),D=new Int32Array(S*_).fill(-1),k=Array.from({length:24},()=>s()*6.28);for(let P=0;P<r;P++){let z=Math.round((o[P]-g)/De),H=Math.round((l[P]-y)/De);for(let q=Math.max(0,H-11);q<=Math.min(_-1,H+11);q++)for(let rt=Math.max(0,z-11);rt<=Math.min(S-1,z+11);rt++){let mt=Math.hypot(g+rt*De-o[P],y+q*De-l[P]),Lt=q*S+rt;mt<E[Lt]&&(E[Lt]=mt,D[Lt]=P)}}for(let P=0;P<_;P++)for(let z=0;z<S;z++){let H=g+z*De,q=y+P*De,rt=P*S+z,mt=m(q);for(let K=0;K<6;K++)mt+=5.5/(1+K*.8)*Math.sin(H*(.013+K*.011)+k[K])*Math.sin(q*(.009+K*.012)+k[K+9]);let Lt=Math.max(0,1-Math.min(H-g,g+T-H)/105);if(mt+=Lt*Lt*62+7*ye(Jt+4.4,Jt+24.4,E[rt]),D[rt]>=0){let K=1-ye(Jt+2,Jt+21,E[rt]),gt=D[rt],Rt=ht((H-o[gt])*Math.cos(c[gt])-(q-l[gt])*Math.sin(c[gt]),-Jt-3.4,Jt+3.4);mt=It(mt,v[gt]-Rt*ht(h[gt]*5.5,-.26,.26)-1.5*(1-ye(Jt+2.4,Jt+7.4,E[rt])),K)}C[rt]=mt}n.grid=(P,z)=>{let H=ht((P-g)/De,0,S-1.001),q=ht((z-y)/De,0,_-1.001),rt=H|0,mt=q|0,Lt=H-rt,K=q-mt,gt=mt*S+rt;return It(It(C[gt],C[gt+1],Lt),It(C[gt+S],C[gt+S+1],Lt),K)};let R=(P,z)=>{let H=ht(z/Be,0,r-1.001),q=H|0;return It(P[q],P[q+1],H-q)};n.kap=P=>R(h,P),n.head=P=>R(c,P),n.elev=P=>R(v,P),n.lift=P=>{let z=0;for(let H=0;H<n.jumps.length;H++){let q=P-n.jumps[H];q>-15&&q<8&&(z+=1.75*n.big[H]*(q<0?Math.pow((q+15)/15,1.8):1-ye(0,8,q)))}for(let H of n.bumps){let q=P-H;q>0&&q<48&&(z+=.36*(1-Math.cos(q/48*6*Math.PI))*ye(0,8,q)*(1-ye(40,48,q)))}return z},n.bank=P=>ht(n.kap(P)*5.5,-.26,.26),n.top=(P,z)=>{let H=n.bank(P),q=ht(z,-Jt-2,Jt+2),rt=-q*Math.sign(H);return n.elev(P)+n.lift(P)-q*H+(rt>0?Math.abs(H)*.32*Math.pow(rt/Jt,3):0)},n.at=(P,z)=>{let H=n.head(P);return[R(o,P)+Math.cos(H)*z,R(l,P)-Math.sin(H)*z]},n.ground=(P,z)=>{let H=Math.abs(z),q=ye(Jt+.8,Jt+4,H);if(q<=0)return n.top(P,z);let[rt,mt]=n.at(P,z);return It(n.top(P,z),n.grid(rt,mt),q)};let U=Jt-1.1,O=n.line=new Float64Array(r);for(let P=0;P<420;P++)for(let z=1;z<r-1;z++){let H=[o[z-1]+Math.cos(c[z-1])*O[z-1],l[z-1]-Math.sin(c[z-1])*O[z-1]],q=[o[z+1]+Math.cos(c[z+1])*O[z+1],l[z+1]-Math.sin(c[z+1])*O[z+1]],rt=(H[0]+q[0])/2-o[z],mt=(H[1]+q[1])/2-l[z];O[z]=ht(It(O[z],rt*Math.cos(c[z])-mt*Math.sin(c[z]),.9),-U,U)}n.lineAt=P=>R(O,P);let V=n.vm=new Float64Array(r);for(let P=0;P<r;P++){let z=0;for(let H=-2;H<=2;H++)z=Math.max(z,Math.abs(h[ht(P+H,0,r-1)]));V[P]=qh(z*.9)}return n.vAt=P=>R(V,P),n.finish=a-60,n.start=24,n.drop=Math.round((v[0]-v[r-1])*3),n}var qh=i=>Math.min(46,Math.sqrt(Rl*1.12/Math.max(i,1e-4))),ia=i=>1-.17*(i||0),sa=i=>1-.2*(i||0),Cl=class{constructor(t,e){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,a:0,steer:0,gas:0,help:.55,f:1,y:0,vy:0,air:!1,airT:0,tumble:0,t:0,lean:0,slide:0,draft:0,boost:0,bd:0,pedal:0,done:"",rot:null,crashes:0,top:0,dirt:!0,walls:0},e||{}),this.place(),this.y=t.ground(this.s,this.d)}place(){let t=this.T.at(this.s,this.d);this.x=t[0],this.z=t[1],this.th=this.T.head(this.s)+this.a}trick(t){this.air&&!this.rot&&!this.tricked&&(this.rot={k:t,a:0},this.tricked=!0)}step(t){let e=this.T,n=[];this.t+=t,this.tumble>0&&(this.tumble-=t,this.tumble<=0&&(this.d=ht(this.d,-Jt+1.5,Jt-1.5),this.a=0)),this.boost>0&&(this.boost-=t);let s=e.kap(this.s),r=Math.abs(this.d)>Jt+.5;this.dirt=!r;let a=this.done?-.7:this.tumble>0?0:ht(this.gas,-1,1),o=this.tumble>0||this.done?0:ht(this.steer,-1,1),l=this.v;if(!this.air){let b=e.elev(this.s-2),S=e.elev(this.s+2),_=(S-b)/4,g=a>=0?2.9+8.3*a:2.9*(1+a),y=.0076/(this.f*this.f),C=g-9*(_+.1)-y*l*l+this.draft*3.4+(this.boost>0?7:0)-(a<0?-a*15*sa(this.w):0)-this.slide*5;l<15&&a>-.2&&(C+=(15-l)*.45),r&&(C-=1.5+Math.max(0,l-16)*.6),this.v=l=Math.max(this.done?0:this.tumble>0?3:a<-.6?6:7*Math.min(1,this.t),l+C*t)}this.top=Math.max(this.top,l),this.pedal+=t*(a>.1?10+7*a:3);let c=Rl*(r?.75:1)*(1+Math.abs(e.bank(this.s))*.45)*(a<-.4?.92:1)*this.f*ia(this.w),h=this.air?.25:Math.min(2.1,c/Math.max(l,5)),f=s*l,u=this.auto!=null?this.auto:o*Math.max(.7,Math.min(2.1,1.25*c/Math.max(l,5)))+this.help*f-this.a*(1.5+1.6*this.help)*(1-.55*Math.abs(o)),p=ht(u,-h,h);this.slide=this.air?0:It(this.slide,ht((Math.abs(u)-h)*l/14*(1+.6*(this.w||0)),0,1)*(l>11?1:0),Math.min(1,t*8)),this.a=ht(this.a+(p-f/Math.max(.3,1-s*this.d))*t,-1.25,1.25);let x=p*l/Rl;this.lean+=(ht(x*.95,-1,1)-this.lean)*Math.min(1,t*8),this.bd*=Math.exp(-t*5);let v=this.s,m=this.d;this.s+=l*Math.cos(this.a)/Math.max(.35,1-s*this.d)*t,this.d+=(l*Math.sin(this.a)+this.bd)*t,this.s>e.len-4&&(this.s=e.len-4,this.v=0);let d=gi;if(s*this.d>0&&Math.abs(s)>.02&&(d=Math.min(gi,1/Math.abs(s)-2.2)),Math.abs(this.d)>d){let b=Math.sign(this.d),S=Math.abs(l*Math.sin(this.a))+Math.abs(this.bd)*.4;this.d=b*d,this.bd=-b*3,this.a=-b*Math.min(.25,Math.abs(this.a)*.4),this.walls++,this.v=Math.max(5,this.v-16*t),this.tumble<=0&&!this.done&&(S>13&&!this.air?this.crash(n,"bales"):S>1.5&&(this.v*=.78,n.push(["wall",S])))}let M=e.ground(this.s,this.d),T=(M-e.ground(v,m))/t;if(this.gv==null?this.gv=this.vy=T:this.gv=It(this.gv,T,Math.min(1,t*25)),this.air||(this.vy-20*t>T+1.5&&l>15&&this.tumble<=0&&!this.done&&this.y+this.vy*.2-.4>e.ground(this.s+l*.2,this.d)+.22?(this.air=!0,this.airT=0,this.tricked=!1,this.vy=Math.max(this.vy,.5)+1.5,n.push(["jump"])):(this.y=M,this.vy=this.gv)),this.air&&(this.airT+=t,this.vy-=20*t,this.y+=this.vy*t,this.rot&&(this.rot.a+=t*1.9,this.rot.a>=1&&(this.rot=null,this.styled=!0)),this.y<=M)){this.y=M,this.air=!1;let b=this.rot&&this.rot.a>.15&&this.rot.a<.72;this.rot&&!b&&(this.styled=!0),this.rot=null,this.vy=this.gv=T,b?this.crash(n,"land"):(this.styled&&(this.boost=.8),n.push(["land",this.airT,this.styled])),this.styled=!1}return!this.done&&this.s>=e.finish&&(this.done="finish",this.time=this.t-(this.s-e.finish)/Math.max(1,l),n.push(["finish"])),this.place(),n}hang(){let t=0,e=this.y,n=this.vy,s=this.s;for(;t<3&&(t<.1||e>this.T.ground(s,this.d));)t+=.05,n-=1,e+=n*.05,s+=this.v*.05;return t}crash(t,e){this.tumble=1.15,this.v=Math.min(this.v*.3,6),this.crashes++,this.air=!1,this.rot=null,this.boost=0,this.slide=0,t.push(["crash",e])}};function Nl(i,t,e,n){let s=i.T,r=i.v,a=99;for(let h=0;h<75;h+=5){let f=s.vAt(i.s+h)*Math.sqrt(i.f*ia(i.w))/t,u=Math.sqrt(f*f+2*10.5*sa(i.w)*Math.max(0,h-3));u<a&&(a=u)}i.gas=ht((a-r)*.55,-1,1);let o=7+r*.42,l=ht(s.lineAt(i.s+o*.85)+(e||0)*ye(1/25,1/200,Math.abs(s.kap(i.s+o))),-Jt+.9,Jt-.9),c=Math.atan2(l-i.d,o)+(n||0);return s.kap(i.s+r*.05)*r+(c-i.a)*4.2}var jr=class{constructor(t,e,n,s){this.T=t,this.rnd=an(n||3),this.t=0;let r=[0,-2.6,2.6,-2.6,2.6,0],a=[0,5,5,11,11,16];this.riders=r.map((o,l)=>new Cl(t,{s:t.start+a[l],d:o,id:l,w:0,kind:l?"ai":"me",name:l?e[l-1].name:"You",skill:l?e[l-1].skill:1,lane:o,next:.5+l*.3,help:l?0:s??.55,care:1,wob:0})),this.me=this.riders[0],this.order()}order(){let t=this.riders.slice().sort((e,n)=>e.done&&n.done?e.time-n.time:e.done?-1:n.done?1:n.s-e.s);return t.forEach((e,n)=>{e.pos=n+1}),t}step(t){this.t+=t;let e=[],n=this.me,s=this.riders;for(let r of s)r.w=this.wet||0;for(let r of s){let a=0;for(let o of s)if(o!==r&&!o.done){let l=o.s-r.s;l>2&&l<15&&Math.abs(o.d-r.d)<1.5&&!r.air&&r.v>14&&(a=Math.max(a,1-Math.abs(l-5)/12))}r.draft=It(r.draft,ht(a,0,1),Math.min(1,t*3))}for(let r of s){if(r.kind==="ai"){let a=n.s-r.s;if(r.f=ht(r.skill*(1+ht(a,-120,120)*4e-4)*(1-.02*(r.w||0)),.6,1.08),(r.next-=t)<0){r.next=.9+this.rnd()*2,r.want=(this.rnd()-.5)*5,r.care=1.02+(1-r.skill)*.35+(this.rnd()<.06?-.24:(this.rnd()-.5)*.08),r.wob=(this.rnd()-.5)*.1*(1.25-r.skill);for(let o of s)o!==r&&o.s>r.s&&o.s-r.s<12&&o.v<r.v+1&&Math.abs(o.d-r.d)<1.8&&(r.want=o.d>0?-3.4:3.4)}r.lane=It(r.lane,r.want||0,Math.min(1,t*1.3)),r.auto=Nl(r,r.care,r.lane,r.wob)}for(let a of r.step(t))r.kind==="ai"&&a[0]==="jump"&&r.hang()>.8&&this.rnd()<.3&&r.trick(["back","whip","spin"][Math.floor(this.rnd()*3)]),e.push([r,a])}for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=o.s-l.s,h=o.d-l.d;if(Math.abs(c)>2.2||Math.abs(h)>1.15||Math.abs(o.y-l.y)>1.5||o.tumble>0||l.tumble>0)continue;let f=h===0?r&1?1:-1:Math.sign(h),u=3.2+Math.min(5,Math.abs(o.v*Math.sin(o.a)-l.v*Math.sin(l.a)))*.6,p=(1.15-Math.abs(h))/2;if(o.d+=f*p,l.d-=f*p,o.bd=f*u,l.bd=-f*u,Math.abs(c)>1.2){let x=c>0?o:l,v=c>0?l:o;if(v.v>x.v){let m=(v.v+x.v)/2;v.v=m*.98,x.v=m*1.01}}(r===0||a===0)&&e.push([n,["bump",r===0?l:o,u]])}return this.order(),e}};function Yh(i,t){for(let e of i.corners){if(e.b<t.s+4)continue;let n=e.a-t.s;return n>20+t.v*3.2?null:{c:e,dist:Math.max(0,n),inside:n<=0}}return null}var Ul=[10,8,6,4,2,1],ra=3,Ye=(i,t,e,n,s)=>({name:i,seed:t,diff:e,len:n,pal:s}),_n=[{name:"Village League",blurb:"Wide open hills and friendly rivals",skill:.8,riders:["Dot","Barry","Fern","Skids","Old Pete"],rounds:[Ye("Duckpond Down",11,0,1300,0),Ye("Haystack Hill",23,.08,1400,7),Ye("Vicarage Lane",5,.14,1400,6),Ye("Pub Run",31,.2,1500,1)]},{name:"County League",blurb:"The first real hairpins",skill:.835,riders:["Rusty","Priya","Tank","Marlowe","Jinx"],rounds:[Ye("Quarry Drop",41,.28,1600,2),Ye("Foxglove",52,.32,1600,10),Ye("Millstone",67,.36,1650,5),Ye("The Dogleg",73,.42,1700,3)]},{name:"National League",blurb:"Faster riders, less room for mistakes",skill:.872,riders:["Magnus","Isla","Boom","Kestrel","Dai"],rounds:[Ye("Black Tor",83,.48,1800,4),Ye("Cwm Sharp",97,.52,1800,1),Ye("Glen Fury",101,.56,1850,6),Ye("Ridgeback",113,.62,1900,9)]},{name:"Continental Cup",blurb:"Big mountains and long descents",skill:.915,riders:["Lena","Matteo","Sven","Colette","Dragan"],rounds:[Ye("Col du Crash",127,.68,2e3,8),Ye("Zigzagspitze",131,.72,2e3,7),Ye("Monte Mayhem",149,.76,2050,0),Ye("Fjord Fall",157,.8,2100,4)]},{name:"World Series",blurb:"The best riders on the hardest hills",skill:.955,riders:["Akira","Nova","Zeke","Valentina","The Ghost"],rounds:[Ye("Dragon Spine",163,.86,2200,9),Ye("Lightning Gulch",179,.9,2200,11),Ye("Devils Staircase",191,.95,2250,3),Ye("Doodlehorn",199,1,2400,8)]}],aa=(i,t)=>`l${i}r${t}`,xs=i=>{let t=/^l(\d)r(\d)$/.exec(i);return t?{id:i,l:+t[1],r:+t[2],..._n[+t[1]].rounds[+t[2]]}:null},$h=(i,t)=>_n[i].riders.map((e,n)=>({name:e,skill:_n[i].skill+(t||0)+[.012,.004,-.008,-.022,-.04][n]}));function Zh(i){let t=i.map(h=>h[1]),e=i.map(h=>h[0]),n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=new Array(Me).fill(null),l=Math.max(70,a-r);for(let[h,f]of i){let u=Math.round((f-n)/(s-n)*(Me-1)),p=.16+.78*(a-h)/l;o[u]=o[u]==null?p:Math.max(o[u],p)}let c=.16;return o.map(h=>c=h==null?c:ht(h,0,1))}var Nn=(i,t,e,n,s,r,a,o)=>({sky:i,sun:t,far:e,lit:n[0],mid:n[1],shade:n[2],d0:s[0],d1:s[1],tree:r[0],treeLit:r[1],hot:a,ink:o,pale:"#fff6e2"}),bn=[Nn(["#f7b27a","#f6e2b4"],"#fff3d0",["#e59a7d","#b9718a","#7d5a8c"],["#c9d36c","#8fb05a","#4c7a55"],["#cd8c55","#8a5438"],["#234f45","#3d7d56"],"#e8442e","#2a2745"),Nn(["#2c8c93","#a7d9c4"],"#fdf0b0",["#7dc0b4","#3f8f94","#21606f"],["#dadb86","#8fc084","#2f7d6d"],["#dba267","#8f5f43"],["#0f4a50","#1f7a66"],"#f0502e","#0f3440"),Nn(["#e3a63a","#f4d98c"],"#fff6d6",["#c9843a","#8f5a3c","#5e3d3a"],["#e3cc5c","#b3a746","#6f7238"],["#bd7440","#74422e"],["#3b4028","#6c7036"],"#1c7f90","#33232b"),Nn(["#e8637a","#f9b8a4"],"#fff0dc",["#d95672","#9d3f69","#5f2f5c"],["#c6d487","#83b083","#45727a"],["#cf8060","#7d4150"],["#3a2850","#5c4a72"],"#f7cf3a","#351c42"),Nn(["#101b45","#35508f"],"#f4f1de",["#2a3f7d","#1d2d63","#14204c"],["#86b3a4","#44798a","#20426e"],["#a8908e","#54486b"],["#0b1437","#1d3a5f"],"#ffb52e","#0b1437"),Nn(["#8c9aa8","#d9d6cb"],"#fff2dd",["#94a0a8","#66737f","#434f5c"],["#b9c48b","#7f9672","#4b6458"],["#b08d6b","#64503f"],["#26382f","#46604a"],"#d63a2c","#222b35"),Nn(["#ffd45e","#fff0b3"],"#ff8f3f",["#8ccf9a","#4aa38c","#26756f"],["#d3e37c","#88c278","#3a8f74"],["#e09d5c","#9a5c3c"],["#165450","#2f8a68"],"#e2415c","#134542"),Nn(["#3f86d6","#bfe0f2"],"#ffe07a",["#8fbde0","#5a90c4","#3a679c"],["#bfe070","#78bd5c","#3a8650"],["#d49a62","#8a5a3a"],["#1c5138","#348354"],"#ee3b34","#182a58"),Nn(["#0d4a5e","#2a9d9a"],"#d8fff0",["#1f7f86","#145f70","#0c4358"],["#aee3a0","#5dbb92","#1d7c74"],["#cf9f7b","#7a5a5a"],["#063a3d","#12685e"],"#ff7d5c","#062c3d"),Nn(["#d9382c","#f58a4b"],"#ffe9b8",["#b32c33","#7c2036","#4b1733"],["#e6bb5e","#b38741","#6f4c38"],["#d56a42","#7d2f2c"],["#33112c","#642f2d"],"#15899b","#33112c"),Nn(["#8d6bc4","#e9b7dc"],"#fff4c4",["#a57bc8","#7552a6","#4c3a82"],["#c8d98f","#86b48a","#4f7690"],["#d0957d","#7f5570"],["#2c2f60","#45608a"],"#ff6a3d","#281e58"),Nn(["#1b1d2b","#5b4a78"],"#ffd9ec",["#4a3f6b","#332c52","#221f3b"],["#98a982","#5f7562","#363f4e"],["#a37c65","#4f3a42"],["#12141f","#2b3742"],"#f6e04b","#12111f")];var _s=16e3,Of=4,Bf=[0,2,4,7,9],Fl=i=>{let t=Math.round(ht(i,0,1)*13);return 196*Math.pow(2,(Bf[t%5]+12*Math.floor(t/5))/12)};function Jh(i){let t=new Float32Array(Of*_s),e=Math.round(_s*.125),n=t.length/e|0,s=0;for(let a=0;a<n;a++){let o=i[Math.min(Me-1,Math.round(a/(n-1)*(Me-1)))];if(o<.035){s=0;continue}let l=Fl(o);if(l===s&&a%4)continue;s=l;let c=.3+.5*o,h=Math.min(t.length-a*e,_s*1.1|0);for(let f=0;f<h;f++){let u=f/_s,p=Math.min(1,f/60);t[a*e+f]+=c*p*(Math.sin(6.28318*l*u)*Math.exp(-u*3.6)+.35*Math.sin(6.28318*l*2*u)*Math.exp(-u*6)+.22*Math.sin(6.28318*l*3.98*u)*Math.exp(-u*14))}}let r=.2;for(let a of t)r=Math.max(r,Math.abs(a));for(let a=0;a<t.length;a++)t[a]*=.8/r;return t}var Kh=40,kf=(i,t,e)=>"#"+[1,3,5].map(n=>Math.round(It(parseInt(i.substr(n,2),16),parseInt(t.substr(n,2),16),e)).toString(16).padStart(2,"0")).join("");function oa(i,t,e,n){let s=n.pal,r=n.S,a=n.upto==null?1:n.upto,o=an(n.seed||9),l=e*(n.name!=null?.84:1),c=r.prof?160:110;i.save(),i.beginPath(),i.rect(0,0,t,e),i.clip();let h=6;for(let y=0;y<h;y++)i.fillStyle=kf(s.sky[0],s.sky[1],y/(h-1)),i.fillRect(0,l*.72*y/h,t,l);let f=t*.73,u=l*(n.sunY||.2),p=t*.135;i.fillStyle=s.sun,i.beginPath(),i.arc(f,u,p,0,7),i.fill();let x=(y,C,E)=>{let D=ht(y/(c-1),0,1)*(r.F-1),k=0,R=0;for(let U=-3;U<=3;U++){let O=ht(Math.round(D+U*r.F/160),0,r.F-1),V=0;for(let z=C;z<E;z++)V=Math.max(V,r.e[O*Kh+z]||0);let P=4-Math.abs(U);k+=V*P,R+=P}return k/R},v=r.prof,m=y=>{let C=ht(y,0,1)*(v.length-1),E=Math.min(v.length-2,C|0);return It(v[E],v[E+1],C-E)},d=(y,C,E,D,k,R)=>{let U=[],O=an(y*31+7);for(let V=0;V<c;V++){let P=V/(c-1),z=a>=1?1:ye(a+.02,a-.05,P);if(v){let q=C-y===Kh,rt=q?m(P):(m(P-.09)+m(P+.07)+m(P)+m(P-.03)+m(P+.12))/5;U.push([P*t,E-(q?rt*.56:.05+rt*(y>20?.44:.38))*l-(O()-.5)*(q?.004:.02)*l]);continue}let H=Math.exp(-Math.pow((P-.46)/.36,2));U.push([P*t,E-(H*k*(.35+.65*z)+Math.pow(x(V,y,C),1.4)*D*(.35+.65*H)*z+(O()-.5)*R*(.3+z))*l])}return U},M=(y,C)=>{i.fillStyle=C,i.beginPath(),i.moveTo(-2,e);for(let E of y)i.lineTo(E[0],E[1]);i.lineTo(t+2,e),i.fill()};M(d(24,40,l*.6,.2,.1,.012),s.far[0]),M(d(14,26,l*.67,.24,.12,.012),s.far[1]);let T=d(0,40,l*.79,.34,.17,.014);M(T,s.shade);let b=0;for(;b<c-1;){for(;b<c-1&&T[b+1][1]<=T[b][1]+.4;)b++;let y=b;for(;b<c-1&&T[b+1][1]>T[b][1]-.4;)b++;let C=b;if(C<=y){b++;continue}let E=T[C][1]-T[y][1];if(E<l*.008)continue;let D=[];for(let R=C;R>=y;R--){let U=(C-R)/(C-y);D.push([T[R][0]-(o()-.3)*t*.012,T[R][1]+(Math.min(E,l*.13)*(.25+1.5*U)+l*.02*o())*(.75+.5*o())])}let k=(R,U)=>{i.fillStyle=R,i.beginPath(),i.moveTo(T[y][0],T[y][1]);for(let O=y;O<=C;O++)i.lineTo(T[O][0],T[O][1]);D.forEach((O,V)=>{let P=T[C-V];i.lineTo(O[0],P[1]+(O[1]-P[1])*U)}),i.fill()};k(s.mid,1.45),k(s.lit,1)}let S=y=>l*(.86-.05*Math.sin(y*3.4+.5)+.035*y);i.fillStyle=s.mid,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=40;y++)i.lineTo(y/40*t,S(y/40)-l*.018);i.lineTo(t,e),i.fill(),i.fillStyle=s.lit,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=40;y++)i.lineTo(y/40*t,S(y/40));i.lineTo(t,e),i.fill();let _=(y,C)=>{i.fillStyle=y,i.beginPath(),i.moveTo(t*(.45-.004*C),S(.45)+1),i.bezierCurveTo(t*(.66-.02*C),l*.875,t*(.24-.04*C),l*.9,t*(.4-.09*C),l*1.01),i.lineTo(t*(.62+.07*C),l*1.01),i.bezierCurveTo(t*(.44+.03*C),l*.91,t*(.74+.01*C),l*.88,t*(.48+.004*C),S(.48)+1),i.fill()};_(s.d1,1),_(s.d0,.4);let g=[];for(let y=0;y<26;y++){let C=o()<.6?o()*.34:.72+o()*.3;g.push([C,o()])}g.sort((y,C)=>y[1]-C[1]);for(let[y,C]of g){let E=y*t,D=S(y)+C*l*.09,k=l*(.05+.045*C);for(let[R,U]of[[s.tree,-1],[s.treeLit,1]])i.fillStyle=R,i.beginPath(),i.moveTo(E,D-k),i.lineTo(E+U*k*.2,D-k*.52),i.lineTo(E+U*k*.1,D-k*.52),i.lineTo(E+U*k*.28,D),i.lineTo(E,D),i.fill()}if(n.skier!==!1){let y=t*.115,C=t*.53,E=l*.845;i.fillStyle=s.d1,i.globalAlpha=.6,i.beginPath(),i.ellipse(C,l*.955,y*.8,y*.13,0,0,7),i.fill(),i.globalAlpha=1,i.save(),i.translate(C,E),i.rotate(-.26),i.lineCap=i.lineJoin="round";let D=(R,U,...O)=>{i.strokeStyle=R,i.lineWidth=y*U,i.beginPath(),O.forEach(V=>i.lineTo(V[0]*y,V[1]*y)),i.stroke()},k=(R,U,O,V,P)=>{i.beginPath(),i.arc(U*y,O*y,V*y,0,7),P?(i.strokeStyle=R,i.lineWidth=y*P,i.stroke()):(i.fillStyle=R,i.fill())};k(s.ink,-.56,.36,.31,.1),k(s.ink,.62,.36,.31,.1),D(s.hot,.1,[-.56,.36],[0,.32],[.42,-.06],[-.2,-.04],[0,.32]),D(s.hot,.08,[-.56,.36],[-.2,-.04]),D(s.ink,.08,[.62,.36],[.42,-.06],[.36,-.24]),D(s.ink,.17,[.06,.34],[.2,-.06],[-.34,-.3]),D(s.hot,.27,[-.3,-.38],[.06,-.72]),D(s.hot,.12,[.06,-.7],[.2,-.42],[.42,-.26]),k(s.ink,.22,-.96,.2),D(s.pale,.08,[.22,-.94],[.44,-.92]),i.restore()}if(n.name!=null){i.fillStyle=s.ink,i.fillRect(0,l,t,e-l+1),i.fillStyle=s.pale,i.textBaseline="middle",i.textAlign="center";let y=t*.15,C=n.name||" ";do i.font=`${y}px Federo`,y-=1;while(i.measureText(C).width>t*.88&&y>8);i.fillText(C,t/2,l+(e-l)*(n.foot?.41:.53)),n.foot&&(i.font=`${t*.043}px Federo`,i.fillStyle=s.pale,i.fillText(n.foot,t/2,l+(e-l)*.79))}i.globalAlpha=.05;for(let y=0;y<t*e/260;y++)i.fillStyle=y&1?"#000":"#fff",i.fillRect(o()*t,o()*e,1.6,1.6);i.globalAlpha=1,i.restore()}var Xt={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let t=this.c=new i;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let e=t.createDynamicsCompressor();this.out.connect(e),e.connect(t.destination);let n=t.sampleRate*1.8,s=t.createBuffer(2,n,t.sampleRate);for(let u=0;u<2;u++){let p=s.getChannelData(u);for(let x=0;x<n;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/n,2.6)}this.rv=t.createConvolver(),this.rv.buffer=s;let r=t.createGain();r.gain.value=.3,this.rv.connect(r),r.connect(this.out);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=Math.random()*2-1;this.nb=a;let l=(u,p,x)=>{let v=t.createBufferSource();v.buffer=a,v.loop=!0;let m=t.createBiquadFilter();m.type=u,m.frequency.value=p,m.Q.value=x;let d=t.createGain();return d.gain.value=0,v.connect(m),m.connect(d),d.connect(this.out),v.start(),{fl:m,g:d}};this.wind=l("bandpass",500,.8),this.tyre=l("lowpass",210,.9),this.grit=l("bandpass",2600,.6),this.crowd=l("bandpass",1050,1.1),this.jet=l("bandpass",700,1.6),this.wet=l("highpass",1500,.3),this.gust=l("bandpass",380,1.4);let c=t.createOscillator(),h=t.createBiquadFilter(),f=t.createGain();c.type="sawtooth",c.frequency.value=40,h.type="highpass",h.frequency.value=2400,f.gain.value=0,c.connect(h),h.connect(f),f.connect(this.out),c.start(),this.hub={o:c,g:f}},mute(i){this.on=!i,this.c&&this.out.gain.setTargetAtTime(i?0:.9,this.c.currentTime,.05)},voice(i){if(!this.c)return;let t=this.c.createBuffer(1,i.length,_s);t.copyToChannel(i,0),this.buf=t,this.next=0},whole(i){if(!this.c||!this.buf)return;let t=this.c.createBufferSource();t.buffer=this.buf,t.playbackRate.value=i;let e=this.c.createGain();e.gain.value=.85,t.connect(e),e.connect(this.out),e.connect(this.rv),t.start(),this.w=t},hush(){try{this.w&&this.w.stop()}catch{}this.w=null;for(let i of["wind","tyre","grit","crowd","jet","hub","wet","gust"])this[i]&&this[i].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(i,t){let e=this.c;if(!e)return;let n=e.currentTime,s=ht(t.v/44,0,1),r=(l,c,h)=>this[l].g.gain.setTargetAtTime(c,n,h||.07),a=!t.air&&t.tumble<=0;r("wind",s*s*(t.air?.3:.14)),this.wind.fl.frequency.setTargetAtTime(300+1e3*s,n,.1),r("tyre",a?.75*s:0,.04),this.tyre.fl.frequency.setTargetAtTime(120+260*s,n,.1),r("grit",a?(.02+.05*Math.abs(t.lean)+.34*t.slide+(t.gas<-.3?.16:0)+(t.dirt?0:.1))*s:0,.04),r("jet",t.boost>0?.3:t.draft*.12,.09),this.jet.fl.frequency.setTargetAtTime(t.boost>0?1900:500,n,.25),r("hub",t.air?.03:.006*s,.05),this.hub.o.frequency.setTargetAtTime(14+t.v*1.5,n,.1);let o=Math.max(ht(1-Math.abs(t.s-i.finish)/170,0,1),ht(1-t.s/60,0,.7));for(let l of i.corners)l.level===2&&(o=Math.max(o,.6*ht(1-Math.abs(l.apex-t.s)/60,0,1)));r("crowd",o*.17,.2),this.music(n)},tone(i,t,e,n,s,r){let a=this.c;if(!a)return;let o=a.createOscillator(),l=a.createGain();return o.type=s||"sine",o.frequency.value=i,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(this.out),r&&l.connect(this.rv),o.start(t),o.stop(t+e+.02),o},hit(i,t,e,n){let s=this.c;if(!s)return;let r=s.createBufferSource(),a=s.createGain(),o=s.createBiquadFilter();r.buffer=this.nb,o.type="highpass",o.frequency.value=n,a.gain.setValueAtTime(e,i),a.gain.exponentialRampToValueAtTime(8e-4,i+t),r.connect(o),o.connect(a),a.connect(this.out),r.start(i,Math.random()),r.stop(i+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},music(i){if(!this.band)return;let t=60/152/4;for(;this.bt<i+.12;){let e=this.beat%128,n=e%16,s=this.bt,r=e>>4;if(n%8===0||n===10&&r&1){let o=this.tone(150,s,.2,.5);o&&o.frequency.exponentialRampToValueAtTime(44,s+.1)}n%8===4&&(this.hit(s,.15,.2,1300),this.tone(190,s,.09,.12,"triangle")),this.hit(s,.028,n%4===2?.075:.026,7500);let a=[82.4,82.4,98,110,82.4,82.4,130.8,110][r];if(n%2===0&&n!==4&&n!==12&&this.tone(a,s,.15,.17,"sawtooth"),r>1){let o=[2,3,4,3,5,4,3,4][(e>>1)%8];e%2===0&&this.tone(a*o,s,.1,.032,"square",1)}this.beat++,this.bt+=t}},boost(){if(!this.c)return;let i=this.c.currentTime,t=this.tone(180,i,.45,.13,"sawtooth",1);t&&t.frequency.exponentialRampToValueAtTime(900,i+.35)},clash(){if(!this.c)return;let i=this.c.currentTime;[523,811,1370].forEach(t=>this.tone(t,i,.1,.07,"square")),this.hit(i,.08,.22,2200),this.thud(.3)},trick(i){this.c&&[0,4,7,12].forEach((t,e)=>this.tone(392*Math.pow(2,(t+i*2)/12),this.c.currentTime+e*.045,.3,.09,"square",1))},weather(i,t){let e=this.c;if(!e)return;let n=e.currentTime;this.wx&&n-this.wx<.1||(this.wx=n,this.wet.g.gain.setTargetAtTime(i*.1,n,.4),this.gust.g.gain.setTargetAtTime(t>.6?(t-.5)*.3*(.55+.45*Math.sin(n*.9)*Math.sin(n*.37+1)):0,n,.5),this.gust.fl.frequency.setTargetAtTime(330+170*Math.sin(n*.7),n,.4))},thunder(i){let t=this.c;if(!t)return;let e=t.currentTime,n=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();n.buffer=this.nb,n.loop=!0,n.playbackRate.value=.5,s.type="lowpass",s.frequency.setValueAtTime(420,e),s.frequency.exponentialRampToValueAtTime(70,e+3),r.gain.setValueAtTime(1e-4,e);for(let[a,o]of[[.05,.9],[.3,.35],[.55,.75],[1.1,.3],[1.5,.45],[3.4,5e-4]])r.gain.linearRampToValueAtTime(Math.max(5e-4,o*i),e+a);n.connect(s),s.connect(r),r.connect(this.out),r.connect(this.rv),n.start(),n.stop(e+3.5)},slide(i,t,e,n,s,r){let a=this.tone(i,e,n,s,r,1);a&&a.frequency.exponentialRampToValueAtTime(t,e+n*.8)},call(i,t){let e=this.c;if(!e)return;let n=e.currentTime;if(i==="geese")for(let s=0;s<3;s++)this.slide(520+s*25,390,n+s*.24,.17,.022*t,"sawtooth");else if(i==="gulls")for(let s=0;s<3;s++)this.slide(1500-s*90,950,n+s*.3,.26,.03*t,"triangle");else if(i==="hawk")this.slide(2500,1650,n,.75,.024*t,"triangle");else for(let s=0;s<5;s++)this.slide(3e3+Math.random()*1200,3800+Math.random()*900,n+s*.09,.07,.024*t)},flutter(i){if(!this.c)return;let t=this.c.currentTime;for(let e=0;e<9;e++)this.hit(t+e*.055,.045,.06*i*(1-e/11),900);this.call("small",i)},thud(i){if(!this.c)return;let t=this.c.currentTime,e=this.tone(90,t,.2,i);e&&e.frequency.exponentialRampToValueAtTime(38,t+.15),this.hit(t,.16,i*.5,900)},end(i){this.c&&(i?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,e)=>this.tone(t,this.c.currentTime+e*.11,.8,.13,"triangle",1))},tick(i){this.c&&this.tone(i?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var Au=0,fc=1,Eu=2;var Rr=1,Ru=2,Gs=3,Gi=0,Ke=1,Ie=2,cs=0,Vs=1,pc=2,mc=3,gc=4,xo=5;var hs=100,Cu=101,Iu=102,Pu=103,Lu=104,Du=200,_o=201,Nu=202,Uu=203,Cr=204,xc=205,Fu=206,Ou=207,Bu=208,ku=209,zu=210,Gu=211,Vu=212,Hu=213,Wu=214,Ba=0,ka=1,za=2,Ns=3,Ga=4,Va=5,Ha=6,Wa=7,_c=0,Xu=1,qu=2,li=0,vc=1,yc=2,Mc=3,bc=4,Sc=5,wc=6,Tc=7;var Ac=300,Ti=301,Vi=302,Ir=303,Pr=304,Xa=1e3,ni=1001,qa=1002,ke=1003,vo=1004;var Ec=1005;var fn=1006,Yu=1007;var us=1008;var In=1009,Rc=1010,Cc=1011,Hs=1012,yo=1013,Zn=1014,yn=1015,Jn=1016,Mo=1017,bo=1018,ds=1020,Ic=35902,Pc=35899,Lc=1021,Dc=1022,Kn=1023,si=1026,ci=1027,So=1028,wo=1029,Hi=1030,To=1031;var Ao=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,Eo=35840,Ro=35841,Co=35842,Io=35843,Po=36196,Lo=37492,Do=37496,No=37488,Uo=37489,Fr=37490,Fo=37491,Oo=37808,Bo=37809,ko=37810,zo=37811,Go=37812,Vo=37813,Ho=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,$o=37819,Zo=37820,Jo=37821,Ko=36492,jo=36494,Qo=36495,tl=36283,el=36284,Or=36285,nl=36286;var cr=2300,Ya=2301,Fa=2302,ac=2303,oc=2400,lc=2401,cc=2402;var $u=3200;var Nc=0,Zu=1,Ai="",Tn="srgb",is="srgb-linear",hr="linear",we="srgb";var Oa=7680;var Ju=519,Ku=512,ju=513,Qu=514,Uc=515,td=516,ed=517,Fc=518,Oc=519,nd=35044,Bc=35048;var kc="300 es",Fn=2e3,ur=2001;function zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gf.Float16Array=Float16Array);function Vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=dr("canvas");return i.style.display="block",i}var jh={},Us=null;function zc(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=sd(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=sd(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in jh||(jh[t]=!0,te(...i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[Ba]:Ba,[za]:Ha,[Ga]:Ga,[Ns]:Va,[ka]:ka,[Ha]:za,[Wa]:Wa,[Va]:Ns},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,$a=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Hf(i,t){return(i%t+t)%t}function Bl(i,t,e){return(1-e)*i+e*t}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qc=class qc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var le=qc,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+f*v;m<0&&(u=-u,p=-p,x=-x,v=-v,m=-m);let d=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);d=Math.sin(d*M)/T,o=Math.sin(o*M)/T,l=l*d+u*o,c=c*d+p*o,h=h*d+x*o,f=f*d+v*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+x*o,f=f*d+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*p-c*u,t[e+1]=l*x+h*u+c*f-o*p,t[e+2]=c*x+h*p+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;var $=Yc,kl=new $,Qh=new An,$c=class $c{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],x=n[8],v=s[0],m=s[3],d=s[6],M=s[1],T=s[4],b=s[7],S=s[2],_=s[5],g=s[8];return r[0]=a*v+o*M+l*S,r[3]=a*m+o*T+l*_,r[6]=a*d+o*b+l*g,r[1]=c*v+h*M+f*S,r[4]=c*m+h*T+f*_,r[7]=c*d+h*b+f*g,r[2]=u*v+p*M+x*S,r[5]=u*m+p*T+x*_,r[8]=u*d+p*b+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=e*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$c.prototype.isMatrix3=!0;var ee=$c,zl=new ee,tu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var fe=qf();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=dr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yf=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var $f=0,Vl=new $,pn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=fn,a=us,o=Kn,l=In,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Br(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xa:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xa:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Ac;pn.DEFAULT_ANISOTROPY=1;var Zc=class Zc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],x=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(p+1)/2,S=(d+1)/2,_=(h+u)/4,g=(f+v)/4,y=(x+m)/4;return T>b&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=_/n,r=g/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;var Ce=Zc,Ja=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var go=class go{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,x,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new go().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,x=c*h,v=c*f;e[0]=u+v*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,x=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=x*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+x,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Di.crossVectors(n,Sn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Di.crossVectors(n,Sn)),Di.normalize(),la.crossVectors(Sn,Di),s[0]=Di.x,s[4]=la.x,s[8]=Sn.x,s[1]=Di.y,s[5]=la.y,s[9]=Sn.y,s[2]=Di.z,s[6]=la.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],x=n[2],v=n[6],m=n[10],d=n[14],M=n[3],T=n[7],b=n[11],S=n[15],_=s[0],g=s[4],y=s[8],C=s[12],E=s[1],D=s[5],k=s[9],R=s[13],U=s[2],O=s[6],V=s[10],P=s[14],z=s[3],H=s[7],q=s[11],rt=s[15];return r[0]=a*_+o*E+l*U+c*z,r[4]=a*g+o*D+l*O+c*H,r[8]=a*y+o*k+l*V+c*q,r[12]=a*C+o*R+l*P+c*rt,r[1]=h*_+f*E+u*U+p*z,r[5]=h*g+f*D+u*O+p*H,r[9]=h*y+f*k+u*V+p*q,r[13]=h*C+f*R+u*P+p*rt,r[2]=x*_+v*E+m*U+d*z,r[6]=x*g+v*D+m*O+d*H,r[10]=x*y+v*k+m*V+d*q,r[14]=x*C+v*R+m*P+d*rt,r[3]=M*_+T*E+b*U+S*z,r[7]=M*g+T*D+b*O+S*H,r[11]=M*y+T*k+b*V+S*q,r[15]=M*C+T*R+b*P+S*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],v=t[7],m=t[11],d=t[15],M=l*p-c*u,T=o*p-c*f,b=o*u-l*f,S=a*p-c*h,_=a*u-l*h,g=a*f-o*h;return e*(v*M-m*T+d*b)-n*(x*M-m*S+d*_)+s*(x*T-v*S+d*g)-r*(x*b-v*_+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],v=t[13],m=t[14],d=t[15],M=e*o-n*a,T=e*l-s*a,b=e*c-r*a,S=n*l-s*o,_=n*c-r*o,g=s*c-r*l,y=h*v-f*x,C=h*m-u*x,E=h*d-p*x,D=f*m-u*v,k=f*d-p*v,R=u*d-p*m,U=M*R-T*k+b*D+S*E-_*C+g*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(o*R-l*k+c*D)*O,t[1]=(s*k-n*R-r*D)*O,t[2]=(v*g-m*_+d*S)*O,t[3]=(u*_-f*g-p*S)*O,t[4]=(l*E-a*R-c*C)*O,t[5]=(e*R-s*E+r*C)*O,t[6]=(m*b-x*g-d*T)*O,t[7]=(h*g-u*b+p*T)*O,t[8]=(a*k-o*E+c*y)*O,t[9]=(n*E-e*k-r*y)*O,t[10]=(x*_-v*b+d*M)*O,t[11]=(f*b-h*_-p*M)*O,t[12]=(o*C-a*D-l*y)*O,t[13]=(e*D-n*C+s*y)*O,t[14]=(v*T-x*S-m*M)*O,t[15]=(h*S-f*T+u*M)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,x=r*f,v=a*h,m=a*f,d=o*f,M=l*c,T=l*h,b=l*f,S=n.x,_=n.y,g=n.z;return s[0]=(1-(v+d))*S,s[1]=(p+b)*S,s[2]=(x-T)*S,s[3]=0,s[4]=(p-b)*_,s[5]=(1-(u+d))*_,s[6]=(m+M)*_,s[7]=0,s[8]=(x+T)*g,s[9]=(m-M)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,h=1/o,f=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Fn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ur)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Fn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ur)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};go.prototype.isMatrix4=!0;var be=go,ys=new $,Vn=new be,Zf=new $(0,0,0),Jf=new $(1,1,1),Di=new $,la=new $,Sn=new $,nu=new be,iu=new An,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kf=0,su=new $,Ms=new An,xi=new be,ca=new $,ir=new $,jf=new $,Qf=new An,ru=new $(1,0,0),au=new $(0,1,0),ou=new $(0,0,1),lu={type:"added"},tp={type:"removed"},bs={type:"childadded",child:null},Hl={type:"childremoved",child:null},Wl=!0,Xl=!0,Rn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new ai,n=new An,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ee}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Wl,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ir,ca,this.up):xi.lookAt(ca,ir,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(xi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),bs.child=t,this.dispatchEvent(bs),bs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=t}};Rn.DEFAULT_UP=new $(0,1,0);var hn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Hf(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ql(a,r,t+1/3),this.g=ql(a,r,t),this.b=ql(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return fe.workingToColorSpace(ln.copy(this),t),Math.round(pe(ln.r*255,0,255))*65536+Math.round(pe(ln.g*255,0,255))*256+Math.round(pe(ln.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Tn){fe.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ji),Hn.s===0&&(Hn.h=ji.h),ji.s===0&&(ji.h=Hn.h);let n=Bl(Hn.h,ji.h,e),s=Bl(Hn.s,ji.s,e),r=Bl(Hn.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Gt;Gt.NAMES=od;var mr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new $,_i=new $,Yl=new $,vi=new $,Ss=new $,ws=new $,cu=new $,$l=new $,Zl=new $,Jl=new $,Kl=new Ce,jl=new Ce,Ql=new Ce,gr=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),_i.subVectors(n,e),Yl.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(_i),l=Wn.dot(Yl),c=_i.dot(_i),h=_i.dot(Yl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),_i.subVectors(t,e),Wn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),ws.subVectors(r,n),$l.subVectors(t,n);let l=Ss.dot($l),c=ws.dot($l);if(l<=0&&c<=0)return e.copy(n);Zl.subVectors(t,s);let h=Ss.dot(Zl),f=ws.dot(Zl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ss,a);Jl.subVectors(t,r);let p=Ss.dot(Jl),x=ws.dot(Jl);if(x>=0&&p<=x)return e.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ws,o);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return cu.subVectors(r,s),o=(f-h)/(f-h+(p-x)),e.copy(s).addScaledVector(cu,o);let d=1/(m+v+u);return a=v*d,o=u*d,e.copy(n).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(sr),ua.subVectors(this.max,sr),Ts.subVectors(t.a,sr),As.subVectors(t.b,sr),Es.subVectors(t.c,sr),!tc(np,Ts,As,Es,ua)))return!1;Ni.subVectors(As,Ts),Ui.subVectors(Es,As),Qi.subVectors(Ts,Es);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Qi.y,Qi.x,0];return tc(e,Ts,As,Es,ua)?(da.crossVectors(Ni,Ui),e=[da.x,da.y,da.z],tc(e,Ts,As,Es,ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new $,new $,new $,new $,new $,new $,new $,new $],Xn=new $,ha=new oi,Ts=new $,As=new $,Es=new $,Ni=new $,Ui=new $,Qi=new $,sr=new $,ua=new $,da=new $,ts=new $,np=[1,0,0,0,1,0,0,0,1];function tc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new $,fa=new le,ip=0,We=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xf(t,this.array)}};var ss=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rs=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},sp=new oi,rr=new $,ec=new $,Yn=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(ec)),this.expandByPoint(rr.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rp=0,Un=new be,nc=new Rn,Rs=new $,wn=new oi,ar=new oi,ti=new $,pa=new $,ma=new $,ge=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?rs:ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,wn.min),ma.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(pa.addVectors(wn.min,ar.min),ma.addVectors(wn.max,ar.max),wn.expandByPoint(pa),wn.expandByPoint(ma)):(wn.expandByPoint(ar.min),wn.expandByPoint(ar.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),ti.add(Rs)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new $,l[C]=new $;let h=new $,f=new $,u=new $,p=new le,x=new le,v=new le,m=new $,d=new $;function M(C,E,D){c[C]=c[E]=c[D]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,D),f.sub(h),u.sub(h),x.sub(p),v.sub(p);let k=1/(x.x*v.y-v.x*x.y);isFinite(k)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(k),d.copy(u).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(k),o[C].add(m),o[E].add(m),o[D].add(m),l[C].add(d),l[E].add(d),l[D].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,E=T.length;C<E;++C){let D=T[C],k=D.start,R=D.count;for(let U=k,O=Math.min(t.count,k+R);U<O;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new $,S=new $,_=new $,g=new $;function y(C){_.fromBufferAttribute(s,C),g.copy(_);let E=o[C];b.copy(E),b.sub(_.multiplyScalar(_.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),S.crossVectors(g,E);let k=S.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,k)}for(let C=0,E=n.count;C<E;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)u[x++]=c[p++]}return new We(u,h,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ic=new $,ap=new $,op=new ee,qn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||op.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lp=0,Oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Vs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=xc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new $,sc=new $,ga=new $,xa=new $,xr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-a*a),f,u,p,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sc).addScaledVector(ga,u),p}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,v=e.y-a.y,m=e.z-a.z,d=n.x-a.x,M=n.y-a.y,T=n.z-a.z,b=Math.abs(l),S=Math.abs(c),_=Math.abs(h),g,y,C,E,D,k,R,U,O,V,P,z;if(b>=S&&b>=_?(C=l,k=f,O=x,z=d,l>=0?(g=c,y=h,E=u,D=p,R=v,U=m,V=M,P=T):(g=h,y=c,E=p,D=u,R=m,U=v,V=T,P=M)):S>=_?(C=c,k=u,O=v,z=M,c>=0?(g=h,y=l,E=p,D=f,R=m,U=x,V=T,P=d):(g=l,y=h,E=f,D=p,R=x,U=m,V=d,P=T)):(C=h,k=p,O=m,z=T,h>=0?(g=l,y=c,E=f,D=u,R=x,U=v,V=d,P=M):(g=c,y=l,E=u,D=f,R=v,U=x,V=M,P=d)),C===0)return null;let H=g/C,q=y/C,rt=1/C,mt=E-H*k,Lt=D-q*k,K=R-H*O,gt=U-q*O,Rt=V-H*z,Vt=P-q*z,bt=Rt*gt-Vt*K,Yt=mt*Vt-Lt*Rt,Pe=K*Lt-gt*mt;if(s){if(bt<0||Yt<0||Pe<0)return null}else if((bt<0||Yt<0||Pe<0)&&(bt>0||Yt>0||Pe>0))return null;let kt=bt+Yt+Pe;if(kt===0)return null;let me=rt*(bt*k+Yt*O+Pe*z);return(kt>0?me<0:me>0)?null:this.at(me/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new be,es=new xr,_a=new Yn,uu=new $,va=new $,ya=new $,Ma=new $,du=new $,fu=new $,pu=new $,ba=new le,Sa=new le,wa=new le,rc=new Ce,Ta=new Ce,mu=new $,Aa=new $,Ee=class extends Rn{constructor(t=new ge,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(rc.fromBufferAttribute(a[c],e),o?Ta.addScaledVector(rc,f):Ta.addScaledVector(rc.sub(n),f))}n.add(Ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(_a.containsPoint(es.origin)===!1&&(es.intersectSphere(_a,uu)===null||es.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),es.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let m=u[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,S=T;b<S;b+=3){let _=o.getX(b),g=o.getX(b+1),y=o.getX(b+2);s=Ea(this,d,t,n,c,h,f,_,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let M=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=Ea(this,a,t,n,c,h,f,M,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let m=u[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,S=T;b<S;b+=3){let _=b,g=b+1,y=b+2;s=Ea(this,d,t,n,c,h,f,_,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let M=m,T=m+1,b=m+2;s=Ea(this,a,t,n,c,h,f,M,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cp(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:i}}function Ea(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,va),i.getVertexAttribute("position",l,ya),i.getVertexAttribute("position",c,Ma);let h=cp(i,t,e,n,va,ya,Ma,mu);if(h){let f=new $;gr.getBarycoord(mu,va,ya,Ma,f),s&&(i.getVertexAttribute("uv",o,ba),i.getVertexAttribute("uv",l,Sa),i.getVertexAttribute("uv",c,wa),h.uv=new le().addScaledVector(ba,f.x).addScaledVector(Sa,f.y).addScaledVector(wa,f.z)),r&&(i.getVertexAttribute("uv1",o,ba),i.getVertexAttribute("uv1",l,Sa),i.getVertexAttribute("uv1",c,wa),h.uv1=new le().addScaledVector(ba,f.x).addScaledVector(Sa,f.y).addScaledVector(wa,f.z)),a&&(i.getVertexAttribute("normal",o,du),i.getVertexAttribute("normal",l,fu),i.getVertexAttribute("normal",c,pu),h.normal=new $().addScaledVector(du,f.x).addScaledVector(fu,f.y).addScaledVector(pu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new $,materialIndex:0};gr.getNormal(va,ya,Ma,u.normal),h.face=u,h.barycoord=f}return h}var _r=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,h=ke,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new be,gu=new be,Ra=[],xu=new oi,hp=new be,or=new Ee,lr=new Yn,as=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),xu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),lr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),gu.multiplyMatrices(n,Cs),or.matrixWorld=gu,or.raycast(t,Ra);for(let a=0,o=Ra.length;a<o;a++){let l=Ra[a];l.instanceId=r,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,So,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Yn,up=new le(.5,.5),Ca=new $,os=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],x=r[8],v=r[9],m=r[10],d=r[11],M=r[12],T=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,d-x,S-M).normalize(),s[1].setComponents(c+a,p+h,d+x,S+M).normalize(),s[2].setComponents(c+o,p+f,d+v,S+T).normalize(),s[3].setComponents(c-o,p-f,d-v,S-T).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,d-m,S-b).normalize();else if(s[4].setComponents(c-l,p-u,d-m,S-b).normalize(),e===Fn)s[5].setComponents(c+l,p+u,d+m,S+b).normalize();else if(e===ur)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=up.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new be,ja=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new os),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qa=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new be,hc=new xr,Ia=new Yn,Pa=new $,vr=class extends Rn{constructor(t=new ge,e=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;vu.copy(s).invert(),hc.copy(t.ray).applyMatrix4(vu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=u,v=p;x<v;x++){let m=c.getX(x);Pa.fromBufferAttribute(f,m),yu(Pa,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=u,v=p;x<v;x++)Pa.fromBufferAttribute(f,x),yu(Pa,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yu(i,t,e,n,s,r,a){let o=hc.distanceSqToPoint(i);if(o<e){let l=new $;hc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var yr=class extends pn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mr=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends pn{constructor(t,e,n=Zn,s,r,a,o=ke,l=ke,c,h=si,f=1){if(h!==si&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},br=class extends Si{constructor(t,e=Zn,n=Ti,s,r,a=ke,o=ke,l,c=si){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mn=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function x(v,m,d,M,T,b,S,_,g,y,C){let E=b/g,D=S/y,k=b/2,R=S/2,U=_/2,O=g+1,V=y+1,P=0,z=0,H=new $;for(let q=0;q<V;q++){let rt=q*D-R;for(let mt=0;mt<O;mt++){let Lt=mt*E-k;H[v]=Lt*M,H[m]=rt*T,H[d]=U,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[d]=_>0?1:-1,h.push(H.x,H.y,H.z),f.push(mt/g),f.push(1-q/y),P+=1}}for(let q=0;q<y;q++)for(let rt=0;rt<g;rt++){let mt=u+rt+O*q,Lt=u+rt+O*(q+1),K=u+(rt+1)+O*(q+1),gt=u+(rt+1)+O*q;l.push(mt,Lt,gt),l.push(Lt,K,gt),z+=6}o.addGroup(p,z,C),p+=z,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wr=class i extends ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,x=n*2+r,v=s+1,m=new $,d=new $;for(let M=0;M<=x;M++){let T=0,b=0,S=0,_=0;if(M<=n){let C=M/n,E=C*Math.PI/2;b=-h-t*Math.cos(E),S=t*Math.sin(E),_=-t*Math.cos(E),T=C*f}else if(M<=n+r){let C=(M-n)/r;b=-h+C*e,S=t,_=0,T=f+C*u}else{let C=(M-n-r)/n,E=C*Math.PI/2;b=h+t*Math.sin(E),S=t*Math.cos(E),_=t*Math.sin(E),T=f+u+C*f}let g=Math.max(0,Math.min(1,T/p)),y=0;M===0?y=-.5/s:M===x&&(y=.5/s);for(let C=0;C<=s;C++){let E=C/s,D=E*Math.PI*2,k=Math.sin(D),R=Math.cos(D);d.x=-S*R,d.y=b,d.z=S*k,o.push(d.x,d.y,d.z),m.set(-S*R,_,S*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+y,g)}if(M>0){let C=(M-1)*v;for(let E=0;E<s;E++){let D=C+E,k=C+E+1,R=M*v+E,U=M*v+E+1;a.push(D,k,R),a.push(k,U,R)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ls=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new $,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vn=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,v=[],m=n/2,d=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function M(){let b=new $,S=new $,_=0,g=(e-t)/n;for(let y=0;y<=r;y++){let C=[],E=y/r,D=E*(e-t)+t;for(let k=0;k<=s;k++){let R=k/s,U=R*l+o,O=Math.sin(U),V=Math.cos(U);S.x=D*O,S.y=-E*n+m,S.z=D*V,f.push(S.x,S.y,S.z),b.set(O,g,V).normalize(),u.push(b.x,b.y,b.z),p.push(R,1-E),C.push(x++)}v.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let E=v[C][y],D=v[C+1][y],k=v[C+1][y+1],R=v[C][y+1];(t>0||C!==0)&&(h.push(E,D,R),_+=3),(e>0||C!==r-1)&&(h.push(D,k,R),_+=3)}c.addGroup(d,_,0),d+=_}function T(b){let S=x,_=new le,g=new $,y=0,C=b===!0?t:e,E=b===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),x++;let D=x;for(let k=0;k<=s;k++){let U=k/s*l+o,O=Math.cos(U),V=Math.sin(U);g.x=C*V,g.y=m*E,g.z=C*O,f.push(g.x,g.y,g.z),u.push(0,E,0),_.x=O*.5+.5,_.y=V*.5*E+.5,p.push(_.x,_.y),x++}for(let k=0;k<s;k++){let R=S+k,U=D+k;b===!0?h.push(U,U+1,R):h.push(U+1,U,R),y+=3}c.addGroup(d,y,b===!0?1:2),d+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tr=class i extends vn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let M=d*u-a;for(let T=0;T<c;T++){let b=T*f-r;x.push(b,-M,0),v.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let T=M+c*d,b=M+c*(d+1),S=M+1+c*(d+1),_=M+1+c*d;p.push(T,b,_),p.push(b,S,_)}this.setIndex(p),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wi=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new $,u=new $,p=[],x=[],v=[],m=[];for(let d=0;d<=n;d++){let M=[],T=d/n,b=a+T*o,S=t*Math.cos(b),_=Math.sqrt(t*t-S*S),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let C=y/e,E=s+C*r;f.x=-_*Math.cos(E),f.y=S,f.z=_*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+g,1-T),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let T=h[d][M+1],b=h[d][M],S=h[d+1][M],_=h[d+1][M+1];(d!==0||a>0)&&p.push(T,b,_),(d!==n-1||l<Math.PI)&&p.push(b,S,_)}this.setIndex(p),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new $,p=new $,x=new $;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let d=0;d<=s;d++){let M=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(M),p.y=(t+e*Math.cos(m))*Math.sin(M),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),f.push(d/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let d=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(d,M,b),l.push(M,T,b)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mu(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var ld={clone:fs,merge:un},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},to=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var eo=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},no=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:r=t,o=2*e-n;break;case cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:a=t,l=2*n-e;break;case cc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,d=-u*m+2*u*v-u*x,M=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*x+1,T=(-1-p)*m+(1.5+p)*v+.5*x,b=p*m-p*v;for(let S=0;S!==o;++S)r[S]=d*a[h+S]+M*a[c+S]+T*a[l+S]+b*a[f+S];return r}},so=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ro=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ao=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),v=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let v=a[c+x],m=a[l+x],d=p*u+x*2,M=f[d],T=f[d+1],b=t*u+x*2,S=h[b],_=h[b+1],g=gp(n,e,M,S,s);r[x]=cd(g,v,T,_,m)}return r}};function cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function gp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=cd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=mp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),La(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;La(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;La(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[u+x]||v!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ya;var ki=class extends Cn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=cr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};oo.prototype.ValueTypeName="color";var lo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};lo.prototype.ValueTypeName="number";var co=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Cn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=cr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="vector";var uo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new uo,fo=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=new $,Na=new An,ei=new $,Er=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,Na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Da,Na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new $,wu=new le,Tu=new le,cn=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var po=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ps=-90,Ls=1,zs=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new cn(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new cn(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},mo=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",xp=new RegExp("["+Hc+"]","g"),Wc="[^"+Hc+"]",_p="[^"+Hc.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),yp=/(WCOD+)?/.source.replace("WCOD",_p),Mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Sp=new RegExp("^"+vp+yp+Mp+bp+"$"),wp=["material","materials","bones","map"],Ua=["__proto__","constructor","prototype"],uc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(t){let e=Sp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ua.includes(n)||Ua.includes(e.objectIndex)||Ua.includes(s)||Ua.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=uc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var Jc=class Jc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Jc.prototype.isMatrix2=!0;var dc=Jc;function Xc(i,t,e,n){let s=Tp(n);switch(e){case Lc:return i*t;case So:return i*t/s.components*s.byteLength;case wo:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case To:return i*t*2/s.components*s.byteLength;case Dc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Ao:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case Co:return Math.max(i,8)*Math.max(t,8)/2;case Po:case Lo:case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Fr:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ko:case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tp(i){switch(i){case In:case Rc:return{byteLength:1,components:1};case Hs:case Cc:case Jn:return{byteLength:2,components:1};case Mo:case bo:return{byteLength:2,components:4};case Zn:case yo:case yn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let v=u[p],m=u[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let x=0,v=u.length;x<v;x++){let m=u[x];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$p=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,im=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Lm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,j0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ug=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:kp,aomap_fragment:zp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:dm,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Mm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Am,lights_toon_pars_fragment:Em,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:zm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:$m,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:_0,skinbase_vertex:v0,skinning_pars_vertex:y0,skinning_vertex:M0,skinnormal_vertex:b0,specularmap_fragment:S0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:E0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:I0,uv_vertex:P0,worldpos_vertex:L0,background_vert:D0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:F0,cube_vert:O0,cube_frag:B0,depth_vert:k0,depth_frag:z0,distance_vert:G0,distance_frag:V0,equirect_vert:H0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:$0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:Q0,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:ag,points_vert:og,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:dg},Gr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:cs});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=fn),new zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Ee(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(i,t,e){return new Gr(i,{minFilter:us,generateMipmaps:t,type:Jn,colorSpace:is,depthBuffer:e})}function Xs(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ke,blending:cs,depthTest:!1,depthWrite:!1})}function ud(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dd(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fg=256,fd=256,pg=512,Qc=class{constructor(t){this._cubeMapGenerator=new al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),fg),o=Math.min(2*a,fd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ol(a,!1,!1),n.texture.minFilter=fn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(il(s),fd),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mg(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ui={basic:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:un([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:un([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:un([Tt.points,Tt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:un([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:un([Tt.common,Tt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:un([Tt.sprite,Tt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:un([Tt.common,Tt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:un([Tt.lights,Tt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ui.physical={uniforms:un([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var sl={r:0,b:0,g:0},gg=new be,Dd=new ee;Dd.set(-1,0,0,0,1,0,0,0,1);function xg(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,x=null;function v(S){let _=S.isScene===!0?S.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Ti||g===Vi||g===Ir||g===Pr)&&S.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(S):_=t.get(_)}return _}function m(S){let _=S.background,g=p.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g));let y=S.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==y){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new Qc(i)),g.renderTarget=x.fromTexture(_,y,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function d(S){let _=!1,g=v(S);g===null?T(a,o):g&&g.isColor&&(T(g,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,_){let g=v(_);g&&g.isCubeTexture?(c===void 0&&(c=new Ee(new mn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:fs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dd),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==we,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ee(new $n(2,2),new Fe({name:"BackgroundMaterial",uniforms:fs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==we,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,_){S.getRGB(sl,Vc(i)),e.buffers.color.setClear(sl.r,sl.g,sl.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),o=_,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(a,o)},render:d,addToRenderList:M,dispose:b}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,k,R,U,O){let V=!1,P=f(D,U,R,k);r!==P&&(r=P,c(r.object)),V=p(D,U,R,O),V&&x(D,U,R,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(D,k,R,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,k,R,U){let O=U.wireframe===!0,V=n[k.id];V===void 0&&(V={},n[k.id]=V);let P=D.isInstancedMesh===!0?D.id:0,z=V[P];z===void 0&&(z={},V[P]=z);let H=z[R.id];H===void 0&&(H={},z[R.id]=H);let q=H[O];return q===void 0&&(q=u(l()),H[O]=q),q}function u(D){let k=[],R=[],U=[];for(let O=0;O<e;O++)k[O]=0,R[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:R,attributeDivisors:U,object:D,attributes:{},index:null}}function p(D,k,R,U){let O=r.attributes,V=k.attributes,P=0,z=R.getAttributes();for(let H in z)if(z[H].location>=0){let rt=O[H],mt=V[H];if(mt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(mt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(mt=D.instanceColor)),rt===void 0||rt.attribute!==mt||mt&&rt.data!==mt.data)return!0;P++}return r.attributesNum!==P||r.index!==U}function x(D,k,R,U){let O={},V=k.attributes,P=0,z=R.getAttributes();for(let H in z)if(z[H].location>=0){let rt=V[H];rt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let mt={};mt.attribute=rt,rt&&rt.data&&(mt.data=rt.data),O[H]=mt,P++}r.attributes=O,r.attributesNum=P,r.index=U}function v(){let D=r.newAttributes;for(let k=0,R=D.length;k<R;k++)D[k]=0}function m(D){d(D,0)}function d(D,k){let R=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;R[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),O[D]!==k&&(i.vertexAttribDivisor(D,k),O[D]=k)}function M(){let D=r.newAttributes,k=r.enabledAttributes;for(let R=0,U=k.length;R<U;R++)k[R]!==D[R]&&(i.disableVertexAttribArray(R),k[R]=0)}function T(D,k,R,U,O,V,P){P===!0?i.vertexAttribIPointer(D,k,R,O,V):i.vertexAttribPointer(D,k,R,U,O,V)}function b(D,k,R,U){v();let O=U.attributes,V=R.getAttributes(),P=k.defaultAttributeValues;for(let z in V){let H=V[z];if(H.location>=0){let q=O[z];if(q===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){let rt=q.normalized,mt=q.itemSize,Lt=t.get(q);if(Lt===void 0)continue;let K=Lt.buffer,gt=Lt.type,Rt=Lt.bytesPerElement,Vt=gt===i.INT||gt===i.UNSIGNED_INT||q.gpuType===yo;if(q.isInterleavedBufferAttribute){let bt=q.data,Yt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Pe=q.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let kt=0;kt<H.locationSize;kt++)d(H.location+kt,bt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<H.locationSize;kt++)m(H.location+kt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let kt=0;kt<H.locationSize;kt++)T(H.location+kt,mt/H.locationSize,gt,rt,Yt*Rt,(Pe+mt/H.locationSize*kt)*Rt,Vt)}else{if(q.isInstancedBufferAttribute){for(let bt=0;bt<H.locationSize;bt++)d(H.location+bt,q.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let bt=0;bt<H.locationSize;bt++)m(H.location+bt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let bt=0;bt<H.locationSize;bt++)T(H.location+bt,mt/H.locationSize,gt,rt,mt*Rt,mt/H.locationSize*bt*Rt,Vt)}}else if(P!==void 0){let rt=P[z];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}M()}function S(){C();for(let D in n){let k=n[D];for(let R in k){let U=k[R];for(let O in U){let V=U[O];for(let P in V)h(V[P].object),delete V[P];delete U[O]}}delete n[D]}}function _(D){if(n[D.id]===void 0)return;let k=n[D.id];for(let R in k){let U=k[R];for(let O in U){let V=U[O];for(let P in V)h(V[P].object),delete V[P];delete U[O]}}delete n[D.id]}function g(D){for(let k in n){let R=n[k];for(let U in R){let O=R[U];if(O[D.id]===void 0)continue;let V=O[D.id];for(let P in V)h(V[P].object),delete V[P];delete O[D.id]}}}function y(D){for(let k in n){let R=n[k],U=D.isInstancedMesh===!0?D.id:0,O=R[U];if(O!==void 0){for(let V in O){let P=O[V];for(let z in P)h(P[z].object),delete P[z];delete O[V]}delete R[U],Object.keys(R).length===0&&delete n[k]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function vg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Kn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==In&&g!==yn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:S,samples:_}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,T=M*4,b=d.clippingState||null;l.value=b,b=h(x,u,T,p);for(let S=0;S!==T;++S)b[S]=e[S];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let d=p+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,b=p;T!==v;++T,b+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var pd=256,bg=3,Sg=20,Nd=256,Ud=16,wg=3,Tg=new $,Ag=new Gt,ll=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ag));let m=new zs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pd,il(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Vi?this._setSize(t.image.length===0?pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ol(t,!1,!1),n=Math.log2(t)-bg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Rg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ud);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Eg(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ud}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cg(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ir||p===Pr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new Gr(x.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Ir||p===Pr,v=p===Ti||p===Vi;if(x||v){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new ll(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return x&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new ll(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Ir?u.mapping=Ti:p===Pr&&(u.mapping=Vi),u}function l(u){let p=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(x){let v=x.index,m=x.attributes.position,d=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,T=m.count>=65535?rs:ss,b=new T(Math.ceil(M/3)*6,1),S=b.array;if(v!==null){let g=v.array;d=v.version;for(let y=0,C=0;y<M;y+=3){let E=g[y+0],D=g[y+1],k=g[y+2];S[C++]=E,S[C++]=D,S[C++]=D,S[C++]=k,S[C++]=k,S[C++]=E}}else{d=m.version;for(let g=0,y=0;g<M;g+=3){let C=g+0,E=g+1,D=g+2;S[y++]=C,S[y++]=E,S[y++]=E,S[y++]=D,S[y++]=D,S[y++]=C}}b.version=d;let _=r.get(x);_&&t.remove(_),r.set(x,b)}function u(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Dg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*S*4*f),g=new fr(_,b,S,f);g.type=yn,g.needsUpdate=!0;let y=T*4;for(let E=0;E<f;E++){let D=m[E],k=d[E],R=M[E],U=b*S*4*E;for(let O=0;O<D.count;O++){let V=O*y;p===!0&&(s.fromBufferAttribute(D,O),_[U+V+0]=s.x,_[U+V+1]=s.y,_[U+V+2]=s.z,_[U+V+3]=0),x===!0&&(s.fromBufferAttribute(k,O),_[U+V+4]=s.x,_[U+V+5]=s.y,_[U+V+6]=s.z,_[U+V+7]=0),v===!0&&(s.fromBufferAttribute(R,O),_[U+V+8]=s.x,_[U+V+9]=s.y,_[U+V+10]=s.z,_[U+V+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new le(b,S)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Og={[vc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Bg(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ee(h,f),p=new po(-1,1,1,-1,0,1),x=null,v=null,m=!1,d,M=null,T=[],b=!1,S=performance.now();this.setSize=function(_,g){a.setSize(_,g),o!==null&&o.setSize(_,g),l!==null&&l.setSize(_,g);for(let y=0;y<T.length;y++){let C=T[y];C.setSize&&C.setSize(_,g)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let g=a.width,y=a.height;T.length>0&&o===null&&(o=new En(g,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new En(g,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Si(g,y),r===!0&&(c.format=ci,c.type=ds)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<T.length;E++){let D=T[E];D.setSize&&D.setSize(g,y),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,g){if(m||_.toneMapping===li&&T.length===0)return!1;if(M=g,g!==null){let y=g.width,C=g.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return b===!1&&_.setRenderTarget(a),d=_.toneMapping,_.toneMapping=li,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=d,m=!0;let g=performance.now(),y=(g-S)/1e3;S=g;let C=a,E=o;for(let D=0;D<T.length;D++){let k=T[D];k.enabled!==!1&&(k.render(_,E,C,y),k.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(x!==_.outputColorSpace||v!==_.toneMapping){x=_.outputColorSpace,v=_.toneMapping,f.defines={},fe.getTransfer(x)===we&&(f.defines.SRGB_TRANSFER="");let D=Og[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(M),_.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Fd=new pn,Od=new Si(1,1),Bd=new br(1),kd=new fr,zd=new Ka,Gd=new yr,md=[],gd=[],xd=new Float32Array(16),_d=new Float32Array(9),vd=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),Qe(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),Qe(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),Qe(e,n)}}function qg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function ul(i){return i.version===0&&(i.compareFunction=Oc,i.needsUpdate=!0),i}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(Od):r=Fd,e.setTexture2D(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zd,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Bd):r=Gd,e.setTextureCube(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function sx(i){switch(i){case 5126:return kg;case 35664:return zg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function lx(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function cx(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hx(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ux(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dx(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function xx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function vx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(Od):a=Fd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zd,r[a])}function bx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(Bd):a=Gd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kd,r[a])}function wx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function yd(i,t){i.seq.push(t),i.map[t.id]=t}function Tx(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yd(e,c===void 0?new th(o,i,t):new eh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new nh(o),yd(e,f)),e=f}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Md(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ax=37297,Ex=0;function Rx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bd=new ee;function Cx(i){fe._getMatrix(bd,fe.workingColorSpace,i);let t=`mat3( ${bd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(t),o)}else return r}function Ix(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[vc]:"Linear",[yc]:"Reinhard",[Mc]:"Cineon",[bc]:"ACESFilmic",[wc]:"AgX",[Tc]:"Neutral",[Sc]:"Custom"};function Lx(i,t){let e=Px[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new $;function Dx(){fe.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zr(i){return i!==""}function wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Ox,Bx)}function Bx(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(kx,zx)}function zx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gx={[Rr]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[Vi]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[_c]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wx(e),f=qx(e),u=Nx(e),p=Ux(r),x=s.createProgram(),v,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),m.length>0&&(m+=`
`)):(v=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),m=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ae.tonemapping_pars_fragment:"",e.toneMapping!==li?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=ih(a),a=wd(a,e),a=Td(a,e),o=ih(o),o=wd(o,e),o=Td(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=d+v+a,T=d+m+o,b=Md(s,s.VERTEX_SHADER,M),S=Md(s,s.FRAGMENT_SHADER,T);s.attachShader(x,b),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(b)||"",R=s.getShaderInfoLog(S)||"",U=D.trim(),O=k.trim(),V=R.trim(),P=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,S);else{let H=Sd(s,b,"vertex"),q=Sd(s,S,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+H+`
`+q)}else U!==""?te("WebGLProgram: Program Info Log:",U):(O===""||V==="")&&(z=!1);z&&(E.diagnostics={runnable:P,programLog:U,vertexShader:{log:O,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(S),g=new Ws(s,x),y=Fx(s,x)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,Ax)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var $x=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Zx(i){return i===Hi||i===Fr||i===Or}function Jx(i,t,e,n,s,r){let a=new pr,o=new sh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,C,E,D,k){let R=E.fog,U=D.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||O,V),z=u[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&te("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,rt=q!==void 0?q.length:0,mt=0;U.morphAttributes.position!==void 0&&(mt=1),U.morphAttributes.normal!==void 0&&(mt=2),U.morphAttributes.color!==void 0&&(mt=3);let Lt,K,gt,Rt;if(z){let wt=ui[z];Lt=wt.vertexShader,K=wt.fragmentShader}else{Lt=g.vertexShader,K=g.fragmentShader;let wt=o.getVertexShaderStage(g),re=o.getFragmentShaderStage(g);o.update(g,wt,re),gt=wt.id,Rt=re.id}let Vt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Yt=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,kt=!!g.map,me=!!g.matcap,Te=!!P,se=Te&&P.isPMREMTexture===!0,Ue=!!g.aoMap,xe=!!g.lightMap,Ze=!!g.bumpMap&&g.wireframe===!1,ce=!!g.normalMap,N=!!g.displacementMap,st=!!g.emissiveMap,pt=!!g.metalnessMap,Ct=!!g.roughnessMap,Dt=g.anisotropy>0,F=g.clearcoat>0,Zt=g.diffuseRoughness>0,Ht=g.dispersion>0,$t=g.retroreflectivity>0,lt=g.iridescence>0,ne=g.sheen>0,Nt=g.transmission>0,Ot=Dt&&!!g.anisotropyMap,I=F&&!!g.clearcoatMap,w=F&&!!g.clearcoatNormalMap,X=F&&!!g.clearcoatRoughnessMap,it=Zt&&!!g.diffuseRoughnessMap,tt=lt&&!!g.iridescenceMap,ot=lt&&!!g.iridescenceThicknessMap,dt=ne&&!!g.sheenColorMap,nt=ne&&!!g.sheenRoughnessMap,et=!!g.specularMap,xt=!!g.specularColorMap,At=!!g.specularIntensityMap,L=Nt&&!!g.transmissionMap,J=Nt&&!!g.thicknessMap,at=!!g.gradientMap,ft=!!g.alphaMap,_t=g.alphaTest>0,vt=!!g.alphaHash,Wt=!!g.extensions,ct=li;g.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ie=se?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,zt={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:K,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:Rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&D.instanceColor!==null,instancingMorph:Yt&&D.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:me,envMap:Te,envMapMode:Te&&P.mapping,envMapPMREM:se,envMapMaxLod:se?ie.length-1:null,envMapSize:se?ie[0].width:null,aoMap:Ue,lightMap:xe,bumpMap:Ze,normalMap:ce,displacementMap:N,emissiveMap:st,normalMapObjectSpace:ce&&g.normalMapType===Zu,normalMapTangentSpace:ce&&g.normalMapType===Nc,packedNormalMap:ce&&g.normalMapType===Nc&&Zx(g.normalMap.format),metalnessMap:pt,roughnessMap:Ct,anisotropy:Dt,anisotropyMap:Ot,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Zt,diffuseRoughnessMap:it,dispersion:Ht,retroreflection:$t,iridescence:lt,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:ne,sheenColorMap:dt,sheenRoughnessMap:nt,specularMap:et,specularColorMap:xt,specularIntensityMap:At,transmission:Nt,transmissionMap:L,thicknessMap:J,gradientMap:at,opaque:g.transparent===!1&&g.blending===Vs&&g.alphaToCoverage===!1,alphaMap:ft,alphaTest:_t,alphaHash:vt,combine:g.combine,mapUv:kt&&p(g.map.channel),aoMapUv:Ue&&p(g.aoMap.channel),lightMapUv:xe&&p(g.lightMap.channel),bumpMapUv:Ze&&p(g.bumpMap.channel),normalMapUv:ce&&p(g.normalMap.channel),displacementMapUv:N&&p(g.displacementMap.channel),emissiveMapUv:st&&p(g.emissiveMap.channel),metalnessMapUv:pt&&p(g.metalnessMap.channel),roughnessMapUv:Ct&&p(g.roughnessMap.channel),anisotropyMapUv:Ot&&p(g.anisotropyMap.channel),clearcoatMapUv:I&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(g.sheenRoughnessMap.channel),specularMapUv:et&&p(g.specularMap.channel),specularColorMapUv:xt&&p(g.specularColorMap.channel),specularIntensityMapUv:At&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:J&&p(g.thicknessMap.channel),alphaMapUv:ft&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ce||Dt),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(kt||ft),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&ce===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===we,decodeVideoTextureEmissive:st&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===we,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ie,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)y.push(C),y.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(y,g),d(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function d(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let y=u[g.type],C;if(y){let E=ui[y];C=ld.clone(E.uniforms)}else C=g.uniforms;return C}function T(g,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Yx(i,y,g,s),c.push(C),h.set(y,C)),C}function b(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function _(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:_}}function Kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,v,m,d){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:d},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=a(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=d),t++,M}function l(u,p,x,v,m,d,M){M.reversedDepth===!0&&(m=-m);let T=o(u,p,x,v,m,d);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,p,x,v,m,d){let M=o(u,p,x,v,m,d);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||jx),n.length>1&&n.sort(p||Rd),s.length>1&&s.sort(p||Rd)}function f(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cd,i.set(n,[a])):s>=r.length?(a=new Cd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Gt};break;case"SpotLight":e={position:new $,direction:new $,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new be,a=new be;function o(c){let h=0,f=0,u=0,p=0,x=0,v=0,m=0,d=0,M=0,T=0,b=0,S=0,_=0,g=0,y=0,C=0;c.sort(i_);for(let D=0,k=c.length;D<k;D++){let R=c[D],U=R.color,O=R.intensity,V=R.distance,P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Hi?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*O,f+=U.g*O,u+=U.b*O;else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,q=e.get(R);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=P;let rt=H.getViewportCount();for(let mt=0;mt<rt;mt++)n.sunShadowMatrix[v+mt]=H.getMatrix(mt),n.sunShadowCascade[v+mt]=H._cascadeData[mt];v+=rt,x++}n.sun[p]=z,p++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,q=e.get(R);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=R.shadow.matrix,S++}n.directional[m]=z,m++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(U).multiplyScalar(O),z.distance=V,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[M]=z;let H=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,H.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[M]=H.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=P,g++}M++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(U).multiplyScalar(O),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=z,T++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let H=R.shadow,q=e.get(R);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[d]=q,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=R.shadow.matrix,_++}n.point[d]=z,d++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(O),z.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[b]=z,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==d||E.spotLength!==M||E.rectAreaLength!==T||E.hemiLength!==b||E.numSunShadows!==x||E.numDirectionalShadows!==S||E.numPointShadows!==_||E.numSpotShadows!==g||E.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=d,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=m,E.pointLength=d,E.spotLength=M,E.rectAreaLength=T,E.hemiLength=b,E.numSunShadows=x,E.numDirectionalShadows=S,E.numPointShadows=_,E.numSpotShadows=g,E.numSpotMaps=y,n.version=n_++)}function l(c,h){let f=0,u=0,p=0,x=0,v=0,m=0,d=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let b=c[M];if(b.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),u++}else if(b.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),x++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function Id(i){let t=new s_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Id(i),t.set(s,[o])):r>=a.length?(o=new Id(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],c_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Pd=new be,kr=new $,jc=new $;function h_(i,t,e){let n=new os,s=new le,r=new le,a=new Ce,o=new eo,l=new no,c={},h=e.maxTextureSize,f={[Gi]:Ke,[Ke]:Gi,[Ie]:Ie},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new ge;x.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ee(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let d=this.type;this.render=function(_,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Ru&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let R=d!==this.type;R&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=_.length;U<O;U++){let V=_[U],P=V.shadow;if(P===void 0){te("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let z=P.getFrameExtents();s.multiply(z),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,P.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=H,P.map===null||R===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Gs){if(V.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new En(s.x,s.y,{format:Hi,type:Jn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new Si(s.x,s.y,yn),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=si,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ke,P.map.depthTexture.magFilter=ke}else V.isPointLight?(P.map=new Gr(s.x),P.map.depthTexture=new br(s.x,Zn)):(P.map=new En(s.x,s.y),P.map.depthTexture=new Si(s.x,s.y,Zn)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=si,this.type===Rr?(P.map.depthTexture.compareFunction=H?Fc:Uc,P.map.depthTexture.minFilter=fn,P.map.depthTexture.magFilter=fn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ke,P.map.depthTexture.magFilter=ke);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let q=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,y);let rt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let mt=0;mt<q;mt++){let Lt=P.getCamera(mt);if(V.isPointLight){let K=P.camera,gt=P.matrix,Rt=V.distance||K.far;Rt!==K.far&&(K.far=Rt,K.updateProjectionMatrix()),kr.setFromMatrixPosition(V.matrixWorld),K.position.copy(kr),jc.copy(K.position),jc.add(l_[mt]),K.up.copy(c_[mt]),K.lookAt(jc),K.updateMatrixWorld(),gt.makeTranslation(-kr.x,-kr.y,-kr.z),Pd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Pd,K.coordinateSystem,K.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(P.map),i.clear());let K=P.getViewport(mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(a)}n=P.getFrustum(mt),b(g,y,Lt,V,rt,this.type)}P.isPointLightShadow!==!0&&this.type===Gs&&M(P,y),P.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,D)};function M(_,g){let y=t.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new En(s.x,s.y,{format:Hi,type:Jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(g,null,y,p,v,null)}function T(_,g,y,C){let E=null,D=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)E=D;else if(E=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=E.uuid,R=g.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let O=U[R];O===void 0&&(O=E.clone(),U[R]=O,g.addEventListener("dispose",S)),E=O}if(E.visible=g.visible,E.wireframe=g.wireframe,C===Gs?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=y}return E}function b(_,g,y,C,E,D){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Gs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let U=t.update(_),O=_.material;if(Array.isArray(O)){let V=U.groups;for(let P=0,z=V.length;P<z;P++){let H=V[P],q=O[H.materialIndex];if(q&&q.visible){let rt=T(_,q,C,D);_.onBeforeShadow(i,_,g,y,U,rt,H),i.renderBufferDirect(y,null,U,rt,_,H),_.onAfterShadow(i,_,g,y,U,rt,H)}}}else if(O.visible){let V=T(_,O,C,D);_.onBeforeShadow(i,_,g,y,U,V,null),i.renderBufferDirect(y,null,U,V,_,null),_.onAfterShadow(i,_,g,y,U,V,null)}}let R=_.children;for(let U=0,O=R.length;U<O;U++)b(R[U],g,y,C,E,D)}function S(_){_.target.removeEventListener("dispose",S);for(let y in c){let C=c[y],E=_.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function u_(i,t){function e(){let L=!1,J=new Ce,at=null,ft=new Ce(0,0,0,0);return{setMask:function(_t){at!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),at=_t)},setLocked:function(_t){L=_t},setClear:function(_t,vt,Wt,ct,ie){ie===!0&&(_t*=ct,vt*=ct,Wt*=ct),J.set(_t,vt,Wt,ct),ft.equals(J)===!1&&(i.clearColor(_t,vt,Wt,ct),ft.copy(J))},reset:function(){L=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,at=null,ft=null,_t=null;return{setReversed:function(vt){if(J!==vt){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),J=vt;let ct=_t;_t=null,this.setClear(ct)}},getReversed:function(){return J},setTest:function(vt){vt?bt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(vt){at!==vt&&!L&&(i.depthMask(vt),at=vt)},setFunc:function(vt){if(J&&(vt=ad[vt]),ft!==vt){switch(vt){case Ba:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=vt}},setLocked:function(vt){L=vt},setClear:function(vt){_t!==vt&&(_t=vt,J&&(vt=1-vt),i.clearDepth(vt))},reset:function(){L=!1,at=null,ft=null,_t=null,J=!1}}}function s(){let L=!1,J=null,at=null,ft=null,_t=null,vt=null,Wt=null,ct=null,ie=null;return{setTest:function(zt){L||(zt?bt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(zt){J!==zt&&!L&&(i.stencilMask(zt),J=zt)},setFunc:function(zt,wt,re){(at!==zt||ft!==wt||_t!==re)&&(i.stencilFunc(zt,wt,re),at=zt,ft=wt,_t=re)},setOp:function(zt,wt,re){(vt!==zt||Wt!==wt||ct!==re)&&(i.stencilOp(zt,wt,re),vt=zt,Wt=wt,ct=re)},setLocked:function(zt){L=zt},setClear:function(zt){ie!==zt&&(i.clearStencil(zt),ie=zt)},reset:function(){L=!1,J=null,at=null,ft=null,_t=null,vt=null,Wt=null,ct=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,x=[],v=null,m=!1,d=null,M=null,T=null,b=null,S=null,_=null,g=null,y=new Gt(0,0,0),C=0,E=!1,D=null,k=null,R=null,U=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),P=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),P=z>=2);let q=null,rt={},mt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),K=new Ce().fromArray(mt),gt=new Ce().fromArray(Lt);function Rt(L,J,at,ft){let _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(L,vt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<at;Wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(J+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}let Vt={};Vt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Ns),ce(!1),N(fc),bt(i.CULL_FACE),xe(cs);function bt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Yt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pe(L,J){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[L]===J?!1:(i.bindFramebuffer(L,J),u[L]=J,!0)}function kt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function me(L,J){let at=x,ft=!1;if(L){at=p.get(J),at===void 0&&(at=[],p.set(J,at));let _t=L.textures;if(at.length!==_t.length||at[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Wt=_t.length;vt<Wt;vt++)at[vt]=i.COLOR_ATTACHMENT0+vt;at.length=_t.length,ft=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ft=!0);ft&&i.drawBuffers(at)}function Te(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let se={[hs]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};se[Pu]=i.MIN,se[Lu]=i.MAX;let Ue={[Du]:i.ZERO,[_o]:i.ONE,[Nu]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(L,J,at,ft,_t,vt,Wt,ct,ie,zt){if(L===cs){m===!0&&(Yt(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),L!==xo){if(L!==d||zt!==E){if((M!==hs||S!==hs)&&(i.blendEquation(i.FUNC_ADD),M=hs,S=hs),zt)switch(L){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",L);break}else switch(L){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",L);break}T=null,b=null,_=null,g=null,y.set(0,0,0),C=0,d=L,E=zt}return}_t=_t||J,vt=vt||at,Wt=Wt||ft,(J!==M||_t!==S)&&(i.blendEquationSeparate(se[J],se[_t]),M=J,S=_t),(at!==T||ft!==b||vt!==_||Wt!==g)&&(i.blendFuncSeparate(Ue[at],Ue[ft],Ue[vt],Ue[Wt]),T=at,b=ft,_=vt,g=Wt),(ct.equals(y)===!1||ie!==C)&&(i.blendColor(ct.r,ct.g,ct.b,ie),y.copy(ct),C=ie),d=L,E=!1}function Ze(L,J){L.side===Ie?Yt(i.CULL_FACE):bt(i.CULL_FACE);let at=L.side===Ke;J&&(at=!at),ce(at),L.blending===Vs&&L.transparent===!1?xe(cs):xe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;o.setTest(ft),ft&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function N(L){L!==Au?(bt(i.CULL_FACE),L!==k&&(L===fc?i.cullFace(i.BACK):L===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),k=L}function st(L){L!==R&&(P&&i.lineWidth(L),R=L)}function pt(L,J,at){L?(bt(i.POLYGON_OFFSET_FILL),(U!==J||O!==at)&&(U=J,O=at,a.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):Yt(i.POLYGON_OFFSET_FILL)}function Ct(L){L?bt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Dt(L){L===void 0&&(L=i.TEXTURE0+V-1),q!==L&&(i.activeTexture(L),q=L)}function F(L,J,at){at===void 0&&(q===null?at=i.TEXTURE0+V-1:at=q);let ft=rt[at];ft===void 0&&(ft={type:void 0,texture:void 0},rt[at]=ft),(ft.type!==L||ft.texture!==J)&&(q!==at&&(i.activeTexture(at),q=at),i.bindTexture(L,J||Vt[L]),ft.type=L,ft.texture=J)}function Zt(){let L=rt[q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function lt(){try{i.texSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function ne(){try{i.texSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function I(){try{i.texStorage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function X(){try{i.texImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function tt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ot(L,J){f[L]!==J&&(i.pixelStorei(L,J),f[L]=J)}function dt(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function nt(L){gt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),gt.copy(L))}function et(L,J){let at=c.get(J);at===void 0&&(at=new WeakMap,c.set(J,at));let ft=at.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,ft,ft),at.set(L,ft))}function xt(L,J,at){let _t=c.get(J).get(L);l[_t]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,at),l[_t]=at)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,rt={},u={},l={},p=new WeakMap,x=[],v=null,m=!1,d=null,M=null,T=null,b=null,S=null,_=null,g=null,y=new Gt(0,0,0),C=0,E=!1,D=null,k=null,R=null,U=null,O=null,K.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Yt,bindFramebuffer:Pe,getBoundFramebuffer:kt,drawBuffers:me,useProgram:Te,setBlending:xe,setMaterial:Ze,setFlipSided:ce,setCullFace:N,setLineWidth:st,setPolygonOffset:pt,setScissorTest:Ct,activeTexture:Dt,bindTexture:F,unbindTexture:Zt,compressedTexImage2D:Ht,compressedTexImage3D:$t,texImage2D:X,texImage3D:it,pixelStorei:ot,getParameter:tt,updateUBOMapping:et,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:w,texSubImage2D:lt,texSubImage3D:ne,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ot,scissor:dt,viewport:nt,reset:At}}function d_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,f=new Set,u,p=new WeakMap,x=new Set,v=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,w){return m?new OffscreenCanvas(I,w):dr("canvas")}function M(I,w,X){let it=1,tt=Ot(I);if((tt.width>X||tt.height>X)&&(it=X/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(it*tt.width),dt=Math.floor(it*tt.height);u===void 0&&(u=d(ot,dt));let nt=w?d(ot,dt):u;return nt.width=ot,nt.height=dt,nt.getContext("2d").drawImage(I,0,0,ot,dt),te("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+dt+")."),nt}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function T(I){return I.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,w,X,it,tt,ot=!1){if(I!==null){if(i[I]!==void 0)return i[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=w;if(w===i.RED&&(X===i.FLOAT&&(nt=i.R32F),X===i.HALF_FLOAT&&(nt=i.R16F),X===i.UNSIGNED_BYTE&&(nt=i.R8),X===i.UNSIGNED_SHORT&&dt&&(nt=dt.R16_EXT),X===i.SHORT&&dt&&(nt=dt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.R8UI),X===i.UNSIGNED_SHORT&&(nt=i.R16UI),X===i.UNSIGNED_INT&&(nt=i.R32UI),X===i.BYTE&&(nt=i.R8I),X===i.SHORT&&(nt=i.R16I),X===i.INT&&(nt=i.R32I)),w===i.RG&&(X===i.FLOAT&&(nt=i.RG32F),X===i.HALF_FLOAT&&(nt=i.RG16F),X===i.UNSIGNED_BYTE&&(nt=i.RG8),X===i.UNSIGNED_SHORT&&dt&&(nt=dt.RG16_EXT),X===i.SHORT&&dt&&(nt=dt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RG8UI),X===i.UNSIGNED_SHORT&&(nt=i.RG16UI),X===i.UNSIGNED_INT&&(nt=i.RG32UI),X===i.BYTE&&(nt=i.RG8I),X===i.SHORT&&(nt=i.RG16I),X===i.INT&&(nt=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),X===i.UNSIGNED_INT&&(nt=i.RGB32UI),X===i.BYTE&&(nt=i.RGB8I),X===i.SHORT&&(nt=i.RGB16I),X===i.INT&&(nt=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),X===i.UNSIGNED_INT&&(nt=i.RGBA32UI),X===i.BYTE&&(nt=i.RGBA8I),X===i.SHORT&&(nt=i.RGBA16I),X===i.INT&&(nt=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&dt&&(nt=dt.RGB16_EXT),X===i.SHORT&&dt&&(nt=dt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),w===i.RGBA){let et=ot?hr:fe.getTransfer(tt);X===i.FLOAT&&(nt=i.RGBA32F),X===i.HALF_FLOAT&&(nt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(nt=et===we?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&dt&&(nt=dt.RGBA16_EXT),X===i.SHORT&&dt&&(nt=dt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(I,w){let X;return I?w===null||w===Zn||w===ds?X=i.DEPTH24_STENCIL8:w===yn?X=i.DEPTH32F_STENCIL8:w===Hs&&(X=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zn||w===ds?X=i.DEPTH_COMPONENT24:w===yn?X=i.DEPTH_COMPONENT32F:w===Hs&&(X=i.DEPTH_COMPONENT16),X}function y(I,w){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==ke&&I.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);n.get(I).__ref=w,x.add(w),v.register(I,w,w)}function E(I){let w=n.get(I).__ref;w!==void 0&&(x.delete(w),v.unregister(w))}function D(I){R(I.target)}function k(I){U(I.target)}function R(I){I.removeEventListener("dispose",D),E(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function U(I){I.removeEventListener("dispose",k),E(I),z(I)}function O(){for(let I of x){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):R(w))}x.clear(),f.clear()}function V(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,it=p.get(X);if(it){let tt=it[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&P(I),Object.keys(it).length===0&&p.delete(X)}n.remove(I)}function P(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let X=I.source,it=p.get(X);delete it[w.__cacheKey],a.memory.textures--}function z(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&R(X),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let ot=0;ot<w.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=I.textures;for(let tt=0,ot=it.length;tt<ot;tt++){let dt=n.get(it[tt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(it[tt])}n.remove(I)}let H=0;function q(){H=0}function rt(){return H}function mt(I){H=I}function Lt(){let I=H;return I>=s.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function K(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function gt(I,w){let X=n.get(I);if(I.isVideoTexture&&ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let it=I.image;if(it===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function Rt(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){xe(X,I,w);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function Vt(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){xe(X,I,w);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function bt(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Ze(X,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Yt={[Xa]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Pe={[ke]:i.NEAREST,[vo]:i.NEAREST_MIPMAP_NEAREST,[Ec]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Yu]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},kt={[Ku]:i.NEVER,[Oc]:i.ALWAYS,[ju]:i.LESS,[Uc]:i.LEQUAL,[Qu]:i.EQUAL,[Fc]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function me(I,w){let X=w.magFilter,it=w.minFilter;if(w.type===yn&&w.format!==si&&w.format!==ci&&t.has("OES_texture_float_linear")===!1&&((X!==ke||it!==ke&&it!==vo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=ke,it=it!==ke&&it!==fn&&w.mipmaps.length>0?vo:ke),i.texParameteri(I,i.TEXTURE_WRAP_S,Yt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Yt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Yt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Pe[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Pe[it]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,kt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ke||w.minFilter!==Ec&&w.minFilter!==us||w.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Te(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",D),C(w));let it=w.source,tt=p.get(it);tt===void 0&&(tt={},p.set(it,tt));let ot=K(w);if(ot!==I.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),tt[ot].usedTimes++;let dt=tt[I.__cacheKey];dt!==void 0&&(tt[I.__cacheKey].usedTimes--,dt.usedTimes===0&&P(w)),I.__cacheKey=ot,I.__webglTexture=tt[ot].texture}return X}function se(I,w,X){return Math.floor(Math.floor(I/X)/w)}function Ue(I,w,X,it){let ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,it,w.data);else{ot.sort((At,L)=>At.start-L.start);let dt=0;for(let At=1;At<ot.length;At++){let L=ot[dt],J=ot[At],at=L.start+L.count,ft=se(J.start,w.width,4),_t=se(L.start,w.width,4);J.start<=at+1&&ft===_t&&se(J.start+J.count-1,w.width,4)===ft?L.count=Math.max(L.count,J.start+J.count-L.start):(++dt,ot[dt]=J)}ot.length=dt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let At=0,L=ot.length;At<L;At++){let J=ot[At],at=Math.floor(J.start/4),ft=Math.ceil(J.count/4),_t=at%w.width,vt=Math.floor(at/w.width),Wt=ft,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,_t,vt,Wt,ct,X,it,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function xe(I,w,X){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let tt=Te(I,w),ot=w.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+X);let dt=n.get(ot);if(ot.version!==dt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ct=fe.getPrimaries(fe.workingColorSpace),ie=w.colorSpace===Ai?null:fe.getPrimaries(w.colorSpace),zt=w.colorSpace===Ai||ct===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let et=M(w.image,!1,s.maxTextureSize);et=Nt(w,et);let xt=r.convert(w.format,w.colorSpace),At=r.convert(w.type),L=_(w.internalFormat,xt,At,w.normalized,w.colorSpace,w.isVideoTexture);me(it,w);let J,at=w.mipmaps,ft=w.isVideoTexture!==!0,_t=dt.__version===void 0||tt===!0,vt=ot.dataReady,Wt=y(w,et);if(w.isDepthTexture)L=g(w.format===ci,w.type),_t&&(ft?e.texStorage2D(i.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,xt,At,null));else if(w.isDataTexture)if(at.length>0){ft&&_t&&e.texStorage2D(i.TEXTURE_2D,Wt,L,at[0].width,at[0].height);for(let ct=0,ie=at.length;ct<ie;ct++)J=at[ct],ft?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,xt,At,J.data):e.texImage2D(i.TEXTURE_2D,ct,L,J.width,J.height,0,xt,At,J.data);w.generateMipmaps=!1}else ft?(_t&&e.texStorage2D(i.TEXTURE_2D,Wt,L,et.width,et.height),vt&&Ue(w,et,xt,At)):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,xt,At,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,L,at[0].width,at[0].height,et.depth);for(let ct=0,ie=at.length;ct<ie;ct++)if(J=at[ct],w.format!==Kn)if(xt!==null)if(ft){if(vt)if(w.layerUpdates.size>0){let zt=Xc(J.width,J.height,w.format,w.type);for(let wt of w.layerUpdates){let re=J.data.subarray(wt*zt/J.data.BYTES_PER_ELEMENT,(wt+1)*zt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,wt,J.width,J.height,1,xt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,et.depth,xt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,L,J.width,J.height,et.depth,0,J.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,et.depth,xt,At,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,L,J.width,J.height,et.depth,0,xt,At,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&_t&&e.texStorage2D(i.TEXTURE_2D,Wt,L,at[0].width,at[0].height);for(let ct=0,ie=at.length;ct<ie;ct++)J=at[ct],w.format!==Kn?xt!==null?ft?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,xt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,L,J.width,J.height,0,J.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,xt,At,J.data):e.texImage2D(i.TEXTURE_2D,ct,L,J.width,J.height,0,xt,At,J.data)}else if(w.isDataArrayTexture)if(ft){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,L,et.width,et.height,et.depth),vt)if(w.layerUpdates.size>0){let ct=Xc(et.width,et.height,w.format,w.type);for(let ie of w.layerUpdates){let zt=et.data.subarray(ie*ct/et.data.BYTES_PER_ELEMENT,(ie+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,et.width,et.height,1,xt,At,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,At,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,xt,At,et.data);else if(w.isData3DTexture)ft?(_t&&e.texStorage3D(i.TEXTURE_3D,Wt,L,et.width,et.height,et.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,At,et.data)):e.texImage3D(i.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,xt,At,et.data);else if(w.isFramebufferTexture){if(_t)if(ft)e.texStorage2D(i.TEXTURE_2D,Wt,L,et.width,et.height);else{let ct=et.width,ie=et.height;for(let zt=0;zt<Wt;zt++)e.texImage2D(i.TEXTURE_2D,zt,L,ct,ie,0,xt,At,null),ct>>=1,ie>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),f.add(w),ct.onpaint=re=>{let qe=re.changedElements;for(let zn of f)qe.includes(zn.image)&&(zn.needsUpdate=!0)},ct.requestPaint();return}let ie;try{ie=ct.getElementImageDefaultSize(et)}catch(re){if(re.name!=="InvalidStateError")throw re;ct.requestPaint();return}let zt=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(zt===0||wt===0)return;(_t||I.__width!==zt||I.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=zt,I.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:zt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ft&&_t){let ct=Ot(at[0]);e.texStorage2D(i.TEXTURE_2D,Wt,L,ct.width,ct.height)}for(let ct=0,ie=at.length;ct<ie;ct++)J=at[ct],ft?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt,At,J):e.texImage2D(i.TEXTURE_2D,ct,L,xt,At,J);w.generateMipmaps=!1}else if(ft){if(_t){let ct=Ot(et);e.texStorage2D(i.TEXTURE_2D,Wt,L,ct.width,ct.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,At,et)}else e.texImage2D(i.TEXTURE_2D,0,L,xt,At,et);T(w)&&w.mipmapsAutoUpdate===!0&&b(it),dt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ze(I,w,X){if(w.image.length!==6)return;let it=Te(I,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let ot=n.get(tt);if(tt.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+X);let dt=fe.getPrimaries(fe.workingColorSpace),nt=w.colorSpace===Ai?null:fe.getPrimaries(w.colorSpace),et=w.colorSpace===Ai||dt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,At=w.image[0]&&w.image[0].isDataTexture,L=[];for(let wt=0;wt<6;wt++)!xt&&!At?L[wt]=M(w.image[wt],!0,s.maxCubemapSize):L[wt]=At?w.image[wt].image:w.image[wt],L[wt]=Nt(w,L[wt]);let J=L[0],at=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),_t=_(w.internalFormat,at,ft,w.normalized,w.colorSpace),vt=w.isVideoTexture!==!0,Wt=ot.__version===void 0||it===!0,ct=tt.dataReady,ie=y(w,J);me(i.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(_t=g(w.format===ci,w.type),Wt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,J.width,J.height,0,at,ft,null)}else if(xt){vt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,_t,J.width,J.height);for(let wt=0;wt<6;wt++){zt=L[wt].mipmaps;for(let re=0;re<zt.length;re++){let qe=zt[re];w.format!==Kn?at!==null?vt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,qe.width,qe.height,at,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,_t,qe.width,qe.height,0,qe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,qe.width,qe.height,at,ft,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,_t,qe.width,qe.height,0,at,ft,qe.data)}}}else{if(zt=w.mipmaps,vt&&Wt){zt.length>0&&ie++;let wt=Ot(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(At){vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,L[wt].width,L[wt].height,at,ft,L[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,L[wt].width,L[wt].height,0,at,ft,L[wt].data);for(let re=0;re<zt.length;re++){let zn=zt[re].image[wt].image;vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,zn.width,zn.height,at,ft,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,_t,zn.width,zn.height,0,at,ft,zn.data)}}else{vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at,ft,L[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,at,ft,L[wt]);for(let re=0;re<zt.length;re++){let qe=zt[re];vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,at,ft,qe.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,_t,at,ft,qe.image[wt])}}}T(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ot.__version=tt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ce(I,w,X,it,tt,ot){let dt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),et=_(X.internalFormat,dt,nt,X.normalized,X.colorSpace),xt=n.get(w),At=n.get(X);if(At.__renderTarget=w,!xt.__hasExternalTextures){let L=Math.max(1,w.width>>ot),J=Math.max(1,w.height>>ot);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,et,L,J,w.depth,0,dt,nt,null):e.texImage2D(tt,ot,et,L,J,0,dt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,At.__webglTexture,0,$t(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,At.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function N(I,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let it=w.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ot=g(w.stencilBuffer,tt),dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(w),ot,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,I)}else{let it=w.textures;for(let tt=0;tt<it.length;tt++){let ot=it[tt],dt=r.convert(ot.format,ot.colorSpace),nt=r.convert(ot.type),et=_(ot.internalFormat,dt,nt,ot.normalized,ot.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(w),et,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(w),et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(I,w,X){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(w.depthTexture);tt.__renderTarget=w;let ot=it?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),it?bt(w.depthTexture,0):gt(w.depthTexture,0);let dt=tt.__webglTexture,nt=$t(w),et=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,xt=w.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===si)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,et,dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,et,dt,0);else if(w.depthTexture.format===ci)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,et,dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,et,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=it}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let it=0;it<6;it++)st(w.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?st(w.__webglFramebuffer[0],I,0):st(w.__webglFramebuffer,I,0);else if(X){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),N(w.__webglDepthbuffer[it],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ot)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),N(w.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(I,w,X){let it=n.get(I);w!==void 0&&ce(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&pt(I)}function Dt(I){let w=I.texture,X=n.get(I),it=n.get(w);I.addEventListener("dispose",k),C(I);let tt=I.textures,ot=I.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,a.memory.textures++),ot){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let et=0;et<w.mipmaps.length;et++)X.__webglFramebuffer[nt][et]=i.createFramebuffer()}else X.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)X.__webglFramebuffer[nt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(dt)for(let nt=0,et=tt.length;nt<et;nt++){let xt=n.get(tt[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<tt.length;nt++){let et=tt[nt];X.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let xt=r.convert(et.format,et.colorSpace),At=r.convert(et.type),L=_(et.internalFormat,xt,At,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),J=$t(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),N(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),me(i.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)ce(X.__webglFramebuffer[nt][et],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,et);else ce(X.__webglFramebuffer[nt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let nt=0,et=tt.length;nt<et;nt++){let xt=tt[nt],At=n.get(xt),L=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),me(L,xt),ce(X.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+nt,L,0),T(xt)&&b(L)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,it.__webglTexture),me(nt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)ce(X.__webglFramebuffer[et],I,w,i.COLOR_ATTACHMENT0,nt,et);else ce(X.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,nt,0);T(w)?b(nt):w.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&pt(I)}function F(I){let w=I.textures;for(let X=0,it=w.length;X<it;X++){let tt=w[X];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let ot=S(I),dt=n.get(tt).__webglTexture;e.bindTexture(ot,dt),b(ot),e.unbindTexture()}}}let Zt=[];function Ht(I){if(I.samples>0){if(lt(I)===!1){let w=I.textures,X=I.width,it=I.height,tt=i.COLOR_BUFFER_BIT,ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(I),nt=w.length>1;if(nt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);let At=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,X,it,0,0,X,it,tt,i.NEAREST),l===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Zt.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);let At=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function $t(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ne(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Nt(I,w){let X=I.colorSpace,it=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==is&&X!==Ai&&(fe.getTransfer(X)===we?(it!==Kn||tt!==In)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",X)),w}function Ot(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=q,this.getTextureUnits=rt,this.setTextureUnits=mt,this.setTexture2D=gt,this.setTexture2DArray=Rt,this.setTexture3D=Vt,this.setTextureCube=bt,this.rebindTextures=Ct,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=lt,this.dispose=O}function f_(i,t){function e(n,s=Ai){let r,a=fe.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===Kn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===wo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Ro||n===Co||n===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fr||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Lo)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===Or||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new ah,d={},M=e.getContextAttributes(),T=null,b=null,S=[],_=[],g=new le,y=null,C=null,E=new cn;E.viewport=new Ce;let D=new cn;D.viewport=new Ce;let k=[E,D],R=new mo,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=S[K];return gt===void 0&&(gt=new Os,S[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=S[K];return gt===void 0&&(gt=new Os,S[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=S[K];return gt===void 0&&(gt=new Os,S[K]=gt),gt.getHandSpace()};function V(K){let gt=_.indexOf(K.inputSource);if(gt===-1)return;let Rt=S[gt];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,c||a),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",z);for(let K=0;K<S.length;K++){let gt=_[K];gt!==null&&(_[K]=null,S[K].disconnect(gt))}U=null,O=null,m.reset();for(let K in d)delete d[K];if(t.setRenderTarget(T),p=null,u=null,f=null,s=null,b=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Vt=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?ci:si,Vt=M.stencil?ds:Zn);let Yt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new En(u.textureWidth,u.textureHeight,{format:Kn,type:In,depthTexture:new Si(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new En(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(K){for(let gt=0;gt<K.removed.length;gt++){let Rt=K.removed[gt],Vt=_.indexOf(Rt);Vt>=0&&(_[Vt]=null,S[Vt].disconnect(Rt))}for(let gt=0;gt<K.added.length;gt++){let Rt=K.added[gt],Vt=_.indexOf(Rt);if(Vt===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=_.length){_.push(Rt),Vt=Yt;break}else if(_[Yt]===null){_[Yt]=Rt,Vt=Yt;break}if(Vt===-1)break}let bt=S[Vt];bt&&bt.connect(Rt)}}function H(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,Rt=K.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),R.near=D.near=E.near=gt,R.far=D.far=E.far=Rt,(U!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,O=R.far),R.layers.mask=K.layers.mask|6,E.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;let Vt=K.parent,bt=R.cameras;H(R,Vt);for(let Yt=0;Yt<bt.length;Yt++)H(bt[Yt],Vt);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),q(K,R,Vt)};function q(K,gt,Rt){Rt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$a*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(K){return d[K]};let rt=null;function mt(K,gt){if(h=gt.getViewerPose(c||a),x=gt,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Vt=!1;Rt.length!==R.cameras.length&&(R.cameras.length=0,Vt=!0);for(let kt=0;kt<Rt.length;kt++){let me=Rt[kt],Te=null;if(p!==null)Te=p.getViewport(me);else{let Ue=f.getViewSubImage(u,me);Te=Ue.viewport,kt===0&&(t.setRenderTargetTextures(b,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(b))}let se=k[kt];se===void 0&&(se=new cn,se.layers.enable(kt),se.viewport=new Ce,k[kt]=se),se.matrix.fromArray(me.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(me.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Te.x,Te.y,Te.width,Te.height),kt===0&&(R.matrix.copy(se.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Vt===!0&&R.cameras.push(se)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let kt=f.getDepthInformation(Rt[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<Rt.length;kt++){let me=Rt[kt].camera;if(me){let Te=d[me];Te||(Te=new Sr,d[me]=Te);let se=f.getCameraImage(me);Te.sourceTexture=se}}}}for(let Rt=0;Rt<S.length;Rt++){let Vt=_[Rt],bt=S[Rt];Vt!==null&&bt!==void 0&&bt.update(Vt,gt,c||a)}rt&&rt(K,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),x=null}let Lt=new Ld;Lt.setAnimationLoop(mt),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}},g_=new be,Vd=new ee;Vd.set(-1,0,0,0,1,0,0,0,1);function x_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Vc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,T,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ke&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ke&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),T=M.envMap,b=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,t,e,n){let s={},r={};function a(M,T){let b=T.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,T){let b=s[M.id];b===void 0&&(x(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(M,S);let _=t.render.frame;r[M.id]!==_&&(c(M),r[M.id]=_)}function l(M){let T=i.createBuffer(),b=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],b=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,g=b.length;_<g;_++){let y=b[_];if(Array.isArray(y))for(let C=0,E=y.length;C<E;C++)h(y[C],_,C,S);else h(y,_,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,b,S){if(u(M,T,b,S)===!0){let _=M.__offset,g=M.value;if(Array.isArray(g)){let y=0;for(let C=0;C<g.length;C++){let E=g[C],D=v(E,!0);f(E,M.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function f(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function u(M,T,b,S){let _=M.value,g=T+"_"+b;if(Array.isArray(_)){S[g]===void 0&&(S[g]=[]);let y=S[g],C=!1;for(let E=0;E<_.length;E++)p(_[E],y,E)===!0&&(C=!0);return C}return p(_,S,g)}function p(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let S=T[b];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function x(M){let T=M.uniforms,b=0,S=16;for(let g=0,y=T.length;g<y;g++){let C=Array.isArray(T[g])?T[g]:[T[g]];for(let E=0,D=C.length;E<D;E++){let k=C[E],R=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(T[g])||Array.isArray(k.value),O=b;for(let P=0,z=R.length;P<z;P++){let H=R[P],q=v(H,U),rt=b%S,mt=rt%q.boundary,Lt=rt+mt;b+=mt,Lt!==0&&S-Lt<q.storage&&(b+=S-Lt),P===0&&(O=b),b+=q.storage}let V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((b-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}let _=b%S;return _>0&&(b+=S-_),M.__size=b,M.__cache={},this}function v(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):te("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function y_(){return hi===null&&(hi=new _r(v_,16,16,Hi,Jn),hi.name="DFG_LUT",hi.minFilter=fn,hi.magFilter=fn,hi.wrapS=ni,hi.wrapT=ni,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var cl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=In}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=p,m=new Set([Ao,To,wo]),d=new Set([In,Zn,Hs,ds,Mo,bo]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,_=null,g=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,k=null,R=null,U=null,O=null;this._outputColorSpace=Tn;let V=0,P=0,z=null,H=-1,q=null,rt=new Ce,mt=new Ce,Lt=null,K=new Gt(0),gt=0,Rt=e.width,Vt=e.height,bt=1,Yt=null,Pe=null,kt=new Ce(0,0,Rt,Vt),me=new Ce(0,0,Rt,Vt),Te=!1,se=new os,Ue=new ja,xe=!1,Ze=!1,ce=new be,N=new $,st=new Ce,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Dt(){return z===null?bt:1}let F=n;function Zt(A,G){return e.getContext(A,G)}let Ht,$t,lt,ne,Nt,Ot,I,w,X,it,tt,ot,dt,nt,et,xt,At,L,J,at,ft,_t,vt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let G="webgl2";if(F=Zt(G,A),F===null)throw Zt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),jt("WebGLRenderer: "+A.message),A}function Wt(){Ht=new Pg(F),Ht.init(),ft=new f_(F,Ht),$t=new yg(F,Ht,t,ft),lt=new u_(F,Ht),$t.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),R=F.createFramebuffer(),U=F.createFramebuffer(),O=F.createFramebuffer(),ne=new Ng(F),Nt=new Kx,Ot=new d_(F,Ht,lt,Nt,$t,ft,ne),I=new Ig(E),w=new Dp(F),_t=new _g(F,w),X=new Lg(F,w,ne,_t),it=new Fg(F,X,w,_t,ne),L=new Ug(F,$t,Ot),et=new Mg(Nt),tt=new Jx(E,I,Ht,$t,_t,et),ot=new x_(E,Nt),dt=new Qx,nt=new r_(Ht),At=new xg(E,I,lt,it,x,l),xt=new h_(E,it,$t),vt=new __(F,ne,$t,lt),J=new vg(F,Ht,ne),at=new Dg(F,Ht,ne),ne.programs=tt.programs,E.capabilities=$t,E.extensions=Ht,E.properties=Nt,E.renderLists=dt,E.shadowMap=xt,E.state=lt,E.info=ne}v!==In&&(C=new Bg(v,e.width,e.height,o,s,r));let ct=new oh(E,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Rt,Vt,!1))},this.getSize=function(A){return A.set(Rt,Vt)},this.setSize=function(A,G,j=!0){if(ct.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,Vt=G,e.width=Math.floor(A*bt),e.height=Math.floor(G*bt),j===!0&&(e.style.width=A+"px",e.style.height=G+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Rt*bt,Vt*bt).floor()},this.setDrawingBufferSize=function(A,G,j){Rt=A,Vt=G,bt=j,e.width=Math.floor(A*j),e.height=Math.floor(G*j),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v===In){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,G,j,Y){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,G,j,Y),lt.viewport(rt.copy(kt).multiplyScalar(Dt()).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,G,j,Y){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,G,j,Y),lt.scissor(mt.copy(me).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){lt.setScissorTest(Te=A)},this.setOpaqueSort=function(A){Yt=A},this.setTransparentSort=function(A){Pe=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,j=!0){let Y=0;if(A){let Z=!1;if(z!==null){let yt=z.texture.format;Z=m.has(yt)}if(Z){let yt=z.texture.type,Ut=d.has(yt),Mt=At.getClearColor(),Et=At.getClearAlpha(),qt=Mt.r,Qt=Mt.g,de=Mt.b;Ut?(M[0]=qt,M[1]=Qt,M[2]=de,M[3]=Et,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=qt,T[1]=Qt,T[2]=de,T[3]=Et,F.clearBufferiv(F.COLOR,0,T))}else Y|=F.COLOR_BUFFER_BIT}G&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),C!==null&&C.dispose(),At.dispose(),dt.dispose(),nt.dispose(),Ot.dispose(),Nt.dispose(),I.dispose(),it.dispose(),X.dispose(),_t.dispose(),vt.dispose(),tt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Nh),ct.removeEventListener("sessionend",Uh),Zi.stop()};function ie(A){A.preventDefault(),zc("WebGLRenderer: Context Lost."),D=!0}function zt(){zc("WebGLRenderer: Context Restored."),D=!1;let A=ne.autoReset,G=xt.enabled,j=xt.autoUpdate,Y=xt.needsUpdate,Z=xt.type;Wt(),ne.autoReset=A,xt.enabled=G,xt.autoUpdate=j,xt.needsUpdate=Y,xt.type=Z}function wt(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let G=A.target;G.removeEventListener("dispose",re),qe(G)}function qe(A){zn(A),Nt.remove(A)}function zn(A){let G=Nt.get(A).programs;G!==void 0&&(G.forEach(function(j){tt.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,Y,Z,yt){G===null&&(G=pt);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Mt=Cf(A,G,j,Y,Z);lt.setMaterial(Y,Ut);let Et=j.index,qt=1;if(Y.wireframe===!0){if(Et=X.getWireframeAttribute(j),Et===void 0)return;qt=2}let Qt=j.drawRange,de=j.attributes.position,Bt=Qt.start*qt,he=(Qt.start+Qt.count)*qt;yt!==null&&(Bt=Math.max(Bt,yt.start*qt),he=Math.min(he,(yt.start+yt.count)*qt)),Et!==null?(Bt=Math.max(Bt,0),he=Math.min(he,Et.count)):de!=null&&(Bt=Math.max(Bt,0),he=Math.min(he,de.count));let Ve=he-Bt;if(Ve<0||Ve===1/0)return;_t.setup(Z,Y,Mt,j,Et);let Re,Ae=J;if(Et!==null&&(Re=w.get(Et),Ae=at,Ae.setIndex(Re)),Z.isMesh)Y.wireframe===!0?(lt.setLineWidth(Y.wireframeLinewidth*Dt()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(Z.isLine){let sn=Y.linewidth;sn===void 0&&(sn=1),lt.setLineWidth(sn*Dt()),Z.isLineSegments?Ae.setMode(F.LINES):Z.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else Z.isPoints?Ae.setMode(F.POINTS):Z.isSprite&&Ae.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let sn=Z._multiDrawStarts,Ft=Z._multiDrawCounts,dn=Z._multiDrawCount,Se=Et?w.get(Et).bytesPerElement:1,Ji=Nt.get(Y).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)Ji.setValue(F,"_gl_DrawID",rn),Ae.render(sn[rn]/Se,Ft[rn])}else if(Z.isInstancedMesh)Ae.renderInstances(Bt,Ve,Z.count);else if(j.isInstancedBufferGeometry){let sn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,sn);Ae.renderInstances(Bt,Ve,Ft)}else Ae.render(Bt,Ve)};function Dh(A,G,j,Y){k!==null&&A.isNodeMaterial&&k.setObject(Y,A),xe===!0&&et.setState(A,j,!1),A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,er(A,G,Y),A.side=Gi,A.needsUpdate=!0,er(A,G,Y),A.side=Ie):er(A,G,Y)}this.compile=function(A,G,j=null){j===null&&(j=A),k!==null&&k.renderStart(A,G,j),_=nt.get(j),_.init(G),y.push(_),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),k!==null&&k.updateLights(_.state.lightsArray),Ze=this.localClippingEnabled,xe=et.init(this.clippingPlanes,Ze),xe===!0&&et.setGlobalState(this.clippingPlanes,G),k!==null&&xt.render(_.state.shadowsArray,j,G);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let yt=Z.material;if(yt)if(Array.isArray(yt))for(let Ut=0;Ut<yt.length;Ut++){let Mt=yt[Ut];Dh(Mt,j,G,Z),Y.add(Mt)}else Dh(yt,j,G,Z),Y.add(yt)}),_=y.pop(),k!==null&&k.renderEnd(),Y},this.compileAsync=function(A,G,j=null){let Y=this.compile(A,G,j);return new Promise(Z=>{function yt(){if(Y.forEach(function(Ut){let Et=Nt.get(Ut).currentProgram;(Et===void 0||Et.isReady())&&Y.delete(Ut)}),Y.size===0){Z(A);return}setTimeout(yt,10)}Ht.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Al=null;function Ef(A){Al&&Al(A)}function Nh(){Zi.stop()}function Uh(){Zi.start()}let Zi=new Ld;Zi.setAnimationLoop(Ef),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(A){Al=A,ct.setAnimationLoop(A),A===null?Zi.stop():Zi.start()},ct.addEventListener("sessionstart",Nh),ct.addEventListener("sessionend",Uh),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(A,G);let j=ct.enabled===!0&&ct.isPresenting===!0,Y=C!==null&&(z===null||j)&&C.begin(E,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,G,z),_=nt.get(A,y.length),_.init(G),_.state.textureUnits=Ot.getTextureUnits(),y.push(_),ce.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ue.setFromArrayCamera(G):se.setFromProjectionMatrix(ce,Fn,G.reversedDepth),Ze=this.localClippingEnabled,xe=et.init(this.clippingPlanes,Ze),S=dt.get(A,g.length),S.init(),g.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ut=E.xr.getDepthSensingMesh();Ut!==null&&El(Ut,G,-1/0,E.sortObjects)}El(A,G,0,E.sortObjects),S.finish(),k!==null&&k.updateLights(_.state.lightsArray),E.sortObjects===!0&&S.sort(Yt,Pe),Ct=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ct&&At.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),xe===!0&&et.beginShadows();let Z=_.state.shadowsArray;if(xt.render(Z,A,G),xe===!0&&et.endShadows(),(Y&&C.hasRenderPass())===!1){let Ut=S.opaque,Mt=S.transmissive;if(_.setupLights(),G.isArrayCamera){let Et=G.cameras;if(Mt.length>0)for(let qt=0,Qt=Et.length;qt<Qt;qt++){let de=Et[qt];Oh(Ut,Mt,A,de)}Ct&&At.render(A);for(let qt=0,Qt=Et.length;qt<Qt;qt++){let de=Et[qt];Fh(S,A,de,de.viewport)}}else Mt.length>0&&Oh(Ut,Mt,A,G),Ct&&At.render(A),Fh(S,A,G)}z!==null&&P===0&&(Ot.updateMultisampleRenderTarget(z),Ot.updateRenderTargetMipmap(z)),Y&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,G),_t.resetDefaultState(),H=-1,q=null,y.pop(),y.length>0?(_=y[y.length-1],Ot.setTextureUnits(_.state.textureUnits),xe===!0&&et.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,k!==null&&k.renderEnd()};function El(A,G,j,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Ut=G.isArrayCamera?Ue:se;if(!A.frustumCulled||A.intersectsFrustum(Ut)){Y&&st.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let Mt=it.update(A),Et=A.material;Et.visible&&S.push(A,Mt,Et,j,st.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Ut=G.isArrayCamera?Ue:se;if(!A.frustumCulled||A.intersectsFrustum(Ut)){let Mt=it.update(A),Et=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),st.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),st.copy(Mt.boundingSphere.center)),st.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Et)){let qt=Mt.groups;for(let Qt=0,de=qt.length;Qt<de;Qt++){let Bt=qt[Qt],he=Et[Bt.materialIndex];he&&he.visible&&S.push(A,Mt,he,j,st.z,Bt,G)}}else Et.visible&&S.push(A,Mt,Et,j,st.z,null,G)}}}let yt=A.children;for(let Ut=0,Mt=yt.length;Ut<Mt;Ut++)El(yt[Ut],G,j,Y)}function Fh(A,G,j,Y){let{opaque:Z,transmissive:yt,transparent:Ut}=A;_.setupLightsView(j),xe===!0&&et.setGlobalState(E.clippingPlanes,j),Y&&lt.viewport(rt.copy(Y)),Z.length>0&&Jr(Z,G,j),yt.length>0&&Jr(yt,G,j),Ut.length>0&&Jr(Ut,G,j),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Oh(A,G,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Bt=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new En(1,1,{generateMipmaps:!0,type:Bt?Jn:In,minFilter:us,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let yt=_.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||rt;yt.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Et=E.getActiveCubeFace(),qt=E.getActiveMipmapLevel();E.setRenderTarget(yt),E.getClearColor(K),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),Ct&&At.render(j);let Qt=E.toneMapping;E.toneMapping=li;let de=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),xe===!0&&et.setGlobalState(E.clippingPlanes,Y),Jr(A,j,Y),Ot.updateMultisampleRenderTarget(yt),Ot.updateRenderTargetMipmap(yt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let he=0,Ve=G.length;he<Ve;he++){let Re=G[he],{object:Ae,geometry:sn,material:Ft,group:dn}=Re;if(Ft.side===Ie&&Ae.layers.test(Y.layers)){let Se=Ft.side;Ft.side=Ke,Ft.needsUpdate=!0,Bh(Ae,j,Y,sn,Ft,dn),Ft.side=Se,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(Ot.updateMultisampleRenderTarget(yt),Ot.updateRenderTargetMipmap(yt))}E.setRenderTarget(Mt,Et,qt),E.setClearColor(K,gt),de!==void 0&&(Y.viewport=de),E.toneMapping=Qt}function Jr(A,G,j){let Y=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,yt=A.length;Z<yt;Z++){let Ut=A[Z],{object:Mt,geometry:Et,group:qt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&Y!==null&&(Qt=Y),Mt.layers.test(j.layers)&&Bh(Mt,G,j,Et,Qt,qt)}}function Bh(A,G,j,Y,Z,yt){k!==null&&Z.isNodeMaterial&&k.setObject(A,Z),A.onBeforeRender(E,G,j,Y,Z,yt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,G,j,Y,A,yt),Z.transparent===!0&&Z.side===Ie&&Z.forceSinglePass===!1?(Z.side=Ke,Z.needsUpdate=!0,E.renderBufferDirect(j,G,Y,Z,A,yt),Z.side=Gi,Z.needsUpdate=!0,E.renderBufferDirect(j,G,Y,Z,A,yt),Z.side=Ie):E.renderBufferDirect(j,G,Y,Z,A,yt),A.onAfterRender(E,G,j,Y,Z,yt)}function kh(A){let G=0;for(let j of A)j.texture!==null&&G++;return G}function er(A,G,j){G.isScene!==!0&&(G=pt);let Y=Nt.get(A),Z=_.state.lights,yt=_.state.shadowsArray,Ut=Z.state.version,Mt=tt.getParameters(A,Z.state,yt,G,j,_.state.lightProbeGridArray),Et=tt.getProgramCacheKey(Mt),qt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=I.get(A.envMap||Y.environment,Qt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",re),qt=new Map,Y.programs=qt,Y.programVariants=new Map);let de=qt.get(Et);if(de!==void 0){if(Y.currentProgram===de&&Y.lightsStateVersion===Ut)return Gh(A,Mt),de}else Mt.uniforms=tt.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,j,Mt),A.onBeforeCompile(Mt,E),de=tt.acquireProgram(Mt,Et),qt.set(Et,de),Y.uniforms=Mt.uniforms;let Bt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=et.uniform),Gh(A,Mt),Y.needsLights=Pf(A),Y.lightsStateVersion=Ut,Y.needsLights&&(Bt.ambientLightColor.value=Z.state.ambient,Bt.sunLights.value=Z.state.sun,Bt.sunLightShadows.value=Z.state.sunShadow,Bt.directionalLights.value=Z.state.directional,Bt.directionalLightShadows.value=Z.state.directionalShadow,Bt.spotLights.value=Z.state.spot,Bt.spotLightShadows.value=Z.state.spotShadow,Bt.rectAreaLights.value=Z.state.rectArea,Bt.ltc_1.value=Z.state.rectAreaLTC1,Bt.ltc_2.value=Z.state.rectAreaLTC2,Bt.pointLights.value=Z.state.point,Bt.pointLightShadows.value=Z.state.pointShadow,Bt.hemisphereLights.value=Z.state.hemi,Bt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Bt.sunShadowCascade.value=Z.state.sunShadowCascade,Bt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Bt.spotLightMatrix.value=Z.state.spotLightMatrix,Bt.spotLightMap.value=Z.state.spotLightMap,Bt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=kh(_.state.lightProbeGridArray),Y.currentProgram=de,Y.uniformsList=null,de}function Rf(A,G,j,Y,Z){let yt=Nt.get(A),Ut=yt.currentProgram.id+","+Y+","+Z,Mt=yt.programVariants.get(Ut);return Mt===void 0?(Mt=er(A,G,j),yt.programVariants.set(Ut,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=Y,yt.toneMapping=Z),Mt}function zh(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ws.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Gh(A,G){let j=Nt.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Cf(A,G,j,Y,Z){G.isScene!==!0&&(G=pt),Ot.resetTextureUnits();let yt=G.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Mt=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fe.workingColorSpace,Et=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=I.get(Y.envMap||Ut,Et),Qt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,de=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!j.morphAttributes.position,he=!!j.morphAttributes.normal,Ve=!!j.morphAttributes.color,Re=li;Y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Re=E.toneMapping);let Ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,sn=Ae!==void 0?Ae.length:0,Ft=Nt.get(Y),dn=_.state.lights;if(xe===!0&&(Ze===!0||A!==q)){let Le=A===q&&Y.id===H;et.setState(Y,A,Le)}let Se=!1,Ji=!1;Y.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==dn.state.version||Z.isBatchedMesh&&Ft.batching===!1||!Z.isBatchedMesh&&Ft.batching===!0||Z.isBatchedMesh&&Ft.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ft.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ft.instancing===!1||!Z.isInstancedMesh&&Ft.instancing===!0||Z.isSkinnedMesh&&Ft.skinning===!1||!Z.isSkinnedMesh&&Ft.skinning===!0||Z.isInstancedMesh&&Ft.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ft.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ft.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ft.instancingMorph===!1&&Z.morphTexture!==null||Ft.envMap!==qt||Y.fog===!0&&Ft.fog!==yt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==et.numPlanes||Ft.numIntersection!==et.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==de||Ft.morphTargets!==Bt||Ft.morphNormals!==he||Ft.morphColors!==Ve||Ft.morphTargetsCount!==sn||Ft.numLightProbeGrids!==kh(_.state.lightProbeGridArray)?Se=!0:(Ft.outputColorSpace!==Mt||Ft.toneMapping!==Re)&&(Ji=!0):(Se=!0,Ft.__version=Y.version);let rn=Ft.currentProgram;(Se===!0||Ji===!0)&&(rn=Ji===!0?Rf(Y,G,Z,Mt,Re):er(Y,G,Z),k&&Y.isNodeMaterial&&k.onUpdateProgram(Y,rn,Ft));let Kr=!1,Pi=!1,Ki=!1,ve=rn.getUniforms(),en=Ft.uniforms;if(lt.useProgram(rn.program)&&(Kr=!0,Pi=!0,Ki=!0),Y.id!==H&&(H=Y.id,Pi=!0),Kr||q!==A){lt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(F,"projectionMatrix",A.projectionMatrix),ve.setValue(F,"viewMatrix",A.matrixWorldInverse);let Je=ve.map.cameraPosition;Je!==void 0&&Je.setValue(F,N.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&ve.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Pi=!0,Ki=!0)}if(Ft.needsLights&&(dn.state.sunShadowMap.length>0&&ve.setValue(F,"sunShadowMap",dn.state.sunShadowMap,Ot),dn.state.directionalShadowMap.length>0&&ve.setValue(F,"directionalShadowMap",dn.state.directionalShadowMap,Ot),dn.state.spotShadowMap.length>0&&ve.setValue(F,"spotShadowMap",dn.state.spotShadowMap,Ot),dn.state.pointShadowMap.length>0&&ve.setValue(F,"pointShadowMap",dn.state.pointShadowMap,Ot)),Z.isSkinnedMesh){ve.setOptional(F,Z,"bindMatrix"),ve.setOptional(F,Z,"bindMatrixInverse");let Le=Z.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ve.setValue(F,"boneTexture",Le.boneTexture,Ot))}Z.isBatchedMesh&&(ve.setOptional(F,Z,"batchingTexture"),ve.setValue(F,"batchingTexture",Z._matricesTexture,Ot),ve.setOptional(F,Z,"batchingIdTexture"),ve.setValue(F,"batchingIdTexture",Z._indirectTexture,Ot),ve.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ve.setValue(F,"batchingColorTexture",Z._colorsTexture,Ot));let Gn=j.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&L.update(Z,j,rn),(Pi||Ft.receiveShadow!==Z.receiveShadow)&&(Ft.receiveShadow=Z.receiveShadow,ve.setValue(F,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(en.envMapIntensity.value=G.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=y_()),Pi){if(ve.setValue(F,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&If(en,Ki),yt&&Y.fog===!0&&ot.refreshFogUniforms(en,yt),ot.refreshMaterialUniforms(en,Y,bt,Vt,_.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Le=b,Je=0;for(let Qn of _.state.lightProbeGridArray)Qn.texture!==null&&(Le.textures[Je]=Qn.texture,Le.min[Je]=Qn.boundingBox.min,Le.max[Je]=Qn.boundingBox.max,Le.resolution[Je]=Qn.resolution,Le.intensity[Je]=Qn.intensity,Je++);for(let Qn in Le)Le[Qn].length=Je;en.probesSH.value=Le.textures,en.probesMin.value=Le.min,en.probesMax.value=Le.max,en.probesResolution.value=Le.resolution,en.probesIntensity.value=Le.intensity}Ws.upload(F,zh(Ft),en,Ot)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ws.upload(F,zh(Ft),en,Ot),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(F,"center",Z.center),ve.setValue(F,"modelViewMatrix",Z.modelViewMatrix),ve.setValue(F,"normalMatrix",Z.normalMatrix),ve.setValue(F,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Le=Y.uniformsGroups;for(let Je=0,Qn=Le.length;Je<Qn;Je++){let Hh=Le[Je];vt.update(Hh,rn),vt.bind(Hh,rn)}}return rn}function If(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Pf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,G,j){let Y=Nt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=G,Nt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let j=Nt.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,j=0){z=A,V=G,P=j;let Y=null,Z=!1,yt=!1;if(A){let Mt=Nt.get(A);if(Mt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),rt.copy(A.viewport),mt.copy(A.scissor),Lt=A.scissorTest,lt.viewport(rt),lt.scissor(mt),lt.setScissorTest(Lt),H=-1;return}else if(Mt.__webglFramebuffer===void 0)Ot.setupRenderTarget(A);else if(Mt.__hasExternalTextures)Ot.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qt=A.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&Nt.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(A)}}let Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let qt=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?Y=qt[G][j]:Y=qt[G],Z=!0):A.samples>0&&Ot.useMultisampledRTT(A)===!1?Y=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[j]:Y=qt,rt.copy(A.viewport),mt.copy(A.scissor),Lt=A.scissorTest}else rt.copy(kt).multiplyScalar(bt).round(),mt.copy(me).multiplyScalar(bt).round(),Lt=Te;if(j!==0&&(Y=R),lt.bindFramebuffer(F.FRAMEBUFFER,Y)&&lt.drawBuffers(A,Y),lt.viewport(rt),lt.scissor(mt),lt.setScissorTest(Lt),Z){let Mt=Nt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Mt.__webglTexture,j)}else if(yt){let Mt=G;for(let Et=0;Et<A.textures.length;Et++){let qt=Nt.get(A.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,qt.__webglTexture,j,Mt)}}else if(A!==null&&j!==0){let Mt=Nt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,j)}H=-1};function Vh(A){let G=Nt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=$t.textureFormatReadable(A.format),G.__typeReadable=$t.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,j,Y,Z,yt,Ut,Mt=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Et=Et[Ut]),Array.isArray(Et)&&(Et=Et[0]),Et){let qt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Et);try{let Qt=A.textures[Mt],de=Qt.format,Bt=Qt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let he=Vh(Qt);if(he.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&j>=0&&j<=A.height-Z&&F.readPixels(G,j,Y,Z,ft.convert(de),ft.convert(Bt),yt)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,Y,Z,yt,Ut,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Et=Et[Ut]),Array.isArray(Et)&&(Et=Et[0]),Et)if(G>=0&&G<=A.width-Y&&j>=0&&j<=A.height-Z){let qt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Et);let Qt=A.textures[Mt],de=Qt.format,Bt=Qt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let he=Vh(Qt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(G,j,Y,Z,ft.convert(de),ft.convert(Bt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,qt);let Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rd(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ve),F.deleteSync(Re),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,j=0){let Y=Math.pow(2,-j),Z=Math.floor(A.image.width*Y),yt=Math.floor(A.image.height*Y),Ut=G!==null?G.x:0,Mt=G!==null?G.y:0;Ot.setTexture2D(A,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Ut,Mt,Z,yt),lt.unbindTexture()},this.copyTextureToTexture=function(A,G,j=null,Y=null,Z=0,yt=0){let Ut,Mt,Et,qt,Qt,de,Bt,he,Ve,Re=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(j!==null)Ut=j.max.x-j.min.x,Mt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,qt=j.min.x,Qt=j.min.y,de=j.isBox3?j.min.z:0;else{let ve=Math.pow(2,-Z);Ut=Math.floor(A.width*ve),Mt=Math.floor(A.height*ve),A.isDataArrayTexture?Et=Re.depth:A.isData3DTexture?Et=Math.floor(Re.depth*ve):Et=1,qt=0,Qt=0,de=0}Y!==null?(Bt=Y.x,he=Y.y,Ve=Y.z):(Bt=0,he=0,Ve=0);let Ae=ft.convert(G.format),sn=ft.convert(G.type),Ft;G.isData3DTexture?(Ot.setTexture3D(G,0),Ft=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ot.setTexture2DArray(G,0),Ft=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(G,0),Ft=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let dn=lt.getParameter(F.UNPACK_ROW_LENGTH),Se=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),Ji=lt.getParameter(F.UNPACK_SKIP_PIXELS),rn=lt.getParameter(F.UNPACK_SKIP_ROWS),Kr=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,Re.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let Pi=A.isDataArrayTexture||A.isData3DTexture,Ki=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let ve=Nt.get(A),en=Nt.get(G),Gn=Nt.get(ve.__renderTarget),Le=Nt.get(en.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Gn.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Je=0;Je<Et;Je++)Pi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,Z,de+Je),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(G).__webglTexture,yt,Ve+Je)),F.blitFramebuffer(qt,Qt,qt+Ut,Qt+Mt,Bt,he,Bt+Ut,he+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Nt.has(A)){let ve=Nt.get(A),en=Nt.get(G);lt.bindFramebuffer(F.READ_FRAMEBUFFER,U),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Gn=0;Gn<Et;Gn++)Pi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,Z,de+Gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,Z),Ki?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,yt,Ve+Gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,yt),Z!==0?F.blitFramebuffer(qt,Qt,qt+Ut,Qt+Mt,Bt,he,Bt+Ut,he+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):Ki?F.copyTexSubImage3D(Ft,yt,Bt,he,Ve+Gn,qt,Qt,Ut,Mt):F.copyTexSubImage2D(Ft,yt,Bt,he,qt,Qt,Ut,Mt);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ki?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ft,yt,Bt,he,Ve,Ut,Mt,Et,Ae,sn,Re.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Ft,yt,Bt,he,Ve,Re.width,Re.height,Et,Ae,Re.data):F.texSubImage3D(Ft,yt,Bt,he,Ve,Ut,Mt,Et,Ae,sn,Re):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Bt,he,Ut,Mt,Ae,sn,Re.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Bt,he,Re.width,Re.height,Ae,Re.data):F.texSubImage2D(F.TEXTURE_2D,yt,Bt,he,Ut,Mt,Ae,sn,Re);lt.pixelStorei(F.UNPACK_ROW_LENGTH,dn),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ji),lt.pixelStorei(F.UNPACK_SKIP_ROWS,rn),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Kr),yt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(Ft),lt.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Ot.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ot.setTextureCube(A,0):A.isData3DTexture?Ot.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ot.setTexture2DArray(A,0):Ot.setTexture2D(A,0),lt.unbindTexture()},this.resetState=function(){V=0,P=0,z=null,lt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Xd=new Float64Array(1),Hd=new Int32Array(Xd.buffer);function qd(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),f=0;for(let _ of n){let g=_.itemSize;for(let y=0;y<r;y++)for(let C=0;C<g;C++){let E=Math.trunc(_.getComponent(y,C)*l+c)+0;h[y*s+f+C]=E===E?E:.5}f+=g}let u=1;for(;u<r*2;)u<<=1;let p=u-1,x=new Uint32Array(u).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),d=new Uint32Array(a),M=0;for(let _=0;_<a;_++){let g=e?e.getX(_):_,y=v[g];if(y===4294967295){let C=g*s,E=-2128831035;for(let k=0;k<s;k++)Xd[0]=h[C+k],E^=Hd[0]^Hd[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let D=E&p;for(;;){let k=x[D];if(k===4294967295){m[M]=g,y=M++,x[D]=g;break}let R=k*s,U=!0;for(let O=0;O<s;O++)if(h[R+O]!==h[C+O]){U=!1;break}if(U){y=v[k];break}D=D+1&p}v[g]=y}d[_]=y}let T=m.subarray(0,M),b=new Map,S=i.clone();for(let _ in i.attributes)S.setAttribute(_,Wd(i.attributes[_],T,b));for(let _ in i.morphAttributes)S.morphAttributes[_]=i.morphAttributes[_].map(g=>Wd(g,T,b));return S.setIndex(M>65535?new rs(d.buffer,1):new ss(d,1)),S}function Wd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var _e=["#e8442e","#ff8a3d","#f7c531","#b6d94c","#2fa866","#19b5b0","#3a8fe0","#2b4aa0","#7b4fd0","#e0559b","#f6efe0","#9aa4ad","#3b4350","#17181d"],Ys=["#ffd9bd","#f2bd94","#d99a6c","#b57548","#85502f","#553220"],Vr=["#1d1815","#4a2f1f","#8a5a2f","#d9a441","#c4512a","#b9b9be","#e0559b","#3a8fe0"],Yd=["Plain","Band","Hoops","Halves","Sash","Checks"],$d=["Full face","Trail","Skate"],Zd=["None","Short","Ponytail","Long","Plaits","Curly"],Jd={body:0,skin:1,hair:1,hairC:1,helmet:0,hel:0,hel2:10,pat:1,jer:0,jer2:10,legs:0,leg:12,glove:13,frame:0,trim:2,name:"RIDER",num:7},hh=(i,t)=>{let e=r=>Math.floor(i()*r),n=e(_e.length-2),s=(n+3+e(8))%_e.length;return Object.assign({body:e(2),skin:e(6),hair:e(6),hairC:e(i()<.8?6:8),helmet:e(3),hel:i()<.6?n:e(14),hel2:s,pat:e(6),jer:n,jer2:s,legs:e(2),leg:i()<.6?12+e(2):e(14),glove:i()<.5?13:s,frame:i()<.5?n:e(14),trim:s,name:"RIDER",num:1+e(98)},t)},M_=["Dot","Fern","Priya","Isla","Kestrel","Lena","Colette","Nova","Valentina","Jinx"],b_=i=>[...i].reduce((t,e)=>t*33+e.charCodeAt(0)>>>0,5381),ch=i=>[1,3,5].map(t=>parseInt(i.substr(t,2),16)),S_=(i,t)=>Math.hypot(...ch(i).map((e,n)=>e-ch(t)[n])),dl=i=>{let t=ch(i);return t[0]*.3+t[1]*.59+t[2]*.11};function uh(i,t){let e=[_e[t.jer]];return i.map(n=>{let s=b_(n),r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),a=hh(r,{name:n.toUpperCase().slice(0,10)});a.body=M_.includes(n)?1:0,a.body&&a.hair<2&&(a.hair=2+Math.floor(r()*3)),!a.body&&a.hair>1&&r()<.7&&(a.hair=1),n==="Old Pete"&&(a.hair=1,a.hairC=5),n==="The Ghost"&&Object.assign(a,{jer:10,jer2:11,pat:0,hel:10,hel2:11,helmet:0,leg:10,frame:10,trim:11,glove:10,skin:0});for(let o=0;o<14&&e.some(l=>S_(l,_e[a.jer])<95);o++)a.jer=(a.jer+5)%13;return a.jer2===a.jer&&(a.jer2=(a.jer+4)%14),e.push(_e[a.jer]),a})}var $s=i=>new Gt(i).convertLinearToSRGB(),ut=(i,t,e)=>new $(i,t,e),ph=ut(0,1,0),Ei={sky2:{value:new Gt},fogR:{value:new le(190,540)},fogK:{value:1}};function Js(i){return new Fe({uniforms:Object.assign({c:{value:$s(i)}},Ei),vertexShader:`varying vec3 n; varying vec3 k; varying float dd; void main(){ mat4 m=modelMatrix; k=vec3(1.);
  #ifdef USE_INSTANCING
  m=m*instanceMatrix;
  #endif
  #ifdef USE_INSTANCING_COLOR
  k=instanceColor;
  #endif
  n=normalize(mat3(m)*normal); vec4 q=viewMatrix*m*vec4(position,1.); dd=length(q.xyz); gl_Position=projectionMatrix*q; }`,fragmentShader:"uniform vec3 c,sky2; uniform vec2 fogR; uniform float fogK; varying float dd; varying vec3 n; varying vec3 k; void main(){ float d=dot(normalize(n),normalize(vec3(-.55,.75,.05))); gl_FragColor=vec4(mix(c*k*mix(.66,1.,smoothstep(.0,.05,d)),sky2,smoothstep(fogR.x,fogR.y,dd)*.93*fogK),1.); }"})}var oe={bike:0,rw:1,front:2,fw:3,crank:4,pelvis:5,torso:6,head:7,hair:8,uaL:9,uaR:10,faL:11,faR:12,haL:13,haR:14,thL:15,thR:16,shL:17,shR:18,foL:19,foR:20,peL:21,peR:22},nf=23,St={jersey:0,sleeve:1,legs:2,shin:3,sock:4,helmet:5,skin:6,hair:7,glove:8,shoe:9,frame:10,trim:11,dark:12,metal:13,lens:14,decal:15,pad:16,white:17,mouth:18,nose:19},sf=20,mh=class{constructor(){this.p=[],this.n=[],this.u=[],this.b=[],this.c=[]}add(t,e,n,s){t=t.index?t.toNonIndexed():t,s&&t.applyMatrix4(s),t.attributes.normal||t.computeVertexNormals();let r=t.attributes,a=r.position.count;for(let o=0;o<a;o++)this.p.push(r.position.getX(o),r.position.getY(o),r.position.getZ(o)),this.n.push(r.normal.getX(o),r.normal.getY(o),r.normal.getZ(o)),this.u.push(r.uv?r.uv.getX(o):0,r.uv?r.uv.getY(o):0),this.b.push(e),this.c.push(n);return this}done(){let t=new ge,e=(n,s,r)=>t.setAttribute(n,new Kt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("bone",this.b,1),e("slot",this.c,1),t}};function gn(i,t,e){let n=[],s=[],r=i.length;t=t||14,e=e||1;let a=c=>Math.sign(c)*Math.pow(Math.abs(c),e);for(let[c,h,f,u]of i)for(let p=0;p<t;p++){let x=p/t*Math.PI*2;n.push(a(Math.sin(x))*h,c,a(Math.cos(x))*f+(u||0))}for(let c=0;c<r-1;c++)for(let h=0;h<t;h++){let f=c*t+h,u=c*t+(h+1)%t;s.push(f,u,f+t,u,u+t,f+t)}let o=(c,h)=>{let f=n.length/3,u=i[c];n.push(0,u[0],u[3]||0);for(let p=0;p<t;p++){let x=c*t+p,v=c*t+(p+1)%t;h?s.push(f,x,v):s.push(f,v,x)}};o(0,!1),o(r-1,!0);let l=new ge;return l.setAttribute("position",new Kt(n,3)),l.setIndex(s),l.computeVertexNormals(),l}var ze=(i,t,e,n,s,r,a,o,l)=>new be().compose(ut(i||0,t||0,e||0),new An().setFromEuler(new ai(n||0,s||0,r||0)),ut(a||1,o||a||1,l||a||1)),Oe=(i,t,e,n,s)=>{let r=t.clone().sub(i),a=new vn(n??e,e,r.length(),s||9);return a.applyQuaternion(new An().setFromUnitVectors(ph,r.clone().normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2),a},Pn=(i,t,e,n,s,r)=>{let a=new wi(1,14,10);return a.applyMatrix4(ze(i,t,e,0,0,0,n,n*(s||1),n*(r||1))),a},Wi=(i,t,e,n,s,r,a,o,l)=>{let c=new mn(i,t,e);return c.applyMatrix4(ze(n,s,r,a,o,l)),c},di=.37,Zs=ut(0,.36,-.02),Kd=ut(0,di,-.56),jd=ut(0,di,.68),dh=ut(0,.72,.475),Ln=ut(0,.88,.415),w_=ut(0,.9,-.3),Qd=.36;function tf(i,t,e){let n=new On(di-.055,.058,9,44);{let a=n.attributes.position;for(let o=0;o<=9;o++)for(let l=0;l<=44;l++){let c=o*45+l,h=o/9*Math.PI*2,f=Math.cos(h);if(f>.1){let u=1+((l+(Math.abs(Math.sin(h))>.45?1:0))%2?.045:-.005)*f,p=a.getX(c),x=a.getY(c);a.setXY(c,p*u,x*u)}}}n.computeVertexNormals(),n.rotateY(Math.PI/2),i.add(n,t,St.dark);let s=new On(di-.118,.019,6,30);s.rotateY(Math.PI/2),i.add(s,t,St.trim),i.add(Oe(ut(-.06,0,0),ut(.06,0,0),.032),t,St.trim);for(let a=0;a<14;a++){let o=a/14*Math.PI*2,l=a&1?1:-1,c=o+l*.35;i.add(Oe(ut(l*.04,Math.cos(o)*.03,Math.sin(o)*.03),ut(0,Math.cos(c)*(di-.12),Math.sin(c)*(di-.12)),.0045,.0045,4),t,St.metal)}let r=new vn(.085,.085,.008,18);r.rotateZ(Math.PI/2),r.translate(-.072,0,0),i.add(r,t,St.metal)}var fh=new Map;function T_(i){let t=[i.body,i.helmet,i.hair].join();if(fh.has(t))return fh.get(t);let e=new mh,n=i.body===1,s=[[-1,"L"],[1,"R"]],r=(d,M,T,b)=>e.add(Oe(d,M,T,b),0,St.frame);r(Zs,dh,.05,.042),r(ut(0,.79,-.21),Ln,.036,.04),r(Zs,ut(0,.82,-.225),.036,.032),e.add(Pn(0,.36,-.02,.062),0,St.frame),e.add(Oe(ut(0,.565,.13),ut(0,.7,.29),.034,.034),0,St.metal),e.add(Oe(ut(0,.7,.29),ut(0,.725,.32),.022,.018),0,St.trim);for(let[d]of s)e.add(Oe(ut(d*.045,.4,-.05),ut(d*.085,di,-.56),.024,.018),0,St.trim),e.add(Oe(ut(d*.035,.66,-.17),ut(d*.085,di+.02,-.55),.017,.015),0,St.trim);e.add(Oe(ut(0,.44,.02),ut(0,.66,-.14),.02),0,St.metal);for(let d=0;d<6;d++){let M=new On(.034,.009,5,10);M.rotateX(Math.PI/2+.62),M.translate(0,.5+d*.024,-.024-d*.0175),e.add(M,0,St.trim)}e.add(Oe(ut(0,.8,-.22),w_,.018),0,St.dark);{let d=gn([[-.17,.07,.022,.006],[-.1,.066,.028],[.02,.036,.024],[.13,.022,.018,-.006]],10);d.rotateX(Math.PI/2),e.add(d,0,St.dark,ze(0,.925,-.31,.06))}{let d=Wi(.12,.012,.3,0,.77,-.72,.32);e.add(d,0,St.dark)}tf(e,oe.rw),tf(e,oe.fw);let a=d=>d.clone().sub(Ln);for(let[d]of s)e.add(Oe(a(ut(d*.088,.74,.47)),a(ut(d*.088,.5,.585)),.026),oe.front,St.trim),e.add(Oe(a(ut(d*.088,.54,.565)),a(ut(d*.088,di,.68)),.034,.03),oe.front,St.dark),e.add(Oe(a(ut(d*.03,1.02,.38)),a(ut(d*.22,1.06,.36)),.016),oe.front,St.dark),e.add(Oe(a(ut(d*.21,1.058,.36)),a(ut(d*.41,1.05,.33)),.015),oe.front,St.dark),e.add(Oe(a(ut(d*.3,1.053,.347)),a(ut(d*.425,1.05,.328)),.022),oe.front,St.trim),e.add(Oe(a(ut(d*.27,1.04,.37)),a(ut(d*.36,1.02,.43)),.008),oe.front,St.metal);e.add(Wi(.21,.05,.07,0,dh.y-Ln.y+.03,dh.z-Ln.z+.005),oe.front,St.trim),e.add(Oe(ut(0,-.1,.03),ut(0,.16,-.03),.032),oe.front,St.dark),e.add(Wi(.075,.05,.09,0,.145,-.01),oe.front,St.trim);{let d=Wi(.1,.012,.36,0,.75-Ln.y,.7-Ln.z,-.12);e.add(d,oe.front,St.trim)}{let d=new $n(.2,.18,1,1),M=d.attributes.uv;for(let T=0;T<4;T++)M.setX(T,.5+M.getX(T)*.5);e.add(d,oe.front,St.decal,ze(0,.1,.075,-.25)),e.add(Wi(.205,.185,.008,0,.1,.07,-.25),oe.front,St.white)}{let d=new On(.072,.012,5,20);d.rotateY(Math.PI/2),d.translate(.062,0,0),e.add(d,oe.crank,St.metal);let M=new vn(.068,.068,.006,6);M.rotateZ(Math.PI/2),M.translate(.062,0,0),e.add(M,oe.crank,St.trim),e.add(Oe(ut(-.09,0,0),ut(.09,0,0),.02),oe.crank,St.metal),e.add(Oe(ut(.09,0,0),ut(.09,0,.165),.017,.013),oe.crank,St.dark),e.add(Oe(ut(-.09,0,0),ut(-.09,0,-.165),.017,.013),oe.crank,St.dark)}for(let[d,M]of s)e.add(Wi(.1,.022,.1,0,0,0),oe["pe"+M],St.trim);let o=n?.86:1;e.add(gn(n?[[-.02,.15,.115],[.05,.172,.125,.004],[.13,.148,.108],[.22,.142,.104,.004],[.32,.162,.128,.022],[.4,.176,.112,.012],[.46,.15,.088],[.505,.07,.066]]:[[-.02,.15,.112],[.05,.166,.12],[.14,.163,.115],[.24,.178,.122,.004],[.34,.202,.132,.008],[.41,.212,.12,.004],[.465,.175,.094],[.51,.08,.072]],18,.86),oe.torso,St.jersey);{let d=new On(.07,.014,6,16);d.rotateX(Math.PI/2),e.add(d,oe.torso,St.sleeve,ze(0,.51,0,0,0,0,1,1,.95))}e.add(Oe(ut(0,.47,0),ut(0,.62,.015),.053,.05),oe.torso,St.skin);{let M=[],T=[],b=[],S=n?.125:.15;for(let g=0;g<=6;g++)for(let y=0;y<=8;y++){let C=(y/8-.5)*2,E=.13+g/6*.27,D=n?[.15,.143,.142,.15,.164,.172,.176][g]:[.164,.168,.177,.188,.199,.207,.21][g],k=n?[.108,.104,.104,.112,.12,.112,.1][g]:[.115,.117,.121,.124,.125,.12,.113][g],R=C*S,U=Math.pow(Math.max(0,1-Math.pow(Math.abs(R)/D,2/.86)),.43)*k;if(M.push(-R,E,-U-.006),T.push(y/8*.5,g/6),y<8&&g<6){let O=g*9+y;b.push(O,O+1,O+8+1,O+1,O+8+2,O+8+1)}}let _=new ge;_.setAttribute("position",new Kt(M,3)),_.setAttribute("uv",new Kt(T,2)),_.setIndex(b),_.computeVertexNormals(),e.add(_,oe.torso,St.decal)}e.add(gn([[-.13,.12,.1,-.01],[-.06,n?.176:.162,.135,-.018],[.02,n?.178:.168,.135,-.012],[.09,n?.158:.163,.118]],16,.9),oe.pelvis,St.legs);{let d=new On(1,.09,5,20);d.rotateX(Math.PI/2),e.add(d,oe.pelvis,St.pad,ze(0,.078,0,0,0,0,n?.158:.163,.13,.12))}for(let[d,M]of s){e.add(gn([[-.03,.05*o,.055*o],[0,.07*o,.07*o],[.2,.066*o,.066*o],[.7,.056*o,.056*o],[1,.05*o,.05*o],[1.03,.036*o,.036*o]],12),oe["ua"+M],St.sleeve),e.add(gn([[-.04,.034*o,.036*o],[0,.051*o,.052*o],[.25,.053*o,.05*o],[.8,.038*o,.036*o],[.97,.037*o,.035*o]],12),oe["fa"+M],St.sleeve),e.add(gn([[.9,.033*o,.03*o],[1.05,.031*o,.028*o]],10),oe["fa"+M],St.skin),e.add(Pn(0,.005,.01,.043*(n?.92:1),.85,1.25),oe["ha"+M],St.glove);for(let b=0;b<4;b++)e.add(Oe(ut((b-1.5)*.02,.018,.04),ut((b-1.5)*.02,-.014,.062),.011,.01,6),oe["ha"+M],St.glove);e.add(Oe(ut(-d*.035,0,0),ut(-d*.045,-.02,.035),.012,.01,6),oe["ha"+M],St.glove);let T=n?.96:1;e.add(gn([[-.06,.07*T,.075*T],[.04,.098*T,.1*T],[.3,.094*T,.096*T],[.65,.078*T,.08*T],[.92,.066*T,.068*T],[1.03,.05*T,.055*T]],14),oe["th"+M],St.legs),e.add(gn([[-.05,.046*T,.05*T],[0,.062*T,.066*T],[.2,.064*T,.068*T,-.012],[.45,.056*T,.06*T,-.012],[.68,.045*T,.046*T,-.003],[.72,.043*T,.044*T]],14),oe["sh"+M],St.shin),e.add(gn([[.66,.047*T,.049*T],[.72,.046*T,.047*T],[.92,.04*T,.042*T],[1,.042*T,.045*T]],12),oe["sh"+M],St.sock),e.add(Pn(0,.03,.042*T,.056*T,1.5,.75),oe["sh"+M],St.pad);{let b=gn([[-.1,.034,.028,.004],[-.06,.044,.042,.012],[.02,.046,.04,.004],[.1,.05,.029,-.008],[.165,.04,.02,-.014],[.185,.02,.012,-.017]],12);b.rotateX(Math.PI/2),b.scale(1,-1,1);{let S=b.index.array;for(let _=0;_<S.length;_+=3){let g=S[_];S[_]=S[_+1],S[_+1]=g}b.computeVertexNormals()}e.add(b,oe["fo"+M],St.shoe),e.add(Wi(.088,.016,.265,0,-.033,.04),oe["fo"+M],St.white)}}let l=oe.head;e.add(gn([[-.055,.045,.05,.035],[-.03,.07,.078,.022],[.02,.086,.098,.012],[.08,.093,.108,.004],[.14,.088,.104,-.002],[.19,.06,.075]],16),l,St.skin);{let d=Oe(ut(0,.062,.1),ut(0,.026,.122),.007,.0145,10);e.add(d,l,St.nose),e.add(Pn(0,.025,.114,.0145,.75,1),l,St.nose)}let c=(d,M,T,b,S)=>{let _=new wi(1,22,14,0,Math.PI*2,0,Math.PI*.62),g=_.attributes.position;for(let y=0;y<g.count;y++){let C=g.getX(y),E=g.getY(y),D=g.getZ(y);D>.2&&E<S&&(E=It(E,S,ye(.2,.6,D))),D<-.2&&E<-.1&&(E*=1.25),g.setXYZ(y,C*d,T+E*b,D*M)}return _.computeVertexNormals(),_},h=(d,M,T,b)=>{let S=new mn(.22,.013,d,10,1,5),_=S.attributes.position;for(let g=0;g<_.count;g++){let y=_.getX(g),C=_.getZ(g)/d+.5;_.setX(g,y*(1-C*.28)),_.setY(g,_.getY(g)-y*y*3.2*(1-C*.35))}return S.computeVertexNormals(),e.add(S,l,St.helmet,ze(0,M,T,b))},f=(d,M,T,b,S,_,g)=>{let C=[],E=[];for(let k=0;k<4;k++)for(let R=0;R<=14;R++){let U=(R/14-.5)*2*S,O=k<2?0:-.014,V=T+(k===0||k===3?-b:b)*(1-Math.pow(Math.abs(R/14-.5)*2,4)*.45)*(Math.abs(U)<.16&&(k===0||k===3)?.62:1);C.push(Math.sin(U)*(d+O),V,Math.cos(U)*(M+O)+(g||0))}for(let k=0;k<4;k++)for(let R=0;R<14;R++){let U=k*15+R,O=(k+1)%4*15+R;E.push(U,U+1,O,U+1,O+1,O)}let D=new ge;return D.setAttribute("position",new Kt(C,3)),D.setIndex(E),D.computeVertexNormals(),e.add(D,l,_)};if(i.helmet===0){e.add(c(.134,.158,.085,.138,.2),l,St.helmet),e.add(gn([[-.075,.075,.075,-.005],[-.05,.112,.115,-.008],[0,.13,.135,-.014],[.06,.133,.14,-.012]],20),l,St.helmet,ze(0,0,-.022,0,0,0,1,1,.9));{let d=new On(.125,.034,9,22,Math.PI),M=d.attributes.position;d.rotateX(-Math.PI/2);for(let b=0;b<M.count;b++){let S=M.getZ(b);M.setZ(b,-S*1.24),M.setY(b,M.getY(b)*1.15+S*.05)}d.computeVertexNormals();let T=d.index.array;for(let b=0;b<T.length;b+=3){let S=T[b];T[b]=T[b+1],T[b+1]=S}d.computeVertexNormals(),e.add(d,l,St.helmet,ze(0,-.03,.02))}for(let d of[-.035,0,.035])e.add(Wi(.012,.034,.012,d,-.03,.205),l,St.dark);f(.121,.146,.062,.047,1.1,St.dark),f(.126,.153,.062,.034,.92,St.lens),e.add(Pn(0,.02,.118,.022,1.1,1.2),l,St.dark),h(.17,.176,.17,-.3),f(.1365,-.1605,.07,.014,1.25,St.dark,0)}else{let d=i.helmet===2;if(e.add(c(d?.132:.126,d?.15:.16,.1,d?.13:.122,d?.05:.16),l,St.helmet),d)for(let M of[-.05,.05])for(let T of[-.05,.03])e.add(Pn(M,.212,T,.013,.6,1),l,St.dark);else{for(let M of[-.052,0,.052])for(let[T,b]of[[.07,.198],[-.03,.217],[-.115,.17]])e.add(Pn(M,b-Math.abs(M)*.33,T,.011,.9,3.1),l,St.dark);h(.105,.158,.175,-.12)}f(.094,.122,.07,.024,.98,St.lens),f(.098,.108,.072,.006,1.6,St.dark);for(let M of[-1,1])e.add(Oe(ut(M*.106,.075,0),ut(M*.03,-.058,.055),.007,.007,6),l,St.dark),e.add(Pn(M*.093,.045,-.006,.017,1.5,1),l,St.skin);{let M=new On(.036,.0042,5,14,1.7),T=M.attributes.position;M.rotateZ(-Math.PI/2-.85);for(let b=0;b<T.count;b++)T.setZ(b,T.getZ(b)-T.getX(b)*T.getX(b)*7);M.computeVertexNormals(),e.add(M,l,St.mouth,ze(0,.028,.121,.1))}}let u=.03,p=-.098,x=oe.hair,v=i.hair;if(v){if(e.add(gn([[-.03,.05,.03,-.075],[0,.082,.055,-.066],[.05,.094,.07,-.056]],14),l,St.hair),v===1)for(let d of[-.06,-.02,.02,.06])e.add(Pn(d,-.012,-.112+Math.abs(d)*.35,.028,1,.8),l,St.hair);if(v===2&&(e.add(Pn(0,0,0,.028),x,St.trim),e.add(gn([[-.37,.004,.004],[-.3,.02,.017,-.012],[-.17,.042,.034,-.012],[-.06,.036,.03],[0,.02,.02]],12),x,St.hair)),v===3&&e.add(gn([[-.3,.05,.012],[-.25,.085,.022,-.006],[-.12,.092,.032,-.006],[.02,.08,.04,.012]],14),x,St.hair),v===4)for(let d of[-1,1]){for(let M=0;M<7;M++)e.add(Pn(d*(.055+M*.005),-.02-M*.043,.008,.03-M*.0018,.95,.9),x,St.hair);e.add(Pn(d*.09,-.325,.008,.017),x,St.trim)}if(v===5)for(let d=0;d<15;d++){let M=(d%5-2)*.52,T=.02-Math.floor(d/5)*.05;e.add(Pn(Math.sin(M)*.105,T,-Math.cos(M)*.115,.038+d%3*.004),l,St.hair)}}let m=qd(e.done(),1e-4);return m.userData.nape=ut(0,u,p),m.boundingSphere=new Yn(ut(0,1,0),3),fh.set(t,m),m}var ef=`attribute float bone,slot; uniform mat4 bones[${nf}]; uniform float line; varying vec3 n,o,w; varying float sl,dd; varying vec2 uvv; void main(){ mat4 m=modelMatrix*bones[int(bone+.5)]; o=position; sl=slot; uvv=uv; n=normalize(mat3(m)*normal); vec4 q=m*vec4(position,1.); w=q.xyz; vec4 v=viewMatrix*q; dd=length(v.xyz); if(line>0.) { v.xyz+=normalize(mat3(viewMatrix)*n)*line*clamp(-v.z*.16,.55,3.2); if(slot>14.5&&slot<15.5||slot>17.5) v.z-=.05; } gl_Position=projectionMatrix*v; }`,A_=`precision highp float; uniform vec3 pal[${sf}]; uniform vec3 jerB,helB,mudC; uniform float pat,mud,fade; uniform sampler2D tex; varying vec3 n,o,w; varying float sl,dd; varying vec2 uvv; uniform vec3 sky2; uniform vec2 fogR; uniform float fogK;
  float h(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); } float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float st(float e,float x){ float a=fwidth(x)+1e-4; return smoothstep(e-a,e+a,x); }
  void main(){ if(fade<.99){ vec2 g=floor(mod(gl_FragCoord.xy,4.)); float b=mod(g.x*2.+g.y*3.+floor(g.y*.5)*g.x,4.)*.25+mod(g.x+g.y*2.,4.)*.0625+.03; if(b>fade) discard; } int s=int(sl+.5); vec3 c=pal[s]; vec3 N=normalize(n),E=normalize(cameraPosition-w); float gl=0.;
    if(s==0){ float k=0.; if(pat>4.5) k=abs(st(.5,fract(o.x*9.+.25))-st(.5,fract(o.y*9.))); else if(pat>3.5) k=st(-.055,o.x*.9+o.y-.27)*(1.-st(.055,o.x*.9+o.y-.27)); else if(pat>2.5) k=st(0.,o.x); else if(pat>1.5) k=st(.5,fract(o.y*8.2)); else if(pat>.5) k=st(.245,o.y)*(1.-st(.345,o.y)); c=mix(c,jerB,k); if(o.y<.012) c=jerB; }
    if(s==1){ if(pat>.5&&pat<1.5||pat>4.5) c=mix(c,jerB,st(.74,o.y)); else if(pat>1.5&&pat<2.5) c=mix(c,jerB,st(.5,fract(o.y*2.6))); else c=mix(c,jerB,st(.86,o.y)); }
    if(s==5){ float k=1.-st(.022,abs(o.x)); k=max(k,st(.055,abs(o.x))*(1.-st(.068,abs(o.x)))); c=mix(c,helB,k*smoothstep(.055,.06,o.y)); gl=1.; } if(s==10||s==11||s==13) gl=.8; if(s==14){ c=mix(c,vec3(1.),.55*st(.62,vn(vec3(o.x*7.+o.y*9.,1.,2.)))); gl=1.; }
    if(s==15){ vec4 t=texture2D(tex,uvv); if(t.a<.5) discard; c=t.rgb; }
    float d=dot(N,normalize(vec3(-.55,.72,.12))); float cr=(s==0||s==1||s==2||s==3)?(vn(vec3(o.x*16.,o.y*(s==0?26.:7.),o.z*16.))-.5)*.34:0.; float a=max(fwidth(d),.01); float t=mix(.60,.82,smoothstep(-.16-a,-.16+a,d+cr)); t=mix(t,1.,smoothstep(.2-a,.2+a,d+cr)); c*=t; if(s!=12&&s!=15) c=mix(c,vec3(1.),.10*smoothstep(.72-a,.72+a,d+cr));
    if(gl>0.){ float q=pow(max(dot(N,normalize(normalize(vec3(-.45,.75,.2))+E)),0.),s==14?60.:38.); c=mix(c,vec3(1.),gl*.62*smoothstep(.45,.55,q)); } float rim=pow(1.-max(dot(N,E),0.),3.2)*max(0.,N.y*.6+.5); c+=vec3(.20,.19,.16)*smoothstep(.38,.5,rim);
    if(mud>.01&&s!=14&&s!=15){ float lo=(s==9||s==4||s==12||s==3)?.30:(s==10||s==11||s==2)?.14:(s==0&&o.z<0.)?.10:0.; float q=vn(o*13.+sl)*.62+vn(o*31.+sl)*.38; c=mix(c,mudC*(.75+.3*t),st(1.-mud*(.34+lo),q)*.94); } c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dd)*.93*fogK);
    gl_FragColor=vec4(c,1.); }`,Hr=class i{constructor(){let t=this.u={...Ei,bones:{value:Array.from({length:nf},()=>new be)},pal:{value:Array.from({length:sf},()=>new Gt)},jerB:{value:new Gt},helB:{value:new Gt},mudC:{value:$s("#6b4326")},pat:{value:0},mud:{value:0},tex:{value:null},line:{value:0},fade:{value:1}};this.mat=new Fe({uniforms:t,vertexShader:ef,fragmentShader:A_,side:Ie}),this.out=new Fe({uniforms:Object.assign({},t,{line:{value:.0125},ink:{value:new Gt}}),vertexShader:ef,fragmentShader:"uniform vec3 ink,sky2; uniform vec2 fogR; uniform float fade,fogK; varying float dd; void main(){ if(fade<.99){ vec2 g=floor(mod(gl_FragCoord.xy,4.)); float b=mod(g.x*2.+g.y*3.+floor(g.y*.5)*g.x,4.)*.25+mod(g.x+g.y*2.,4.)*.0625+.03; if(b>fade) discard; } vec3 c=ink; c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dd)*.93*fogK); gl_FragColor=vec4(c,1.); }",side:Ke}),this.g=new hn,this.a=new Ee(new ge,this.mat),this.b=new Ee(this.a.geometry,this.out),this.a.frustumCulled=this.b.frustumCulled=!1,this.g.add(this.a,this.b),this.g.scale.setScalar(1.32),this.up=ut(0,1,0),this.q=0,this.dab=0,this.hs=.6,this.hv=0,this.cv=document.createElement("canvas"),this.cv.width=256,this.cv.height=128,t.tex.value=new Mr(this.cv),t.tex.value.anisotropy=4}dress(t,e){let n=[t.body,t.helmet,t.hair].join();this.key!==n&&(this.key=n,this.a.geometry=this.b.geometry=T_(t));let s=this.u.pal.value,r=(p,x)=>s[p].copy($s(x)),a=t.legs===1;r(0,_e[t.jer]),r(1,_e[t.jer]),r(2,_e[t.leg]),r(3,a?Ys[t.skin]:_e[t.leg]),r(4,a?_e[t.jer2]:_e[t.leg]),r(5,_e[t.hel]),r(6,Ys[t.skin]),r(7,Vr[t.hairC]),r(8,_e[t.glove]),r(9,_e[t.glove]),r(10,_e[t.frame]),r(11,_e[t.trim]),r(12,"#22242b"),r(13,"#b9c1c8"),r(14,"#2a2f45"),r(16,"#2b2e37"),r(17,"#f4efe2"),r(18,t.skin>3?"#3a1712":"#8e3a33"),r(19,Ys[t.skin]),this.u.jerB.value.copy($s(_e[t.jer2])),this.u.helB.value.copy($s(_e[t.hel2])),this.u.pat.value=t.pat,this.out.uniforms.ink.value.copy($s(e||"#1a1c26")),this.look=t;let o=this.cv.getContext("2d"),l=t.pat?(dl(_e[t.jer])+dl(_e[t.jer2]))/2:dl(_e[t.jer]),c=l>125,h=c?"#17181d":"#ffffff",f=c?"#ffffff":"#17181d";o.clearRect(0,0,256,128),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let u=(p,x,v,m,d,M)=>{o.font=m,o.lineWidth=M,o.strokeStyle=f,o.strokeText(p,x,v,d),o.fillStyle=h,o.fillText(p,x,v,d)};t.name&&u(t.name,64,21,"800 27px Nunito,sans-serif",116,t.pat?7:.01),u(String(t.num),64,81,"900 88px Nunito,sans-serif",118,t.pat?12:.01),o.fillStyle="#f4efe2",o.fillRect(128,0,128,128),o.fillStyle="#17181d",o.font="900 104px Nunito,sans-serif",o.fillText(String(t.num),192,71,116),this.u.tex.value.needsUpdate=!0}limb(t,e,n,s,r){let a=n.clone().sub(e),o=a.length()||.001;a.multiplyScalar(1/o);let l=ut(0,0,0).crossVectors(a,s).normalize(),c=ut(0,0,0).crossVectors(l,a);this.u.bones.value[t].makeBasis(l,a.multiplyScalar(o),c).setPosition(e).premultiply(r)}static bend(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.995;o>l&&(a.multiplyScalar(l/o),e.copy(t).add(a),o=l);let c=(n*n-s*s+o*o)/(2*o),h=Math.sqrt(Math.max(0,n*n-c*c)),f=a.multiplyScalar(1/o),u=r.clone().addScaledVector(f,-r.dot(f)).normalize();return t.clone().addScaledVector(f,c).addScaledVector(u,h)}pose(t,e,n,s,r){let a=s||ut(0,1,0),o=ut(-Math.sin(t.th),0,Math.cos(t.th));s?o.addScaledVector(a,-o.dot(a)).normalize():(o.y=ht(t.vy/Math.max(14,t.v),-.7,.5)*.7,o.normalize()),this.up.lerp(a,r?1:Math.min(1,e*9)).normalize();let l=ut(0,0,0).crossVectors(this.up,o).normalize(),c=ut(0,0,0).crossVectors(o,l),h=this.u.bones.value,f=this.look&&this.look.body===1;this.g.position.set(-t.x,t.y,t.z),this.g.quaternion.setFromRotationMatrix(new be().makeBasis(l,c,o));let u=t.rot?t.rot.a*6.283:0,p=t.rot?t.rot.k:"",x=p==="whip",v=t.done&&t.pos<4&&!t.air&&t.v<36,m=t.v<.6&&!t.done&&!t.air,d=t.gas||0,M=t.lean,T=p==="back"?-u:p==="front"?u:0,b=p==="spin"?u:0,S=M*(t.air?.3:.62);t.tumble>0&&(T=(1.15-t.tumble)*11,S+=Math.sin(t.tumble*8)*.8);let _=ze(0,.85,0,T,b,S).multiply(ze(0,-.85,0)),g=!t.air&&!v&&!m&&d>.1,y=x?ze(-Math.sin(u)*.42,.12,.42-Math.cos(u)*.42,0,u,0):ze(0,0,0,0,0,g?Math.sin(t.pedal)*.055:m?-.05:-M*.06),C=_.clone().multiply(y);h[0].copy(C),this.wr=(this.wr||0)+t.v*e/di*.75;let E=ht(-M*.1-(t.slide||0)*Math.sign(M)*-.4,-.4,.4);h[1].copy(C).multiply(ze(0,Kd.y,Kd.z,this.wr));let D=C.clone().multiply(ze(Ln.x,Ln.y,Ln.z,-Qd)).multiply(ze(0,0,0,0,E,0)).multiply(ze(0,0,0,Qd));h[2].copy(D),h[3].copy(D).multiply(ze(0,jd.y-Ln.y,jd.z-Ln.z,this.wr));let k=t.air||t.v<1||d<.02?Math.round((t.pedal||0)/Math.PI)*Math.PI:t.pedal;this.ph=this.ph==null?k:this.ph+(k-this.ph)*Math.min(1,e*16),h[4].copy(C).multiply(ze(0,Zs.y,Zs.z,this.ph));let R=t.air?t.rot&&!x?1:.45:t.airWas?1.1:0;t.airWas=t.air||t.airWas&&this.q<.9,this.q=It(this.q,R,Math.min(1,e*11)),R=this.q;let U=this.gs=It(this.gs||0,v?0:d,Math.min(1,e*6)),O=Math.max(0,U),V=Math.max(0,-U),P=t.air||m?0:Math.sin(n*.021+t.x)*.01*Math.min(1,t.v/20)+(g?Math.abs(Math.sin(this.ph))*.018:0),z=g?Math.sin(this.ph)*.02:0,H=ut(z+M*-.05,(v||m?1:1.09-O*.05)-R*.17-V*.07+P,(v||m?-.24:-.28+O*.03)-R*.12-V*.15),q=v?-.12:m?.55:.86+O*.3-V*.2+R*.12,rt=f?.485:.5,mt=-M*.12,Lt=ut(mt,Math.cos(q),Math.sin(q)).normalize(),K=ut(0,-Math.sin(q),Math.cos(q)),gt=H.clone().addScaledVector(Lt,.43),Rt=ut(0,0,0).crossVectors(Lt,K).normalize();h[6].makeBasis(Rt,Lt,ut(0,0,0).crossVectors(Rt,Lt)).setPosition(H).premultiply(_);{let xe=q*.45,Ze=ut(mt*.5,Math.cos(xe),Math.sin(xe)).normalize(),ce=ut(0,-Math.sin(xe),Math.cos(xe)),N=ut(0,0,0).crossVectors(Ze,ce).normalize();h[5].makeBasis(N,Ze,ut(0,0,0).crossVectors(N,Ze)).setPosition(H).premultiply(_)}let Vt=H.clone().addScaledVector(Lt,rt+.105);this.hy=It(this.hy||0,ht(-M*.55,-.6,.6),Math.min(1,e*6));let bt=v?-.25:m?.05:.12+O*.05+R*.1,Yt=_.clone().multiply(ze(Vt.x,Vt.y,Vt.z+.015,bt,this.hy,M*-.25));h[7].copy(Yt);let Pe=Math.min(1.5,Math.max(.1,q)+(v?.5:.2)+ht(t.v*.014,0,.45))+(t.air?.3:0)+Math.sin(n*.017+t.x)*.09*Math.min(1,t.v/12);this.hv+=(Pe-this.hs)*60*e,this.hv*=Math.exp(-7*e),this.hs=ht(this.hs+this.hv*e,Math.max(0,q)+.12,2);let kt=this.a.geometry.userData.nape||ut(0,0,0);h[8].copy(Yt).multiply(ze(kt.x,kt.y,kt.z,this.hs-bt,0,M*.5+Math.sin(n*.011)*.08*Math.min(1,t.v/12)));let me=M>0?1:-1,Te=!t.air&&!v&&t.tumble<=0&&Math.abs(M)>.5&&t.v<24?ye(.5,.85,Math.abs(M)):0;this.dab=It(this.dab,Te,Math.min(1,e*9)),Te>.05&&(this.ds=me);let se=f?.152:.182,Ue=ut(0,0,1);for(let[xe,Ze,ce]of[[-1,0,0],[1,1,1]]){let N=-xe,st=H.clone().addScaledVector(Lt,.425).add(ut(N*se,0,0)),pt=ut(N*.355,1.052-Ln.y,.338-Ln.z).applyMatrix4(new be().copy(_).invert().multiply(D));x&&(pt=ut(N*.32,1.14,.4)),v&&(pt=ut(N*(.42+.05*Math.sin(n*.009)),2+.07*Math.sin(n*.013+xe),.02)),m&&xe>0&&t.wave&&(pt=ut(N*.42,1.95,.12));let Ct=f?.27:.285,Dt=f?.265:.28,F=i.bend(st,pt,Ct,Dt,ut(N*.8,v?.1:.35-R*.2,-.45));this.limb(9+ce,st,F,Ue,_),this.limb(11+ce,F,pt,Ue,_);{let it=pt.clone().sub(F).normalize(),tt=v?it:ut(0,-.25,1).normalize(),ot=ut(0,0,0).crossVectors(ph,tt).normalize();if(v){let dt=ut(0,0,1);ot.crossVectors(dt,tt).normalize(),h[13+ce].makeBasis(ot,dt,tt).setPosition(pt).premultiply(_)}else h[13+ce].makeBasis(ot,ut(0,0,0).crossVectors(tt,ot),tt).setPosition(pt.clone().add(ut(0,.018,-.02))).premultiply(_)}let Zt=this.ph+(N>0?0:Math.PI),Ht=ut(N*.15,Zs.y-Math.sin(Zt)*.165,Zs.z+Math.cos(Zt)*.165),$t=new be().copy(_).invert().multiply(C),lt=Ht.clone().applyMatrix4($t);h[21+ce].copy(C).multiply(ze(Ht.x,Ht.y,Ht.z));let ne=lt.clone().add(ut(0,.115,-.03)),Nt=ut(0,-.12,1);if(x&&(ne=ut(N*.2,.68,-.42),Nt=ut(0,-.7,.7)),m&&N<0&&(ne=ut(-.3,.09,.06),Nt=ut(-.2,0,1)),this.dab>.02&&N===-(this.ds||1)){let it=ut(N*.42,.34,.42);ne.lerp(it,this.dab),Nt.lerp(ut(N*.35,.35,1),this.dab)}let Ot=H.clone().add(ut(N*.092,-.035,0)),I=f?.415:.42,w=f?.415:.425,X=i.bend(Ot,ne,I,w,ut(N*(.34+R*.3+(v?.1:0)),.35,1));this.limb(15+ce,Ot,X,Ue,_),this.limb(17+ce,X,ne,ut(N*.15,.3,1),_);{let it=Nt.normalize(),tt=ut(0,0,0).crossVectors(ph,it).normalize();h[19+ce].makeBasis(tt,ut(0,0,0).crossVectors(it,tt),it).setPosition(ne.clone().add(ut(0,-.062,.02))).premultiply(_)}}}};var jn=(i,t,e)=>new $(i,t,e),rf=i=>i.r*.3+i.g*.59+i.b*.11,E_=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches),Xi=(i,t,e,n,s,r,a,o)=>({cov:i,grey:t,rain:e,mist:n,wind:s,storm:r,bow:a,sun:o}),ps={sun:Xi(.26,0,0,0,.3,0,0,1),clouds:Xi(.62,.1,0,0,.45,0,0,1),windy:Xi(.5,.05,0,0,1,0,0,1),grey:Xi(.95,.72,0,.12,.4,0,0,0),rain:Xi(.95,.8,.65,.22,.5,0,0,0),storm:Xi(1,1,1,.28,.9,1,0,0),mist:Xi(.16,.5,0,1,.06,0,0,.75),clearing:Xi(.5,.1,.16,.05,.4,0,1,1)},gh={sun:26,clouds:24,windy:11,grey:8,rain:14,storm:7,mist:10},R_={sun:["clouds","windy"],clouds:["rain","sun","grey"],windy:["clouds","rain"],grey:["rain","clouds"],rain:["clearing","storm"],storm:["rain","clearing"],mist:["sun","clouds"],clearing:["sun"]},af=(i,t)=>({sun:t?"Clear night":"Sunny",clouds:t?"Passing clouds":"Sun and clouds",windy:"Windy",grey:"Overcast",rain:"Rain",storm:"Thunderstorm",mist:"Mist",clearing:"Clearing up"})[i];function xh(i,t){let e=t||Math.random,n=Object.keys(gh).filter(o=>o!==i),s=e()*n.reduce((o,l)=>o+gh[l],0),r=n[0];for(let o of n)if(s-=gh[o],s<=0){r=o;break}let a=R_[r];return{now:r,next:e()<.5?a[Math.floor(e()*a.length)]:null,at:10+e()*20}}function C_(){let i=an(77),t=[],e=[],n=[],s=60,r=Array.from({length:s},(o,l)=>({az:l*.618034%1*6.2832,el:.13+Math.pow(i(),1.25)*.5,id:l*.754877%1})).sort((o,l)=>o.el-l.el);for(let o of r){let l=It(.075,.2,(o.el-.13)/.5)*(.75+i()*.6),c=4+Math.floor(i()*3),h=[];for(let f=0;f<c;f++){let u=(f+.5)/c*2-1,p=(.3+.34*(1-u*u))*(.8+i()*.4);h.push([u*.95,p*.42,p])}for(let f=0;f<3;f++)for(let[u,p,x]of h){let v=[1,.9,.62][f],m=-[0,.035,.11][f],d=[0,.1,.24][f],M=[0,.11,.3][f]+(f?Math.sin(u*7+o.az)*.03:0);for(let T=0;T<18;T++)for(let[b,S]of[[0,0],[1,T],[1,T+1]]){let _=S/18*6.2832;t.push(u+m+b*Math.cos(_)*x*v,Math.max(M,p+d+b*Math.sin(_)*x*v),0),e.push(o.az,o.el,l,o.id),n.push(f)}}}let a=new ge;return a.setAttribute("position",new Kt(t,3)),a.setAttribute("ac",new Kt(e,4)),a.setAttribute("tone",new Kt(n,1)),a}var I_=14,P_=10;function L_(i){let t=an(i),e=[],n=[],s=[],r=[],a=[];for(let c=0;c<I_;c++){let h=Math.ceil(c/2),f=c&1?1:-1,u=[f*h*1.9+(t()-.5)*.5,(t()-.5)*.5,-h*1.7+(t()-.5)*.5],p=[(t()-.5)*13,(t()-.5)*5.5,(t()-.5)*11],x=t()*6.28,v=.85+t()*.3,m=(...d)=>{for(let[M,T,b,S]of d)e.push(M,T,b),n.push(S||0),s.push(...u),r.push(...p),a.push(x,v)};for(let d of[-1,1])m([0,.02,.17],[0,.02,-.13],[d*.42,.02,.17,d]),m([0,.02,-.17],[d*.42,.02,-.17,d],[d*.42,.02,.17,d]),m([d*.42,.02,.17,d],[d*.42,.02,-.17,d],[d,.02,-.2,d*2]);m([0,0,.42],[.075,0,0],[0,.07,-.05]),m([0,0,.42],[0,.07,-.05],[-.075,0,0]),m([.075,0,0],[0,.01,-.3],[-.075,0,0]),m([0,.01,-.2],[.1,.01,-.46],[-.1,.01,-.46])}let o=new ge,l=(c,h,f)=>o.setAttribute(c,new Kt(h,f));return l("position",e,3),l("wg",n,1),l("ov",s,3),l("ol",r,3),l("ph",a,2),o}var D_={geese:{n:[7,11],size:3.2,hz:6.5,glide:.1,vee:1,sp:11,up:[26,38],gap:1.45},gulls:{n:[4,8],size:3,hz:4.6,glide:.55,vee:0,sp:9,up:[19,32],gap:1.3},small:{n:[10,14],size:1.15,hz:15,glide:.35,vee:0,sp:13,up:[16,28],gap:.6},hawk:{n:[1,2],size:3.4,hz:3.4,glide:.88,vee:0,sp:9,up:[24,34],gap:1},burst:{n:[9,14],size:1.2,hz:17,glide:0,vee:0,sp:15,up:[0,0],gap:.22}},N_=i=>i.U.sky2.value,fl=class{constructor(t,e){this.s=t,this.U=e,this.w=Object.assign({},ps.sun),this.base={},this.wet=0,this.drift=0,this.fl=0,this.bt=5;let n=(s,r,a)=>{let o=new Ee(s,r);return o.frustumCulled=!1,o.renderOrder=a,t.add(o),o};this.cu={cov:{value:0},dr:{value:0},big:{value:1},k0:{value:new Gt},k1:{value:new Gt},k2:{value:new Gt},sky2:e.sky2,haze:{value:0}},this.cl=n(C_(),new Fe({uniforms:this.cu,side:Ie,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec4 ac; attribute float tone; uniform float cov,dr,big; varying float t,e; void main(){ t=tone; float g=smoothstep(0.,.14,cov-ac.w*.96)*ac.z*big; float el=ac.y+position.y*g*.62, az=ac.x+dr*(.35+ac.y*2.)+position.x*g/cos(ac.y); e=el; vec3 d=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el)); gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d*800.,1.); gl_Position.z=gl_Position.w*.9999; }",fragmentShader:"precision highp float; varying float t,e; uniform vec3 k0,k1,k2,sky2; uniform float haze; void main(){ vec3 c=t<.5?k0:t<1.5?k1:k2; gl_FragColor=vec4(mix(c,sky2,clamp(haze+.35*smoothstep(.3,.1,e),0.,1.)),1.); }"}),-.9);{let r=[],a=[],o=[],l=an(9);for(let h=0;h<1e3;h++){let f=[l(),l(),l()];for(let[p,x]of[[-1,0],[1,0],[-1,1],[1,1]])r.push(...f),a.push(p,x);let u=h*4;o.push(u,u+1,u+2,u+1,u+3,u+2)}let c=new ge;c.setAttribute("position",new Kt(r,3)),c.setAttribute("cn",new Kt(a,2)),c.setIndex(o),this.ru={off:{value:jn(0,0,0)},ap:{value:jn(0,-1,0)},col:{value:new Gt},al:{value:0}},this.RN=1e3,this.rn=n(c,new Fe({uniforms:this.ru,transparent:!0,depthWrite:!1,side:Ie,vertexShader:"attribute vec2 cn; uniform vec3 off,ap; varying float a; const vec3 B=vec3(26.,17.,34.); void main(){ vec3 r=mod(position*B-off,B)-B*.5; vec3 e=r+ap*(cn.y-.5)*.034; float d=length(r); vec3 s=normalize(cross(ap,r)+1e-4); e+=s*cn.x*(.006+d*.0011); a=smoothstep(1.6,4.,d)*smoothstep(17.,11.,d); gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+e,1.); }",fragmentShader:"uniform vec3 col; uniform float al; varying float a; void main(){ gl_FragColor=vec4(col,a*al); }"}),20)}this.ou={add:{value:new Gt(0,0,0)},mul:{value:1}},this.ov=n(new $n(2,2),new Fe({uniforms:this.ou,transparent:!0,depthTest:!1,depthWrite:!1,blending:xo,blendSrc:_o,blendDst:Cr,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform vec3 add; uniform float mul; void main(){ gl_FragColor=vec4(add,mul); }"}),30),this.fk=[3,5,8].map(s=>{let r={t:{value:0},vee:{value:1},gap:{value:1},sz:{value:1},hz:{value:6},gl:{value:0},rest:{value:0},c:{value:new Gt},sky2:Ei.sky2,fogR:Ei.fogR},a=n(L_(s),new Fe({uniforms:r,side:Ie,vertexShader:"attribute float wg; attribute vec3 ov,ol; attribute vec2 ph; uniform float t,vee,gap,sz,hz,gl,rest; varying float dd; void main(){ float k=ph.y*sz, a=t*hz+ph.x; float g=smoothstep(gl-.15,gl+.15,.5+.5*sin(t*.55+ph.x*1.7)); float f=sin(a)*g+.18*(1.-g), f2=sin(a-.9)*g+.3*(1.-g); vec3 p=position; float w=abs(wg); if(w>.5&&w<1.5) p.y+=.42*f*.85; if(w>1.5){ p.y+=.42*f*.85+.58*f2*.95; p.x*=1.-.16*abs(f2); } if(w>.5) p=mix(p,vec3(p.x*.2,p.y*.2+.05,p.z-.15),rest); vec3 o=mix(ol,ov,vee)*gap; o+=vec3(sin(t*.9+ph.x*3.),sin(t*1.3+ph.x*5.)*.6,cos(t*.7+ph.x*2.))*.55*(1.-rest)*(1.-vee*.6); o.y*=1.-rest; p.y+=-f*.05; vec4 q=viewMatrix*modelMatrix*vec4(p*k+o,1.); dd=length(q.xyz); gl_Position=projectionMatrix*q; }",fragmentShader:"uniform vec3 c,sky2; uniform vec2 fogR; varying float dd; void main(){ gl_FragColor=vec4(mix(c,sky2,smoothstep(fogR.x,fogR.y,dd)*.93),1.); }"}),0);return a.visible=!1,{m:a,u:r,on:!1}})}load(t,e,n){this.M=t,this.base=n,this.night=rf(n.sky2)<.42,this.U.night.value=this.night?1:0,this.fk.forEach(s=>{s.on=s.m.visible=!1}),this.nb=1.5+Math.random()*2,this.ns=90+Math.random()*160,this.seen=0,this.t=0,this.fc||this.plan({now:"sun"}),this.put(1)}plan(t){this.fc=t,this.now=t.now,this.w=Object.assign({},ps[t.now]),this.to=ps[t.now],this.wet=this.w.rain>.4?1:0,this.turned=!1,this.bt=3+Math.random()*4,this.fl=0,this.th=0,this.M&&this.put(1)}turn(t){this.now=t,this.to=ps[t]}put(){let t=this.w,e=this.U,n=this.base,s=t.grey,r=(f,u,p,x)=>{let v=rf(u)*x;return f.setRGB(It(u.r,v*.9,p),It(u.g,v*.97,p),It(u.b,v*1.06,p)),f};if(!n.sky1)return;let a=s*.86;r(e.sky1.value,n.sky1,a,.86),r(e.sky2.value,n.sky2,a,.95);for(let f of["f0","f1","f2"])r(e[f].value,n[f],a*.8,.95);if(t.mist>.1){let f=ye(.1,1,t.mist);for(let u of["f0","f1","f2"])e[u].value.lerp(e.sky2.value,f*.8);e.sky1.value.lerp(e.sky2.value,f*.6)}e.sunV.value=t.sun,e.bow.value=t.bow,e.dull.value=s,e.fogR.value.set(It(190,26,t.mist),It(540,215,Math.pow(t.mist,.7)));let o=this.cu,l=this.night?.3:.86,c=e.sky2.value,h=e.sky1.value;return o.k2.value.copy(c).lerp(new Gt(1,1,1),l*(1-s*.75)),o.k1.value.copy(c).lerp(new Gt(1,1,1),l*.5*(1-s*.8)),o.k0.value.copy(c).lerp(h,.42+.4*s),this.night||o.k0.value.lerp(o.k1.value,.25*(1-s)),o.cov.value=t.cov,o.big.value=1+.75*ye(.65,1,t.cov),o.haze.value=t.mist*.5,this.ru.col.value.copy(c).lerp(new Gt(1,1,1),.6),this.dk=1-s*.18-t.storm*.17,this}spawn(t,e,n){let s=this.w,r=Math.random,a=n==="burst",o=this.night?["hawk","small","geese"]:s.wind>.8?["gulls","gulls","small"]:["geese","geese","gulls","gulls","small","hawk"],l=a?"burst":o[Math.floor(r()*o.length)],c=D_[l],h=t.u,f=c.n[0]+Math.floor(r()*(c.n[1]-c.n[0]+1)),u=this.M,p=this.hd==null?u.head(e.s):this.hd,x=-Math.sin(p),v=Math.cos(p),m=r()<.5?-1:1;t.key=l,t.on=!0,t.t=0,t.K=c,t.m.geometry.setDrawRange(0,f*P_*3),h.vee.value=c.vee,h.gap.value=c.gap,h.sz.value=c.size,h.hz.value=c.hz,h.gl.value=c.glide,h.rest.value=0,t.flush=!1,t.h=It(c.up[0],c.up[1],r()),t.sd=m;let d=this.night||l==="gulls"&&s.grey>.4;if(h.c.value.copy(d?this.base.pale:this.base.ink),l==="gulls"&&!d&&h.c.value.lerp(this.base.pale,0),a){let M=Math.min(u.finish-30,e.s+70+r()*25),T=m*(Jt+5+r()*5),b=u.at(M,T);t.p=jn(-b[0],u.ground(M,T)+.12,b[1]),t.v=jn(0,0,0),t.s0=M,h.rest.value=1,t.m.rotation.set(0,r()*6,0)}else if(l==="hawk")t.c=jn(-e.x+x*95-v*m*12,0,e.z+v*95+x*m*12),t.a=r()*6.28,t.p=t.c.clone(),t.p.y=e.y+t.h,t.v=jn(x*e.v*.55,0,v*e.v*.55);else{let M=66+r()*38,T=9+M*.36,b=Math.max(5,e.v)*.82;t.p=jn(-e.x+x*M+v*m*T,e.y+t.h,e.z+v*M-x*m*T),t.v=jn(-v*m*c.sp+x*b,0,x*m*c.sp+v*b)}t.m.visible=!0,this.seen++}birds(t,e,n){let s=this.w,r=Math.random;if(this.nb-=t*(s.storm>.4?0:s.rain>.4?.25:s.mist>.6?.6:1),this.nb<=0){let a=this.fk.slice(0,2).find(o=>!o.on);a&&this.spawn(a,e),this.nb=2+r()*5.5}n&&e.s>this.ns&&!this.fk[2].on&&s.storm<.4&&(this.spawn(this.fk[2],e,"burst"),this.ns=e.s+200+r()*260);for(let a of this.fk){if(!a.on)continue;a.t+=t,a.u.t.value+=t;let o=a.m;if(a.key==="burst"){if(!a.flush&&a.s0-e.s<34){a.flush=!0,a.t=0;let l=this.M.head(a.s0);a.v.set(-Math.sin(l)*13-Math.cos(l)*a.sd*5,5,Math.cos(l)*13-Math.sin(l)*a.sd*5),a.m.rotation.set(0,Math.atan2(a.v.x,a.v.z),0),a.m.rotation.order="YXZ",a.m.rotation.x=-.75,Xt.flutter(ht(1-Math.abs(a.s0-e.s)/60,.2,1))}a.flush&&(a.v.y=Math.min(9,a.v.y+t*5),a.u.rest.value=Math.max(0,1-a.t*6),a.u.gap.value=.22+Math.min(1.1,a.t*.45)),(a.t>9&&a.flush||e.s>a.s0+40&&a.t>4||!a.flush&&a.t>30)&&(a.on=o.visible=!1)}else if(a.key==="hawk")a.a+=t*.55*a.sd,a.c.addScaledVector(a.v,t),a.p.set(a.c.x+Math.cos(a.a)*17,It(a.p.y,e.y+a.h,Math.min(1,t*.6)),a.c.z+Math.sin(a.a)*17),o.rotation.set(0,Math.atan2(-Math.sin(a.a)*a.sd,Math.cos(a.a)*a.sd),.38*a.sd,"YXZ"),a.t>15&&(a.on=o.visible=!1);else{a.p.y=It(a.p.y,e.y+a.h+Math.sin(a.t*.5)*2,Math.min(1,t*.7)),o.rotation.set(-.12,Math.atan2(a.v.x,a.v.z),0,"YXZ");let l=a.p.x+e.x,c=a.p.z-e.z;a.t>16||Math.hypot(l,c)>260?a.on=o.visible=!1:!a.cry&&a.t>1.5&&r()<t*.5&&Xt.call(a.key,ht(1.2-Math.hypot(l,c)/170,.15,.9))}(a.key!=="hawk"&&a.key!=="burst"||a.flush)&&a.p.addScaledVector(a.v,t),o.position.copy(a.p)}}update(t,e,n,s,r,a,o){o&&o.hd!=null&&(this.hd=o.hd),o&&o.cl.spray.copy(N_(this)).lerp(this.cu.k2.value,.35);let l=this.w,c=this.U,h=this.fc,f=a==="ride"&&s.t>0;this.t+=f?t:0,f&&h.next&&!this.turned&&this.t>h.at&&(this.turned=!0,this.turn(h.next));{let S=Math.min(1,t*.45);for(let _ in l)l[_]=Math.abs(this.to[_]-l[_])<.004?this.to[_]:It(l[_],this.to[_],S)}this.put();let u=1-ye(.1,.6,r);this.wet=ht(this.wet+t*(l.rain>.3?.13*l.rain:-.03),0,1),c.wet.value=this.wet*u,c.rain.value=l.rain*u,this.drift+=t*(.004+l.wind*.022),this.cu.dr.value=this.drift,this.cl.visible=r<.5;let p=this.pc?jn(ht((n.position.x-this.pc.x)/Math.max(t,.004),-60,60),ht((n.position.y-this.pc.y)/Math.max(t,.004),-40,40),ht((n.position.z-this.pc.z)/Math.max(t,.004),-60,60)):jn(0,0,0);this.pc=n.position.clone(),a!=="ride"&&p.set(0,0,0),this.cv=(this.cv||p).lerp(p,Math.min(1,t*6));let x=jn(l.wind*8,-21,l.wind*2.5);this.rt=(this.rt||0)+t;let v=this.ru.off.value,m=[26,17,34],d=[n.position.x,n.position.y,n.position.z];if(this.rp=(this.rp||[0,0,0]).map((S,_)=>(S+[x.x,x.y,x.z][_]*t)%m[_]),v.set(...d.map((S,_)=>((S-this.rp[_])%m[_]+m[_])%m[_])),this.ru.ap.value.copy(x).sub(this.cv),this.ru.al.value=(.3+.14*l.rain)*u*ye(.02,.2,l.rain),this.rn.visible=l.rain>.02&&u>.02,this.rn.geometry.setDrawRange(0,Math.floor(this.RN*ht(l.rain,0,1))*6),l.storm>.6&&u>.9&&(this.bt-=t,this.bt<=0)){this.bt=8+Math.random()*7;let S=.3+Math.random();this.fl=1,this.th=S,this.tv=1.2-S*.45;let _=this.M.head(s.s)*-1;c.bolt.value.set(_+(Math.random()-.5)*.7,1,Math.random()*50)}this.th>0&&(this.th-=t,this.th<=0&&Xt.thunder(this.tv)),this.fl=Math.max(0,this.fl-t*1.7);let M=this.fl*this.fl;c.bolt.value.y=ye(.12,.4,this.fl);let T=E_()?0:M*.2,b=It(1,this.dk,u);if(this.ou.add.value.setRGB(T*.92+.012*l.grey*u,T*.96+.02*l.grey*u,T+.04*l.grey*u),this.ou.mul.value=b,this.ov.visible=b<.995||T>.004,r<.3?this.birds(t,s,f):this.fk.forEach(S=>{S.m.visible=S.on=!1}),l.wind>.7&&l.rain<.3&&f&&o&&Math.random()<t*16){let S=this.M.head(s.s),_=8+Math.random()*22,g=-14+Math.random()*16,y=[o.cl.hot,o.cl.lit,o.cl.d0][Math.floor(Math.random()*3)];o.puff(-s.x-Math.sin(S)*_+Math.cos(S)*g,s.y+.6+Math.random()*4,s.z+Math.cos(S)*_+Math.sin(S)*g,9+Math.random()*5,1+Math.random()*1.5,3,.1+Math.random()*.1,1.3+Math.random(),y,.9)}Xt.weather(l.rain*u,l.wind*u)}};var Dn=i=>new Gt(i).convertLinearToSRGB(),xn=(i,t,e)=>new $(i,t,e),Bn=xn(-.62,.44,.65).normalize(),of="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",lf=i=>Math.atan2(Math.sin(i),Math.cos(i)),pl=class{constructor(t){this.c=t;let e=this.r=new cl({canvas:t,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=is,this.pr=Math.min(devicePixelRatio||1,1.75),e.setPixelRatio(this.pr),this.s=new Bs,this.cam=new cn(60,1,.3,6e3),this.cp=xn(0,0,0),this.ct=xn(0,0,0),this.shake=0,this.slow=0,this.bf=0,this.cl={},this.d=new Rn,this.mk()}size(){let t=this.c.clientWidth,e=this.c.clientHeight;t&&(t!==this.w||e!==this.h)&&(this.w=t,this.h=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}mk(){let t=this.u={sun:{value:Bn},fogK:Ei.fogK,fogR:Ei.fogR,sunV:{value:1},bow:{value:0},dull:{value:0},wet:{value:0},rain:{value:0},night:{value:0},bolt:{value:xn(0,0,0)},front:{value:1e6},map:{value:0},tm:{value:0},fin:{value:0},sta:{value:0},c0:{value:new Gt("#35d07f")},c1:{value:new Gt("#ffc23c")},c2:{value:new Gt("#ff4b3a")}};for(let a of["sky1","sky2","sunC","f0","f1","f2","lit","mid","shade","hot","d0","d1","pale","ink"])t[a]=a==="sky2"?Ei.sky2:{value:new Gt};this.sky=new Ee(new wi(900,32,20),new Fe({side:Ke,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 sky1,sky2,sunC,f0,f1,f2,sun,bolt; uniform float sunV,bow,night,tm; vec3 band(float e){ float k=floor(clamp(1.-e/.62,0.,.999)*7.)/6.; return mix(sky1,sky2,k);}
      float h1(float x){ return fract(sin(x*127.1)*43758.5); } float rg(float a,float f,float s){ float K=floor(f*6.28),x=(a/6.2831853+.5)*K,i=floor(x),u=fract(x),j=i*2.+floor(u*2.); return mix(h1(mod(i,K)+s),h1(mod(i+1.,K)+s),u)*.65+mix(h1(mod(j,2.*K)+s+90.),h1(mod(j+1.,2.*K)+s+90.),fract(u*2.))*.35; }
      void main(){ vec3 n=normalize(d); float e=n.y, a=atan(n.x,n.z); vec3 c=band(e+.12); float s=acos(clamp(dot(n,normalize(vec3(sun.x*.62,.2,sun.z))),-1.,1.)); float w=fwidth(s); 
        if(night>.5&&e>.02){ vec2 g=vec2(a*22.,e*24.), i=floor(g); float r=h1(i.x*3.1+i.y*17.7); if(r>.72){ vec2 q=fract(g)-vec2(.2+.6*h1(i.x+i.y*9.),.2+.6*h1(i.y+i.x*5.)); c=mix(c,sunC,(1.-smoothstep(.05,.09,length(q*vec2(cos(e),1.))/(.5+r*.6)))*(.35+.4*(.5+.5*sin(tm*1.5+r*90.)))*sunV); } }
        vec3 sd=normalize(vec3(sun.x*.62,.2,sun.z)), sx=normalize(cross(vec3(0,1,0),sd)), sy=cross(sd,sx); float an=atan(dot(n,sy),dot(n,sx)), dy=1.-night; float ry=smoothstep(-.12,.12,sin(an*11.+tm*.13)); c=mix(c,sunC,sunV*((1.-smoothstep(.185-w,.185+w,s))*.34+(1.-smoothstep(.27-w,.27+w,s))*.20+dy*ry*.17*(1.-smoothstep(.27,.95,s)))); c=mix(c,sunC,sunV*(1.-smoothstep(.125-w,.125+w,s)));
        if(bow>.01){ float az=atan(sd.x,sd.z)+1.3, q=(acos(clamp(dot(n,normalize(vec3(sin(az),-.16,cos(az)))),-1.,1.))-.44)/.115; if(q>0.&&q<1.){ int k=int((1.-q)*6.); vec3 b=k==0?vec3(.91,.30,.25):k==1?vec3(.97,.60,.27):k==2?vec3(.98,.84,.36):k==3?vec3(.42,.76,.45):k==4?vec3(.30,.60,.88):vec3(.55,.42,.80); c=mix(c,b,bow*.62*smoothstep(0.,.03,q)*smoothstep(1.,.97,q)); } }
        if(bolt.y>.01&&e<.62){ float j=(h1(floor(e*22.)+bolt.z)*(1.-fract(e*22.))+h1(floor(e*22.)+1.+bolt.z)*fract(e*22.)-.5)*.13+(h1(floor(e*70.)+bolt.z)*(1.-fract(e*70.))+h1(floor(e*70.)+1.+bolt.z)*fract(e*70.)-.5)*.035; float x=a-bolt.x; x=abs(atan(sin(x),cos(x))-j); float x2=a-bolt.x; x2=abs(atan(sin(x2),cos(x2))-j-(.34-e)*.45); float b=1.-smoothstep(.004,.0075,x); if(e<.34) b=max(b,1.-smoothstep(.002,.005,x2)); c=mix(c,mix(sky2,vec3(1.),.35),bolt.y*.4); c=mix(c,vec3(1.,1.,.94),b*bolt.y); }
        float y=e+.13; float w2=fwidth(e)*1.2; c=mix(f0,c,smoothstep(-w2,w2,y-.05-rg(a,7.,2.)*.13)); c=mix(f1,c,smoothstep(-w2,w2,y-.02-rg(a,9.,31.)*.105)); c=mix(f2,c,smoothstep(-w2,w2,y+.005-rg(a,13.,77.)*.075)); c=mix(c,sky2,smoothstep(-.10,-.27,e)*.95); gl_FragColor=vec4(c,1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.s.add(this.sky),this.grass=new Fe({uniforms:t,vertexShader:"attribute float sh; varying vec3 n,w; varying float s; void main(){ n=normal; s=sh; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying float s; uniform vec3 lit,mid,shade,sky2,sun; uniform float fogK,dull; uniform vec2 fogR; ${of}
      void main(){ vec3 N=normalize(n); float dist=length(cameraPosition-w); float g=(vn(w.xz*vec2(.9,.9))-.5)*.14+(vn(w.xz*.17)-.5)*.24; float d=mix(dot(N,sun)*mix(.42,1.,s),.40,dull*.62)+g; float a=max(fwidth(d),.006); vec3 c=mix(shade,mid,smoothstep(.27-a,.27+a,d)); c=mix(c,lit,smoothstep(.47-a,.47+a,d)); float near=smoothstep(75.,6.,dist); c*=1.+(vn(w.xz*vec2(5.,5.))-.5)*.28*near;
        c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.92,1.,1.04),dull*.34); c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dist)*.93*fogK); gl_FragColor=vec4(c,1.); }`}),this.dirt=new Fe({uniforms:t,side:Ie,vertexShader:"attribute vec2 sd; attribute float lv,kick,sh; varying vec2 p; varying vec3 n,w; varying float l,q,s; void main(){ p=sd; l=lv; q=kick; s=sh; n=normal; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec2 p; varying vec3 n,w; varying float l,q,s; uniform vec3 d0,d1,pale,ink,hot,sky2,lit,mid,shade,sun,c0,c1,c2,sky1; uniform vec2 fogR; uniform float wet,rain,tm,fogK,front,map,fin,sta,dull; ${of}
      void main(){ float at=abs(p.y); if(p.x>front) discard; vec3 N=normalize(n); float dist=length(cameraPosition-w), near=smoothstep(75.,6.,dist); float ed=${Jt.toFixed(1)}+.35+(vn(vec2(p.x*.35,p.y*.2))-.5)*1.5+(vn(w.xz*2.1)-.5)*.6; float ae=max(fwidth(at),.03);
        float r1=vn(vec2(p.y*2.1,p.x*.13)), r2=vn(vec2(p.y*6.,p.x*.45)); float d=mix(dot(N,sun)*mix(.45,1.,s),.44,dull*.62)+(vn(w.xz*.8)-.5)*.12, a=max(fwidth(d),.006);
        vec3 c=mix(d1,d0,smoothstep(.24-a,.24+a,d+.06)); c=mix(c,mix(d0,pale,.28),smoothstep(.62,.66,d+r1*.26)); c=mix(c,mix(d0,d1,.55),smoothstep(.60,.72,r1)*.55); c*=1.+(r2-.5)*.24*near; c=mix(c,mix(d1,pale,.5),step(.985,h2(floor(vec2(p.y*6.,p.x*3.5))))*near);
        if(wet>.01){ c*=mix(1.,.74,wet*step(at,ed)); if(q<.02){ float pn=vn(vec2(p.x*.11+3.,p.y*.42))*.75+vn(vec2(p.x*.5,p.y*1.3))*.25, th=.95-.27*wet, pa=max(fwidth(pn),.004), pd=smoothstep(th-pa,th+pa,pn)*step(at,ed); vec3 wc=mix(sky1,sky2,smoothstep(4.,45.,dist)); wc=mix(wc,vec3(1.),step(.72,vn(vec2(p.x*.9+tm*.4,p.y*3.)))*.16); if(rain>.02&&near>.05){ vec2 rc=w.xz*1.5, ri=floor(rc); float rh=h2(ri), rt=fract(tm*1.3+rh), rr=length(fract(rc)-vec2(.35+.3*h2(ri+7.),.35+.3*h2(ri+3.))); wc=mix(wc,vec3(1.),(1.-smoothstep(.02,.05,abs(rr-rt*.33)))*(1.-rt)*step(1.-rain*.9,h2(ri+11.))*near*.8); } c=mix(c,c*.8,smoothstep(th-.05,th,pn)*step(at,ed)); c=mix(c,wc,pd*.82); } }
        vec3 g=mix(shade,mid,smoothstep(.27-a,.27+a,d)); g=mix(g,lit,smoothstep(.47-a,.47+a,d)); g*=1.+(vn(w.xz*5.)-.5)*.28*near; c=mix(c,d1,(1.-smoothstep(0.,.5,abs(at-ed)))*.5*near); c=mix(c,g,smoothstep(ed-ae,ed+ae,at)*(1.-map));
        if(q>.02&&at<${Jt.toFixed(1)}){ float al=fwidth(p.x*.8), pl=fract(p.x*.8); vec3 wd=mix(mix(d0,pale,.42),mix(d1,ink,.25),1.-smoothstep(.04,.04+al*1.5,pl)); float ch=step(.5,fract(p.x*.42-at*.34)); c=mix(wd,mix(pale,hot,ch),smoothstep(.74,.78,q)); }
        float ck=step(.5,fract(floor(p.x-fin)*.5+floor(p.y)*.5)); if(abs(p.x-fin-1.5)<1.5&&at<ed) c=mix(pale,ink,ck); if(abs(p.x-sta)<.35&&at<ed) c=pale;
        vec3 lc=l<.5?mix(pale,d0,.2):l<1.5?c0:l<2.5?c1:c2; c=mix(c,lc,map*.92); if(map>.5&&at>${(Jt-1).toFixed(1)}) c=mix(c,ink,map);
        c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.92,1.,1.04),dull*.34); c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dist)*.93*fogK); gl_FragColor=vec4(c,1.); }`}),this.sk=new fl(this.s,t),this.bk=Array.from({length:6},()=>{let a=new Hr;return this.s.add(a.g),a});let e=this.m={};e.sha=new nn({color:"#000",transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.blob=new as(new ls(1,18),e.sha,6),this.blob.frustumCulled=!1,this.s.add(this.blob),e.track=new nn({side:Ie,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});{let o=new ge;o.setAttribute("position",new We(new Float32Array(780),3).setUsage(Bc));let l=[];for(let c=0;c<129;c++)l.push(c*2,c*2+1,c*2+2,c*2+1,c*2+3,c*2+2);o.setIndex(l),this.tr=new Ee(o,e.track),this.tr.frustumCulled=!1,this.s.add(this.tr),this.tp=[]}let n=520;this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)};let s=new ge;s.setAttribute("position",new We(this.fx.p,3)),s.setAttribute("sz",new We(this.fx.z,1)),s.setAttribute("co",new We(this.fx.c,3)),this.fx.m=new Fe({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(k*.042,sz*k/max(.8,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ if(length(gl_PointCoord-.5)>.5) discard; gl_FragColor=vec4(c,1.); }"}),this.pt=new vr(s,this.fx.m),this.pt.frustumCulled=!1,this.s.add(this.pt),e.air=new nn({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.air=new as(new mn(.035,.035,5),e.air,40),this.air.frustumCulled=!1;let r=an(5);this.ap=Array.from({length:40},()=>{let a=r()*6.28,o=3.4+r()*6;return[Math.cos(a)*o,Math.sin(a)*o*.8+1.2,r()*60]}),this.airG=new hn,this.airG.add(this.air),this.s.add(this.airG)}load(t,e,n){if(this.world){for(let N of this.tiles||[])N[1].dispose(),N[2].dispose();this.s.remove(this.world),this.world.traverse(N=>{N.geometry&&N.geometry.dispose(),N.dispose&&N.isInstancedMesh&&N.dispose()})}let s=this.world=new hn,r=this.props=new hn;this.s.add(s),s.add(r),this.M=t;let a=this.u,o=(N,st)=>a[N].value.copy(Dn(st)),l=this.d,c=an(t.seed+3);o("sky1",e.sky[0]),o("sky2",e.sky[1]),o("sunC",e.sun),e.far.forEach((N,st)=>o("f"+st,N));for(let N of["lit","mid","shade","hot","d0","d1","pale","ink"])o(N,e[N]),this.cl[N]=Dn(e[N]);a.fin.value=t.finish,a.sta.value=t.start+18,this.m.track.color.copy(Dn(e.d1)).multiplyScalar(.8),this.s.background=a.sky2.value,this.s.fog=new mr(Dn(e.sky[1]),190,520),this.cl.spray=Dn(e.sky[1]).lerp(new Gt(1,1,1),.35);{let N={};for(let st of["sky1","sky2","f0","f1","f2","pale","ink"])N[st]=a[st].value.clone();this.sk.load(t,e,N)}this.looks=n,this.tint=n.map(N=>_e[N.jer]),this.bk.forEach((N,st)=>{N.dress(n[st],e.ink),N.u.mud.value=0,N.u.mudC.value.copy(this.cl.d1).multiplyScalar(.72)});let{C:h,R:f,h:u,ox:p,oz:x}=t,v=new Float32Array(h*f*3),m=new Float32Array(h*f),d=Bn.x*-1/De,M=Bn.z/De;for(let N=0;N<f;N++)for(let st=0;st<h;st++){let pt=N*h+st,Ct=(u[N*h+Math.min(h-1,st+1)]-u[N*h+Math.max(0,st-1)])/(2*De),Dt=(u[Math.min(f-1,N+1)*h+st]-u[Math.max(0,N-1)*h+st])/(2*De),F=Math.hypot(Ct,1,Dt);v[pt*3]=Ct/F,v[pt*3+1]=1/F,v[pt*3+2]=-Dt/F;let Zt=1;for(let Ht=1;Ht<15;Ht++){let $t=Ht*4,lt=Math.round(st+d*$t),ne=Math.round(N+M*$t);if(lt<0||ne<0||lt>=h||ne>=f||(Zt=Math.min(Zt,ht(.5+(u[pt]+.2+Bn.y*$t-u[ne*h+lt])/(.6+$t*.05),0,1)),Zt<=0))break}m[pt]=Zt}this.tiles=[],t.shade=(N,st)=>m[ht(Math.round((st-x)/De),0,f-1)*h+ht(Math.round((N-p)/De),0,h-1)];let T=40;for(let N=0;N<f-1;N+=T)for(let st=0;st<h-1;st+=T){let pt=Math.min(T,h-1-st),Ct=Math.min(T,f-1-N),Dt=pt+1,F=new Float32Array(Dt*(Ct+1)*3),Zt=new Float32Array(F.length),Ht=new Float32Array(Dt*(Ct+1)),$t=new Uint16Array(pt*Ct*6),lt=0;for(let I=0;I<=Ct;I++)for(let w=0;w<=pt;w++){let X=(N+I)*h+st+w,it=I*Dt+w;F[it*3]=-(p+(st+w)*De),F[it*3+1]=u[X],F[it*3+2]=x+(N+I)*De,Zt[it*3]=v[X*3],Zt[it*3+1]=v[X*3+1],Zt[it*3+2]=v[X*3+2],Ht[it]=m[X],I<Ct&&w<pt&&($t[lt++]=it,$t[lt++]=it+Dt,$t[lt++]=it+1,$t[lt++]=it+1,$t[lt++]=it+Dt,$t[lt++]=it+Dt+1)}let ne=new ge;ne.setAttribute("position",new We(F,3)),ne.setAttribute("normal",new We(Zt,3)),ne.setAttribute("sh",new We(Ht,1)),ne.setIndex(new We($t,1));let Nt=new Ee(ne,this.grass);s.add(Nt),ne.computeBoundingSphere();let Ot=1e9;for(let I=0;I<=Ct;I+=2)for(let w=0;w<=pt;w+=2)Ot=Math.min(Ot,t.dist[(N+I)*h+st+w]);if(Ot>gi+5&&pt>3&&Ct>3){let I=[],w=[];for(let L=0;L<Ct;L+=3)I.push(L);I.push(Ct);for(let L=0;L<pt;L+=3)w.push(L);w.push(pt);let X=[],it=[],tt=[],ot=[],dt=w.length,nt=I.length,et=(L,J)=>(X.push(F[L*3],F[L*3+1]-J,F[L*3+2]),it.push(Zt[L*3],Zt[L*3+1],Zt[L*3+2]),tt.push(Ht[L]),X.length/3-1);for(let L of I)for(let J of w)et(L*Dt+J,0);for(let L=0;L<nt-1;L++)for(let J=0;J<dt-1;J++){let at=L*dt+J;ot.push(at,at+dt,at+1,at+1,at+dt,at+dt+1)}let xt=L=>{let J=null;for(let[at,ft]of L){let _t=at*dt+ft,vt=et(I[at]*Dt+w[ft],3);J&&ot.push(J[0],J[1],_t,_t,J[1],vt),J=[_t,vt]}};xt(w.map((L,J)=>[0,J])),xt(w.map((L,J)=>[nt-1,J])),xt(I.map((L,J)=>[J,0])),xt(I.map((L,J)=>[J,dt-1]));let At=new ge;At.setAttribute("position",new Kt(X,3)),At.setAttribute("normal",new Kt(it,3)),At.setAttribute("sh",new Kt(tt,1)),At.setIndex(ot),this.tiles.push([Nt,ne,At,ne.boundingSphere])}}this.grass.side=Ie;let b=[-Jt-3,-Jt-1.6,-Jt-.6,.4-Jt,-Jt*.64,-Jt*.32,0,Jt*.32,Jt*.64,Jt-.4,Jt+.6,Jt+1.6,Jt+3],S=b.length,_=1.5,g=Math.floor((t.len-2)/_),y=N=>{for(let st of t.corners)if(N>=st.a&&N<=st.b)return st.level+1;return 0},C=N=>{for(let st of t.jumps)if(N>st-15&&N<=st+.4)return(N-st+15)/15;return 0};this.rib=new hn,s.add(this.rib);for(let N=0;N<g;N+=60){let st=Math.min(g,N+60),pt=st-N+1,Ct=[],Dt=[],F=[],Zt=[],Ht=[],$t=[],lt=[];for(let Ot=0;Ot<pt;Ot++){let I=(N+Ot)*_,w=(t.top(I+1,0)-t.top(I-1,0))/2,X=t.head(I),it=y(I),tt=C(I);b.forEach((ot,dt)=>{let nt=Math.abs(ot)>Jt+1.4,et=t.kap(I),xt=Math.abs(et)>.03&&ot*et>0?Math.min(Math.abs(ot),1/Math.abs(et)-1.5)*Math.sign(ot):ot,[At,L]=t.at(I,xt),J=t.top(I,ot)-(Math.abs(ot)>Jt+2.4?1.7:nt?.25:0),at=ht(t.top(I,ot+.5)-t.top(I,ot-.5),-.8,.8);Ct.push(-At,J,L);let ft=-w*Math.sin(X)-at*Math.cos(X),_t=-w*Math.cos(X)+at*Math.sin(X),vt=Math.hypot(ft,1,_t);if(Dt.push(-ft/vt,1/vt,_t/vt),F.push(I,ot),Zt.push(it),Ht.push(tt),$t.push(t.shade(At,L)),Ot<pt-1&&dt<S-1){let Wt=Ot*S+dt;lt.push(Wt,Wt+S,Wt+1,Wt+1,Wt+S,Wt+S+1)}})}let ne=new ge,Nt=(Ot,I,w)=>ne.setAttribute(Ot,new Kt(I,w));Nt("position",Ct,3),Nt("normal",Dt,3),Nt("sd",F,2),Nt("lv",Zt,1),Nt("kick",Ht,1),Nt("sh",$t,1),ne.setIndex(lt),this.rib.add(new Ee(ne,this.dirt))}let E=(N,st,pt,Ct,Dt)=>{let F=new as(N,st,Math.max(1,pt.length));return F.frustumCulled=!1,F.count=pt.length,pt.forEach((Zt,Ht)=>{l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.set(1,1,1),l.up.set(0,1,0),Ct(Zt,Ht),l.updateMatrix(),F.setMatrixAt(Ht,l.matrix),Dt&&F.setColorAt(Ht,Dt(Zt,Ht))}),r.add(F),F},D=(N,st,pt,Ct,Dt,F)=>{let Zt={};for(let Ht of pt)(Zt[Math.floor(Ct(Ht)/330)]=Zt[Math.floor(Ct(Ht)/330)]||[]).push(Ht);for(let Ht in Zt){let $t=E(N,st,Zt[Ht],Dt,F);$t.computeBoundingSphere(),$t.frustumCulled=!0}},k=Math.max(1,(t.z1-t.z0)/1400),R=(N,st,pt)=>{let[Ct,Dt]=t.at(N,st);return[-Ct,t.ground(N,st)+(pt||0),Dt]},U=N=>-t.head(N),O=N=>{let st=[];for(let[Ct,Dt,F]of[[.7,2.9,1.25],[2,4.1,.98],[3.2,5.4,.68]])for(let Zt=0;Zt<7;Zt++){let Ht=Zt/7*6.2832,$t=(Zt+1)/7*6.2832,lt=(Ht+$t)/2;Math.sin(lt)*Bn.x+Math.cos(lt)*Bn.z>-.1===N&&st.push(Math.sin(Ht)*F,Ct,Math.cos(Ht)*F,Math.sin($t)*F,Ct,Math.cos($t)*F,0,Dt,0)}let pt=new ge;return pt.setAttribute("position",new Kt(st,3)),pt},V=[];for(let N=0;N<3e4*k&&V.length<1150*k;N++){let st=p+8+c()*(t.W-16),pt=x+8+c()*(t.D-16),Ct=t.dist[Math.round((pt-x)/De)*h+Math.round((st-p)/De)];Ct<gi+6||Ct>90&&c()<.55||Ct<24&&c()<.35||V.push([-st,t.grid(st,pt)-.2,pt,.9+c()*1.25,st])}let P=N=>{l.position.set(N[0],N[1],N[2]),l.scale.setScalar(N[3]),l.rotation.y=N[4]},z=N=>new nn({color:Dn(N),side:Ie});D(O(!1),z(e.tree),V,N=>N[2],N=>{P(N),l.rotation.y=0}),D(O(!0),z(e.treeLit),V,N=>N[2],N=>{P(N),l.rotation.y=0});let H=(N,st)=>xn((t.grid(N+1.5,st)-t.grid(N-1.5,st))/3,1,-(t.grid(N,st+1.5)-t.grid(N,st-1.5))/3).normalize();D(new ls(1,10),new nn({color:Dn(e.shade),transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Ie}),V,N=>N[2],N=>{let st=3.6*N[3],pt=Math.hypot(Bn.x,Bn.z),Ct=N[0]-Bn.x/pt*st,Dt=N[2]-Bn.z/pt*st,F=H(-Ct,Dt);l.position.set(Ct,t.grid(-Ct,Dt)+.14,Dt),l.up.set(0,0,1),l.lookAt(l.position.clone().add(F)),l.rotateZ(Math.atan2(-Bn.x,Bn.z)+Math.PI),l.scale.set(1.05*N[3],st*1.1,1)});let q=new ge;{let N=[];for(let st=0;st<5;st++){let pt=st*1.26,Ct=Math.cos(pt),Dt=Math.sin(pt),F=.55+.25*(st%3);N.push(-Dt*.09+Ct*.1,0,Ct*.09+Dt*.1,Dt*.09+Ct*.1,0,-Ct*.09+Dt*.1,Ct*.42,F,Dt*.42)}q.setAttribute("position",new Kt(N,3))}let rt=[];for(let N=0;N<2300*k;N++)rt.push([4+c()*(t.len-10),(c()<.5?-1:1)*(Jt+1.3+Math.pow(c(),1.5)*9),c()]);let mt=[this.cl.shade,this.cl.mid,this.cl.lit];D(q,new nn({side:Ie}),rt,N=>N[0],N=>{l.position.set(...R(N[0],N[1],-.05)),l.rotation.y=N[2]*6.28,l.scale.setScalar(.7+N[2]*1.1)},N=>mt[N[2]<.4?0:N[2]<.65?1:2]);let Lt=[],K=[],gt=[];for(let N of t.corners){let st=-N.dir;if(N.level)for(let pt=N.a-8;pt<N.b+14;pt+=2.7)Lt.push([pt,st*(gi+.7),N.level]);if(N.level){let pt=N.level===2?5:3;for(let Ct=0;Ct<pt;Ct++)K.push([It(N.a+2,Math.min(N.b,N.apex+12),Ct/(pt-1)),st*(gi+2.6),N.dir,N.level,N.a]);if(N.level===2)for(let[Ct,Dt]of[[60,3],[40,2],[20,1]])N.a-Ct>40&&gt.push([N.a-Ct,st*(Jt+2.6),Dt])}}for(let N=6;N<t.start+40;N+=2.8)for(let st of[-1,1])Lt.push([N,st*(gi-1),0]);E(new mn(1.1,.95,2.4),Js("#fff"),Lt,N=>{l.position.set(...R(N[0],N[1],.4)),l.rotation.y=U(N[0])},(N,st)=>N[2]===2&&st%2?this.cl.hot:Dn("#e8c873"));let Rt=new ge;{let N=[];for(let st of[-.75,.15]){let pt=[st,.62],Ct=[st+.36,.62],Dt=[st+.72,0],F=[st+.36,0],Zt=[st+.36,-.62],Ht=[st,-.62];for(let $t of[[pt,Ct,Dt],[pt,Dt,F],[F,Dt,Zt],[F,Zt,Ht]])for(let lt of $t)N.push(lt[0],lt[1],.06)}Rt.setAttribute("position",new Kt(N,3))}let Vt=N=>{let st=R(N[0],N[1],1.75),pt=t.at(N[4]-14,0);l.position.set(...st),l.up.set(0,1,0),l.lookAt(-pt[0],st[1],pt[1])};E(new mn(2.5,1.7,.08),new nn,K,Vt,N=>N[3]===2?this.cl.hot:Dn("#ffcf3f")),E(Rt,new nn({side:Ie}),K,N=>{Vt(N),N[2]<0&&(l.scale.x=-1)},N=>N[3]===2?this.cl.pale:this.cl.ink),E(new vn(.07,.07,1.6),z(e.ink),K,N=>{l.position.set(...R(N[0],N[1],.6))}),E(new mn(.9,1.5,.08),new nn({color:this.cl.pale}),gt,N=>{l.position.set(...R(N[0],N[1],1)),l.rotation.y=U(N[0])});let bt=[];for(let N of gt)for(let st=0;st<N[2];st++)bt.push([N[0],N[1],st]);E(new mn(.86,.2,.12),new nn({color:this.cl.hot}),bt,N=>{l.position.set(...R(N[0],N[1],.6+N[2]*.42)),l.rotation.y=U(N[0]),l.rotation.z=.35});let Yt=[];for(let N=30,st=0;N<t.len-20;N+=13,st++)if(Math.abs(t.kap(N))<.012)for(let pt of[-1,1])Yt.push([N,pt*(Jt+3.1),st&1,pt]);E(new vn(.05,.05,2.6,5),z(e.ink),Yt,N=>{l.position.set(...R(N[0],N[1],1.2))});let Pe=new ge;Pe.setAttribute("position",new Kt([0,.45,0,0,-.45,0,1.5,0,0],3)),this.fp=Yt.map(N=>[...R(N[0],N[1],2.05),U(N[0])+(N[3]>0?.5:2.6),N[0]]),this.flags=E(Pe,new nn({side:Ie}),Yt,(N,st)=>{l.position.set(...this.fp[st].slice(0,3)),l.rotation.y=this.fp[st][3]},N=>N[2]?this.cl.hot:this.cl.pale);let kt=[],me=(N,st,pt,Ct)=>{for(let Dt=0;Dt<Ct;Dt++)kt.push([ht(N+(c()-.5)*pt,3,t.len-5),st*(gi+3+c()*4.5)])};for(let N of[-1,1])me(36,N,40,20),me(t.finish,N,44,24);for(let N of t.corners)N.level===2&&me(N.apex,-N.dir,Math.min(34,N.b-N.a+10),11);this.sp=kt.map(N=>[...R(N[0],N[1]),c()*6.28,.85+c()*.3,N[0]]);let Te=[e.hot,e.pale,e.ink,"#3a7bd5","#f4c430","#8e44ad","#17a589"],se=["#f2c09a","#c98a5e","#8a5534","#5f3a26"],Ue=(N,st)=>{let pt=this.sp[st];l.position.set(pt[0],pt[1]+.62*pt[4],pt[2]),l.scale.setScalar(pt[4])};this.crowdB=E(new wr(.27,.75,3,8),Js("#fff"),kt,Ue,()=>Dn(Te[Math.floor(c()*7)])),this.crowdH=E(new wi(.21,9,7),Js("#fff"),kt,(N,st)=>{Ue(N,st),l.position.y+=.86*this.sp[st][4]},()=>Dn(se[Math.floor(c()*4)]));{let N=new Tr(.72,.34,8,1,!0);N.translate(0,.17,0),this.umb=E(N,new nn({side:Ie}),kt,()=>{l.scale.setScalar(1e-4)},(st,pt)=>Dn([e.hot,e.ink,e.pale,"#f4c430","#3a7bd5","#17a589"][pt%6])),this.umb.visible=!1}let xe=z(e.ink),Ze=z(e.hot),ce=z(e.pale);for(let[N,st]of[[t.finish+1.5,1],[t.start+18,0]]){let pt=new hn,Ct=t.at(N,0);pt.position.set(-Ct[0],t.top(N,0),Ct[1]),pt.rotation.y=U(N);for(let Dt of[-1,1]){let F=new Ee(new vn(.3,.3,9.5),xe);F.position.set(Dt*(Jt+3),3.9,0),pt.add(F)}for(let Dt=0;Dt<12;Dt++)for(let F=0;F<2;F++){let Zt=new Ee(new $n((Jt+3)/6+.02,1.2),st?Dt+F&1?xe:ce:F?ce:Ze);Zt.position.set((Dt-5.5)*(Jt+3)/6,6.9+F*1.2,0),pt.add(Zt)}r.add(pt)}this.cam.far=6e3*Math.max(1,(t.z1-t.z0)/1900),this.tp=[],this.fx.l.fill(0),this.fx.z.fill(0),this.first=!0,this.bf=0,this.fov=0,this.hd=null}studio(t,e,n,s,r,a,o){if(this.size(),!this.w)return;if(!this.gs){let v=this.gs=new Bs;this.gb=new Hr,v.add(this.gb.g);let m=this.gf=new Ee(new vn(1.75,1.85,.16,44),Js("#c98a55"));m.position.y=-.085,v.add(m),this.gt=new Ee(new vn(2.05,2.25,.14,44),Js("#8fb05a")),this.gt.position.y=-.17,v.add(this.gt);let d=new Ee(new ls(1,28),new nn({color:"#000",transparent:!0,opacity:.22}));d.rotation.x=-Math.PI/2,d.scale.set(.55,1.25,1),d.position.y=.004,this.gs2=new hn,this.gs2.add(d),v.add(this.gs2),this.gc=new cn(30,1,.1,50),this.gr={x:0,y:0,z:0,th:0,v:9,vy:0,lean:0,gas:.35,pedal:0,tumble:0,slide:0,air:!1,rot:null,done:""}}this.gl0!==t&&(this.gl0=t,this.gb.dress(t,"#1a1c26")),this.gs.background=Dn(o);let l=this.gr,c=Math.min(e,.04);l.pedal+=c*5,l.th=s,l.lean=Math.sin(n*7e-4)*.07,this.gs2.rotation.y=-s,this.gb.pose(l,c,n,xn(0,1,0),!this.gd),this.gd=!0;let h=this.gc,f=this.w/(this.h*a),u=this.gz=It(this.gz==null?r:this.gz,r,Math.min(1,e*6)),p=It(Math.max(6.9,5.3/Math.min(1.2,f)),3.1,u),x=It(1.12,1.95,u);h.position.set(0,x+It(.85,.2,u),p),h.lookAt(0,x,0),h.aspect=f,h.fov=30,h.setViewOffset(this.w,this.h*a,0,0,this.w,this.h),h.updateProjectionMatrix(),this.r.render(this.gs,h)}snap(t){this.gz=.86,this.size();let e=document.createElement("canvas"),n=Math.min(this.c.width,this.c.height*.72);return this.studio(t,.02,0,.5,.86,1,"#31406f"),e.width=e.height=220,e.getContext("2d").drawImage(this.c,(this.c.width-n)/2,(this.c.height-n)/2,n,n,0,0,220,220),e.toDataURL("image/jpeg",.86)}puff(t,e,n,s,r,a,o,l,c,h){let f=this.fx,u=f.i=(f.i+1)%f.n,p=c||this.cl.d0,x=.86+Math.random()*.24;f.p.set([t,e,n],u*3),f.v.set([s,r,a],u*3),f.l[u]=f.L[u]=l,f.b[u]=o,f.z[u]=o,f.g[u]=h??11,f.c.set([p.r*x,p.g*x,p.b*x],u*3)}burst(t,e,n){let s=-Math.sin(t.th)*t.v*.3,r=Math.cos(t.th)*t.v*.3;for(let a=0;a<e;a++){let o=Math.random()*6.28,l=Math.random();this.puff(-t.x,t.y+.2,t.z,s+Math.cos(o)*n*l,1.5+Math.random()*n*.7,r+Math.sin(o)*n*l,.16+Math.random()*.42,.4+Math.random()*.45,a&1?this.cl.d0:this.cl.d1,7)}}sparks(t){for(let e=0;e<24;e++){let n=Math.random()*6.28;this.puff(-t.x,t.y+.8,t.z,-Math.sin(t.th)*t.v*.9+Math.cos(n)*7,Math.sin(n)*7+2,Math.cos(t.th)*t.v*.9+Math.sin(n*2)*4,.09+Math.random()*.12,.25+Math.random()*.25,e&1?this.cl.pale:this.cl.hot,14)}}normal(t){let e=this.M,n=e.head(t.s),s=(e.ground(t.s+.9,t.d)-e.ground(t.s-.9,t.d))/1.8,r=ht(e.ground(t.s,t.d+.5)-e.ground(t.s,t.d-.5),-1,1),a=-s*Math.sin(n)-r*Math.cos(n),o=-s*Math.cos(n)+r*Math.sin(n);return xn(-a,1,o).normalize()}frame(t,e,n,s,r){this.size();let a=this.M;if(!a||!this.w)return;let o=t.me,l=this.u,c=this.d,h=s!=="map",f=this.fx,u=this.w<this.h;l.tm.value=n*.001;let p=s==="map"?1:s==="dive"?1-ye(0,.45,r):0;l.map.value=p,l.fogK.value=1-p,this.s.fog.near=l.fogR.value.x+p*this.cam.far,this.s.fog.far=l.fogR.value.y-20+p*this.cam.far*1.2,this.s.fog.color.copy(l.sky2.value),this.props.visible=p<.6,this.sky.visible=p<.9,t.riders.forEach((R,U)=>{let O=this.bk[U],V=(R.x*-1-this.cam.position.x)*-Math.sin(o.th)+(R.z-this.cam.position.z)*Math.cos(o.th),P=h&&Math.abs(R.s-o.s)<330&&(!U||s!=="ride"||V>3);O.g.visible=P;{let rt=1;if(U&&s==="ride"){let mt=K=>(-K.x-this.cam.position.x)*Math.cos(o.th)+(K.z-this.cam.position.z)*Math.sin(o.th),Lt=(-o.x-this.cam.position.x)*-Math.sin(o.th)+(o.z-this.cam.position.z)*Math.cos(o.th);rt=ye(3.2,4.8,V),V<Lt-.6&&(rt=Math.min(rt,.22+.78*ye(.9,1.7,Math.abs(mt(R)/Math.max(1,V)-mt(o)/Math.max(1,Lt))*Lt)))}O.fd=O.fd==null||this.first?rt:It(O.fd,rt,Math.min(1,e*9)),O.u.fade.value=O.fd}s==="end"&&U&&(O.g.visible=Math.hypot(-R.x-this.cam.position.x,R.z-this.cam.position.z)>Math.hypot(-o.x-this.cam.position.x,o.z-this.cam.position.z)+1.6);let z=this.normal(R),H=a.ground(R.s,R.d);P&&(O.pose(R,e,n,R.air?null:z,this.first),O.b.visible=Math.abs(R.s-o.s)<42,O.u.mud.value=ht(R.s/a.len,0,1)*(.62+.3*this.sk.wet)+(R.crashes?.16:0));let q=R.y-H;if(c.position.set(-R.x,H+.07,R.z).addScaledVector(z,.05),c.up.set(0,1,0),c.lookAt(c.position.x+z.x,c.position.y+z.y,c.position.z+z.z),c.scale.set(1,1,1).multiplyScalar(P?ht(.95-q*.03,.4,.95):1e-4),c.updateMatrix(),this.blob.setMatrixAt(U,c.matrix),P&&s==="ride"&&Math.abs(R.s-o.s)<80&&!R.air&&R.v>7){R.du=(R.du||0)+e*(U?13:28)*(R.v/26)*(1+.8*Math.abs(R.lean)+3.2*R.slide+(R.gas<-.3?1.6:0));let rt=-Math.sin(R.th),mt=Math.cos(R.th);for(;R.du>1;){R.du--;let Lt=this.sk.wet>.35&&Math.random()<.55*this.sk.wet?this.cl.spray:R.dirt?Math.random()<.7?this.cl.d0:this.cl.d1:Math.random()<.6?this.cl.mid:this.cl.d1,K=-R.lean*5*Math.random();this.puff(-R.x-rt*.9+(Math.random()-.5)*.5,H+.12,R.z-mt*.9,rt*R.v*.45+mt*-K+(Math.random()-.5)*2.2,1+Math.random()*2.8,mt*R.v*.45+rt*K+(Math.random()-.5)*2.2,.14+Math.random()*.36,.3+Math.random()*.4,Lt,4)}}}),this.blob.instanceMatrix.needsUpdate=!0,this.blob.visible=h;for(let R=0;R<f.n;R++)if(f.l[R]>0){f.l[R]-=e,f.v[R*3+1]-=f.g[R]*e;for(let U=0;U<3;U++)f.p[R*3+U]+=f.v[R*3+U]*e;f.z[R]=f.l[R]<=0?0:f.b[R]*Math.min(1,f.l[R]/f.L[R]*1.8)}let x=this.pt.geometry.attributes;if(x.position.needsUpdate=x.sz.needsUpdate=x.co.needsUpdate=!0,f.m.uniforms.k.value=this.h*this.pr*.6,s==="ride"){let R=this.tp[0];(!R||Math.abs(R.s-o.s)>.7)&&(this.tp.unshift({s:o.s,d:o.d,w:.06+o.slide*.13+(o.gas<-.3?.05:0),on:!o.air&&o.tumble<=0}),this.tp.length>130&&this.tp.pop())}{let R=this.tr.geometry.attributes.position,U=(V,P)=>{let z=a.at(V.s,V.d+P);return[-z[0],a.ground(V.s,V.d)+.05,z[1]]},O=[0,-99,0];for(let V=0;V<130;V++){let P=this.tp[V];if(P&&P.on){let z=P.p||(P.p=[U(P,P.w),U(P,-P.w)]);O=z[0],R.setXYZ(V*2,...z[0]),R.setXYZ(V*2+1,...z[1])}else{let z=this.tp[V+1],H=z&&z.on?(z.p||(z.p=[U(z,z.w),U(z,-z.w)]))[0]:O;R.setXYZ(V*2,...H),R.setXYZ(V*2+1,...H)}}R.needsUpdate=!0,this.tr.visible=s==="ride"}if(this.props.visible){let R=n*.001;c.up.set(0,1,0),this.fp.forEach((O,V)=>{Math.abs(O[4]-o.s)>150||(c.position.set(O[0],O[1],O[2]),c.rotation.set(0,O[3]+Math.sin(R*7+V)*.35+Math.sin(R*13+V)*.22*this.sk.w.wind,Math.sin(R*9+V*2)*.09-(1-Math.min(1,this.sk.w.wind*2.5))*.9),c.scale.setScalar(1),c.updateMatrix(),this.flags.setMatrixAt(V,c.matrix))}),this.flags.instanceMatrix.needsUpdate=!0;let U=ye(.15,.5,this.sk.w.rain);this.umb.visible=U>.01,this.sp.forEach((O,V)=>{let P=Math.abs(O[5]-o.s);if(P>150)return;let z=P<60?Math.abs(Math.sin(R*8+O[3]))*.45:Math.abs(Math.sin(R*3+O[3]))*.08;c.position.set(O[0],O[1]+.62*O[4]+z,O[2]),c.rotation.set(0,0,Math.sin(R*6+O[3])*.08),c.scale.setScalar(O[4]),c.updateMatrix(),this.crowdB.setMatrixAt(V,c.matrix),c.position.y+=.86*O[4],c.updateMatrix(),this.crowdH.setMatrixAt(V,c.matrix),U>.01&&V%5<3&&(c.position.y+=.34*O[4],c.rotation.z+=.1,c.scale.setScalar(O[4]*U),c.updateMatrix(),this.umb.setMatrixAt(V,c.matrix))}),this.umb.instanceMatrix.needsUpdate=this.umb.visible,this.crowdB.instanceMatrix.needsUpdate=this.crowdH.instanceMatrix.needsUpdate=!0}let v=xn(0,0,0),m=xn(0,0,0),d=62;this.bf+=(Math.max(o.boost>0?1:0,o.draft*.5)-this.bf)*Math.min(1,e*5);let M=a.head(o.s)+o.a*.45;this.hd=this.hd==null||this.first?M:It(this.hd,M,1-Math.exp(-e*8));let T=()=>{let R=(u?6.1:5.6)+o.v*.022+this.bf*.7,U=-Math.sin(this.hd),O=Math.cos(this.hd),V=a.ground(o.s,o.d),P=It(V,o.y,.75);v.set(-o.x-U*R,P+2.95,o.z-O*R);let z=9+o.v*.22,H=a.at(Math.min(a.len-5,o.s+z),o.d*.5),q=.62/(1+Math.pow(Math.abs(lf(a.head(Math.min(a.len-5,o.s+z))-this.hd))*1.5,2));m.set(It(-o.x+U*10,-H[0],q),P+.9+ht(a.top(Math.min(a.len-5,o.s+14),0)-V+2.4,-4,4)*.35,It(o.z+O*10,H[1],q)),v.y=Math.max(v.y,a.grid(ht(-v.x,a.ox,a.ox+a.W),ht(v.z,a.oz,a.oz+a.D))+1.3),d=(u?65:55)+ht(o.v-14,0,28)*.5+this.bf*6},b=-(a.x0+a.x1)/2,S=(a.z0+a.z1)/2,_=a.elev(a.len/2),g=a.z1-a.z0+90,y=a.x1-a.x0+80,C=Math.tan(30*Math.PI/180),E=u?Math.max(g/2/C/.7,y/2/C/(this.w/this.h)):Math.max(g/2/C/(this.w/this.h),y/2/C);if(s==="end"){let R=a.head(o.s)+o.a,U=.45+Math.sin(n*22e-5)*.55,O=6.4,V=R+U;v.set(-o.x-Math.sin(V)*O,o.y+1.9,o.z+Math.cos(V)*O),v.y=Math.max(v.y,a.grid(ht(-v.x,a.ox,a.ox+a.W),ht(v.z,a.oz,a.oz+a.D))+1.1,a.ground(o.s,o.d)+1.4),m.set(-o.x,o.y+1.75,o.z),d=42,this.cam.up.set(0,1,0),o.pos<4&&Math.random()<e*26&&this.puff(-o.x+(Math.random()-.5)*7,o.y+5.5+Math.random(),o.z+(Math.random()-.5)*7,(Math.random()-.5)*2,-.5,(Math.random()-.5)*2,.09+Math.random()*.1,3,[this.cl.hot,this.cl.pale,this.cl.lit][Math.floor(Math.random()*3)],1.6)}else if(s==="map"){let R=It(1,.94,r);v.set(b,_+E*R,S+(u?E*.115:0)),m.set(b,_,S+(u?E*.085:0)),d=60,this.cam.up.set(0,0,u?-1:1),u||this.cam.up.set(1,0,0)}else if(s==="dive"){T();let R=ye(0,1,r),U=Math.pow(R,.8),O=xn(b,_+E*.94,S+(u?E*.115:0)),V=xn(b,_,S+(u?E*.085:0)),P=v.y;v.lerpVectors(O,v,U),v.y=It(O.y,P,1-Math.pow(1-R,2.2)),m.lerpVectors(V,m,ye(0,.55,r)),d=It(60,d,R);let z=u?xn(0,0,-1):xn(1,0,0);this.cam.up.copy(z.lerp(xn(0,1,0),ye(.05,.6,r)).normalize())}else T(),this.cam.up.set(0,1,0);if(s==="ride"&&!this.first){let R=1-Math.exp(-e*14);this.cp.lerp(v,R),this.ct.lerp(m,1-Math.exp(-e*11))}else this.cp.copy(v),this.ct.copy(m);if(s==="ride"&&this.cp.distanceTo(v)>4&&this.cp.lerp(v,.5),s==="ride"){let R=-o.x-this.cp.x,U=o.z-this.cp.z,O=this.ct.x-this.cp.x,V=this.ct.z-this.cp.z,P=lf(Math.atan2(O,V)-Math.atan2(R,U)),z=u?.17:.35;if(Math.abs(P)>z){let H=Math.sign(P)*z-P,q=Math.cos(H),rt=Math.sin(H);this.ct.x=this.cp.x+O*q+V*rt,this.ct.z=this.cp.z-O*rt+V*q}}this.shake=Math.max(0,this.shake-e*2.6);let D=this.shake*this.shake*.5+(s==="ride"&&!o.air?ht((o.v-24)/20,0,1)*.03*(o.dirt?1:3)+o.slide*.05:0);this.cam.position.copy(this.cp).add(xn((Math.random()-.5)*D,(Math.random()-.5)*D,0)),this.cam.lookAt(this.ct),this.fov=s!=="ride"?d:It(this.fov||d,d,Math.min(1,e*5)),this.cam.fov=this.fov,this.cam.updateProjectionMatrix(),s==="ride"&&this.cam.rotateZ(-o.lean*.13),this.sky.position.copy(this.cam.position),this.first=!1;let k=s==="ride"?ht((o.v-27)/12,0,1)*.3+this.bf*.35:0;this.m.air.opacity=k,this.airG.visible=k>.02,this.airG.visible&&(this.airG.position.set(this.cam.position.x,this.cam.position.y-1.6,this.cam.position.z),this.airG.rotation.set(0,-this.hd,0),this.ap.forEach((R,U)=>{R[2]-=e*(o.v*1.7+30),R[2]<-6&&(R[2]+=62),c.position.set(R[0],R[1]-R[2]*.12,R[2]),c.rotation.set(.12,0,0),c.scale.set(1,1,.5+o.v/34),c.updateMatrix(),this.air.setMatrixAt(U,c.matrix)}),this.air.instanceMatrix.needsUpdate=!0);for(let[R,U,O,V]of this.tiles){let P=this.cam.position.distanceTo(V.center)-V.radius>45;P!==(R.geometry===O)&&(R.geometry=P?O:U)}s==="end"?(this.vo=1,this.cam.setViewOffset(this.w,this.h*r,0,0,this.w,this.h)):this.vo&&(this.vo=0,this.cam.clearViewOffset(),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix()),this.sk.update(e,n,this.cam,o,p,s,this),this.r.render(this.s,this.cam),e>.024?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}};var ml={load(i,t,e){let n=(o,l)=>{let c=new Path2D;for(let h=o,f=0;;h+=4,f++){let u=Math.min(h,l),p=i.at(u,0);if(f?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]),u>=l)break}return c};this.M=i,this.pal=t,this.tint=e,this.all=n(4,i.len-4),this.cor=i.corners.filter(o=>o.level).map(o=>[n(Math.max(5,o.a),Math.min(i.len-5,o.b)),o.level]);let s=i.finish+1.5,r=i.at(s,-Jt-2),a=i.at(s,Jt+2);this.fin=new Path2D,this.fin.moveTo(...r),this.fin.lineTo(...a),this.R=30,this.t=0},draw(i,t,e,n,s){let r=t.riders.slice(1).map(S=>Math.abs(S.s-t.me.s)).sort((S,_)=>S-_)[2];if(this.R=It(this.R,ht(11+r*1.25,17,105),Math.min(1,n*1.1)),this.t+=n,this.t<.03&&this.done===t)return;this.t=0,this.done=t;let a=i.clientWidth,o=i.clientHeight;if(!a)return;let l=Math.min(window.devicePixelRatio||1,2);i.width!==Math.round(a*l)&&(i.width=Math.round(a*l),i.height=Math.round(o*l));let c=i.getContext("2d"),h=this.pal,f=t.me,u=o*.6/this.R,p=a/2,x=o*.64,v=Math.cos(e),m=Math.sin(e),d=S=>{let _=S.x-f.x,g=S.z-f.z;return[p+u*(_*v-g*m),x-u*(_*m+g*v)]};c.setTransform(l,0,0,l,0,0),c.fillStyle=h.mid,c.fillRect(0,0,a,o),c.lineJoin="round",c.lineCap="round",c.setTransform(l*u*v,-l*u*m,-l*u*m,-l*u*v,l*(p-u*(f.x*v-f.z*m)),l*(x+u*(f.x*m+f.z*v)));let M=Math.max(Jt*2+1.5,13/u),T=(S,_,g)=>{c.strokeStyle=_,c.lineWidth=g,c.stroke(S)};T(this.all,h.ink,M+5/u),T(this.all,h.pale,M),c.lineCap="butt";for(let[S,_]of this.cor)T(S,_===2?"#ff6a58":"#ffcf5c",M);T(this.fin,h.ink,4.5),c.setLineDash([2.4,2.4]),T(this.fin,"#fff",4.5),c.setLineDash([]),c.setTransform(l,0,0,l,0,0);let b=(S,_,g,y,C,E)=>{c.beginPath(),c.arc(S,_,g,0,7),c.fillStyle=y,c.fill(),c.lineWidth=E,c.strokeStyle=C,c.stroke()};for(let S of t.riders.slice(1)){let[_,g]=d(S),y=ht(_,8,a-8),C=ht(g,8,o-8),E=Math.abs(y-_)+Math.abs(C-g)>2;b(y,C,E?4:5.2,this.tint[S.id],h.ink,E?1.5:2)}c.translate(p,x),c.rotate(ht(f.th-e,-1.2,1.2)),c.beginPath(),c.moveTo(0,-9.5),c.lineTo(6.5,7),c.lineTo(0,3.6),c.lineTo(-6.5,7),c.closePath(),c.lineWidth=5,c.strokeStyle=h.ink,c.stroke(),c.lineWidth=2,c.strokeStyle="#fff",c.fillStyle=this.tint[0],c.fill(),c.stroke()}};var Wr=window.Native||null,qi=180/Math.PI,_h=i=>(i%360+540)%360-180,Pt={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,fwd:0,n:0,live:!1,raw:0,p0:null,r0:0,w0:0,side:!1,over:!1,lf:1,rawL:0,q0:null,touch:{steer:0,gas:.45,id:null},has:()=>!!(Wr&&Wr.hasTilt&&Wr.hasTilt()),on(i){this.has()&&Wr.tiltOn(!!i),this.live=!1,this.v=null},useTilt(){return this.mode==="tilt"&&this.has()},clear(){this.p0=null,this.n=0},level(i,t,e){let[n,s,r]=i,a=Math.hypot(n,s,r)||1,o=Math.asin(ht(-n/a,-1,1))*qi;this.side=Math.abs(o)>(t?28:46),this.over=!this.side&&r/a<-.3,this.p0=Math.atan2(r,s)*qi,this.w0=Math.atan2(-n,s)*qi,this.r0=e||Math.abs(o)>12?o:0,this.q0=t||null},blind(){return this.side&&!this.q0},read(i){if(!this.useTilt()){let m=this.touch,d=Math.min(1,i*14);this.steer=It(this.steer,m.steer,d),this.gas=It(this.gas,m.gas,d);return}let t=Wr.tilt();if(!t)return;let e=t.split(",").map(Number),n=e.slice(0,3),s=e.length>6&&e.slice(3,7).every(Number.isFinite)&&Math.hypot(...e.slice(3,7))>.5?e.slice(3,7):null,[r,a,o]=n,l=Math.hypot(r,a,o);if(!(l>4))return;this.v=n.map(m=>m/l),this.q=s,this.live=!0,this.p0==null&&this.level(n,s);let c,h;if(this.side){if(c=_h(Math.atan2(-r,a)*qi-this.w0),h=0,s&&this.q0){let[m,d,M,T]=this.q0,[b,S,_,g]=s,y=T*b-m*g-d*_+M*S,C=T*g+m*b+d*S+M*_;h=-_h(2*Math.atan2(y,C)*qi)}}else c=this.rawL=Math.asin(ht(-r/l,-1,1))*qi-this.r0,this.over&&(c*=this.lf),h=_h(Math.atan2(o,a)*qi-this.p0);this.raw=h;let f=[32,24,17][this.sens],u=(m,d)=>Math.sign(m)*Math.max(0,Math.abs(m)-d),p=ht(u(c,1.5)/f,-1,1),x=u(h*(this.flip?-1:1),2),v=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(p)*Math.pow(Math.abs(p),1.18),this.gas=ht(x/(x>0?v:[15,12,9][this.sens]),-1,1)},settle(i,t){if(i&&(this.n=0),!this.useTilt()||!this.live||!this.v)return;if(this.n||(this.sv=[0,0,0],this.sq=this.q?[0,0,0,0]:null),this.n++,this.v.forEach((n,s)=>{this.sv[s]+=n}),this.sq&&this.q){let n=this.sq.reduce((s,r,a)=>s+r*this.q[a],0)<0?-1:1;this.q.forEach((s,r)=>{this.sq[r]+=s*n})}let e=this.sq?Math.hypot(...this.sq):0;this.level(this.sv,e>0?this.sq.map(n=>n/e):null,t)},centre(){if(!(!this.useTilt()||!this.v))if(this.side){let i=this.w0;this.level(this.v,this.q,!0),this.w0=i,this.side=!0}else this.p0=Math.atan2(this.v[2],this.v[1])*qi}};var Q=i=>document.querySelector(i),kn=window.Native||null,Ci=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),U_=i=>Math.round(i).toLocaleString("en-GB"),mi=["","1st","2nd","3rd","4th","5th","6th"],Yi=(i,t)=>{try{let e=kn?kn.load(i):localStorage.getItem("hh_"+i);return e?JSON.parse(e):t}catch{return t}},Mn=(i,t)=>{try{let e=t==null?"":JSON.stringify(t);kn?kn.save(i,e):localStorage.setItem("hh_"+i,e)}catch{}},B={best:Yi("times",{}),own:Yi("own",[]),mute:Yi("mute",!1),lg:Object.assign({open:0,s:{}},Yi("league",{})),set:Object.assign({mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0,over:1},Yi("set",{})),look:Object.assign({},Jd,Yi("look",{})),face:Yi("face",null),seen:Yi("seen3",0),mode:"",M:null,r:null},F_=i=>{let t=parseInt(bn[i.pal].sky[1].slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11<107},He=i=>{kn&&kn.haptic(i)},vl=()=>{Pt.mode=B.set.mode,Pt.sens=B.set.sens,Pt.flip=B.set.flip,Pt.fwd=B.set.fwd,Pt.lf=B.set.over};vl();var cf=["Mount Scribble","Wobble Ridge","Squiggle Peak","Mount Kerfuffle","Zigzag Pass","Biro Bluff","Mount Rumpus","Wallop Hill","Mount Smudge","Wonky Alp"],vh=new Map,Yr=i=>(vh.has(i.id)||vh.set(i.id,i.prof?Pl(i.prof,i.t):Il(i.seed,i.diff,i.len)),vh.get(i.id)),yh=new Map,yl=i=>(yh.has(i.id)||yh.set(i.id,i.prof?i.prof.length>Me?Array.from({length:Me},(t,e)=>i.prof[Math.round(e/(Me-1)*(i.prof.length-1))]):i.prof:Zh(Yr(i))),yh.get(i.id)),mf=i=>xs(i)||B.own.find(t=>t.id===i),Ml=i=>i.seed||[...i.id].reduce((t,e)=>t*31+e.charCodeAt(0)|0,7),qr=i=>i>=60?Math.floor(i/60)+":"+(i%60).toFixed(1).padStart(4,"0"):i.toFixed(1)+" s";var Qs=i=>B.lg.s[i]||(B.lg.s[i]={round:0,pts:{},res:[],best:0}),gf=()=>Mn("league",B.lg);function Ah(i){let t=Qs(i);return["You",..._n[i].riders].map((n,s)=>({name:n,me:!s,p:t.pts[n]||0,w:(t.wins||{})[n]||0,i:s})).sort((n,s)=>s.p-n.p||s.w-n.w||s.me-n.me||n.i-s.i)}var xf=(i,t)=>`<ol class="table">${i.map(e=>`<li class="${e.me?"me":""}">${e.c?`<i style="background:${e.c}"></i>`:""}<b>${Ci(e.name)}</b>${t(e)}</li>`).join("")}</ol>`;function _f(i,t,e,n){let s=Math.min(devicePixelRatio||1,2),r=e*1.42;i.width=Math.round(e*s),i.height=Math.round(r*s);let a=i.getContext("2d");a.scale(s,s),oa(a,e,r,Object.assign({pal:bn[t.pal],S:{prof:yl(t)},seed:Math.abs(Ml(t)),name:t.name},n))}var Mh=[];function vf(){let i=Mh.shift();i&&i[0].isConnected&&_f(i[0],i[1],220),Mh.length&&setTimeout(vf,12)}var tr=i=>{document.body.className=i},$r=i=>{clearTimeout(B.wake),kn&&kn.keepOn(i)};function Ii(){B.after=!1,$r(!1),B.mode="home",Xt.hush(),Pt.on(!1),tr("home");let i=Q("#home"),t=(a,o)=>{let l=B.best[a.id];return`<button class="card" data-p="${a.id}" ${o?'data-locked="1"':""}><canvas></canvas><span class="cap">${o?"":l?`${mi[l.p]}, ${qr(l.t)}`:"Not raced yet"}</span></button>`},e=Math.min(B.lg.open,4),n=Qs(e),s=_n[e],r=n.round>=4;i.innerHTML=`<header><h1>Doodlehorn</h1><button class="snd" id="gear">Settings</button></header>
  <button class="hero" id="lgo"><canvas id="hero"></canvas><span><b>${s.name}</b>${r?"Season finished. See the table":`Round ${n.round+1} of 4: ${Ci(s.rounds[n.round].name)}`}</span></button>
  <button class="hero small" id="draw"><canvas id="hero2"></canvas><span><b>Draw your own track</b>Your line, your bends</span></button>
  <button class="mine" id="ride"><img id="face" alt=""><span><b>${Ci(B.look.name||"Your rider")} ${B.look.num}</b>Change your rider and bike</span></button>
  <h2>Leagues</h2><div class="lgs">${_n.map((a,o)=>{let l=Qs(o),c=o>B.lg.open;return`<button class="lg" data-l="${o}" ${c?'data-locked="1"':""}><b>${a.name}</b><span>${c?`Finish in the top 3 of the ${_n[o-1].name}`:l.best?`Best season: ${mi[l.best]}`:a.blurb}</span></button>`}).join("")}</div>
  ${B.own.length?`<h2>Your tracks</h2><div class="grid">${B.own.map(a=>t(a)).join("")}</div>`:""}
  <h2>Single race</h2><div class="grid">${_n.map((a,o)=>o<=B.lg.open?a.rounds.map((l,c)=>t(xs(aa(o,c)))).join(""):"").join("")}</div>`;{let a=JSON.stringify(B.look),o=()=>{B.mode==="home"&&Q("#face")&&(Q("#face").src=B.face.u)};B.face&&B.face.k===a?o():setTimeout(()=>{B.mode==="home"&&(Rh(),B.face={k:a,u:ue.snap(B.look)},Mn("face",B.face),o())},350)}Mh=[...i.querySelectorAll(".card")].map(a=>[a.querySelector("canvas"),mf(a.dataset.p)]),vf();for(let[a,o]of[["#hero",xs(aa(e,Math.min(3,n.round)))],["#hero2",{pal:7,prof:Array.from({length:Me},(l,c)=>.14+.7*Math.exp(-(((c/Me-.3)/.09)**2))+.45*Math.exp(-(((c/Me-.66)/.08)**2))),id:"h2"}]]){let l=Q(a),c=l.clientWidth||360,h=l.clientHeight||190,f=Math.min(devicePixelRatio||1,2);l.width=c*f,l.height=h*f;let u=l.getContext("2d");u.scale(f,f),oa(u,c,h,{pal:bn[o.pal],S:{prof:yl(o)},seed:4,sunY:.3,skier:!1})}}function $i(i,t,e){B.after=!!e,B.mode="league",B.l=i,tr(e?"page after":"page");let n=_n[i],s=Qs(i),r=Ah(i),a=s.round>=4;Q("#page").innerHTML=`<div class="wrap"><div class="res">${t||""}<h1>${n.name}</h1><p class="score">${a?"Season finished":s.round?`After ${s.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${i<4?"move up":"take a medal"}.`}</p></div>
  <div class="full">${xf(r,o=>`<span>${o.p} pts</span>`)}</div>
  <ul class="rounds">${n.rounds.map((o,l)=>`<li class="${l===s.round?"now":""}"><b>${Ci(o.name)}</b><span>${s.res[l]?mi[s.res[l]]:l===s.round?"Next":""}</span></li>`).join("")}</ul>
  <div class="info">${a?`${i<4&&B.lg.open>i?`<button class="btn" id="up">Go to the ${_n[i+1].name}</button>`:""}<button class="btn ${i<4&&B.lg.open>i?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${s.round+1}</button>`}<div class="links"><button id="hm">Home</button></div></div></div>`,Q("#page").scrollTop=0,Q("#go")&&(Q("#go").onclick=()=>Zr(xs(aa(i,s.round)),{league:i})),Q("#re")&&(Q("#re").onclick=()=>{B.lg.s[i]={round:0,pts:{},res:[],best:s.best},gf(),$i(i,"",e)}),Q("#up")&&(Q("#up").onclick=()=>$i(i+1,"",e)),Q("#hm").onclick=Ii}function bl(i,t){B.after=!!t,B.mode="page",B.p=i,tr(t?"page after":"page");let e=B.best[i.id],n=!!i.prof,s=nr(Yr(i)).corners.reduce((a,o)=>(a[o.level]++,a),[0,0,0]);Q("#page").innerHTML=`<div class="wrap">${t?`<div class="res"><h1>${t.pos===1?"You won!":mi[t.pos]+" place"}</h1><p class="score">${qr(t.time)}${t.record?", your fastest yet":""}</p></div><div class="side">${xf(t.table,a=>`<span>${a.t}</span>`)}</div>`:'<canvas id="big"></canvas>'}
  <div class="info">${t&&t.league!=null?"":Eh(s)}${e&&!t?`<p class="score">Best: ${mi[e.p]} in ${qr(e.t)}</p>`:""}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t?"Race again":"Race it"}</button>`}<button class="btn alt" id="sh">Share the poster</button>
  <div class="links">${n?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div></div>`,Q("#page").scrollTop=0;let r=e?`${mi[e.p]} place   ${qr(e.t)}`:`${U_(Yr(i).length*3)} m, ${s[0]+s[1]+s[2]} corners`;Q("#big")&&_f(Q("#big"),i,340,{foot:r}),Q("#tb")&&(Q("#tb").onclick=()=>$i(t.league,t.news,!0)),Q("#go")&&(Q("#go").onclick=()=>Zr(i,{quick:!!t})),Q("#hm").onclick=Ii,Q("#sh").onclick=()=>{let a=document.createElement("canvas");a.width=1080,a.height=1534,oa(a.getContext("2d"),1080,1534,{pal:bn[i.pal],S:{prof:yl(i)},seed:Math.abs(Ml(i)),name:i.name,foot:r});let o=a.toDataURL("image/png");if(kn)kn.shareFile("Doodlehorn "+i.name.replace(/[^\w ]/g,"")+".png","image/png",o.split(",")[1]);else{let l=document.createElement("a");l.href=o,l.download="Doodlehorn.png",l.click()}},n&&(Q("#rn").onclick=()=>hf("Name your track",i.name,a=>{i.name=a,Mn("own",B.own),bl(i,t)}),Q("#dl").onclick=()=>hf("Delete "+i.name+"?",null,()=>{B.own=B.own.filter(a=>a!==i),Mn("own",B.own),delete B.best[i.id],Mn("times",B.best),Ii()}))}var Eh=i=>`<p class="cor"><i class="g"></i>${i[0]} flat out<i class="a"></i>${i[1]} ease off<i class="r"></i>${i[2]} brake</p>`,Xe=Q("#ask");function hf(i,t,e){Xe.innerHTML=`<form method="dialog"><h2>${Ci(i)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${Ci(t)}" aria-label="Name" autocomplete="off">`:"<p>The drawing and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no">Cancel</button></form>`,Xe.showModal(),t!=null&&Q("#nm").select(),Q("#ok").onclick=()=>{let n=t!=null?Q("#nm").value.trim():1;Xe.close(),n&&e(n)},Q("#no").onclick=()=>Xe.close()}function _l(){let i=B.set,t=(e,n)=>`<div class="seg">${n.map(([s,r])=>`<button type="button" data-k="${e}" data-v='${JSON.stringify(s)}' aria-pressed="${i[e]===s}">${r}</button>`).join("")}</div>`;Xe.innerHTML=`<form method="dialog"><h2>Settings</h2><p class="lb">Controls</p>${t("mode",[["tilt","Tilt"],["touch","Touch"]])}${Pt.has()?"":'<p class="nt">This phone has no motion sensor, so touch is used.</p>'}<p class="lb">Tilt sensitivity</p>${t("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}${Pt.has()?'<button type="button" class="btn alt" id="tn">Set up tilt again</button>':""}<p class="lb">Steering help</p>${t("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button type="button" data-m="0" aria-pressed="${!B.mute}">On</button><button type="button" data-m="1" aria-pressed="${B.mute}">Off</button></div><button class="btn" id="ok">Done</button></form>`,Xe.open||Xe.showModal(),Q("#tn")&&(Q("#tn").onclick=()=>Sl(()=>_l())),Xe.querySelectorAll(".seg button").forEach(e=>e.onclick=()=>{e.dataset.m?(B.mute=e.dataset.m==="1",Xt.mute(B.mute),Mn("mute",B.mute)):(i[e.dataset.k]=JSON.parse(e.dataset.v),e.dataset.k==="sens"&&(i.fwd=0),Mn("set",i),vl()),_l()})}var Rh=()=>ue||(ue=new pl(Q("#gl"))),tn={tab:"Rider",yaw:.5,to:.5,zoom:0},uf={Rider:[.55,.8],Helmet:[.75,1],Kit:[2.5,.3],Bike:[1.25,0],Name:[2.95,.62]},O_={Rider:[["Rider","body",["Man","Woman"]],["Skin","skin",Ys],["Hair","hair",Zd],["Hair colour","hairC",Vr]],Helmet:[["Style","helmet",$d],["Colour","hel",_e],["Stripes","hel2",_e]],Kit:[["Jersey pattern","pat",Yd],["Jersey","jer",_e],["Second colour","jer2",_e],["Bottoms","legs",["Trousers","Shorts"]],["Bottoms colour","leg",_e],["Gloves and shoes","glove",_e]],Bike:[["Frame","frame",_e],["Forks and wheels","trim",_e]]},B_=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],k_=["Black","Dark brown","Light brown","Blonde","Ginger","Grey","Pink","Blue"];function yf(){B.mode="gar",tr("gar"),Rh(),Q("#gar").innerHTML='<div id="turn"></div><button class="back" id="gb">Done</button><button class="back paint" id="gr">Surprise me</button><div class="bench"><div class="tabs" role="tablist"></div><div class="opts"></div></div>',Q("#gb").onclick=Ii,Q("#gr").onclick=()=>{gl(hh(Math.random,{name:B.look.name,num:B.look.num,body:B.look.body,skin:B.look.skin})),Xt.init(),Xt.tick(1),bh()};let i=Q("#turn"),t=null;i.onpointerdown=e=>{t=e.clientX;try{i.setPointerCapture(e.pointerId)}catch{}},i.onpointermove=e=>{t!=null&&(tn.to+=(e.clientX-t)*.012,tn.yaw=tn.to,t=e.clientX)},i.onpointerup=i.onpointercancel=()=>{t=null},tn.tab="Rider",tn.yaw=-.6,bh(!0)}var gl=i=>{B.look=i,Mn("look",i)};function bh(i){let t=B.look,e=Q(".opts"),n=e.scrollTop;if(i){let[r,a]=uf[tn.tab];tn.to=r+Math.round((tn.yaw-r)/6.2832)*6.2832,tn.zoom=a}Q(".tabs").innerHTML=Object.keys(uf).map(r=>`<button role="tab" aria-selected="${r===tn.tab}" data-t="${r}">${r}</button>`).join(""),e.innerHTML=tn.tab==="Name"?`<p class="lb">Name on your back</p><input id="gn" maxlength="10" value="${Ci(t.name)}" aria-label="Name on your back" autocomplete="off" autocapitalize="characters"><p class="lb">Race number</p><div class="num"><button data-n="-1" aria-label="Lower">\u2212</button><input id="gm" inputmode="numeric" maxlength="2" value="${t.num}" aria-label="Race number"><button data-n="1" aria-label="Higher">+</button></div>`:O_[tn.tab].map(([r,a,o])=>`<p class="lb">${r}</p><div class="${o[0][0]==="#"?"sw":"chips"}">${o.map((l,c)=>l[0]==="#"?`<button data-k="${a}" data-i="${c}" aria-pressed="${t[a]===c}" aria-label="${o===_e?B_[c]:o===Vr?k_[c]:"Skin tone "+(c+1)}"><i style="background:${l}"></i></button>`:`<button data-k="${a}" data-i="${c}" aria-pressed="${t[a]===c}">${l}</button>`).join("")}</div>`).join(""),e.scrollTop=i?0:n,Q(".tabs").onclick=r=>{let a=r.target.closest("button");a&&(tn.tab=a.dataset.t,bh(!0))},e.onclick=r=>{let a=r.target.closest("button");if(a&&(a.dataset.k&&(gl(Object.assign({},B.look,{[a.dataset.k]:+a.dataset.i})),He(0),e.querySelectorAll(`[data-k="${a.dataset.k}"]`).forEach(o=>o.setAttribute("aria-pressed",o===a))),a.dataset.n)){let o=(B.look.num+ +a.dataset.n)%100||(a.dataset.n>0?1:99);s(o),Q("#gm").value=o}};let s=r=>gl(Object.assign({},B.look,{num:r}));Q("#gn")&&(Q("#gn").oninput=r=>gl(Object.assign({},B.look,{name:r.target.value.toUpperCase().trim()})),Q("#gm").oninput=r=>{let a=parseInt(r.target.value.replace(/\D/g,""),10);a>0&&s(a)},Q("#gm").onblur=r=>{r.target.value=B.look.num})}var W={prof:null,t:.5},ms=i=>.5+.34*Math.sin(i*9.2+.4)*ye(0,.16,i)*(1-ye(.86,1,i)),z_=["Sweeping","Gentle","Natural","Tight","Hairpins"],Ch=()=>{let i=Q("#live"),t=i.clientWidth,e=i.clientHeight,n=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top"))||0,s=26,r=n+90,a=e-30;return{w:t,h:e,m:s,y0:r,y1:a,X:o=>s+o*(t-2*s),Y:o=>r+o*(a-r)}},js=i=>{let t=0;for(let e=0;e<Me;e++)t+=W.prof[i*Me+e]>=0;return t>Me*.6},df=i=>(i/1e3).toFixed(1)+" km";function G_(){B.mode="draw",tr("rec"),W.prof=new Float32Array(Me*Qr).fill(-1),W.n=1,W.k=0,W.id="d"+Date.now().toString(36),W.j=null,W.jm=!1,W.say="",W.any=!1,W.dirty=!0,W.sh=null,W.t=.5,W.t0=performance.now(),W.pal=W.pal==null?Math.floor(Math.random()*bn.length):(W.pal+1)%bn.length,Q("#rec").innerHTML='<canvas id="live"></canvas><button class="back" id="rb">Back</button><div class="seg tool"><button id="ml" aria-pressed="true">Line</button><button id="mj" aria-pressed="false">Jumps</button></div><button class="back paint" id="pal">Colours</button><div class="deck"><div class="parts" id="ps2"></div><div id="rt"></div><label class="bend"><span>Bends</span><input type="range" id="tw" min="0" max="100" step="5" value="50"><b id="tn">Natural</b></label><div class="bend len"><span>Length</span><button id="lm" aria-label="Shorter">\u2212</button><b id="ln"></b><button id="lp" aria-label="Longer">+</button></div><div class="two"><button class="btn alt" id="cl" disabled>Start again</button><button class="btn" id="up" disabled>Race it</button></div></div>',ff(),Ri();let i=l=>{W.k=ht(l,0,W.n-1),W.say="",W.dirty=!0,W.t0=performance.now(),Ri()},t=l=>{W.jm=l,W.say="",W.dirty=!0,Ri()};Q("#rb").onclick=Ii,Q("#pal").onclick=()=>{W.pal=(W.pal+1)%bn.length,ff(),W.dirty=!0},Q("#ml").onclick=()=>t(!1),Q("#mj").onclick=()=>t(!0),Q("#ps2").onclick=l=>{let c=l.target.closest("button");c&&i(+c.dataset.k)},Q("#cl").onclick=()=>{W.prof.fill(-1,W.k*Me,(W.k+1)*Me),W.j&&(W.j=W.j.filter(l=>Math.floor(l[0])!==W.k)),W.prof.every(l=>l<0)&&(W.j=null),W.jm=!1,W.say="",W.t0=performance.now(),Xr(),Ri()},Q("#up").onclick=()=>{let l=[...Array(W.n).keys()].find(c=>!js(c));l==null?q_():i(l)},Q("#lp").onclick=()=>{if(W.n>=Qr)return;let l=js(W.n-1);W.n++,W.say="",Xr(),i(l?W.n-1:W.k)},Q("#lm").onclick=()=>{W.n<2||(W.n--,Xr(),i(W.k))},Q("#tw").oninput=l=>{W.t=l.target.value/100,W.say="",Q("#tn").textContent=z_[Math.min(4,Math.floor(W.t*5))],W.late||(W.late=setTimeout(()=>{W.late=0,B.mode==="draw"&&W.any&&(Xr(),Ri())},80))};let e=Q("#live"),n=null,s=-1,r=l=>{let c=e.getBoundingClientRect(),h=Ch();return[W.k*Me+ht((l.clientY-c.top-h.y0)/(h.y1-h.y0),0,1)*(Me-1),ht((l.clientX-c.left-h.m)/(h.w-2*h.m),0,1)]},a=(l,c)=>{let h=Math.max(1,Math.ceil(Math.abs(c[0]-l[0])));for(let f=0;f<=h;f++)W.prof[ht(Math.round(l[0]+(c[0]-l[0])*f/h),W.k*Me,(W.k+1)*Me-1)]=l[1]+(c[1]-l[1])*f/h},o=l=>{let c=Fl(l[1]),h=performance.now();c===s&&h-W.st<260||h-(W.st||0)<55||(s=c,W.st=h,Xt.c&&(Xt.tone(c,Xt.c.currentTime,.5,.16,"sine",1),Xt.tone(c*2,Xt.c.currentTime,.2,.05,"triangle")),He(0))};e.onpointerdown=l=>{if(Xt.init(),W.jm){let c=e.getBoundingClientRect();V_(l.clientX-c.left,l.clientY-c.top);return}try{e.setPointerCapture(l.pointerId)}catch{}n=r(l),W.any=!0,W.sh=null,W.say="",a(n,n),W.dirty=!0,o(n)},e.onpointermove=l=>{if(!n)return;let c=l.getCoalescedEvents?l.getCoalescedEvents():[];for(let h of c.length?c:[l]){let f=r(h);a(n,f),n=f}W.dirty=!0,o(n)},e.onpointerup=e.onpointercancel=()=>{n&&(n=null,s=-1,Xr(),Ri())}}function Xr(){W.dirty=!0,W.sh=null,W.any=W.prof.some(e=>e>=0);let i=0;for(;i<W.n&&js(i);)i++;if(W.m=i,!i)return;let t=Mf(W.prof.subarray(0,i*Me));W.prof.set(t),W.pts=Pl(t,W.t),W.sh=nr(W.pts),W.auto=Ll(W.sh,an(Math.abs(Ml({id:W.id}))%9973+1)),W.fit=W.j?na(W.sh,W.j):W.auto.map(e=>[e,1])}function Ih(){let i=W.sh,t=Ch(),e=.01;for(let s=0;s<i.n;s+=2)e=Math.max(e,Math.abs(i.px[s])/270);let n=Math.min(1,.5/e)/270;return s=>{let r=ht(Math.round(s/3),0,i.n-1);return[t.X(.5-i.px[r]*n),t.Y(i.pz[r]/Li-W.k)]}}function V_(i,t){if(!W.sh||W.k>=W.m)return W.say="Draw this part of the track first, then add jumps.",Ri();let e=W.sh,n=Ih(),s=-1,r=46;for(let l=0;l<e.len;l+=3){let c=e.pz[Math.round(l/3)]/Li-W.k;if(c<-.02||c>1.02)continue;let h=n(l),f=Math.hypot(h[0]-i,h[1]-t);f<r&&(r=f,s=l)}if(s<0)return W.say="Tap on the track to add a jump.",Ri();W.j||(W.j=W.auto.map(l=>[+ta(e,l).toFixed(4),1]));let a=null,o=34;for(let l of W.j){let c=n(gs(e,l[0])),h=Math.hypot(c[0]-i,c[1]-t);h<o&&(o=h,a=l)}if(a){let l=ea(e,gs(e,a[0]),2);a[1]===1&&!l?(a[1]=2,W.say="Big jump. Tap again to take it away.",He(2),Xt.tick(1)):(W.j=W.j.filter(c=>c!==a),W.say="Jump removed.",He(0))}else{let l=ea(e,s,1),c=W.j.some(h=>Math.abs(gs(e,h[0])-s)<=62);l||c?(W.say=c?"Too close to another jump.":l==="bend"?"Too close to a bend to land safely. Try a straighter bit.":`Too close to the ${l}.`,He(1)):(W.j.push([+ta(e,s).toFixed(4),1]),W.say="Jump added. Tap it again to make it bigger.",He(2),Xt.tick(0))}W.fit=na(e,W.j),W.dirty=!0,Ri()}var ff=()=>{let i=bn[W.pal],t=Q("#rec").style;t.setProperty("--ink",i.ink),t.setProperty("--hot",i.hot),t.setProperty("--lit",i.pale);let e=parseInt(i.hot.slice(1),16),n=(e>>16)*.3+(e>>8&255)*.59+(e&255)*.11;t.setProperty("--bt",n>150?i.ink:"#fff")};function Ri(){let i=W.sh&&W.m===W.n,t=[0,0,0],e=W.sh?W.fit.length:0,n=W.sh&&W.j?W.j.filter(o=>o[0]<W.m).length-e:0,s=[...Array(W.n).keys()].find(o=>!js(o)),r=js(W.k);W.sh&&W.sh.corners.forEach(o=>t[o.level]++),Q("#up").disabled=!i&&(!r||s==null),Q("#up").textContent=i||s==null||s===W.k?"Race it":`Draw part ${s+1}`,Q("#cl").disabled=!W.any,Q("#cl").textContent=W.n>1?`Redo part ${W.k+1}`:"Start again",Q("#ml").setAttribute("aria-pressed",!W.jm),Q("#mj").setAttribute("aria-pressed",W.jm),Q("#ln").textContent=i?df(W.sh.len):"about "+df(W.n*1400),Q("#lm").disabled=W.n<2,Q("#lp").disabled=W.n>=Qr,Q("#rec").classList.toggle("multi",W.n>1),Q("#ps2").innerHTML=W.n>1?Array.from({length:W.n},(o,l)=>`<button data-k="${l}" aria-pressed="${l===W.k}" class="${js(l)?"ok":""}">Part ${l+1}</button>`).join(""):"";let a=W.sh?Eh(t).replace("</p>",`<i class="j"></i>${e} jump${e===1?"":"s"}</p>`):"";Q("#rt").innerHTML=W.say?Ci(W.say):W.jm?W.sh?n>0?`${n} jump${n>1?"s are":" is"} too close to a bend and will be left out.`:"Tap the track to add a jump. Tap a jump to make it bigger, then again to remove it.":"Draw the track first, then add jumps.":r?a:W.n>1?`Part ${W.k+1} of ${W.n}. Draw from the top down to the bottom.`:W.any?"Keep going, right down to the finish.":"Draw from the start at the top down to the finish."}var H_=["#35d07f","#ffc23c","#ff4b3a"];function W_(i){let t=Q("#live"),e=Ch(),{w:n,h:s,X:r,Y:a}=e,o=Math.min(devicePixelRatio||1,2);if(!n||!W.dirty&&(W.any||W.k))return;(t.width!==Math.round(n*o)||t.height!==Math.round(s*o))&&(t.width=Math.round(n*o),t.height=Math.round(s*o)),W.dirty=!1;let l=t.getContext("2d"),c=bn[W.pal];l.setTransform(o,0,0,o,0,0),l.lineCap=l.lineJoin="round",l.fillStyle=c.mid,l.fillRect(0,0,n,s);for(let b=0;b<7;b++){l.fillStyle=b&1?c.shade:c.lit,l.globalAlpha=b&1?.45:.6,l.beginPath();let S=s*(b+.25)/6.5;l.moveTo(0,S);for(let _=0;_<=n;_+=12)l.lineTo(_,S+Math.sin(_*.016+b*1.9)*15+Math.sin(_*.041+b)*6);for(let _=n;_>=0;_-=12)l.lineTo(_,S+26+Math.sin(_*.019+b*2.3)*17);l.fill()}l.globalAlpha=1;let h=b=>{let S=W.prof[W.k*Me+ht(Math.round(b*(Me-1)),0,Me-1)];return S<0?null:S},f=W.k===0,u=W.k===W.n-1,p=null,x=null,v=!1;for(let b=0;b<Me&&!v;b++)v=W.prof[W.k*Me+b]>=0;if(W.sh&&W.k<W.m){let b=W.sh,S=Ih();x=E=>S(E*3);let _=0,g=b.n-1,y=f?0:W.k-.12,C=u?W.n-.001:Math.min(W.m,W.k+1.12);for(;_<b.n-2&&b.pz[_]/Li<y;)_++;for(;g>_+1&&b.pz[g]/Li>C;)g--;p=[_,g]}let m=an(31+W.k*7);for(let b=0;b<70;b++){let S=m()*n,_=14+m()*(s-20),g=7+m()*6,y=ht((_-e.y0)/(e.y1-e.y0),0,1),C=1e9;if(x)for(let E=p[0];E<p[1];E+=4){let D=x(E);C=Math.min(C,Math.hypot(D[0]-S,D[1]-_))}else if(v)for(let E=0;E<=40;E++){let D=h(E/40);D!=null&&(C=Math.min(C,Math.hypot(r(D)-S,a(E/40)-_)))}else C=Math.abs(r(ms(y))-S);C<27||(l.fillStyle=c.tree,l.beginPath(),l.moveTo(S,_-g*1.5),l.lineTo(S+g*.75,_+g*.5),l.lineTo(S-g*.75,_+g*.5),l.fill(),l.fillStyle=c.treeLit,l.beginPath(),l.moveTo(S,_-g*1.5),l.lineTo(S,_+g*.5),l.lineTo(S-g*.75,_+g*.5),l.fill())}let d=(b,S,_,g,y)=>{l.strokeStyle=y,l.lineWidth=g,l.beginPath();let C=!1;for(let E=0;E<=160;E++){let D=X_(S,_,E/160),k=b(D);if(k==null){C=!1;continue}C?l.lineTo(r(k),a(D)):l.moveTo(r(k),a(D)),C=!0}l.stroke()},M=(b,S,_)=>{l.fillStyle=c.ink,l.fillRect(b-24,S-5,48,10);for(let g=0;g<12;g++)for(let y=0;y<2;y++)g+y&1&&(l.fillStyle="#fff",l.fillRect(b-22+g*3.7,S-3.6+y*3.6,3.7,3.6));_&&(l.font="400 17px Federo,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=c.pale,l.strokeText(_,b,S+(_==="Start"?-11:21)),l.fillStyle=c.ink,l.fillText(_,b,S+(_==="Start"?-11:21)))},T=(b,S,_,g)=>{let y=_>1?17:12.5;l.globalAlpha=g?1:.45,l.fillStyle=g?"#fff":"#b9bec9",l.strokeStyle=c.ink,l.lineWidth=3,l.beginPath(),l.arc(b,S,y,0,7),l.fill(),l.stroke(),l.fillStyle=c.hot,l.beginPath(),l.moveTo(b-y*.58,S+y*.38),l.lineTo(b+y*.5,S+y*.38),l.lineTo(b+y*.5,S-y*.5),l.closePath(),l.fill(),l.lineWidth=1.8,l.stroke(),l.globalAlpha=1};if(x){let b=(C,E,D,k)=>{l.strokeStyle=k,l.lineWidth=D,l.beginPath();for(let R=C;R<=E;R++){let U=x(R);R===C?l.moveTo(...U):l.lineTo(...U)}l.stroke()},[S,_]=p;b(S,_,17,c.ink),b(S,_,12,c.d0),l.lineCap="butt";for(let C of W.sh.corners){if(C.b/3<S||C.a/3>_)continue;let E=ht(Math.round(C.a/3),S,_),D=ht(Math.round(C.b/3),S,_);D>E&&b(E,D,12,H_[C.level])}l.lineCap="round",f&&M(...x(S),"Start"),u&&M(...x(_),"Finish");let g=new Set(W.fit.map(C=>Math.round(C[0]))),y=W.j||W.auto.map(C=>[ta(W.sh,C),1]);for(let[C,E]of y){if(C<W.k-.05||C>W.k+1.05||C>W.m)continue;let D=gs(W.sh,C),k=Math.round(D/3),R=x(k);T(R[0],R[1],E,g.has(Math.round(D)))}}else if(v)d(h,0,1,17,c.ink),d(h,0,1,12,c.d0);else if(W.k){let b=W.prof[W.k*Me-1],S=r(b<0?.5:b),_=a(0);l.fillStyle=c.hot,l.strokeStyle=c.ink,l.lineWidth=3,l.beginPath(),l.arc(S,_,12,0,7),l.fill(),l.stroke(),l.font="400 18px Federo,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=c.pale,l.strokeText("Carry on from here",ht(S,90,n-90),_+36),l.fillStyle=c.ink,l.fillText("Carry on from here",ht(S,90,n-90),_+36),u&&M(n/2,a(1),"Finish")}else{let b=Math.min(1,(i-W.t0)/2600%1.35),S=.02+.96*b;l.setLineDash([1,13]),d(ms,.02,.98,5,c.ink),l.setLineDash([]),d(ms,.02,S,11,c.ink),d(ms,.02,S,7,c.d0),M(r(ms(0)),a(0),"Start"),M(r(ms(1)),a(1),"Finish"),l.fillStyle=c.hot,l.strokeStyle=c.ink,l.lineWidth=3,l.beginPath(),l.arc(r(ms(S)),a(S),13,0,7),l.fill(),l.stroke()}}var X_=(i,t,e)=>i+(t-i)*e;function Mf(i){let t=i.length,e=Float32Array.from(i),n=-1;for(let s=0;s<t;s++)if(i[s]>=0){if(n<0)e.fill(i[s],0,s);else for(let r=n+1;r<s;r++)e[r]=i[n]+(i[s]-i[n])*(r-n)/(s-n);n=s}return n>=0&&e.fill(i[n],n),Array.from(e,(s,r)=>+((e[Math.max(0,r-1)]+2*s+e[Math.min(t-1,r+1)])/4).toFixed(3))}function q_(){let i={id:W.id,name:"",pal:W.pal,prof:Mf(W.prof.subarray(0,W.n*Me)),t:W.t};W.j&&(i.j=W.j.filter(t=>t[0]<W.n));for(let t=0;t<20&&(!i.name||B.own.some(e=>e.name===i.name));t++)i.name=cf[Math.floor(Math.random()*cf.length)];He(2),B.own.unshift(i),B.own.length>60&&(B.own.length=60),Mn("own",B.own),Zr(i,{})}var ue=null,Sh=0,Ks=0,Ge={t:0,n:0},Y_=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],$_=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"],bf="On your side, this phone can't feel you tip it forward. Roll back a little, or switch to touch in Settings.";function Sl(i){let t=0,e=0,n=0,s=1,r=0,a=0,o=!1;Pt.clear(),Pt.on(!0),Xe.innerHTML='<div class="tune"><h2></h2><p></p><div class="gauge"><i></i><b></b></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button></div>',Xe.open||Xe.showModal();let l=Xe.querySelector("h2"),c=Xe.querySelector("p"),h=Xe.querySelector(".gauge i"),f=Q("#ok"),u=(d,M,T)=>{l.textContent=d,c.textContent=M,f.textContent=T||"",f.hidden=!T},p=()=>{o||(o=!0,cancelAnimationFrame(r),Xe.removeEventListener("close",p),Xe.open&&Xe.close(),Pt.on(!1),i&&i())},x=()=>{t=0,u("Set up tilt","Hold the phone the way you want to ride, then press the button.","This is comfortable")},v=()=>Pt.raw;x();let m=d=>{r=requestAnimationFrame(m);let M=Math.min(.05,(d-a)/1e3||0);if(a=d,Pt.read(M),t!==1)return;let T=v();h.style.width=Math.min(100,Math.abs(T)/12*100)+"%",Math.abs(T)>7?(Math.sign(T)!==s&&(s=Math.sign(T),e=0,n=0),e+=M,n=Math.max(n,Math.abs(T)),e>.6&&(t=2,B.set.flip=s<0,B.set.fwd=ht(n*.8,7,16),B.set.tuned=1,B.set.mode="tilt",Mn("set",B.set),vl(),He(2),Xt.tick(1),h.style.width="100%",u("Got it","That now makes you go faster. Tip the other way to brake, and lean left or right to steer.","Ready to ride"),Q("#no").textContent="Do it again")):e=0};r=requestAnimationFrame(m),f.onclick=()=>{if(t===0){if(!Pt.live){c.textContent="No tilt reading yet. Give the phone a little move and try again.";return}if(Pt.level(Pt.v,Pt.q,!0),Pt.blind()){c.textContent=bf;return}t=1,e=0,n=0,u("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")}else p()},Q("#no").onclick=()=>{t===2?(Q("#no").textContent="Skip",h.style.width="0",x()):(B.set.tuned=1,Mn("set",B.set),p())},Xe.addEventListener("close",p)}function Zr(i,t){if(t=t||{},Pt.useTilt()&&!B.set.tuned)return Xt.init(),Sl(()=>Zr(i,t));B.fc=xh(B.fc&&B.fc.now),B.after=!1,clearTimeout(B.wake),Xt.init(),tr("run"),B.mode="load",B.p=i,B.o=t,Q("#hud").className="",Q("#hud").style.setProperty("--o",bn[i.pal].ink);let e=nr(Yr(i)).corners.reduce((n,s)=>(n[s.level]++,n),[0,0,0]);Q("#hud").innerHTML=`<div class="top"><div class="tl"><b id="ps">6th</b><b id="sp">0<small>km/h</small></b></div><button id="quit">Leave</button><span></span></div><canvas id="mini" role="img" aria-label="Map of the riders around you"></canvas><div id="bar">${[5,4,3,2,1,0].map(n=>`<i data-i="${n}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><div id="intro"><h1>${Ci(i.name)}</h1>${t.league!=null?`<p>${_n[t.league].name}, round ${Qs(t.league).round+1}</p>`:""}<p class="wx">${af(B.fc.now,F_(i))}${ps[B.fc.now].rain>.4?". Slippery track, brake early":""}</p>${Eh(e)}</div><div id="tip"></div><div id="ball"><i></i></div><button id="cen">Reset tilt</button><div id="rdy" hidden></div>`,Q("#quit").onclick=()=>{wh()||Sf()},Q("#cen").onclick=()=>{Pt.centre(),He(1),pi("Tilt reset")},setTimeout(()=>{if(B.mode!=="load")return;(!B.M||B.Mid!==i.id)&&(B.M=Xh(Yr(i),Math.abs(Ml(i))%9973+1,i.j),B.Mid=i.id),Rh();let n=i.l==null,s=n&&B.best[i.id]?1:0,r=n?B.lg.open:i.l,a=$h(r,n?-.01+.01*s:0);ue.load(B.M,bn[i.pal],[B.look,...uh(a.map(o=>o.name),B.look)]),ue.sk.plan(B.fc),B.wt2=0,B.race=new jr(B.M,a,Date.now()%9999,B.set.help?.55:.2),B.r=B.race.me,B.over=0,B.lastPos=6,Pt.on(!0),Pt.clear(),B.cal=!1,Pt.touch.steer=0,Pt.touch.gas=.45,Q("#ball").hidden=Q("#cen").hidden=!Pt.useTilt(),ml.load(B.M,bn[i.pal],ue.tint),document.querySelectorAll("#bar i").forEach(o=>{o.style.background=ue.tint[o.dataset.i]}),$r(!0),t.quick?(Q("#intro").hidden=!0,ue.u.front.value=1e6,Ph()):(B.mode="map",Ge.t=0,Xt.voice(Jh(yl(i))),setTimeout(()=>{B.mode==="map"&&Xt.whole(1)},60))},40)}var Sf=()=>{Lh(),B.o.league!=null?$i(B.o.league):Ii()};function Ph(){B.mode="ready",wl(!1)}function wh(){return B.mode==="ride"?(Th(),!0):B.mode==="count"?(B.mode="ride",Th(),!0):B.mode==="grid"?(Ph(),!0):!1}function Th(){B.mode!=="ride"||B.r.done||(B.mode="pause",B.pn=performance.now(),Xt.c&&Xt.c.suspend(),wl(!0))}function wl(i){let t=Q("#rdy"),e=Pt.useTilt();B.cs=0,clearTimeout(B.wake),B.wake=setTimeout(()=>$r(!1),3e5),Q("#hud").classList.remove("go"),Q("#quit").hidden=i,Q("#quit").textContent="Leave",Q("#cen").hidden=Q("#ball").hidden=!0,Q("#tip").textContent="",Q("#msg").className="",Q("#msg").textContent="",Q("#note").className="",t.innerHTML=`<div class="rw">${e?'<div id="lvl"><i></i></div>':""}<div><h2>${i?"Paused":"Ready?"}</h2><p id="rm">${e?"Stand, sit or lie down. If you've moved, hold the phone how you like it and calibrate.":i?"Take your time.":"Drag to steer. Drag up to go faster, down to brake."}</p></div></div><button class="btn" id="rg">${i?"Carry on":"Start race"}</button>${e?'<button class="btn alt" id="rc">Calibrate</button>':""}<div class="links">${e?'<button id="rs">Set up tilt again</button>':""}${i?'<button id="rl">Leave race</button>':""}</div>`,t.hidden=!1,Q("#rg").onclick=()=>{B.cs||(t.hidden=!0,Q("#quit").hidden=!1,Q("#quit").textContent="Pause",Q("#cen").hidden=Q("#ball").hidden=!Pt.useTilt(),Q("#hud").classList.add("go"),$r(!0),Xt.c&&Xt.c.resume(),B.mode=i?"count":"grid",Ge.t=0,Ge.n=4)},e&&(Q("#rc").onclick=()=>{if(!Pt.live){Q("#rm").textContent="No tilt reading yet. Give the phone a little move and try again.";return}B.cs||(B.cs=1,B.ct=0,Q("#rm").textContent="Hold still...",Q("#rc").disabled=Q("#rg").disabled=!0)},Q("#rs").onclick=()=>Sl(()=>{Pt.clear(),Pt.on(!0),B.cal=!1,wl(i)})),i&&(Q("#rl").onclick=()=>{Xt.c&&Xt.c.resume(),Sf()})}function pf(i){if(!Pt.useTilt()||Xe.open)return;Pt.read(i);let t=Q("#lvl i");if(t&&(t.style.transform=`translate(${Pt.steer*27}px,${-Pt.gas*27}px)`,Q("#lvl").className=Pt.gas>.12?"go":Pt.gas<-.12?"br":""),B.cs===2){let e=Pt.rawL,n=Math.sign(e);Math.abs(e)<8||n!==B.csn?(B.ct=0,B.csn=n):(B.ct+=i)>.45&&(B.set.over=n,Mn("set",B.set),vl(),B.cs=0,B.cal=!0,He(2),Q("#rm").textContent="Done. That now steers right. Bring it back to level to start.",Q("#rc").disabled=Q("#rg").disabled=!1);return}if(B.cs&&(Pt.settle(B.ct===0,!0),B.ct+=i,B.ct>.8)){if(Pt.over){B.cs=2,B.ct=0,He(1),Q("#rm").textContent="You're on your back. Now lean the phone to the right and hold it.";return}B.cs=0,B.cal=!Pt.blind(),He(2),Q("#rm").textContent=B.cal?"Done. This is now level. Tip and lean to try it.":bf,Q("#rc").disabled=Q("#rg").disabled=!1}}function Lh(){Xt.hush(),Pt.on(!1),clearTimeout(B.wake),B.wake=setTimeout(()=>$r(!1),9e4)}function pi(i,t){let e=Q("#msg");e&&(e.innerHTML=i,e.className="",e.offsetWidth,e.className="pop "+(t||""))}function Z_(i){let t=B.r,e=s=>{ue.shake=Math.max(ue.shake,s)};for(let[s,r]of i){if(s!==t){Math.abs(s.s-t.s)<45&&r[0]==="crash"?(ue.burst(s,40,8),Xt.thud(.25),s.s>t.s&&pi(s.name+" is down")):r[0]==="wall"&&Math.abs(s.s-t.s)<30&&ue.burst(s,6,4);continue}if(r[0]==="land")r[1]>.4&&(Xt.thud(ht(r[1]*.34,.12,.6)),e(ht(r[1]*.42,0,.8)),ue.burst(t,24,6)),r[2]&&(Xt.boost(),pi("Boost"));else if(r[0]==="bump"){let a=performance.now();a-(B.bt||0)>260&&(B.bt=a,Xt.clash(),He(2),e(.6),ue.sparks(t))}else if(r[0]==="wall"){let a=performance.now();a-(B.wt||0)>260&&(B.wt=a,Xt.thud(.4),He(2),e(.8),ue.burst(t,22,6))}else if(r[0]==="crash")Xt.thud(.65),He(3),ue.shake=1.3,ue.burst(t,80,10),pi(r[1]==="bales"?"Into the bales":"Wipeout","bad");else if(r[0]==="finish"){Xt.end(t.pos<4),He(3),pi(t.pos===1?"You won!":mi[t.pos]+" place"),B.over=3,Xt.band=!1;for(let a=0;a<60;a++)ue.puff(-t.x+(Math.random()-.5)*18,t.y+8+Math.random()*3,t.z+(Math.random()-.5)*18,(Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5,.3+Math.random()*.3,2+Math.random(),[ue.cl.hot,ue.cl.pale,ue.cl.ink][a%3],3)}}let n=t.pos;if(n!==B.lastPos&&!t.done){let s=performance.now();n<B.lastPos&&t.t>3&&s-(B.pt||0)>1500&&(B.pt=s,pi(n===1?"You lead!":"Up to "+mi[n])),B.lastPos=n;let r=Q("#ps");r.textContent=mi[n],r.classList.remove("hop"),r.offsetWidth,r.classList.add("hop")}}function J_(){let i=B.r,t=Q("#note"),e=i.done?null:Yh(B.M,i);if(!e){t.className="",B.nc=null;return}let{c:n,dist:s}=e,r=Math.sqrt(n.v*n.v*.94*ia(i.w)+22*sa(i.w)*Math.max(0,s+(n.apex-n.a)*.5-4)),a=n.level===0&&!(i.w>.35)?"g":i.v>r?"r":i.v>r*.86||n.level===2?"a":"g";if(B.nc!==n){B.nc=n;let c=n.angle>1.75?2:n.angle>.85?1:0;Q("#na").setAttribute("d",Y_[c]),Q("#nh").setAttribute("d",$_[c]),t.querySelector("svg").style.transform=n.dir<0?"scaleX(-1)":"",n.level===2&&(Xt.tick(0),He(0))}t.className="on "+a;let o=a==="r"?"Brake!":n.level===0?a==="a"?"Ease off":"Flat out":n.level===1?"Ease off":"Slow",l=t.querySelector("b");l.textContent!==o&&(l.textContent=o),a==="r"&&B.warn!==n&&(B.warn=n,Xt.tick(1),He(1))}function wf(){Lh();let i=B.race,t=B.r,e=B.p,n=B.o.league;t.steer=t.gas=0;for(let c=0;c<7200&&i.riders.some(h=>!h.done);c++)i.step(1/60);let s=i.order(),r=s[0].time,a=B.best[e.id],o=!a||t.time<a.t;B.best[e.id]={p:Math.min(t.pos,a?a.p:6),t:Math.min(t.time,a?a.t:1e9)},Mn("times",B.best);let l={pos:t.pos,time:t.time,record:o&&!!a,league:n,table:s.map((c,h)=>({name:c.name,me:c===t,c:ue.tint[c.id],t:n!=null?`+${Ul[h]} pts`:c.done?h?"+"+(c.time-r).toFixed(1):qr(r):""}))};if(n!=null){let c=Qs(n);if(s.forEach((h,f)=>{c.pts[h.name]=(c.pts[h.name]||0)+Ul[f],f||(c.wins=c.wins||{},c.wins[h.name]=(c.wins[h.name]||0)+1)}),c.res[c.round]=t.pos,c.round++,c.round>=4){let h=Ah(n).findIndex(u=>u.me)+1,f=h<=ra&&B.lg.open===n;c.best=Math.min(h,c.best||6),f&&n<4&&(B.lg.open=n+1),l.news=`<p class="news ${h<=ra?"good":""}">${h===1?"Champion!":mi[h]+" overall."} ${h<=ra?n<4?f?`You're promoted to the ${_n[n+1].name}.`:"Another podium.":"A World Series medal.":"The top 3 go up. Have another go."}</p>`}gf()}bl(e,l)}var K_=[[2,()=>Pt.useTilt()?"Lean the phone left and right to steer":"Drag left and right to steer"],[8,()=>Pt.useTilt()?"Tip it forward to go faster":"Drag up to go faster"],[15,()=>Pt.useTilt()?"Tip it back to brake when the sign turns red":"Drag down to brake when the sign turns red"],[23,()=>"Tuck in behind a rider for a slipstream"],[30,()=>""]],xl=["map","dive","ready","grid","ride","pause","count"];function Tf(i){requestAnimationFrame(Tf);let t=Math.min(.05,(i-Sh)/1e3||.016);if(Sh=i,B.mode==="draw")return W_(i);if(B.mode==="gar"){if(B.hold)return;tn.yaw+=(tn.to-tn.yaw)*Math.min(1,t*7);let o=Q(".bench");return ue.studio(B.look,t,i,tn.yaw,tn.zoom,o.offsetTop/Q("#gar").clientHeight,"#31406f")}if(B.after&&!B.hold&&ue&&B.race)return ue.frame(B.race,t,i,"end",.41);if(!xl.includes(B.mode)||B.hold)return;let e=B.r,n=B.M,s=B.race;if(B.mode==="ready")return pf(t),s.riders.forEach((o,l)=>{o.lean=Math.sin(i*.004+l)*.05}),ue.frame(s,t,i,"ride",1);if(B.mode==="pause")return pf(t),ue.frame(s,0,B.pn,"ride",1);if(Pt.read(t),Pt.useTilt()&&(Q("#ball i").style.transform=`translate(${Pt.steer*21}px,${-Pt.gas*21}px)`,Q("#ball").className=Pt.gas>.12?"go":Pt.gas<-.12?"br":""),B.mode==="map"){Ge.t+=t,ue.u.front.value=ye(0,3.4,Ge.t)*n.len+20,ue.frame(s,t,i,"map",ht(Ge.t/4.6,0,1)),Ge.t>4.6&&(B.mode="dive",Ge.t=0,ue.u.front.value=1e6,Q("#intro").classList.add("off"));return}if(B.mode==="dive"){Ge.t+=t;let o=Ge.t/2.1;ue.frame(s,t,i,"dive",ht(o,0,1)),o>=1&&Ph();return}if(B.mode==="count"){Ge.t+=t;let o=3-Math.floor(Ge.t/.6);return!B.cal&&Ge.t<1.6&&Pt.settle(Ge.t<=t),o<Ge.n&&(Ge.n=o,o>0?(pi(o,"cnt"),Xt.tick(0),He(1)):(B.mode="ride",B.cal=!1,Xt.tick(1),pi("Go!","cnt"),He(2),Ks=0)),ue.frame(s,0,B.pn,"ride",1)}if(B.mode==="grid"){Ge.t+=t;let o=3-Math.floor(Ge.t/.8);!B.cal&&Ge.t<2.1&&Pt.settle(Ge.t<=t),o<Ge.n&&(Ge.n=o,o===3&&Pt.useTilt()&&!B.cal&&(Q("#tip").textContent="Hold the phone how you like it"),o>0?(pi(o,"cnt"),Xt.tick(0),He(1)):(Q("#tip").textContent="",B.mode="ride",B.cal=!1,Xt.tick(1),Xt.startBand(),pi("Go!","cnt"),He(2),Ks=0)),s.riders.forEach((l,c)=>{l.lean=Math.sin(i*.004+c)*.05}),ue.frame(s,t,i,"ride",1),ml.draw(Q("#mini"),s,ue.hd,t);return}if(B.auto){let o=Nl(e,1.05,0,0);e.steer=ht((o-e.help*n.kap(e.s)*e.v)/Math.max(.7,Math.min(2.1,21/Math.max(e.v,5))),-1,1),Pt.steer=e.steer}else e.steer=Pt.steer,e.gas=Pt.gas;for(s.wet=ue.sk.wet,s.wet>.35&&!e.done&&(B.wt2=(B.wt2||0)+t),Ks=Math.min(Ks+t,.1);Ks>=1/120;)Z_(s.step(1/120)),Ks-=1/120;Xt.ride(n,e),ue.frame(s,t,i,"ride",1),ml.draw(Q("#mini"),s,ue.hd,t);let r=Math.round(e.v*2.1),a=Q("#sp");if(B.kmh!==r&&(B.kmh=r,a.firstChild.nodeValue=r),document.querySelectorAll("#bar i").forEach(o=>{o.style.left=ht(s.riders[o.dataset.i].s/n.finish,0,1)*100+"%"}),J_(),B.seen){let o=B.wt2>0&&B.wt2<4&&!e.done?"Slippery track, brake earlier":e.draft>.45&&!e.done?"Slipstream":"";Q("#tip").textContent!==o&&(Q("#tip").textContent=o)}else{let o="";for(let[l,c]of K_)e.t>l&&(o=c());Q("#tip").textContent!==o&&(Q("#tip").textContent=o),e.done&&(B.seen=1,Mn("seen3",1),Q("#tip").textContent="")}B.over>0&&(B.over-=t,B.over<=0&&wf())}var Tl=Q("#gl"),fi=null,j_=0;Tl.addEventListener("pointerdown",i=>{if(B.mode==="map"){Xt.hush(),Ge.t=99;return}fi={id:i.pointerId,x:i.clientX,y:i.clientY,g:Pt.touch.gas},B.mode==="ride"&&B.r.air&&Pt.useTilt()&&B.r.trick(["back","whip","spin","front"][j_++%4])});Tl.addEventListener("pointermove",i=>{if(!fi||i.pointerId!==fi.id||Pt.useTilt())return;let t=Math.min(120,innerWidth*.26),e=i.clientX-fi.x;Math.abs(e)>t&&(fi.x=i.clientX-Math.sign(e)*t),Pt.touch.steer=ht((i.clientX-fi.x)/t,-1,1);let n=fi.y-i.clientY;Pt.touch.gas=ht(.45+n/70,-1,1)});var Af=i=>{fi&&i.pointerId===fi.id&&(fi=null,Pt.touch.steer=0,Pt.touch.gas=.45)};Tl.addEventListener("pointerup",Af);Tl.addEventListener("pointercancel",Af);Q("#home").addEventListener("click",i=>{Xt.init();let t=n=>i.target.closest(n),e=t("[data-locked]");if(e){e.classList.remove("no"),e.offsetWidth,e.classList.add("no");return}if(t("#gear"))return _l();if(t("#lgo"))return $i(Math.min(B.lg.open,4));if(t("#draw"))return G_();if(t("#ride"))return yf();if(t(".lg"))return $i(+t(".lg").dataset.l);t(".card")&&bl(mf(t(".card").dataset.p))});window.HH={G:B,D:W,lay:Ih,Ctl:Pt,get view(){return ue},start:Zr,home:Ii,pause:Th,leaguePage:$i,trackPage:bl,trackOf:xs,settings:_l,tuneTilt:Sl,garage:yf,rivalLooks:uh,Q:tn,forecast:xh,WEATHER:ps,LEAGUES:_n,table:Ah,finish:wf,insets(i,t){document.documentElement.style.setProperty("--top",i+"px"),document.documentElement.style.setProperty("--bot",t+"px")},onPause(){wh(),B.cs=0,B.hold=!0,xl.includes(B.mode)&&Pt.on(!1),Xt.c&&Xt.c.suspend()},onResume(){B.hold=!1,Sh=performance.now(),xl.includes(B.mode)&&Pt.on(!0),Xt.c&&B.mode!=="pause"&&Xt.c.resume(),["ready","pause"].includes(B.mode)&&wl(B.mode==="pause")},back(){return Xe.open?(Xe.close(),!0):B.mode==="home"?!1:wh()?!0:["load",...xl].includes(B.mode)&&(Xt.c&&Xt.c.resume(),Lh(),B.o.league!=null)?($i(B.o.league),!0):(Ii(),!0)}};Xt.on=!B.mute;(document.fonts?Promise.all([document.fonts.load("40px Federo"),document.fonts.ready]):Promise.resolve()).then(()=>{Ii(),kn&&kn.ready(),requestAnimationFrame(Tf)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
