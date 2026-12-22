(()=>{var xt=(i,t,e)=>i<t?t:i>e?e:i,Gt=(i,t,e)=>i+(t-i)*e,be=(i,t,e)=>(e=xt((e-i)/(t-i),0,1),e*e*(3-2*e));function Mn(i){return i=i>>>0||1,()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qe=3,Ge=5.6,gi=Ge+6.6,Le=3,xf=.17,gl=17,Ve=160;function _l(i,t,e){for(let n=0;n<60;n++){let s=Mn(i*97+n*7919),r=[],a=(_,p)=>{for(let d=0;d<_;d++)r.push(p(d/_))},o=0,l=s()<.5?1:-1,c=0;for(a(26,()=>0);r.length*qe<e-150;){let _=s(),p=_<.3+t*.22?"slow":_<.66?"mid":"fast",d=p==="slow"?Gt(24,13.5,t)+s()*5:p==="mid"?Gt(52,32,t)+s()*14:85+s()*50,v=p==="slow"?Gt(70,135,t):p==="mid"?70:42,T=p==="slow"?55:24;l=o*l>.5||s()<.82?-l:l;let S=(T+s()*(v-T))*Math.PI/180,R=1.75;if(Math.abs(o+l*S)>R&&(Math.sign(o)===l&&(l=-l),S=Math.min(S,Math.abs(l*R-o))),S<.2)continue;let M=Math.max(4,Math.round(S*d*1.35/qe)),g=E=>be(0,.3,E)*(1-be(.7,1,E)),y=0;for(let E=0;E<M;E++)y+=g(E/M);let I=l*S/(y*qe);a(M,E=>I*g(E)),o+=l*S,p==="slow"&&c++,a(Math.round((p==="fast"?14:Gt(46,22,t))/qe+s()*(s()<.3?40:12)),()=>0)}a(24,_=>-o/(24*qe)),a(26,()=>0);let h=[[0,0]],f=0;for(let _ of r){f+=_*qe;let p=h[h.length-1];h.push([p[0]+Math.sin(f)*qe,p[1]+Math.cos(f)*qe])}let u=h.map(_=>_[0]);if(Math.max(...u)-Math.min(...u)>330||c<1+t*3||h[h.length-1][1]<e*.3)continue;let x=!0;for(let _=0;_<h.length&&x;_+=3)for(let p=_+24;p<h.length;p+=3)if(Math.hypot(h[_][0]-h[p][0],h[_][1]-h[p][1])<36){x=!1;break}if(x)return h}return _l(i+1e3,Math.max(0,t-.15),e)}function vl(i){let n=[];for(let r=-8;r<Ve+8;r++)n.push([(.5-i[xt(r,0,Ve-1)])*270,r*1250/Ve]);let s=r=>{let a=[r[0]],o=0;for(let l=1;l<r.length;l++){let c=Math.hypot(r[l][0]-r[l-1][0],r[l][1]-r[l-1][1]),h=qe-o;for(;h<=c;)a.push([Gt(r[l-1][0],r[l][0],h/c),Gt(r[l-1][1],r[l][1],h/c)]),h+=qe;o=c-(h-qe)}return a};n=s(n);for(let r=0;r<900;r++){let a=0,o=n.map(l=>l.slice());for(let l=1;l<n.length-1;l++){let c=_f(n,l);a=Math.max(a,Math.abs(c));let h=r<14||Math.abs(c)>1/17?.5:Math.abs(c)>1/22?.25:0;h&&(o[l][0]=Gt(n[l][0],(n[l-1][0]+n[l+1][0])/2,h),o[l][1]=Gt(n[l][1],(n[l-1][1]+n[l+1][1])/2,h))}if(n=o,r%25===24&&(n=s(n)),r>14&&a<1/15)break}return s(n)}function _f(i,t){let e=i[t-1],n=i[t],s=i[t+1],r=n[0]-e[0],a=n[1]-e[1],o=s[0]-n[0],l=s[1]-n[1],c=Math.hypot(r,a)||1;return Math.asin(xt((o*a-l*r)/(c*(Math.hypot(o,l)||1)),-1,1))/c}function Ks(i){let t={},e=t.n=i.length,n=t.len=(e-1)*qe,s=t.px=new Float64Array(e),r=t.pz=new Float64Array(e),a=t.th=new Float64Array(e),o=t.k=new Float64Array(e),l=1e9,c=-1e9,h=1e9,f=-1e9;i.forEach(([m,x],_)=>{s[_]=m,r[_]=x,l=Math.min(l,m),c=Math.max(c,m),h=Math.min(h,x),f=Math.max(f,x)});for(let m=0;m<e;m++){let x=Math.max(0,m-1),_=Math.min(e-1,m+1);a[m]=Math.atan2(s[_]-s[x],r[_]-r[x])}for(let m=1;m<e;m++){for(;a[m]-a[m-1]>Math.PI;)a[m]-=2*Math.PI;for(;a[m]-a[m-1]<-Math.PI;)a[m]+=2*Math.PI}let u=new Float64Array(e);for(let m=1;m<e-1;m++)u[m]=(a[m+1]-a[m-1])/(2*qe);for(let m=0;m<e;m++){let x=0,_=0;for(let p=-2;p<=2;p++){let d=xt(m+p,0,e-1),v=3-Math.abs(p);x+=u[d]*v,_+=v}o[m]=x/_}t.corners=[];for(let m=0;m<e;m++)if(Math.abs(o[m])>1/150){let x=Math.sign(o[m]),_=m,p=0,d=m,v=0;for(;m<e&&o[m]*x>1/170;)Math.abs(o[m])>p&&(p=Math.abs(o[m]),d=m),v+=Math.abs(o[m])*qe,m++;if(v>.22){let T=Dh(p);t.corners.push({a:_*qe,b:m*qe,apex:d*qe,dir:x,k:p,angle:v,v:T,level:T>34?0:T>23?1:2})}}return Object.assign(t,{x0:l,x1:c,z0:h,z1:f}),t}function Lh(i,t){let e=Ks(i),n=Mn(t),{n:s,len:r,px:a,pz:o,th:l,k:c,x0:h,x1:f,z0:u,z1:m}=e;e.seed=t;let x=e.e=new Float64Array(s),_=P=>-xf*(P-u)-9*Math.sin((P-u)*.011+t);for(let P=0;P<s;P++)x[P]=_(o[P]);for(let P=0;P<6;P++)for(let k=1;k<s-1;k++)x[k]=(x[k-1]+2*x[k]+x[k+1])/4;e.jumps=[];let p=0,d=(P,k)=>{for(let H=Math.max(0,P/qe|0);H<=Math.min(s-1,k/qe);H++)if(Math.abs(c[H])>1/200)return!1;return!0};for(let P=110;P<r-170;P+=9)P-p>170&&d(P-24,P+62)&&n()<.8&&(e.jumps.push(P),p=P);e.bumps=[];for(let P=90;P<r-120;P+=12)d(P-6,P+56)&&e.jumps.every(k=>Math.abs(k-P-20)>75)&&e.bumps.every(k=>Math.abs(k-P)>150)&&n()<.5&&e.bumps.push(P);let v=120,T=e.W=Math.ceil((f-h+2*v)/Le)*Le,S=e.D=Math.ceil((m-u+2*v)/Le)*Le,R=e.C=T/Le+1,M=e.R=S/Le+1,g=e.ox=h-v,y=e.oz=u-v,I=e.h=new Float32Array(R*M),E=e.dist=new Float32Array(R*M).fill(99),F=new Int32Array(R*M).fill(-1),B=Array.from({length:24},()=>n()*6.28);for(let P=0;P<s;P++){let k=Math.round((a[P]-g)/Le),H=Math.round((o[P]-y)/Le);for(let X=Math.max(0,H-11);X<=Math.min(M-1,H+11);X++)for(let st=Math.max(0,k-11);st<=Math.min(R-1,k+11);st++){let ut=Math.hypot(g+st*Le-a[P],y+X*Le-o[P]),Dt=X*R+st;ut<E[Dt]&&(E[Dt]=ut,F[Dt]=P)}}for(let P=0;P<M;P++)for(let k=0;k<R;k++){let H=g+k*Le,X=y+P*Le,st=P*R+k,ut=_(X);for(let Z=0;Z<6;Z++)ut+=5.5/(1+Z*.8)*Math.sin(H*(.013+Z*.011)+B[Z])*Math.sin(X*(.009+Z*.012)+B[Z+9]);let Dt=Math.max(0,1-Math.min(H-g,g+T-H)/105);if(ut+=Dt*Dt*62+7*be(10,30,E[st]),F[st]>=0){let Z=1-be(Ge+2,Ge+21,E[st]),mt=F[st],Ct=xt((H-a[mt])*Math.cos(l[mt])-(X-o[mt])*Math.sin(l[mt]),-9,9);ut=Gt(ut,x[mt]-Ct*xt(c[mt]*5.5,-.26,.26)-1.5*(1-be(8,13,E[st])),Z)}I[st]=ut}e.grid=(P,k)=>{let H=xt((P-g)/Le,0,R-1.001),X=xt((k-y)/Le,0,M-1.001),st=H|0,ut=X|0,Dt=H-st,Z=X-ut,mt=ut*R+st;return Gt(Gt(I[mt],I[mt+1],Dt),Gt(I[mt+R],I[mt+R+1],Dt),Z)};let A=(P,k)=>{let H=xt(k/qe,0,s-1.001),X=H|0;return Gt(P[X],P[X+1],H-X)};e.kap=P=>A(c,P),e.head=P=>A(l,P),e.elev=P=>A(x,P),e.lift=P=>{let k=0;for(let H of e.jumps){let X=P-H;X>-15&&X<8&&(k+=1.75*(X<0?Math.pow((X+15)/15,1.8):1-be(0,8,X)))}for(let H of e.bumps){let X=P-H;X>0&&X<48&&(k+=.36*(1-Math.cos(X/48*6*Math.PI))*be(0,8,X)*(1-be(40,48,X)))}return k},e.bank=P=>xt(e.kap(P)*5.5,-.26,.26),e.top=(P,k)=>{let H=e.bank(P),X=xt(k,-Ge-2,Ge+2),st=-X*Math.sign(H);return e.elev(P)+e.lift(P)-X*H+(st>0?Math.abs(H)*.32*Math.pow(st/Ge,3):0)},e.at=(P,k)=>{let H=e.head(P);return[A(a,P)+Math.cos(H)*k,A(o,P)-Math.sin(H)*k]},e.ground=(P,k)=>{let H=Math.abs(k),X=be(Ge+.8,Ge+4,H);if(X<=0)return e.top(P,k);let[st,ut]=e.at(P,k);return Gt(e.top(P,k),e.grid(st,ut),X)};let D=Ge-1.1,N=e.line=new Float64Array(s);for(let P=0;P<420;P++)for(let k=1;k<s-1;k++){let H=[a[k-1]+Math.cos(l[k-1])*N[k-1],o[k-1]-Math.sin(l[k-1])*N[k-1]],X=[a[k+1]+Math.cos(l[k+1])*N[k+1],o[k+1]-Math.sin(l[k+1])*N[k+1]],st=(H[0]+X[0])/2-a[k],ut=(H[1]+X[1])/2-o[k];N[k]=xt(Gt(N[k],st*Math.cos(l[k])-ut*Math.sin(l[k]),.9),-D,D)}e.lineAt=P=>A(N,P);let V=e.vm=new Float64Array(s);for(let P=0;P<s;P++){let k=0;for(let H=-2;H<=2;H++)k=Math.max(k,Math.abs(c[xt(P+H,0,s-1)]));V[P]=Dh(k*.9)}return e.vAt=P=>A(V,P),e.finish=r-60,e.start=24,e.drop=Math.round((x[0]-x[s-1])*3),e}var Dh=i=>Math.min(46,Math.sqrt(gl*1.12/Math.max(i,1e-4))),$r=i=>1-.17*(i||0),Zr=i=>1-.2*(i||0),xl=class{constructor(t,e){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,a:0,steer:0,gas:0,help:.55,f:1,y:0,vy:0,air:!1,airT:0,tumble:0,t:0,lean:0,slide:0,draft:0,boost:0,bd:0,pedal:0,done:"",rot:null,crashes:0,top:0,dirt:!0,walls:0},e||{}),this.place(),this.y=t.ground(this.s,this.d)}place(){let t=this.T.at(this.s,this.d);this.x=t[0],this.z=t[1],this.th=this.T.head(this.s)+this.a}trick(t){this.air&&!this.rot&&!this.tricked&&(this.rot={k:t,a:0},this.tricked=!0)}step(t){let e=this.T,n=[];this.t+=t,this.tumble>0&&(this.tumble-=t,this.tumble<=0&&(this.d=xt(this.d,-Ge+1.5,Ge-1.5),this.a=0)),this.boost>0&&(this.boost-=t);let s=e.kap(this.s),r=Math.abs(this.d)>Ge+.5;this.dirt=!r;let a=this.done?-.7:this.tumble>0?0:xt(this.gas,-1,1),o=this.tumble>0||this.done?0:xt(this.steer,-1,1),l=this.v;if(!this.air){let S=e.elev(this.s-2),R=e.elev(this.s+2),M=(R-S)/4,g=a>=0?2.9+8.3*a:2.9*(1+a),y=.0076/(this.f*this.f),I=g-9*(M+.1)-y*l*l+this.draft*3.4+(this.boost>0?7:0)-(a<0?-a*15*Zr(this.w):0)-this.slide*5;l<15&&a>-.2&&(I+=(15-l)*.45),r&&(I-=3+Math.max(0,l-12)*1.15),this.v=l=Math.max(this.done?0:this.tumble>0?3:a<-.6?6:7*Math.min(1,this.t),l+I*t)}this.top=Math.max(this.top,l),this.pedal+=t*(a>.1?10+7*a:3);let c=gl*(r?.55:1)*(1+Math.abs(e.bank(this.s))*.45)*(a<-.4?.92:1)*this.f*$r(this.w),h=this.air?.25:Math.min(2.1,c/Math.max(l,5)),f=s*l,u=this.auto!=null?this.auto:o*Math.max(.7,Math.min(2.1,1.25*c/Math.max(l,5)))+this.help*f-this.a*(1.5+1.6*this.help)*(1-.55*Math.abs(o)),m=xt(u,-h,h);this.slide=this.air?0:Gt(this.slide,xt((Math.abs(u)-h)*l/14*(1+.6*(this.w||0)),0,1)*(l>11?1:0),Math.min(1,t*8)),this.a=xt(this.a+(m-f/Math.max(.3,1-s*this.d))*t,-1.25,1.25);let x=m*l/gl;this.lean+=(xt(x*.95,-1,1)-this.lean)*Math.min(1,t*8),this.bd*=Math.exp(-t*5);let _=this.s,p=this.d;this.s+=l*Math.cos(this.a)/Math.max(.35,1-s*this.d)*t,this.d+=(l*Math.sin(this.a)+this.bd)*t,this.s>e.len-4&&(this.s=e.len-4,this.v=0);let d=gi;if(s*this.d>0&&Math.abs(s)>.02&&(d=Math.min(gi,1/Math.abs(s)-2.2)),Math.abs(this.d)>d){let S=Math.sign(this.d),R=Math.abs(l*Math.sin(this.a))+Math.abs(this.bd)*.4;this.d=S*d,this.bd=-S*3,this.a=-S*Math.min(.25,Math.abs(this.a)*.4),this.walls++,this.v=Math.max(5,this.v-16*t),this.tumble<=0&&!this.done&&(R>10.5&&!this.air?this.crash(n,"bales"):R>1.5&&(this.v*=.62,n.push(["wall",R])))}let v=e.ground(this.s,this.d),T=(v-e.ground(_,p))/t;if(this.gv==null?this.gv=this.vy=T:this.gv=Gt(this.gv,T,Math.min(1,t*25)),this.air||(this.vy-20*t>T+1.5&&l>15&&this.tumble<=0&&!this.done&&this.y+this.vy*.2-.4>e.ground(this.s+l*.2,this.d)+.22?(this.air=!0,this.airT=0,this.tricked=!1,this.vy=Math.max(this.vy,.5)+1.5,n.push(["jump"])):(this.y=v,this.vy=this.gv)),this.air&&(this.airT+=t,this.vy-=20*t,this.y+=this.vy*t,this.rot&&(this.rot.a+=t*1.9,this.rot.a>=1&&(this.rot=null,this.styled=!0)),this.y<=v)){this.y=v,this.air=!1;let S=this.rot&&this.rot.a>.15&&this.rot.a<.72;this.rot&&!S&&(this.styled=!0),this.rot=null,this.vy=this.gv=T,S?this.crash(n,"land"):(this.styled&&(this.boost=.8),n.push(["land",this.airT,this.styled])),this.styled=!1}return!this.done&&this.s>=e.finish&&(this.done="finish",this.time=this.t-(this.s-e.finish)/Math.max(1,l),n.push(["finish"])),this.place(),n}hang(){let t=0,e=this.y,n=this.vy,s=this.s;for(;t<3&&(t<.1||e>this.T.ground(s,this.d));)t+=.05,n-=1,e+=n*.05,s+=this.v*.05;return t}crash(t,e){this.tumble=1.15,this.v=Math.min(this.v*.3,6),this.crashes++,this.air=!1,this.rot=null,this.boost=0,this.slide=0,t.push(["crash",e])}};function yl(i,t,e,n){let s=i.T,r=i.v,a=99;for(let h=0;h<75;h+=5){let f=s.vAt(i.s+h)*Math.sqrt(i.f*$r(i.w))/t,u=Math.sqrt(f*f+2*10.5*Zr(i.w)*Math.max(0,h-3));u<a&&(a=u)}i.gas=xt((a-r)*.55,-1,1);let o=7+r*.42,l=xt(s.lineAt(i.s+o*.85)+(e||0)*be(1/25,1/200,Math.abs(s.kap(i.s+o))),-Ge+.9,Ge-.9),c=Math.atan2(l-i.d,o)+(n||0);return s.kap(i.s+r*.05)*r+(c-i.a)*4.2}var Yr=class{constructor(t,e,n,s){this.T=t,this.rnd=Mn(n||3),this.t=0;let r=[0,-2.6,2.6,-2.6,2.6,0],a=[0,5,5,11,11,16];this.riders=r.map((o,l)=>new xl(t,{s:t.start+a[l],d:o,id:l,w:0,kind:l?"ai":"me",name:l?e[l-1].name:"You",skill:l?e[l-1].skill:1,lane:o,next:.5+l*.3,help:l?0:s??.55,care:1,wob:0})),this.me=this.riders[0],this.order()}order(){let t=this.riders.slice().sort((e,n)=>e.done&&n.done?e.time-n.time:e.done?-1:n.done?1:n.s-e.s);return t.forEach((e,n)=>{e.pos=n+1}),t}step(t){this.t+=t;let e=[],n=this.me,s=this.riders;for(let r of s)r.w=this.wet||0;for(let r of s){let a=0;for(let o of s)if(o!==r&&!o.done){let l=o.s-r.s;l>2&&l<15&&Math.abs(o.d-r.d)<1.5&&!r.air&&r.v>14&&(a=Math.max(a,1-Math.abs(l-5)/12))}r.draft=Gt(r.draft,xt(a,0,1),Math.min(1,t*3))}for(let r of s){if(r.kind==="ai"){let a=n.s-r.s;if(r.f=xt(r.skill*(1+xt(a,-120,120)*4e-4)*(1-.02*(r.w||0)),.6,1.08),(r.next-=t)<0){r.next=.9+this.rnd()*2,r.want=(this.rnd()-.5)*5,r.care=1.02+(1-r.skill)*.35+(this.rnd()<.06?-.24:(this.rnd()-.5)*.08),r.wob=(this.rnd()-.5)*.1*(1.25-r.skill);for(let o of s)o!==r&&o.s>r.s&&o.s-r.s<12&&o.v<r.v+1&&Math.abs(o.d-r.d)<1.8&&(r.want=o.d>0?-3.4:3.4)}r.lane=Gt(r.lane,r.want||0,Math.min(1,t*1.3)),r.auto=yl(r,r.care,r.lane,r.wob)}for(let a of r.step(t))r.kind==="ai"&&a[0]==="jump"&&r.hang()>.8&&this.rnd()<.3&&r.trick(["back","whip","spin"][Math.floor(this.rnd()*3)]),e.push([r,a])}for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=o.s-l.s,h=o.d-l.d;if(Math.abs(c)>2.2||Math.abs(h)>1.15||Math.abs(o.y-l.y)>1.5||o.tumble>0||l.tumble>0)continue;let f=h===0?r&1?1:-1:Math.sign(h),u=3.2+Math.min(5,Math.abs(o.v*Math.sin(o.a)-l.v*Math.sin(l.a)))*.6,m=(1.15-Math.abs(h))/2;if(o.d+=f*m,l.d-=f*m,o.bd=f*u,l.bd=-f*u,Math.abs(c)>1.2){let x=c>0?o:l,_=c>0?l:o;if(_.v>x.v){let p=(_.v+x.v)/2;_.v=p*.98,x.v=p*1.01}}(r===0||a===0)&&e.push([n,["bump",r===0?l:o,u]])}return this.order(),e}};function Nh(i,t){for(let e of i.corners){if(e.b<t.s+4)continue;let n=e.a-t.s;return n>20+t.v*3.2?null:{c:e,dist:Math.max(0,n),inside:n<=0}}return null}var Ml=[10,8,6,4,2,1],Jr=3,Ye=(i,t,e,n,s)=>({name:i,seed:t,diff:e,len:n,pal:s}),xn=[{name:"Village League",blurb:"Wide open hills and friendly rivals",skill:.8,riders:["Dot","Barry","Fern","Skids","Old Pete"],rounds:[Ye("Duckpond Down",11,0,1300,0),Ye("Haystack Hill",23,.08,1400,7),Ye("Vicarage Lane",5,.14,1400,6),Ye("Pub Run",31,.2,1500,1)]},{name:"County League",blurb:"The first real hairpins",skill:.835,riders:["Rusty","Priya","Tank","Marlowe","Jinx"],rounds:[Ye("Quarry Drop",41,.28,1600,2),Ye("Foxglove",52,.32,1600,10),Ye("Millstone",67,.36,1650,5),Ye("The Dogleg",73,.42,1700,3)]},{name:"National League",blurb:"Faster riders, less room for mistakes",skill:.872,riders:["Magnus","Isla","Boom","Kestrel","Dai"],rounds:[Ye("Black Tor",83,.48,1800,4),Ye("Cwm Sharp",97,.52,1800,1),Ye("Glen Fury",101,.56,1850,6),Ye("Ridgeback",113,.62,1900,9)]},{name:"Continental Cup",blurb:"Big mountains and long descents",skill:.915,riders:["Lena","Matteo","Sven","Colette","Dragan"],rounds:[Ye("Col du Crash",127,.68,2e3,8),Ye("Zigzagspitze",131,.72,2e3,7),Ye("Monte Mayhem",149,.76,2050,0),Ye("Fjord Fall",157,.8,2100,4)]},{name:"World Series",blurb:"The best riders on the hardest hills",skill:.955,riders:["Akira","Nova","Zeke","Valentina","The Ghost"],rounds:[Ye("Dragon Spine",163,.86,2200,9),Ye("Lightning Gulch",179,.9,2200,11),Ye("Devils Staircase",191,.95,2250,3),Ye("Doodlehorn",199,1,2400,8)]}],Kr=(i,t)=>`l${i}r${t}`,fs=i=>{let t=/^l(\d)r(\d)$/.exec(i);return t?{id:i,l:+t[1],r:+t[2],...xn[+t[1]].rounds[+t[2]]}:null},Uh=(i,t)=>xn[i].riders.map((e,n)=>({name:e,skill:xn[i].skill+(t||0)+[.012,.004,-.008,-.022,-.04][n]}));function Fh(i){let t=i.map(h=>h[1]),e=i.map(h=>h[0]),n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=new Array(Ve).fill(null),l=Math.max(70,a-r);for(let[h,f]of i){let u=Math.round((f-n)/(s-n)*(Ve-1)),m=.16+.78*(a-h)/l;o[u]=o[u]==null?m:Math.max(o[u],m)}let c=.16;return o.map(h=>c=h==null?c:xt(h,0,1))}var Dn=(i,t,e,n,s,r,a,o)=>({sky:i,sun:t,far:e,lit:n[0],mid:n[1],shade:n[2],d0:s[0],d1:s[1],tree:r[0],treeLit:r[1],hot:a,ink:o,pale:"#fff6e2"}),Nn=[Dn(["#f7b27a","#f6e2b4"],"#fff3d0",["#e59a7d","#b9718a","#7d5a8c"],["#c9d36c","#8fb05a","#4c7a55"],["#cd8c55","#8a5438"],["#234f45","#3d7d56"],"#e8442e","#2a2745"),Dn(["#2c8c93","#a7d9c4"],"#fdf0b0",["#7dc0b4","#3f8f94","#21606f"],["#dadb86","#8fc084","#2f7d6d"],["#dba267","#8f5f43"],["#0f4a50","#1f7a66"],"#f0502e","#0f3440"),Dn(["#e3a63a","#f4d98c"],"#fff6d6",["#c9843a","#8f5a3c","#5e3d3a"],["#e3cc5c","#b3a746","#6f7238"],["#bd7440","#74422e"],["#3b4028","#6c7036"],"#1c7f90","#33232b"),Dn(["#e8637a","#f9b8a4"],"#fff0dc",["#d95672","#9d3f69","#5f2f5c"],["#c6d487","#83b083","#45727a"],["#cf8060","#7d4150"],["#3a2850","#5c4a72"],"#f7cf3a","#351c42"),Dn(["#101b45","#35508f"],"#f4f1de",["#2a3f7d","#1d2d63","#14204c"],["#86b3a4","#44798a","#20426e"],["#a8908e","#54486b"],["#0b1437","#1d3a5f"],"#ffb52e","#0b1437"),Dn(["#8c9aa8","#d9d6cb"],"#fff2dd",["#94a0a8","#66737f","#434f5c"],["#b9c48b","#7f9672","#4b6458"],["#b08d6b","#64503f"],["#26382f","#46604a"],"#d63a2c","#222b35"),Dn(["#ffd45e","#fff0b3"],"#ff8f3f",["#8ccf9a","#4aa38c","#26756f"],["#d3e37c","#88c278","#3a8f74"],["#e09d5c","#9a5c3c"],["#165450","#2f8a68"],"#e2415c","#134542"),Dn(["#3f86d6","#bfe0f2"],"#ffe07a",["#8fbde0","#5a90c4","#3a679c"],["#bfe070","#78bd5c","#3a8650"],["#d49a62","#8a5a3a"],["#1c5138","#348354"],"#ee3b34","#182a58"),Dn(["#0d4a5e","#2a9d9a"],"#d8fff0",["#1f7f86","#145f70","#0c4358"],["#aee3a0","#5dbb92","#1d7c74"],["#cf9f7b","#7a5a5a"],["#063a3d","#12685e"],"#ff7d5c","#062c3d"),Dn(["#d9382c","#f58a4b"],"#ffe9b8",["#b32c33","#7c2036","#4b1733"],["#e6bb5e","#b38741","#6f4c38"],["#d56a42","#7d2f2c"],["#33112c","#642f2d"],"#15899b","#33112c"),Dn(["#8d6bc4","#e9b7dc"],"#fff4c4",["#a57bc8","#7552a6","#4c3a82"],["#c8d98f","#86b48a","#4f7690"],["#d0957d","#7f5570"],["#2c2f60","#45608a"],"#ff6a3d","#281e58"),Dn(["#1b1d2b","#5b4a78"],"#ffd9ec",["#4a3f6b","#332c52","#221f3b"],["#98a982","#5f7562","#363f4e"],["#a37c65","#4f3a42"],["#12141f","#2b3742"],"#f6e04b","#12111f")];var ps=16e3,vf=4,yf=[0,2,4,7,9],bl=i=>{let t=Math.round(xt(i,0,1)*13);return 196*Math.pow(2,(yf[t%5]+12*Math.floor(t/5))/12)};function Oh(i){let t=new Float32Array(vf*ps),e=Math.round(ps*.125),n=t.length/e|0,s=0;for(let a=0;a<n;a++){let o=i[Math.min(Ve-1,Math.round(a/(n-1)*(Ve-1)))];if(o<.035){s=0;continue}let l=bl(o);if(l===s&&a%4)continue;s=l;let c=.3+.5*o,h=Math.min(t.length-a*e,ps*1.1|0);for(let f=0;f<h;f++){let u=f/ps,m=Math.min(1,f/60);t[a*e+f]+=c*m*(Math.sin(6.28318*l*u)*Math.exp(-u*3.6)+.35*Math.sin(6.28318*l*2*u)*Math.exp(-u*6)+.22*Math.sin(6.28318*l*3.98*u)*Math.exp(-u*14))}}let r=.2;for(let a of t)r=Math.max(r,Math.abs(a));for(let a=0;a<t.length;a++)t[a]*=.8/r;return t}var Bh=40,Mf=(i,t,e)=>"#"+[1,3,5].map(n=>Math.round(Gt(parseInt(i.substr(n,2),16),parseInt(t.substr(n,2),16),e)).toString(16).padStart(2,"0")).join("");function js(i,t,e,n){let s=n.pal,r=n.S,a=n.upto==null?1:n.upto,o=Mn(n.seed||9),l=e*(n.name!=null?.84:1),c=r.prof?160:110;i.save(),i.beginPath(),i.rect(0,0,t,e),i.clip();let h=6;for(let y=0;y<h;y++)i.fillStyle=Mf(s.sky[0],s.sky[1],y/(h-1)),i.fillRect(0,l*.72*y/h,t,l);let f=t*.73,u=l*(n.sunY||.2),m=t*.135;i.fillStyle=s.sun,i.beginPath(),i.arc(f,u,m,0,7),i.fill();let x=(y,I,E)=>{let F=xt(y/(c-1),0,1)*(r.F-1),B=0,A=0;for(let D=-3;D<=3;D++){let N=xt(Math.round(F+D*r.F/160),0,r.F-1),V=0;for(let k=I;k<E;k++)V=Math.max(V,r.e[N*Bh+k]||0);let P=4-Math.abs(D);B+=V*P,A+=P}return B/A},_=r.prof,p=y=>{let I=xt(y,0,1)*(_.length-1),E=Math.min(_.length-2,I|0);return Gt(_[E],_[E+1],I-E)},d=(y,I,E,F,B,A)=>{let D=[],N=Mn(y*31+7);for(let V=0;V<c;V++){let P=V/(c-1),k=a>=1?1:be(a+.02,a-.05,P);if(_){let X=I-y===Bh,st=X?p(P):(p(P-.09)+p(P+.07)+p(P)+p(P-.03)+p(P+.12))/5;D.push([P*t,E-(X?st*.56:.05+st*(y>20?.44:.38))*l-(N()-.5)*(X?.004:.02)*l]);continue}let H=Math.exp(-Math.pow((P-.46)/.36,2));D.push([P*t,E-(H*B*(.35+.65*k)+Math.pow(x(V,y,I),1.4)*F*(.35+.65*H)*k+(N()-.5)*A*(.3+k))*l])}return D},v=(y,I)=>{i.fillStyle=I,i.beginPath(),i.moveTo(-2,e);for(let E of y)i.lineTo(E[0],E[1]);i.lineTo(t+2,e),i.fill()};v(d(24,40,l*.6,.2,.1,.012),s.far[0]),v(d(14,26,l*.67,.24,.12,.012),s.far[1]);let T=d(0,40,l*.79,.34,.17,.014);v(T,s.shade);let S=0;for(;S<c-1;){for(;S<c-1&&T[S+1][1]<=T[S][1]+.4;)S++;let y=S;for(;S<c-1&&T[S+1][1]>T[S][1]-.4;)S++;let I=S;if(I<=y){S++;continue}let E=T[I][1]-T[y][1];if(E<l*.008)continue;let F=[];for(let A=I;A>=y;A--){let D=(I-A)/(I-y);F.push([T[A][0]-(o()-.3)*t*.012,T[A][1]+(Math.min(E,l*.13)*(.25+1.5*D)+l*.02*o())*(.75+.5*o())])}let B=(A,D)=>{i.fillStyle=A,i.beginPath(),i.moveTo(T[y][0],T[y][1]);for(let N=y;N<=I;N++)i.lineTo(T[N][0],T[N][1]);F.forEach((N,V)=>{let P=T[I-V];i.lineTo(N[0],P[1]+(N[1]-P[1])*D)}),i.fill()};B(s.mid,1.45),B(s.lit,1)}let R=y=>l*(.86-.05*Math.sin(y*3.4+.5)+.035*y);i.fillStyle=s.mid,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=40;y++)i.lineTo(y/40*t,R(y/40)-l*.018);i.lineTo(t,e),i.fill(),i.fillStyle=s.lit,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=40;y++)i.lineTo(y/40*t,R(y/40));i.lineTo(t,e),i.fill();let M=(y,I)=>{i.fillStyle=y,i.beginPath(),i.moveTo(t*(.45-.004*I),R(.45)+1),i.bezierCurveTo(t*(.66-.02*I),l*.875,t*(.24-.04*I),l*.9,t*(.4-.09*I),l*1.01),i.lineTo(t*(.62+.07*I),l*1.01),i.bezierCurveTo(t*(.44+.03*I),l*.91,t*(.74+.01*I),l*.88,t*(.48+.004*I),R(.48)+1),i.fill()};M(s.d1,1),M(s.d0,.4);let g=[];for(let y=0;y<26;y++){let I=o()<.6?o()*.34:.72+o()*.3;g.push([I,o()])}g.sort((y,I)=>y[1]-I[1]);for(let[y,I]of g){let E=y*t,F=R(y)+I*l*.09,B=l*(.05+.045*I);for(let[A,D]of[[s.tree,-1],[s.treeLit,1]])i.fillStyle=A,i.beginPath(),i.moveTo(E,F-B),i.lineTo(E+D*B*.2,F-B*.52),i.lineTo(E+D*B*.1,F-B*.52),i.lineTo(E+D*B*.28,F),i.lineTo(E,F),i.fill()}if(n.skier!==!1){let y=t*.115,I=t*.53,E=l*.845;i.fillStyle=s.d1,i.globalAlpha=.6,i.beginPath(),i.ellipse(I,l*.955,y*.8,y*.13,0,0,7),i.fill(),i.globalAlpha=1,i.save(),i.translate(I,E),i.rotate(-.26),i.lineCap=i.lineJoin="round";let F=(A,D,...N)=>{i.strokeStyle=A,i.lineWidth=y*D,i.beginPath(),N.forEach(V=>i.lineTo(V[0]*y,V[1]*y)),i.stroke()},B=(A,D,N,V,P)=>{i.beginPath(),i.arc(D*y,N*y,V*y,0,7),P?(i.strokeStyle=A,i.lineWidth=y*P,i.stroke()):(i.fillStyle=A,i.fill())};B(s.ink,-.56,.36,.31,.1),B(s.ink,.62,.36,.31,.1),F(s.hot,.1,[-.56,.36],[0,.32],[.42,-.06],[-.2,-.04],[0,.32]),F(s.hot,.08,[-.56,.36],[-.2,-.04]),F(s.ink,.08,[.62,.36],[.42,-.06],[.36,-.24]),F(s.ink,.17,[.06,.34],[.2,-.06],[-.34,-.3]),F(s.hot,.27,[-.3,-.38],[.06,-.72]),F(s.hot,.12,[.06,-.7],[.2,-.42],[.42,-.26]),B(s.ink,.22,-.96,.2),F(s.pale,.08,[.22,-.94],[.44,-.92]),i.restore()}if(n.name!=null){i.fillStyle=s.ink,i.fillRect(0,l,t,e-l+1),i.fillStyle=s.pale,i.textBaseline="middle",i.textAlign="center";let y=t*.15,I=n.name||" ";do i.font=`${y}px Federo`,y-=1;while(i.measureText(I).width>t*.88&&y>8);i.fillText(I,t/2,l+(e-l)*(n.foot?.41:.53)),n.foot&&(i.font=`${t*.043}px Federo`,i.fillStyle=s.pale,i.fillText(n.foot,t/2,l+(e-l)*.79))}i.globalAlpha=.05;for(let y=0;y<t*e/260;y++)i.fillStyle=y&1?"#000":"#fff",i.fillRect(o()*t,o()*e,1.6,1.6);i.globalAlpha=1,i.restore()}var Wt={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let t=this.c=new i;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let e=t.createDynamicsCompressor();this.out.connect(e),e.connect(t.destination);let n=t.sampleRate*1.8,s=t.createBuffer(2,n,t.sampleRate);for(let u=0;u<2;u++){let m=s.getChannelData(u);for(let x=0;x<n;x++)m[x]=(Math.random()*2-1)*Math.pow(1-x/n,2.6)}this.rv=t.createConvolver(),this.rv.buffer=s;let r=t.createGain();r.gain.value=.3,this.rv.connect(r),r.connect(this.out);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=Math.random()*2-1;this.nb=a;let l=(u,m,x)=>{let _=t.createBufferSource();_.buffer=a,_.loop=!0;let p=t.createBiquadFilter();p.type=u,p.frequency.value=m,p.Q.value=x;let d=t.createGain();return d.gain.value=0,_.connect(p),p.connect(d),d.connect(this.out),_.start(),{fl:p,g:d}};this.wind=l("bandpass",500,.8),this.tyre=l("lowpass",210,.9),this.grit=l("bandpass",2600,.6),this.crowd=l("bandpass",1050,1.1),this.jet=l("bandpass",700,1.6),this.wet=l("highpass",1500,.3),this.gust=l("bandpass",380,1.4);let c=t.createOscillator(),h=t.createBiquadFilter(),f=t.createGain();c.type="sawtooth",c.frequency.value=40,h.type="highpass",h.frequency.value=2400,f.gain.value=0,c.connect(h),h.connect(f),f.connect(this.out),c.start(),this.hub={o:c,g:f}},mute(i){this.on=!i,this.c&&this.out.gain.setTargetAtTime(i?0:.9,this.c.currentTime,.05)},voice(i){if(!this.c)return;let t=this.c.createBuffer(1,i.length,ps);t.copyToChannel(i,0),this.buf=t,this.next=0},whole(i){if(!this.c||!this.buf)return;let t=this.c.createBufferSource();t.buffer=this.buf,t.playbackRate.value=i;let e=this.c.createGain();e.gain.value=.85,t.connect(e),e.connect(this.out),e.connect(this.rv),t.start(),this.w=t},hush(){try{this.w&&this.w.stop()}catch{}this.w=null;for(let i of["wind","tyre","grit","crowd","jet","hub","wet","gust"])this[i]&&this[i].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(i,t){let e=this.c;if(!e)return;let n=e.currentTime,s=xt(t.v/44,0,1),r=(l,c,h)=>this[l].g.gain.setTargetAtTime(c,n,h||.07),a=!t.air&&t.tumble<=0;r("wind",s*s*(t.air?.3:.14)),this.wind.fl.frequency.setTargetAtTime(300+1e3*s,n,.1),r("tyre",a?.75*s:0,.04),this.tyre.fl.frequency.setTargetAtTime(120+260*s,n,.1),r("grit",a?(.02+.05*Math.abs(t.lean)+.34*t.slide+(t.gas<-.3?.16:0)+(t.dirt?0:.1))*s:0,.04),r("jet",t.boost>0?.3:t.draft*.12,.09),this.jet.fl.frequency.setTargetAtTime(t.boost>0?1900:500,n,.25),r("hub",t.air?.03:.006*s,.05),this.hub.o.frequency.setTargetAtTime(14+t.v*1.5,n,.1);let o=Math.max(xt(1-Math.abs(t.s-i.finish)/170,0,1),xt(1-t.s/60,0,.7));for(let l of i.corners)l.level===2&&(o=Math.max(o,.6*xt(1-Math.abs(l.apex-t.s)/60,0,1)));r("crowd",o*.17,.2),this.music(n)},tone(i,t,e,n,s,r){let a=this.c;if(!a)return;let o=a.createOscillator(),l=a.createGain();return o.type=s||"sine",o.frequency.value=i,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(this.out),r&&l.connect(this.rv),o.start(t),o.stop(t+e+.02),o},hit(i,t,e,n){let s=this.c;if(!s)return;let r=s.createBufferSource(),a=s.createGain(),o=s.createBiquadFilter();r.buffer=this.nb,o.type="highpass",o.frequency.value=n,a.gain.setValueAtTime(e,i),a.gain.exponentialRampToValueAtTime(8e-4,i+t),r.connect(o),o.connect(a),a.connect(this.out),r.start(i,Math.random()),r.stop(i+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},music(i){if(!this.band)return;let t=60/152/4;for(;this.bt<i+.12;){let e=this.beat%128,n=e%16,s=this.bt,r=e>>4;if(n%8===0||n===10&&r&1){let o=this.tone(150,s,.2,.5);o&&o.frequency.exponentialRampToValueAtTime(44,s+.1)}n%8===4&&(this.hit(s,.15,.2,1300),this.tone(190,s,.09,.12,"triangle")),this.hit(s,.028,n%4===2?.075:.026,7500);let a=[82.4,82.4,98,110,82.4,82.4,130.8,110][r];if(n%2===0&&n!==4&&n!==12&&this.tone(a,s,.15,.17,"sawtooth"),r>1){let o=[2,3,4,3,5,4,3,4][(e>>1)%8];e%2===0&&this.tone(a*o,s,.1,.032,"square",1)}this.beat++,this.bt+=t}},boost(){if(!this.c)return;let i=this.c.currentTime,t=this.tone(180,i,.45,.13,"sawtooth",1);t&&t.frequency.exponentialRampToValueAtTime(900,i+.35)},clash(){if(!this.c)return;let i=this.c.currentTime;[523,811,1370].forEach(t=>this.tone(t,i,.1,.07,"square")),this.hit(i,.08,.22,2200),this.thud(.3)},trick(i){this.c&&[0,4,7,12].forEach((t,e)=>this.tone(392*Math.pow(2,(t+i*2)/12),this.c.currentTime+e*.045,.3,.09,"square",1))},weather(i,t){let e=this.c;if(!e)return;let n=e.currentTime;this.wx&&n-this.wx<.1||(this.wx=n,this.wet.g.gain.setTargetAtTime(i*.1,n,.4),this.gust.g.gain.setTargetAtTime(t>.6?(t-.5)*.3*(.55+.45*Math.sin(n*.9)*Math.sin(n*.37+1)):0,n,.5),this.gust.fl.frequency.setTargetAtTime(330+170*Math.sin(n*.7),n,.4))},thunder(i){let t=this.c;if(!t)return;let e=t.currentTime,n=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();n.buffer=this.nb,n.loop=!0,n.playbackRate.value=.5,s.type="lowpass",s.frequency.setValueAtTime(420,e),s.frequency.exponentialRampToValueAtTime(70,e+3),r.gain.setValueAtTime(1e-4,e);for(let[a,o]of[[.05,.9],[.3,.35],[.55,.75],[1.1,.3],[1.5,.45],[3.4,5e-4]])r.gain.linearRampToValueAtTime(Math.max(5e-4,o*i),e+a);n.connect(s),s.connect(r),r.connect(this.out),r.connect(this.rv),n.start(),n.stop(e+3.5)},slide(i,t,e,n,s,r){let a=this.tone(i,e,n,s,r,1);a&&a.frequency.exponentialRampToValueAtTime(t,e+n*.8)},call(i,t){let e=this.c;if(!e)return;let n=e.currentTime;if(i==="geese")for(let s=0;s<3;s++)this.slide(520+s*25,390,n+s*.24,.17,.022*t,"sawtooth");else if(i==="gulls")for(let s=0;s<3;s++)this.slide(1500-s*90,950,n+s*.3,.26,.03*t,"triangle");else if(i==="hawk")this.slide(2500,1650,n,.75,.024*t,"triangle");else for(let s=0;s<5;s++)this.slide(3e3+Math.random()*1200,3800+Math.random()*900,n+s*.09,.07,.024*t)},flutter(i){if(!this.c)return;let t=this.c.currentTime;for(let e=0;e<9;e++)this.hit(t+e*.055,.045,.06*i*(1-e/11),900);this.call("small",i)},thud(i){if(!this.c)return;let t=this.c.currentTime,e=this.tone(90,t,.2,i);e&&e.frequency.exponentialRampToValueAtTime(38,t+.15),this.hit(t,.16,i*.5,900)},end(i){this.c&&(i?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,e)=>this.tone(t,this.c.currentTime+e*.11,.8,.13,"triangle",1))},tick(i){this.c&&this.tone(i?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var fu=0,Ql=1,pu=2;var wr=1,mu=2,Os=3,Bi=0,Je=1,Ie=2,os=0,Bs=1,tc=2,ec=3,nc=4,ao=5;var ls=100,gu=101,xu=102,_u=103,vu=104,yu=200,oo=201,Mu=202,bu=203,Tr=204,ic=205,Su=206,wu=207,Tu=208,Au=209,Eu=210,Ru=211,Cu=212,Iu=213,Pu=214,Ra=0,Ca=1,Ia=2,Is=3,Pa=4,La=5,Da=6,Na=7,sc=0,Lu=1,Du=2,li=0,rc=1,ac=2,oc=3,lc=4,cc=5,hc=6,uc=7;var dc=300,Ti=301,ki=302,Ar=303,Er=304,Ua=1e3,ni=1001,Fa=1002,Oe=1003,lo=1004;var fc=1005;var dn=1006,Nu=1007;var cs=1008;var Cn=1009,pc=1010,mc=1011,ks=1012,co=1013,Zn=1014,vn=1015,Jn=1016,ho=1017,uo=1018,hs=1020,gc=35902,xc=35899,_c=1021,vc=1022,Kn=1023,si=1026,ci=1027,fo=1028,po=1029,zi=1030,mo=1031;var go=1033,Rr=33776,Cr=33777,Ir=33778,Pr=33779,xo=35840,_o=35841,vo=35842,yo=35843,Mo=36196,bo=37492,So=37496,wo=37488,To=37489,Lr=37490,Ao=37491,Eo=37808,Ro=37809,Co=37810,Io=37811,Po=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,ko=37820,zo=37821,Go=36492,Vo=36494,Ho=36495,Wo=36283,Xo=36284,Dr=36285,qo=36286;var rr=2300,Oa=2301,Aa=2302,ql=2303,Yl=2400,$l=2401,Zl=2402;var Uu=3200;var yc=0,Fu=1,Ai="",wn="srgb",es="srgb-linear",ar="linear",we="srgb";var Ea=7680;var Ou=519,Bu=512,ku=513,zu=514,Mc=515,Gu=516,Vu=517,bc=518,Sc=519,Hu=35044,wc=35048;var Tc="300 es",Fn=2e3,or=2001;function bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sf.Float16Array=Float16Array);function wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=lr("canvas");return i.style.display="block",i}var kh={},Ps=null;function Ac(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function Xu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Xu(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=Xu(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in kh||(kh[t]=!0,Kt(...i))}function qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yu={[Ra]:Ra,[Ia]:Da,[Pa]:Pa,[Is]:La,[Ca]:Ca,[Da]:Ia,[Na]:Na,[La]:Is},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,Ba=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Tf(i,t){return(i%t+t)%t}function wl(i,t,e){return(1-e)*i+e*t}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lc=class Lc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lc.prototype.isVector2=!0;var oe=Lc,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==m||h!==x){let p=l*u+c*m+h*x+f*_;p<0&&(u=-u,m=-m,x=-x,_=-_,p=-p);let d=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);d=Math.sin(d*v)/T,o=Math.sin(o*v)/T,l=l*d+u*o,c=c*d+m*o,h=h*d+x*o,f=f*d+_*o}else{l=l*d+u*o,c=c*d+m*o,h=h*d+x*o,f=f*d+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*m-c*u,t[e+1]=l*x+h*u+c*f-o*m,t[e+2]=c*x+h*m+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dc=class Dc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dc.prototype.isVector3=!0;var Y=Dc,Tl=new Y,zh=new Tn,Nc=class Nc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],x=n[8],_=s[0],p=s[3],d=s[6],v=s[1],T=s[4],S=s[7],R=s[2],M=s[5],g=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*p+o*T+l*M,r[6]=a*d+o*S+l*g,r[1]=c*_+h*v+f*R,r[4]=c*p+h*T+f*M,r[7]=c*d+h*S+f*g,r[2]=u*_+m*v+x*R,r[5]=u*p+m*T+x*M,r[8]=u*d+m*S+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,x=e*f+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nc.prototype.isMatrix3=!0;var Qt=Nc,Al=new Qt,Gh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var de=Rf();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=lr("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cf=0,Ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(El(s[a].image)):r.push(El(s[a]))}else r=El(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var If=0,Rl=new Y,fn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=dn,a=cs,o=Kn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Nr(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=dc;fn.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(m+1)/2,R=(d+1)/2,M=(h+u)/4,g=(f+_)/4,y=(x+p)/4;return T>S&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=g/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var Ce=Uc,za=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,x,_,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,x,_,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=x,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,x=c*h,_=c*f;e[0]=u+_*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,x=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=x*c-m,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,m=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pf,t,Lf)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(n,bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(n,bn)),Ii.normalize(),jr.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=jr.x,s[8]=bn.x,s[1]=Ii.y,s[5]=jr.y,s[9]=bn.y,s[2]=Ii.z,s[6]=jr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],x=n[2],_=n[6],p=n[10],d=n[14],v=n[3],T=n[7],S=n[11],R=n[15],M=s[0],g=s[4],y=s[8],I=s[12],E=s[1],F=s[5],B=s[9],A=s[13],D=s[2],N=s[6],V=s[10],P=s[14],k=s[3],H=s[7],X=s[11],st=s[15];return r[0]=a*M+o*E+l*D+c*k,r[4]=a*g+o*F+l*N+c*H,r[8]=a*y+o*B+l*V+c*X,r[12]=a*I+o*A+l*P+c*st,r[1]=h*M+f*E+u*D+m*k,r[5]=h*g+f*F+u*N+m*H,r[9]=h*y+f*B+u*V+m*X,r[13]=h*I+f*A+u*P+m*st,r[2]=x*M+_*E+p*D+d*k,r[6]=x*g+_*F+p*N+d*H,r[10]=x*y+_*B+p*V+d*X,r[14]=x*I+_*A+p*P+d*st,r[3]=v*M+T*E+S*D+R*k,r[7]=v*g+T*F+S*N+R*H,r[11]=v*y+T*B+S*V+R*X,r[15]=v*I+T*A+S*P+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],_=t[7],p=t[11],d=t[15],v=l*m-c*u,T=o*m-c*f,S=o*u-l*f,R=a*m-c*h,M=a*u-l*h,g=a*f-o*h;return e*(_*v-p*T+d*S)-n*(x*v-p*R+d*M)+s*(x*T-_*R+d*g)-r*(x*S-_*M+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],_=t[13],p=t[14],d=t[15],v=e*o-n*a,T=e*l-s*a,S=e*c-r*a,R=n*l-s*o,M=n*c-r*o,g=s*c-r*l,y=h*_-f*x,I=h*p-u*x,E=h*d-m*x,F=f*p-u*_,B=f*d-m*_,A=u*d-m*p,D=v*A-T*B+S*F+R*E-M*I+g*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(o*A-l*B+c*F)*N,t[1]=(s*B-n*A-r*F)*N,t[2]=(_*g-p*M+d*R)*N,t[3]=(u*M-f*g-m*R)*N,t[4]=(l*E-a*A-c*I)*N,t[5]=(e*A-s*E+r*I)*N,t[6]=(p*S-x*g-d*T)*N,t[7]=(h*g-u*S+m*T)*N,t[8]=(a*B-o*E+c*y)*N,t[9]=(n*E-e*B-r*y)*N,t[10]=(x*M-_*S+d*v)*N,t[11]=(f*S-h*M-m*v)*N,t[12]=(o*I-a*F-l*y)*N,t[13]=(e*F-n*I+s*y)*N,t[14]=(_*T-x*R-p*v)*N,t[15]=(h*R-f*T+u*v)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,x=r*f,_=a*h,p=a*f,d=o*f,v=l*c,T=l*h,S=l*f,R=n.x,M=n.y,g=n.z;return s[0]=(1-(_+d))*R,s[1]=(m+S)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(u+d))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(x+T)*g,s[9]=(p-v)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,h=1/o,f=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Fn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===or)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Fn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===or)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;var ye=ro,gs=new Y,Vn=new ye,Pf=new Y(0,0,0),Lf=new Y(1,1,1),Ii=new Y,jr=new Y,bn=new Y,Hh=new ye,Wh=new Tn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Df=0,Xh=new Y,xs=new Tn,xi=new ye,Qr=new Y,Qs=new Y,Nf=new Y,Uf=new Tn,qh=new Y(1,0,0),Yh=new Y(0,1,0),$h=new Y(0,0,1),Zh={type:"added"},Ff={type:"removed"},_s={type:"childadded",child:null},Cl={type:"childremoved",child:null},Il=!0,Pl=!0,En=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new ai,n=new Tn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Qt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Il,this.matrixWorldAutoUpdate=Pl,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Qs,Qr,this.up):xi.lookAt(Qr,Qs,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(xi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),_s.child=t,this.dispatchEvent(_s),_s.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl=t}};En.DEFAULT_UP=new Y(0,1,0);var cn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Tf(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return de.workingToColorSpace(on.copy(this),t),Math.round(fe(on.r*255,0,255))*65536+Math.round(fe(on.g*255,0,255))*256+Math.round(fe(on.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=wn){de.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Ji),Hn.s===0&&(Hn.h=Ji.h),Ji.s===0&&(Ji.h=Hn.h);let n=wl(Hn.h,Ji.h,e),s=wl(Hn.s,Ji.s,e),r=wl(Hn.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new zt;zt.NAMES=$u;var ur=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ns=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new Y,_i=new Y,Dl=new Y,vi=new Y,vs=new Y,ys=new Y,Jh=new Y,Nl=new Y,Ul=new Y,Fl=new Y,Ol=new Ce,Bl=new Ce,kl=new Ce,dr=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),_i.subVectors(n,e),Dl.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(_i),l=Wn.dot(Dl),c=_i.dot(_i),h=_i.dot(Dl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),_i.subVectors(t,e),Wn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,n),ys.subVectors(r,n),Nl.subVectors(t,n);let l=vs.dot(Nl),c=ys.dot(Nl);if(l<=0&&c<=0)return e.copy(n);Ul.subVectors(t,s);let h=vs.dot(Ul),f=ys.dot(Ul);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(vs,a);Fl.subVectors(t,r);let m=vs.dot(Fl),x=ys.dot(Fl);if(x>=0&&m<=x)return e.copy(r);let _=m*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ys,o);let p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return Jh.subVectors(r,s),o=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Jh,o);let d=1/(p+_+u);return a=_*d,o=u*d,e.copy(n).addScaledVector(vs,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tr),ea.subVectors(this.max,tr),Ms.subVectors(t.a,tr),bs.subVectors(t.b,tr),Ss.subVectors(t.c,tr),!zl(Bf,Ms,bs,Ss,ea)))return!1;Pi.subVectors(bs,Ms),Li.subVectors(Ss,bs),Ki.subVectors(Ms,Ss);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Ki.z,Ki.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Ki.z,0,-Ki.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Ki.y,Ki.x,0];return zl(e,Ms,bs,Ss,ea)?(na.crossVectors(Pi,Li),e=[na.x,na.y,na.z],zl(e,Ms,bs,Ss,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Xn=new Y,ta=new oi,Ms=new Y,bs=new Y,Ss=new Y,Pi=new Y,Li=new Y,Ki=new Y,tr=new Y,ea=new Y,na=new Y,ji=new Y,Bf=[1,0,0,0,1,0,0,0,1];function zl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new Y,ia=new oe,kf=0,He=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ef(t,this.array)}};var ns=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},zf=new oi,er=new Y,Gl=new Y,Yn=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Gl)),this.expandByPoint(er.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gf=0,Un=new ye,Vl=new En,ws=new Y,Sn=new oi,nr=new oi,ti=new Y,sa=new Y,ra=new Y,pe=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,Sn.min),ra.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(sa.addVectors(Sn.min,nr.min),ra.addVectors(Sn.max,nr.max),Sn.expandByPoint(sa),Sn.expandByPoint(ra)):(Sn.expandByPoint(nr.min),Sn.expandByPoint(nr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),ti.add(ws)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new Y,l[I]=new Y;let h=new Y,f=new Y,u=new Y,m=new oe,x=new oe,_=new oe,p=new Y,d=new Y;function v(I,E,F){c[I]=c[E]=c[F]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,F),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,E),_.fromBufferAttribute(r,F),f.sub(h),u.sub(h),x.sub(m),_.sub(m);let B=1/(x.x*_.y-_.x*x.y);isFinite(B)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(B),d.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(B),o[I].add(p),o[E].add(p),o[F].add(p),l[I].add(d),l[E].add(d),l[F].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,E=T.length;I<E;++I){let F=T[I],B=F.start,A=F.count;for(let D=B,N=Math.min(t.count,B+A);D<N;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new Y,R=new Y,M=new Y,g=new Y;function y(I){M.fromBufferAttribute(s,I),g.copy(M);let E=o[I];S.copy(E),S.sub(M.multiplyScalar(M.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),R.crossVectors(g,E);let B=R.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,B)}for(let I=0,E=n.count;I<E;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let d=0;d<h;d++)u[x++]=c[m++]}return new He(u,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new Y,Vf=new Y,Hf=new Qt,qn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hl.subVectors(n,e).cross(Vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hf.getNormalMatrix(t),s=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wf=0,Ni=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Bs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=ic,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new Y,Wl=new Y,aa=new Y,oa=new Y,fr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),l=-oa.dot(aa),c=oa.lengthSq(),h=Math.abs(1-a*a),f,u,m,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wl).addScaledVector(aa,u),m}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,x=e.x-a.x,_=e.y-a.y,p=e.z-a.z,d=n.x-a.x,v=n.y-a.y,T=n.z-a.z,S=Math.abs(l),R=Math.abs(c),M=Math.abs(h),g,y,I,E,F,B,A,D,N,V,P,k;if(S>=R&&S>=M?(I=l,B=f,N=x,k=d,l>=0?(g=c,y=h,E=u,F=m,A=_,D=p,V=v,P=T):(g=h,y=c,E=m,F=u,A=p,D=_,V=T,P=v)):R>=M?(I=c,B=u,N=_,k=v,c>=0?(g=h,y=l,E=m,F=f,A=p,D=x,V=T,P=d):(g=l,y=h,E=f,F=m,A=x,D=p,V=d,P=T)):(I=h,B=m,N=p,k=T,h>=0?(g=l,y=c,E=f,F=u,A=x,D=_,V=d,P=v):(g=c,y=l,E=u,F=f,A=_,D=x,V=v,P=d)),I===0)return null;let H=g/I,X=y/I,st=1/I,ut=E-H*B,Dt=F-X*B,Z=A-H*N,mt=D-X*N,Ct=V-H*k,Ft=P-X*k,bt=Ct*mt-Ft*Z,Xt=ut*Ft-Dt*Ct,Ee=Z*Dt-mt*ut;if(s){if(bt<0||Xt<0||Ee<0)return null}else if((bt<0||Xt<0||Ee<0)&&(bt>0||Xt>0||Ee>0))return null;let Vt=bt+Xt+Ee;if(Vt===0)return null;let _e=st*(bt*B+Xt*N+Ee*k);return(Vt>0?_e<0:_e>0)?null:this.at(_e/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kh=new ye,Qi=new fr,la=new Yn,jh=new Y,ca=new Y,ha=new Y,ua=new Y,Qh=new Y,tu=new Y,eu=new Y,da=new oe,fa=new oe,pa=new oe,Xl=new Ce,ma=new Ce,nu=new Y,ga=new Y,Ae=class extends En{constructor(t=new pe,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ma.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Xl.fromBufferAttribute(a[c],e),o?ma.addScaledVector(Xl,f):ma.addScaledVector(Xl.sub(n),f))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(la.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(la,jh)===null||Qi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let p=u[x],d=a[p.materialIndex],v=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,R=T;S<R;S+=3){let M=o.getX(S),g=o.getX(S+1),y=o.getX(S+2);s=xa(this,d,t,n,c,h,f,M,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=x,d=_;p<d;p+=3){let v=o.getX(p),T=o.getX(p+1),S=o.getX(p+2);s=xa(this,a,t,n,c,h,f,v,T,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let p=u[x],d=a[p.materialIndex],v=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,R=T;S<R;S+=3){let M=S,g=S+1,y=S+2;s=xa(this,d,t,n,c,h,f,M,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=x,d=_;p<d;p+=3){let v=p,T=p+1,S=p+2;s=xa(this,a,t,n,c,h,f,v,T,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Xf(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,ua);let h=Xf(i,t,e,n,ca,ha,ua,nu);if(h){let f=new Y;dr.getBarycoord(nu,ca,ha,ua,f),s&&(i.getVertexAttribute("uv",o,da),i.getVertexAttribute("uv",l,fa),i.getVertexAttribute("uv",c,pa),h.uv=new oe().addScaledVector(da,f.x).addScaledVector(fa,f.y).addScaledVector(pa,f.z)),r&&(i.getVertexAttribute("uv1",o,da),i.getVertexAttribute("uv1",l,fa),i.getVertexAttribute("uv1",c,pa),h.uv1=new oe().addScaledVector(da,f.x).addScaledVector(fa,f.y).addScaledVector(pa,f.z)),a&&(i.getVertexAttribute("normal",o,Qh),i.getVertexAttribute("normal",l,tu),i.getVertexAttribute("normal",c,eu),h.normal=new Y().addScaledVector(Qh,f.x).addScaledVector(tu,f.y).addScaledVector(eu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};dr.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=f}return h}var pr=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new ye,iu=new ye,_a=[],su=new oi,qf=new ye,ir=new Ae,sr=new Yn,ss=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),su.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),sr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),iu.multiplyMatrices(n,Ts),ir.matrixWorld=iu,ir.raycast(t,_a);for(let a=0,o=_a.length;a<o;a++){let l=_a[a];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,fo,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new Yn,Yf=new oe(.5,.5),va=new Y,rs=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],_=r[9],p=r[10],d=r[11],v=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,m-h,d-x,R-v).normalize(),s[1].setComponents(c+a,m+h,d+x,R+v).normalize(),s[2].setComponents(c+o,m+f,d+_,R+T).normalize(),s[3].setComponents(c-o,m-f,d-_,R-T).normalize(),n)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,m-u,d-p,R-S).normalize();else if(s[4].setComponents(c-l,m-u,d-p,R-S).normalize(),e===Fn)s[5].setComponents(c+l,m+u,d+p,R+S).normalize();else if(e===or)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Yf.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ru=new ye,Va=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ha=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},au=new ye,Jl=new fr,ya=new Yn,Ma=new Y,mr=class extends En{constructor(t=new pe,e=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;au.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(au);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=u,_=m;x<_;x++){let p=c.getX(x);Ma.fromBufferAttribute(f,p),ou(Ma,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,_=m;x<_;x++)Ma.fromBufferAttribute(f,x),ou(Ma,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ou(i,t,e,n,s,r,a){let o=Jl.distanceSqToPoint(i);if(o<e){let l=new Y;Jl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var gr=class extends fn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xr=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends fn{constructor(t,e,n=Zn,s,r,a,o=Oe,l=Oe,c,h=si,f=1){if(h!==si&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends Si{constructor(t,e=Zn,n=Ti,s,r,a=Oe,o=Oe,l,c=si){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function x(_,p,d,v,T,S,R,M,g,y,I){let E=S/g,F=R/y,B=S/2,A=R/2,D=M/2,N=g+1,V=y+1,P=0,k=0,H=new Y;for(let X=0;X<V;X++){let st=X*F-A;for(let ut=0;ut<N;ut++){let Dt=ut*E-B;H[_]=Dt*v,H[p]=st*T,H[d]=D,c.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[d]=M>0?1:-1,h.push(H.x,H.y,H.z),f.push(ut/g),f.push(1-X/y),P+=1}}for(let X=0;X<y;X++)for(let st=0;st<g;st++){let ut=u+st+N*X,Dt=u+st+N*(X+1),Z=u+(st+1)+N*(X+1),mt=u+(st+1)+N*X;l.push(ut,Dt,mt),l.push(Dt,Z,mt),k+=6}o.addGroup(m,k,I),m+=k,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yr=class i extends pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,m=2*f+u,x=n*2+r,_=s+1,p=new Y,d=new Y;for(let v=0;v<=x;v++){let T=0,S=0,R=0,M=0;if(v<=n){let I=v/n,E=I*Math.PI/2;S=-h-t*Math.cos(E),R=t*Math.sin(E),M=-t*Math.cos(E),T=I*f}else if(v<=n+r){let I=(v-n)/r;S=-h+I*e,R=t,M=0,T=f+I*u}else{let I=(v-n-r)/n,E=I*Math.PI/2;S=h+t*Math.sin(E),R=t*Math.cos(E),M=t*Math.sin(E),T=f+u+I*f}let g=Math.max(0,Math.min(1,T/m)),y=0;v===0?y=-.5/s:v===x&&(y=.5/s);for(let I=0;I<=s;I++){let E=I/s,F=E*Math.PI*2,B=Math.sin(F),A=Math.cos(F);d.x=-R*A,d.y=S,d.z=R*B,o.push(d.x,d.y,d.z),p.set(-R*A,M,R*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+y,g)}if(v>0){let I=(v-1)*_;for(let E=0;E<s;E++){let F=I+E,B=I+E+1,A=v*_+E,D=v*_+E+1;a.push(F,B,A),a.push(B,D,A)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},as=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Y,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,_=[],p=n/2,d=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(m,2));function v(){let S=new Y,R=new Y,M=0,g=(e-t)/n;for(let y=0;y<=r;y++){let I=[],E=y/r,F=E*(e-t)+t;for(let B=0;B<=s;B++){let A=B/s,D=A*l+o,N=Math.sin(D),V=Math.cos(D);R.x=F*N,R.y=-E*n+p,R.z=F*V,f.push(R.x,R.y,R.z),S.set(N,g,V).normalize(),u.push(S.x,S.y,S.z),m.push(A,1-E),I.push(x++)}_.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let E=_[I][y],F=_[I+1][y],B=_[I+1][y+1],A=_[I][y+1];(t>0||I!==0)&&(h.push(E,F,A),M+=3),(e>0||I!==r-1)&&(h.push(F,B,A),M+=3)}c.addGroup(d,M,0),d+=M}function T(S){let R=x,M=new oe,g=new Y,y=0,I=S===!0?t:e,E=S===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*E,0),u.push(0,E,0),m.push(.5,.5),x++;let F=x;for(let B=0;B<=s;B++){let D=B/s*l+o,N=Math.cos(D),V=Math.sin(D);g.x=I*V,g.y=p*E,g.z=I*N,f.push(g.x,g.y,g.z),u.push(0,E,0),M.x=N*.5+.5,M.y=V*.5*E+.5,m.push(M.x,M.y),x++}for(let B=0;B<s;B++){let A=R+B,D=F+B;S===!0?h.push(D,D+1,A):h.push(D+1,D,A),y+=3}c.addGroup(d,y,S===!0?1:2),d+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mr=class i extends _n{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],x=[],_=[],p=[];for(let d=0;d<h;d++){let v=d*u-a;for(let T=0;T<c;T++){let S=T*f-r;x.push(S,-v,0),_.push(0,0,1),p.push(T/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let T=v+c*d,S=v+c*(d+1),R=v+1+c*(d+1),M=v+1+c*d;m.push(T,S,M),m.push(S,R,M)}this.setIndex(m),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wi=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,u=new Y,m=[],x=[],_=[],p=[];for(let d=0;d<=n;d++){let v=[],T=d/n,S=a+T*o,R=t*Math.cos(S),M=Math.sqrt(t*t-R*R),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let I=y/e,E=s+I*r;f.x=-M*Math.cos(E),f.y=R,f.z=M*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(I+g,1-T),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let T=h[d][v+1],S=h[d][v],R=h[d+1][v],M=h[d+1][v+1];(d!==0||a>0)&&m.push(T,S,M),(d!==n-1||l<Math.PI)&&m.push(S,R,M)}this.setIndex(m),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Y,m=new Y,x=new Y;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let d=0;d<=s;d++){let v=d/s*r;m.x=(t+e*Math.cos(p))*Math.cos(v),m.y=(t+e*Math.cos(p))*Math.sin(v),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(m,u).normalize(),h.push(x.x,x.y,x.z),f.push(d/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let d=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,S=(s+1)*_+p;l.push(d,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lu(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Zu={clone:us,merge:hn},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xa=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=t,o=2*e-n;break;case Zl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=t,l=2*n-e;break;case Zl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),_=x*x,p=_*x,d=-u*p+2*u*_-u*x,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*x+1,T=(-1-m)*p+(1.5+m)*_+.5*x,S=m*p-m*_;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+v*a[c+R]+T*a[l+R]+S*a[f+R];return r}},$a=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Za=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),_=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*x;return r}let u=o*2,m=t-1;for(let x=0;x!==o;++x){let _=a[c+x],p=a[l+x],d=m*u+x*2,v=f[d],T=f[d+1],S=t*u+x*2,R=h[S],M=h[S+1],g=jf(n,e,v,R,s);r[x]=Ju(g,_,T,M,p)}return r}};function Ju(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ju(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ba(t.settings)&&(n.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case ql:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ba(this.settings)&&(cu(this.settings.inTangents,t),cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ba(this.settings)&&(hu(this.settings.inTangents,t),hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Oa;var Fi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=rr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="color";var ja=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},br=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=rr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new eo,no=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=new Y,wa=new Tn,ei=new Y,Sr=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,wa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,wa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new Y,uu=new oe,du=new oe,ln=class extends Sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var io=class extends Sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Es=-90,Rs=1,Fs=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Es,Rs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Es,Rs,t,e);r.layers=this.layers,this.add(r);let a=new ln(Es,Rs,t,e);a.layers=this.layers,this.add(a);let o=new ln(Es,Rs,t,e);o.layers=this.layers,this.add(o);let l=new ln(Es,Rs,t,e);l.layers=this.layers,this.add(l);let c=new ln(Es,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},so=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",Qf=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",tp="[^"+Cc.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Ic),np=/(WCOD+)?/.source.replace("WCOD",tp),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),rp=new RegExp("^"+ep+np+ip+sp+"$"),ap=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],Kl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(t){let e=rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ap.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(e.objectIndex)||Ta.includes(s)||Ta.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Kl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var Fc=class Fc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Fc.prototype.isMatrix2=!0;var jl=Fc;function Pc(i,t,e,n){let s=op(n);switch(e){case _c:return i*t;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case vc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case vo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case bo:case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Lr:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Go:case Vo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dr:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function op(i){switch(i){case Cn:case pc:return{byteLength:1,components:1};case ks:case mc:case Jn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Zn:case co:case vn:return{byteLength:4,components:1};case gc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let _=u[m],p=u[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,u[m]=p)}u.length=m+1;for(let x=0,_=u.length;x<_;x++){let p=u[x];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ANISOTROPY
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform float backgroundBlurriness;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,V0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:kp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Vp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:om,envmap_vertex:Kp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Em,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Vm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:$m,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:_0,cube_vert:v0,cube_frag:y0,depth_vert:M0,depth_frag:b0,distance_vert:S0,distance_frag:w0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:E0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:k0,meshphysical_frag:z0,meshtoon_vert:G0,meshtoon_frag:V0,points_vert:H0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:$0},Or=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:os});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=dn),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Ae(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ko(i,t,e){return new Or(i,{minFilter:cs,generateMipmaps:t,type:Jn,colorSpace:es,depthBuffer:e})}function Gs(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Je,blending:os,depthTest:!1,depthWrite:!1})}function ju(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Z0=256,td=256,J0=512,kc=class{constructor(t){this._cubeMapGenerator=new Jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),Z0),o=Math.min(2*a,td),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ko(a,!1,!1),n.texture.minFilter=dn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=K0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yo(s),td),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function K0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ui={basic:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new zt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:hn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:hn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:hn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:hn([At.common,At.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:hn([At.lights,At.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ui.physical={uniforms:hn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var $o={r:0,b:0,g:0},j0=new ye,yd=new Qt;yd.set(-1,0,0,0,1,0,0,0,1);function Q0(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,x=null;function _(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Ti||g===ki||g===Ar||g===Er)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(R):M=t.get(M)}return M}function p(R){let M=R.background,g=m.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(R,g));let y=R.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==y){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new kc(i)),g.renderTarget=x.fromTexture(M,y,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function d(R){let M=!1,g=_(R);g===null?T(a,o):g&&g.isColor&&(T(g,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,M){let g=_(M);g&&g.isCubeTexture?(c===void 0&&(c=new Ae(new pn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:us(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=de.getTransfer(g.colorSpace)!==we,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ae(new $n(2,2),new Ne({name:"BackgroundMaterial",uniforms:us(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=de.getTransfer(g.colorSpace)!==we,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,M){R.getRGB($o,Rc(i)),e.buffers.color.setClear($o.r,$o.g,$o.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:d,addToRenderList:v,dispose:S}}function tg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,B,A,D,N){let V=!1,P=f(F,D,A,B);r!==P&&(r=P,c(r.object)),V=m(F,D,A,N),V&&x(F,D,A,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(F,B,A,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,B,A,D){let N=D.wireframe===!0,V=n[B.id];V===void 0&&(V={},n[B.id]=V);let P=F.isInstancedMesh===!0?F.id:0,k=V[P];k===void 0&&(k={},V[P]=k);let H=k[A.id];H===void 0&&(H={},k[A.id]=H);let X=H[N];return X===void 0&&(X=u(l()),H[N]=X),X}function u(F){let B=[],A=[],D=[];for(let N=0;N<e;N++)B[N]=0,A[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:A,attributeDivisors:D,object:F,attributes:{},index:null}}function m(F,B,A,D){let N=r.attributes,V=B.attributes,P=0,k=A.getAttributes();for(let H in k)if(k[H].location>=0){let st=N[H],ut=V[H];if(ut===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(ut=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(ut=F.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function x(F,B,A,D){let N={},V=B.attributes,P=0,k=A.getAttributes();for(let H in k)if(k[H].location>=0){let st=V[H];st===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(st=F.instanceColor));let ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),N[H]=ut,P++}r.attributes=N,r.attributesNum=P,r.index=D}function _(){let F=r.newAttributes;for(let B=0,A=F.length;B<A;B++)F[B]=0}function p(F){d(F,0)}function d(F,B){let A=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;A[F]=1,D[F]===0&&(i.enableVertexAttribArray(F),D[F]=1),N[F]!==B&&(i.vertexAttribDivisor(F,B),N[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let A=0,D=B.length;A<D;A++)B[A]!==F[A]&&(i.disableVertexAttribArray(A),B[A]=0)}function T(F,B,A,D,N,V,P){P===!0?i.vertexAttribIPointer(F,B,A,N,V):i.vertexAttribPointer(F,B,A,D,N,V)}function S(F,B,A,D){_();let N=D.attributes,V=A.getAttributes(),P=B.defaultAttributeValues;for(let k in V){let H=V[k];if(H.location>=0){let X=N[k];if(X===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),X!==void 0){let st=X.normalized,ut=X.itemSize,Dt=t.get(X);if(Dt===void 0)continue;let Z=Dt.buffer,mt=Dt.type,Ct=Dt.bytesPerElement,Ft=mt===i.INT||mt===i.UNSIGNED_INT||X.gpuType===co;if(X.isInterleavedBufferAttribute){let bt=X.data,Xt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ee=X.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Vt=0;Vt<H.locationSize;Vt++)d(H.location+Vt,bt.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Vt=0;Vt<H.locationSize;Vt++)p(H.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Vt=0;Vt<H.locationSize;Vt++)T(H.location+Vt,ut/H.locationSize,mt,st,Xt*Ct,(Ee+ut/H.locationSize*Vt)*Ct,Ft)}else{if(X.isInstancedBufferAttribute){for(let bt=0;bt<H.locationSize;bt++)d(H.location+bt,X.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let bt=0;bt<H.locationSize;bt++)p(H.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let bt=0;bt<H.locationSize;bt++)T(H.location+bt,ut/H.locationSize,mt,st,ut*Ct,ut/H.locationSize*bt*Ct,Ft)}}else if(P!==void 0){let st=P[k];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(H.location,st);break;case 3:i.vertexAttrib3fv(H.location,st);break;case 4:i.vertexAttrib4fv(H.location,st);break;default:i.vertexAttrib1fv(H.location,st)}}}}v()}function R(){I();for(let F in n){let B=n[F];for(let A in B){let D=B[A];for(let N in D){let V=D[N];for(let P in V)h(V[P].object),delete V[P];delete D[N]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let A in B){let D=B[A];for(let N in D){let V=D[N];for(let P in V)h(V[P].object),delete V[P];delete D[N]}}delete n[F.id]}function g(F){for(let B in n){let A=n[B];for(let D in A){let N=A[D];if(N[F.id]===void 0)continue;let V=N[F.id];for(let P in V)h(V[P].object),delete V[P];delete N[F.id]}}}function y(F){for(let B in n){let A=n[B],D=F.isInstancedMesh===!0?F.id:0,N=A[D];if(N!==void 0){for(let V in N){let P=N[V];for(let k in P)h(P[k].object),delete P[k];delete N[V]}delete A[D],Object.keys(A).length===0&&delete n[B]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function eg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Kn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==vn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:M}}function ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,T=v*4,S=d.clippingState||null;l.value=S,S=h(x,u,T,m);for(let R=0;R!==T;++R)S[R]=e[R];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,x){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let d=m+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,S=m;T!==_;++T,S+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ed=256,sg=3,rg=20,Md=256,bd=16,ag=3,og=new Y,lg=new zt,jo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=og}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(lg));let p=new Fs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,Yo(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===ki?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ko(t,!1,!1),n=Math.log2(t)-sg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=hg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ag)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ug());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function cg(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function hg(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function ug(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ar||m===Er)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Or(x.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Ar||m===Er,_=m===Ti||m===ki;if(x||_){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new jo(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new jo(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Ar?u.mapping=Ti:m===Er&&(u.mapping=ki),u}function l(u){let m=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(x){let _=x.index,p=x.attributes.position,d=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,T=p.count>=65535?is:ns,S=new T(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let g=_.array;d=_.version;for(let y=0,I=0;y<v;y+=3){let E=g[y+0],F=g[y+1],B=g[y+2];R[I++]=E,R[I++]=F,R[I++]=F,R[I++]=B,R[I++]=B,R[I++]=E}}else{d=p.version;for(let g=0,y=0;g<v;g+=3){let I=g+0,E=g+1,F=g+2;R[y++]=I,R[y++]=E,R[y++]=E,R[y++]=F,R[y++]=F,R[y++]=I}}S.version=d;let M=r.get(x);M&&t.remove(M),r.set(x,S)}function u(x){let _=r.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&f(x)}else f(x);return r.get(x)}function m(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function mg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let p=0;p<m;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;m===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*R*4*f),g=new cr(M,S,R,f);g.type=vn,g.needsUpdate=!0;let y=T*4;for(let E=0;E<f;E++){let F=p[E],B=d[E],A=v[E],D=S*R*4*E;for(let N=0;N<F.count;N++){let V=N*y;m===!0&&(s.fromBufferAttribute(F,N),M[D+V+0]=s.x,M[D+V+1]=s.y,M[D+V+2]=s.z,M[D+V+3]=0),x===!0&&(s.fromBufferAttribute(B,N),M[D+V+4]=s.x,M[D+V+5]=s.y,M[D+V+6]=s.z,M[D+V+7]=0),_===!0&&(s.fromBufferAttribute(A,N),M[D+V+8]=s.x,M[D+V+9]=s.y,M[D+V+10]=s.z,M[D+V+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new oe(S,R)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _g(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var vg={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function yg(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pe;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let f=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(h,f),m=new io(-1,1,1,-1,0,1),x=null,_=null,p=!1,d,v=null,T=[],S=!1,R=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let y=0;y<T.length;y++){let I=T[y];I.setSize&&I.setSize(M,g)}},this.setEffects=function(M){T=M,S=T.length>0&&T[0].isRenderPass===!0;let g=a.width,y=a.height;T.length>0&&o===null&&(o=new An(g,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new An(g,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Si(g,y),r===!0&&(c.format=ci,c.type=hs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<T.length;E++){let F=T[E];F.setSize&&F.setSize(g,y),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,g){if(p||M.toneMapping===li&&T.length===0)return!1;if(v=g,g!==null){let y=g.width,I=g.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return S===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=li,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=d,p=!0;let g=performance.now(),y=(g-R)/1e3;R=g;let I=a,E=o;for(let F=0;F<T.length;F++){let B=T[F];B.enabled!==!1&&(B.render(M,E,I,y),B.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(x!==M.outputColorSpace||_!==M.toneMapping){x=M.outputColorSpace,_=M.toneMapping,f.defines={},de.getTransfer(x)===we&&(f.defines.SRGB_TRANSFER="");let F=vg[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Sd=new fn,wd=new Si(1,1),Td=new _r(1),Ad=new cr,Ed=new Ga,Rd=new gr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),je(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),je(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),je(e,n)}}function Rg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function el(i){return i.version===0&&(i.compareFunction=Sc,i.needsUpdate=!0),i}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(wd):r=Sd,e.setTexture2D(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(Td):r=Rd,e.setTextureCube(t||r,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function zg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Eg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}function Gg(i,t){i.uniform1fv(this.addr,t)}function Vg(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Hg(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Wg(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qg(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yg(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function Zg(i,t){i.uniform2iv(this.addr,t)}function Jg(i,t){i.uniform3iv(this.addr,t)}function Kg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function Qg(i,t){i.uniform2uiv(this.addr,t)}function tx(i,t){i.uniform3uiv(this.addr,t)}function ex(i,t){i.uniform4uiv(this.addr,t)}function nx(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=el(wd):a=Sd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=el(Td):a=Rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function ax(i){switch(i){case 5126:return Gg;case 35664:return Vg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new zc(o,i,t):new Gc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Vc(o),od(e,f)),e=f}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ox(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new Qt;function ux(i){de._getMatrix(cd,de.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(t),o)}else return r}function dx(i,t){let e=ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[lc]:"ACESFilmic",[hc]:"AgX",[uc]:"Neutral",[cc]:"Custom"};function px(i,t){let e=fx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new Y;function mx(){de.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fr(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(vx,yx)}function yx(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hc(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Mx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sx={[wr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function wx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[ki]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ex={[sc]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function Rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ex[i.combine]||"ENVMAP_BLENDING_NONE"}function Cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ax(e),f=Rx(e),u=gx(e),m=xx(r),x=s.createProgram(),_,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(_=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?re.tonemapping_pars_fragment:"",e.toneMapping!==li?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),a=Hc(a),a=ud(a,e),a=dd(a,e),o=Hc(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=d+_+a,T=d+p+o,S=ld(s,s.VERTEX_SHADER,v),R=ld(s,s.FRAGMENT_SHADER,T);s.attachShader(x,S),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(E){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(S)||"",A=s.getShaderInfoLog(R)||"",D=F.trim(),N=B.trim(),V=A.trim(),P=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,R);else{let H=hd(s,S,"vertex"),X=hd(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+H+`
`+X)}else D!==""?Kt("WebGLProgram: Program Info Log:",D):(N===""||V==="")&&(k=!1);k&&(E.diagnostics={runnable:P,programLog:D,vertexShader:{log:N,prefix:_},fragmentShader:{log:V,prefix:p}})}s.deleteShader(S),s.deleteShader(R),g=new zs(s,x),y=_x(s,x)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,lx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=R,this}var Ix=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xc(t),e.set(t,n)),n}},Xc=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Px(i){return i===zi||i===Lr||i===Dr}function Lx(i,t,e,n,s,r){let a=new hr,o=new Wc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,I,E,F,B){let A=E.fog,D=F.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||N,V),k=u[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Kt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=X!==void 0?X.length:0,ut=0;D.morphAttributes.position!==void 0&&(ut=1),D.morphAttributes.normal!==void 0&&(ut=2),D.morphAttributes.color!==void 0&&(ut=3);let Dt,Z,mt,Ct;if(k){let Tt=ui[k];Dt=Tt.vertexShader,Z=Tt.fragmentShader}else{Dt=g.vertexShader,Z=g.fragmentShader;let Tt=o.getVertexShaderStage(g),se=o.getFragmentShaderStage(g);o.update(g,Tt,se),mt=Tt.id,Ct=se.id}let Ft=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Xt=F.isInstancedMesh===!0,Ee=F.isBatchedMesh===!0,Vt=!!g.map,_e=!!g.matcap,Se=!!P,ne=Se&&P.isPMREMTexture===!0,Fe=!!g.aoMap,ge=!!g.lightMap,O=!!g.bumpMap&&g.wireframe===!1,j=!!g.normalMap,ct=!!g.displacementMap,It=!!g.emissiveMap,Pt=!!g.metalnessMap,Bt=!!g.roughnessMap,te=g.anisotropy>0,z=g.clearcoat>0,he=g.diffuseRoughness>0,Yt=g.dispersion>0,ee=g.retroreflectivity>0,ft=g.iridescence>0,le=g.sheen>0,_t=g.transmission>0,Rt=te&&!!g.anisotropyMap,C=z&&!!g.clearcoatMap,b=z&&!!g.clearcoatNormalMap,W=z&&!!g.clearcoatRoughnessMap,nt=he&&!!g.diffuseRoughnessMap,K=ft&&!!g.iridescenceMap,dt=ft&&!!g.iridescenceThicknessMap,pt=le&&!!g.sheenColorMap,et=le&&!!g.sheenRoughnessMap,tt=!!g.specularMap,rt=!!g.specularColorMap,gt=!!g.specularIntensityMap,L=_t&&!!g.transmissionMap,Q=_t&&!!g.thicknessMap,at=!!g.gradientMap,ht=!!g.alphaMap,vt=g.alphaTest>0,wt=!!g.alphaHash,$t=!!g.extensions,ot=li;g.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ot=i.toneMapping);let ie=ne?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,kt={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:Dt,fragmentShader:Z,defines:g.defines,customVertexShaderID:mt,customFragmentShaderID:Ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Ee,batchingColor:Ee&&F._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&F.instanceColor!==null,instancingMorph:Xt&&F.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Vt,matcap:_e,envMap:Se,envMapMode:Se&&P.mapping,envMapPMREM:ne,envMapMaxLod:ne?ie.length-1:null,envMapSize:ne?ie[0].width:null,aoMap:Fe,lightMap:ge,bumpMap:O,normalMap:j,displacementMap:ct,emissiveMap:It,normalMapObjectSpace:j&&g.normalMapType===Fu,normalMapTangentSpace:j&&g.normalMapType===yc,packedNormalMap:j&&g.normalMapType===yc&&Px(g.normalMap.format),metalnessMap:Pt,roughnessMap:Bt,anisotropy:te,anisotropyMap:Rt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:he,diffuseRoughnessMap:nt,dispersion:Yt,retroreflection:ee,iridescence:ft,iridescenceMap:K,iridescenceThicknessMap:dt,sheen:le,sheenColorMap:pt,sheenRoughnessMap:et,specularMap:tt,specularColorMap:rt,specularIntensityMap:gt,transmission:_t,transmissionMap:L,thicknessMap:Q,gradientMap:at,opaque:g.transparent===!1&&g.blending===Bs&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:vt,alphaHash:wt,combine:g.combine,mapUv:Vt&&m(g.map.channel),aoMapUv:Fe&&m(g.aoMap.channel),lightMapUv:ge&&m(g.lightMap.channel),bumpMapUv:O&&m(g.bumpMap.channel),normalMapUv:j&&m(g.normalMap.channel),displacementMapUv:ct&&m(g.displacementMap.channel),emissiveMapUv:It&&m(g.emissiveMap.channel),metalnessMapUv:Pt&&m(g.metalnessMap.channel),roughnessMapUv:Bt&&m(g.roughnessMap.channel),anisotropyMapUv:Rt&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(g.sheenRoughnessMap.channel),specularMapUv:tt&&m(g.specularMap.channel),specularColorMapUv:rt&&m(g.specularColorMap.channel),specularIntensityMapUv:gt&&m(g.specularIntensityMap.channel),transmissionMapUv:L&&m(g.transmissionMap.channel),thicknessMapUv:Q&&m(g.thicknessMap.channel),alphaMapUv:ht&&m(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(j||te),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Vt||ht),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&j===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Vt&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===we,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===we,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ie,flipSided:g.side===Je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$t&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&g.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)y.push(I),y.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(y,g),d(y,g)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function d(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let y=u[g.type],I;if(y){let E=ui[y];I=Zu.clone(E.uniforms)}else I=g.uniforms;return I}function T(g,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new Cx(i,y,g,s),c.push(I),h.set(y,I)),I}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:M}}function Dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,_,p,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=x,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=d),t++,v}function l(u,m,x,_,p,d,v){v.reversedDepth===!0&&(p=-p);let T=o(u,m,x,_,p,d);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,m,x,_,p,d){let v=o(u,m,x,_,p,d);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||Nx),n.length>1&&n.sort(m||md),s.length>1&&s.sort(m||md)}function f(){for(let u=t,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new zt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){let t=new Fx,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ye,a=new ye;function o(c){let h=0,f=0,u=0,m=0,x=0,_=0,p=0,d=0,v=0,T=0,S=0,R=0,M=0,g=0,y=0,I=0;c.sort(kx);for(let F=0,B=c.length;F<B;F++){let A=c[F],D=A.color,N=A.intensity,V=A.distance,P=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===zi?P=A.shadow.map.texture:P=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*N,f+=D.g*N,u+=D.b*N;else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,X=e.get(A);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=P;let st=H.getViewportCount();for(let ut=0;ut<st;ut++)n.sunShadowMatrix[_+ut]=H.getMatrix(ut),n.sunShadowCascade[_+ut]=H._cascadeData[ut];_+=st,x++}n.sun[m]=k,m++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,X=e.get(A);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=A.shadow.matrix,R++}n.directional[p]=k,p++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(D).multiplyScalar(N),k.distance=V,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;let H=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,H.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[v]=H.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=P,g++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(D).multiplyScalar(N),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=k,T++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let H=A.shadow,X=e.get(A);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[d]=X,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=A.shadow.matrix,M++}n.point[d]=k,d++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(N),k.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[S]=k,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==m||E.directionalLength!==p||E.pointLength!==d||E.spotLength!==v||E.rectAreaLength!==T||E.hemiLength!==S||E.numSunShadows!==x||E.numDirectionalShadows!==R||E.numPointShadows!==M||E.numSpotShadows!==g||E.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=d,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,E.sunLength=m,E.directionalLength=p,E.pointLength=d,E.spotLength=v,E.rectAreaLength=T,E.hemiLength=S,E.numSunShadows=x,E.numDirectionalShadows=R,E.numPointShadows=M,E.numSpotShadows=g,E.numSpotMaps=y,n.version=Bx++)}function l(c,h){let f=0,u=0,m=0,x=0,_=0,p=0,d=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let S=c[v];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),u++}else if(S.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),x++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(S.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:n}}function xd(i){let t=new zx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,Wx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Xx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],_d=new ye,Ur=new Y,Bc=new Y;function qx(i,t,e){let n=new rs,s=new oe,r=new oe,a=new Ce,o=new Xa,l=new qa,c={},h=e.maxTextureSize,f={[Bi]:Je,[Je]:Bi,[Ie]:Ie},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new pe;x.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let d=this.type;this.render=function(M,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===mu&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(os),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let A=d!==this.type;A&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=M.length;D<N;D++){let V=M[D],P=V.shadow;if(P===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=H,P.map===null||A===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Os){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new An(s.x,s.y,{format:zi,type:Jn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new Si(s.x,s.y,vn),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=si,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Oe,P.map.depthTexture.magFilter=Oe}else V.isPointLight?(P.map=new Or(s.x),P.map.depthTexture=new _r(s.x,Zn)):(P.map=new An(s.x,s.y),P.map.depthTexture=new Si(s.x,s.y,Zn)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=si,this.type===wr?(P.map.depthTexture.compareFunction=H?bc:Mc,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Oe,P.map.depthTexture.magFilter=Oe);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let X=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,y);let st=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let ut=0;ut<X;ut++){let Dt=P.getCamera(ut);if(V.isPointLight){let Z=P.camera,mt=P.matrix,Ct=V.distance||Z.far;Ct!==Z.far&&(Z.far=Ct,Z.updateProjectionMatrix()),Ur.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Ur),Bc.copy(Z.position),Bc.add(Wx[ut]),Z.up.copy(Xx[ut]),Z.lookAt(Bc),Z.updateMatrixWorld(),mt.makeTranslation(-Ur.x,-Ur.y,-Ur.z),_d.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(_d,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(P.map),i.clear());let Z=P.getViewport(ut);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}n=P.getFrustum(ut),S(g,y,Dt,V,st,this.type)}P.isPointLightShadow!==!0&&this.type===Os&&v(P,y),P.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(I,E,F)};function v(M,g){let y=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new An(s.x,s.y,{format:zi,type:Jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,y,m,_,null)}function T(M,g,y,I){let E=null,F=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)E=F;else if(E=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=E.uuid,A=g.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let N=D[A];N===void 0&&(N=E.clone(),D[A]=N,g.addEventListener("dispose",R)),E=N}if(E.visible=g.visible,E.wireframe=g.wireframe,I===Os?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=y}return E}function S(M,g,y,I,E,F){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Os)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let D=t.update(M),N=M.material;if(Array.isArray(N)){let V=D.groups;for(let P=0,k=V.length;P<k;P++){let H=V[P],X=N[H.materialIndex];if(X&&X.visible){let st=T(M,X,I,F);M.onBeforeShadow(i,M,g,y,D,st,H),i.renderBufferDirect(y,null,D,st,M,H),M.onAfterShadow(i,M,g,y,D,st,H)}}}else if(N.visible){let V=T(M,N,I,F);M.onBeforeShadow(i,M,g,y,D,V,null),i.renderBufferDirect(y,null,D,V,M,null),M.onAfterShadow(i,M,g,y,D,V,null)}}let A=M.children;for(let D=0,N=A.length;D<N;D++)S(A[D],g,y,I,E,F)}function R(M){M.target.removeEventListener("dispose",R);for(let y in c){let I=c[y],E=M.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function Yx(i,t){function e(){let L=!1,Q=new Ce,at=null,ht=new Ce(0,0,0,0);return{setMask:function(vt){at!==vt&&!L&&(i.colorMask(vt,vt,vt,vt),at=vt)},setLocked:function(vt){L=vt},setClear:function(vt,wt,$t,ot,ie){ie===!0&&(vt*=ot,wt*=ot,$t*=ot),Q.set(vt,wt,$t,ot),ht.equals(Q)===!1&&(i.clearColor(vt,wt,$t,ot),ht.copy(Q))},reset:function(){L=!1,at=null,ht.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,at=null,ht=null,vt=null;return{setReversed:function(wt){if(Q!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Q=wt;let ot=vt;vt=null,this.setClear(ot)}},getReversed:function(){return Q},setTest:function(wt){wt?bt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(wt){at!==wt&&!L&&(i.depthMask(wt),at=wt)},setFunc:function(wt){if(Q&&(wt=Yu[wt]),ht!==wt){switch(wt){case Ra:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=wt}},setLocked:function(wt){L=wt},setClear:function(wt){vt!==wt&&(vt=wt,Q&&(wt=1-wt),i.clearDepth(wt))},reset:function(){L=!1,at=null,ht=null,vt=null,Q=!1}}}function s(){let L=!1,Q=null,at=null,ht=null,vt=null,wt=null,$t=null,ot=null,ie=null;return{setTest:function(kt){L||(kt?bt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(kt){Q!==kt&&!L&&(i.stencilMask(kt),Q=kt)},setFunc:function(kt,Tt,se){(at!==kt||ht!==Tt||vt!==se)&&(i.stencilFunc(kt,Tt,se),at=kt,ht=Tt,vt=se)},setOp:function(kt,Tt,se){(wt!==kt||$t!==Tt||ot!==se)&&(i.stencilOp(kt,Tt,se),wt=kt,$t=Tt,ot=se)},setLocked:function(kt){L=kt},setClear:function(kt){ie!==kt&&(i.clearStencil(kt),ie=kt)},reset:function(){L=!1,Q=null,at=null,ht=null,vt=null,wt=null,$t=null,ot=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,x=[],_=null,p=!1,d=null,v=null,T=null,S=null,R=null,M=null,g=null,y=new zt(0,0,0),I=0,E=!1,F=null,B=null,A=null,D=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),P=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),P=k>=2);let X=null,st={},ut=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Z=new Ce().fromArray(ut),mt=new Ce().fromArray(Dt);function Ct(L,Q,at,ht){let vt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(L,wt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<at;$t++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Q+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return wt}let Ft={};Ft[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Is),j(!1),ct(Ql),bt(i.CULL_FACE),ge(os);function bt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Xt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ee(L,Q){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(i.bindFramebuffer(L,Q),u[L]=Q,!0)}function Vt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function _e(L,Q){let at=x,ht=!1;if(L){at=m.get(Q),at===void 0&&(at=[],m.set(Q,at));let vt=L.textures;if(at.length!==vt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,$t=vt.length;wt<$t;wt++)at[wt]=i.COLOR_ATTACHMENT0+wt;at.length=vt.length,ht=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ht=!0);ht&&i.drawBuffers(at)}function Se(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let ne={[ls]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};ne[_u]=i.MIN,ne[vu]=i.MAX;let Fe={[yu]:i.ZERO,[oo]:i.ONE,[Mu]:i.SRC_COLOR,[Tr]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(L,Q,at,ht,vt,wt,$t,ot,ie,kt){if(L===os){p===!0&&(Xt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),L!==ao){if(L!==d||kt!==E){if((v!==ls||R!==ls)&&(i.blendEquation(i.FUNC_ADD),v=ls,R=ls),kt)switch(L){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",L);break}else switch(L){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",L);break}T=null,S=null,M=null,g=null,y.set(0,0,0),I=0,d=L,E=kt}return}vt=vt||Q,wt=wt||at,$t=$t||ht,(Q!==v||vt!==R)&&(i.blendEquationSeparate(ne[Q],ne[vt]),v=Q,R=vt),(at!==T||ht!==S||wt!==M||$t!==g)&&(i.blendFuncSeparate(Fe[at],Fe[ht],Fe[wt],Fe[$t]),T=at,S=ht,M=wt,g=$t),(ot.equals(y)===!1||ie!==I)&&(i.blendColor(ot.r,ot.g,ot.b,ie),y.copy(ot),I=ie),d=L,E=!1}function O(L,Q){L.side===Ie?Xt(i.CULL_FACE):bt(i.CULL_FACE);let at=L.side===Je;Q&&(at=!at),j(at),L.blending===Bs&&L.transparent===!1?ge(os):ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ht=L.stencilWrite;o.setTest(ht),ht&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function ct(L){L!==fu?(bt(i.CULL_FACE),L!==B&&(L===Ql?i.cullFace(i.BACK):L===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),B=L}function It(L){L!==A&&(P&&i.lineWidth(L),A=L)}function Pt(L,Q,at){L?(bt(i.POLYGON_OFFSET_FILL),(D!==Q||N!==at)&&(D=Q,N=at,a.getReversed()&&(Q=-Q,at=-at),i.polygonOffset(Q,at))):Xt(i.POLYGON_OFFSET_FILL)}function Bt(L){L?bt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function te(L){L===void 0&&(L=i.TEXTURE0+V-1),X!==L&&(i.activeTexture(L),X=L)}function z(L,Q,at){at===void 0&&(X===null?at=i.TEXTURE0+V-1:at=X);let ht=st[at];ht===void 0&&(ht={type:void 0,texture:void 0},st[at]=ht),(ht.type!==L||ht.texture!==Q)&&(X!==at&&(i.activeTexture(at),X=at),i.bindTexture(L,Q||Ft[L]),ht.type=L,ht.texture=Q)}function he(){let L=st[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ft(){try{i.texSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function le(){try{i.texSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function K(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function dt(L,Q){f[L]!==Q&&(i.pixelStorei(L,Q),f[L]=Q)}function pt(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function et(L){mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function tt(L,Q){let at=c.get(Q);at===void 0&&(at=new WeakMap,c.set(Q,at));let ht=at.get(L);ht===void 0&&(ht=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,ht,ht),at.set(L,ht))}function rt(L,Q,at){let vt=c.get(Q).get(L);l[vt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,at),l[vt]=at)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,st={},u={},l={},m=new WeakMap,x=[],_=null,p=!1,d=null,v=null,T=null,S=null,R=null,M=null,g=null,y=new zt(0,0,0),I=0,E=!1,F=null,B=null,A=null,D=null,N=null,Z.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Xt,bindFramebuffer:Ee,getBoundFramebuffer:Vt,drawBuffers:_e,useProgram:Se,setBlending:ge,setMaterial:O,setFlipSided:j,setCullFace:ct,setLineWidth:It,setPolygonOffset:Pt,setScissorTest:Bt,activeTexture:te,bindTexture:z,unbindTexture:he,compressedTexImage2D:Yt,compressedTexImage3D:ee,texImage2D:W,texImage3D:nt,pixelStorei:dt,getParameter:K,updateUBOMapping:tt,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:b,texSubImage2D:ft,texSubImage3D:le,compressedTexSubImage2D:_t,compressedTexSubImage3D:Rt,scissor:pt,viewport:et,reset:gt}}function $x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,b){return p?new OffscreenCanvas(C,b):lr("canvas")}function v(C,b,W){let nt=1,K=Rt(C);if((K.width>W||K.height>W)&&(nt=W/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(nt*K.width),pt=Math.floor(nt*K.height);u===void 0&&(u=d(dt,pt));let et=b?d(dt,pt):u;return et.width=dt,et.height=pt,et.getContext("2d").drawImage(C,0,0,dt,pt),Kt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+dt+"x"+pt+")."),et}else return"data"in C&&Kt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function T(C){return C.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,W,nt,K,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=b;if(b===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8),W===i.UNSIGNED_SHORT&&pt&&(et=pt.R16_EXT),W===i.SHORT&&pt&&(et=pt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),b===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8),W===i.UNSIGNED_SHORT&&pt&&(et=pt.RG16_EXT),W===i.SHORT&&pt&&(et=pt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&pt&&(et=pt.RGB16_EXT),W===i.SHORT&&pt&&(et=pt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),b===i.RGBA){let tt=dt?ar:de.getTransfer(K);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=tt===we?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pt&&(et=pt.RGBA16_EXT),W===i.SHORT&&pt&&(et=pt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(C,b){let W;return C?b===null||b===Zn||b===hs?W=i.DEPTH24_STENCIL8:b===vn?W=i.DEPTH32F_STENCIL8:b===ks&&(W=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===hs?W=i.DEPTH_COMPONENT24:b===vn?W=i.DEPTH_COMPONENT32F:b===ks&&(W=i.DEPTH_COMPONENT16),W}function y(C,b){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==dn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){let b=new WeakRef(C);n.get(C).__ref=b,x.add(b),_.register(C,b,b)}function E(C){let b=n.get(C).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function F(C){A(C.target)}function B(C){D(C.target)}function A(C){C.removeEventListener("dispose",F),E(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",B),E(C),k(C)}function N(){for(let C of x){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):A(b))}x.clear(),f.clear()}function V(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,nt=m.get(W);if(nt){let K=nt[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&P(C),Object.keys(nt).length===0&&m.delete(W)}n.remove(C)}function P(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,nt=m.get(W);delete nt[b.__cacheKey],a.memory.textures--}function k(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&A(W),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let dt=0;dt<b.__webglFramebuffer[K].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[K][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=C.textures;for(let K=0,dt=nt.length;K<dt;K++){let pt=n.get(nt[K]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(nt[K])}n.remove(C)}let H=0;function X(){H=0}function st(){return H}function ut(C){H=C}function Dt(){let C=H;return C>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function mt(C,b){let W=n.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let nt=C.image;if(nt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function Ct(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ge(W,C,b);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Ft(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ge(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function bt(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){O(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Xt={[Ua]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},Ee={[Oe]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Nu]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Vt={[Bu]:i.NEVER,[Sc]:i.ALWAYS,[ku]:i.LESS,[Mc]:i.LEQUAL,[zu]:i.EQUAL,[bc]:i.GEQUAL,[Gu]:i.GREATER,[Vu]:i.NOTEQUAL};function _e(C,b){let W=b.magFilter,nt=b.minFilter;if(b.type===vn&&b.format!==si&&b.format!==ci&&t.has("OES_texture_float_linear")===!1&&((W!==Oe||nt!==Oe&&nt!==lo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Oe,nt=nt!==Oe&&nt!==dn&&b.mipmaps.length>0?lo:Oe),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ee[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ee[nt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oe||b.minFilter!==fc&&b.minFilter!==cs||b.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Se(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",F),I(b));let nt=b.source,K=m.get(nt);K===void 0&&(K={},m.set(nt,K));let dt=Z(b);if(dt!==C.__cacheKey){K[dt]===void 0&&(K[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),K[dt].usedTimes++;let pt=K[C.__cacheKey];pt!==void 0&&(K[C.__cacheKey].usedTimes--,pt.usedTimes===0&&P(b)),C.__cacheKey=dt,C.__webglTexture=K[dt].texture}return W}function ne(C,b,W){return Math.floor(Math.floor(C/W)/b)}function Fe(C,b,W,nt){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,nt,b.data);else{dt.sort((gt,L)=>gt.start-L.start);let pt=0;for(let gt=1;gt<dt.length;gt++){let L=dt[pt],Q=dt[gt],at=L.start+L.count,ht=ne(Q.start,b.width,4),vt=ne(L.start,b.width,4);Q.start<=at+1&&ht===vt&&ne(Q.start+Q.count-1,b.width,4)===ht?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++pt,dt[pt]=Q)}dt.length=pt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let gt=0,L=dt.length;gt<L;gt++){let Q=dt[gt],at=Math.floor(Q.start/4),ht=Math.ceil(Q.count/4),vt=at%b.width,wt=Math.floor(at/b.width),$t=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,vt,wt,$t,ot,W,nt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function ge(C,b,W){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let K=Se(C,b),dt=b.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+W);let pt=n.get(dt);if(dt.version!==pt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ot=de.getPrimaries(de.workingColorSpace),ie=b.colorSpace===Ai?null:de.getPrimaries(b.colorSpace),kt=b.colorSpace===Ai||ot===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let tt=v(b.image,!1,s.maxTextureSize);tt=_t(b,tt);let rt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),L=M(b.internalFormat,rt,gt,b.normalized,b.colorSpace,b.isVideoTexture);_e(nt,b);let Q,at=b.mipmaps,ht=b.isVideoTexture!==!0,vt=pt.__version===void 0||K===!0,wt=dt.dataReady,$t=y(b,tt);if(b.isDepthTexture)L=g(b.format===ci,b.type),vt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,rt,gt,null));else if(b.isDataTexture)if(at.length>0){ht&&vt&&e.texStorage2D(i.TEXTURE_2D,$t,L,at[0].width,at[0].height);for(let ot=0,ie=at.length;ot<ie;ot++)Q=at[ot],ht?wt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,rt,gt,Q.data):e.texImage2D(i.TEXTURE_2D,ot,L,Q.width,Q.height,0,rt,gt,Q.data);b.generateMipmaps=!1}else ht?(vt&&e.texStorage2D(i.TEXTURE_2D,$t,L,tt.width,tt.height),wt&&Fe(b,tt,rt,gt)):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,rt,gt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,L,at[0].width,at[0].height,tt.depth);for(let ot=0,ie=at.length;ot<ie;ot++)if(Q=at[ot],b.format!==Kn)if(rt!==null)if(ht){if(wt)if(b.layerUpdates.size>0){let kt=Pc(Q.width,Q.height,b.format,b.type);for(let Tt of b.layerUpdates){let se=Q.data.subarray(Tt*kt/Q.data.BYTES_PER_ELEMENT,(Tt+1)*kt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Tt,Q.width,Q.height,1,rt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,tt.depth,rt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,L,Q.width,Q.height,tt.depth,0,Q.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,tt.depth,rt,gt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,L,Q.width,Q.height,tt.depth,0,rt,gt,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ht&&vt&&e.texStorage2D(i.TEXTURE_2D,$t,L,at[0].width,at[0].height);for(let ot=0,ie=at.length;ot<ie;ot++)Q=at[ot],b.format!==Kn?rt!==null?ht?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,rt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,L,Q.width,Q.height,0,Q.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?wt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,rt,gt,Q.data):e.texImage2D(i.TEXTURE_2D,ot,L,Q.width,Q.height,0,rt,gt,Q.data)}else if(b.isDataArrayTexture)if(ht){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,L,tt.width,tt.height,tt.depth),wt)if(b.layerUpdates.size>0){let ot=Pc(tt.width,tt.height,b.format,b.type);for(let ie of b.layerUpdates){let kt=tt.data.subarray(ie*ot/tt.data.BYTES_PER_ELEMENT,(ie+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,tt.width,tt.height,1,rt,gt,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,rt,gt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,rt,gt,tt.data);else if(b.isData3DTexture)ht?(vt&&e.texStorage3D(i.TEXTURE_3D,$t,L,tt.width,tt.height,tt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,rt,gt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,rt,gt,tt.data);else if(b.isFramebufferTexture){if(vt)if(ht)e.texStorage2D(i.TEXTURE_2D,$t,L,tt.width,tt.height);else{let ot=tt.width,ie=tt.height;for(let kt=0;kt<$t;kt++)e.texImage2D(i.TEXTURE_2D,kt,L,ot,ie,0,rt,gt,null),ot>>=1,ie>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ot){ot.appendChild(tt),f.add(b),ot.onpaint=se=>{let Xe=se.changedElements;for(let zn of f)Xe.includes(zn.image)&&(zn.needsUpdate=!0)},ot.requestPaint();return}let ie;try{ie=ot.getElementImageDefaultSize(tt)}catch(se){if(se.name!=="InvalidStateError")throw se;ot.requestPaint();return}let kt=Math.ceil(ie.width),Tt=Math.ceil(ie.height);if(kt===0||Tt===0)return;(vt||C.__width!==kt||C.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=kt,C.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:kt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&vt){let ot=Rt(at[0]);e.texStorage2D(i.TEXTURE_2D,$t,L,ot.width,ot.height)}for(let ot=0,ie=at.length;ot<ie;ot++)Q=at[ot],ht?wt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,rt,gt,Q):e.texImage2D(i.TEXTURE_2D,ot,L,rt,gt,Q);b.generateMipmaps=!1}else if(ht){if(vt){let ot=Rt(tt);e.texStorage2D(i.TEXTURE_2D,$t,L,ot.width,ot.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,gt,tt)}else e.texImage2D(i.TEXTURE_2D,0,L,rt,gt,tt);T(b)&&b.mipmapsAutoUpdate===!0&&S(nt),pt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function O(C,b,W){if(b.image.length!==6)return;let nt=Se(C,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let dt=n.get(K);if(K.version!==dt.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let pt=de.getPrimaries(de.workingColorSpace),et=b.colorSpace===Ai?null:de.getPrimaries(b.colorSpace),tt=b.colorSpace===Ai||pt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let rt=b.isCompressedTexture||b.image[0].isCompressedTexture,gt=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Tt=0;Tt<6;Tt++)!rt&&!gt?L[Tt]=v(b.image[Tt],!0,s.maxCubemapSize):L[Tt]=gt?b.image[Tt].image:b.image[Tt],L[Tt]=_t(b,L[Tt]);let Q=L[0],at=r.convert(b.format,b.colorSpace),ht=r.convert(b.type),vt=M(b.internalFormat,at,ht,b.normalized,b.colorSpace),wt=b.isVideoTexture!==!0,$t=dt.__version===void 0||nt===!0,ot=K.dataReady,ie=y(b,Q);_e(i.TEXTURE_CUBE_MAP,b);let kt;if(b.isDepthTexture){if(vt=g(b.format===ci,b.type),$t)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Q.width,Q.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,vt,Q.width,Q.height,0,at,ht,null)}else if(rt){wt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,vt,Q.width,Q.height);for(let Tt=0;Tt<6;Tt++){kt=L[Tt].mipmaps;for(let se=0;se<kt.length;se++){let Xe=kt[se];b.format!==Kn?at!==null?wt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,0,0,Xe.width,Xe.height,at,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,vt,Xe.width,Xe.height,0,Xe.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,0,0,Xe.width,Xe.height,at,ht,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,vt,Xe.width,Xe.height,0,at,ht,Xe.data)}}}else{if(kt=b.mipmaps,wt&&$t){kt.length>0&&ie++;let Tt=Rt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,vt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(gt){wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,L[Tt].width,L[Tt].height,at,ht,L[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,vt,L[Tt].width,L[Tt].height,0,at,ht,L[Tt].data);for(let se=0;se<kt.length;se++){let zn=kt[se].image[Tt].image;wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,0,0,zn.width,zn.height,at,ht,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,vt,zn.width,zn.height,0,at,ht,zn.data)}}else{wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,ht,L[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,vt,at,ht,L[Tt]);for(let se=0;se<kt.length;se++){let Xe=kt[se];wt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,0,0,at,ht,Xe.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,vt,at,ht,Xe.image[Tt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),dt.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function j(C,b,W,nt,K,dt){let pt=r.convert(W.format,W.colorSpace),et=r.convert(W.type),tt=M(W.internalFormat,pt,et,W.normalized,W.colorSpace),rt=n.get(b),gt=n.get(W);if(gt.__renderTarget=b,!rt.__hasExternalTextures){let L=Math.max(1,b.width>>dt),Q=Math.max(1,b.height>>dt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,dt,tt,L,Q,b.depth,0,pt,et,null):e.texImage2D(K,dt,tt,L,Q,0,pt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,gt.__webglTexture,0,ee(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,gt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let nt=b.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,dt=g(b.stencilBuffer,K),pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(b),dt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let nt=b.textures;for(let K=0;K<nt.length;K++){let dt=nt[K],pt=r.convert(dt.format,dt.colorSpace),et=r.convert(dt.type),tt=M(dt.internalFormat,pt,et,dt.normalized,dt.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(b),tt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(b),tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(C,b,W){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(b.depthTexture);K.__renderTarget=b;let dt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),nt?bt(b.depthTexture,0):mt(b.depthTexture,0);let pt=K.__webglTexture,et=ee(b),tt=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,rt=b.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===si)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,tt,pt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,rt,tt,pt,0);else if(b.depthTexture.format===ci)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,tt,pt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,rt,tt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=nt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)It(b.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?It(b.__webglFramebuffer[0],C,0):It(b.__webglFramebuffer,C,0);else if(W){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),ct(b.__webglDepthbuffer[nt],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ct(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(C,b,W){let nt=n.get(C);b!==void 0&&j(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Pt(C)}function te(C){let b=C.texture,W=n.get(C),nt=n.get(b);C.addEventListener("dispose",B),I(C);let K=C.textures,dt=C.isWebGLCubeRenderTarget===!0,pt=K.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,a.memory.textures++),dt){W.__webglFramebuffer=[];for(let et=0;et<6;et++)if(b.mipmaps.length>0){W.__webglFramebuffer[et]=[];for(let tt=0;tt<b.mipmaps.length;tt++)W.__webglFramebuffer[et][tt]=i.createFramebuffer()}else W.__webglFramebuffer[et]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let et=0;et<b.mipmaps.length;et++)W.__webglFramebuffer[et]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pt)for(let et=0,tt=K.length;et<tt;et++){let rt=n.get(K[et]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let et=0;et<K.length;et++){let tt=K[et];W.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[et]);let rt=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),L=M(tt.internalFormat,rt,gt,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),Q=ee(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,W.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),_e(i.TEXTURE_CUBE_MAP,b);for(let et=0;et<6;et++)if(b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)j(W.__webglFramebuffer[et][tt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,tt);else j(W.__webglFramebuffer[et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);T(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let et=0,tt=K.length;et<tt;et++){let rt=K[et],gt=n.get(rt),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,gt.__webglTexture),_e(L,rt),j(W.__webglFramebuffer,C,rt,i.COLOR_ATTACHMENT0+et,L,0),T(rt)&&S(L)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,nt.__webglTexture),_e(et,b),b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)j(W.__webglFramebuffer[tt],C,b,i.COLOR_ATTACHMENT0,et,tt);else j(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,et,0);T(b)?S(et):b.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Pt(C)}function z(C){let b=C.textures;for(let W=0,nt=b.length;W<nt;W++){let K=b[W];if(T(K)&&K.mipmapsAutoUpdate===!0){let dt=R(C),pt=n.get(K).__webglTexture;e.bindTexture(dt,pt),S(dt),e.unbindTexture()}}}let he=[];function Yt(C){if(C.samples>0){if(ft(C)===!1){let b=C.textures,W=C.width,nt=C.height,K=i.COLOR_BUFFER_BIT,dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),et=b.length>1;if(et)for(let rt=0;rt<b.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let rt=0;rt<b.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[rt]);let gt=n.get(b[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,K,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&he.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let rt=0;rt<b.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[rt]);let gt=n.get(b[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ee(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function _t(C,b){let W=C.colorSpace,nt=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==es&&W!==Ai&&(de.getTransfer(W)===we?(nt!==Kn||K!==Cn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",W)),b}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=X,this.getTextureUnits=st,this.setTextureUnits=ut,this.setTexture2D=mt,this.setTexture2DArray=Ct,this.setTexture3D=Ft,this.setTextureCube=bt,this.rebindTextures=Bt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ft,this.dispose=N}function Zx(i,t){function e(n,s=Ai){let r,a=de.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===vc)return i.RGB;if(n===Kn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Ir||n===Pr)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===_o||n===vo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===bo||n===So||n===wo||n===To||n===Lr||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===bo)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===To)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Vo||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===Dr||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null,_=typeof XRWebGLBinding<"u",p=new qc,d={},v=e.getContextAttributes(),T=null,S=null,R=[],M=[],g=new oe,y=null,I=null,E=new ln;E.viewport=new Ce;let F=new ln;F.viewport=new Ce;let B=[E,F],A=new so,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=R[Z];return mt===void 0&&(mt=new Ds,R[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=R[Z];return mt===void 0&&(mt=new Ds,R[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=R[Z];return mt===void 0&&(mt=new Ds,R[Z]=mt),mt.getHandSpace()};function V(Z){let mt=M.indexOf(Z.inputSource);if(mt===-1)return;let Ct=R[mt];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,c||a),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<R.length;Z++){let mt=M[Z];mt!==null&&(M[Z]=null,R[Z].disconnect(mt))}D=null,N=null,p.reset();for(let Z in d)delete d[Z];if(t.setRenderTarget(T),m=null,u=null,f=null,s=null,S=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ft=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?ci:si,Ft=v.stencil?hs:Zn);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new An(u.textureWidth,u.textureHeight,{format:Kn,type:Cn,depthTexture:new Si(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new An(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Z){for(let mt=0;mt<Z.removed.length;mt++){let Ct=Z.removed[mt],Ft=M.indexOf(Ct);Ft>=0&&(M[Ft]=null,R[Ft].disconnect(Ct))}for(let mt=0;mt<Z.added.length;mt++){let Ct=Z.added[mt],Ft=M.indexOf(Ct);if(Ft===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=M.length){M.push(Ct),Ft=Xt;break}else if(M[Xt]===null){M[Xt]=Ct,Ft=Xt;break}if(Ft===-1)break}let bt=R[Ft];bt&&bt.connect(Ct)}}function H(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,Ct=Z.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),A.near=F.near=E.near=mt,A.far=F.far=E.far=Ct,(D!==A.near||N!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,N=A.far),A.layers.mask=Z.layers.mask|6,E.layers.mask=A.layers.mask&-5,F.layers.mask=A.layers.mask&-3;let Ft=Z.parent,bt=A.cameras;H(A,Ft);for(let Xt=0;Xt<bt.length;Xt++)H(bt[Xt],Ft);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,A,Ft)};function X(Z,mt,Ct){Ct===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ba*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(Z){return d[Z]};let st=null;function ut(Z,mt){if(h=mt.getViewerPose(c||a),x=mt,h!==null){let Ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let Ft=!1;Ct.length!==A.cameras.length&&(A.cameras.length=0,Ft=!0);for(let Vt=0;Vt<Ct.length;Vt++){let _e=Ct[Vt],Se=null;if(m!==null)Se=m.getViewport(_e);else{let Fe=f.getViewSubImage(u,_e);Se=Fe.viewport,Vt===0&&(t.setRenderTargetTextures(S,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(S))}let ne=B[Vt];ne===void 0&&(ne=new ln,ne.layers.enable(Vt),ne.viewport=new Ce,B[Vt]=ne),ne.matrix.fromArray(_e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(_e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Se.x,Se.y,Se.width,Se.height),Vt===0&&(A.matrix.copy(ne.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ft===!0&&A.cameras.push(ne)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Vt=f.getDepthInformation(Ct[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<Ct.length;Vt++){let _e=Ct[Vt].camera;if(_e){let Se=d[_e];Se||(Se=new vr,d[_e]=Se);let ne=f.getCameraImage(_e);Se.sourceTexture=ne}}}}for(let Ct=0;Ct<R.length;Ct++){let Ft=M[Ct],bt=R[Ct];Ft!==null&&bt!==void 0&&bt.update(Ft,mt,c||a)}st&&st(Z,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),x=null}let Dt=new vd;Dt.setAnimationLoop(ut),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}},jx=new ye,Cd=new Qt;Cd.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Rc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,T,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,v,T):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Je&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Je&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),T=v.envMap,S=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cd),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,v,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=T*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,t,e,n){let s={},r={};function a(v,T){let S=T.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,T){let S=s[v.id];S===void 0&&(x(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let R=T.program;n.updateUBOMapping(v,R);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,g=S.length;M<g;M++){let y=S[M];if(Array.isArray(y))for(let I=0,E=y.length;I<E;I++)h(y[I],M,I,R);else h(y,M,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,S,R){if(u(v,T,S,R)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let I=0;I<g.length;I++){let E=g[I],F=_(E,!0);f(E,v.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function u(v,T,S,R){let M=v.value,g=T+"_"+S;if(Array.isArray(M)){R[g]===void 0&&(R[g]=[]);let y=R[g],I=!1;for(let E=0;E<M.length;E++)m(M[E],y,E)===!0&&(I=!0);return I}return m(M,R,g)}function m(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let R=T[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function x(v){let T=v.uniforms,S=0,R=16;for(let g=0,y=T.length;g<y;g++){let I=Array.isArray(T[g])?T[g]:[T[g]];for(let E=0,F=I.length;E<F;E++){let B=I[E],A=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(T[g])||Array.isArray(B.value),N=S;for(let P=0,k=A.length;P<k;P++){let H=A[P],X=_(H,D),st=S%R,ut=st%X.boundary,Dt=st+ut;S+=ut,Dt!==0&&R-Dt<X.storage&&(S+=R-Dt),P===0&&(N=S),S+=X.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((S-N)/Float32Array.BYTES_PER_ELEMENT),B.__offset=N}}let M=S%R;return M>0&&(S+=R-M),v.__size=S,v.__cache={},this}function _(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:d}}var e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function n_(){return hi===null&&(hi=new pr(e_,16,16,zi,Jn),hi.name="DFG_LUT",hi.minFilter=dn,hi.magFilter=dn,hi.wrapS=ni,hi.wrapT=ni,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Qo=class{constructor(t={}){let{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Cn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=m,p=new Set([go,mo,po]),d=new Set([Cn,Zn,ks,hs,ho,uo]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,g=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,B=null,A=null,D=null,N=null;this._outputColorSpace=wn;let V=0,P=0,k=null,H=-1,X=null,st=new Ce,ut=new Ce,Dt=null,Z=new zt(0),mt=0,Ct=e.width,Ft=e.height,bt=1,Xt=null,Ee=null,Vt=new Ce(0,0,Ct,Ft),_e=new Ce(0,0,Ct,Ft),Se=!1,ne=new rs,Fe=new Va,ge=!1,O=!1,j=new ye,ct=new Y,It=new Ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function te(){return k===null?bt:1}let z=n;function he(w,G){return e.getContext(w,G)}let Yt,ee,ft,le,_t,Rt,C,b,W,nt,K,dt,pt,et,tt,rt,gt,L,Q,at,ht,vt,wt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){let G="webgl2";if(z=he(G,w),z===null)throw he(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(w){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Zt("WebGLRenderer: "+w.message),w}function $t(){Yt=new fg(z),Yt.init(),ht=new Zx(z,Yt),ee=new ng(z,Yt,t,ht),ft=new Yx(z,Yt),ee.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),A=z.createFramebuffer(),D=z.createFramebuffer(),N=z.createFramebuffer(),le=new gg(z),_t=new Dx,Rt=new $x(z,Yt,ft,_t,ee,ht,le),C=new dg(E),b=new mp(z),vt=new tg(z,b),W=new pg(z,b,le,vt),nt=new _g(z,W,b,vt,le),L=new xg(z,ee,Rt),tt=new ig(_t),K=new Lx(E,C,Yt,ee,vt,tt),dt=new Qx(E,_t),pt=new Ux,et=new Gx(Yt),gt=new Q0(E,C,ft,nt,x,l),rt=new qx(E,nt,ee),wt=new t_(z,le,ee,ft),Q=new eg(z,Yt,le),at=new mg(z,Yt,le),le.programs=K.programs,E.capabilities=ee,E.extensions=Yt,E.properties=_t,E.renderLists=pt,E.shadowMap=rt,E.state=ft,E.info=le}_!==Cn&&(I=new yg(_,e.width,e.height,o,s,r));let ot=new Yc(E,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(w){w===void 0||w===bt||(bt=w,this.setSize(Ct,Ft,!1))},this.getSize=function(w){return w.set(Ct,Ft)},this.setSize=function(w,G,J=!0){if(ot.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=w,Ft=G,e.width=Math.floor(w*bt),e.height=Math.floor(G*bt),J===!0&&(e.style.width=w+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(Ct*bt,Ft*bt).floor()},this.setDrawingBufferSize=function(w,G,J){Ct=w,Ft=G,bt=J,e.width=Math.floor(w*J),e.height=Math.floor(G*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(_===Cn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(st)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,G,J,q){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,G,J,q),ft.viewport(st.copy(Vt).multiplyScalar(te()).round())},this.getScissor=function(w){return w.copy(_e)},this.setScissor=function(w,G,J,q){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,G,J,q),ft.scissor(ut.copy(_e).multiplyScalar(te()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){ft.setScissorTest(Se=w)},this.setOpaqueSort=function(w){Xt=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,J=!0){let q=0;if(w){let $=!1;if(k!==null){let yt=k.texture.format;$=p.has(yt)}if($){let yt=k.texture.type,Nt=d.has(yt),Mt=gt.getClearColor(),Et=gt.getClearAlpha(),Ht=Mt.r,Jt=Mt.g,ue=Mt.b;Nt?(v[0]=Ht,v[1]=Jt,v[2]=ue,v[3]=Et,z.clearBufferuiv(z.COLOR,0,v)):(T[0]=Ht,T[1]=Jt,T[2]=ue,T[3]=Et,z.clearBufferiv(z.COLOR,0,T))}else q|=z.COLOR_BUFFER_BIT}G&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I!==null&&I.dispose(),gt.dispose(),pt.dispose(),et.dispose(),Rt.dispose(),_t.dispose(),C.dispose(),nt.dispose(),W.dispose(),vt.dispose(),wt.dispose(),K.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",bh),ot.removeEventListener("sessionend",Sh),Yi.stop()};function ie(w){w.preventDefault(),Ac("WebGLRenderer: Context Lost."),F=!0}function kt(){Ac("WebGLRenderer: Context Restored."),F=!1;let w=le.autoReset,G=rt.enabled,J=rt.autoUpdate,q=rt.needsUpdate,$=rt.type;$t(),le.autoReset=w,rt.enabled=G,rt.autoUpdate=J,rt.needsUpdate=q,rt.type=$}function Tt(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let G=w.target;G.removeEventListener("dispose",se),Xe(G)}function Xe(w){zn(w),_t.remove(w)}function zn(w){let G=_t.get(w).programs;G!==void 0&&(G.forEach(function(J){K.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,J,q,$,yt){G===null&&(G=Pt);let Nt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Mt=pf(w,G,J,q,$);ft.setMaterial(q,Nt);let Et=J.index,Ht=1;if(q.wireframe===!0){if(Et=W.getWireframeAttribute(J),Et===void 0)return;Ht=2}let Jt=J.drawRange,ue=J.attributes.position,Ot=Jt.start*Ht,ce=(Jt.start+Jt.count)*Ht;yt!==null&&(Ot=Math.max(Ot,yt.start*Ht),ce=Math.min(ce,(yt.start+yt.count)*Ht)),Et!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,Et.count)):ue!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,ue.count));let ze=ce-Ot;if(ze<0||ze===1/0)return;vt.setup($,q,Mt,J,Et);let Re,Te=Q;if(Et!==null&&(Re=b.get(Et),Te=at,Te.setIndex(Re)),$.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*te()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if($.isLine){let sn=q.linewidth;sn===void 0&&(sn=1),ft.setLineWidth(sn*te()),$.isLineSegments?Te.setMode(z.LINES):$.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else $.isPoints?Te.setMode(z.POINTS):$.isSprite&&Te.setMode(z.TRIANGLES);if($.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Te.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let sn=$._multiDrawStarts,Ut=$._multiDrawCounts,un=$._multiDrawCount,Me=Et?b.get(Et).bytesPerElement:1,$i=_t.get(q).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)$i.setValue(z,"_gl_DrawID",rn),Te.render(sn[rn]/Me,Ut[rn])}else if($.isInstancedMesh)Te.renderInstances(Ot,ze,$.count);else if(J.isInstancedBufferGeometry){let sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,sn);Te.renderInstances(Ot,ze,Ut)}else Te.render(Ot,ze)};function Mh(w,G,J,q){B!==null&&w.isNodeMaterial&&B.setObject(q,w),ge===!0&&tt.setState(w,J,!1),w.transparent===!0&&w.side===Ie&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,Js(w,G,q),w.side=Bi,w.needsUpdate=!0,Js(w,G,q),w.side=Ie):Js(w,G,q)}this.compile=function(w,G,J=null){J===null&&(J=w),B!==null&&B.renderStart(w,G,J),M=et.get(J),M.init(G),y.push(M),J.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),w!==J&&w.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),O=this.localClippingEnabled,ge=tt.init(this.clippingPlanes,O),ge===!0&&tt.setGlobalState(this.clippingPlanes,G),B!==null&&rt.render(M.state.shadowsArray,J,G);let q=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let yt=$.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let Mt=yt[Nt];Mh(Mt,J,G,$),q.add(Mt)}else Mh(yt,J,G,$),q.add(yt)}),M=y.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(w,G,J=null){let q=this.compile(w,G,J);return new Promise($=>{function yt(){if(q.forEach(function(Nt){let Et=_t.get(Nt).currentProgram;(Et===void 0||Et.isReady())&&q.delete(Nt)}),q.size===0){$(w);return}setTimeout(yt,10)}Yt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let pl=null;function df(w){pl&&pl(w)}function bh(){Yi.stop()}function Sh(){Yi.start()}let Yi=new vd;Yi.setAnimationLoop(df),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){pl=w,ot.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},ot.addEventListener("sessionstart",bh),ot.addEventListener("sessionend",Sh),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(w,G);let J=ot.enabled===!0&&ot.isPresenting===!0,q=I!==null&&(k===null||J)&&I.begin(E,k);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(G),G=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,G,k),M=et.get(w,y.length),M.init(G),M.state.textureUnits=Rt.getTextureUnits(),y.push(M),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Fe.setFromArrayCamera(G):ne.setFromProjectionMatrix(j,Fn,G.reversedDepth),O=this.localClippingEnabled,ge=tt.init(this.clippingPlanes,O),R=pt.get(w,g.length),R.init(),g.push(R),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&ml(Nt,G,-1/0,E.sortObjects)}ml(w,G,0,E.sortObjects),R.finish(),B!==null&&B.updateLights(M.state.lightsArray),E.sortObjects===!0&&R.sort(Xt,Ee),Bt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Bt&&gt.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&tt.beginShadows();let $=M.state.shadowsArray;if(rt.render($,w,G),ge===!0&&tt.endShadows(),(q&&I.hasRenderPass())===!1){let Nt=R.opaque,Mt=R.transmissive;if(M.setupLights(),G.isArrayCamera){let Et=G.cameras;if(Mt.length>0)for(let Ht=0,Jt=Et.length;Ht<Jt;Ht++){let ue=Et[Ht];Th(Nt,Mt,w,ue)}Bt&&gt.render(w);for(let Ht=0,Jt=Et.length;Ht<Jt;Ht++){let ue=Et[Ht];wh(R,w,ue,ue.viewport)}}else Mt.length>0&&Th(Nt,Mt,w,G),Bt&&gt.render(w),wh(R,w,G)}k!==null&&P===0&&(Rt.updateMultisampleRenderTarget(k),Rt.updateRenderTargetMipmap(k)),q&&I.end(E),w.isScene===!0&&w.onAfterRender(E,w,G),vt.resetDefaultState(),H=-1,X=null,y.pop(),y.length>0?(M=y[y.length-1],Rt.setTextureUnits(M.state.textureUnits),ge===!0&&tt.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,B!==null&&B.renderEnd()};function ml(w,G,J,q){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Nt=G.isArrayCamera?Fe:ne;if(!w.frustumCulled||w.intersectsFrustum(Nt)){q&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);let Mt=nt.update(w),Et=w.material;Et.visible&&R.push(w,Mt,Et,J,It.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=G.isArrayCamera?Fe:ne;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let Mt=nt.update(w),Et=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),It.copy(Mt.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(j)),Array.isArray(Et)){let Ht=Mt.groups;for(let Jt=0,ue=Ht.length;Jt<ue;Jt++){let Ot=Ht[Jt],ce=Et[Ot.materialIndex];ce&&ce.visible&&R.push(w,Mt,ce,J,It.z,Ot,G)}}else Et.visible&&R.push(w,Mt,Et,J,It.z,null,G)}}}let yt=w.children;for(let Nt=0,Mt=yt.length;Nt<Mt;Nt++)ml(yt[Nt],G,J,q)}function wh(w,G,J,q){let{opaque:$,transmissive:yt,transparent:Nt}=w;M.setupLightsView(J),ge===!0&&tt.setGlobalState(E.clippingPlanes,J),q&&ft.viewport(st.copy(q)),$.length>0&&Xr($,G,J),yt.length>0&&Xr(yt,G,J),Nt.length>0&&Xr(Nt,G,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Th(w,G,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Ot=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new An(1,1,{generateMipmaps:!0,type:Ot?Jn:Cn,minFilter:cs,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let yt=M.state.transmissionRenderTarget[q.id],Nt=q.viewport||st;yt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Et=E.getActiveCubeFace(),Ht=E.getActiveMipmapLevel();E.setRenderTarget(yt),E.getClearColor(Z),mt=E.getClearAlpha(),mt<1&&E.setClearColor(16777215,.5),E.clear(),Bt&&gt.render(J);let Jt=E.toneMapping;E.toneMapping=li;let ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),ge===!0&&tt.setGlobalState(E.clippingPlanes,q),Xr(w,J,q),Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,ze=G.length;ce<ze;ce++){let Re=G[ce],{object:Te,geometry:sn,material:Ut,group:un}=Re;if(Ut.side===Ie&&Te.layers.test(q.layers)){let Me=Ut.side;Ut.side=Je,Ut.needsUpdate=!0,Ah(Te,J,q,sn,Ut,un),Ut.side=Me,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt))}E.setRenderTarget(Mt,Et,Ht),E.setClearColor(Z,mt),ue!==void 0&&(q.viewport=ue),E.toneMapping=Jt}function Xr(w,G,J){let q=G.isScene===!0?G.overrideMaterial:null;for(let $=0,yt=w.length;$<yt;$++){let Nt=w[$],{object:Mt,geometry:Et,group:Ht}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),Mt.layers.test(J.layers)&&Ah(Mt,G,J,Et,Jt,Ht)}}function Ah(w,G,J,q,$,yt){B!==null&&$.isNodeMaterial&&B.setObject(w,$),w.onBeforeRender(E,G,J,q,$,yt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(E,G,J,q,w,yt),$.transparent===!0&&$.side===Ie&&$.forceSinglePass===!1?($.side=Je,$.needsUpdate=!0,E.renderBufferDirect(J,G,q,$,w,yt),$.side=Bi,$.needsUpdate=!0,E.renderBufferDirect(J,G,q,$,w,yt),$.side=Ie):E.renderBufferDirect(J,G,q,$,w,yt),w.onAfterRender(E,G,J,q,$,yt)}function Eh(w){let G=0;for(let J of w)J.texture!==null&&G++;return G}function Js(w,G,J){G.isScene!==!0&&(G=Pt);let q=_t.get(w),$=M.state.lights,yt=M.state.shadowsArray,Nt=$.state.version,Mt=K.getParameters(w,$.state,yt,G,J,M.state.lightProbeGridArray),Et=K.getProgramCacheKey(Mt),Ht=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let Jt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=C.get(w.envMap||q.environment,Jt),q.envMapRotation=q.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",se),Ht=new Map,q.programs=Ht,q.programVariants=new Map);let ue=Ht.get(Et);if(ue!==void 0){if(q.currentProgram===ue&&q.lightsStateVersion===Nt)return Ch(w,Mt),ue}else Mt.uniforms=K.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,J,Mt),w.onBeforeCompile(Mt,E),ue=K.acquireProgram(Mt,Et),Ht.set(Et,ue),q.uniforms=Mt.uniforms;let Ot=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),Ch(w,Mt),q.needsLights=gf(w),q.lightsStateVersion=Nt,q.needsLights&&(Ot.ambientLightColor.value=$.state.ambient,Ot.sunLights.value=$.state.sun,Ot.sunLightShadows.value=$.state.sunShadow,Ot.directionalLights.value=$.state.directional,Ot.directionalLightShadows.value=$.state.directionalShadow,Ot.spotLights.value=$.state.spot,Ot.spotLightShadows.value=$.state.spotShadow,Ot.rectAreaLights.value=$.state.rectArea,Ot.ltc_1.value=$.state.rectAreaLTC1,Ot.ltc_2.value=$.state.rectAreaLTC2,Ot.pointLights.value=$.state.point,Ot.pointLightShadows.value=$.state.pointShadow,Ot.hemisphereLights.value=$.state.hemi,Ot.sunShadowMatrix.value=$.state.sunShadowMatrix,Ot.sunShadowCascade.value=$.state.sunShadowCascade,Ot.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ot.spotLightMatrix.value=$.state.spotLightMatrix,Ot.spotLightMap.value=$.state.spotLightMap,Ot.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Eh(M.state.lightProbeGridArray),q.currentProgram=ue,q.uniformsList=null,ue}function ff(w,G,J,q,$){let yt=_t.get(w),Nt=yt.currentProgram.id+","+q+","+$,Mt=yt.programVariants.get(Nt);return Mt===void 0?(Mt=Js(w,G,J),yt.programVariants.set(Nt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=q,yt.toneMapping=$),Mt}function Rh(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=zs.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ch(w,G){let J=_t.get(w);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function pf(w,G,J,q,$){G.isScene!==!0&&(G=Pt),Rt.resetTextureUnits();let yt=G.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Mt=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:de.workingColorSpace,Et=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ht=C.get(q.envMap||Nt,Et),Jt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ue=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color,Re=li;q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Re=E.toneMapping);let Te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,sn=Te!==void 0?Te.length:0,Ut=_t.get(q),un=M.state.lights;if(ge===!0&&(O===!0||w!==X)){let Pe=w===X&&q.id===H;tt.setState(q,w,Pe)}let Me=!1,$i=!1;q.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==un.state.version||$.isBatchedMesh&&Ut.batching===!1||!$.isBatchedMesh&&Ut.batching===!0||$.isBatchedMesh&&Ut.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ut.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ut.instancing===!1||!$.isInstancedMesh&&Ut.instancing===!0||$.isSkinnedMesh&&Ut.skinning===!1||!$.isSkinnedMesh&&Ut.skinning===!0||$.isInstancedMesh&&Ut.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ut.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ut.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ut.instancingMorph===!1&&$.morphTexture!==null||Ut.envMap!==Ht||q.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==tt.numPlanes||Ut.numIntersection!==tt.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==ue||Ut.morphTargets!==Ot||Ut.morphNormals!==ce||Ut.morphColors!==ze||Ut.morphTargetsCount!==sn||Ut.numLightProbeGrids!==Eh(M.state.lightProbeGridArray)?Me=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Re)&&($i=!0):(Me=!0,Ut.__version=q.version);let rn=Ut.currentProgram;(Me===!0||$i===!0)&&(rn=$i===!0?ff(q,G,$,Mt,Re):Js(q,G,$),B&&q.isNodeMaterial&&B.onUpdateProgram(q,rn,Ut));let qr=!1,Ci=!1,Zi=!1,ve=rn.getUniforms(),tn=Ut.uniforms;if(ft.useProgram(rn.program)&&(qr=!0,Ci=!0,Zi=!0),q.id!==H&&(H=q.id,Ci=!0),qr||X!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",w.projectionMatrix),ve.setValue(z,"viewMatrix",w.matrixWorldInverse);let Ze=ve.map.cameraPosition;Ze!==void 0&&Ze.setValue(z,ct.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,Ci=!0,Zi=!0)}if(Ut.needsLights&&(un.state.sunShadowMap.length>0&&ve.setValue(z,"sunShadowMap",un.state.sunShadowMap,Rt),un.state.directionalShadowMap.length>0&&ve.setValue(z,"directionalShadowMap",un.state.directionalShadowMap,Rt),un.state.spotShadowMap.length>0&&ve.setValue(z,"spotShadowMap",un.state.spotShadowMap,Rt),un.state.pointShadowMap.length>0&&ve.setValue(z,"pointShadowMap",un.state.pointShadowMap,Rt)),$.isSkinnedMesh){ve.setOptional(z,$,"bindMatrix"),ve.setOptional(z,$,"bindMatrixInverse");let Pe=$.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ve.setValue(z,"boneTexture",Pe.boneTexture,Rt))}$.isBatchedMesh&&(ve.setOptional(z,$,"batchingTexture"),ve.setValue(z,"batchingTexture",$._matricesTexture,Rt),ve.setOptional(z,$,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",$._indirectTexture,Rt),ve.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",$._colorsTexture,Rt));let Gn=J.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&L.update($,J,rn),(Ci||Ut.receiveShadow!==$.receiveShadow)&&(Ut.receiveShadow=$.receiveShadow,ve.setValue(z,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(tn.envMapIntensity.value=G.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=n_()),Ci){if(ve.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ut.needsLights&&mf(tn,Zi),yt&&q.fog===!0&&dt.refreshFogUniforms(tn,yt),dt.refreshMaterialUniforms(tn,q,bt,Ft,M.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Pe=S,Ze=0;for(let Qn of M.state.lightProbeGridArray)Qn.texture!==null&&(Pe.textures[Ze]=Qn.texture,Pe.min[Ze]=Qn.boundingBox.min,Pe.max[Ze]=Qn.boundingBox.max,Pe.resolution[Ze]=Qn.resolution,Pe.intensity[Ze]=Qn.intensity,Ze++);for(let Qn in Pe)Pe[Qn].length=Ze;tn.probesSH.value=Pe.textures,tn.probesMin.value=Pe.min,tn.probesMax.value=Pe.max,tn.probesResolution.value=Pe.resolution,tn.probesIntensity.value=Pe.intensity}zs.upload(z,Rh(Ut),tn,Rt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zs.upload(z,Rh(Ut),tn,Rt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(z,"center",$.center),ve.setValue(z,"modelViewMatrix",$.modelViewMatrix),ve.setValue(z,"normalMatrix",$.normalMatrix),ve.setValue(z,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Pe=q.uniformsGroups;for(let Ze=0,Qn=Pe.length;Ze<Qn;Ze++){let Ph=Pe[Ze];wt.update(Ph,rn),wt.bind(Ph,rn)}}return rn}function mf(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function gf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,G,J){let q=_t.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_t.get(w.texture).__webglTexture=G,_t.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let J=_t.get(w);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,J=0){k=w,V=G,P=J;let q=null,$=!1,yt=!1;if(w){let Mt=_t.get(w);if(Mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),st.copy(w.viewport),ut.copy(w.scissor),Dt=w.scissorTest,ft.viewport(st),ft.scissor(ut),ft.setScissorTest(Dt),H=-1;return}else if(Mt.__webglFramebuffer===void 0)Rt.setupRenderTarget(w);else if(Mt.__hasExternalTextures)Rt.rebindTextures(w,_t.get(w.texture).__webglTexture,_t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Jt=w.depthTexture;if(Mt.__boundDepthTexture!==Jt){if(Jt!==null&&_t.has(Jt)&&(w.width!==Jt.image.width||w.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let Ht=_t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?q=Ht[G][J]:q=Ht[G],$=!0):w.samples>0&&Rt.useMultisampledRTT(w)===!1?q=_t.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[J]:q=Ht,st.copy(w.viewport),ut.copy(w.scissor),Dt=w.scissorTest}else st.copy(Vt).multiplyScalar(bt).round(),ut.copy(_e).multiplyScalar(bt).round(),Dt=Se;if(J!==0&&(q=A),ft.bindFramebuffer(z.FRAMEBUFFER,q)&&ft.drawBuffers(w,q),ft.viewport(st),ft.scissor(ut),ft.setScissorTest(Dt),$){let Mt=_t.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Mt.__webglTexture,J)}else if(yt){let Mt=G;for(let Et=0;Et<w.textures.length;Et++){let Ht=_t.get(w.textures[Et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,J,Mt)}}else if(w!==null&&J!==0){let Mt=_t.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,J)}H=-1};function Ih(w){let G=_t.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=ee.textureFormatReadable(w.format),G.__typeReadable=ee.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,J,q,$,yt,Nt,Mt=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Et);try{let Jt=w.textures[Mt],ue=Jt.format,Ot=Jt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let ce=Ih(Jt);if(ce.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-q&&J>=0&&J<=w.height-$&&z.readPixels(G,J,q,$,ht.convert(ue),ht.convert(Ot),yt)}finally{ft.bindFramebuffer(z.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,G,J,q,$,yt,Nt,Mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(G>=0&&G<=w.width-q&&J>=0&&J<=w.height-$){let Ht=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Et);let Jt=w.textures[Mt],ue=Jt.format,Ot=Jt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let ce=Ih(Jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.bufferData(z.PIXEL_PACK_BUFFER,yt.byteLength,z.STREAM_READ),z.readPixels(G,J,q,$,ht.convert(ue),ht.convert(Ot),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(z.READ_FRAMEBUFFER,Ht);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await qu(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,yt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ze),z.deleteSync(Re),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,J=0){let q=Math.pow(2,-J),$=Math.floor(w.image.width*q),yt=Math.floor(w.image.height*q),Nt=G!==null?G.x:0,Mt=G!==null?G.y:0;Rt.setTexture2D(w,0),ft.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Nt,Mt,$,yt),ft.unbindTexture()},this.copyTextureToTexture=function(w,G,J=null,q=null,$=0,yt=0){let Nt,Mt,Et,Ht,Jt,ue,Ot,ce,ze,Re=w.isCompressedTexture?w.mipmaps[yt]:w.image;if(J!==null)Nt=J.max.x-J.min.x,Mt=J.max.y-J.min.y,Et=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,Jt=J.min.y,ue=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-$);Nt=Math.floor(w.width*ve),Mt=Math.floor(w.height*ve),w.isDataArrayTexture?Et=Re.depth:w.isData3DTexture?Et=Math.floor(Re.depth*ve):Et=1,Ht=0,Jt=0,ue=0}q!==null?(Ot=q.x,ce=q.y,ze=q.z):(Ot=0,ce=0,ze=0);let Te=ht.convert(G.format),sn=ht.convert(G.type),Ut;G.isData3DTexture?(Rt.setTexture3D(G,0),Ut=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Rt.setTexture2DArray(G,0),Ut=z.TEXTURE_2D_ARRAY):(Rt.setTexture2D(G,0),Ut=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let un=ft.getParameter(z.UNPACK_ROW_LENGTH),Me=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),$i=ft.getParameter(z.UNPACK_SKIP_PIXELS),rn=ft.getParameter(z.UNPACK_SKIP_ROWS),qr=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),ft.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,ue);let Ci=w.isDataArrayTexture||w.isData3DTexture,Zi=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let ve=_t.get(w),tn=_t.get(G),Gn=_t.get(ve.__renderTarget),Pe=_t.get(tn.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ze=0;Ze<Et;Ze++)Ci&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.get(w).__webglTexture,$,ue+Ze),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.get(G).__webglTexture,yt,ze+Ze)),z.blitFramebuffer(Ht,Jt,Ht+Nt,Jt+Mt,Ot,ce,Ot+Nt,ce+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||_t.has(w)){let ve=_t.get(w),tn=_t.get(G);ft.bindFramebuffer(z.READ_FRAMEBUFFER,D),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let Gn=0;Gn<Et;Gn++)Ci?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.__webglTexture,$,ue+Gn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,$),Zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,yt,ze+Gn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,yt),$!==0?z.blitFramebuffer(Ht,Jt,Ht+Nt,Jt+Mt,Ot,ce,Ot+Nt,ce+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):Zi?z.copyTexSubImage3D(Ut,yt,Ot,ce,ze+Gn,Ht,Jt,Nt,Mt):z.copyTexSubImage2D(Ut,yt,Ot,ce,Ht,Jt,Nt,Mt);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ut,yt,Ot,ce,ze,Nt,Mt,Et,Te,sn,Re.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,yt,Ot,ce,ze,Re.width,Re.height,Et,Te,Re.data):z.texSubImage3D(Ut,yt,Ot,ce,ze,Nt,Mt,Et,Te,sn,Re):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,yt,Ot,ce,Nt,Mt,Te,sn,Re.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,yt,Ot,ce,Re.width,Re.height,Te,Re.data):z.texSubImage2D(z.TEXTURE_2D,yt,Ot,ce,Nt,Mt,Te,sn,Re);ft.pixelStorei(z.UNPACK_ROW_LENGTH,un),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,$i),ft.pixelStorei(z.UNPACK_SKIP_ROWS,rn),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,qr),yt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Ut),ft.unbindTexture()},this.initRenderTarget=function(w){_t.get(w).__webglFramebuffer===void 0&&Rt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Rt.setTextureCube(w,0):w.isData3DTexture?Rt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Rt.setTexture2DArray(w,0):Rt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){V=0,P=0,k=null,ft.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Ld=new Float64Array(1),Id=new Int32Array(Ld.buffer);function Dd(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),f=0;for(let M of n){let g=M.itemSize;for(let y=0;y<r;y++)for(let I=0;I<g;I++){let E=Math.trunc(M.getComponent(y,I)*l+c)+0;h[y*s+f+I]=E===E?E:.5}f+=g}let u=1;for(;u<r*2;)u<<=1;let m=u-1,x=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),d=new Uint32Array(a),v=0;for(let M=0;M<a;M++){let g=e?e.getX(M):M,y=_[g];if(y===4294967295){let I=g*s,E=-2128831035;for(let B=0;B<s;B++)Ld[0]=h[I+B],E^=Id[0]^Id[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let F=E&m;for(;;){let B=x[F];if(B===4294967295){p[v]=g,y=v++,x[F]=g;break}let A=B*s,D=!0;for(let N=0;N<s;N++)if(h[A+N]!==h[I+N]){D=!1;break}if(D){y=_[B];break}F=F+1&m}_[g]=y}d[M]=y}let T=p.subarray(0,v),S=new Map,R=i.clone();for(let M in i.attributes)R.setAttribute(M,Pd(i.attributes[M],T,S));for(let M in i.morphAttributes)R.morphAttributes[M]=i.morphAttributes[M].map(g=>Pd(g,T,S));return R.setIndex(v>65535?new is(d.buffer,1):new ns(d,1)),R}function Pd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var xe=["#e8442e","#ff8a3d","#f7c531","#b6d94c","#2fa866","#19b5b0","#3a8fe0","#2b4aa0","#7b4fd0","#e0559b","#f6efe0","#9aa4ad","#3b4350","#17181d"],Hs=["#ffd9bd","#f2bd94","#d99a6c","#b57548","#85502f","#553220"],Br=["#1d1815","#4a2f1f","#8a5a2f","#d9a441","#c4512a","#b9b9be","#e0559b","#3a8fe0"],Nd=["Plain","Band","Hoops","Halves","Sash","Checks"],Ud=["Full face","Trail","Skate"],Fd=["None","Short","Ponytail","Long","Plaits","Curly"],Od={body:0,skin:1,hair:1,hairC:1,helmet:0,hel:0,hel2:10,pat:1,jer:0,jer2:10,legs:0,leg:12,glove:13,frame:0,trim:2,name:"RIDER",num:7},Jc=(i,t)=>{let e=r=>Math.floor(i()*r),n=e(xe.length-2),s=(n+3+e(8))%xe.length;return Object.assign({body:e(2),skin:e(6),hair:e(6),hairC:e(i()<.8?6:8),helmet:e(3),hel:i()<.6?n:e(14),hel2:s,pat:e(6),jer:n,jer2:s,legs:e(2),leg:i()<.6?12+e(2):e(14),glove:i()<.5?13:s,frame:i()<.5?n:e(14),trim:s,name:"RIDER",num:1+e(98)},t)},i_=["Dot","Fern","Priya","Isla","Kestrel","Lena","Colette","Nova","Valentina","Jinx"],s_=i=>[...i].reduce((t,e)=>t*33+e.charCodeAt(0)>>>0,5381),Zc=i=>[1,3,5].map(t=>parseInt(i.substr(t,2),16)),r_=(i,t)=>Math.hypot(...Zc(i).map((e,n)=>e-Zc(t)[n])),nl=i=>{let t=Zc(i);return t[0]*.3+t[1]*.59+t[2]*.11};function Kc(i,t){let e=[xe[t.jer]];return i.map(n=>{let s=s_(n),r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),a=Jc(r,{name:n.toUpperCase().slice(0,10)});a.body=i_.includes(n)?1:0,a.body&&a.hair<2&&(a.hair=2+Math.floor(r()*3)),!a.body&&a.hair>1&&r()<.7&&(a.hair=1),n==="Old Pete"&&(a.hair=1,a.hairC=5),n==="The Ghost"&&Object.assign(a,{jer:10,jer2:11,pat:0,hel:10,hel2:11,helmet:0,leg:10,frame:10,trim:11,glove:10,skin:0});for(let o=0;o<14&&e.some(l=>r_(l,xe[a.jer])<95);o++)a.jer=(a.jer+5)%13;return a.jer2===a.jer&&(a.jer2=(a.jer+4)%14),e.push(xe[a.jer]),a})}var Ws=i=>new zt(i).convertLinearToSRGB(),lt=(i,t,e)=>new Y(i,t,e),th=lt(0,1,0),Ei={sky2:{value:new zt},fogR:{value:new oe(190,540)},fogK:{value:1}};function qs(i){return new Ne({uniforms:Object.assign({c:{value:Ws(i)}},Ei),vertexShader:`varying vec3 n; varying vec3 k; varying float dd; void main(){ mat4 m=modelMatrix; k=vec3(1.);
  #ifdef USE_INSTANCING
  m=m*instanceMatrix;
  #endif
  #ifdef USE_INSTANCING_COLOR
  k=instanceColor;
  #endif
  n=normalize(mat3(m)*normal); vec4 q=viewMatrix*m*vec4(position,1.); dd=length(q.xyz); gl_Position=projectionMatrix*q; }`,fragmentShader:"uniform vec3 c,sky2; uniform vec2 fogR; uniform float fogK; varying float dd; varying vec3 n; varying vec3 k; void main(){ float d=dot(normalize(n),normalize(vec3(-.55,.75,.05))); gl_FragColor=vec4(mix(c*k*mix(.66,1.,smoothstep(.0,.05,d)),sky2,smoothstep(fogR.x,fogR.y,dd)*.93*fogK),1.); }"})}var ae={bike:0,rw:1,front:2,fw:3,crank:4,pelvis:5,torso:6,head:7,hair:8,uaL:9,uaR:10,faL:11,faR:12,haL:13,haR:14,thL:15,thR:16,shL:17,shR:18,foL:19,foR:20,peL:21,peR:22},Hd=23,St={jersey:0,sleeve:1,legs:2,shin:3,sock:4,helmet:5,skin:6,hair:7,glove:8,shoe:9,frame:10,trim:11,dark:12,metal:13,lens:14,decal:15,pad:16,white:17,mouth:18,nose:19},Wd=20,eh=class{constructor(){this.p=[],this.n=[],this.u=[],this.b=[],this.c=[]}add(t,e,n,s){t=t.index?t.toNonIndexed():t,s&&t.applyMatrix4(s),t.attributes.normal||t.computeVertexNormals();let r=t.attributes,a=r.position.count;for(let o=0;o<a;o++)this.p.push(r.position.getX(o),r.position.getY(o),r.position.getZ(o)),this.n.push(r.normal.getX(o),r.normal.getY(o),r.normal.getZ(o)),this.u.push(r.uv?r.uv.getX(o):0,r.uv?r.uv.getY(o):0),this.b.push(e),this.c.push(n);return this}done(){let t=new pe,e=(n,s,r)=>t.setAttribute(n,new qt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("bone",this.b,1),e("slot",this.c,1),t}};function mn(i,t,e){let n=[],s=[],r=i.length;t=t||14,e=e||1;let a=c=>Math.sign(c)*Math.pow(Math.abs(c),e);for(let[c,h,f,u]of i)for(let m=0;m<t;m++){let x=m/t*Math.PI*2;n.push(a(Math.sin(x))*h,c,a(Math.cos(x))*f+(u||0))}for(let c=0;c<r-1;c++)for(let h=0;h<t;h++){let f=c*t+h,u=c*t+(h+1)%t;s.push(f,u,f+t,u,u+t,f+t)}let o=(c,h)=>{let f=n.length/3,u=i[c];n.push(0,u[0],u[3]||0);for(let m=0;m<t;m++){let x=c*t+m,_=c*t+(m+1)%t;h?s.push(f,x,_):s.push(f,_,x)}};o(0,!1),o(r-1,!0);let l=new pe;return l.setAttribute("position",new qt(n,3)),l.setIndex(s),l.computeVertexNormals(),l}var Be=(i,t,e,n,s,r,a,o,l)=>new ye().compose(lt(i||0,t||0,e||0),new Tn().setFromEuler(new ai(n||0,s||0,r||0)),lt(a||1,o||a||1,l||a||1)),Ue=(i,t,e,n,s)=>{let r=t.clone().sub(i),a=new _n(n??e,e,r.length(),s||9);return a.applyQuaternion(new Tn().setFromUnitVectors(th,r.clone().normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2),a},In=(i,t,e,n,s,r)=>{let a=new wi(1,14,10);return a.applyMatrix4(Be(i,t,e,0,0,0,n,n*(s||1),n*(r||1))),a},Gi=(i,t,e,n,s,r,a,o,l)=>{let c=new pn(i,t,e);return c.applyMatrix4(Be(n,s,r,a,o,l)),c},di=.37,Xs=lt(0,.36,-.02),Bd=lt(0,di,-.56),kd=lt(0,di,.68),jc=lt(0,.72,.475),Pn=lt(0,.88,.415),a_=lt(0,.9,-.3),zd=.36;function Gd(i,t,e){let n=new On(di-.055,.058,9,44);{let a=n.attributes.position;for(let o=0;o<=9;o++)for(let l=0;l<=44;l++){let c=o*45+l,h=o/9*Math.PI*2,f=Math.cos(h);if(f>.1){let u=1+((l+(Math.abs(Math.sin(h))>.45?1:0))%2?.045:-.005)*f,m=a.getX(c),x=a.getY(c);a.setXY(c,m*u,x*u)}}}n.computeVertexNormals(),n.rotateY(Math.PI/2),i.add(n,t,St.dark);let s=new On(di-.118,.019,6,30);s.rotateY(Math.PI/2),i.add(s,t,St.trim),i.add(Ue(lt(-.06,0,0),lt(.06,0,0),.032),t,St.trim);for(let a=0;a<14;a++){let o=a/14*Math.PI*2,l=a&1?1:-1,c=o+l*.35;i.add(Ue(lt(l*.04,Math.cos(o)*.03,Math.sin(o)*.03),lt(0,Math.cos(c)*(di-.12),Math.sin(c)*(di-.12)),.0045,.0045,4),t,St.metal)}let r=new _n(.085,.085,.008,18);r.rotateZ(Math.PI/2),r.translate(-.072,0,0),i.add(r,t,St.metal)}var Qc=new Map;function o_(i){let t=[i.body,i.helmet,i.hair].join();if(Qc.has(t))return Qc.get(t);let e=new eh,n=i.body===1,s=[[-1,"L"],[1,"R"]],r=(d,v,T,S)=>e.add(Ue(d,v,T,S),0,St.frame);r(Xs,jc,.05,.042),r(lt(0,.79,-.21),Pn,.036,.04),r(Xs,lt(0,.82,-.225),.036,.032),e.add(In(0,.36,-.02,.062),0,St.frame),e.add(Ue(lt(0,.565,.13),lt(0,.7,.29),.034,.034),0,St.metal),e.add(Ue(lt(0,.7,.29),lt(0,.725,.32),.022,.018),0,St.trim);for(let[d]of s)e.add(Ue(lt(d*.045,.4,-.05),lt(d*.085,di,-.56),.024,.018),0,St.trim),e.add(Ue(lt(d*.035,.66,-.17),lt(d*.085,di+.02,-.55),.017,.015),0,St.trim);e.add(Ue(lt(0,.44,.02),lt(0,.66,-.14),.02),0,St.metal);for(let d=0;d<6;d++){let v=new On(.034,.009,5,10);v.rotateX(Math.PI/2+.62),v.translate(0,.5+d*.024,-.024-d*.0175),e.add(v,0,St.trim)}e.add(Ue(lt(0,.8,-.22),a_,.018),0,St.dark);{let d=mn([[-.17,.07,.022,.006],[-.1,.066,.028],[.02,.036,.024],[.13,.022,.018,-.006]],10);d.rotateX(Math.PI/2),e.add(d,0,St.dark,Be(0,.925,-.31,.06))}{let d=Gi(.12,.012,.3,0,.77,-.72,.32);e.add(d,0,St.dark)}Gd(e,ae.rw),Gd(e,ae.fw);let a=d=>d.clone().sub(Pn);for(let[d]of s)e.add(Ue(a(lt(d*.088,.74,.47)),a(lt(d*.088,.5,.585)),.026),ae.front,St.trim),e.add(Ue(a(lt(d*.088,.54,.565)),a(lt(d*.088,di,.68)),.034,.03),ae.front,St.dark),e.add(Ue(a(lt(d*.03,1.02,.38)),a(lt(d*.22,1.06,.36)),.016),ae.front,St.dark),e.add(Ue(a(lt(d*.21,1.058,.36)),a(lt(d*.41,1.05,.33)),.015),ae.front,St.dark),e.add(Ue(a(lt(d*.3,1.053,.347)),a(lt(d*.425,1.05,.328)),.022),ae.front,St.trim),e.add(Ue(a(lt(d*.27,1.04,.37)),a(lt(d*.36,1.02,.43)),.008),ae.front,St.metal);e.add(Gi(.21,.05,.07,0,jc.y-Pn.y+.03,jc.z-Pn.z+.005),ae.front,St.trim),e.add(Ue(lt(0,-.1,.03),lt(0,.16,-.03),.032),ae.front,St.dark),e.add(Gi(.075,.05,.09,0,.145,-.01),ae.front,St.trim);{let d=Gi(.1,.012,.36,0,.75-Pn.y,.7-Pn.z,-.12);e.add(d,ae.front,St.trim)}{let d=new $n(.2,.18,1,1),v=d.attributes.uv;for(let T=0;T<4;T++)v.setX(T,.5+v.getX(T)*.5);e.add(d,ae.front,St.decal,Be(0,.1,.075,-.25)),e.add(Gi(.205,.185,.008,0,.1,.07,-.25),ae.front,St.white)}{let d=new On(.072,.012,5,20);d.rotateY(Math.PI/2),d.translate(.062,0,0),e.add(d,ae.crank,St.metal);let v=new _n(.068,.068,.006,6);v.rotateZ(Math.PI/2),v.translate(.062,0,0),e.add(v,ae.crank,St.trim),e.add(Ue(lt(-.09,0,0),lt(.09,0,0),.02),ae.crank,St.metal),e.add(Ue(lt(.09,0,0),lt(.09,0,.165),.017,.013),ae.crank,St.dark),e.add(Ue(lt(-.09,0,0),lt(-.09,0,-.165),.017,.013),ae.crank,St.dark)}for(let[d,v]of s)e.add(Gi(.1,.022,.1,0,0,0),ae["pe"+v],St.trim);let o=n?.86:1;e.add(mn(n?[[-.02,.15,.115],[.05,.172,.125,.004],[.13,.148,.108],[.22,.142,.104,.004],[.32,.162,.128,.022],[.4,.176,.112,.012],[.46,.15,.088],[.505,.07,.066]]:[[-.02,.15,.112],[.05,.166,.12],[.14,.163,.115],[.24,.178,.122,.004],[.34,.202,.132,.008],[.41,.212,.12,.004],[.465,.175,.094],[.51,.08,.072]],18,.86),ae.torso,St.jersey);{let d=new On(.07,.014,6,16);d.rotateX(Math.PI/2),e.add(d,ae.torso,St.sleeve,Be(0,.51,0,0,0,0,1,1,.95))}e.add(Ue(lt(0,.47,0),lt(0,.62,.015),.053,.05),ae.torso,St.skin);{let v=[],T=[],S=[],R=n?.125:.15;for(let g=0;g<=6;g++)for(let y=0;y<=8;y++){let I=(y/8-.5)*2,E=.13+g/6*.27,F=n?[.15,.143,.142,.15,.164,.172,.176][g]:[.164,.168,.177,.188,.199,.207,.21][g],B=n?[.108,.104,.104,.112,.12,.112,.1][g]:[.115,.117,.121,.124,.125,.12,.113][g],A=I*R,D=Math.pow(Math.max(0,1-Math.pow(Math.abs(A)/F,2/.86)),.43)*B;if(v.push(-A,E,-D-.006),T.push(y/8*.5,g/6),y<8&&g<6){let N=g*9+y;S.push(N,N+1,N+8+1,N+1,N+8+2,N+8+1)}}let M=new pe;M.setAttribute("position",new qt(v,3)),M.setAttribute("uv",new qt(T,2)),M.setIndex(S),M.computeVertexNormals(),e.add(M,ae.torso,St.decal)}e.add(mn([[-.13,.12,.1,-.01],[-.06,n?.176:.162,.135,-.018],[.02,n?.178:.168,.135,-.012],[.09,n?.158:.163,.118]],16,.9),ae.pelvis,St.legs);{let d=new On(1,.09,5,20);d.rotateX(Math.PI/2),e.add(d,ae.pelvis,St.pad,Be(0,.078,0,0,0,0,n?.158:.163,.13,.12))}for(let[d,v]of s){e.add(mn([[-.03,.05*o,.055*o],[0,.07*o,.07*o],[.2,.066*o,.066*o],[.7,.056*o,.056*o],[1,.05*o,.05*o],[1.03,.036*o,.036*o]],12),ae["ua"+v],St.sleeve),e.add(mn([[-.04,.034*o,.036*o],[0,.051*o,.052*o],[.25,.053*o,.05*o],[.8,.038*o,.036*o],[.97,.037*o,.035*o]],12),ae["fa"+v],St.sleeve),e.add(mn([[.9,.033*o,.03*o],[1.05,.031*o,.028*o]],10),ae["fa"+v],St.skin),e.add(In(0,.005,.01,.043*(n?.92:1),.85,1.25),ae["ha"+v],St.glove);for(let S=0;S<4;S++)e.add(Ue(lt((S-1.5)*.02,.018,.04),lt((S-1.5)*.02,-.014,.062),.011,.01,6),ae["ha"+v],St.glove);e.add(Ue(lt(-d*.035,0,0),lt(-d*.045,-.02,.035),.012,.01,6),ae["ha"+v],St.glove);let T=n?.96:1;e.add(mn([[-.06,.07*T,.075*T],[.04,.098*T,.1*T],[.3,.094*T,.096*T],[.65,.078*T,.08*T],[.92,.066*T,.068*T],[1.03,.05*T,.055*T]],14),ae["th"+v],St.legs),e.add(mn([[-.05,.046*T,.05*T],[0,.062*T,.066*T],[.2,.064*T,.068*T,-.012],[.45,.056*T,.06*T,-.012],[.68,.045*T,.046*T,-.003],[.72,.043*T,.044*T]],14),ae["sh"+v],St.shin),e.add(mn([[.66,.047*T,.049*T],[.72,.046*T,.047*T],[.92,.04*T,.042*T],[1,.042*T,.045*T]],12),ae["sh"+v],St.sock),e.add(In(0,.03,.042*T,.056*T,1.5,.75),ae["sh"+v],St.pad);{let S=mn([[-.1,.034,.028,.004],[-.06,.044,.042,.012],[.02,.046,.04,.004],[.1,.05,.029,-.008],[.165,.04,.02,-.014],[.185,.02,.012,-.017]],12);S.rotateX(Math.PI/2),S.scale(1,-1,1);{let R=S.index.array;for(let M=0;M<R.length;M+=3){let g=R[M];R[M]=R[M+1],R[M+1]=g}S.computeVertexNormals()}e.add(S,ae["fo"+v],St.shoe),e.add(Gi(.088,.016,.265,0,-.033,.04),ae["fo"+v],St.white)}}let l=ae.head;e.add(mn([[-.055,.045,.05,.035],[-.03,.07,.078,.022],[.02,.086,.098,.012],[.08,.093,.108,.004],[.14,.088,.104,-.002],[.19,.06,.075]],16),l,St.skin);{let d=Ue(lt(0,.062,.1),lt(0,.026,.122),.007,.0145,10);e.add(d,l,St.nose),e.add(In(0,.025,.114,.0145,.75,1),l,St.nose)}let c=(d,v,T,S,R)=>{let M=new wi(1,22,14,0,Math.PI*2,0,Math.PI*.62),g=M.attributes.position;for(let y=0;y<g.count;y++){let I=g.getX(y),E=g.getY(y),F=g.getZ(y);F>.2&&E<R&&(E=Gt(E,R,be(.2,.6,F))),F<-.2&&E<-.1&&(E*=1.25),g.setXYZ(y,I*d,T+E*S,F*v)}return M.computeVertexNormals(),M},h=(d,v,T,S)=>{let R=new pn(.22,.013,d,10,1,5),M=R.attributes.position;for(let g=0;g<M.count;g++){let y=M.getX(g),I=M.getZ(g)/d+.5;M.setX(g,y*(1-I*.28)),M.setY(g,M.getY(g)-y*y*3.2*(1-I*.35))}return R.computeVertexNormals(),e.add(R,l,St.helmet,Be(0,v,T,S))},f=(d,v,T,S,R,M,g)=>{let I=[],E=[];for(let B=0;B<4;B++)for(let A=0;A<=14;A++){let D=(A/14-.5)*2*R,N=B<2?0:-.014,V=T+(B===0||B===3?-S:S)*(1-Math.pow(Math.abs(A/14-.5)*2,4)*.45)*(Math.abs(D)<.16&&(B===0||B===3)?.62:1);I.push(Math.sin(D)*(d+N),V,Math.cos(D)*(v+N)+(g||0))}for(let B=0;B<4;B++)for(let A=0;A<14;A++){let D=B*15+A,N=(B+1)%4*15+A;E.push(D,D+1,N,D+1,N+1,N)}let F=new pe;return F.setAttribute("position",new qt(I,3)),F.setIndex(E),F.computeVertexNormals(),e.add(F,l,M)};if(i.helmet===0){e.add(c(.134,.158,.085,.138,.2),l,St.helmet),e.add(mn([[-.075,.075,.075,-.005],[-.05,.112,.115,-.008],[0,.13,.135,-.014],[.06,.133,.14,-.012]],20),l,St.helmet,Be(0,0,-.022,0,0,0,1,1,.9));{let d=new On(.125,.034,9,22,Math.PI),v=d.attributes.position;d.rotateX(-Math.PI/2);for(let S=0;S<v.count;S++){let R=v.getZ(S);v.setZ(S,-R*1.24),v.setY(S,v.getY(S)*1.15+R*.05)}d.computeVertexNormals();let T=d.index.array;for(let S=0;S<T.length;S+=3){let R=T[S];T[S]=T[S+1],T[S+1]=R}d.computeVertexNormals(),e.add(d,l,St.helmet,Be(0,-.03,.02))}for(let d of[-.035,0,.035])e.add(Gi(.012,.034,.012,d,-.03,.205),l,St.dark);f(.121,.146,.062,.047,1.1,St.dark),f(.126,.153,.062,.034,.92,St.lens),e.add(In(0,.02,.118,.022,1.1,1.2),l,St.dark),h(.17,.176,.17,-.3),f(.1365,-.1605,.07,.014,1.25,St.dark,0)}else{let d=i.helmet===2;if(e.add(c(d?.132:.126,d?.15:.16,.1,d?.13:.122,d?.05:.16),l,St.helmet),d)for(let v of[-.05,.05])for(let T of[-.05,.03])e.add(In(v,.212,T,.013,.6,1),l,St.dark);else{for(let v of[-.052,0,.052])for(let[T,S]of[[.07,.198],[-.03,.217],[-.115,.17]])e.add(In(v,S-Math.abs(v)*.33,T,.011,.9,3.1),l,St.dark);h(.105,.158,.175,-.12)}f(.094,.122,.07,.024,.98,St.lens),f(.098,.108,.072,.006,1.6,St.dark);for(let v of[-1,1])e.add(Ue(lt(v*.106,.075,0),lt(v*.03,-.058,.055),.007,.007,6),l,St.dark),e.add(In(v*.093,.045,-.006,.017,1.5,1),l,St.skin);{let v=new On(.036,.0042,5,14,1.7),T=v.attributes.position;v.rotateZ(-Math.PI/2-.85);for(let S=0;S<T.count;S++)T.setZ(S,T.getZ(S)-T.getX(S)*T.getX(S)*7);v.computeVertexNormals(),e.add(v,l,St.mouth,Be(0,.028,.121,.1))}}let u=.03,m=-.098,x=ae.hair,_=i.hair;if(_){if(e.add(mn([[-.03,.05,.03,-.075],[0,.082,.055,-.066],[.05,.094,.07,-.056]],14),l,St.hair),_===1)for(let d of[-.06,-.02,.02,.06])e.add(In(d,-.012,-.112+Math.abs(d)*.35,.028,1,.8),l,St.hair);if(_===2&&(e.add(In(0,0,0,.028),x,St.trim),e.add(mn([[-.37,.004,.004],[-.3,.02,.017,-.012],[-.17,.042,.034,-.012],[-.06,.036,.03],[0,.02,.02]],12),x,St.hair)),_===3&&e.add(mn([[-.3,.05,.012],[-.25,.085,.022,-.006],[-.12,.092,.032,-.006],[.02,.08,.04,.012]],14),x,St.hair),_===4)for(let d of[-1,1]){for(let v=0;v<7;v++)e.add(In(d*(.055+v*.005),-.02-v*.043,.008,.03-v*.0018,.95,.9),x,St.hair);e.add(In(d*.09,-.325,.008,.017),x,St.trim)}if(_===5)for(let d=0;d<15;d++){let v=(d%5-2)*.52,T=.02-Math.floor(d/5)*.05;e.add(In(Math.sin(v)*.105,T,-Math.cos(v)*.115,.038+d%3*.004),l,St.hair)}}let p=Dd(e.done(),1e-4);return p.userData.nape=lt(0,u,m),p.boundingSphere=new Yn(lt(0,1,0),3),Qc.set(t,p),p}var Vd=`attribute float bone,slot; uniform mat4 bones[${Hd}]; uniform float line; varying vec3 n,o,w; varying float sl,dd; varying vec2 uvv; void main(){ mat4 m=modelMatrix*bones[int(bone+.5)]; o=position; sl=slot; uvv=uv; n=normalize(mat3(m)*normal); vec4 q=m*vec4(position,1.); w=q.xyz; vec4 v=viewMatrix*q; dd=length(v.xyz); if(line>0.) { v.xyz+=normalize(mat3(viewMatrix)*n)*line*clamp(-v.z*.16,.55,3.2); if(slot>14.5&&slot<15.5||slot>17.5) v.z-=.05; } gl_Position=projectionMatrix*v; }`,l_=`precision highp float; uniform vec3 pal[${Wd}]; uniform vec3 jerB,helB,mudC; uniform float pat,mud,fade; uniform sampler2D tex; varying vec3 n,o,w; varying float sl,dd; varying vec2 uvv; uniform vec3 sky2; uniform vec2 fogR; uniform float fogK;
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
    gl_FragColor=vec4(c,1.); }`,kr=class i{constructor(){let t=this.u={...Ei,bones:{value:Array.from({length:Hd},()=>new ye)},pal:{value:Array.from({length:Wd},()=>new zt)},jerB:{value:new zt},helB:{value:new zt},mudC:{value:Ws("#6b4326")},pat:{value:0},mud:{value:0},tex:{value:null},line:{value:0},fade:{value:1}};this.mat=new Ne({uniforms:t,vertexShader:Vd,fragmentShader:l_,side:Ie}),this.out=new Ne({uniforms:Object.assign({},t,{line:{value:.0125},ink:{value:new zt}}),vertexShader:Vd,fragmentShader:"uniform vec3 ink,sky2; uniform vec2 fogR; uniform float fade,fogK; varying float dd; void main(){ if(fade<.99){ vec2 g=floor(mod(gl_FragCoord.xy,4.)); float b=mod(g.x*2.+g.y*3.+floor(g.y*.5)*g.x,4.)*.25+mod(g.x+g.y*2.,4.)*.0625+.03; if(b>fade) discard; } vec3 c=ink; c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dd)*.93*fogK); gl_FragColor=vec4(c,1.); }",side:Je}),this.g=new cn,this.a=new Ae(new pe,this.mat),this.b=new Ae(this.a.geometry,this.out),this.a.frustumCulled=this.b.frustumCulled=!1,this.g.add(this.a,this.b),this.g.scale.setScalar(1.32),this.up=lt(0,1,0),this.q=0,this.dab=0,this.hs=.6,this.hv=0,this.cv=document.createElement("canvas"),this.cv.width=256,this.cv.height=128,t.tex.value=new xr(this.cv),t.tex.value.anisotropy=4}dress(t,e){let n=[t.body,t.helmet,t.hair].join();this.key!==n&&(this.key=n,this.a.geometry=this.b.geometry=o_(t));let s=this.u.pal.value,r=(m,x)=>s[m].copy(Ws(x)),a=t.legs===1;r(0,xe[t.jer]),r(1,xe[t.jer]),r(2,xe[t.leg]),r(3,a?Hs[t.skin]:xe[t.leg]),r(4,a?xe[t.jer2]:xe[t.leg]),r(5,xe[t.hel]),r(6,Hs[t.skin]),r(7,Br[t.hairC]),r(8,xe[t.glove]),r(9,xe[t.glove]),r(10,xe[t.frame]),r(11,xe[t.trim]),r(12,"#22242b"),r(13,"#b9c1c8"),r(14,"#2a2f45"),r(16,"#2b2e37"),r(17,"#f4efe2"),r(18,t.skin>3?"#3a1712":"#8e3a33"),r(19,Hs[t.skin]),this.u.jerB.value.copy(Ws(xe[t.jer2])),this.u.helB.value.copy(Ws(xe[t.hel2])),this.u.pat.value=t.pat,this.out.uniforms.ink.value.copy(Ws(e||"#1a1c26")),this.look=t;let o=this.cv.getContext("2d"),l=t.pat?(nl(xe[t.jer])+nl(xe[t.jer2]))/2:nl(xe[t.jer]),c=l>125,h=c?"#17181d":"#ffffff",f=c?"#ffffff":"#17181d";o.clearRect(0,0,256,128),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let u=(m,x,_,p,d,v)=>{o.font=p,o.lineWidth=v,o.strokeStyle=f,o.strokeText(m,x,_,d),o.fillStyle=h,o.fillText(m,x,_,d)};t.name&&u(t.name,64,21,"800 27px Nunito,sans-serif",116,t.pat?7:.01),u(String(t.num),64,81,"900 88px Nunito,sans-serif",118,t.pat?12:.01),o.fillStyle="#f4efe2",o.fillRect(128,0,128,128),o.fillStyle="#17181d",o.font="900 104px Nunito,sans-serif",o.fillText(String(t.num),192,71,116),this.u.tex.value.needsUpdate=!0}limb(t,e,n,s,r){let a=n.clone().sub(e),o=a.length()||.001;a.multiplyScalar(1/o);let l=lt(0,0,0).crossVectors(a,s).normalize(),c=lt(0,0,0).crossVectors(l,a);this.u.bones.value[t].makeBasis(l,a.multiplyScalar(o),c).setPosition(e).premultiply(r)}static bend(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.995;o>l&&(a.multiplyScalar(l/o),e.copy(t).add(a),o=l);let c=(n*n-s*s+o*o)/(2*o),h=Math.sqrt(Math.max(0,n*n-c*c)),f=a.multiplyScalar(1/o),u=r.clone().addScaledVector(f,-r.dot(f)).normalize();return t.clone().addScaledVector(f,c).addScaledVector(u,h)}pose(t,e,n,s,r){let a=s||lt(0,1,0),o=lt(-Math.sin(t.th),0,Math.cos(t.th));s?o.addScaledVector(a,-o.dot(a)).normalize():(o.y=xt(t.vy/Math.max(14,t.v),-.7,.5)*.7,o.normalize()),this.up.lerp(a,r?1:Math.min(1,e*9)).normalize();let l=lt(0,0,0).crossVectors(this.up,o).normalize(),c=lt(0,0,0).crossVectors(o,l),h=this.u.bones.value,f=this.look&&this.look.body===1;this.g.position.set(-t.x,t.y,t.z),this.g.quaternion.setFromRotationMatrix(new ye().makeBasis(l,c,o));let u=t.rot?t.rot.a*6.283:0,m=t.rot?t.rot.k:"",x=m==="whip",_=t.done&&t.pos<4&&!t.air&&t.v<36,p=t.v<.6&&!t.done&&!t.air,d=t.gas||0,v=t.lean,T=m==="back"?-u:m==="front"?u:0,S=m==="spin"?u:0,R=v*(t.air?.3:.62);t.tumble>0&&(T=(1.15-t.tumble)*11,R+=Math.sin(t.tumble*8)*.8);let M=Be(0,.85,0,T,S,R).multiply(Be(0,-.85,0)),g=!t.air&&!_&&!p&&d>.1,y=x?Be(-Math.sin(u)*.42,.12,.42-Math.cos(u)*.42,0,u,0):Be(0,0,0,0,0,g?Math.sin(t.pedal)*.055:p?-.05:-v*.06),I=M.clone().multiply(y);h[0].copy(I),this.wr=(this.wr||0)+t.v*e/di*.75;let E=xt(-v*.1-(t.slide||0)*Math.sign(v)*-.4,-.4,.4);h[1].copy(I).multiply(Be(0,Bd.y,Bd.z,this.wr));let F=I.clone().multiply(Be(Pn.x,Pn.y,Pn.z,-zd)).multiply(Be(0,0,0,0,E,0)).multiply(Be(0,0,0,zd));h[2].copy(F),h[3].copy(F).multiply(Be(0,kd.y-Pn.y,kd.z-Pn.z,this.wr));let B=t.air||t.v<1||d<.02?Math.round((t.pedal||0)/Math.PI)*Math.PI:t.pedal;this.ph=this.ph==null?B:this.ph+(B-this.ph)*Math.min(1,e*16),h[4].copy(I).multiply(Be(0,Xs.y,Xs.z,this.ph));let A=t.air?t.rot&&!x?1:.45:t.airWas?1.1:0;t.airWas=t.air||t.airWas&&this.q<.9,this.q=Gt(this.q,A,Math.min(1,e*11)),A=this.q;let D=this.gs=Gt(this.gs||0,_?0:d,Math.min(1,e*6)),N=Math.max(0,D),V=Math.max(0,-D),P=t.air||p?0:Math.sin(n*.021+t.x)*.01*Math.min(1,t.v/20)+(g?Math.abs(Math.sin(this.ph))*.018:0),k=g?Math.sin(this.ph)*.02:0,H=lt(k+v*-.05,(_||p?1:1.09-N*.05)-A*.17-V*.07+P,(_||p?-.24:-.28+N*.03)-A*.12-V*.15),X=_?-.12:p?.55:.86+N*.3-V*.2+A*.12,st=f?.485:.5,ut=-v*.12,Dt=lt(ut,Math.cos(X),Math.sin(X)).normalize(),Z=lt(0,-Math.sin(X),Math.cos(X)),mt=H.clone().addScaledVector(Dt,.43),Ct=lt(0,0,0).crossVectors(Dt,Z).normalize();h[6].makeBasis(Ct,Dt,lt(0,0,0).crossVectors(Ct,Dt)).setPosition(H).premultiply(M);{let ge=X*.45,O=lt(ut*.5,Math.cos(ge),Math.sin(ge)).normalize(),j=lt(0,-Math.sin(ge),Math.cos(ge)),ct=lt(0,0,0).crossVectors(O,j).normalize();h[5].makeBasis(ct,O,lt(0,0,0).crossVectors(ct,O)).setPosition(H).premultiply(M)}let Ft=H.clone().addScaledVector(Dt,st+.105);this.hy=Gt(this.hy||0,xt(-v*.55,-.6,.6),Math.min(1,e*6));let bt=_?-.25:p?.05:.12+N*.05+A*.1,Xt=M.clone().multiply(Be(Ft.x,Ft.y,Ft.z+.015,bt,this.hy,v*-.25));h[7].copy(Xt);let Ee=Math.min(1.5,Math.max(.1,X)+(_?.5:.2)+xt(t.v*.014,0,.45))+(t.air?.3:0)+Math.sin(n*.017+t.x)*.09*Math.min(1,t.v/12);this.hv+=(Ee-this.hs)*60*e,this.hv*=Math.exp(-7*e),this.hs=xt(this.hs+this.hv*e,Math.max(0,X)+.12,2);let Vt=this.a.geometry.userData.nape||lt(0,0,0);h[8].copy(Xt).multiply(Be(Vt.x,Vt.y,Vt.z,this.hs-bt,0,v*.5+Math.sin(n*.011)*.08*Math.min(1,t.v/12)));let _e=v>0?1:-1,Se=!t.air&&!_&&t.tumble<=0&&Math.abs(v)>.5&&t.v<24?be(.5,.85,Math.abs(v)):0;this.dab=Gt(this.dab,Se,Math.min(1,e*9)),Se>.05&&(this.ds=_e);let ne=f?.152:.182,Fe=lt(0,0,1);for(let[ge,O,j]of[[-1,0,0],[1,1,1]]){let ct=-ge,It=H.clone().addScaledVector(Dt,.425).add(lt(ct*ne,0,0)),Pt=lt(ct*.355,1.052-Pn.y,.338-Pn.z).applyMatrix4(new ye().copy(M).invert().multiply(F));x&&(Pt=lt(ct*.32,1.14,.4)),_&&(Pt=lt(ct*(.42+.05*Math.sin(n*.009)),2+.07*Math.sin(n*.013+ge),.02)),p&&ge>0&&t.wave&&(Pt=lt(ct*.42,1.95,.12));let Bt=f?.27:.285,te=f?.265:.28,z=i.bend(It,Pt,Bt,te,lt(ct*.8,_?.1:.35-A*.2,-.45));this.limb(9+j,It,z,Fe,M),this.limb(11+j,z,Pt,Fe,M);{let nt=Pt.clone().sub(z).normalize(),K=_?nt:lt(0,-.25,1).normalize(),dt=lt(0,0,0).crossVectors(th,K).normalize();if(_){let pt=lt(0,0,1);dt.crossVectors(pt,K).normalize(),h[13+j].makeBasis(dt,pt,K).setPosition(Pt).premultiply(M)}else h[13+j].makeBasis(dt,lt(0,0,0).crossVectors(K,dt),K).setPosition(Pt.clone().add(lt(0,.018,-.02))).premultiply(M)}let he=this.ph+(ct>0?0:Math.PI),Yt=lt(ct*.15,Xs.y-Math.sin(he)*.165,Xs.z+Math.cos(he)*.165),ee=new ye().copy(M).invert().multiply(I),ft=Yt.clone().applyMatrix4(ee);h[21+j].copy(I).multiply(Be(Yt.x,Yt.y,Yt.z));let le=ft.clone().add(lt(0,.115,-.03)),_t=lt(0,-.12,1);if(x&&(le=lt(ct*.2,.68,-.42),_t=lt(0,-.7,.7)),p&&ct<0&&(le=lt(-.3,.09,.06),_t=lt(-.2,0,1)),this.dab>.02&&ct===-(this.ds||1)){let nt=lt(ct*.42,.34,.42);le.lerp(nt,this.dab),_t.lerp(lt(ct*.35,.35,1),this.dab)}let Rt=H.clone().add(lt(ct*.092,-.035,0)),C=f?.415:.42,b=f?.415:.425,W=i.bend(Rt,le,C,b,lt(ct*(.34+A*.3+(_?.1:0)),.35,1));this.limb(15+j,Rt,W,Fe,M),this.limb(17+j,W,le,lt(ct*.15,.3,1),M);{let nt=_t.normalize(),K=lt(0,0,0).crossVectors(th,nt).normalize();h[19+j].makeBasis(K,lt(0,0,0).crossVectors(nt,K),nt).setPosition(le.clone().add(lt(0,-.062,.02))).premultiply(M)}}}};var jn=(i,t,e)=>new Y(i,t,e),Xd=i=>i.r*.3+i.g*.59+i.b*.11,c_=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches),Vi=(i,t,e,n,s,r,a,o)=>({cov:i,grey:t,rain:e,mist:n,wind:s,storm:r,bow:a,sun:o}),ds={sun:Vi(.26,0,0,0,.3,0,0,1),clouds:Vi(.62,.1,0,0,.45,0,0,1),windy:Vi(.5,.05,0,0,1,0,0,1),grey:Vi(.95,.72,0,.12,.4,0,0,0),rain:Vi(.95,.8,.65,.22,.5,0,0,0),storm:Vi(1,1,1,.28,.9,1,0,0),mist:Vi(.16,.5,0,1,.06,0,0,.75),clearing:Vi(.5,.1,.16,.05,.4,0,1,1)},nh={sun:26,clouds:24,windy:11,grey:8,rain:14,storm:7,mist:10},h_={sun:["clouds","windy"],clouds:["rain","sun","grey"],windy:["clouds","rain"],grey:["rain","clouds"],rain:["clearing","storm"],storm:["rain","clearing"],mist:["sun","clouds"],clearing:["sun"]},qd=(i,t)=>({sun:t?"Clear night":"Sunny",clouds:t?"Passing clouds":"Sun and clouds",windy:"Windy",grey:"Overcast",rain:"Rain",storm:"Thunderstorm",mist:"Mist",clearing:"Clearing up"})[i];function ih(i,t){let e=t||Math.random,n=Object.keys(nh).filter(o=>o!==i),s=e()*n.reduce((o,l)=>o+nh[l],0),r=n[0];for(let o of n)if(s-=nh[o],s<=0){r=o;break}let a=h_[r];return{now:r,next:e()<.5?a[Math.floor(e()*a.length)]:null,at:10+e()*20}}function u_(){let i=Mn(77),t=[],e=[],n=[],s=60,r=Array.from({length:s},(o,l)=>({az:l*.618034%1*6.2832,el:.13+Math.pow(i(),1.25)*.5,id:l*.754877%1})).sort((o,l)=>o.el-l.el);for(let o of r){let l=Gt(.075,.2,(o.el-.13)/.5)*(.75+i()*.6),c=4+Math.floor(i()*3),h=[];for(let f=0;f<c;f++){let u=(f+.5)/c*2-1,m=(.3+.34*(1-u*u))*(.8+i()*.4);h.push([u*.95,m*.42,m])}for(let f=0;f<3;f++)for(let[u,m,x]of h){let _=[1,.9,.62][f],p=-[0,.035,.11][f],d=[0,.1,.24][f],v=[0,.11,.3][f]+(f?Math.sin(u*7+o.az)*.03:0);for(let T=0;T<18;T++)for(let[S,R]of[[0,0],[1,T],[1,T+1]]){let M=R/18*6.2832;t.push(u+p+S*Math.cos(M)*x*_,Math.max(v,m+d+S*Math.sin(M)*x*_),0),e.push(o.az,o.el,l,o.id),n.push(f)}}}let a=new pe;return a.setAttribute("position",new qt(t,3)),a.setAttribute("ac",new qt(e,4)),a.setAttribute("tone",new qt(n,1)),a}var d_=14,f_=10;function p_(i){let t=Mn(i),e=[],n=[],s=[],r=[],a=[];for(let c=0;c<d_;c++){let h=Math.ceil(c/2),f=c&1?1:-1,u=[f*h*1.9+(t()-.5)*.5,(t()-.5)*.5,-h*1.7+(t()-.5)*.5],m=[(t()-.5)*13,(t()-.5)*5.5,(t()-.5)*11],x=t()*6.28,_=.85+t()*.3,p=(...d)=>{for(let[v,T,S,R]of d)e.push(v,T,S),n.push(R||0),s.push(...u),r.push(...m),a.push(x,_)};for(let d of[-1,1])p([0,.02,.17],[0,.02,-.13],[d*.42,.02,.17,d]),p([0,.02,-.17],[d*.42,.02,-.17,d],[d*.42,.02,.17,d]),p([d*.42,.02,.17,d],[d*.42,.02,-.17,d],[d,.02,-.2,d*2]);p([0,0,.42],[.075,0,0],[0,.07,-.05]),p([0,0,.42],[0,.07,-.05],[-.075,0,0]),p([.075,0,0],[0,.01,-.3],[-.075,0,0]),p([0,.01,-.2],[.1,.01,-.46],[-.1,.01,-.46])}let o=new pe,l=(c,h,f)=>o.setAttribute(c,new qt(h,f));return l("position",e,3),l("wg",n,1),l("ov",s,3),l("ol",r,3),l("ph",a,2),o}var m_={geese:{n:[7,11],size:3.2,hz:6.5,glide:.1,vee:1,sp:11,up:[26,38],gap:1.45},gulls:{n:[4,8],size:3,hz:4.6,glide:.55,vee:0,sp:9,up:[19,32],gap:1.3},small:{n:[10,14],size:1.15,hz:15,glide:.35,vee:0,sp:13,up:[16,28],gap:.6},hawk:{n:[1,2],size:3.4,hz:3.4,glide:.88,vee:0,sp:9,up:[24,34],gap:1},burst:{n:[9,14],size:1.2,hz:17,glide:0,vee:0,sp:15,up:[0,0],gap:.22}},g_=i=>i.U.sky2.value,il=class{constructor(t,e){this.s=t,this.U=e,this.w=Object.assign({},ds.sun),this.base={},this.wet=0,this.drift=0,this.fl=0,this.bt=5;let n=(s,r,a)=>{let o=new Ae(s,r);return o.frustumCulled=!1,o.renderOrder=a,t.add(o),o};this.cu={cov:{value:0},dr:{value:0},big:{value:1},k0:{value:new zt},k1:{value:new zt},k2:{value:new zt},sky2:e.sky2,haze:{value:0}},this.cl=n(u_(),new Ne({uniforms:this.cu,side:Ie,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec4 ac; attribute float tone; uniform float cov,dr,big; varying float t,e; void main(){ t=tone; float g=smoothstep(0.,.14,cov-ac.w*.96)*ac.z*big; float el=ac.y+position.y*g*.62, az=ac.x+dr*(.35+ac.y*2.)+position.x*g/cos(ac.y); e=el; vec3 d=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el)); gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d*800.,1.); gl_Position.z=gl_Position.w*.9999; }",fragmentShader:"precision highp float; varying float t,e; uniform vec3 k0,k1,k2,sky2; uniform float haze; void main(){ vec3 c=t<.5?k0:t<1.5?k1:k2; gl_FragColor=vec4(mix(c,sky2,clamp(haze+.35*smoothstep(.3,.1,e),0.,1.)),1.); }"}),-.9);{let r=[],a=[],o=[],l=Mn(9);for(let h=0;h<1e3;h++){let f=[l(),l(),l()];for(let[m,x]of[[-1,0],[1,0],[-1,1],[1,1]])r.push(...f),a.push(m,x);let u=h*4;o.push(u,u+1,u+2,u+1,u+3,u+2)}let c=new pe;c.setAttribute("position",new qt(r,3)),c.setAttribute("cn",new qt(a,2)),c.setIndex(o),this.ru={off:{value:jn(0,0,0)},ap:{value:jn(0,-1,0)},col:{value:new zt},al:{value:0}},this.RN=1e3,this.rn=n(c,new Ne({uniforms:this.ru,transparent:!0,depthWrite:!1,side:Ie,vertexShader:"attribute vec2 cn; uniform vec3 off,ap; varying float a; const vec3 B=vec3(26.,17.,34.); void main(){ vec3 r=mod(position*B-off,B)-B*.5; vec3 e=r+ap*(cn.y-.5)*.034; float d=length(r); vec3 s=normalize(cross(ap,r)+1e-4); e+=s*cn.x*(.006+d*.0011); a=smoothstep(1.6,4.,d)*smoothstep(17.,11.,d); gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+e,1.); }",fragmentShader:"uniform vec3 col; uniform float al; varying float a; void main(){ gl_FragColor=vec4(col,a*al); }"}),20)}this.ou={add:{value:new zt(0,0,0)},mul:{value:1}},this.ov=n(new $n(2,2),new Ne({uniforms:this.ou,transparent:!0,depthTest:!1,depthWrite:!1,blending:ao,blendSrc:oo,blendDst:Tr,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform vec3 add; uniform float mul; void main(){ gl_FragColor=vec4(add,mul); }"}),30),this.fk=[3,5,8].map(s=>{let r={t:{value:0},vee:{value:1},gap:{value:1},sz:{value:1},hz:{value:6},gl:{value:0},rest:{value:0},c:{value:new zt},sky2:Ei.sky2,fogR:Ei.fogR},a=n(p_(s),new Ne({uniforms:r,side:Ie,vertexShader:"attribute float wg; attribute vec3 ov,ol; attribute vec2 ph; uniform float t,vee,gap,sz,hz,gl,rest; varying float dd; void main(){ float k=ph.y*sz, a=t*hz+ph.x; float g=smoothstep(gl-.15,gl+.15,.5+.5*sin(t*.55+ph.x*1.7)); float f=sin(a)*g+.18*(1.-g), f2=sin(a-.9)*g+.3*(1.-g); vec3 p=position; float w=abs(wg); if(w>.5&&w<1.5) p.y+=.42*f*.85; if(w>1.5){ p.y+=.42*f*.85+.58*f2*.95; p.x*=1.-.16*abs(f2); } if(w>.5) p=mix(p,vec3(p.x*.2,p.y*.2+.05,p.z-.15),rest); vec3 o=mix(ol,ov,vee)*gap; o+=vec3(sin(t*.9+ph.x*3.),sin(t*1.3+ph.x*5.)*.6,cos(t*.7+ph.x*2.))*.55*(1.-rest)*(1.-vee*.6); o.y*=1.-rest; p.y+=-f*.05; vec4 q=viewMatrix*modelMatrix*vec4(p*k+o,1.); dd=length(q.xyz); gl_Position=projectionMatrix*q; }",fragmentShader:"uniform vec3 c,sky2; uniform vec2 fogR; varying float dd; void main(){ gl_FragColor=vec4(mix(c,sky2,smoothstep(fogR.x,fogR.y,dd)*.93),1.); }"}),0);return a.visible=!1,{m:a,u:r,on:!1}})}load(t,e,n){this.M=t,this.base=n,this.night=Xd(n.sky2)<.42,this.U.night.value=this.night?1:0,this.fk.forEach(s=>{s.on=s.m.visible=!1}),this.nb=1.5+Math.random()*2,this.ns=90+Math.random()*160,this.seen=0,this.t=0,this.fc||this.plan({now:"sun"}),this.put(1)}plan(t){this.fc=t,this.now=t.now,this.w=Object.assign({},ds[t.now]),this.to=ds[t.now],this.wet=this.w.rain>.4?1:0,this.turned=!1,this.bt=3+Math.random()*4,this.fl=0,this.th=0,this.M&&this.put(1)}turn(t){this.now=t,this.to=ds[t]}put(){let t=this.w,e=this.U,n=this.base,s=t.grey,r=(f,u,m,x)=>{let _=Xd(u)*x;return f.setRGB(Gt(u.r,_*.9,m),Gt(u.g,_*.97,m),Gt(u.b,_*1.06,m)),f};if(!n.sky1)return;let a=s*.86;r(e.sky1.value,n.sky1,a,.86),r(e.sky2.value,n.sky2,a,.95);for(let f of["f0","f1","f2"])r(e[f].value,n[f],a*.8,.95);if(t.mist>.1){let f=be(.1,1,t.mist);for(let u of["f0","f1","f2"])e[u].value.lerp(e.sky2.value,f*.8);e.sky1.value.lerp(e.sky2.value,f*.6)}e.sunV.value=t.sun,e.bow.value=t.bow,e.dull.value=s,e.fogR.value.set(Gt(190,26,t.mist),Gt(540,215,Math.pow(t.mist,.7)));let o=this.cu,l=this.night?.3:.86,c=e.sky2.value,h=e.sky1.value;return o.k2.value.copy(c).lerp(new zt(1,1,1),l*(1-s*.75)),o.k1.value.copy(c).lerp(new zt(1,1,1),l*.5*(1-s*.8)),o.k0.value.copy(c).lerp(h,.42+.4*s),this.night||o.k0.value.lerp(o.k1.value,.25*(1-s)),o.cov.value=t.cov,o.big.value=1+.75*be(.65,1,t.cov),o.haze.value=t.mist*.5,this.ru.col.value.copy(c).lerp(new zt(1,1,1),.6),this.dk=1-s*.18-t.storm*.17,this}spawn(t,e,n){let s=this.w,r=Math.random,a=n==="burst",o=this.night?["hawk","small","geese"]:s.wind>.8?["gulls","gulls","small"]:["geese","geese","gulls","gulls","small","hawk"],l=a?"burst":o[Math.floor(r()*o.length)],c=m_[l],h=t.u,f=c.n[0]+Math.floor(r()*(c.n[1]-c.n[0]+1)),u=this.M,m=this.hd==null?u.head(e.s):this.hd,x=-Math.sin(m),_=Math.cos(m),p=r()<.5?-1:1;t.key=l,t.on=!0,t.t=0,t.K=c,t.m.geometry.setDrawRange(0,f*f_*3),h.vee.value=c.vee,h.gap.value=c.gap,h.sz.value=c.size,h.hz.value=c.hz,h.gl.value=c.glide,h.rest.value=0,t.flush=!1,t.h=Gt(c.up[0],c.up[1],r()),t.sd=p;let d=this.night||l==="gulls"&&s.grey>.4;if(h.c.value.copy(d?this.base.pale:this.base.ink),l==="gulls"&&!d&&h.c.value.lerp(this.base.pale,0),a){let v=Math.min(u.finish-30,e.s+70+r()*25),T=p*(Ge+5+r()*5),S=u.at(v,T);t.p=jn(-S[0],u.ground(v,T)+.12,S[1]),t.v=jn(0,0,0),t.s0=v,h.rest.value=1,t.m.rotation.set(0,r()*6,0)}else if(l==="hawk")t.c=jn(-e.x+x*95-_*p*12,0,e.z+_*95+x*p*12),t.a=r()*6.28,t.p=t.c.clone(),t.p.y=e.y+t.h,t.v=jn(x*e.v*.55,0,_*e.v*.55);else{let v=66+r()*38,T=9+v*.36,S=Math.max(5,e.v)*.82;t.p=jn(-e.x+x*v+_*p*T,e.y+t.h,e.z+_*v-x*p*T),t.v=jn(-_*p*c.sp+x*S,0,x*p*c.sp+_*S)}t.m.visible=!0,this.seen++}birds(t,e,n){let s=this.w,r=Math.random;if(this.nb-=t*(s.storm>.4?0:s.rain>.4?.25:s.mist>.6?.6:1),this.nb<=0){let a=this.fk.slice(0,2).find(o=>!o.on);a&&this.spawn(a,e),this.nb=2+r()*5.5}n&&e.s>this.ns&&!this.fk[2].on&&s.storm<.4&&(this.spawn(this.fk[2],e,"burst"),this.ns=e.s+200+r()*260);for(let a of this.fk){if(!a.on)continue;a.t+=t,a.u.t.value+=t;let o=a.m;if(a.key==="burst"){if(!a.flush&&a.s0-e.s<34){a.flush=!0,a.t=0;let l=this.M.head(a.s0);a.v.set(-Math.sin(l)*13-Math.cos(l)*a.sd*5,5,Math.cos(l)*13-Math.sin(l)*a.sd*5),a.m.rotation.set(0,Math.atan2(a.v.x,a.v.z),0),a.m.rotation.order="YXZ",a.m.rotation.x=-.75,Wt.flutter(xt(1-Math.abs(a.s0-e.s)/60,.2,1))}a.flush&&(a.v.y=Math.min(9,a.v.y+t*5),a.u.rest.value=Math.max(0,1-a.t*6),a.u.gap.value=.22+Math.min(1.1,a.t*.45)),(a.t>9&&a.flush||e.s>a.s0+40&&a.t>4||!a.flush&&a.t>30)&&(a.on=o.visible=!1)}else if(a.key==="hawk")a.a+=t*.55*a.sd,a.c.addScaledVector(a.v,t),a.p.set(a.c.x+Math.cos(a.a)*17,Gt(a.p.y,e.y+a.h,Math.min(1,t*.6)),a.c.z+Math.sin(a.a)*17),o.rotation.set(0,Math.atan2(-Math.sin(a.a)*a.sd,Math.cos(a.a)*a.sd),.38*a.sd,"YXZ"),a.t>15&&(a.on=o.visible=!1);else{a.p.y=Gt(a.p.y,e.y+a.h+Math.sin(a.t*.5)*2,Math.min(1,t*.7)),o.rotation.set(-.12,Math.atan2(a.v.x,a.v.z),0,"YXZ");let l=a.p.x+e.x,c=a.p.z-e.z;a.t>16||Math.hypot(l,c)>260?a.on=o.visible=!1:!a.cry&&a.t>1.5&&r()<t*.5&&Wt.call(a.key,xt(1.2-Math.hypot(l,c)/170,.15,.9))}(a.key!=="hawk"&&a.key!=="burst"||a.flush)&&a.p.addScaledVector(a.v,t),o.position.copy(a.p)}}update(t,e,n,s,r,a,o){o&&o.hd!=null&&(this.hd=o.hd),o&&o.cl.spray.copy(g_(this)).lerp(this.cu.k2.value,.35);let l=this.w,c=this.U,h=this.fc,f=a==="ride"&&s.t>0;this.t+=f?t:0,f&&h.next&&!this.turned&&this.t>h.at&&(this.turned=!0,this.turn(h.next));{let R=Math.min(1,t*.45);for(let M in l)l[M]=Math.abs(this.to[M]-l[M])<.004?this.to[M]:Gt(l[M],this.to[M],R)}this.put();let u=1-be(.1,.6,r);this.wet=xt(this.wet+t*(l.rain>.3?.13*l.rain:-.03),0,1),c.wet.value=this.wet*u,c.rain.value=l.rain*u,this.drift+=t*(.004+l.wind*.022),this.cu.dr.value=this.drift,this.cl.visible=r<.5;let m=this.pc?jn(xt((n.position.x-this.pc.x)/Math.max(t,.004),-60,60),xt((n.position.y-this.pc.y)/Math.max(t,.004),-40,40),xt((n.position.z-this.pc.z)/Math.max(t,.004),-60,60)):jn(0,0,0);this.pc=n.position.clone(),a!=="ride"&&m.set(0,0,0),this.cv=(this.cv||m).lerp(m,Math.min(1,t*6));let x=jn(l.wind*8,-21,l.wind*2.5);this.rt=(this.rt||0)+t;let _=this.ru.off.value,p=[26,17,34],d=[n.position.x,n.position.y,n.position.z];if(this.rp=(this.rp||[0,0,0]).map((R,M)=>(R+[x.x,x.y,x.z][M]*t)%p[M]),_.set(...d.map((R,M)=>((R-this.rp[M])%p[M]+p[M])%p[M])),this.ru.ap.value.copy(x).sub(this.cv),this.ru.al.value=(.3+.14*l.rain)*u*be(.02,.2,l.rain),this.rn.visible=l.rain>.02&&u>.02,this.rn.geometry.setDrawRange(0,Math.floor(this.RN*xt(l.rain,0,1))*6),l.storm>.6&&u>.9&&(this.bt-=t,this.bt<=0)){this.bt=8+Math.random()*7;let R=.3+Math.random();this.fl=1,this.th=R,this.tv=1.2-R*.45;let M=this.M.head(s.s)*-1;c.bolt.value.set(M+(Math.random()-.5)*.7,1,Math.random()*50)}this.th>0&&(this.th-=t,this.th<=0&&Wt.thunder(this.tv)),this.fl=Math.max(0,this.fl-t*1.7);let v=this.fl*this.fl;c.bolt.value.y=be(.12,.4,this.fl);let T=c_()?0:v*.2,S=Gt(1,this.dk,u);if(this.ou.add.value.setRGB(T*.92+.012*l.grey*u,T*.96+.02*l.grey*u,T+.04*l.grey*u),this.ou.mul.value=S,this.ov.visible=S<.995||T>.004,r<.3?this.birds(t,s,f):this.fk.forEach(R=>{R.m.visible=R.on=!1}),l.wind>.7&&l.rain<.3&&f&&o&&Math.random()<t*16){let R=this.M.head(s.s),M=8+Math.random()*22,g=-14+Math.random()*16,y=[o.cl.hot,o.cl.lit,o.cl.d0][Math.floor(Math.random()*3)];o.puff(-s.x-Math.sin(R)*M+Math.cos(R)*g,s.y+.6+Math.random()*4,s.z+Math.cos(R)*M+Math.sin(R)*g,9+Math.random()*5,1+Math.random()*1.5,3,.1+Math.random()*.1,1.3+Math.random(),y,.9)}Wt.weather(l.rain*u,l.wind*u)}};var Ln=i=>new zt(i).convertLinearToSRGB(),gn=(i,t,e)=>new Y(i,t,e),Bn=gn(-.62,.44,.65).normalize(),Yd="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",$d=i=>Math.atan2(Math.sin(i),Math.cos(i)),sl=class{constructor(t){this.c=t;let e=this.r=new Qo({canvas:t,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=es,this.pr=Math.min(devicePixelRatio||1,1.75),e.setPixelRatio(this.pr),this.s=new Ns,this.cam=new ln(60,1,.3,6e3),this.cp=gn(0,0,0),this.ct=gn(0,0,0),this.shake=0,this.slow=0,this.bf=0,this.cl={},this.d=new En,this.mk()}size(){let t=this.c.clientWidth,e=this.c.clientHeight;t&&(t!==this.w||e!==this.h)&&(this.w=t,this.h=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}mk(){let t=this.u={sun:{value:Bn},fogK:Ei.fogK,fogR:Ei.fogR,sunV:{value:1},bow:{value:0},dull:{value:0},wet:{value:0},rain:{value:0},night:{value:0},bolt:{value:gn(0,0,0)},front:{value:1e6},map:{value:0},tm:{value:0},fin:{value:0},sta:{value:0},c0:{value:new zt("#35d07f")},c1:{value:new zt("#ffc23c")},c2:{value:new zt("#ff4b3a")}};for(let a of["sky1","sky2","sunC","f0","f1","f2","lit","mid","shade","hot","d0","d1","pale","ink"])t[a]=a==="sky2"?Ei.sky2:{value:new zt};this.sky=new Ae(new wi(900,32,20),new Ne({side:Je,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 sky1,sky2,sunC,f0,f1,f2,sun,bolt; uniform float sunV,bow,night,tm; vec3 band(float e){ float k=floor(clamp(1.-e/.62,0.,.999)*7.)/6.; return mix(sky1,sky2,k);}
      float h1(float x){ return fract(sin(x*127.1)*43758.5); } float rg(float a,float f,float s){ float K=floor(f*6.28),x=(a/6.2831853+.5)*K,i=floor(x),u=fract(x),j=i*2.+floor(u*2.); return mix(h1(mod(i,K)+s),h1(mod(i+1.,K)+s),u)*.65+mix(h1(mod(j,2.*K)+s+90.),h1(mod(j+1.,2.*K)+s+90.),fract(u*2.))*.35; }
      void main(){ vec3 n=normalize(d); float e=n.y, a=atan(n.x,n.z); vec3 c=band(e+.12); float s=acos(clamp(dot(n,normalize(vec3(sun.x*.62,.2,sun.z))),-1.,1.)); float w=fwidth(s); 
        if(night>.5&&e>.02){ vec2 g=vec2(a*22.,e*24.), i=floor(g); float r=h1(i.x*3.1+i.y*17.7); if(r>.72){ vec2 q=fract(g)-vec2(.2+.6*h1(i.x+i.y*9.),.2+.6*h1(i.y+i.x*5.)); c=mix(c,sunC,(1.-smoothstep(.05,.09,length(q*vec2(cos(e),1.))/(.5+r*.6)))*(.35+.4*(.5+.5*sin(tm*1.5+r*90.)))*sunV); } }
        vec3 sd=normalize(vec3(sun.x*.62,.2,sun.z)), sx=normalize(cross(vec3(0,1,0),sd)), sy=cross(sd,sx); float an=atan(dot(n,sy),dot(n,sx)), dy=1.-night; float ry=smoothstep(-.12,.12,sin(an*11.+tm*.13)); c=mix(c,sunC,sunV*((1.-smoothstep(.185-w,.185+w,s))*.34+(1.-smoothstep(.27-w,.27+w,s))*.20+dy*ry*.17*(1.-smoothstep(.27,.95,s)))); c=mix(c,sunC,sunV*(1.-smoothstep(.125-w,.125+w,s)));
        if(bow>.01){ float az=atan(sd.x,sd.z)+1.3, q=(acos(clamp(dot(n,normalize(vec3(sin(az),-.16,cos(az)))),-1.,1.))-.44)/.115; if(q>0.&&q<1.){ int k=int((1.-q)*6.); vec3 b=k==0?vec3(.91,.30,.25):k==1?vec3(.97,.60,.27):k==2?vec3(.98,.84,.36):k==3?vec3(.42,.76,.45):k==4?vec3(.30,.60,.88):vec3(.55,.42,.80); c=mix(c,b,bow*.62*smoothstep(0.,.03,q)*smoothstep(1.,.97,q)); } }
        if(bolt.y>.01&&e<.62){ float j=(h1(floor(e*22.)+bolt.z)*(1.-fract(e*22.))+h1(floor(e*22.)+1.+bolt.z)*fract(e*22.)-.5)*.13+(h1(floor(e*70.)+bolt.z)*(1.-fract(e*70.))+h1(floor(e*70.)+1.+bolt.z)*fract(e*70.)-.5)*.035; float x=a-bolt.x; x=abs(atan(sin(x),cos(x))-j); float x2=a-bolt.x; x2=abs(atan(sin(x2),cos(x2))-j-(.34-e)*.45); float b=1.-smoothstep(.004,.0075,x); if(e<.34) b=max(b,1.-smoothstep(.002,.005,x2)); c=mix(c,mix(sky2,vec3(1.),.35),bolt.y*.4); c=mix(c,vec3(1.,1.,.94),b*bolt.y); }
        float y=e+.13; float w2=fwidth(e)*1.2; c=mix(f0,c,smoothstep(-w2,w2,y-.05-rg(a,7.,2.)*.13)); c=mix(f1,c,smoothstep(-w2,w2,y-.02-rg(a,9.,31.)*.105)); c=mix(f2,c,smoothstep(-w2,w2,y+.005-rg(a,13.,77.)*.075)); c=mix(c,sky2,smoothstep(-.10,-.27,e)*.95); gl_FragColor=vec4(c,1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.s.add(this.sky),this.grass=new Ne({uniforms:t,vertexShader:"attribute float sh; varying vec3 n,w; varying float s; void main(){ n=normal; s=sh; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying float s; uniform vec3 lit,mid,shade,sky2,sun; uniform float fogK,dull; uniform vec2 fogR; ${Yd}
      void main(){ vec3 N=normalize(n); float dist=length(cameraPosition-w); float g=(vn(w.xz*vec2(.9,.9))-.5)*.14+(vn(w.xz*.17)-.5)*.24; float d=mix(dot(N,sun)*mix(.42,1.,s),.40,dull*.62)+g; float a=max(fwidth(d),.006); vec3 c=mix(shade,mid,smoothstep(.27-a,.27+a,d)); c=mix(c,lit,smoothstep(.47-a,.47+a,d)); float near=smoothstep(75.,6.,dist); c*=1.+(vn(w.xz*vec2(5.,5.))-.5)*.28*near;
        c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.92,1.,1.04),dull*.34); c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dist)*.93*fogK); gl_FragColor=vec4(c,1.); }`}),this.dirt=new Ne({uniforms:t,side:Ie,vertexShader:"attribute vec2 sd; attribute float lv,kick,sh; varying vec2 p; varying vec3 n,w; varying float l,q,s; void main(){ p=sd; l=lv; q=kick; s=sh; n=normal; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec2 p; varying vec3 n,w; varying float l,q,s; uniform vec3 d0,d1,pale,ink,hot,sky2,lit,mid,shade,sun,c0,c1,c2,sky1; uniform vec2 fogR; uniform float wet,rain,tm,fogK,front,map,fin,sta,dull; ${Yd}
      void main(){ float at=abs(p.y); if(p.x>front) discard; vec3 N=normalize(n); float dist=length(cameraPosition-w), near=smoothstep(75.,6.,dist); float ed=${Ge.toFixed(1)}+.35+(vn(vec2(p.x*.35,p.y*.2))-.5)*1.5+(vn(w.xz*2.1)-.5)*.6; float ae=max(fwidth(at),.03);
        float r1=vn(vec2(p.y*2.1,p.x*.13)), r2=vn(vec2(p.y*6.,p.x*.45)); float d=mix(dot(N,sun)*mix(.45,1.,s),.44,dull*.62)+(vn(w.xz*.8)-.5)*.12, a=max(fwidth(d),.006);
        vec3 c=mix(d1,d0,smoothstep(.24-a,.24+a,d+.06)); c=mix(c,mix(d0,pale,.28),smoothstep(.62,.66,d+r1*.26)); c=mix(c,mix(d0,d1,.55),smoothstep(.60,.72,r1)*.55); c*=1.+(r2-.5)*.24*near; c=mix(c,mix(d1,pale,.5),step(.985,h2(floor(vec2(p.y*6.,p.x*3.5))))*near);
        if(wet>.01){ c*=mix(1.,.74,wet*step(at,ed)); if(q<.02){ float pn=vn(vec2(p.x*.11+3.,p.y*.42))*.75+vn(vec2(p.x*.5,p.y*1.3))*.25, th=.95-.27*wet, pa=max(fwidth(pn),.004), pd=smoothstep(th-pa,th+pa,pn)*step(at,ed); vec3 wc=mix(sky1,sky2,smoothstep(4.,45.,dist)); wc=mix(wc,vec3(1.),step(.72,vn(vec2(p.x*.9+tm*.4,p.y*3.)))*.16); if(rain>.02&&near>.05){ vec2 rc=w.xz*1.5, ri=floor(rc); float rh=h2(ri), rt=fract(tm*1.3+rh), rr=length(fract(rc)-vec2(.35+.3*h2(ri+7.),.35+.3*h2(ri+3.))); wc=mix(wc,vec3(1.),(1.-smoothstep(.02,.05,abs(rr-rt*.33)))*(1.-rt)*step(1.-rain*.9,h2(ri+11.))*near*.8); } c=mix(c,c*.8,smoothstep(th-.05,th,pn)*step(at,ed)); c=mix(c,wc,pd*.82); } }
        vec3 g=mix(shade,mid,smoothstep(.27-a,.27+a,d)); g=mix(g,lit,smoothstep(.47-a,.47+a,d)); g*=1.+(vn(w.xz*5.)-.5)*.28*near; c=mix(c,d1,(1.-smoothstep(0.,.5,abs(at-ed)))*.5*near); c=mix(c,g,smoothstep(ed-ae,ed+ae,at)*(1.-map));
        if(q>.02&&at<${Ge.toFixed(1)}){ float al=fwidth(p.x*.8), pl=fract(p.x*.8); vec3 wd=mix(mix(d0,pale,.42),mix(d1,ink,.25),1.-smoothstep(.04,.04+al*1.5,pl)); float ch=step(.5,fract(p.x*.42-at*.34)); c=mix(wd,mix(pale,hot,ch),smoothstep(.74,.78,q)); }
        float ck=step(.5,fract(floor(p.x-fin)*.5+floor(p.y)*.5)); if(abs(p.x-fin-1.5)<1.5&&at<ed) c=mix(pale,ink,ck); if(abs(p.x-sta)<.35&&at<ed) c=pale;
        vec3 lc=l<.5?mix(pale,d0,.2):l<1.5?c0:l<2.5?c1:c2; c=mix(c,lc,map*.92); if(map>.5&&at>4.6) c=mix(c,ink,map);
        c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.92,1.,1.04),dull*.34); c=mix(c,sky2,smoothstep(fogR.x,fogR.y,dist)*.93*fogK); gl_FragColor=vec4(c,1.); }`}),this.sk=new il(this.s,t),this.bk=Array.from({length:6},()=>{let a=new kr;return this.s.add(a.g),a});let e=this.m={};e.sha=new en({color:"#000",transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.blob=new ss(new as(1,18),e.sha,6),this.blob.frustumCulled=!1,this.s.add(this.blob),e.track=new en({side:Ie,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});{let o=new pe;o.setAttribute("position",new He(new Float32Array(780),3).setUsage(wc));let l=[];for(let c=0;c<129;c++)l.push(c*2,c*2+1,c*2+2,c*2+1,c*2+3,c*2+2);o.setIndex(l),this.tr=new Ae(o,e.track),this.tr.frustumCulled=!1,this.s.add(this.tr),this.tp=[]}let n=520;this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)};let s=new pe;s.setAttribute("position",new He(this.fx.p,3)),s.setAttribute("sz",new He(this.fx.z,1)),s.setAttribute("co",new He(this.fx.c,3)),this.fx.m=new Ne({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(k*.042,sz*k/max(.8,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ if(length(gl_PointCoord-.5)>.5) discard; gl_FragColor=vec4(c,1.); }"}),this.pt=new mr(s,this.fx.m),this.pt.frustumCulled=!1,this.s.add(this.pt),e.air=new en({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.air=new ss(new pn(.035,.035,5),e.air,40),this.air.frustumCulled=!1;let r=Mn(5);this.ap=Array.from({length:40},()=>{let a=r()*6.28,o=3.4+r()*6;return[Math.cos(a)*o,Math.sin(a)*o*.8+1.2,r()*60]}),this.airG=new cn,this.airG.add(this.air),this.s.add(this.airG)}load(t,e,n){if(this.world){for(let O of this.tiles||[])O[1].dispose(),O[2].dispose();this.s.remove(this.world),this.world.traverse(O=>{O.geometry&&O.geometry.dispose(),O.dispose&&O.isInstancedMesh&&O.dispose()})}let s=this.world=new cn,r=this.props=new cn;this.s.add(s),s.add(r),this.M=t;let a=this.u,o=(O,j)=>a[O].value.copy(Ln(j)),l=this.d,c=Mn(t.seed+3);o("sky1",e.sky[0]),o("sky2",e.sky[1]),o("sunC",e.sun),e.far.forEach((O,j)=>o("f"+j,O));for(let O of["lit","mid","shade","hot","d0","d1","pale","ink"])o(O,e[O]),this.cl[O]=Ln(e[O]);a.fin.value=t.finish,a.sta.value=t.start+18,this.m.track.color.copy(Ln(e.d1)).multiplyScalar(.8),this.s.background=a.sky2.value,this.s.fog=new ur(Ln(e.sky[1]),190,520),this.cl.spray=Ln(e.sky[1]).lerp(new zt(1,1,1),.35);{let O={};for(let j of["sky1","sky2","f0","f1","f2","pale","ink"])O[j]=a[j].value.clone();this.sk.load(t,e,O)}this.looks=n,this.tint=n.map(O=>xe[O.jer]),this.bk.forEach((O,j)=>{O.dress(n[j],e.ink),O.u.mud.value=0,O.u.mudC.value.copy(this.cl.d1).multiplyScalar(.72)});let{C:h,R:f,h:u,ox:m,oz:x}=t,_=new Float32Array(h*f*3),p=new Float32Array(h*f),d=Bn.x*-1/Le,v=Bn.z/Le;for(let O=0;O<f;O++)for(let j=0;j<h;j++){let ct=O*h+j,It=(u[O*h+Math.min(h-1,j+1)]-u[O*h+Math.max(0,j-1)])/(2*Le),Pt=(u[Math.min(f-1,O+1)*h+j]-u[Math.max(0,O-1)*h+j])/(2*Le),Bt=Math.hypot(It,1,Pt);_[ct*3]=It/Bt,_[ct*3+1]=1/Bt,_[ct*3+2]=-Pt/Bt;let te=1;for(let z=1;z<15;z++){let he=z*4,Yt=Math.round(j+d*he),ee=Math.round(O+v*he);if(Yt<0||ee<0||Yt>=h||ee>=f||(te=Math.min(te,xt(.5+(u[ct]+.2+Bn.y*he-u[ee*h+Yt])/(.6+he*.05),0,1)),te<=0))break}p[ct]=te}this.tiles=[],t.shade=(O,j)=>p[xt(Math.round((j-x)/Le),0,f-1)*h+xt(Math.round((O-m)/Le),0,h-1)];let T=40;for(let O=0;O<f-1;O+=T)for(let j=0;j<h-1;j+=T){let ct=Math.min(T,h-1-j),It=Math.min(T,f-1-O),Pt=ct+1,Bt=new Float32Array(Pt*(It+1)*3),te=new Float32Array(Bt.length),z=new Float32Array(Pt*(It+1)),he=new Uint16Array(ct*It*6),Yt=0;for(let _t=0;_t<=It;_t++)for(let Rt=0;Rt<=ct;Rt++){let C=(O+_t)*h+j+Rt,b=_t*Pt+Rt;Bt[b*3]=-(m+(j+Rt)*Le),Bt[b*3+1]=u[C],Bt[b*3+2]=x+(O+_t)*Le,te[b*3]=_[C*3],te[b*3+1]=_[C*3+1],te[b*3+2]=_[C*3+2],z[b]=p[C],_t<It&&Rt<ct&&(he[Yt++]=b,he[Yt++]=b+Pt,he[Yt++]=b+1,he[Yt++]=b+1,he[Yt++]=b+Pt,he[Yt++]=b+Pt+1)}let ee=new pe;ee.setAttribute("position",new He(Bt,3)),ee.setAttribute("normal",new He(te,3)),ee.setAttribute("sh",new He(z,1)),ee.setIndex(new He(he,1));let ft=new Ae(ee,this.grass);s.add(ft),ee.computeBoundingSphere();let le=1e9;for(let _t=0;_t<=It;_t+=2)for(let Rt=0;Rt<=ct;Rt+=2)le=Math.min(le,t.dist[(O+_t)*h+j+Rt]);if(le>gi+5&&ct>3&&It>3){let _t=[],Rt=[];for(let rt=0;rt<It;rt+=3)_t.push(rt);_t.push(It);for(let rt=0;rt<ct;rt+=3)Rt.push(rt);Rt.push(ct);let C=[],b=[],W=[],nt=[],K=Rt.length,dt=_t.length,pt=(rt,gt)=>(C.push(Bt[rt*3],Bt[rt*3+1]-gt,Bt[rt*3+2]),b.push(te[rt*3],te[rt*3+1],te[rt*3+2]),W.push(z[rt]),C.length/3-1);for(let rt of _t)for(let gt of Rt)pt(rt*Pt+gt,0);for(let rt=0;rt<dt-1;rt++)for(let gt=0;gt<K-1;gt++){let L=rt*K+gt;nt.push(L,L+K,L+1,L+1,L+K,L+K+1)}let et=rt=>{let gt=null;for(let[L,Q]of rt){let at=L*K+Q,ht=pt(_t[L]*Pt+Rt[Q],3);gt&&nt.push(gt[0],gt[1],at,at,gt[1],ht),gt=[at,ht]}};et(Rt.map((rt,gt)=>[0,gt])),et(Rt.map((rt,gt)=>[dt-1,gt])),et(_t.map((rt,gt)=>[gt,0])),et(_t.map((rt,gt)=>[gt,K-1]));let tt=new pe;tt.setAttribute("position",new qt(C,3)),tt.setAttribute("normal",new qt(b,3)),tt.setAttribute("sh",new qt(W,1)),tt.setIndex(nt),this.tiles.push([ft,ee,tt,ee.boundingSphere])}}this.grass.side=Ie;let S=[-8.6,-7.2,-6.2,-5.2,-3.6,-1.8,0,1.8,3.6,5.2,6.2,7.2,8.6],R=S.length,M=1.5,g=Math.floor((t.len-2)/M),y=O=>{for(let j of t.corners)if(O>=j.a&&O<=j.b)return j.level+1;return 0},I=O=>{for(let j of t.jumps)if(O>j-15&&O<=j+.4)return(O-j+15)/15;return 0};this.rib=new cn,s.add(this.rib);for(let O=0;O<g;O+=60){let j=Math.min(g,O+60),ct=j-O+1,It=[],Pt=[],Bt=[],te=[],z=[],he=[],Yt=[];for(let le=0;le<ct;le++){let _t=(O+le)*M,Rt=(t.top(_t+1,0)-t.top(_t-1,0))/2,C=t.head(_t),b=y(_t),W=I(_t);S.forEach((nt,K)=>{let dt=Math.abs(nt)>7,pt=t.kap(_t),et=Math.abs(pt)>.03&&nt*pt>0?Math.min(Math.abs(nt),1/Math.abs(pt)-1.5)*Math.sign(nt):nt,[tt,rt]=t.at(_t,et),gt=t.top(_t,nt)-(Math.abs(nt)>8?1.7:dt?.25:0),L=xt(t.top(_t,nt+.5)-t.top(_t,nt-.5),-.8,.8);It.push(-tt,gt,rt);let Q=-Rt*Math.sin(C)-L*Math.cos(C),at=-Rt*Math.cos(C)+L*Math.sin(C),ht=Math.hypot(Q,1,at);if(Pt.push(-Q/ht,1/ht,at/ht),Bt.push(_t,nt),te.push(b),z.push(W),he.push(t.shade(tt,rt)),le<ct-1&&K<R-1){let vt=le*R+K;Yt.push(vt,vt+R,vt+1,vt+1,vt+R,vt+R+1)}})}let ee=new pe,ft=(le,_t,Rt)=>ee.setAttribute(le,new qt(_t,Rt));ft("position",It,3),ft("normal",Pt,3),ft("sd",Bt,2),ft("lv",te,1),ft("kick",z,1),ft("sh",he,1),ee.setIndex(Yt),this.rib.add(new Ae(ee,this.dirt))}let E=(O,j,ct,It,Pt)=>{let Bt=new ss(O,j,Math.max(1,ct.length));return Bt.frustumCulled=!1,Bt.count=ct.length,ct.forEach((te,z)=>{l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.set(1,1,1),l.up.set(0,1,0),It(te,z),l.updateMatrix(),Bt.setMatrixAt(z,l.matrix),Pt&&Bt.setColorAt(z,Pt(te,z))}),r.add(Bt),Bt},F=(O,j,ct)=>{let[It,Pt]=t.at(O,j);return[-It,t.ground(O,j)+(ct||0),Pt]},B=O=>-t.head(O),A=O=>{let j=[];for(let[It,Pt,Bt]of[[.7,2.9,1.25],[2,4.1,.98],[3.2,5.4,.68]])for(let te=0;te<7;te++){let z=te/7*6.2832,he=(te+1)/7*6.2832,Yt=(z+he)/2;Math.sin(Yt)*Bn.x+Math.cos(Yt)*Bn.z>-.1===O&&j.push(Math.sin(z)*Bt,It,Math.cos(z)*Bt,Math.sin(he)*Bt,It,Math.cos(he)*Bt,0,Pt,0)}let ct=new pe;return ct.setAttribute("position",new qt(j,3)),ct},D=[];for(let O=0;O<3e4&&D.length<1150;O++){let j=m+8+c()*(t.W-16),ct=x+8+c()*(t.D-16),It=t.dist[Math.round((ct-x)/Le)*h+Math.round((j-m)/Le)];It<gi+6||It>90&&c()<.55||It<24&&c()<.35||D.push([-j,t.grid(j,ct)-.2,ct,.9+c()*1.25,j])}let N=O=>{l.position.set(O[0],O[1],O[2]),l.scale.setScalar(O[3]),l.rotation.y=O[4]},V=O=>new en({color:Ln(O),side:Ie});E(A(!1),V(e.tree),D,O=>{N(O),l.rotation.y=0}),E(A(!0),V(e.treeLit),D,O=>{N(O),l.rotation.y=0});let P=(O,j)=>gn((t.grid(O+1.5,j)-t.grid(O-1.5,j))/3,1,-(t.grid(O,j+1.5)-t.grid(O,j-1.5))/3).normalize();E(new as(1,10),new en({color:Ln(e.shade),transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Ie}),D,O=>{let j=3.6*O[3],ct=Math.hypot(Bn.x,Bn.z),It=O[0]-Bn.x/ct*j,Pt=O[2]-Bn.z/ct*j,Bt=P(-It,Pt);l.position.set(It,t.grid(-It,Pt)+.14,Pt),l.up.set(0,0,1),l.lookAt(l.position.clone().add(Bt)),l.rotateZ(Math.atan2(-Bn.x,Bn.z)+Math.PI),l.scale.set(1.05*O[3],j*1.1,1)});let k=new pe;{let O=[];for(let j=0;j<5;j++){let ct=j*1.26,It=Math.cos(ct),Pt=Math.sin(ct),Bt=.55+.25*(j%3);O.push(-Pt*.09+It*.1,0,It*.09+Pt*.1,Pt*.09+It*.1,0,-It*.09+Pt*.1,It*.42,Bt,Pt*.42)}k.setAttribute("position",new qt(O,3))}let H=[];for(let O=0;O<2300;O++)H.push([4+c()*(t.len-10),(c()<.5?-1:1)*(Ge+1.3+Math.pow(c(),1.5)*9),c()]);let X=[this.cl.shade,this.cl.mid,this.cl.lit];E(k,new en({side:Ie}),H,O=>{l.position.set(...F(O[0],O[1],-.05)),l.rotation.y=O[2]*6.28,l.scale.setScalar(.7+O[2]*1.1)},O=>X[O[2]<.4?0:O[2]<.65?1:2]);let st=[],ut=[],Dt=[];for(let O of t.corners){let j=-O.dir;if(O.level)for(let ct=O.a-8;ct<O.b+14;ct+=2.7)st.push([ct,j*(gi+.7),O.level]);if(O.level){let ct=O.level===2?5:3;for(let It=0;It<ct;It++)ut.push([Gt(O.a+2,Math.min(O.b,O.apex+12),It/(ct-1)),j*(gi+2.6),O.dir,O.level,O.a]);if(O.level===2)for(let[It,Pt]of[[60,3],[40,2],[20,1]])O.a-It>40&&Dt.push([O.a-It,j*(Ge+2.6),Pt])}}for(let O=6;O<t.start+40;O+=2.8)for(let j of[-1,1])st.push([O,j*(gi-1),0]);E(new pn(1.1,.95,2.4),qs("#fff"),st,O=>{l.position.set(...F(O[0],O[1],.4)),l.rotation.y=B(O[0])},(O,j)=>O[2]===2&&j%2?this.cl.hot:Ln("#e8c873"));let Z=new pe;{let O=[];for(let j of[-.75,.15]){let ct=[j,.62],It=[j+.36,.62],Pt=[j+.72,0],Bt=[j+.36,0],te=[j+.36,-.62],z=[j,-.62];for(let he of[[ct,It,Pt],[ct,Pt,Bt],[Bt,Pt,te],[Bt,te,z]])for(let Yt of he)O.push(Yt[0],Yt[1],.06)}Z.setAttribute("position",new qt(O,3))}let mt=O=>{let j=F(O[0],O[1],1.75),ct=t.at(O[4]-14,0);l.position.set(...j),l.up.set(0,1,0),l.lookAt(-ct[0],j[1],ct[1])};E(new pn(2.5,1.7,.08),new en,ut,mt,O=>O[3]===2?this.cl.hot:Ln("#ffcf3f")),E(Z,new en({side:Ie}),ut,O=>{mt(O),O[2]<0&&(l.scale.x=-1)},O=>O[3]===2?this.cl.pale:this.cl.ink),E(new _n(.07,.07,1.6),V(e.ink),ut,O=>{l.position.set(...F(O[0],O[1],.6))}),E(new pn(.9,1.5,.08),new en({color:this.cl.pale}),Dt,O=>{l.position.set(...F(O[0],O[1],1)),l.rotation.y=B(O[0])});let Ct=[];for(let O of Dt)for(let j=0;j<O[2];j++)Ct.push([O[0],O[1],j]);E(new pn(.86,.2,.12),new en({color:this.cl.hot}),Ct,O=>{l.position.set(...F(O[0],O[1],.6+O[2]*.42)),l.rotation.y=B(O[0]),l.rotation.z=.35});let Ft=[];for(let O=30,j=0;O<t.len-20;O+=13,j++)if(Math.abs(t.kap(O))<.012)for(let ct of[-1,1])Ft.push([O,ct*(Ge+3.1),j&1,ct]);E(new _n(.05,.05,2.6,5),V(e.ink),Ft,O=>{l.position.set(...F(O[0],O[1],1.2))});let bt=new pe;bt.setAttribute("position",new qt([0,.45,0,0,-.45,0,1.5,0,0],3)),this.fp=Ft.map(O=>[...F(O[0],O[1],2.05),B(O[0])+(O[3]>0?.5:2.6),O[0]]),this.flags=E(bt,new en({side:Ie}),Ft,(O,j)=>{l.position.set(...this.fp[j].slice(0,3)),l.rotation.y=this.fp[j][3]},O=>O[2]?this.cl.hot:this.cl.pale);let Xt=[],Ee=(O,j,ct,It)=>{for(let Pt=0;Pt<It;Pt++)Xt.push([xt(O+(c()-.5)*ct,3,t.len-5),j*(gi+3+c()*4.5)])};for(let O of[-1,1])Ee(36,O,40,20),Ee(t.finish,O,44,24);for(let O of t.corners)O.level===2&&Ee(O.apex,-O.dir,Math.min(34,O.b-O.a+10),11);this.sp=Xt.map(O=>[...F(O[0],O[1]),c()*6.28,.85+c()*.3,O[0]]);let Vt=[e.hot,e.pale,e.ink,"#3a7bd5","#f4c430","#8e44ad","#17a589"],_e=["#f2c09a","#c98a5e","#8a5534","#5f3a26"],Se=(O,j)=>{let ct=this.sp[j];l.position.set(ct[0],ct[1]+.62*ct[4],ct[2]),l.scale.setScalar(ct[4])};this.crowdB=E(new yr(.27,.75,3,8),qs("#fff"),Xt,Se,()=>Ln(Vt[Math.floor(c()*7)])),this.crowdH=E(new wi(.21,9,7),qs("#fff"),Xt,(O,j)=>{Se(O,j),l.position.y+=.86*this.sp[j][4]},()=>Ln(_e[Math.floor(c()*4)]));{let O=new Mr(.72,.34,8,1,!0);O.translate(0,.17,0),this.umb=E(O,new en({side:Ie}),Xt,()=>{l.scale.setScalar(1e-4)},(j,ct)=>Ln([e.hot,e.ink,e.pale,"#f4c430","#3a7bd5","#17a589"][ct%6])),this.umb.visible=!1}let ne=V(e.ink),Fe=V(e.hot),ge=V(e.pale);for(let[O,j]of[[t.finish+1.5,1],[t.start+18,0]]){let ct=new cn,It=t.at(O,0);ct.position.set(-It[0],t.top(O,0),It[1]),ct.rotation.y=B(O);for(let Pt of[-1,1]){let Bt=new Ae(new _n(.3,.3,9.5),ne);Bt.position.set(Pt*8.6,3.9,0),ct.add(Bt)}for(let Pt=0;Pt<12;Pt++)for(let Bt=0;Bt<2;Bt++){let te=new Ae(new $n(1.45,1.2),j?Pt+Bt&1?ne:ge:Bt?ge:Fe);te.position.set((Pt-5.5)*1.43,6.9+Bt*1.2,0),ct.add(te)}r.add(ct)}this.tp=[],this.fx.l.fill(0),this.fx.z.fill(0),this.first=!0,this.bf=0,this.fov=0,this.hd=null}studio(t,e,n,s,r,a,o){if(this.size(),!this.w)return;if(!this.gs){let _=this.gs=new Ns;this.gb=new kr,_.add(this.gb.g);let p=this.gf=new Ae(new _n(1.75,1.85,.16,44),qs("#c98a55"));p.position.y=-.085,_.add(p),this.gt=new Ae(new _n(2.05,2.25,.14,44),qs("#8fb05a")),this.gt.position.y=-.17,_.add(this.gt);let d=new Ae(new as(1,28),new en({color:"#000",transparent:!0,opacity:.22}));d.rotation.x=-Math.PI/2,d.scale.set(.55,1.25,1),d.position.y=.004,this.gs2=new cn,this.gs2.add(d),_.add(this.gs2),this.gc=new ln(30,1,.1,50),this.gr={x:0,y:0,z:0,th:0,v:9,vy:0,lean:0,gas:.35,pedal:0,tumble:0,slide:0,air:!1,rot:null,done:""}}this.gl0!==t&&(this.gl0=t,this.gb.dress(t,"#1a1c26")),this.gs.background=Ln(o);let l=this.gr,c=Math.min(e,.04);l.pedal+=c*5,l.th=s,l.lean=Math.sin(n*7e-4)*.07,this.gs2.rotation.y=-s,this.gb.pose(l,c,n,gn(0,1,0),!this.gd),this.gd=!0;let h=this.gc,f=this.w/(this.h*a),u=this.gz=Gt(this.gz==null?r:this.gz,r,Math.min(1,e*6)),m=Gt(Math.max(6.9,5.3/Math.min(1.2,f)),3.1,u),x=Gt(1.12,1.95,u);h.position.set(0,x+Gt(.85,.2,u),m),h.lookAt(0,x,0),h.aspect=f,h.fov=30,h.setViewOffset(this.w,this.h*a,0,0,this.w,this.h),h.updateProjectionMatrix(),this.r.render(this.gs,h)}snap(t){this.gz=.86,this.size();let e=document.createElement("canvas"),n=Math.min(this.c.width,this.c.height*.72);return this.studio(t,.02,0,.5,.86,1,"#31406f"),e.width=e.height=220,e.getContext("2d").drawImage(this.c,(this.c.width-n)/2,(this.c.height-n)/2,n,n,0,0,220,220),e.toDataURL("image/jpeg",.86)}puff(t,e,n,s,r,a,o,l,c,h){let f=this.fx,u=f.i=(f.i+1)%f.n,m=c||this.cl.d0,x=.86+Math.random()*.24;f.p.set([t,e,n],u*3),f.v.set([s,r,a],u*3),f.l[u]=f.L[u]=l,f.b[u]=o,f.z[u]=o,f.g[u]=h??11,f.c.set([m.r*x,m.g*x,m.b*x],u*3)}burst(t,e,n){let s=-Math.sin(t.th)*t.v*.3,r=Math.cos(t.th)*t.v*.3;for(let a=0;a<e;a++){let o=Math.random()*6.28,l=Math.random();this.puff(-t.x,t.y+.2,t.z,s+Math.cos(o)*n*l,1.5+Math.random()*n*.7,r+Math.sin(o)*n*l,.16+Math.random()*.42,.4+Math.random()*.45,a&1?this.cl.d0:this.cl.d1,7)}}sparks(t){for(let e=0;e<24;e++){let n=Math.random()*6.28;this.puff(-t.x,t.y+.8,t.z,-Math.sin(t.th)*t.v*.9+Math.cos(n)*7,Math.sin(n)*7+2,Math.cos(t.th)*t.v*.9+Math.sin(n*2)*4,.09+Math.random()*.12,.25+Math.random()*.25,e&1?this.cl.pale:this.cl.hot,14)}}normal(t){let e=this.M,n=e.head(t.s),s=(e.ground(t.s+.9,t.d)-e.ground(t.s-.9,t.d))/1.8,r=xt(e.ground(t.s,t.d+.5)-e.ground(t.s,t.d-.5),-1,1),a=-s*Math.sin(n)-r*Math.cos(n),o=-s*Math.cos(n)+r*Math.sin(n);return gn(-a,1,o).normalize()}frame(t,e,n,s,r){this.size();let a=this.M;if(!a||!this.w)return;let o=t.me,l=this.u,c=this.d,h=s!=="map",f=this.fx,u=this.w<this.h;l.tm.value=n*.001;let m=s==="map"?1:s==="dive"?1-be(0,.45,r):0;l.map.value=m,l.fogK.value=1-m,this.s.fog.near=l.fogR.value.x+m*5e3,this.s.fog.far=l.fogR.value.y-20+m*6e3,this.s.fog.color.copy(l.sky2.value),this.props.visible=m<.6,this.sky.visible=m<.9,t.riders.forEach((A,D)=>{let N=this.bk[D],V=(A.x*-1-this.cam.position.x)*-Math.sin(o.th)+(A.z-this.cam.position.z)*Math.cos(o.th),P=h&&Math.abs(A.s-o.s)<330&&(!D||s!=="ride"||V>3);N.g.visible=P;{let st=1;if(D&&s==="ride"){let ut=Z=>(-Z.x-this.cam.position.x)*Math.cos(o.th)+(Z.z-this.cam.position.z)*Math.sin(o.th),Dt=(-o.x-this.cam.position.x)*-Math.sin(o.th)+(o.z-this.cam.position.z)*Math.cos(o.th);st=be(3.2,4.8,V),V<Dt-.6&&(st=Math.min(st,.22+.78*be(.9,1.7,Math.abs(ut(A)/Math.max(1,V)-ut(o)/Math.max(1,Dt))*Dt)))}N.fd=N.fd==null||this.first?st:Gt(N.fd,st,Math.min(1,e*9)),N.u.fade.value=N.fd}s==="end"&&D&&(N.g.visible=Math.hypot(-A.x-this.cam.position.x,A.z-this.cam.position.z)>Math.hypot(-o.x-this.cam.position.x,o.z-this.cam.position.z)+1.6);let k=this.normal(A),H=a.ground(A.s,A.d);P&&(N.pose(A,e,n,A.air?null:k,this.first),N.b.visible=Math.abs(A.s-o.s)<42,N.u.mud.value=xt(A.s/a.len,0,1)*(.62+.3*this.sk.wet)+(A.crashes?.16:0));let X=A.y-H;if(c.position.set(-A.x,H+.07,A.z).addScaledVector(k,.05),c.up.set(0,1,0),c.lookAt(c.position.x+k.x,c.position.y+k.y,c.position.z+k.z),c.scale.set(1,1,1).multiplyScalar(P?xt(.95-X*.03,.4,.95):1e-4),c.updateMatrix(),this.blob.setMatrixAt(D,c.matrix),P&&s==="ride"&&Math.abs(A.s-o.s)<80&&!A.air&&A.v>7){A.du=(A.du||0)+e*(D?13:28)*(A.v/26)*(1+.8*Math.abs(A.lean)+3.2*A.slide+(A.gas<-.3?1.6:0));let st=-Math.sin(A.th),ut=Math.cos(A.th);for(;A.du>1;){A.du--;let Dt=this.sk.wet>.35&&Math.random()<.55*this.sk.wet?this.cl.spray:A.dirt?Math.random()<.7?this.cl.d0:this.cl.d1:Math.random()<.6?this.cl.mid:this.cl.d1,Z=-A.lean*5*Math.random();this.puff(-A.x-st*.9+(Math.random()-.5)*.5,H+.12,A.z-ut*.9,st*A.v*.45+ut*-Z+(Math.random()-.5)*2.2,1+Math.random()*2.8,ut*A.v*.45+st*Z+(Math.random()-.5)*2.2,.14+Math.random()*.36,.3+Math.random()*.4,Dt,4)}}}),this.blob.instanceMatrix.needsUpdate=!0,this.blob.visible=h;for(let A=0;A<f.n;A++)if(f.l[A]>0){f.l[A]-=e,f.v[A*3+1]-=f.g[A]*e;for(let D=0;D<3;D++)f.p[A*3+D]+=f.v[A*3+D]*e;f.z[A]=f.l[A]<=0?0:f.b[A]*Math.min(1,f.l[A]/f.L[A]*1.8)}let x=this.pt.geometry.attributes;if(x.position.needsUpdate=x.sz.needsUpdate=x.co.needsUpdate=!0,f.m.uniforms.k.value=this.h*this.pr*.6,s==="ride"){let A=this.tp[0];(!A||Math.abs(A.s-o.s)>.7)&&(this.tp.unshift({s:o.s,d:o.d,w:.06+o.slide*.13+(o.gas<-.3?.05:0),on:!o.air&&o.tumble<=0}),this.tp.length>130&&this.tp.pop())}{let A=this.tr.geometry.attributes.position,D=(V,P)=>{let k=a.at(V.s,V.d+P);return[-k[0],a.ground(V.s,V.d)+.05,k[1]]},N=[0,-99,0];for(let V=0;V<130;V++){let P=this.tp[V];if(P&&P.on){let k=P.p||(P.p=[D(P,P.w),D(P,-P.w)]);N=k[0],A.setXYZ(V*2,...k[0]),A.setXYZ(V*2+1,...k[1])}else{let k=this.tp[V+1],H=k&&k.on?(k.p||(k.p=[D(k,k.w),D(k,-k.w)]))[0]:N;A.setXYZ(V*2,...H),A.setXYZ(V*2+1,...H)}}A.needsUpdate=!0,this.tr.visible=s==="ride"}if(this.props.visible){let A=n*.001;c.up.set(0,1,0),this.fp.forEach((N,V)=>{Math.abs(N[4]-o.s)>150||(c.position.set(N[0],N[1],N[2]),c.rotation.set(0,N[3]+Math.sin(A*7+V)*.35+Math.sin(A*13+V)*.22*this.sk.w.wind,Math.sin(A*9+V*2)*.09-(1-Math.min(1,this.sk.w.wind*2.5))*.9),c.scale.setScalar(1),c.updateMatrix(),this.flags.setMatrixAt(V,c.matrix))}),this.flags.instanceMatrix.needsUpdate=!0;let D=be(.15,.5,this.sk.w.rain);this.umb.visible=D>.01,this.sp.forEach((N,V)=>{let P=Math.abs(N[5]-o.s);if(P>150)return;let k=P<60?Math.abs(Math.sin(A*8+N[3]))*.45:Math.abs(Math.sin(A*3+N[3]))*.08;c.position.set(N[0],N[1]+.62*N[4]+k,N[2]),c.rotation.set(0,0,Math.sin(A*6+N[3])*.08),c.scale.setScalar(N[4]),c.updateMatrix(),this.crowdB.setMatrixAt(V,c.matrix),c.position.y+=.86*N[4],c.updateMatrix(),this.crowdH.setMatrixAt(V,c.matrix),D>.01&&V%5<3&&(c.position.y+=.34*N[4],c.rotation.z+=.1,c.scale.setScalar(N[4]*D),c.updateMatrix(),this.umb.setMatrixAt(V,c.matrix))}),this.umb.instanceMatrix.needsUpdate=this.umb.visible,this.crowdB.instanceMatrix.needsUpdate=this.crowdH.instanceMatrix.needsUpdate=!0}let _=gn(0,0,0),p=gn(0,0,0),d=62;this.bf+=(Math.max(o.boost>0?1:0,o.draft*.5)-this.bf)*Math.min(1,e*5);let v=a.head(o.s)+o.a*.45;this.hd=this.hd==null||this.first?v:Gt(this.hd,v,1-Math.exp(-e*8));let T=()=>{let A=(u?6.1:5.6)+o.v*.022+this.bf*.7,D=-Math.sin(this.hd),N=Math.cos(this.hd),V=a.ground(o.s,o.d),P=Gt(V,o.y,.75);_.set(-o.x-D*A,P+2.95,o.z-N*A);let k=9+o.v*.22,H=a.at(Math.min(a.len-5,o.s+k),o.d*.5),X=.62/(1+Math.pow(Math.abs($d(a.head(Math.min(a.len-5,o.s+k))-this.hd))*1.5,2));p.set(Gt(-o.x+D*10,-H[0],X),P+.9+xt(a.top(Math.min(a.len-5,o.s+14),0)-V+2.4,-4,4)*.35,Gt(o.z+N*10,H[1],X)),_.y=Math.max(_.y,a.grid(xt(-_.x,a.ox,a.ox+a.W),xt(_.z,a.oz,a.oz+a.D))+1.3),d=(u?65:55)+xt(o.v-14,0,28)*.5+this.bf*6},S=-(a.x0+a.x1)/2,R=(a.z0+a.z1)/2,M=a.elev(a.len/2),g=a.z1-a.z0+90,y=a.x1-a.x0+80,I=Math.tan(30*Math.PI/180),E=u?Math.max(g/2/I/.7,y/2/I/(this.w/this.h)):Math.max(g/2/I/(this.w/this.h),y/2/I);if(s==="end"){let A=a.head(o.s)+o.a,D=.45+Math.sin(n*22e-5)*.55,N=6.4,V=A+D;_.set(-o.x-Math.sin(V)*N,o.y+1.9,o.z+Math.cos(V)*N),_.y=Math.max(_.y,a.grid(xt(-_.x,a.ox,a.ox+a.W),xt(_.z,a.oz,a.oz+a.D))+1.1,a.ground(o.s,o.d)+1.4),p.set(-o.x,o.y+1.75,o.z),d=42,this.cam.up.set(0,1,0),o.pos<4&&Math.random()<e*26&&this.puff(-o.x+(Math.random()-.5)*7,o.y+5.5+Math.random(),o.z+(Math.random()-.5)*7,(Math.random()-.5)*2,-.5,(Math.random()-.5)*2,.09+Math.random()*.1,3,[this.cl.hot,this.cl.pale,this.cl.lit][Math.floor(Math.random()*3)],1.6)}else if(s==="map"){let A=Gt(1,.94,r);_.set(S,M+E*A,R+(u?E*.115:0)),p.set(S,M,R+(u?E*.085:0)),d=60,this.cam.up.set(0,0,u?-1:1),u||this.cam.up.set(1,0,0)}else if(s==="dive"){T();let A=be(0,1,r),D=Math.pow(A,.8),N=gn(S,M+E*.94,R+(u?E*.115:0)),V=gn(S,M,R+(u?E*.085:0)),P=_.y;_.lerpVectors(N,_,D),_.y=Gt(N.y,P,1-Math.pow(1-A,2.2)),p.lerpVectors(V,p,be(0,.55,r)),d=Gt(60,d,A);let k=u?gn(0,0,-1):gn(1,0,0);this.cam.up.copy(k.lerp(gn(0,1,0),be(.05,.6,r)).normalize())}else T(),this.cam.up.set(0,1,0);if(s==="ride"&&!this.first){let A=1-Math.exp(-e*14);this.cp.lerp(_,A),this.ct.lerp(p,1-Math.exp(-e*11))}else this.cp.copy(_),this.ct.copy(p);if(s==="ride"&&this.cp.distanceTo(_)>4&&this.cp.lerp(_,.5),s==="ride"){let A=-o.x-this.cp.x,D=o.z-this.cp.z,N=this.ct.x-this.cp.x,V=this.ct.z-this.cp.z,P=$d(Math.atan2(N,V)-Math.atan2(A,D)),k=u?.17:.35;if(Math.abs(P)>k){let H=Math.sign(P)*k-P,X=Math.cos(H),st=Math.sin(H);this.ct.x=this.cp.x+N*X+V*st,this.ct.z=this.cp.z-N*st+V*X}}this.shake=Math.max(0,this.shake-e*2.6);let F=this.shake*this.shake*.5+(s==="ride"&&!o.air?xt((o.v-24)/20,0,1)*.03*(o.dirt?1:3)+o.slide*.05:0);this.cam.position.copy(this.cp).add(gn((Math.random()-.5)*F,(Math.random()-.5)*F,0)),this.cam.lookAt(this.ct),this.fov=s!=="ride"?d:Gt(this.fov||d,d,Math.min(1,e*5)),this.cam.fov=this.fov,this.cam.updateProjectionMatrix(),s==="ride"&&this.cam.rotateZ(-o.lean*.13),this.sky.position.copy(this.cam.position),this.first=!1;let B=s==="ride"?xt((o.v-27)/12,0,1)*.3+this.bf*.35:0;this.m.air.opacity=B,this.airG.visible=B>.02,this.airG.visible&&(this.airG.position.set(this.cam.position.x,this.cam.position.y-1.6,this.cam.position.z),this.airG.rotation.set(0,-this.hd,0),this.ap.forEach((A,D)=>{A[2]-=e*(o.v*1.7+30),A[2]<-6&&(A[2]+=62),c.position.set(A[0],A[1]-A[2]*.12,A[2]),c.rotation.set(.12,0,0),c.scale.set(1,1,.5+o.v/34),c.updateMatrix(),this.air.setMatrixAt(D,c.matrix)}),this.air.instanceMatrix.needsUpdate=!0);for(let[A,D,N,V]of this.tiles){let P=this.cam.position.distanceTo(V.center)-V.radius>45;P!==(A.geometry===N)&&(A.geometry=P?N:D)}s==="end"?(this.vo=1,this.cam.setViewOffset(this.w,this.h*r,0,0,this.w,this.h)):this.vo&&(this.vo=0,this.cam.clearViewOffset(),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix()),this.sk.update(e,n,this.cam,o,m,s,this),this.r.render(this.s,this.cam),e>.024?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}};var zr=window.Native||null,Hi=180/Math.PI,sh=i=>(i%360+540)%360-180,Lt={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,fwd:0,n:0,live:!1,raw:0,p0:null,r0:0,w0:0,side:!1,over:!1,lf:1,rawL:0,q0:null,touch:{steer:0,gas:.45,id:null},has:()=>!!(zr&&zr.hasTilt&&zr.hasTilt()),on(i){this.has()&&zr.tiltOn(!!i),this.live=!1,this.v=null},useTilt(){return this.mode==="tilt"&&this.has()},clear(){this.p0=null,this.n=0},level(i,t,e){let[n,s,r]=i,a=Math.hypot(n,s,r)||1,o=Math.asin(xt(-n/a,-1,1))*Hi;this.side=Math.abs(o)>(t?28:46),this.over=!this.side&&r/a<-.3,this.p0=Math.atan2(r,s)*Hi,this.w0=Math.atan2(-n,s)*Hi,this.r0=e||Math.abs(o)>12?o:0,this.q0=t||null},blind(){return this.side&&!this.q0},read(i){if(!this.useTilt()){let p=this.touch,d=Math.min(1,i*14);this.steer=Gt(this.steer,p.steer,d),this.gas=Gt(this.gas,p.gas,d);return}let t=zr.tilt();if(!t)return;let e=t.split(",").map(Number),n=e.slice(0,3),s=e.length>6&&e.slice(3,7).every(Number.isFinite)&&Math.hypot(...e.slice(3,7))>.5?e.slice(3,7):null,[r,a,o]=n,l=Math.hypot(r,a,o);if(!(l>4))return;this.v=n.map(p=>p/l),this.q=s,this.live=!0,this.p0==null&&this.level(n,s);let c,h;if(this.side){if(c=sh(Math.atan2(-r,a)*Hi-this.w0),h=0,s&&this.q0){let[p,d,v,T]=this.q0,[S,R,M,g]=s,y=T*S-p*g-d*M+v*R,I=T*g+p*S+d*R+v*M;h=-sh(2*Math.atan2(y,I)*Hi)}}else c=this.rawL=Math.asin(xt(-r/l,-1,1))*Hi-this.r0,this.over&&(c*=this.lf),h=sh(Math.atan2(o,a)*Hi-this.p0);this.raw=h;let f=[32,24,17][this.sens],u=(p,d)=>Math.sign(p)*Math.max(0,Math.abs(p)-d),m=xt(u(c,1.5)/f,-1,1),x=u(h*(this.flip?-1:1),2),_=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(m)*Math.pow(Math.abs(m),1.18),this.gas=xt(x/(x>0?_:[15,12,9][this.sens]),-1,1)},settle(i,t){if(i&&(this.n=0),!this.useTilt()||!this.live||!this.v)return;if(this.n||(this.sv=[0,0,0],this.sq=this.q?[0,0,0,0]:null),this.n++,this.v.forEach((n,s)=>{this.sv[s]+=n}),this.sq&&this.q){let n=this.sq.reduce((s,r,a)=>s+r*this.q[a],0)<0?-1:1;this.q.forEach((s,r)=>{this.sq[r]+=s*n})}let e=this.sq?Math.hypot(...this.sq):0;this.level(this.sv,e>0?this.sq.map(n=>n/e):null,t)},centre(){if(!(!this.useTilt()||!this.v))if(this.side){let i=this.w0;this.level(this.v,this.q,!0),this.w0=i,this.side=!0}else this.p0=Math.atan2(this.v[2],this.v[1])*Hi}};var it=i=>document.querySelector(i),kn=window.Native||null,Xi=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),x_=i=>Math.round(i).toLocaleString("en-GB"),mi=["","1st","2nd","3rd","4th","5th","6th"],Wi=(i,t)=>{try{let e=kn?kn.load(i):localStorage.getItem("hh_"+i);return e?JSON.parse(e):t}catch{return t}},yn=(i,t)=>{try{let e=t==null?"":JSON.stringify(t);kn?kn.save(i,e):localStorage.setItem("hh_"+i,e)}catch{}},U={best:Wi("times",{}),own:Wi("own",[]),mute:Wi("mute",!1),lg:Object.assign({open:0,s:{}},Wi("league",{})),set:Object.assign({mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0,over:1},Wi("set",{})),look:Object.assign({},Od,Wi("look",{})),face:Wi("face",null),seen:Wi("seen3",0),mode:"",M:null,r:null},__=i=>{let t=parseInt(Nn[i.pal].sky[1].slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11<107},nn=i=>{kn&&kn.haptic(i)},ll=()=>{Lt.mode=U.set.mode,Lt.sens=U.set.sens,Lt.flip=U.set.flip,Lt.fwd=U.set.fwd,Lt.lf=U.set.over};ll();var Zd=["Mount Scribble","Wobble Ridge","Squiggle Peak","Mount Kerfuffle","Zigzag Pass","Biro Bluff","Mount Rumpus","Wallop Hill","Mount Smudge","Wonky Alp"],rh=new Map,Vr=i=>(rh.has(i.id)||rh.set(i.id,i.prof?vl(i.prof):_l(i.seed,i.diff,i.len)),rh.get(i.id)),ah=new Map,cl=i=>(ah.has(i.id)||ah.set(i.id,i.prof||Fh(Vr(i))),ah.get(i.id)),tf=i=>fs(i)||U.own.find(t=>t.id===i),mh=i=>i.seed||[...i.id].reduce((t,e)=>t*31+e.charCodeAt(0)|0,7),Gr=i=>i>=60?Math.floor(i/60)+":"+(i%60).toFixed(1).padStart(4,"0"):i.toFixed(1)+" s";var $s=i=>U.lg.s[i]||(U.lg.s[i]={round:0,pts:{},res:[],best:0}),ef=()=>yn("league",U.lg);function gh(i){let t=$s(i);return["You",...xn[i].riders].map((n,s)=>({name:n,me:!s,p:t.pts[n]||0,w:(t.wins||{})[n]||0,i:s})).sort((n,s)=>s.p-n.p||s.w-n.w||s.me-n.me||n.i-s.i)}var nf=(i,t)=>`<ol class="table">${i.map(e=>`<li class="${e.me?"me":""}">${e.c?`<i style="background:${e.c}"></i>`:""}<b>${Xi(e.name)}</b>${t(e)}</li>`).join("")}</ol>`;function sf(i,t,e,n){let s=Math.min(devicePixelRatio||1,2),r=e*1.42;i.width=Math.round(e*s),i.height=Math.round(r*s);let a=i.getContext("2d");a.scale(s,s),js(a,e,r,Object.assign({pal:Nn[t.pal],S:{prof:cl(t)},seed:Math.abs(mh(t)),name:t.name},n))}var ch=[];function rf(){let i=ch.shift();i&&i[0].isConnected&&sf(i[0],i[1],220),ch.length&&setTimeout(rf,12)}var Zs=i=>{document.body.className=i},Hr=i=>{clearTimeout(U.wake),kn&&kn.keepOn(i)};function Ri(){U.after=!1,Hr(!1),U.mode="home",Wt.hush(),Lt.on(!1),Zs("home");let i=it("#home"),t=(a,o)=>{let l=U.best[a.id];return`<button class="card" data-p="${a.id}" ${o?'data-locked="1"':""}><canvas></canvas><span class="cap">${o?"":l?`${mi[l.p]}, ${Gr(l.t)}`:"Not raced yet"}</span></button>`},e=Math.min(U.lg.open,4),n=$s(e),s=xn[e],r=n.round>=4;i.innerHTML=`<header><h1>Doodlehorn</h1><button class="snd" id="gear">Settings</button></header>
  <button class="hero" id="lgo"><canvas id="hero"></canvas><span><b>${s.name}</b>${r?"Season finished. See the table":`Round ${n.round+1} of 4: ${Xi(s.rounds[n.round].name)}`}</span></button>
  <button class="hero small" id="draw"><canvas id="hero2"></canvas><span><b>Draw your own track</b>Your line becomes the course</span></button>
  <button class="mine" id="ride"><img id="face" alt=""><span><b>${Xi(U.look.name||"Your rider")} ${U.look.num}</b>Change your rider and bike</span></button>
  <h2>Leagues</h2><div class="lgs">${xn.map((a,o)=>{let l=$s(o),c=o>U.lg.open;return`<button class="lg" data-l="${o}" ${c?'data-locked="1"':""}><b>${a.name}</b><span>${c?`Finish in the top 3 of the ${xn[o-1].name}`:l.best?`Best season: ${mi[l.best]}`:a.blurb}</span></button>`}).join("")}</div>
  ${U.own.length?`<h2>Your tracks</h2><div class="grid">${U.own.map(a=>t(a)).join("")}</div>`:""}
  <h2>Single race</h2><div class="grid">${xn.map((a,o)=>o<=U.lg.open?a.rounds.map((l,c)=>t(fs(Kr(o,c)))).join(""):"").join("")}</div>`;{let a=JSON.stringify(U.look),o=()=>{U.mode==="home"&&it("#face")&&(it("#face").src=U.face.u)};U.face&&U.face.k===a?o():setTimeout(()=>{U.mode==="home"&&(_h(),U.face={k:a,u:me.snap(U.look)},yn("face",U.face),o())},350)}ch=[...i.querySelectorAll(".card")].map(a=>[a.querySelector("canvas"),tf(a.dataset.p)]),rf();for(let[a,o]of[["#hero",fs(Kr(e,Math.min(3,n.round)))],["#hero2",{pal:7,prof:Array.from({length:Ve},(l,c)=>.14+.7*Math.exp(-(((c/Ve-.3)/.09)**2))+.45*Math.exp(-(((c/Ve-.66)/.08)**2))),id:"h2"}]]){let l=it(a),c=l.clientWidth||360,h=l.clientHeight||190,f=Math.min(devicePixelRatio||1,2);l.width=c*f,l.height=h*f;let u=l.getContext("2d");u.scale(f,f),js(u,c,h,{pal:Nn[o.pal],S:{prof:cl(o)},seed:4,sunY:.3,skier:!1})}}function qi(i,t,e){U.after=!!e,U.mode="league",U.l=i,Zs(e?"page after":"page");let n=xn[i],s=$s(i),r=gh(i),a=s.round>=4;it("#page").innerHTML=`<div class="wrap"><div class="res">${t||""}<h1>${n.name}</h1><p class="score">${a?"Season finished":s.round?`After ${s.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${i<4?"move up":"take a medal"}.`}</p></div>
  <div class="full">${nf(r,o=>`<span>${o.p} pts</span>`)}</div>
  <ul class="rounds">${n.rounds.map((o,l)=>`<li class="${l===s.round?"now":""}"><b>${Xi(o.name)}</b><span>${s.res[l]?mi[s.res[l]]:l===s.round?"Next":""}</span></li>`).join("")}</ul>
  <div class="info">${a?`${i<4&&U.lg.open>i?`<button class="btn" id="up">Go to the ${xn[i+1].name}</button>`:""}<button class="btn ${i<4&&U.lg.open>i?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${s.round+1}</button>`}<div class="links"><button id="hm">Home</button></div></div></div>`,it("#page").scrollTop=0,it("#go")&&(it("#go").onclick=()=>Wr(fs(Kr(i,s.round)),{league:i})),it("#re")&&(it("#re").onclick=()=>{U.lg.s[i]={round:0,pts:{},res:[],best:s.best},ef(),qi(i,"",e)}),it("#up")&&(it("#up").onclick=()=>qi(i+1,"",e)),it("#hm").onclick=Ri}function hl(i,t){U.after=!!t,U.mode="page",U.p=i,Zs(t?"page after":"page");let e=U.best[i.id],n=!!i.prof,s=Ks(Vr(i)).corners.reduce((a,o)=>(a[o.level]++,a),[0,0,0]);it("#page").innerHTML=`<div class="wrap">${t?`<div class="res"><h1>${t.pos===1?"You won!":mi[t.pos]+" place"}</h1><p class="score">${Gr(t.time)}${t.record?", your fastest yet":""}</p></div><div class="side">${nf(t.table,a=>`<span>${a.t}</span>`)}</div>`:'<canvas id="big"></canvas>'}
  <div class="info">${t&&t.league!=null?"":xh(s)}${e&&!t?`<p class="score">Best: ${mi[e.p]} in ${Gr(e.t)}</p>`:""}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t?"Race again":"Race it"}</button>`}<button class="btn alt" id="sh">Share the poster</button>
  <div class="links">${n?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div></div>`,it("#page").scrollTop=0;let r=e?`${mi[e.p]} place   ${Gr(e.t)}`:`${x_(Vr(i).length*3)} m, ${s[0]+s[1]+s[2]} corners`;it("#big")&&sf(it("#big"),i,340,{foot:r}),it("#tb")&&(it("#tb").onclick=()=>qi(t.league,t.news,!0)),it("#go")&&(it("#go").onclick=()=>Wr(i,{quick:!!t})),it("#hm").onclick=Ri,it("#sh").onclick=()=>{let a=document.createElement("canvas");a.width=1080,a.height=1534,js(a.getContext("2d"),1080,1534,{pal:Nn[i.pal],S:{prof:cl(i)},seed:Math.abs(mh(i)),name:i.name,foot:r});let o=a.toDataURL("image/png");if(kn)kn.shareFile("Doodlehorn "+i.name.replace(/[^\w ]/g,"")+".png","image/png",o.split(",")[1]);else{let l=document.createElement("a");l.href=o,l.download="Doodlehorn.png",l.click()}},n&&(it("#rn").onclick=()=>Jd("Name your track",i.name,a=>{i.name=a,yn("own",U.own),hl(i,t)}),it("#dl").onclick=()=>Jd("Delete "+i.name+"?",null,()=>{U.own=U.own.filter(a=>a!==i),yn("own",U.own),delete U.best[i.id],yn("times",U.best),Ri()}))}var xh=i=>`<p class="cor"><i class="g"></i>${i[0]} flat out<i class="a"></i>${i[1]} ease off<i class="r"></i>${i[2]} brake</p>`,We=it("#ask");function Jd(i,t,e){We.innerHTML=`<form method="dialog"><h2>${Xi(i)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${Xi(t)}" aria-label="Name" autocomplete="off">`:"<p>The drawing and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no">Cancel</button></form>`,We.showModal(),t!=null&&it("#nm").select(),it("#ok").onclick=()=>{let n=t!=null?it("#nm").value.trim():1;We.close(),n&&e(n)},it("#no").onclick=()=>We.close()}function ol(){let i=U.set,t=(e,n)=>`<div class="seg">${n.map(([s,r])=>`<button type="button" data-k="${e}" data-v='${JSON.stringify(s)}' aria-pressed="${i[e]===s}">${r}</button>`).join("")}</div>`;We.innerHTML=`<form method="dialog"><h2>Settings</h2><p class="lb">Controls</p>${t("mode",[["tilt","Tilt"],["touch","Touch"]])}${Lt.has()?"":'<p class="nt">This phone has no motion sensor, so touch is used.</p>'}<p class="lb">Tilt sensitivity</p>${t("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}${Lt.has()?'<button type="button" class="btn alt" id="tn">Set up tilt again</button>':""}<p class="lb">Steering help</p>${t("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button type="button" data-m="0" aria-pressed="${!U.mute}">On</button><button type="button" data-m="1" aria-pressed="${U.mute}">Off</button></div><button class="btn" id="ok">Done</button></form>`,We.open||We.showModal(),it("#tn")&&(it("#tn").onclick=()=>ul(()=>ol())),We.querySelectorAll(".seg button").forEach(e=>e.onclick=()=>{e.dataset.m?(U.mute=e.dataset.m==="1",Wt.mute(U.mute),yn("mute",U.mute)):(i[e.dataset.k]=JSON.parse(e.dataset.v),e.dataset.k==="sens"&&(i.fwd=0),yn("set",i),ll()),ol()})}var _h=()=>me||(me=new sl(it("#gl"))),Qe={tab:"Rider",yaw:.5,to:.5,zoom:0},Kd={Rider:[.55,.8],Helmet:[.75,1],Kit:[2.5,.3],Bike:[1.25,0],Name:[2.95,.62]},v_={Rider:[["Rider","body",["Man","Woman"]],["Skin","skin",Hs],["Hair","hair",Fd],["Hair colour","hairC",Br]],Helmet:[["Style","helmet",Ud],["Colour","hel",xe],["Stripes","hel2",xe]],Kit:[["Jersey pattern","pat",Nd],["Jersey","jer",xe],["Second colour","jer2",xe],["Bottoms","legs",["Trousers","Shorts"]],["Bottoms colour","leg",xe],["Gloves and shoes","glove",xe]],Bike:[["Frame","frame",xe],["Forks and wheels","trim",xe]]},y_=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],M_=["Black","Dark brown","Light brown","Blonde","Ginger","Grey","Pink","Blue"];function af(){U.mode="gar",Zs("gar"),_h(),it("#gar").innerHTML='<div id="turn"></div><button class="back" id="gb">Done</button><button class="back paint" id="gr">Surprise me</button><div class="bench"><div class="tabs" role="tablist"></div><div class="opts"></div></div>',it("#gb").onclick=Ri,it("#gr").onclick=()=>{rl(Jc(Math.random,{name:U.look.name,num:U.look.num,body:U.look.body,skin:U.look.skin})),Wt.init(),Wt.tick(1),hh()};let i=it("#turn"),t=null;i.onpointerdown=e=>{t=e.clientX;try{i.setPointerCapture(e.pointerId)}catch{}},i.onpointermove=e=>{t!=null&&(Qe.to+=(e.clientX-t)*.012,Qe.yaw=Qe.to,t=e.clientX)},i.onpointerup=i.onpointercancel=()=>{t=null},Qe.tab="Rider",Qe.yaw=-.6,hh(!0)}var rl=i=>{U.look=i,yn("look",i)};function hh(i){let t=U.look,e=it(".opts"),n=e.scrollTop;if(i){let[r,a]=Kd[Qe.tab];Qe.to=r+Math.round((Qe.yaw-r)/6.2832)*6.2832,Qe.zoom=a}it(".tabs").innerHTML=Object.keys(Kd).map(r=>`<button role="tab" aria-selected="${r===Qe.tab}" data-t="${r}">${r}</button>`).join(""),e.innerHTML=Qe.tab==="Name"?`<p class="lb">Name on your back</p><input id="gn" maxlength="10" value="${Xi(t.name)}" aria-label="Name on your back" autocomplete="off" autocapitalize="characters"><p class="lb">Race number</p><div class="num"><button data-n="-1" aria-label="Lower">\u2212</button><input id="gm" inputmode="numeric" maxlength="2" value="${t.num}" aria-label="Race number"><button data-n="1" aria-label="Higher">+</button></div>`:v_[Qe.tab].map(([r,a,o])=>`<p class="lb">${r}</p><div class="${o[0][0]==="#"?"sw":"chips"}">${o.map((l,c)=>l[0]==="#"?`<button data-k="${a}" data-i="${c}" aria-pressed="${t[a]===c}" aria-label="${o===xe?y_[c]:o===Br?M_[c]:"Skin tone "+(c+1)}"><i style="background:${l}"></i></button>`:`<button data-k="${a}" data-i="${c}" aria-pressed="${t[a]===c}">${l}</button>`).join("")}</div>`).join(""),e.scrollTop=i?0:n,it(".tabs").onclick=r=>{let a=r.target.closest("button");a&&(Qe.tab=a.dataset.t,hh(!0))},e.onclick=r=>{let a=r.target.closest("button");if(a&&(a.dataset.k&&(rl(Object.assign({},U.look,{[a.dataset.k]:+a.dataset.i})),nn(0),e.querySelectorAll(`[data-k="${a.dataset.k}"]`).forEach(o=>o.setAttribute("aria-pressed",o===a))),a.dataset.n)){let o=(U.look.num+ +a.dataset.n)%100||(a.dataset.n>0?1:99);s(o),it("#gm").value=o}};let s=r=>rl(Object.assign({},U.look,{num:r}));it("#gn")&&(it("#gn").oninput=r=>rl(Object.assign({},U.look,{name:r.target.value.toUpperCase().trim()})),it("#gm").oninput=r=>{let a=parseInt(r.target.value.replace(/\D/g,""),10);a>0&&s(a)},it("#gm").onblur=r=>{r.target.value=U.look.num})}var jt={prof:null},oh=i=>.12+.62*Math.exp(-Math.pow((i-.36)/.1,2))+.42*Math.exp(-Math.pow((i-.68)/.09,2));function b_(){U.mode="draw",Zs("rec"),jt.prof=new Float32Array(Ve),jt.any=!1,jt.dirty=!0,jt.cs=[],jt.t0=performance.now(),jt.pal=jt.pal==null?Math.floor(Math.random()*Nn.length):(jt.pal+1)%Nn.length,it("#rec").innerHTML='<canvas id="live"></canvas><button class="back" id="rb">Back</button><button class="back paint" id="pal">Change colours</button><div class="deck"><p id="rt"></p><button class="btn" id="up" disabled>Race it</button><button class="btn alt" id="cl" disabled>Start again</button></div>',jd(),lh(),it("#rb").onclick=Ri,it("#pal").onclick=()=>{jt.pal=(jt.pal+1)%Nn.length,jd(),jt.dirty=!0},it("#cl").onclick=()=>{jt.prof.fill(0),jt.any=!1,jt.dirty=!0,jt.cs=[],jt.t0=performance.now(),lh()},it("#up").onclick=A_;let i=it("#live"),t=null,e=-1,n=a=>{let o=i.getBoundingClientRect(),l=(a.clientX-o.left)/o.width,c=(a.clientY-o.top)/o.height;return[xt(l,0,1)*(Ve-1),xt((.79-c)/.56,0,1)]},s=(a,o)=>{let l=Math.max(1,Math.ceil(Math.abs(o[0]-a[0])));for(let c=0;c<=l;c++)jt.prof[xt(Math.round(a[0]+(o[0]-a[0])*c/l),0,Ve-1)]=a[1]+(o[1]-a[1])*c/l},r=a=>{let o=bl(a[1]),l=performance.now();a[1]<.035||o===e&&l-jt.st<260||l-(jt.st||0)<55||(e=o,jt.st=l,Wt.c&&(Wt.tone(o,Wt.c.currentTime,.5,.16,"sine",1),Wt.tone(o*2,Wt.c.currentTime,.2,.05,"triangle")),nn(0))};i.onpointerdown=a=>{Wt.init();try{i.setPointerCapture(a.pointerId)}catch{}t=n(a),jt.any=!0,jt.cs=[],s(t,t),jt.dirty=!0,r(t)},i.onpointermove=a=>{if(!t)return;let o=a.getCoalescedEvents?a.getCoalescedEvents():[];for(let l of o.length?o:[a]){let c=n(l);s(t,c),t=c}jt.dirty=!0,r(t)},i.onpointerup=i.onpointercancel=()=>{if(t=null,e=-1,jt.any){let a=Ks(vl(uh(jt.prof))),o=uh(jt.prof);jt.prof.reduce((l,c)=>l+(c>.03?1:0),0)>Ve*.6&&jt.prof.set(o),jt.cs=a.corners.map(l=>[a.pz[Math.round(l.apex/3)]/1250,l.level])}jt.dirty=!0,lh()}}var jd=()=>{let i=Nn[jt.pal],t=it("#rec").style;t.setProperty("--ink",i.ink),t.setProperty("--hot",i.hot),t.setProperty("--lit",i.pale);let e=parseInt(i.hot.slice(1),16),n=(e>>16)*.3+(e>>8&255)*.59+(e&255)*.11;t.setProperty("--bt",n>150?i.ink:"#fff")};function lh(){let i=jt.prof.reduce((n,s)=>n+(s>.03?1:0),0),t=i>Ve*.6,e=[0,0,0];jt.cs.forEach(n=>e[n[1]]++),it("#up").disabled=!t,it("#cl").disabled=!jt.any,it("#rt").innerHTML=jt.any?t?jt.cs.length?xh(e):"Dead straight. Add some curves for corners.":"Keep going, right across":"Your line is the track. Gentle curves are fast, sharp peaks are hairpins."}var S_=["#35d07f","#ffc23c","#ff4b3a"];function w_(i){let t=it("#live"),e=t.clientWidth,n=t.clientHeight,s=Math.min(devicePixelRatio||1,1.5);if(!e||!jt.dirty&&jt.any)return;(t.width!==Math.round(e*s)||t.height!==Math.round(n*s))&&(t.width=Math.round(e*s),t.height=Math.round(n*s)),jt.dirty=!1;let r=t.getContext("2d"),a=Nn[jt.pal];r.setTransform(s,0,0,s,0,0),js(r,e,n,{pal:a,S:{prof:jt.prof},seed:9,sunY:.2,skier:!1});let o=(l,c,h,f,u)=>{r.strokeStyle=u,r.lineWidth=f,r.beginPath();for(let m=0;m<=160;m++){let x=T_(c,h,m/160),_=l(x);_>.02&&r.lineTo(x*e,n*(.79-.56*_))}r.stroke()};if(r.lineCap=r.lineJoin="round",jt.any){let l=c=>jt.prof[xt(Math.round(c*(Ve-1)),0,Ve-1)];o(l,0,1,11,a.ink),o(l,0,1,6,a.d0);for(let[c,h]of jt.cs)c<0||c>1||(r.fillStyle=S_[h],r.strokeStyle=a.ink,r.lineWidth=3,r.beginPath(),r.arc(c*e,n*(.79-.56*l(c)),9,0,7),r.fill(),r.stroke())}else{let l=Math.min(1,(i-jt.t0)/2600%1.35);r.setLineDash([1,13]),o(oh,.06,.94,5,a.ink),r.setLineDash([]),o(oh,.06,.06+.88*l,7,a.ink);let c=.06+.88*l;r.fillStyle=a.hot,r.lineWidth=3,r.beginPath(),r.arc(c*e,n*(.79-.56*oh(c)),13,0,7),r.fill(),r.stroke()}}var T_=(i,t,e)=>i+(t-i)*e;function uh(i){let t=Float32Array.from(i),e=-1;for(let n=0;n<Ve;n++)if(i[n]>.02){if(e<0)t.fill(i[n],0,n);else for(let s=e+1;s<n;s++)t[s]=i[e]+(i[n]-i[e])*(s-e)/(n-e);e=n}return e>=0&&t.fill(i[e],e),Array.from(t,(n,s)=>+((t[Math.max(0,s-1)]+2*n+t[Math.min(Ve-1,s+1)])/4).toFixed(3))}function A_(){let i={id:"d"+Date.now().toString(36),name:"",pal:jt.pal,prof:uh(jt.prof)};for(let t=0;t<20&&(!i.name||U.own.some(e=>e.name===i.name));t++)i.name=Zd[Math.floor(Math.random()*Zd.length)];nn(2),U.own.unshift(i),U.own.length>60&&(U.own.length=60),yn("own",U.own),Wr(i,{})}var me=null,dh=0,Ys=0,ke={t:0,n:0},E_=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],R_=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"],of="On your side, this phone can't feel you tip it forward. Roll back a little, or switch to touch in Settings.";function ul(i){let t=0,e=0,n=0,s=1,r=0,a=0,o=!1;Lt.clear(),Lt.on(!0),We.innerHTML='<div class="tune"><h2></h2><p></p><div class="gauge"><i></i><b></b></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button></div>',We.open||We.showModal();let l=We.querySelector("h2"),c=We.querySelector("p"),h=We.querySelector(".gauge i"),f=it("#ok"),u=(d,v,T)=>{l.textContent=d,c.textContent=v,f.textContent=T||"",f.hidden=!T},m=()=>{o||(o=!0,cancelAnimationFrame(r),We.removeEventListener("close",m),We.open&&We.close(),Lt.on(!1),i&&i())},x=()=>{t=0,u("Set up tilt","Hold the phone the way you want to ride, then press the button.","This is comfortable")},_=()=>Lt.raw;x();let p=d=>{r=requestAnimationFrame(p);let v=Math.min(.05,(d-a)/1e3||0);if(a=d,Lt.read(v),t!==1)return;let T=_();h.style.width=Math.min(100,Math.abs(T)/12*100)+"%",Math.abs(T)>7?(Math.sign(T)!==s&&(s=Math.sign(T),e=0,n=0),e+=v,n=Math.max(n,Math.abs(T)),e>.6&&(t=2,U.set.flip=s<0,U.set.fwd=xt(n*.8,7,16),U.set.tuned=1,U.set.mode="tilt",yn("set",U.set),ll(),nn(2),Wt.tick(1),h.style.width="100%",u("Got it","That now makes you go faster. Tip the other way to brake, and lean left or right to steer.","Ready to ride"),it("#no").textContent="Do it again")):e=0};r=requestAnimationFrame(p),f.onclick=()=>{if(t===0){if(!Lt.live){c.textContent="No tilt reading yet. Give the phone a little move and try again.";return}if(Lt.level(Lt.v,Lt.q,!0),Lt.blind()){c.textContent=of;return}t=1,e=0,n=0,u("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")}else m()},it("#no").onclick=()=>{t===2?(it("#no").textContent="Skip",h.style.width="0",x()):(U.set.tuned=1,yn("set",U.set),m())},We.addEventListener("close",m)}function Wr(i,t){if(t=t||{},Lt.useTilt()&&!U.set.tuned)return Wt.init(),ul(()=>Wr(i,t));U.fc=ih(U.fc&&U.fc.now),U.after=!1,clearTimeout(U.wake),Wt.init(),Zs("run"),U.mode="load",U.p=i,U.o=t,it("#hud").className="",it("#hud").style.setProperty("--o",Nn[i.pal].ink);let e=Ks(Vr(i)).corners.reduce((n,s)=>(n[s.level]++,n),[0,0,0]);it("#hud").innerHTML=`<div class="top"><b id="ps">6th</b><button id="quit">Leave</button><b id="sp">0<small>km/h</small></b></div><div id="bar">${[5,4,3,2,1,0].map(n=>`<i data-i="${n}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><div id="intro"><h1>${Xi(i.name)}</h1>${t.league!=null?`<p>${xn[t.league].name}, round ${$s(t.league).round+1}</p>`:""}<p class="wx">${qd(U.fc.now,__(i))}${ds[U.fc.now].rain>.4?". Slippery track, brake early":""}</p>${xh(e)}</div><div id="tip"></div><div id="ball"><i></i></div><button id="cen">Reset tilt</button><div id="rdy" hidden></div>`,it("#quit").onclick=()=>{fh()||lf()},it("#cen").onclick=()=>{Lt.centre(),nn(1),pi("Tilt reset")},setTimeout(()=>{if(U.mode!=="load")return;(!U.M||U.Mid!==i.id)&&(U.M=Lh(Vr(i),Math.abs(mh(i))%9973+1),U.Mid=i.id),_h();let n=i.l==null,s=n&&U.best[i.id]?1:0,r=n?U.lg.open:i.l,a=Uh(r,n?-.01+.01*s:0);me.load(U.M,Nn[i.pal],[U.look,...Kc(a.map(o=>o.name),U.look)]),me.sk.plan(U.fc),U.wt2=0,U.race=new Yr(U.M,a,Date.now()%9999,U.set.help?.55:.2),U.r=U.race.me,U.over=0,U.lastPos=6,Lt.on(!0),Lt.clear(),U.cal=!1,Lt.touch.steer=0,Lt.touch.gas=.45,it("#ball").hidden=it("#cen").hidden=!Lt.useTilt(),document.querySelectorAll("#bar i").forEach(o=>{o.style.background=me.tint[o.dataset.i]}),Hr(!0),t.quick?(it("#intro").hidden=!0,me.u.front.value=1e6,vh()):(U.mode="map",ke.t=0,Wt.voice(Oh(cl(i))),setTimeout(()=>{U.mode==="map"&&Wt.whole(1)},60))},40)}var lf=()=>{yh(),U.o.league!=null?qi(U.o.league):Ri()};function vh(){U.mode="ready",dl(!1)}function fh(){return U.mode==="ride"?(ph(),!0):U.mode==="count"?(U.mode="ride",ph(),!0):U.mode==="grid"?(vh(),!0):!1}function ph(){U.mode!=="ride"||U.r.done||(U.mode="pause",U.pn=performance.now(),Wt.c&&Wt.c.suspend(),dl(!0))}function dl(i){let t=it("#rdy"),e=Lt.useTilt();U.cs=0,clearTimeout(U.wake),U.wake=setTimeout(()=>Hr(!1),3e5),it("#hud").classList.remove("go"),it("#quit").hidden=i,it("#quit").textContent="Leave",it("#cen").hidden=it("#ball").hidden=!0,it("#tip").textContent="",it("#msg").className="",it("#msg").textContent="",it("#note").className="",t.innerHTML=`<div class="rw">${e?'<div id="lvl"><i></i></div>':""}<div><h2>${i?"Paused":"Ready?"}</h2><p id="rm">${e?"Stand, sit or lie down. If you've moved, hold the phone how you like it and calibrate.":i?"Take your time.":"Drag to steer. Drag up to go faster, down to brake."}</p></div></div><button class="btn" id="rg">${i?"Carry on":"Start race"}</button>${e?'<button class="btn alt" id="rc">Calibrate</button>':""}<div class="links">${e?'<button id="rs">Set up tilt again</button>':""}${i?'<button id="rl">Leave race</button>':""}</div>`,t.hidden=!1,it("#rg").onclick=()=>{U.cs||(t.hidden=!0,it("#quit").hidden=!1,it("#quit").textContent="Pause",it("#cen").hidden=it("#ball").hidden=!Lt.useTilt(),it("#hud").classList.add("go"),Hr(!0),Wt.c&&Wt.c.resume(),U.mode=i?"count":"grid",ke.t=0,ke.n=4)},e&&(it("#rc").onclick=()=>{if(!Lt.live){it("#rm").textContent="No tilt reading yet. Give the phone a little move and try again.";return}U.cs||(U.cs=1,U.ct=0,it("#rm").textContent="Hold still...",it("#rc").disabled=it("#rg").disabled=!0)},it("#rs").onclick=()=>ul(()=>{Lt.clear(),Lt.on(!0),U.cal=!1,dl(i)})),i&&(it("#rl").onclick=()=>{Wt.c&&Wt.c.resume(),lf()})}function Qd(i){if(!Lt.useTilt()||We.open)return;Lt.read(i);let t=it("#lvl i");if(t&&(t.style.transform=`translate(${Lt.steer*27}px,${-Lt.gas*27}px)`,it("#lvl").className=Lt.gas>.12?"go":Lt.gas<-.12?"br":""),U.cs===2){let e=Lt.rawL,n=Math.sign(e);Math.abs(e)<8||n!==U.csn?(U.ct=0,U.csn=n):(U.ct+=i)>.45&&(U.set.over=n,yn("set",U.set),ll(),U.cs=0,U.cal=!0,nn(2),it("#rm").textContent="Done. That now steers right. Bring it back to level to start.",it("#rc").disabled=it("#rg").disabled=!1);return}if(U.cs&&(Lt.settle(U.ct===0,!0),U.ct+=i,U.ct>.8)){if(Lt.over){U.cs=2,U.ct=0,nn(1),it("#rm").textContent="You're on your back. Now lean the phone to the right and hold it.";return}U.cs=0,U.cal=!Lt.blind(),nn(2),it("#rm").textContent=U.cal?"Done. This is now level. Tip and lean to try it.":of,it("#rc").disabled=it("#rg").disabled=!1}}function yh(){Wt.hush(),Lt.on(!1),clearTimeout(U.wake),U.wake=setTimeout(()=>Hr(!1),9e4)}function pi(i,t){let e=it("#msg");e&&(e.innerHTML=i,e.className="",e.offsetWidth,e.className="pop "+(t||""))}function C_(i){let t=U.r,e=s=>{me.shake=Math.max(me.shake,s)};for(let[s,r]of i){if(s!==t){Math.abs(s.s-t.s)<45&&r[0]==="crash"?(me.burst(s,40,8),Wt.thud(.25),s.s>t.s&&pi(s.name+" is down")):r[0]==="wall"&&Math.abs(s.s-t.s)<30&&me.burst(s,6,4);continue}if(r[0]==="land")r[1]>.4&&(Wt.thud(xt(r[1]*.34,.12,.6)),e(xt(r[1]*.42,0,.8)),me.burst(t,24,6)),r[2]&&(Wt.boost(),pi("Boost"));else if(r[0]==="bump"){let a=performance.now();a-(U.bt||0)>260&&(U.bt=a,Wt.clash(),nn(2),e(.6),me.sparks(t))}else if(r[0]==="wall"){let a=performance.now();a-(U.wt||0)>260&&(U.wt=a,Wt.thud(.4),nn(2),e(.8),me.burst(t,22,6))}else if(r[0]==="crash")Wt.thud(.65),nn(3),me.shake=1.3,me.burst(t,80,10),pi(r[1]==="bales"?"Into the bales":"Wipeout","bad");else if(r[0]==="finish"){Wt.end(t.pos<4),nn(3),pi(t.pos===1?"You won!":mi[t.pos]+" place"),U.over=3,Wt.band=!1;for(let a=0;a<60;a++)me.puff(-t.x+(Math.random()-.5)*18,t.y+8+Math.random()*3,t.z+(Math.random()-.5)*18,(Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5,.3+Math.random()*.3,2+Math.random(),[me.cl.hot,me.cl.pale,me.cl.ink][a%3],3)}}let n=t.pos;if(n!==U.lastPos&&!t.done){let s=performance.now();n<U.lastPos&&t.t>3&&s-(U.pt||0)>1500&&(U.pt=s,pi(n===1?"You lead!":"Up to "+mi[n])),U.lastPos=n;let r=it("#ps");r.textContent=mi[n],r.classList.remove("hop"),r.offsetWidth,r.classList.add("hop")}}function I_(){let i=U.r,t=it("#note"),e=i.done?null:Nh(U.M,i);if(!e){t.className="",U.nc=null;return}let{c:n,dist:s}=e,r=Math.sqrt(n.v*n.v*.94*$r(i.w)+22*Zr(i.w)*Math.max(0,s+(n.apex-n.a)*.5-4)),a=n.level===0&&!(i.w>.35)?"g":i.v>r?"r":i.v>r*.86||n.level===2?"a":"g";if(U.nc!==n){U.nc=n;let c=n.angle>1.75?2:n.angle>.85?1:0;it("#na").setAttribute("d",E_[c]),it("#nh").setAttribute("d",R_[c]),t.querySelector("svg").style.transform=n.dir<0?"scaleX(-1)":"",n.level===2&&(Wt.tick(0),nn(0))}t.className="on "+a;let o=a==="r"?"Brake!":n.level===0?a==="a"?"Ease off":"Flat out":n.level===1?"Ease off":"Slow",l=t.querySelector("b");l.textContent!==o&&(l.textContent=o),a==="r"&&U.warn!==n&&(U.warn=n,Wt.tick(1),nn(1))}function cf(){yh();let i=U.race,t=U.r,e=U.p,n=U.o.league;t.steer=t.gas=0;for(let c=0;c<7200&&i.riders.some(h=>!h.done);c++)i.step(1/60);let s=i.order(),r=s[0].time,a=U.best[e.id],o=!a||t.time<a.t;U.best[e.id]={p:Math.min(t.pos,a?a.p:6),t:Math.min(t.time,a?a.t:1e9)},yn("times",U.best);let l={pos:t.pos,time:t.time,record:o&&!!a,league:n,table:s.map((c,h)=>({name:c.name,me:c===t,c:me.tint[c.id],t:n!=null?`+${Ml[h]} pts`:c.done?h?"+"+(c.time-r).toFixed(1):Gr(r):""}))};if(n!=null){let c=$s(n);if(s.forEach((h,f)=>{c.pts[h.name]=(c.pts[h.name]||0)+Ml[f],f||(c.wins=c.wins||{},c.wins[h.name]=(c.wins[h.name]||0)+1)}),c.res[c.round]=t.pos,c.round++,c.round>=4){let h=gh(n).findIndex(u=>u.me)+1,f=h<=Jr&&U.lg.open===n;c.best=Math.min(h,c.best||6),f&&n<4&&(U.lg.open=n+1),l.news=`<p class="news ${h<=Jr?"good":""}">${h===1?"Champion!":mi[h]+" overall."} ${h<=Jr?n<4?f?`You're promoted to the ${xn[n+1].name}.`:"Another podium.":"A World Series medal.":"The top 3 go up. Have another go."}</p>`}ef()}hl(e,l)}var P_=[[2,()=>Lt.useTilt()?"Lean the phone left and right to steer":"Drag left and right to steer"],[8,()=>Lt.useTilt()?"Tip it forward to go faster":"Drag up to go faster"],[15,()=>Lt.useTilt()?"Tip it back to brake when the sign turns red":"Drag down to brake when the sign turns red"],[23,()=>"Tuck in behind a rider for a slipstream"],[30,()=>""]],al=["map","dive","ready","grid","ride","pause","count"];function hf(i){requestAnimationFrame(hf);let t=Math.min(.05,(i-dh)/1e3||.016);if(dh=i,U.mode==="draw")return w_(i);if(U.mode==="gar"){if(U.hold)return;Qe.yaw+=(Qe.to-Qe.yaw)*Math.min(1,t*7);let o=it(".bench");return me.studio(U.look,t,i,Qe.yaw,Qe.zoom,o.offsetTop/it("#gar").clientHeight,"#31406f")}if(U.after&&!U.hold&&me&&U.race)return me.frame(U.race,t,i,"end",.41);if(!al.includes(U.mode)||U.hold)return;let e=U.r,n=U.M,s=U.race;if(U.mode==="ready")return Qd(t),s.riders.forEach((o,l)=>{o.lean=Math.sin(i*.004+l)*.05}),me.frame(s,t,i,"ride",1);if(U.mode==="pause")return Qd(t),me.frame(s,0,U.pn,"ride",1);if(Lt.read(t),Lt.useTilt()&&(it("#ball i").style.transform=`translate(${Lt.steer*21}px,${-Lt.gas*21}px)`,it("#ball").className=Lt.gas>.12?"go":Lt.gas<-.12?"br":""),U.mode==="map"){ke.t+=t,me.u.front.value=be(0,3.4,ke.t)*n.len+20,me.frame(s,t,i,"map",xt(ke.t/4.6,0,1)),ke.t>4.6&&(U.mode="dive",ke.t=0,me.u.front.value=1e6,it("#intro").classList.add("off"));return}if(U.mode==="dive"){ke.t+=t;let o=ke.t/2.1;me.frame(s,t,i,"dive",xt(o,0,1)),o>=1&&vh();return}if(U.mode==="count"){ke.t+=t;let o=3-Math.floor(ke.t/.6);return!U.cal&&ke.t<1.6&&Lt.settle(ke.t<=t),o<ke.n&&(ke.n=o,o>0?(pi(o,"cnt"),Wt.tick(0),nn(1)):(U.mode="ride",U.cal=!1,Wt.tick(1),pi("Go!","cnt"),nn(2),Ys=0)),me.frame(s,0,U.pn,"ride",1)}if(U.mode==="grid"){ke.t+=t;let o=3-Math.floor(ke.t/.8);!U.cal&&ke.t<2.1&&Lt.settle(ke.t<=t),o<ke.n&&(ke.n=o,o===3&&Lt.useTilt()&&!U.cal&&(it("#tip").textContent="Hold the phone how you like it"),o>0?(pi(o,"cnt"),Wt.tick(0),nn(1)):(it("#tip").textContent="",U.mode="ride",U.cal=!1,Wt.tick(1),Wt.startBand(),pi("Go!","cnt"),nn(2),Ys=0)),s.riders.forEach((l,c)=>{l.lean=Math.sin(i*.004+c)*.05}),me.frame(s,t,i,"ride",1);return}if(U.auto){let o=yl(e,1.05,0,0);e.steer=xt((o-e.help*n.kap(e.s)*e.v)/Math.max(.7,Math.min(2.1,21/Math.max(e.v,5))),-1,1),Lt.steer=e.steer}else e.steer=Lt.steer,e.gas=Lt.gas;for(s.wet=me.sk.wet,s.wet>.35&&!e.done&&(U.wt2=(U.wt2||0)+t),Ys=Math.min(Ys+t,.1);Ys>=1/120;)C_(s.step(1/120)),Ys-=1/120;Wt.ride(n,e),me.frame(s,t,i,"ride",1);let r=Math.round(e.v*2.1),a=it("#sp");if(U.kmh!==r&&(U.kmh=r,a.firstChild.nodeValue=r),document.querySelectorAll("#bar i").forEach(o=>{o.style.left=xt(s.riders[o.dataset.i].s/n.finish,0,1)*100+"%"}),I_(),U.seen){let o=U.wt2>0&&U.wt2<4&&!e.done?"Slippery track, brake earlier":e.draft>.45&&!e.done?"Slipstream":"";it("#tip").textContent!==o&&(it("#tip").textContent=o)}else{let o="";for(let[l,c]of P_)e.t>l&&(o=c());it("#tip").textContent!==o&&(it("#tip").textContent=o),e.done&&(U.seen=1,yn("seen3",1),it("#tip").textContent="")}U.over>0&&(U.over-=t,U.over<=0&&cf())}var fl=it("#gl"),fi=null,L_=0;fl.addEventListener("pointerdown",i=>{if(U.mode==="map"){Wt.hush(),ke.t=99;return}fi={id:i.pointerId,x:i.clientX,y:i.clientY,g:Lt.touch.gas},U.mode==="ride"&&U.r.air&&Lt.useTilt()&&U.r.trick(["back","whip","spin","front"][L_++%4])});fl.addEventListener("pointermove",i=>{if(!fi||i.pointerId!==fi.id||Lt.useTilt())return;let t=Math.min(120,innerWidth*.26),e=i.clientX-fi.x;Math.abs(e)>t&&(fi.x=i.clientX-Math.sign(e)*t),Lt.touch.steer=xt((i.clientX-fi.x)/t,-1,1);let n=fi.y-i.clientY;Lt.touch.gas=xt(.45+n/70,-1,1)});var uf=i=>{fi&&i.pointerId===fi.id&&(fi=null,Lt.touch.steer=0,Lt.touch.gas=.45)};fl.addEventListener("pointerup",uf);fl.addEventListener("pointercancel",uf);it("#home").addEventListener("click",i=>{Wt.init();let t=n=>i.target.closest(n),e=t("[data-locked]");if(e){e.classList.remove("no"),e.offsetWidth,e.classList.add("no");return}if(t("#gear"))return ol();if(t("#lgo"))return qi(Math.min(U.lg.open,4));if(t("#draw"))return b_();if(t("#ride"))return af();if(t(".lg"))return qi(+t(".lg").dataset.l);t(".card")&&hl(tf(t(".card").dataset.p))});window.HH={G:U,Ctl:Lt,get view(){return me},start:Wr,home:Ri,pause:ph,leaguePage:qi,trackPage:hl,trackOf:fs,settings:ol,tuneTilt:ul,garage:af,rivalLooks:Kc,Q:Qe,forecast:ih,WEATHER:ds,LEAGUES:xn,table:gh,finish:cf,insets(i,t){document.documentElement.style.setProperty("--top",i+"px"),document.documentElement.style.setProperty("--bot",t+"px")},onPause(){fh(),U.cs=0,U.hold=!0,al.includes(U.mode)&&Lt.on(!1),Wt.c&&Wt.c.suspend()},onResume(){U.hold=!1,dh=performance.now(),al.includes(U.mode)&&Lt.on(!0),Wt.c&&U.mode!=="pause"&&Wt.c.resume(),["ready","pause"].includes(U.mode)&&dl(U.mode==="pause")},back(){return We.open?(We.close(),!0):U.mode==="home"?!1:fh()?!0:["load",...al].includes(U.mode)&&(Wt.c&&Wt.c.resume(),yh(),U.o.league!=null)?(qi(U.o.league),!0):(Ri(),!0)}};Wt.on=!U.mute;(document.fonts?Promise.all([document.fonts.load("40px Federo"),document.fonts.ready]):Promise.resolve()).then(()=>{Ri(),kn&&kn.ready(),requestAnimationFrame(hf)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
