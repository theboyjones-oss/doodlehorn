(()=>{var Mt=(i,t,e)=>i<t?t:i>e?e:i,Zt=(i,t,e)=>i+(t-i)*e,Le=(i,t,e)=>(e=Mt((e-i)/(t-i),0,1),e*e*(3-2*e));function di(i){return i=i>>>0||1,()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ge=3,Ve=5.6,Ai=Ve+6.6,Re=3,Xd=.17,tl=17,Be=160;function nl(i,t,e){for(let n=0;n<60;n++){let s=di(i*97+n*7919),r=[],a=(_,m)=>{for(let d=0;d<_;d++)r.push(m(d/_))},o=0,l=s()<.5?1:-1,c=0;for(a(26,()=>0);r.length*Ge<e-150;){let _=s(),m=_<.3+t*.22?"slow":_<.66?"mid":"fast",d=m==="slow"?Zt(24,13.5,t)+s()*5:m==="mid"?Zt(52,32,t)+s()*14:85+s()*50,v=m==="slow"?Zt(70,135,t):m==="mid"?70:42,A=m==="slow"?55:24;l=o*l>.5||s()<.82?-l:l;let b=(A+s()*(v-A))*Math.PI/180,R=1.75;if(Math.abs(o+l*b)>R&&(Math.sign(o)===l&&(l=-l),b=Math.min(b,Math.abs(l*R-o))),b<.2)continue;let T=Math.max(4,Math.round(b*d*1.35/Ge)),g=E=>Le(0,.3,E)*(1-Le(.7,1,E)),y=0;for(let E=0;E<T;E++)y+=g(E/T);let I=l*b/(y*Ge);a(T,E=>I*g(E)),o+=l*b,m==="slow"&&c++,a(Math.round((m==="fast"?14:Zt(46,22,t))/Ge+s()*(s()<.3?40:12)),()=>0)}a(24,_=>-o/(24*Ge)),a(26,()=>0);let h=[[0,0]],f=0;for(let _ of r){f+=_*Ge;let m=h[h.length-1];h.push([m[0]+Math.sin(f)*Ge,m[1]+Math.cos(f)*Ge])}let u=h.map(_=>_[0]);if(Math.max(...u)-Math.min(...u)>330||c<1+t*3||h[h.length-1][1]<e*.3)continue;let x=!0;for(let _=0;_<h.length&&x;_+=3)for(let m=_+24;m<h.length;m+=3)if(Math.hypot(h[_][0]-h[m][0],h[_][1]-h[m][1])<36){x=!1;break}if(x)return h}return nl(i+1e3,Math.max(0,t-.15),e)}function il(i){let n=[];for(let r=-8;r<Be+8;r++)n.push([(.5-i[Mt(r,0,Be-1)])*270,r*1250/Be]);let s=r=>{let a=[r[0]],o=0;for(let l=1;l<r.length;l++){let c=Math.hypot(r[l][0]-r[l-1][0],r[l][1]-r[l-1][1]),h=Ge-o;for(;h<=c;)a.push([Zt(r[l-1][0],r[l][0],h/c),Zt(r[l-1][1],r[l][1],h/c)]),h+=Ge;o=c-(h-Ge)}return a};n=s(n);for(let r=0;r<900;r++){let a=0,o=n.map(l=>l.slice());for(let l=1;l<n.length-1;l++){let c=qd(n,l);a=Math.max(a,Math.abs(c));let h=r<14||Math.abs(c)>1/17?.5:Math.abs(c)>1/22?.25:0;h&&(o[l][0]=Zt(n[l][0],(n[l-1][0]+n[l+1][0])/2,h),o[l][1]=Zt(n[l][1],(n[l-1][1]+n[l+1][1])/2,h))}if(n=o,r%25===24&&(n=s(n)),r>14&&a<1/15)break}return s(n)}function qd(i,t){let e=i[t-1],n=i[t],s=i[t+1],r=n[0]-e[0],a=n[1]-e[1],o=s[0]-n[0],l=s[1]-n[1],c=Math.hypot(r,a)||1;return Math.asin(Mt((o*a-l*r)/(c*(Math.hypot(o,l)||1)),-1,1))/c}function Vs(i){let t={},e=t.n=i.length,n=t.len=(e-1)*Ge,s=t.px=new Float64Array(e),r=t.pz=new Float64Array(e),a=t.th=new Float64Array(e),o=t.k=new Float64Array(e),l=1e9,c=-1e9,h=1e9,f=-1e9;i.forEach(([p,x],_)=>{s[_]=p,r[_]=x,l=Math.min(l,p),c=Math.max(c,p),h=Math.min(h,x),f=Math.max(f,x)});for(let p=0;p<e;p++){let x=Math.max(0,p-1),_=Math.min(e-1,p+1);a[p]=Math.atan2(s[_]-s[x],r[_]-r[x])}for(let p=1;p<e;p++){for(;a[p]-a[p-1]>Math.PI;)a[p]-=2*Math.PI;for(;a[p]-a[p-1]<-Math.PI;)a[p]+=2*Math.PI}let u=new Float64Array(e);for(let p=1;p<e-1;p++)u[p]=(a[p+1]-a[p-1])/(2*Ge);for(let p=0;p<e;p++){let x=0,_=0;for(let m=-2;m<=2;m++){let d=Mt(p+m,0,e-1),v=3-Math.abs(m);x+=u[d]*v,_+=v}o[p]=x/_}t.corners=[];for(let p=0;p<e;p++)if(Math.abs(o[p])>1/150){let x=Math.sign(o[p]),_=p,m=0,d=p,v=0;for(;p<e&&o[p]*x>1/170;)Math.abs(o[p])>m&&(m=Math.abs(o[p]),d=p),v+=Math.abs(o[p])*Ge,p++;if(v>.22){let A=fh(m);t.corners.push({a:_*Ge,b:p*Ge,apex:d*Ge,dir:x,k:m,angle:v,v:A,level:A>34?0:A>23?1:2})}}return Object.assign(t,{x0:l,x1:c,z0:h,z1:f}),t}function dh(i,t){let e=Vs(i),n=di(t),{n:s,len:r,px:a,pz:o,th:l,k:c,x0:h,x1:f,z0:u,z1:p}=e;e.seed=t;let x=e.e=new Float64Array(s),_=P=>-Xd*(P-u)-9*Math.sin((P-u)*.011+t);for(let P=0;P<s;P++)x[P]=_(o[P]);for(let P=0;P<6;P++)for(let U=1;U<s-1;U++)x[U]=(x[U-1]+2*x[U]+x[U+1])/4;e.jumps=[];let m=0,d=(P,U)=>{for(let G=Math.max(0,P/Ge|0);G<=Math.min(s-1,U/Ge);G++)if(Math.abs(c[G])>1/200)return!1;return!0};for(let P=110;P<r-170;P+=9)P-m>170&&d(P-24,P+62)&&n()<.8&&(e.jumps.push(P),m=P);e.bumps=[];for(let P=90;P<r-120;P+=12)d(P-6,P+56)&&e.jumps.every(U=>Math.abs(U-P-20)>75)&&e.bumps.every(U=>Math.abs(U-P)>150)&&n()<.5&&e.bumps.push(P);let v=120,A=e.W=Math.ceil((f-h+2*v)/Re)*Re,b=e.D=Math.ceil((p-u+2*v)/Re)*Re,R=e.C=A/Re+1,T=e.R=b/Re+1,g=e.ox=h-v,y=e.oz=u-v,I=e.h=new Float32Array(R*T),E=e.dist=new Float32Array(R*T).fill(99),N=new Int32Array(R*T).fill(-1),B=Array.from({length:24},()=>n()*6.28);for(let P=0;P<s;P++){let U=Math.round((a[P]-g)/Re),G=Math.round((o[P]-y)/Re);for(let W=Math.max(0,G-11);W<=Math.min(T-1,G+11);W++)for(let it=Math.max(0,U-11);it<=Math.min(R-1,U+11);it++){let lt=Math.hypot(g+it*Re-a[P],y+W*Re-o[P]),Lt=W*R+it;lt<E[Lt]&&(E[Lt]=lt,N[Lt]=P)}}for(let P=0;P<T;P++)for(let U=0;U<R;U++){let G=g+U*Re,W=y+P*Re,it=P*R+U,lt=_(W);for(let Z=0;Z<6;Z++)lt+=5.5/(1+Z*.8)*Math.sin(G*(.013+Z*.011)+B[Z])*Math.sin(W*(.009+Z*.012)+B[Z+9]);let Lt=Math.max(0,1-Math.min(G-g,g+A-G)/105);if(lt+=Lt*Lt*62+7*Le(10,30,E[it]),N[it]>=0){let Z=1-Le(Ve+2,Ve+21,E[it]),dt=N[it],Et=Mt((G-a[dt])*Math.cos(l[dt])-(W-o[dt])*Math.sin(l[dt]),-9,9);lt=Zt(lt,x[dt]-Et*Mt(c[dt]*5.5,-.26,.26)-1.5*(1-Le(8,13,E[it])),Z)}I[it]=lt}e.grid=(P,U)=>{let G=Mt((P-g)/Re,0,R-1.001),W=Mt((U-y)/Re,0,T-1.001),it=G|0,lt=W|0,Lt=G-it,Z=W-lt,dt=lt*R+it;return Zt(Zt(I[dt],I[dt+1],Lt),Zt(I[dt+R],I[dt+R+1],Lt),Z)};let w=(P,U)=>{let G=Mt(U/Ge,0,s-1.001),W=G|0;return Zt(P[W],P[W+1],G-W)};e.kap=P=>w(c,P),e.head=P=>w(l,P),e.elev=P=>w(x,P),e.lift=P=>{let U=0;for(let G of e.jumps){let W=P-G;W>-15&&W<8&&(U+=1.75*(W<0?Math.pow((W+15)/15,1.8):1-Le(0,8,W)))}for(let G of e.bumps){let W=P-G;W>0&&W<48&&(U+=.36*(1-Math.cos(W/48*6*Math.PI))*Le(0,8,W)*(1-Le(40,48,W)))}return U},e.bank=P=>Mt(e.kap(P)*5.5,-.26,.26),e.top=(P,U)=>{let G=e.bank(P),W=Mt(U,-Ve-2,Ve+2),it=-W*Math.sign(G);return e.elev(P)+e.lift(P)-W*G+(it>0?Math.abs(G)*.32*Math.pow(it/Ve,3):0)},e.at=(P,U)=>{let G=e.head(P);return[w(a,P)+Math.cos(G)*U,w(o,P)-Math.sin(G)*U]},e.ground=(P,U)=>{let G=Math.abs(U),W=Le(Ve+.8,Ve+4,G);if(W<=0)return e.top(P,U);let[it,lt]=e.at(P,U);return Zt(e.top(P,U),e.grid(it,lt),W)};let L=Ve-1.1,F=e.line=new Float64Array(s);for(let P=0;P<420;P++)for(let U=1;U<s-1;U++){let G=[a[U-1]+Math.cos(l[U-1])*F[U-1],o[U-1]-Math.sin(l[U-1])*F[U-1]],W=[a[U+1]+Math.cos(l[U+1])*F[U+1],o[U+1]-Math.sin(l[U+1])*F[U+1]],it=(G[0]+W[0])/2-a[U],lt=(G[1]+W[1])/2-o[U];F[U]=Mt(Zt(F[U],it*Math.cos(l[U])-lt*Math.sin(l[U]),.9),-L,L)}e.lineAt=P=>w(F,P);let V=e.vm=new Float64Array(s);for(let P=0;P<s;P++){let U=0;for(let G=-2;G<=2;G++)U=Math.max(U,Math.abs(c[Mt(P+G,0,s-1)]));V[P]=fh(U*.9)}return e.vAt=P=>w(V,P),e.finish=r-60,e.start=24,e.drop=Math.round((x[0]-x[s-1])*3),e}var fh=i=>Math.min(46,Math.sqrt(tl*1.12/Math.max(i,1e-4))),el=class{constructor(t,e){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,a:0,steer:0,gas:0,help:.55,f:1,y:0,vy:0,air:!1,airT:0,tumble:0,t:0,lean:0,slide:0,draft:0,boost:0,bd:0,pedal:0,done:"",rot:null,crashes:0,top:0,dirt:!0,walls:0},e||{}),this.place(),this.y=t.ground(this.s,this.d)}place(){let t=this.T.at(this.s,this.d);this.x=t[0],this.z=t[1],this.th=this.T.head(this.s)+this.a}trick(t){this.air&&!this.rot&&!this.tricked&&(this.rot={k:t,a:0},this.tricked=!0)}step(t){let e=this.T,n=[];this.t+=t,this.tumble>0&&(this.tumble-=t,this.tumble<=0&&(this.d=Mt(this.d,-Ve+1.5,Ve-1.5),this.a=0)),this.boost>0&&(this.boost-=t);let s=e.kap(this.s),r=Math.abs(this.d)>Ve+.5;this.dirt=!r;let a=this.done?-.35:this.tumble>0?0:Mt(this.gas,-1,1),o=this.tumble>0||this.done?0:Mt(this.steer,-1,1),l=this.v;if(!this.air){let b=e.elev(this.s-2),R=e.elev(this.s+2),T=(R-b)/4,g=a>=0?2.9+8.3*a:2.9*(1+a),y=.0076/(this.f*this.f),I=g-9*(T+.1)-y*l*l+this.draft*3.4+(this.boost>0?7:0)-(a<0?-a*15:0)-this.slide*5;l<15&&a>-.2&&(I+=(15-l)*.45),r&&(I-=3+Math.max(0,l-12)*1.15),this.v=l=Math.max(this.done?0:this.tumble>0?3:a<-.6?6:7*Math.min(1,this.t),l+I*t)}this.top=Math.max(this.top,l),this.pedal+=t*(a>.1?10+7*a:3);let c=tl*(r?.55:1)*(1+Math.abs(e.bank(this.s))*.45)*(a<-.4?.92:1)*this.f,h=this.air?.25:Math.min(2.1,c/Math.max(l,5)),f=s*l,u=this.auto!=null?this.auto:o*Math.max(.7,Math.min(2.1,1.25*c/Math.max(l,5)))+this.help*f-this.a*(1.5+1.6*this.help)*(1-.55*Math.abs(o)),p=Mt(u,-h,h);this.slide=this.air?0:Zt(this.slide,Mt((Math.abs(u)-h)*l/14,0,1)*(l>11?1:0),Math.min(1,t*8)),this.a=Mt(this.a+(p-f/Math.max(.3,1-s*this.d))*t,-1.25,1.25);let x=p*l/tl;this.lean+=(Mt(x*.95,-1,1)-this.lean)*Math.min(1,t*8),this.bd*=Math.exp(-t*5);let _=this.s,m=this.d;this.s+=l*Math.cos(this.a)/Math.max(.35,1-s*this.d)*t,this.d+=(l*Math.sin(this.a)+this.bd)*t,this.s>e.len-4&&(this.s=e.len-4,this.v=0);let d=Ai;if(s*this.d>0&&Math.abs(s)>.02&&(d=Math.min(Ai,1/Math.abs(s)-2.2)),Math.abs(this.d)>d){let b=Math.sign(this.d),R=Math.abs(l*Math.sin(this.a))+Math.abs(this.bd)*.4;this.d=b*d,this.bd=-b*3,this.a=-b*Math.min(.25,Math.abs(this.a)*.4),this.walls++,this.v=Math.max(5,this.v-16*t),this.tumble<=0&&!this.done&&(R>10.5&&!this.air?this.crash(n,"bales"):R>1.5&&(this.v*=.62,n.push(["wall",R])))}let v=e.ground(this.s,this.d),A=(v-e.ground(_,m))/t;if(this.gv==null?this.gv=this.vy=A:this.gv=Zt(this.gv,A,Math.min(1,t*25)),this.air||(this.vy-20*t>A+1.5&&l>15&&this.tumble<=0&&!this.done&&this.y+this.vy*.2-.4>e.ground(this.s+l*.2,this.d)+.22?(this.air=!0,this.airT=0,this.tricked=!1,this.vy=Math.max(this.vy,.5)+1.5,n.push(["jump"])):(this.y=v,this.vy=this.gv)),this.air&&(this.airT+=t,this.vy-=20*t,this.y+=this.vy*t,this.rot&&(this.rot.a+=t*1.9,this.rot.a>=1&&(this.rot=null,this.styled=!0)),this.y<=v)){this.y=v,this.air=!1;let b=this.rot&&this.rot.a>.15&&this.rot.a<.72;this.rot&&!b&&(this.styled=!0),this.rot=null,this.vy=this.gv=A,b?this.crash(n,"land"):(this.styled&&(this.boost=.8),n.push(["land",this.airT,this.styled])),this.styled=!1}return!this.done&&this.s>=e.finish&&(this.done="finish",this.time=this.t-(this.s-e.finish)/Math.max(1,l),n.push(["finish"])),this.place(),n}hang(){let t=0,e=this.y,n=this.vy,s=this.s;for(;t<3&&(t<.1||e>this.T.ground(s,this.d));)t+=.05,n-=1,e+=n*.05,s+=this.v*.05;return t}crash(t,e){this.tumble=1.15,this.v=Math.min(this.v*.3,6),this.crashes++,this.air=!1,this.rot=null,this.boost=0,this.slide=0,t.push(["crash",e])}};function sl(i,t,e,n){let s=i.T,r=i.v,a=99;for(let h=0;h<75;h+=5){let f=s.vAt(i.s+h)*Math.sqrt(i.f)/t,u=Math.sqrt(f*f+2*10.5*Math.max(0,h-3));u<a&&(a=u)}i.gas=Mt((a-r)*.55,-1,1);let o=7+r*.42,l=Mt(s.lineAt(i.s+o*.85)+(e||0)*Le(1/25,1/200,Math.abs(s.kap(i.s+o))),-Ve+.9,Ve-.9),c=Math.atan2(l-i.d,o)+(n||0);return s.kap(i.s+r*.05)*r+(c-i.a)*4.2}var kr=class{constructor(t,e,n,s){this.T=t,this.rnd=di(n||3),this.t=0;let r=[0,-2.6,2.6,-2.6,2.6,0],a=[0,5,5,11,11,16];this.riders=r.map((o,l)=>new el(t,{s:t.start+a[l],d:o,id:l,kind:l?"ai":"me",name:l?e[l-1].name:"You",skill:l?e[l-1].skill:1,lane:o,next:.5+l*.3,help:l?0:s??.55,care:1,wob:0})),this.me=this.riders[0],this.order()}order(){let t=this.riders.slice().sort((e,n)=>e.done&&n.done?e.time-n.time:e.done?-1:n.done?1:n.s-e.s);return t.forEach((e,n)=>{e.pos=n+1}),t}step(t){this.t+=t;let e=[],n=this.me,s=this.riders;for(let r of s){let a=0;for(let o of s)if(o!==r&&!o.done){let l=o.s-r.s;l>2&&l<15&&Math.abs(o.d-r.d)<1.5&&!r.air&&r.v>14&&(a=Math.max(a,1-Math.abs(l-5)/12))}r.draft=Zt(r.draft,Mt(a,0,1),Math.min(1,t*3))}for(let r of s){if(r.kind==="ai"){let a=n.s-r.s;if(r.f=Mt(r.skill*(1+Mt(a,-120,120)*4e-4),.6,1.08),(r.next-=t)<0){r.next=.9+this.rnd()*2,r.want=(this.rnd()-.5)*5,r.care=1.02+(1-r.skill)*.35+(this.rnd()<.06?-.24:(this.rnd()-.5)*.08),r.wob=(this.rnd()-.5)*.1*(1.25-r.skill);for(let o of s)o!==r&&o.s>r.s&&o.s-r.s<12&&o.v<r.v+1&&Math.abs(o.d-r.d)<1.8&&(r.want=o.d>0?-3.4:3.4)}r.lane=Zt(r.lane,r.want||0,Math.min(1,t*1.3)),r.auto=sl(r,r.care,r.lane,r.wob)}for(let a of r.step(t))r.kind==="ai"&&a[0]==="jump"&&r.hang()>.8&&this.rnd()<.3&&r.trick(["back","whip","spin"][Math.floor(this.rnd()*3)]),e.push([r,a])}for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=o.s-l.s,h=o.d-l.d;if(Math.abs(c)>2.2||Math.abs(h)>1.15||Math.abs(o.y-l.y)>1.5||o.tumble>0||l.tumble>0)continue;let f=h===0?r&1?1:-1:Math.sign(h),u=3.2+Math.min(5,Math.abs(o.v*Math.sin(o.a)-l.v*Math.sin(l.a)))*.6,p=(1.15-Math.abs(h))/2;if(o.d+=f*p,l.d-=f*p,o.bd=f*u,l.bd=-f*u,Math.abs(c)>1.2){let x=c>0?o:l,_=c>0?l:o;if(_.v>x.v){let m=(_.v+x.v)/2;_.v=m*.98,x.v=m*1.01}}(r===0||a===0)&&e.push([n,["bump",r===0?l:o,u]])}return this.order(),e}};function ph(i,t){for(let e of i.corners){if(e.b<t.s+4)continue;let n=e.a-t.s;return n>20+t.v*3.2?null:{c:e,dist:Math.max(0,n),inside:n<=0}}return null}var rl=[10,8,6,4,2,1],zr=3,He=(i,t,e,n,s)=>({name:i,seed:t,diff:e,len:n,pal:s}),mn=[{name:"Village League",blurb:"Wide open hills and friendly rivals",skill:.8,riders:["Dot","Barry","Fern","Skids","Old Pete"],rounds:[He("Duckpond Down",11,0,1300,0),He("Haystack Hill",23,.08,1400,7),He("Vicarage Lane",5,.14,1400,6),He("Pub Run",31,.2,1500,1)]},{name:"County League",blurb:"The first real hairpins",skill:.835,riders:["Rusty","Priya","Tank","Marlowe","Jinx"],rounds:[He("Quarry Drop",41,.28,1600,2),He("Foxglove",52,.32,1600,10),He("Millstone",67,.36,1650,5),He("The Dogleg",73,.42,1700,3)]},{name:"National League",blurb:"Faster riders, less room for mistakes",skill:.872,riders:["Magnus","Isla","Boom","Kestrel","Dai"],rounds:[He("Black Tor",83,.48,1800,4),He("Cwm Sharp",97,.52,1800,1),He("Glen Fury",101,.56,1850,6),He("Ridgeback",113,.62,1900,9)]},{name:"Continental Cup",blurb:"Big mountains and long descents",skill:.915,riders:["Lena","Matteo","Sven","Colette","Dragan"],rounds:[He("Col du Crash",127,.68,2e3,8),He("Zigzagspitze",131,.72,2e3,7),He("Monte Mayhem",149,.76,2050,0),He("Fjord Fall",157,.8,2100,4)]},{name:"World Series",blurb:"The best riders on the hardest hills",skill:.955,riders:["Akira","Nova","Zeke","Valentina","The Ghost"],rounds:[He("Dragon Spine",163,.86,2200,9),He("Lightning Gulch",179,.9,2200,11),He("Devils Staircase",191,.95,2250,3),He("Doodlehorn",199,1,2400,8)]}],Gr=(i,t)=>`l${i}r${t}`,as=i=>{let t=/^l(\d)r(\d)$/.exec(i);return t?{id:i,l:+t[1],r:+t[2],...mn[+t[1]].rounds[+t[2]]}:null},mh=(i,t)=>mn[i].riders.map((e,n)=>({name:e,skill:mn[i].skill+(t||0)+[.012,.004,-.008,-.022,-.04][n]}));function gh(i){let t=i.map(h=>h[1]),e=i.map(h=>h[0]),n=Math.min(...t),s=Math.max(...t),r=Math.min(...e),a=Math.max(...e),o=new Array(Be).fill(null),l=Math.max(70,a-r);for(let[h,f]of i){let u=Math.round((f-n)/(s-n)*(Be-1)),p=.16+.78*(a-h)/l;o[u]=o[u]==null?p:Math.max(o[u],p)}let c=.16;return o.map(h=>c=h==null?c:Mt(h,0,1))}var Ln=(i,t,e,n,s,r,a,o)=>({sky:i,sun:t,far:e,lit:n[0],mid:n[1],shade:n[2],d0:s[0],d1:s[1],tree:r[0],treeLit:r[1],hot:a,ink:o,pale:"#fff6e2"}),zn=[Ln(["#f7b27a","#f6e2b4"],"#fff3d0",["#e59a7d","#b9718a","#7d5a8c"],["#c9d36c","#8fb05a","#4c7a55"],["#cd8c55","#8a5438"],["#234f45","#3d7d56"],"#e8442e","#2a2745"),Ln(["#2c8c93","#a7d9c4"],"#fdf0b0",["#7dc0b4","#3f8f94","#21606f"],["#dadb86","#8fc084","#2f7d6d"],["#dba267","#8f5f43"],["#0f4a50","#1f7a66"],"#f0502e","#0f3440"),Ln(["#e3a63a","#f4d98c"],"#fff6d6",["#c9843a","#8f5a3c","#5e3d3a"],["#e3cc5c","#b3a746","#6f7238"],["#bd7440","#74422e"],["#3b4028","#6c7036"],"#1c7f90","#33232b"),Ln(["#e8637a","#f9b8a4"],"#fff0dc",["#d95672","#9d3f69","#5f2f5c"],["#c6d487","#83b083","#45727a"],["#cf8060","#7d4150"],["#3a2850","#5c4a72"],"#f7cf3a","#351c42"),Ln(["#101b45","#35508f"],"#f4f1de",["#2a3f7d","#1d2d63","#14204c"],["#86b3a4","#44798a","#20426e"],["#a8908e","#54486b"],["#0b1437","#1d3a5f"],"#ffb52e","#0b1437"),Ln(["#8c9aa8","#d9d6cb"],"#fff2dd",["#94a0a8","#66737f","#434f5c"],["#b9c48b","#7f9672","#4b6458"],["#b08d6b","#64503f"],["#26382f","#46604a"],"#d63a2c","#222b35"),Ln(["#ffd45e","#fff0b3"],"#ff8f3f",["#8ccf9a","#4aa38c","#26756f"],["#d3e37c","#88c278","#3a8f74"],["#e09d5c","#9a5c3c"],["#165450","#2f8a68"],"#e2415c","#134542"),Ln(["#3f86d6","#bfe0f2"],"#ffe07a",["#8fbde0","#5a90c4","#3a679c"],["#bfe070","#78bd5c","#3a8650"],["#d49a62","#8a5a3a"],["#1c5138","#348354"],"#ee3b34","#182a58"),Ln(["#0d4a5e","#2a9d9a"],"#d8fff0",["#1f7f86","#145f70","#0c4358"],["#aee3a0","#5dbb92","#1d7c74"],["#cf9f7b","#7a5a5a"],["#063a3d","#12685e"],"#ff7d5c","#062c3d"),Ln(["#d9382c","#f58a4b"],"#ffe9b8",["#b32c33","#7c2036","#4b1733"],["#e6bb5e","#b38741","#6f4c38"],["#d56a42","#7d2f2c"],["#33112c","#642f2d"],"#15899b","#33112c"),Ln(["#8d6bc4","#e9b7dc"],"#fff4c4",["#a57bc8","#7552a6","#4c3a82"],["#c8d98f","#86b48a","#4f7690"],["#d0957d","#7f5570"],["#2c2f60","#45608a"],"#ff6a3d","#281e58"),Ln(["#1b1d2b","#5b4a78"],"#ffd9ec",["#4a3f6b","#332c52","#221f3b"],["#98a982","#5f7562","#363f4e"],["#a37c65","#4f3a42"],["#12141f","#2b3742"],"#f6e04b","#12111f")];var os=16e3,Yd=4,$d=[0,2,4,7,9],al=i=>{let t=Math.round(Mt(i,0,1)*13);return 196*Math.pow(2,($d[t%5]+12*Math.floor(t/5))/12)};function xh(i){let t=new Float32Array(Yd*os),e=Math.round(os*.125),n=t.length/e|0,s=0;for(let a=0;a<n;a++){let o=i[Math.min(Be-1,Math.round(a/(n-1)*(Be-1)))];if(o<.035){s=0;continue}let l=al(o);if(l===s&&a%4)continue;s=l;let c=.3+.5*o,h=Math.min(t.length-a*e,os*1.1|0);for(let f=0;f<h;f++){let u=f/os,p=Math.min(1,f/60);t[a*e+f]+=c*p*(Math.sin(6.28318*l*u)*Math.exp(-u*3.6)+.35*Math.sin(6.28318*l*2*u)*Math.exp(-u*6)+.22*Math.sin(6.28318*l*3.98*u)*Math.exp(-u*14))}}let r=.2;for(let a of t)r=Math.max(r,Math.abs(a));for(let a=0;a<t.length;a++)t[a]*=.8/r;return t}var _h=40,Zd=(i,t,e)=>"#"+[1,3,5].map(n=>Math.round(Zt(parseInt(i.substr(n,2),16),parseInt(t.substr(n,2),16),e)).toString(16).padStart(2,"0")).join("");function Hs(i,t,e,n){let s=n.pal,r=n.S,a=n.upto==null?1:n.upto,o=di(n.seed||9),l=e*(n.name!=null?.84:1),c=r.prof?160:110;i.save(),i.beginPath(),i.rect(0,0,t,e),i.clip();let h=6;for(let y=0;y<h;y++)i.fillStyle=Zd(s.sky[0],s.sky[1],y/(h-1)),i.fillRect(0,l*.72*y/h,t,l);let f=t*.73,u=l*(n.sunY||.2),p=t*.135;i.fillStyle=s.sun,i.beginPath(),i.arc(f,u,p,0,7),i.fill();let x=(y,I,E)=>{let N=Mt(y/(c-1),0,1)*(r.F-1),B=0,w=0;for(let L=-3;L<=3;L++){let F=Mt(Math.round(N+L*r.F/160),0,r.F-1),V=0;for(let U=I;U<E;U++)V=Math.max(V,r.e[F*_h+U]||0);let P=4-Math.abs(L);B+=V*P,w+=P}return B/w},_=r.prof,m=y=>{let I=Mt(y,0,1)*(_.length-1),E=Math.min(_.length-2,I|0);return Zt(_[E],_[E+1],I-E)},d=(y,I,E,N,B,w)=>{let L=[],F=di(y*31+7);for(let V=0;V<c;V++){let P=V/(c-1),U=a>=1?1:Le(a+.02,a-.05,P);if(_){let W=I-y===_h,it=W?m(P):(m(P-.09)+m(P+.07)+m(P)+m(P-.03)+m(P+.12))/5;L.push([P*t,E-(W?it*.56:.05+it*(y>20?.44:.38))*l-(F()-.5)*(W?.004:.02)*l]);continue}let G=Math.exp(-Math.pow((P-.46)/.36,2));L.push([P*t,E-(G*B*(.35+.65*U)+Math.pow(x(V,y,I),1.4)*N*(.35+.65*G)*U+(F()-.5)*w*(.3+U))*l])}return L},v=(y,I)=>{i.fillStyle=I,i.beginPath(),i.moveTo(-2,e);for(let E of y)i.lineTo(E[0],E[1]);i.lineTo(t+2,e),i.fill()};v(d(24,40,l*.6,.2,.1,.012),s.far[0]),v(d(14,26,l*.67,.24,.12,.012),s.far[1]);let A=d(0,40,l*.79,.34,.17,.014);v(A,s.shade);let b=0;for(;b<c-1;){for(;b<c-1&&A[b+1][1]<=A[b][1]+.4;)b++;let y=b;for(;b<c-1&&A[b+1][1]>A[b][1]-.4;)b++;let I=b;if(I<=y){b++;continue}let E=A[I][1]-A[y][1];if(E<l*.008)continue;let N=[];for(let w=I;w>=y;w--){let L=(I-w)/(I-y);N.push([A[w][0]-(o()-.3)*t*.012,A[w][1]+(Math.min(E,l*.13)*(.25+1.5*L)+l*.02*o())*(.75+.5*o())])}let B=(w,L)=>{i.fillStyle=w,i.beginPath(),i.moveTo(A[y][0],A[y][1]);for(let F=y;F<=I;F++)i.lineTo(A[F][0],A[F][1]);N.forEach((F,V)=>{let P=A[I-V];i.lineTo(F[0],P[1]+(F[1]-P[1])*L)}),i.fill()};B(s.mid,1.45),B(s.lit,1)}let R=y=>l*(.86-.05*Math.sin(y*3.4+.5)+.035*y);i.fillStyle=s.mid,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=40;y++)i.lineTo(y/40*t,R(y/40)-l*.018);i.lineTo(t,e),i.fill(),i.fillStyle=s.lit,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=40;y++)i.lineTo(y/40*t,R(y/40));i.lineTo(t,e),i.fill();let T=(y,I)=>{i.fillStyle=y,i.beginPath(),i.moveTo(t*(.45-.004*I),R(.45)+1),i.bezierCurveTo(t*(.66-.02*I),l*.875,t*(.24-.04*I),l*.9,t*(.4-.09*I),l*1.01),i.lineTo(t*(.62+.07*I),l*1.01),i.bezierCurveTo(t*(.44+.03*I),l*.91,t*(.74+.01*I),l*.88,t*(.48+.004*I),R(.48)+1),i.fill()};T(s.d1,1),T(s.d0,.4);let g=[];for(let y=0;y<26;y++){let I=o()<.6?o()*.34:.72+o()*.3;g.push([I,o()])}g.sort((y,I)=>y[1]-I[1]);for(let[y,I]of g){let E=y*t,N=R(y)+I*l*.09,B=l*(.05+.045*I);for(let[w,L]of[[s.tree,-1],[s.treeLit,1]])i.fillStyle=w,i.beginPath(),i.moveTo(E,N-B),i.lineTo(E+L*B*.2,N-B*.52),i.lineTo(E+L*B*.1,N-B*.52),i.lineTo(E+L*B*.28,N),i.lineTo(E,N),i.fill()}if(n.skier!==!1){let y=t*.115,I=t*.53,E=l*.845;i.fillStyle=s.d1,i.globalAlpha=.6,i.beginPath(),i.ellipse(I,l*.955,y*.8,y*.13,0,0,7),i.fill(),i.globalAlpha=1,i.save(),i.translate(I,E),i.rotate(-.26),i.lineCap=i.lineJoin="round";let N=(w,L,...F)=>{i.strokeStyle=w,i.lineWidth=y*L,i.beginPath(),F.forEach(V=>i.lineTo(V[0]*y,V[1]*y)),i.stroke()},B=(w,L,F,V,P)=>{i.beginPath(),i.arc(L*y,F*y,V*y,0,7),P?(i.strokeStyle=w,i.lineWidth=y*P,i.stroke()):(i.fillStyle=w,i.fill())};B(s.ink,-.56,.36,.31,.1),B(s.ink,.62,.36,.31,.1),N(s.hot,.1,[-.56,.36],[0,.32],[.42,-.06],[-.2,-.04],[0,.32]),N(s.hot,.08,[-.56,.36],[-.2,-.04]),N(s.ink,.08,[.62,.36],[.42,-.06],[.36,-.24]),N(s.ink,.17,[.06,.34],[.2,-.06],[-.34,-.3]),N(s.hot,.27,[-.3,-.38],[.06,-.72]),N(s.hot,.12,[.06,-.7],[.2,-.42],[.42,-.26]),B(s.ink,.22,-.96,.2),N(s.pale,.08,[.22,-.94],[.44,-.92]),i.restore()}if(n.name!=null){i.fillStyle=s.ink,i.fillRect(0,l,t,e-l+1),i.fillStyle=s.pale,i.textBaseline="middle",i.textAlign="center";let y=t*.15,I=n.name||" ";do i.font=`${y}px Federo`,y-=1;while(i.measureText(I).width>t*.88&&y>8);i.fillText(I,t/2,l+(e-l)*(n.foot?.41:.53)),n.foot&&(i.font=`${t*.043}px Federo`,i.fillStyle=s.pale,i.fillText(n.foot,t/2,l+(e-l)*.79))}i.globalAlpha=.05;for(let y=0;y<t*e/260;y++)i.fillStyle=y&1?"#000":"#fff",i.fillRect(o()*t,o()*e,1.6,1.6);i.globalAlpha=1,i.restore()}var le={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let t=this.c=new i;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let e=t.createDynamicsCompressor();this.out.connect(e),e.connect(t.destination);let n=t.sampleRate*1.8,s=t.createBuffer(2,n,t.sampleRate);for(let u=0;u<2;u++){let p=s.getChannelData(u);for(let x=0;x<n;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/n,2.6)}this.rv=t.createConvolver(),this.rv.buffer=s;let r=t.createGain();r.gain.value=.3,this.rv.connect(r),r.connect(this.out);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=Math.random()*2-1;this.nb=a;let l=(u,p,x)=>{let _=t.createBufferSource();_.buffer=a,_.loop=!0;let m=t.createBiquadFilter();m.type=u,m.frequency.value=p,m.Q.value=x;let d=t.createGain();return d.gain.value=0,_.connect(m),m.connect(d),d.connect(this.out),_.start(),{fl:m,g:d}};this.wind=l("bandpass",500,.8),this.tyre=l("lowpass",210,.9),this.grit=l("bandpass",2600,.6),this.crowd=l("bandpass",1050,1.1),this.jet=l("bandpass",700,1.6);let c=t.createOscillator(),h=t.createBiquadFilter(),f=t.createGain();c.type="sawtooth",c.frequency.value=40,h.type="highpass",h.frequency.value=2400,f.gain.value=0,c.connect(h),h.connect(f),f.connect(this.out),c.start(),this.hub={o:c,g:f}},mute(i){this.on=!i,this.c&&this.out.gain.setTargetAtTime(i?0:.9,this.c.currentTime,.05)},voice(i){if(!this.c)return;let t=this.c.createBuffer(1,i.length,os);t.copyToChannel(i,0),this.buf=t,this.next=0},whole(i){if(!this.c||!this.buf)return;let t=this.c.createBufferSource();t.buffer=this.buf,t.playbackRate.value=i;let e=this.c.createGain();e.gain.value=.85,t.connect(e),e.connect(this.out),e.connect(this.rv),t.start(),this.w=t},hush(){try{this.w&&this.w.stop()}catch{}this.w=null;for(let i of["wind","tyre","grit","crowd","jet","hub"])this[i]&&this[i].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(i,t){let e=this.c;if(!e)return;let n=e.currentTime,s=Mt(t.v/44,0,1),r=(l,c,h)=>this[l].g.gain.setTargetAtTime(c,n,h||.07),a=!t.air&&t.tumble<=0;r("wind",s*s*(t.air?.3:.14)),this.wind.fl.frequency.setTargetAtTime(300+1e3*s,n,.1),r("tyre",a?.75*s:0,.04),this.tyre.fl.frequency.setTargetAtTime(120+260*s,n,.1),r("grit",a?(.02+.05*Math.abs(t.lean)+.34*t.slide+(t.gas<-.3?.16:0)+(t.dirt?0:.1))*s:0,.04),r("jet",t.boost>0?.3:t.draft*.12,.09),this.jet.fl.frequency.setTargetAtTime(t.boost>0?1900:500,n,.25),r("hub",t.air?.03:.006*s,.05),this.hub.o.frequency.setTargetAtTime(14+t.v*1.5,n,.1);let o=Math.max(Mt(1-Math.abs(t.s-i.finish)/170,0,1),Mt(1-t.s/60,0,.7));for(let l of i.corners)l.level===2&&(o=Math.max(o,.6*Mt(1-Math.abs(l.apex-t.s)/60,0,1)));r("crowd",o*.17,.2),this.music(n)},tone(i,t,e,n,s,r){let a=this.c;if(!a)return;let o=a.createOscillator(),l=a.createGain();return o.type=s||"sine",o.frequency.value=i,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(this.out),r&&l.connect(this.rv),o.start(t),o.stop(t+e+.02),o},hit(i,t,e,n){let s=this.c;if(!s)return;let r=s.createBufferSource(),a=s.createGain(),o=s.createBiquadFilter();r.buffer=this.nb,o.type="highpass",o.frequency.value=n,a.gain.setValueAtTime(e,i),a.gain.exponentialRampToValueAtTime(8e-4,i+t),r.connect(o),o.connect(a),a.connect(this.out),r.start(i,Math.random()),r.stop(i+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},music(i){if(!this.band)return;let t=60/152/4;for(;this.bt<i+.12;){let e=this.beat%128,n=e%16,s=this.bt,r=e>>4;if(n%8===0||n===10&&r&1){let o=this.tone(150,s,.2,.5);o&&o.frequency.exponentialRampToValueAtTime(44,s+.1)}n%8===4&&(this.hit(s,.15,.2,1300),this.tone(190,s,.09,.12,"triangle")),this.hit(s,.028,n%4===2?.075:.026,7500);let a=[82.4,82.4,98,110,82.4,82.4,130.8,110][r];if(n%2===0&&n!==4&&n!==12&&this.tone(a,s,.15,.17,"sawtooth"),r>1){let o=[2,3,4,3,5,4,3,4][(e>>1)%8];e%2===0&&this.tone(a*o,s,.1,.032,"square",1)}this.beat++,this.bt+=t}},boost(){if(!this.c)return;let i=this.c.currentTime,t=this.tone(180,i,.45,.13,"sawtooth",1);t&&t.frequency.exponentialRampToValueAtTime(900,i+.35)},clash(){if(!this.c)return;let i=this.c.currentTime;[523,811,1370].forEach(t=>this.tone(t,i,.1,.07,"square")),this.hit(i,.08,.22,2200),this.thud(.3)},trick(i){this.c&&[0,4,7,12].forEach((t,e)=>this.tone(392*Math.pow(2,(t+i*2)/12),this.c.currentTime+e*.045,.3,.09,"square",1))},thud(i){if(!this.c)return;let t=this.c.currentTime,e=this.tone(90,t,.2,i);e&&e.frequency.exponentialRampToValueAtTime(38,t+.15),this.hit(t,.16,i*.5,900)},end(i){this.c&&(i?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,e)=>this.tone(t,this.c.currentTime+e*.11,.8,.13,"triangle",1))},tick(i){this.c&&this.tone(i?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var Yh=0,Ol=1,$h=2;var xr=1,Zh=2,Cs=3,Ui=0,Ze=1,ke=2,es=0,Ps=1,Bl=2,kl=3,zl=4,Jh=5;var ns=100,Kh=101,jh=102,Qh=103,tu=104,eu=200,nu=201,iu=202,su=203,Gl=204,Vl=205,ru=206,au=207,ou=208,lu=209,cu=210,hu=211,uu=212,du=213,fu=214,_a=0,va=1,ya=2,bs=3,Ma=4,Sa=5,ba=6,Ta=7,Hl=0,pu=1,mu=2,ri=0,Wl=1,Xl=2,ql=3,Yl=4,$l=5,Zl=6,Jl=7;var Kl=300,Si=301,Fi=302,_r=303,vr=304,wa=1e3,Qn=1001,Aa=1002,Ue=1003,Ja=1004;var jl=1005;var un=1006,gu=1007;var is=1008;var An=1009,Ql=1010,tc=1011,Is=1012,Ka=1013,Yn=1014,En=1015,$n=1016,ja=1017,Qa=1018,ss=1020,ec=35902,nc=35899,ic=1021,sc=1022,Zn=1023,ei=1026,ai=1027,to=1028,eo=1029,Oi=1030,no=1031;var io=1033,yr=33776,Mr=33777,Sr=33778,br=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Tr=37490,po=37491,mo=37808,go=37809,xo=37810,_o=37811,vo=37812,yo=37813,Mo=37814,So=37815,bo=37816,To=37817,wo=37818,Ao=37819,Eo=37820,Ro=37821,Co=36492,Po=36494,Io=36495,Lo=36283,Do=36284,wr=36285,No=36286;var Js=2300,Ea=2301,ga=2302,Pl=2303,Il=2400,Ll=2401,Dl=2402;var xu=3200;var rc=0,_u=1,bi="",yn="srgb",Ki="srgb-linear",Ks="linear",Me="srgb";var xa=7680;var vu=519,yu=512,Mu=513,Su=514,ac=515,bu=516,Tu=517,oc=518,lc=519,wu=35044,cc=35048;var hc="300 es",Nn=2e3,js=2001;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=Qs("canvas");return i.style.display="block",i}var vh={},Ts=null;function uc(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function Eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Eu(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Eu(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ti(...i){let t=i.join(" ");t in vh||(vh[t]=!0,qt(...i))}function Ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cu={[_a]:_a,[ya]:ba,[Ma]:Ma,[bs]:Sa,[va]:va,[ba]:ya,[Ta]:Ta,[Sa]:bs},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,Ra=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Qd(i,t){return(i%t+t)%t}function ll(i,t,e){return(1-e)*i+e*t}function Uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xc=class xc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xc.prototype.isVector2=!0;var he=xc,Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+f*_;m<0&&(u=-u,p=-p,x=-x,_=-_,m=-m);let d=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);d=Math.sin(d*v)/A,o=Math.sin(o*v)/A,l=l*d+u*o,c=c*d+p*o,h=h*d+x*o,f=f*d+_*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+x*o,f=f*d+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*p-c*u,t[e+1]=l*x+h*u+c*f-o*p,t[e+2]=c*x+h*p+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_c=class _c{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_c.prototype.isVector3=!0;var q=_c,cl=new q,yh=new Mn,vc=class vc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],x=n[8],_=s[0],m=s[3],d=s[6],v=s[1],A=s[4],b=s[7],R=s[2],T=s[5],g=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*m+o*A+l*T,r[6]=a*d+o*b+l*g,r[1]=c*_+h*v+f*R,r[4]=c*m+h*A+f*T,r[7]=c*d+h*b+f*g,r[2]=u*_+p*v+x*R,r[5]=u*m+p*A+x*T,r[8]=u*d+p*b+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=e*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var Jt=vc,hl=new Jt,Mh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var de=nf();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Qs("canvas")),ls.width=t.width,ls.height=t.height;let s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var rf=0,dl=new q,dn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=un,a=is,o=Zn,l=An,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ar(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Kl;dn.DEFAULT_ANISOTROPY=1;var yc=class yc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],x=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(p+1)/2,R=(d+1)/2,T=(h+u)/4,g=(f+_)/4,y=(x+m)/4;return A>b&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=g/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;var Pe=yc,Pa=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Za=class Za{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,x,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,x,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=x,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,x=c*h,_=c*f;e[0]=u+_*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,x=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=x*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ei.crossVectors(n,_n),Ei.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ei.crossVectors(n,_n)),Ei.normalize(),Vr.crossVectors(_n,Ei),s[0]=Ei.x,s[4]=Vr.x,s[8]=_n.x,s[1]=Ei.y,s[5]=Vr.y,s[9]=_n.y,s[2]=Ei.z,s[6]=Vr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],x=n[2],_=n[6],m=n[10],d=n[14],v=n[3],A=n[7],b=n[11],R=n[15],T=s[0],g=s[4],y=s[8],I=s[12],E=s[1],N=s[5],B=s[9],w=s[13],L=s[2],F=s[6],V=s[10],P=s[14],U=s[3],G=s[7],W=s[11],it=s[15];return r[0]=a*T+o*E+l*L+c*U,r[4]=a*g+o*N+l*F+c*G,r[8]=a*y+o*B+l*V+c*W,r[12]=a*I+o*w+l*P+c*it,r[1]=h*T+f*E+u*L+p*U,r[5]=h*g+f*N+u*F+p*G,r[9]=h*y+f*B+u*V+p*W,r[13]=h*I+f*w+u*P+p*it,r[2]=x*T+_*E+m*L+d*U,r[6]=x*g+_*N+m*F+d*G,r[10]=x*y+_*B+m*V+d*W,r[14]=x*I+_*w+m*P+d*it,r[3]=v*T+A*E+b*L+R*U,r[7]=v*g+A*N+b*F+R*G,r[11]=v*y+A*B+b*V+R*W,r[15]=v*I+A*w+b*P+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],_=t[7],m=t[11],d=t[15],v=l*p-c*u,A=o*p-c*f,b=o*u-l*f,R=a*p-c*h,T=a*u-l*h,g=a*f-o*h;return e*(_*v-m*A+d*b)-n*(x*v-m*R+d*T)+s*(x*A-_*R+d*g)-r*(x*b-_*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],_=t[13],m=t[14],d=t[15],v=e*o-n*a,A=e*l-s*a,b=e*c-r*a,R=n*l-s*o,T=n*c-r*o,g=s*c-r*l,y=h*_-f*x,I=h*m-u*x,E=h*d-p*x,N=f*m-u*_,B=f*d-p*_,w=u*d-p*m,L=v*w-A*B+b*N+R*E-T*I+g*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=(o*w-l*B+c*N)*F,t[1]=(s*B-n*w-r*N)*F,t[2]=(_*g-m*T+d*R)*F,t[3]=(u*T-f*g-p*R)*F,t[4]=(l*E-a*w-c*I)*F,t[5]=(e*w-s*E+r*I)*F,t[6]=(m*b-x*g-d*A)*F,t[7]=(h*g-u*b+p*A)*F,t[8]=(a*B-o*E+c*y)*F,t[9]=(n*E-e*B-r*y)*F,t[10]=(x*T-_*b+d*v)*F,t[11]=(f*b-h*T-p*v)*F,t[12]=(o*I-a*N-l*y)*F,t[13]=(e*N-n*I+s*y)*F,t[14]=(_*A-x*R-m*v)*F,t[15]=(h*R-f*A+u*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,x=r*f,_=a*h,m=a*f,d=o*f,v=l*c,A=l*h,b=l*f,R=n.x,T=n.y,g=n.z;return s[0]=(1-(_+d))*R,s[1]=(p+b)*R,s[2]=(x-A)*R,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(u+d))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(x+A)*g,s[9]=(m-v)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Nn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Nn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Za.prototype.isMatrix4=!0;var _e=Za,cs=new q,Gn=new _e,af=new q(0,0,0),of=new q(1,1,1),Ei=new q,Vr=new q,_n=new q,bh=new _e,Th=new Mn,ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,wh=new q,hs=new Mn,fi=new _e,Hr=new q,Ws=new q,cf=new q,hf=new Mn,Ah=new q(1,0,0),Eh=new q(0,1,0),Rh=new q(0,0,1),Ch={type:"added"},uf={type:"removed"},us={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,bn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new ii,n=new Mn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ws,Hr,this.up):fi.lookAt(Hr,Ws,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(fi),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),us.child=t,this.dispatchEvent(us),us.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=t}};bn.DEFAULT_UP=new q(0,1,0);var ln=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Qd(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return de.workingToColorSpace(an.copy(this),t),Math.round(fe(an.r*255,0,255))*65536+Math.round(fe(an.g*255,0,255))*256+Math.round(fe(an.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=yn){de.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(qi),Vn.s===0&&(Vn.h=qi.h),qi.s===0&&(qi.h=Vn.h);let n=ll(Vn.h,qi.h,e),s=ll(Vn.s,qi.s,e),r=ll(Vn.l,qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new $t;$t.NAMES=Pu;var nr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new q,pi=new q,xl=new q,mi=new q,ds=new q,fs=new q,Ph=new q,_l=new q,vl=new q,yl=new q,Ml=new Pe,Sl=new Pe,bl=new Pe,ir=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),pi.subVectors(n,e),xl.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(pi),l=Hn.dot(xl),c=pi.dot(pi),h=pi.dot(xl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),pi.subVectors(t,e),Hn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),_l.subVectors(t,n);let l=ds.dot(_l),c=fs.dot(_l);if(l<=0&&c<=0)return e.copy(n);vl.subVectors(t,s);let h=ds.dot(vl),f=fs.dot(vl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ds,a);yl.subVectors(t,r);let p=ds.dot(yl),x=fs.dot(yl);if(x>=0&&p<=x)return e.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(fs,o);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return Ph.subVectors(r,s),o=(f-h)/(f-h+(p-x)),e.copy(s).addScaledVector(Ph,o);let d=1/(m+_+u);return a=_*d,o=u*d,e.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xs),Xr.subVectors(this.max,Xs),ps.subVectors(t.a,Xs),ms.subVectors(t.b,Xs),gs.subVectors(t.c,Xs),!Tl(ff,ps,ms,gs,Xr)))return!1;Ri.subVectors(ms,ps),Ci.subVectors(gs,ms),Yi.subVectors(ps,gs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Yi.y,Yi.x,0];return Tl(e,ps,ms,gs,Xr)?(qr.crossVectors(Ri,Ci),e=[qr.x,qr.y,qr.z],Tl(e,ps,ms,gs,Xr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new q,new q,new q,new q,new q,new q,new q,new q],Wn=new q,Wr=new si,ps=new q,ms=new q,gs=new q,Ri=new q,Ci=new q,Yi=new q,Xs=new q,Xr=new q,qr=new q,$i=new q,ff=[1,0,0,0,1,0,0,0,1];function Tl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new q,Yr=new he,pf=0,Xe=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var sr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},mf=new si,qs=new q,wl=new q,qn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(wl)),this.expandByPoint(qs.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gf=0,Dn=new _e,Al=new bn,xs=new q,vn=new si,Ys=new si,Kn=new q,$r=new q,Zr=new q,Se=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,vn.min),Zr.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?($r.addVectors(vn.min,Ys.min),Zr.addVectors(vn.max,Ys.max),vn.expandByPoint($r),vn.expandByPoint(Zr)):(vn.expandByPoint(Ys.min),vn.expandByPoint(Ys.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kn.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Kn.add(xs)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new q,l[I]=new q;let h=new q,f=new q,u=new q,p=new he,x=new he,_=new he,m=new q,d=new q;function v(I,E,N){c[I]=c[E]=c[N]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,E),_.fromBufferAttribute(r,N),f.sub(h),u.sub(h),x.sub(p),_.sub(p);let B=1/(x.x*_.y-_.x*x.y);isFinite(B)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(B),d.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(B),o[I].add(m),o[E].add(m),o[N].add(m),l[I].add(d),l[E].add(d),l[N].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,E=A.length;I<E;++I){let N=A[I],B=N.start,w=N.count;for(let L=B,F=Math.min(t.count,B+w);L<F;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new q,R=new q,T=new q,g=new q;function y(I){T.fromBufferAttribute(s,I),g.copy(T);let E=o[I];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),R.crossVectors(g,E);let B=R.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,B)}for(let I=0,E=n.count;I<E;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,f=new q;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)u[x++]=c[p++]}return new Xe(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new q,xf=new q,_f=new Jt,Xn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vf=0,Ii=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Ps,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new q,Rl=new q,Jr=new q,Kr=new q,ar=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jr),o=Kr.dot(this.direction),l=-Kr.dot(Jr),c=Kr.lengthSq(),h=Math.abs(1-a*a),f,u,p,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rl).addScaledVector(Jr,u),p}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,_=e.y-a.y,m=e.z-a.z,d=n.x-a.x,v=n.y-a.y,A=n.z-a.z,b=Math.abs(l),R=Math.abs(c),T=Math.abs(h),g,y,I,E,N,B,w,L,F,V,P,U;if(b>=R&&b>=T?(I=l,B=f,F=x,U=d,l>=0?(g=c,y=h,E=u,N=p,w=_,L=m,V=v,P=A):(g=h,y=c,E=p,N=u,w=m,L=_,V=A,P=v)):R>=T?(I=c,B=u,F=_,U=v,c>=0?(g=h,y=l,E=p,N=f,w=m,L=x,V=A,P=d):(g=l,y=h,E=f,N=p,w=x,L=m,V=d,P=A)):(I=h,B=p,F=m,U=A,h>=0?(g=l,y=c,E=f,N=u,w=x,L=_,V=d,P=v):(g=c,y=l,E=u,N=f,w=_,L=x,V=v,P=d)),I===0)return null;let G=g/I,W=y/I,it=1/I,lt=E-G*B,Lt=N-W*B,Z=w-G*F,dt=L-W*F,Et=V-G*U,Ut=P-W*U,vt=Et*dt-Ut*Z,Gt=lt*Ut-Lt*Et,we=Z*Lt-dt*lt;if(s){if(vt<0||Gt<0||we<0)return null}else if((vt<0||Gt<0||we<0)&&(vt>0||Gt>0||we>0))return null;let kt=vt+Gt+we;if(kt===0)return null;let ge=it*(vt*B+Gt*F+we*U);return(kt>0?ge<0:ge>0)?null:this.at(ge/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ih=new _e,Zi=new ar,jr=new qn,Lh=new q,Qr=new q,ta=new q,ea=new q,Dh=new q,Nh=new q,Uh=new q,na=new he,ia=new he,sa=new he,Cl=new Pe,ra=new Pe,Fh=new q,aa=new q,Ie=class extends bn{constructor(t=new Se,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ra.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Cl.fromBufferAttribute(a[c],e),o?ra.addScaledVector(Cl,f):ra.addScaledVector(Cl.sub(n),f))}n.add(ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(jr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(jr,Lh)===null||Zi.origin.distanceToSquared(Lh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],d=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,R=A;b<R;b+=3){let T=o.getX(b),g=o.getX(b+1),y=o.getX(b+2);s=oa(this,d,t,n,c,h,f,T,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,d=_;m<d;m+=3){let v=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=oa(this,a,t,n,c,h,f,v,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],d=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,R=A;b<R;b+=3){let T=b,g=b+1,y=b+2;s=oa(this,d,t,n,c,h,f,T,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,d=_;m<d;m+=3){let v=m,A=m+1,b=m+2;s=oa(this,a,t,n,c,h,f,v,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yf(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qr),i.getVertexAttribute("position",l,ta),i.getVertexAttribute("position",c,ea);let h=yf(i,t,e,n,Qr,ta,ea,Fh);if(h){let f=new q;ir.getBarycoord(Fh,Qr,ta,ea,f),s&&(i.getVertexAttribute("uv",o,na),i.getVertexAttribute("uv",l,ia),i.getVertexAttribute("uv",c,sa),h.uv=new he().addScaledVector(na,f.x).addScaledVector(ia,f.y).addScaledVector(sa,f.z)),r&&(i.getVertexAttribute("uv1",o,na),i.getVertexAttribute("uv1",l,ia),i.getVertexAttribute("uv1",c,sa),h.uv1=new he().addScaledVector(na,f.x).addScaledVector(ia,f.y).addScaledVector(sa,f.z)),a&&(i.getVertexAttribute("normal",o,Dh),i.getVertexAttribute("normal",l,Nh),i.getVertexAttribute("normal",c,Uh),h.normal=new q().addScaledVector(Dh,f.x).addScaledVector(Nh,f.y).addScaledVector(Uh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};ir.getNormal(Qr,ta,ea,u.normal),h.face=u,h.barycoord=f}return h}var or=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new _e,Oh=new _e,la=[],Bh=new si,Mf=new _e,$s=new Ie,Zs=new qn,ji=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Bh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Zs.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Oh.multiplyMatrices(n,_s),$s.matrixWorld=Oh,$s.raycast(t,la);for(let a=0,o=la.length;a<o;a++){let l=la[a];l.instanceId=r,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,to,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new qn,Sf=new he(.5,.5),ca=new q,Qi=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],x=r[8],_=r[9],m=r[10],d=r[11],v=r[12],A=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,d-x,R-v).normalize(),s[1].setComponents(c+a,p+h,d+x,R+v).normalize(),s[2].setComponents(c+o,p+f,d+_,R+A).normalize(),s[3].setComponents(c-o,p-f,d-_,R-A).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,d-m,R-b).normalize();else if(s[4].setComponents(c-l,p-u,d-m,R-b).normalize(),e===Nn)s[5].setComponents(c+l,p+u,d+m,R+b).normalize();else if(e===js)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Sf.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kh=new _e,La=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(kh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Da=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zh=new _e,Nl=new ar,ha=new qn,ua=new q,cr=class extends bn{constructor(t=new Se,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;zh.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(zh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=u,_=p;x<_;x++){let m=c.getX(x);ua.fromBufferAttribute(f,m),Gh(ua,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=u,_=p;x<_;x++)ua.fromBufferAttribute(f,x),Gh(ua,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gh(i,t,e,n,s,r,a){let o=Nl.distanceSqToPoint(i);if(o<e){let l=new q;Nl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var hr=class extends dn{constructor(t=[],e=Si,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ur=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends dn{constructor(t,e,n=Yn,s,r,a,o=Ue,l=Ue,c,h=ei,f=1){if(h!==ei&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends vi{constructor(t,e=Yn,n=Si,s,r,a=Ue,o=Ue,l,c=ei){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function x(_,m,d,v,A,b,R,T,g,y,I){let E=b/g,N=R/y,B=b/2,w=R/2,L=T/2,F=g+1,V=y+1,P=0,U=0,G=new q;for(let W=0;W<V;W++){let it=W*N-w;for(let lt=0;lt<F;lt++){let Lt=lt*E-B;G[_]=Lt*v,G[m]=it*A,G[d]=L,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[d]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(lt/g),f.push(1-W/y),P+=1}}for(let W=0;W<y;W++)for(let it=0;it<g;it++){let lt=u+it+F*W,Lt=u+it+F*(W+1),Z=u+(it+1)+F*(W+1),dt=u+(it+1)+F*W;l.push(lt,Lt,dt),l.push(Lt,Z,dt),U+=6}o.addGroup(p,U,I),p+=U,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pr=class i extends Se{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,x=n*2+r,_=s+1,m=new q,d=new q;for(let v=0;v<=x;v++){let A=0,b=0,R=0,T=0;if(v<=n){let I=v/n,E=I*Math.PI/2;b=-h-t*Math.cos(E),R=t*Math.sin(E),T=-t*Math.cos(E),A=I*f}else if(v<=n+r){let I=(v-n)/r;b=-h+I*e,R=t,T=0,A=f+I*u}else{let I=(v-n-r)/n,E=I*Math.PI/2;b=h+t*Math.sin(E),R=t*Math.cos(E),T=t*Math.sin(E),A=f+u+I*f}let g=Math.max(0,Math.min(1,A/p)),y=0;v===0?y=-.5/s:v===x&&(y=.5/s);for(let I=0;I<=s;I++){let E=I/s,N=E*Math.PI*2,B=Math.sin(N),w=Math.cos(N);d.x=-R*w,d.y=b,d.z=R*B,o.push(d.x,d.y,d.z),m.set(-R*w,T,R*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+y,g)}if(v>0){let I=(v-1)*_;for(let E=0;E<s;E++){let N=I+E,B=I+E+1,w=v*_+E,L=v*_+E+1;a.push(N,B,w),a.push(B,L,w)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ts=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,_=[],m=n/2,d=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(p,2));function v(){let b=new q,R=new q,T=0,g=(e-t)/n;for(let y=0;y<=r;y++){let I=[],E=y/r,N=E*(e-t)+t;for(let B=0;B<=s;B++){let w=B/s,L=w*l+o,F=Math.sin(L),V=Math.cos(L);R.x=N*F,R.y=-E*n+m,R.z=N*V,f.push(R.x,R.y,R.z),b.set(F,g,V).normalize(),u.push(b.x,b.y,b.z),p.push(w,1-E),I.push(x++)}_.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let E=_[I][y],N=_[I+1][y],B=_[I+1][y+1],w=_[I][y+1];(t>0||I!==0)&&(h.push(E,N,w),T+=3),(e>0||I!==r-1)&&(h.push(N,B,w),T+=3)}c.addGroup(d,T,0),d+=T}function A(b){let R=x,T=new he,g=new q,y=0,I=b===!0?t:e,E=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),x++;let N=x;for(let B=0;B<=s;B++){let L=B/s*l+o,F=Math.cos(L),V=Math.sin(L);g.x=I*V,g.y=m*E,g.z=I*F,f.push(g.x,g.y,g.z),u.push(0,E,0),T.x=F*.5+.5,T.y=V*.5*E+.5,p.push(T.x,T.y),x++}for(let B=0;B<s;B++){let w=R+B,L=N+B;b===!0?h.push(L,L+1,w):h.push(L+1,L,w),y+=3}c.addGroup(d,y,b===!0?1:2),d+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yi=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],x=[],_=[],m=[];for(let d=0;d<h;d++){let v=d*u-a;for(let A=0;A<c;A++){let b=A*f-r;x.push(b,-v,0),_.push(0,0,1),m.push(A/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let A=v+c*d,b=v+c*(d+1),R=v+1+c*(d+1),T=v+1+c*d;p.push(A,b,T),p.push(b,R,T)}this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mi=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new q,u=new q,p=[],x=[],_=[],m=[];for(let d=0;d<=n;d++){let v=[],A=d/n,b=a+A*o,R=t*Math.cos(b),T=Math.sqrt(t*t-R*R),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let I=y/e,E=s+I*r;f.x=-T*Math.cos(E),f.y=R,f.z=T*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(I+g,1-A),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let A=h[d][v+1],b=h[d][v],R=h[d+1][v],T=h[d+1][v+1];(d!==0||a>0)&&p.push(A,b,T),(d!==n-1||l<Math.PI)&&p.push(b,R,T)}this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Un=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new q,p=new q,x=new q;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let d=0;d<=s;d++){let v=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),f.push(d/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let d=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,A=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(d,v,b),l.push(v,A,b)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vh(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Iu={clone:rs,merge:cn},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ua=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,o=2*e-n;break;case Dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,l=2*n-e;break;case Dl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,d=-u*m+2*u*_-u*x,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,A=(-1-p)*m+(1.5+p)*_+.5*x,b=p*m-p*_;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+v*a[c+R]+A*a[l+R]+b*a[f+R];return r}},Ba=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ka=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),_=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let _=a[c+x],m=a[l+x],d=p*u+x*2,v=f[d],A=f[d+1],b=t*u+x*2,R=h[b],T=h[b+1],g=Ef(n,e,v,R,s);r[x]=Lu(g,_,A,T,m)}return r}};function Lu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Af(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ef(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Af(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),da(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break;case Pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;da(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;da(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ea;var Di=class extends wn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Js;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="color";var Va=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="number";var Ha=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends wn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Js;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Du=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=new q,pa=new Mn,jn=new q,gr=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fa,pa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fa,pa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new q,Xh=new he,qh=new he,on=class extends gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Xh,qh),e.subVectors(qh,Xh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ya=class extends gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ys=-90,Ms=1,Rs=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ys,Ms,t,e);s.layers=this.layers,this.add(s);let r=new on(ys,Ms,t,e);r.layers=this.layers,this.add(r);let a=new on(ys,Ms,t,e);a.layers=this.layers,this.add(a);let o=new on(ys,Ms,t,e);o.layers=this.layers,this.add(o);let l=new on(ys,Ms,t,e);l.layers=this.layers,this.add(l);let c=new on(ys,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},$a=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",Rf=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Cf="[^"+pc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",mc),If=/(WCOD+)?/.source.replace("WCOD",Cf),Lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Nf=new RegExp("^"+Pf+If+Lf+Df+"$"),Uf=["material","materials","bones","map"],ma=["__proto__","constructor","prototype"],Ul=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(t){let e=Nf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ma.includes(n)||ma.includes(e.objectIndex)||ma.includes(s)||ma.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ul;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var Mc=class Mc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mc.prototype.isMatrix2=!0;var Fl=Mc;function gc(i,t,e,n){let s=Ff(n);switch(e){case ic:return i*t;case to:return i*t/s.components*s.byteLength;case eo:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case no:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case io:return i*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case Tr:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Co:case Po:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wr:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(i){switch(i){case An:case Ql:return{byteLength:1,components:1};case Is:case tc:case $n:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case Yn:case Ka:case En:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ed(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bf(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let _=u[p],m=u[x];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,u[p]=m)}u.length=p+1;for(let x=0,_=u.length;x<_;x++){let m=u[x];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ANISOTROPY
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Op=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform float backgroundBlurriness;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:kf,alphahash_pars_fragment:zf,alphamap_fragment:Gf,alphamap_pars_fragment:Vf,alphatest_fragment:Hf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:qf,batching_pars_vertex:Yf,batching_vertex:$f,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:Kf,iridescence_fragment:jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:xp,envmap_pars_fragment:_p,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Pp,envmap_vertex:yp,fog_vertex:Mp,fog_pars_vertex:Sp,fog_fragment:bp,fog_pars_fragment:Tp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Np,lights_physical_fragment:Up,lights_physical_pars_fragment:Fp,lights_fragment_begin:Op,lights_fragment_maps:Bp,lights_fragment_end:kp,lightprobes_pars_fragment:zp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:$p,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Kp,morphcolor_vertex:jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:tm,morphtarget_vertex:em,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:xm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:Mm,shadowmap_vertex:Sm,shadowmask_pars_fragment:bm,skinbase_vertex:Tm,skinning_pars_vertex:wm,skinning_vertex:Am,skinnormal_vertex:Em,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Im,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:Om,background_vert:Bm,background_frag:km,backgroundCube_vert:zm,backgroundCube_frag:Gm,cube_vert:Vm,cube_frag:Hm,depth_vert:Wm,depth_frag:Xm,distance_vert:qm,distance_frag:Ym,equirect_vert:$m,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:Km,meshbasic_vert:jm,meshbasic_frag:Qm,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:x0},Cr=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:es});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===is&&(e.minFilter=un),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new Ie(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ko(i,t,e){return new Cr(i,{minFilter:is,generateMipmaps:t,type:$n,colorSpace:Ki,depthBuffer:e})}function Ds(i,t,e){return new $e({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ze,blending:es,depthTest:!1,depthWrite:!1})}function Nu(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,Fu=256,v0=512,Tc=class{constructor(t){this._cubeMapGenerator=new Bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Uo(6/r),16),_0),o=Math.min(2*a,Fu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ko(a,!1,!1),n.texture.minFilter=un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uo(s),Fu),v0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function y0(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},li={basic:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:cn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:cn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:cn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:cn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:cn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:cn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:cn([Tt.common,Tt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:cn([Tt.lights,Tt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};li.physical={uniforms:cn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Fo={r:0,b:0,g:0},M0=new _e,nd=new Jt;nd.set(-1,0,0,0,1,0,0,0,1);function S0(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,x=null;function _(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Si||g===Fi||g===_r||g===vr)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=t.get(T)}return T}function m(R){let T=R.background,g=p.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(R,g));let y=R.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==y){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Tc(i)),g.renderTarget=x.fromTexture(T,y,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function d(R){let T=!1,g=_(R);g===null?A(a,o):g&&g.isColor&&(A(g,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,T){let g=_(T);g&&g.isCubeTexture?(c===void 0&&(c=new Ie(new fn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:rs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=de.getTransfer(g.colorSpace)!==Me,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ie(new yi(2,2),new $e({name:"BackgroundMaterial",uniforms:rs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=de.getTransfer(g.colorSpace)!==Me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB(Fo,fc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:d,addToRenderList:v,dispose:b}}function b0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,B,w,L,F){let V=!1,P=f(N,L,w,B);r!==P&&(r=P,c(r.object)),V=p(N,L,w,F),V&&x(N,L,w,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(N,B,w,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,B,w,L){let F=L.wireframe===!0,V=n[B.id];V===void 0&&(V={},n[B.id]=V);let P=N.isInstancedMesh===!0?N.id:0,U=V[P];U===void 0&&(U={},V[P]=U);let G=U[w.id];G===void 0&&(G={},U[w.id]=G);let W=G[F];return W===void 0&&(W=u(l()),G[F]=W),W}function u(N){let B=[],w=[],L=[];for(let F=0;F<e;F++)B[F]=0,w[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:w,attributeDivisors:L,object:N,attributes:{},index:null}}function p(N,B,w,L){let F=r.attributes,V=B.attributes,P=0,U=w.getAttributes();for(let G in U)if(U[G].location>=0){let it=F[G],lt=V[G];if(lt===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),it===void 0||it.attribute!==lt||lt&&it.data!==lt.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function x(N,B,w,L){let F={},V=B.attributes,P=0,U=w.getAttributes();for(let G in U)if(U[G].location>=0){let it=V[G];it===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let lt={};lt.attribute=it,it&&it.data&&(lt.data=it.data),F[G]=lt,P++}r.attributes=F,r.attributesNum=P,r.index=L}function _(){let N=r.newAttributes;for(let B=0,w=N.length;B<w;B++)N[B]=0}function m(N){d(N,0)}function d(N,B){let w=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;w[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),F[N]!==B&&(i.vertexAttribDivisor(N,B),F[N]=B)}function v(){let N=r.newAttributes,B=r.enabledAttributes;for(let w=0,L=B.length;w<L;w++)B[w]!==N[w]&&(i.disableVertexAttribArray(w),B[w]=0)}function A(N,B,w,L,F,V,P){P===!0?i.vertexAttribIPointer(N,B,w,F,V):i.vertexAttribPointer(N,B,w,L,F,V)}function b(N,B,w,L){_();let F=L.attributes,V=w.getAttributes(),P=B.defaultAttributeValues;for(let U in V){let G=V[U];if(G.location>=0){let W=F[U];if(W===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),W!==void 0){let it=W.normalized,lt=W.itemSize,Lt=t.get(W);if(Lt===void 0)continue;let Z=Lt.buffer,dt=Lt.type,Et=Lt.bytesPerElement,Ut=dt===i.INT||dt===i.UNSIGNED_INT||W.gpuType===Ka;if(W.isInterleavedBufferAttribute){let vt=W.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,we=W.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let kt=0;kt<G.locationSize;kt++)d(G.location+kt,vt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let kt=0;kt<G.locationSize;kt++)m(G.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let kt=0;kt<G.locationSize;kt++)A(G.location+kt,lt/G.locationSize,dt,it,Gt*Et,(we+lt/G.locationSize*kt)*Et,Ut)}else{if(W.isInstancedBufferAttribute){for(let vt=0;vt<G.locationSize;vt++)d(G.location+vt,W.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let vt=0;vt<G.locationSize;vt++)m(G.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let vt=0;vt<G.locationSize;vt++)A(G.location+vt,lt/G.locationSize,dt,it,lt*Et,lt/G.locationSize*vt*Et,Ut)}}else if(P!==void 0){let it=P[U];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}v()}function R(){I();for(let N in n){let B=n[N];for(let w in B){let L=B[w];for(let F in L){let V=L[F];for(let P in V)h(V[P].object),delete V[P];delete L[F]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let w in B){let L=B[w];for(let F in L){let V=L[F];for(let P in V)h(V[P].object),delete V[P];delete L[F]}}delete n[N.id]}function g(N){for(let B in n){let w=n[B];for(let L in w){let F=w[L];if(F[N.id]===void 0)continue;let V=F[N.id];for(let P in V)h(V[P].object),delete V[P];delete F[N.id]}}}function y(N){for(let B in n){let w=n[B],L=N.isInstancedMesh===!0?N.id:0,F=w[L];if(F!==void 0){for(let V in F){let P=F[V];for(let U in P)h(P[U].object),delete P[U];delete F[V]}delete w[L],Object.keys(w).length===0&&delete n[B]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function T0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Zn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==An&&g!==En&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:R,samples:T}}function A0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,A=v*4,b=d.clippingState||null;l.value=b,b=h(x,u,A,p);for(let R=0;R!==A;++R)b[R]=e[R];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,x){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let d=p+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,b=p;A!==_;++A,b+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ou=256,E0=3,R0=20,id=256,sd=16,C0=3,P0=new q,I0=new $t,zo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=P0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(I0));let m=new Rs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ou,Uo(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Fi?this._setSize(t.image.length===0?Ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ko(t,!1,!1),n=Math.log2(t)-E0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=D0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function L0(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function D0(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function N0(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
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
	`)}function U0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===_r||p===vr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Cr(x.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===_r||p===vr,_=p===Si||p===Fi;if(x||_){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new zo(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new zo(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===_r?u.mapping=Si:p===vr&&(u.mapping=Fi),u}function l(u){let p=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function F0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(x){let _=x.index,m=x.attributes.position,d=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,A=m.count>=65535?rr:sr,b=new A(Math.ceil(v/3)*6,1),R=b.array;if(_!==null){let g=_.array;d=_.version;for(let y=0,I=0;y<v;y+=3){let E=g[y+0],N=g[y+1],B=g[y+2];R[I++]=E,R[I++]=N,R[I++]=N,R[I++]=B,R[I++]=B,R[I++]=E}}else{d=m.version;for(let g=0,y=0;g<v;g+=3){let I=g+0,E=g+1,N=g+2;R[y++]=I,R[y++]=E,R[y++]=E,R[y++]=N,R[y++]=N,R[y++]=I}}b.version=d;let T=r.get(x);T&&t.remove(T),r.set(x,b)}function u(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function B0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function k0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z0(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),_===!0&&(A=3);let b=o.attributes.position.count*A,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*R*4*f),g=new tr(T,b,R,f);g.type=En,g.needsUpdate=!0;let y=A*4;for(let E=0;E<f;E++){let N=m[E],B=d[E],w=v[E],L=b*R*4*E;for(let F=0;F<N.count;F++){let V=F*y;p===!0&&(s.fromBufferAttribute(N,F),T[L+V+0]=s.x,T[L+V+1]=s.y,T[L+V+2]=s.z,T[L+V+3]=0),x===!0&&(s.fromBufferAttribute(B,F),T[L+V+4]=s.x,T[L+V+5]=s.y,T[L+V+6]=s.z,T[L+V+7]=0),_===!0&&(s.fromBufferAttribute(w,F),T[L+V+8]=s.x,T[L+V+9]=s.y,T[L+V+10]=s.z,T[L+V+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new he(b,R)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function G0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var V0={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function H0(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,f),p=new Ya(-1,1,1,-1,0,1),x=null,_=null,m=!1,d,v=null,A=[],b=!1,R=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let y=0;y<A.length;y++){let I=A[y];I.setSize&&I.setSize(T,g)}},this.setEffects=function(T){A=T,b=A.length>0&&A[0].isRenderPass===!0;let g=a.width,y=a.height;A.length>0&&o===null&&(o=new Sn(g,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(g,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new vi(g,y),r===!0&&(c.format=ai,c.type=ss)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<A.length;E++){let N=A[E];N.setSize&&N.setSize(g,y),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,g){if(m||T.toneMapping===ri&&A.length===0)return!1;if(v=g,g!==null){let y=g.width,I=g.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return b===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=ri,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=d,m=!0;let g=performance.now(),y=(g-R)/1e3;R=g;let I=a,E=o;for(let N=0;N<A.length;N++){let B=A[N];B.enabled!==!1&&(B.render(T,E,I,y),B.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(x!==T.outputColorSpace||_!==T.toneMapping){x=T.outputColorSpace,_=T.toneMapping,f.defines={},de.getTransfer(x)===Me&&(f.defines.SRGB_TRANSFER="");let N=V0[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(v),T.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var rd=new dn,ad=new vi(1,1),od=new dr(1),ld=new tr,cd=new Ia,hd=new hr,Bu=[],ku=[],zu=new Float32Array(16),Gu=new Float32Array(9),Vu=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vo(i,t){let e=ku[t];e===void 0&&(e=new Int32Array(t),ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function $0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),Ke(e,n)}}function Z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),Ke(e,n)}}function J0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),Ke(e,n)}}function K0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Ho(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ho(ad):r=rd,e.setTexture2D(t||r,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ho(od):r=hd,e.setTextureCube(t||r,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function cg(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return $0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return K0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,t){i.uniform1fv(this.addr,t)}function ug(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function dg(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function fg(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function pg(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mg(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gg(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function vg(i,t){i.uniform3iv(this.addr,t)}function yg(i,t){i.uniform4iv(this.addr,t)}function Mg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function wg(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ho(ad):a=rd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ag(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cd,r[a])}function Eg(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ho(od):a=hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Rg(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ld,r[a])}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Rg}}var wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function Pg(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hu(e,c===void 0?new wc(o,i,t):new Ac(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ec(o),Hu(e,f)),e=f}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ig=37297,Lg=0;function Dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xu=new Jt;function Ng(i){de._getMatrix(Xu,de.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dg(i.getShaderSource(t),o)}else return r}function Ug(i,t){let e=Ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[$l]:"Custom"};function Og(i,t){let e=Fg[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new q;function Bg(){de.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function zg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(Vg,Hg)}function Hg(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rc(e)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(Wg,Xg)}function Xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qg={[xr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[Fi]:"ENVMAP_MODE_REFRACTION"};function Zg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function Kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zg(e),f=Kg(e),u=kg(e),p=zg(r),x=s.createProgram(),_,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(_=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?se.tonemapping_pars_fragment:"",e.toneMapping!==ri?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Rc(a),a=Yu(a,e),a=$u(a,e),o=Rc(o),o=Yu(o,e),o=$u(o,e),a=Zu(a),o=Zu(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+_+a,A=d+m+o,b=Wu(s,s.VERTEX_SHADER,v),R=Wu(s,s.FRAGMENT_SHADER,A);s.attachShader(x,b),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(b)||"",w=s.getShaderInfoLog(R)||"",L=N.trim(),F=B.trim(),V=w.trim(),P=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,R);else{let G=qu(s,b,"vertex"),W=qu(s,R,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+G+`
`+W)}else L!==""?qt("WebGLProgram: Program Info Log:",L):(F===""||V==="")&&(U=!1);U&&(E.diagnostics={runnable:P,programLog:L,vertexShader:{log:F,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(R),g=new Ls(s,x),y=Gg(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,Ig)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=R,this}var Qg=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function tx(i){return i===Oi||i===Tr||i===wr}function ex(i,t,e,n,s,r){let a=new er,o=new Cc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,I,E,N,B){let w=E.fog,L=N.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||F,V),U=u[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=W!==void 0?W.length:0,lt=0;L.morphAttributes.position!==void 0&&(lt=1),L.morphAttributes.normal!==void 0&&(lt=2),L.morphAttributes.color!==void 0&&(lt=3);let Lt,Z,dt,Et;if(U){let bt=li[U];Lt=bt.vertexShader,Z=bt.fragmentShader}else{Lt=g.vertexShader,Z=g.fragmentShader;let bt=o.getVertexShaderStage(g),ie=o.getFragmentShaderStage(g);o.update(g,bt,ie),dt=bt.id,Et=ie.id}let Ut=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Gt=N.isInstancedMesh===!0,we=N.isBatchedMesh===!0,kt=!!g.map,ge=!!g.matcap,ye=!!P,jt=ye&&P.isPMREMTexture===!0,Ne=!!g.aoMap,pe=!!g.lightMap,k=!!g.bumpMap&&g.wireframe===!1,j=!!g.normalMap,ct=!!g.displacementMap,Ct=!!g.emissiveMap,Rt=!!g.metalnessMap,Bt=!!g.roughnessMap,Qt=g.anisotropy>0,O=g.clearcoat>0,ce=g.diffuseRoughness>0,Vt=g.dispersion>0,te=g.retroreflectivity>0,ot=g.iridescence>0,ee=g.sheen>0,wt=g.transmission>0,Pt=Qt&&!!g.anisotropyMap,C=O&&!!g.clearcoatMap,M=O&&!!g.clearcoatNormalMap,H=O&&!!g.clearcoatRoughnessMap,nt=ce&&!!g.diffuseRoughnessMap,Q=ot&&!!g.iridescenceMap,ut=ot&&!!g.iridescenceThicknessMap,pt=ee&&!!g.sheenColorMap,tt=ee&&!!g.sheenRoughnessMap,et=!!g.specularMap,mt=!!g.specularColorMap,It=!!g.specularIntensityMap,D=wt&&!!g.transmissionMap,K=wt&&!!g.thicknessMap,st=!!g.gradientMap,ht=!!g.alphaMap,gt=g.alphaTest>0,St=!!g.alphaHash,Ht=!!g.extensions,rt=ri;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=i.toneMapping);let ne=jt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ot={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:Z,defines:g.defines,customVertexShaderID:dt,customFragmentShaderID:Et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:we,batchingColor:we&&N._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&N.instanceColor!==null,instancingMorph:Gt&&N.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:ge,envMap:ye,envMapMode:ye&&P.mapping,envMapPMREM:jt,envMapMaxLod:jt?ne.length-1:null,envMapSize:jt?ne[0].width:null,aoMap:Ne,lightMap:pe,bumpMap:k,normalMap:j,displacementMap:ct,emissiveMap:Ct,normalMapObjectSpace:j&&g.normalMapType===_u,normalMapTangentSpace:j&&g.normalMapType===rc,packedNormalMap:j&&g.normalMapType===rc&&tx(g.normalMap.format),metalnessMap:Rt,roughnessMap:Bt,anisotropy:Qt,anisotropyMap:Pt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:ce,diffuseRoughnessMap:nt,dispersion:Vt,retroreflection:te,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:ut,sheen:ee,sheenColorMap:pt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:mt,specularIntensityMap:It,transmission:wt,transmissionMap:D,thicknessMap:K,gradientMap:st,opaque:g.transparent===!1&&g.blending===Ps&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:St,combine:g.combine,mapUv:kt&&p(g.map.channel),aoMapUv:Ne&&p(g.aoMap.channel),lightMapUv:pe&&p(g.lightMap.channel),bumpMapUv:k&&p(g.bumpMap.channel),normalMapUv:j&&p(g.normalMap.channel),displacementMapUv:ct&&p(g.displacementMap.channel),emissiveMapUv:Ct&&p(g.emissiveMap.channel),metalnessMapUv:Rt&&p(g.metalnessMap.channel),roughnessMapUv:Bt&&p(g.roughnessMap.channel),anisotropyMapUv:Pt&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(g.sheenRoughnessMap.channel),specularMapUv:et&&p(g.specularMap.channel),specularColorMapUv:mt&&p(g.specularColorMap.channel),specularIntensityMapUv:It&&p(g.specularIntensityMap.channel),transmissionMapUv:D&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:ht&&p(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(j||Qt),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(kt||ht),fog:!!w,useFog:g.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&j===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===Me,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===Me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ke,flipSided:g.side===Ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&g.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function _(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)y.push(I),y.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(y,g),d(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function d(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let y=u[g.type],I;if(y){let E=li[y];I=Iu.clone(E.uniforms)}else I=g.uniforms;return I}function A(g,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new jg(i,y,g,s),c.push(I),h.set(y,I)),I}function b(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:T}}function nx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,_,m,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=x,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=d),t++,v}function l(u,p,x,_,m,d,v){v.reversedDepth===!0&&(m=-m);let A=o(u,p,x,_,m,d);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(u,p,x,_,m,d){let v=o(u,p,x,_,m,d);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(p||Ku),s.length>1&&s.sort(p||Ku)}function f(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function sx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ju,i.set(n,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new $t};break;case"SpotLight":e={position:new q,direction:new q,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ox=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){let t=new rx,e=ax(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new _e,a=new _e;function o(c){let h=0,f=0,u=0,p=0,x=0,_=0,m=0,d=0,v=0,A=0,b=0,R=0,T=0,g=0,y=0,I=0;c.sort(lx);for(let N=0,B=c.length;N<B;N++){let w=c[N],L=w.color,F=w.intensity,V=w.distance,P=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Oi?P=w.shadow.map.texture:P=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=L.r*F,f+=L.g*F,u+=L.b*F;else if(w.isSunLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=W,n.sunShadowMap[x]=P;let it=G.getViewportCount();for(let lt=0;lt<it;lt++)n.sunShadowMatrix[_+lt]=G.getMatrix(lt),n.sunShadowCascade[_+lt]=G._cascadeData[lt];_+=it,x++}n.sun[p]=U,p++}else if(w.isDirectionalLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=w.shadow.matrix,R++}n.directional[m]=U,m++}else if(w.isSpotLight){let U=t.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(L).multiplyScalar(F),U.distance=V,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[v]=U;let G=w.shadow;if(w.map&&(n.spotLightMap[y]=w.map,y++,G.updateMatrices(w),w.castShadow&&I++),n.spotLightMatrix[v]=G.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=P,g++}v++}else if(w.isRectAreaLight){let U=t.get(w);U.color.copy(L).multiplyScalar(F),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[A]=U,A++}else if(w.isPointLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let G=w.shadow,W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=w.shadow.matrix,T++}n.point[d]=U,d++}else if(w.isHemisphereLight){let U=t.get(w);U.skyColor.copy(w.color).multiplyScalar(F),U.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[b]=U,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==d||E.spotLength!==v||E.rectAreaLength!==A||E.hemiLength!==b||E.numSunShadows!==x||E.numDirectionalShadows!==R||E.numPointShadows!==T||E.numSpotShadows!==g||E.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=d,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,E.sunLength=p,E.directionalLength=m,E.pointLength=d,E.spotLength=v,E.rectAreaLength=A,E.hemiLength=b,E.numSunShadows=x,E.numDirectionalShadows=R,E.numPointShadows=T,E.numSpotShadows=g,E.numSpotMaps=y,n.version=ox++)}function l(c,h){let f=0,u=0,p=0,x=0,_=0,m=0,d=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let b=c[v];if(b.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),u++}else if(b.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),x++}else if(b.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function Qu(i){let t=new cx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qu(i),t.set(s,[o])):r>=a.length?(o=new Qu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`,fx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],px=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],td=new _e,Er=new q,bc=new q;function mx(i,t,e){let n=new Qi,s=new he,r=new he,a=new Pe,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,f={[Ui]:Ze,[Ze]:Ui,[ke]:ke},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Se;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let d=this.type;this.render=function(T,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Zh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(es),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let w=d!==this.type;w&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=T.length;L<F;L++){let V=T[L],P=V.shadow;if(P===void 0){qt("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let U=P.getFrameExtents();s.multiply(U),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,P.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||w===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Cs){if(V.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Sn(s.x,s.y,{format:Oi,type:$n,minFilter:un,magFilter:un,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new vi(s.x,s.y,En),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=ei,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ue,P.map.depthTexture.magFilter=Ue}else V.isPointLight?(P.map=new Cr(s.x),P.map.depthTexture=new dr(s.x,Yn)):(P.map=new Sn(s.x,s.y),P.map.depthTexture=new vi(s.x,s.y,Yn)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=ei,this.type===xr?(P.map.depthTexture.compareFunction=G?oc:ac,P.map.depthTexture.minFilter=un,P.map.depthTexture.magFilter=un):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ue,P.map.depthTexture.magFilter=Ue);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let W=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,y);let it=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let lt=0;lt<W;lt++){let Lt=P.getCamera(lt);if(V.isPointLight){let Z=P.camera,dt=P.matrix,Et=V.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),Er.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Er),bc.copy(Z.position),bc.add(fx[lt]),Z.up.copy(px[lt]),Z.lookAt(bc),Z.updateMatrixWorld(),dt.makeTranslation(-Er.x,-Er.y,-Er.z),td.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(td,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(P.map),i.clear());let Z=P.getViewport(lt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}n=P.getFrustum(lt),b(g,y,Lt,V,it,this.type)}P.isPointLightShadow!==!0&&this.type===Cs&&v(P,y),P.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,E,N)};function v(T,g){let y=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Sn(s.x,s.y,{format:Oi,type:$n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,y,p,_,null)}function A(T,g,y,I){let E=null,N=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)E=N;else if(E=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=E.uuid,w=g.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let F=L[w];F===void 0&&(F=E.clone(),L[w]=F,g.addEventListener("dispose",R)),E=F}if(E.visible=g.visible,E.wireframe=g.wireframe,I===Cs?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=y}return E}function b(T,g,y,I,E,N){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Cs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let L=t.update(T),F=T.material;if(Array.isArray(F)){let V=L.groups;for(let P=0,U=V.length;P<U;P++){let G=V[P],W=F[G.materialIndex];if(W&&W.visible){let it=A(T,W,I,N);T.onBeforeShadow(i,T,g,y,L,it,G),i.renderBufferDirect(y,null,L,it,T,G),T.onAfterShadow(i,T,g,y,L,it,G)}}}else if(F.visible){let V=A(T,F,I,N);T.onBeforeShadow(i,T,g,y,L,V,null),i.renderBufferDirect(y,null,L,V,T,null),T.onAfterShadow(i,T,g,y,L,V,null)}}let w=T.children;for(let L=0,F=w.length;L<F;L++)b(w[L],g,y,I,E,N)}function R(T){T.target.removeEventListener("dispose",R);for(let y in c){let I=c[y],E=T.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function gx(i,t){function e(){let D=!1,K=new Pe,st=null,ht=new Pe(0,0,0,0);return{setMask:function(gt){st!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){D=gt},setClear:function(gt,St,Ht,rt,ne){ne===!0&&(gt*=rt,St*=rt,Ht*=rt),K.set(gt,St,Ht,rt),ht.equals(K)===!1&&(i.clearColor(gt,St,Ht,rt),ht.copy(K))},reset:function(){D=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,st=null,ht=null,gt=null;return{setReversed:function(St){if(K!==St){let Ht=t.get("EXT_clip_control");St?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),K=St;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(St){St?vt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(St){st!==St&&!D&&(i.depthMask(St),st=St)},setFunc:function(St){if(K&&(St=Cu[St]),ht!==St){switch(St){case _a:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=St}},setLocked:function(St){D=St},setClear:function(St){gt!==St&&(gt=St,K&&(St=1-St),i.clearDepth(St))},reset:function(){D=!1,st=null,ht=null,gt=null,K=!1}}}function s(){let D=!1,K=null,st=null,ht=null,gt=null,St=null,Ht=null,rt=null,ne=null;return{setTest:function(Ot){D||(Ot?vt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!D&&(i.stencilMask(Ot),K=Ot)},setFunc:function(Ot,bt,ie){(st!==Ot||ht!==bt||gt!==ie)&&(i.stencilFunc(Ot,bt,ie),st=Ot,ht=bt,gt=ie)},setOp:function(Ot,bt,ie){(St!==Ot||Ht!==bt||rt!==ie)&&(i.stencilOp(Ot,bt,ie),St=Ot,Ht=bt,rt=ie)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ne!==Ot&&(i.clearStencil(Ot),ne=Ot)},reset:function(){D=!1,K=null,st=null,ht=null,gt=null,St=null,Ht=null,rt=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,x=[],_=null,m=!1,d=null,v=null,A=null,b=null,R=null,T=null,g=null,y=new $t(0,0,0),I=0,E=!1,N=null,B=null,w=null,L=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,U=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=U>=1):G.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=U>=2);let W=null,it={},lt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Z=new Pe().fromArray(lt),dt=new Pe().fromArray(Lt);function Et(D,K,st,ht){let gt=new Uint8Array(4),St=i.createTexture();i.bindTexture(D,St),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<st;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(K+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return St}let Ut={};Ut[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(bs),j(!1),ct(Ol),vt(i.CULL_FACE),pe(es);function vt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Gt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function we(D,K){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(i.bindFramebuffer(D,K),u[D]=K,!0)}function kt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function ge(D,K){let st=x,ht=!1;if(D){st=p.get(K),st===void 0&&(st=[],p.set(K,st));let gt=D.textures;if(st.length!==gt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Ht=gt.length;St<Ht;St++)st[St]=i.COLOR_ATTACHMENT0+St;st.length=gt.length,ht=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ht=!0);ht&&i.drawBuffers(st)}function ye(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let jt={[ns]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[jh]:i.FUNC_REVERSE_SUBTRACT};jt[Qh]=i.MIN,jt[tu]=i.MAX;let Ne={[eu]:i.ZERO,[nu]:i.ONE,[iu]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[ou]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(D,K,st,ht,gt,St,Ht,rt,ne,Ot){if(D===es){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),D!==Jh){if(D!==d||Ot!==E){if((v!==ns||R!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,R=ns),Ot)switch(D){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}A=null,b=null,T=null,g=null,y.set(0,0,0),I=0,d=D,E=Ot}return}gt=gt||K,St=St||st,Ht=Ht||ht,(K!==v||gt!==R)&&(i.blendEquationSeparate(jt[K],jt[gt]),v=K,R=gt),(st!==A||ht!==b||St!==T||Ht!==g)&&(i.blendFuncSeparate(Ne[st],Ne[ht],Ne[St],Ne[Ht]),A=st,b=ht,T=St,g=Ht),(rt.equals(y)===!1||ne!==I)&&(i.blendColor(rt.r,rt.g,rt.b,ne),y.copy(rt),I=ne),d=D,E=!1}function k(D,K){D.side===ke?Gt(i.CULL_FACE):vt(i.CULL_FACE);let st=D.side===Ze;K&&(st=!st),j(st),D.blending===Ps&&D.transparent===!1?pe(es):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;o.setTest(ht),ht&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function ct(D){D!==Yh?(vt(i.CULL_FACE),D!==B&&(D===Ol?i.cullFace(i.BACK):D===$h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),B=D}function Ct(D){D!==w&&(P&&i.lineWidth(D),w=D)}function Rt(D,K,st){D?(vt(i.POLYGON_OFFSET_FILL),(L!==K||F!==st)&&(L=K,F=st,a.getReversed()&&(K=-K,st=-st),i.polygonOffset(K,st))):Gt(i.POLYGON_OFFSET_FILL)}function Bt(D){D?vt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Qt(D){D===void 0&&(D=i.TEXTURE0+V-1),W!==D&&(i.activeTexture(D),W=D)}function O(D,K,st){st===void 0&&(W===null?st=i.TEXTURE0+V-1:st=W);let ht=it[st];ht===void 0&&(ht={type:void 0,texture:void 0},it[st]=ht),(ht.type!==D||ht.texture!==K)&&(W!==st&&(i.activeTexture(st),W=st),i.bindTexture(D,K||Ut[D]),ht.type=D,ht.texture=K)}function ce(){let D=it[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ot(){try{i.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ee(){try{i.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function nt(){try{i.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Q(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ut(D,K){f[D]!==K&&(i.pixelStorei(D,K),f[D]=K)}function pt(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function tt(D){dt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function et(D,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let ht=st.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ht,ht),st.set(D,ht))}function mt(D,K,st){let gt=c.get(K).get(D);l[gt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,st),l[gt]=st)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,it={},u={},l={},p=new WeakMap,x=[],_=null,m=!1,d=null,v=null,A=null,b=null,R=null,T=null,g=null,y=new $t(0,0,0),I=0,E=!1,N=null,B=null,w=null,L=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Gt,bindFramebuffer:we,getBoundFramebuffer:kt,drawBuffers:ge,useProgram:ye,setBlending:pe,setMaterial:k,setFlipSided:j,setCullFace:ct,setLineWidth:Ct,setPolygonOffset:Rt,setScissorTest:Bt,activeTexture:Qt,bindTexture:O,unbindTexture:ce,compressedTexImage2D:Vt,compressedTexImage3D:te,texImage2D:H,texImage3D:nt,pixelStorei:ut,getParameter:Q,updateUBOMapping:et,uniformBlockBinding:mt,texStorage2D:C,texStorage3D:M,texSubImage2D:ot,texSubImage3D:ee,compressedTexSubImage2D:wt,compressedTexSubImage3D:Pt,scissor:pt,viewport:tt,reset:It}}function xx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,f=new Set,u,p=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,M){return m?new OffscreenCanvas(C,M):Qs("canvas")}function v(C,M,H){let nt=1,Q=Pt(C);if((Q.width>H||Q.height>H)&&(nt=H/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(nt*Q.width),pt=Math.floor(nt*Q.height);u===void 0&&(u=d(ut,pt));let tt=M?d(ut,pt):u;return tt.width=ut,tt.height=pt,tt.getContext("2d").drawImage(C,0,0,ut,pt),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+pt+")."),tt}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function A(C){return C.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,M,H,nt,Q,ut=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=M;if(M===i.RED&&(H===i.FLOAT&&(tt=i.R32F),H===i.HALF_FLOAT&&(tt=i.R16F),H===i.UNSIGNED_BYTE&&(tt=i.R8),H===i.UNSIGNED_SHORT&&pt&&(tt=pt.R16_EXT),H===i.SHORT&&pt&&(tt=pt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.R8UI),H===i.UNSIGNED_SHORT&&(tt=i.R16UI),H===i.UNSIGNED_INT&&(tt=i.R32UI),H===i.BYTE&&(tt=i.R8I),H===i.SHORT&&(tt=i.R16I),H===i.INT&&(tt=i.R32I)),M===i.RG&&(H===i.FLOAT&&(tt=i.RG32F),H===i.HALF_FLOAT&&(tt=i.RG16F),H===i.UNSIGNED_BYTE&&(tt=i.RG8),H===i.UNSIGNED_SHORT&&pt&&(tt=pt.RG16_EXT),H===i.SHORT&&pt&&(tt=pt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RG8UI),H===i.UNSIGNED_SHORT&&(tt=i.RG16UI),H===i.UNSIGNED_INT&&(tt=i.RG32UI),H===i.BYTE&&(tt=i.RG8I),H===i.SHORT&&(tt=i.RG16I),H===i.INT&&(tt=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),H===i.UNSIGNED_INT&&(tt=i.RGB32UI),H===i.BYTE&&(tt=i.RGB8I),H===i.SHORT&&(tt=i.RGB16I),H===i.INT&&(tt=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),H===i.UNSIGNED_INT&&(tt=i.RGBA32UI),H===i.BYTE&&(tt=i.RGBA8I),H===i.SHORT&&(tt=i.RGBA16I),H===i.INT&&(tt=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&pt&&(tt=pt.RGB16_EXT),H===i.SHORT&&pt&&(tt=pt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),M===i.RGBA){let et=ut?Ks:de.getTransfer(Q);H===i.FLOAT&&(tt=i.RGBA32F),H===i.HALF_FLOAT&&(tt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(tt=et===Me?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pt&&(tt=pt.RGBA16_EXT),H===i.SHORT&&pt&&(tt=pt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(C,M){let H;return C?M===null||M===Yn||M===ss?H=i.DEPTH24_STENCIL8:M===En?H=i.DEPTH32F_STENCIL8:M===Is&&(H=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yn||M===ss?H=i.DEPTH_COMPONENT24:M===En?H=i.DEPTH_COMPONENT32F:M===Is&&(H=i.DEPTH_COMPONENT16),H}function y(C,M){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ue&&C.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);n.get(C).__ref=M,x.add(M),_.register(C,M,M)}function E(C){let M=n.get(C).__ref;M!==void 0&&(x.delete(M),_.unregister(M))}function N(C){w(C.target)}function B(C){L(C.target)}function w(C){C.removeEventListener("dispose",N),E(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",B),E(C),U(C)}function F(){for(let C of x){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):w(M))}x.clear(),f.clear()}function V(C){let M=n.get(C);if(M.__webglInit===void 0)return;let H=C.source,nt=p.get(H);if(nt){let Q=nt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&P(C),Object.keys(nt).length===0&&p.delete(H)}n.remove(C)}function P(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let H=C.source,nt=p.get(H);delete nt[M.__cacheKey],a.memory.textures--}function U(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&w(H),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ut=0;ut<M.__webglFramebuffer[Q].length;ut++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ut]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=C.textures;for(let Q=0,ut=nt.length;Q<ut;Q++){let pt=n.get(nt[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(C)}let G=0;function W(){G=0}function it(){return G}function lt(C){G=C}function Lt(){let C=G;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function dt(C,M){let H=n.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let nt=C.image;if(nt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Et(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){pe(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Ut(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){pe(H,C,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function vt(C,M){let H=n.get(C);if(C.version>0&&H.__version!==C.version){k(H,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let Gt={[wa]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Aa]:i.MIRRORED_REPEAT},we={[Ue]:i.NEAREST,[Ja]:i.NEAREST_MIPMAP_NEAREST,[jl]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[gu]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},kt={[yu]:i.NEVER,[lc]:i.ALWAYS,[Mu]:i.LESS,[ac]:i.LEQUAL,[Su]:i.EQUAL,[oc]:i.GEQUAL,[bu]:i.GREATER,[Tu]:i.NOTEQUAL};function ge(C,M){let H=M.magFilter,nt=M.minFilter;if(M.type===En&&M.format!==ei&&M.format!==ai&&t.has("OES_texture_float_linear")===!1&&((H!==Ue||nt!==Ue&&nt!==Ja)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ue,nt=nt!==Ue&&nt!==un&&M.mipmaps.length>0?Ja:Ue),i.texParameteri(C,i.TEXTURE_WRAP_S,Gt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Gt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Gt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,we[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,we[nt]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ue||M.minFilter!==jl&&M.minFilter!==is||M.type===En&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ye(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",N),I(M));let nt=M.source,Q=p.get(nt);Q===void 0&&(Q={},p.set(nt,Q));let ut=Z(M);if(ut!==C.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ut].usedTimes++;let pt=Q[C.__cacheKey];pt!==void 0&&(Q[C.__cacheKey].usedTimes--,pt.usedTimes===0&&P(M)),C.__cacheKey=ut,C.__webglTexture=Q[ut].texture}return H}function jt(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Ne(C,M,H,nt){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,nt,M.data);else{ut.sort((It,D)=>It.start-D.start);let pt=0;for(let It=1;It<ut.length;It++){let D=ut[pt],K=ut[It],st=D.start+D.count,ht=jt(K.start,M.width,4),gt=jt(D.start,M.width,4);K.start<=st+1&&ht===gt&&jt(K.start+K.count-1,M.width,4)===ht?D.count=Math.max(D.count,K.start+K.count-D.start):(++pt,ut[pt]=K)}ut.length=pt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let It=0,D=ut.length;It<D;It++){let K=ut[It],st=Math.floor(K.start/4),ht=Math.ceil(K.count/4),gt=st%M.width,St=Math.floor(st/M.width),Ht=ht,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,gt,St,Ht,rt,H,nt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function pe(C,M,H){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=ye(C,M),ut=M.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+H);let pt=n.get(ut);if(ut.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=de.getPrimaries(de.workingColorSpace),ne=M.colorSpace===bi?null:de.getPrimaries(M.colorSpace),Ot=M.colorSpace===bi||rt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let et=v(M.image,!1,s.maxTextureSize);et=wt(M,et);let mt=r.convert(M.format,M.colorSpace),It=r.convert(M.type),D=T(M.internalFormat,mt,It,M.normalized,M.colorSpace,M.isVideoTexture);ge(nt,M);let K,st=M.mipmaps,ht=M.isVideoTexture!==!0,gt=pt.__version===void 0||Q===!0,St=ut.dataReady,Ht=y(M,et);if(M.isDepthTexture)D=g(M.format===ai,M.type),gt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,mt,It,null));else if(M.isDataTexture)if(st.length>0){ht&&gt&&e.texStorage2D(i.TEXTURE_2D,Ht,D,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)K=st[rt],ht?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,mt,It,K.data):e.texImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,mt,It,K.data);M.generateMipmaps=!1}else ht?(gt&&e.texStorage2D(i.TEXTURE_2D,Ht,D,et.width,et.height),St&&Ne(M,et,mt,It)):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,mt,It,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,D,st[0].width,st[0].height,et.depth);for(let rt=0,ne=st.length;rt<ne;rt++)if(K=st[rt],M.format!==Zn)if(mt!==null)if(ht){if(St)if(M.layerUpdates.size>0){let Ot=gc(K.width,K.height,M.format,M.type);for(let bt of M.layerUpdates){let ie=K.data.subarray(bt*Ot/K.data.BYTES_PER_ELEMENT,(bt+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,bt,K.width,K.height,1,mt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,et.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,et.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,et.depth,mt,It,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,et.depth,0,mt,It,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ht&&gt&&e.texStorage2D(i.TEXTURE_2D,Ht,D,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)K=st[rt],M.format!==Zn?mt!==null?ht?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,mt,It,K.data):e.texImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,mt,It,K.data)}else if(M.isDataArrayTexture)if(ht){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,D,et.width,et.height,et.depth),St)if(M.layerUpdates.size>0){let rt=gc(et.width,et.height,M.format,M.type);for(let ne of M.layerUpdates){let Ot=et.data.subarray(ne*rt/et.data.BYTES_PER_ELEMENT,(ne+1)*rt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,et.width,et.height,1,mt,It,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,mt,It,et.data);else if(M.isData3DTexture)ht?(gt&&e.texStorage3D(i.TEXTURE_3D,Ht,D,et.width,et.height,et.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)):e.texImage3D(i.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,mt,It,et.data);else if(M.isFramebufferTexture){if(gt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ht,D,et.width,et.height);else{let rt=et.width,ne=et.height;for(let Ot=0;Ot<Ht;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,D,rt,ne,0,mt,It,null),rt>>=1,ne>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==rt){rt.appendChild(et),f.add(M),rt.onpaint=ie=>{let ze=ie.changedElements;for(let Bn of f)ze.includes(Bn.image)&&(Bn.needsUpdate=!0)},rt.requestPaint();return}let ne;try{ne=rt.getElementImageDefaultSize(et)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;rt.requestPaint();return}let Ot=Math.ceil(ne.width),bt=Math.ceil(ne.height);if(Ot===0||bt===0)return;(gt||C.__width!==Ot||C.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ot,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ht&&gt){let rt=Pt(st[0]);e.texStorage2D(i.TEXTURE_2D,Ht,D,rt.width,rt.height)}for(let rt=0,ne=st.length;rt<ne;rt++)K=st[rt],ht?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt,It,K):e.texImage2D(i.TEXTURE_2D,rt,D,mt,It,K);M.generateMipmaps=!1}else if(ht){if(gt){let rt=Pt(et);e.texStorage2D(i.TEXTURE_2D,Ht,D,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,It,et)}else e.texImage2D(i.TEXTURE_2D,0,D,mt,It,et);A(M)&&M.mipmapsAutoUpdate===!0&&b(nt),pt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function k(C,M,H){if(M.image.length!==6)return;let nt=ye(C,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ut=n.get(Q);if(Q.version!==ut.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);let pt=de.getPrimaries(de.workingColorSpace),tt=M.colorSpace===bi?null:de.getPrimaries(M.colorSpace),et=M.colorSpace===bi||pt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=M.isCompressedTexture||M.image[0].isCompressedTexture,It=M.image[0]&&M.image[0].isDataTexture,D=[];for(let bt=0;bt<6;bt++)!mt&&!It?D[bt]=v(M.image[bt],!0,s.maxCubemapSize):D[bt]=It?M.image[bt].image:M.image[bt],D[bt]=wt(M,D[bt]);let K=D[0],st=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),gt=T(M.internalFormat,st,ht,M.normalized,M.colorSpace),St=M.isVideoTexture!==!0,Ht=ut.__version===void 0||nt===!0,rt=Q.dataReady,ne=y(M,K);ge(i.TEXTURE_CUBE_MAP,M);let Ot;if(M.isDepthTexture){if(gt=g(M.format===ai,M.type),Ht)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,K.width,K.height,0,st,ht,null)}else if(mt){St&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,gt,K.width,K.height);for(let bt=0;bt<6;bt++){Ot=D[bt].mipmaps;for(let ie=0;ie<Ot.length;ie++){let ze=Ot[ie];M.format!==Zn?st!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,0,0,ze.width,ze.height,st,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,gt,ze.width,ze.height,0,ze.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,0,0,ze.width,ze.height,st,ht,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,gt,ze.width,ze.height,0,st,ht,ze.data)}}}else{if(Ot=M.mipmaps,St&&Ht){Ot.length>0&&ne++;let bt=Pt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,gt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(It){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,D[bt].width,D[bt].height,st,ht,D[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,D[bt].width,D[bt].height,0,st,ht,D[bt].data);for(let ie=0;ie<Ot.length;ie++){let Bn=Ot[ie].image[bt].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,0,0,Bn.width,Bn.height,st,ht,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,gt,Bn.width,Bn.height,0,st,ht,Bn.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st,ht,D[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,st,ht,D[bt]);for(let ie=0;ie<Ot.length;ie++){let ze=Ot[ie];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,0,0,st,ht,ze.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,gt,st,ht,ze.image[bt])}}}A(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ut.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function j(C,M,H,nt,Q,ut){let pt=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),et=T(H.internalFormat,pt,tt,H.normalized,H.colorSpace),mt=n.get(M),It=n.get(H);if(It.__renderTarget=M,!mt.__hasExternalTextures){let D=Math.max(1,M.width>>ut),K=Math.max(1,M.height>>ut);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,et,D,K,M.depth,0,pt,tt,null):e.texImage2D(Q,ut,et,D,K,0,pt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,It.__webglTexture,0,te(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,It.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let nt=M.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ut=g(M.stencilBuffer,Q),pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(M),ut,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let nt=M.textures;for(let Q=0;Q<nt.length;Q++){let ut=nt[Q],pt=r.convert(ut.format,ut.colorSpace),tt=r.convert(ut.type),et=T(ut.internalFormat,pt,tt,ut.normalized,ut.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(M),et,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(M),et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(C,M,H){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let ut=nt?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),nt?vt(M.depthTexture,0):dt(M.depthTexture,0);let pt=Q.__webglTexture,tt=te(M),et=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,mt=M.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ei)ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,et,pt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,et,pt,0);else if(M.depthTexture.format===ai)ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,et,pt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,et,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(C){let M=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=nt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let nt=0;nt<6;nt++)Ct(M.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?Ct(M.__webglFramebuffer[0],C,0):Ct(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),ct(M.__webglDepthbuffer[nt],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ct(M.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(C,M,H){let nt=n.get(C);M!==void 0&&j(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Rt(C)}function Qt(C){let M=C.texture,H=n.get(C),nt=n.get(M);C.addEventListener("dispose",B),I(C);let Q=C.textures,ut=C.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,a.memory.textures++),ut){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let et=0;et<M.mipmaps.length;et++)H.__webglFramebuffer[tt][et]=i.createFramebuffer()}else H.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)H.__webglFramebuffer[tt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pt)for(let tt=0,et=Q.length;tt<et;tt++){let mt=n.get(Q[tt]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<Q.length;tt++){let et=Q[tt];H.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);let mt=r.convert(et.format,et.colorSpace),It=r.convert(et.type),D=T(et.internalFormat,mt,It,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),K=te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ge(i.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)j(H.__webglFramebuffer[tt][et],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else j(H.__webglFramebuffer[tt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);A(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let tt=0,et=Q.length;tt<et;tt++){let mt=Q[tt],It=n.get(mt),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,It.__webglTexture),ge(D,mt),j(H.__webglFramebuffer,C,mt,i.COLOR_ATTACHMENT0+tt,D,0),A(mt)&&b(D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,nt.__webglTexture),ge(tt,M),M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)j(H.__webglFramebuffer[et],C,M,i.COLOR_ATTACHMENT0,tt,et);else j(H.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,tt,0);A(M)?b(tt):M.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Rt(C)}function O(C){let M=C.textures;for(let H=0,nt=M.length;H<nt;H++){let Q=M[H];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ut=R(C),pt=n.get(Q).__webglTexture;e.bindTexture(ut,pt),b(ut),e.unbindTexture()}}}let ce=[];function Vt(C){if(C.samples>0){if(ot(C)===!1){let M=C.textures,H=C.width,nt=C.height,Q=i.COLOR_BUFFER_BIT,ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),tt=M.length>1;if(tt)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);let It=n.get(M[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,H,nt,0,0,H,nt,Q,i.NEAREST),l===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ce.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);let It=n.get(M[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function te(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ee(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function wt(C,M){let H=C.colorSpace,nt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ki&&H!==bi&&(de.getTransfer(H)===Me?(nt!==Zn||Q!==An)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),M}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=W,this.getTextureUnits=it,this.setTextureUnits=lt,this.setTexture2D=dt,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=vt,this.rebindTextures=Bt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ot,this.dispose=F}function _x(i,t){function e(n,s=bi){let r,a=de.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===tc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Zn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===to)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===Tr||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Ao||n===Eo||n===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Po||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Do||n===wr||n===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new Ic,d={},v=e.getContextAttributes(),A=null,b=null,R=[],T=[],g=new he,y=null,I=null,E=new on;E.viewport=new Pe;let N=new on;N.viewport=new Pe;let B=[E,N],w=new $a,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=R[Z];return dt===void 0&&(dt=new As,R[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=R[Z];return dt===void 0&&(dt=new As,R[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=R[Z];return dt===void 0&&(dt=new As,R[Z]=dt),dt.getHandSpace()};function V(Z){let dt=T.indexOf(Z.inputSource);if(dt===-1)return;let Et=R[dt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<R.length;Z++){let dt=T[Z];dt!==null&&(T[Z]=null,R[Z].disconnect(dt))}L=null,F=null,m.reset();for(let Z in d)delete d[Z];if(t.setRenderTarget(A),p=null,u=null,f=null,s=null,b=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?ai:ei,Ut=v.stencil?ss:Yn);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Sn(u.textureWidth,u.textureHeight,{format:Zn,type:An,depthTexture:new vi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Sn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Z){for(let dt=0;dt<Z.removed.length;dt++){let Et=Z.removed[dt],Ut=T.indexOf(Et);Ut>=0&&(T[Ut]=null,R[Ut].disconnect(Et))}for(let dt=0;dt<Z.added.length;dt++){let Et=Z.added[dt],Ut=T.indexOf(Et);if(Ut===-1){for(let Gt=0;Gt<R.length;Gt++)if(Gt>=T.length){T.push(Et),Ut=Gt;break}else if(T[Gt]===null){T[Gt]=Et,Ut=Gt;break}if(Ut===-1)break}let vt=R[Ut];vt&&vt.connect(Et)}}function G(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,Et=Z.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),w.near=N.near=E.near=dt,w.far=N.far=E.far=Et,(L!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,F=w.far),w.layers.mask=Z.layers.mask|6,E.layers.mask=w.layers.mask&-5,N.layers.mask=w.layers.mask&-3;let Ut=Z.parent,vt=w.cameras;G(w,Ut);for(let Gt=0;Gt<vt.length;Gt++)G(vt[Gt],Ut);w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,w,Ut)};function W(Z,dt,Et){Et===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ra*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(Z){return d[Z]};let it=null;function lt(Z,dt){if(h=dt.getViewerPose(c||a),x=dt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Ut=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,Ut=!0);for(let kt=0;kt<Et.length;kt++){let ge=Et[kt],ye=null;if(p!==null)ye=p.getViewport(ge);else{let Ne=f.getViewSubImage(u,ge);ye=Ne.viewport,kt===0&&(t.setRenderTargetTextures(b,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(b))}let jt=B[kt];jt===void 0&&(jt=new on,jt.layers.enable(kt),jt.viewport=new Pe,B[kt]=jt),jt.matrix.fromArray(ge.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ge.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ye.x,ye.y,ye.width,ye.height),kt===0&&(w.matrix.copy(jt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ut===!0&&w.cameras.push(jt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let kt=f.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<Et.length;kt++){let ge=Et[kt].camera;if(ge){let ye=d[ge];ye||(ye=new fr,d[ge]=ye);let jt=f.getCameraImage(ge);ye.sourceTexture=jt}}}}for(let Et=0;Et<R.length;Et++){let Ut=T[Et],vt=R[Et];Ut!==null&&vt!==void 0&&vt.update(Ut,dt,c||a)}it&&it(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let Lt=new ed;Lt.setAnimationLoop(lt),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},Mx=new _e,ud=new Jt;ud.set(-1,0,0,0,1,0,0,0,1);function Sx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,fc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,A,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ze&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ze&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),A=v.envMap,b=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ud),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=A*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,t,e,n){let s={},r={};function a(v,A){let b=A.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,A){let b=s[v.id];b===void 0&&(x(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(v,R);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=i.createBuffer(),b=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],b=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,g=b.length;T<g;T++){let y=b[T];if(Array.isArray(y))for(let I=0,E=y.length;I<E;I++)h(y[I],T,I,R);else h(y,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,b,R){if(u(v,A,b,R)===!0){let T=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let I=0;I<g.length;I++){let E=g[I],N=_(E,!0);f(E,v.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,A,b){typeof v=="number"||typeof v=="boolean"?A[b]=v:v.isMatrix3?(A[b]=v.elements[0],A[b+1]=v.elements[1],A[b+2]=v.elements[2],A[b+3]=0,A[b+4]=v.elements[3],A[b+5]=v.elements[4],A[b+6]=v.elements[5],A[b+7]=0,A[b+8]=v.elements[6],A[b+9]=v.elements[7],A[b+10]=v.elements[8],A[b+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-b),b):v.toArray(A,b)}function u(v,A,b,R){let T=v.value,g=A+"_"+b;if(Array.isArray(T)){R[g]===void 0&&(R[g]=[]);let y=R[g],I=!1;for(let E=0;E<T.length;E++)p(T[E],y,E)===!0&&(I=!0);return I}return p(T,R,g)}function p(v,A,b){if(A[b]===void 0)return typeof v=="number"||typeof v=="boolean"?A[b]=v:ArrayBuffer.isView(v)?A[b]=v.slice():A[b]=v.clone(),!0;{let R=A[b];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function x(v){let A=v.uniforms,b=0,R=16;for(let g=0,y=A.length;g<y;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let E=0,N=I.length;E<N;E++){let B=I[E],w=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(A[g])||Array.isArray(B.value),F=b;for(let P=0,U=w.length;P<U;P++){let G=w[P],W=_(G,L),it=b%R,lt=it%W.boundary,Lt=it+lt;b+=lt,Lt!==0&&R-Lt<W.storage&&(b+=R-Lt),P===0&&(F=b),b+=W.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((b-F)/Float32Array.BYTES_PER_ELEMENT),B.__offset=F}}let T=b%R;return T>0&&(b+=R-T),v.__size=b,v.__cache={},this}function _(v,A){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:d}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function wx(){return oi===null&&(oi=new or(Tx,16,16,Oi,$n),oi.name="DFG_LUT",oi.minFilter=un,oi.magFilter=un,oi.wrapS=Qn,oi.wrapT=Qn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Go=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=An}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=p,m=new Set([io,no,eo]),d=new Set([An,Yn,Is,ss,ja,Qa]),v=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,g=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,B=null,w=null,L=null,F=null;this._outputColorSpace=yn;let V=0,P=0,U=null,G=-1,W=null,it=new Pe,lt=new Pe,Lt=null,Z=new $t(0),dt=0,Et=e.width,Ut=e.height,vt=1,Gt=null,we=null,kt=new Pe(0,0,Et,Ut),ge=new Pe(0,0,Et,Ut),ye=!1,jt=new Qi,Ne=new La,pe=!1,k=!1,j=new _e,ct=new q,Ct=new Pe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Qt(){return U===null?vt:1}let O=n;function ce(S,z){return e.getContext(S,z)}let Vt,te,ot,ee,wt,Pt,C,M,H,nt,Q,ut,pt,tt,et,mt,It,D,K,st,ht,gt,St;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let z="webgl2";if(O=ce(z,S),O===null)throw ce(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(S){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt("WebGLRenderer: "+S.message),S}function Ht(){Vt=new F0(O),Vt.init(),ht=new _x(O,Vt),te=new w0(O,Vt,t,ht),ot=new gx(O,Vt),te.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),w=O.createFramebuffer(),L=O.createFramebuffer(),F=O.createFramebuffer(),ee=new k0(O),wt=new nx,Pt=new xx(O,Vt,ot,wt,te,ht,ee),C=new U0(E),M=new Bf(O),gt=new b0(O,M),H=new O0(O,M,ee,gt),nt=new G0(O,H,M,gt,ee),D=new z0(O,te,Pt),et=new A0(wt),Q=new ex(E,C,Vt,te,gt,et),ut=new Sx(E,wt),pt=new sx,tt=new hx(Vt),It=new S0(E,C,ot,nt,x,l),mt=new mx(E,nt,te),St=new bx(O,ee,te,ot),K=new T0(O,Vt,ee),st=new B0(O,Vt,ee),ee.programs=Q.programs,E.capabilities=te,E.extensions=Vt,E.properties=wt,E.renderLists=pt,E.shadowMap=mt,E.state=ot,E.info=ee}_!==An&&(I=new H0(_,e.width,e.height,o,s,r));let rt=new Lc(E,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(S){S===void 0||S===vt||(vt=S,this.setSize(Et,Ut,!1))},this.getSize=function(S){return S.set(Et,Ut)},this.setSize=function(S,z,J=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,Ut=z,e.width=Math.floor(S*vt),e.height=Math.floor(z*vt),J===!0&&(e.style.width=S+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(Et*vt,Ut*vt).floor()},this.setDrawingBufferSize=function(S,z,J){Et=S,Ut=z,vt=J,e.width=Math.floor(S*J),e.height=Math.floor(z*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(_===An){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(kt)},this.setViewport=function(S,z,J,X){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,z,J,X),ot.viewport(it.copy(kt).multiplyScalar(Qt()).round())},this.getScissor=function(S){return S.copy(ge)},this.setScissor=function(S,z,J,X){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,z,J,X),ot.scissor(lt.copy(ge).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(S){ot.setScissorTest(ye=S)},this.setOpaqueSort=function(S){Gt=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,J=!0){let X=0;if(S){let $=!1;if(U!==null){let xt=U.texture.format;$=m.has(xt)}if($){let xt=U.texture.type,Dt=d.has(xt),_t=It.getClearColor(),At=It.getClearAlpha(),zt=_t.r,Xt=_t.g,ue=_t.b;Dt?(v[0]=zt,v[1]=Xt,v[2]=ue,v[3]=At,O.clearBufferuiv(O.COLOR,0,v)):(A[0]=zt,A[1]=Xt,A[2]=ue,A[3]=At,O.clearBufferiv(O.COLOR,0,A))}else X|=O.COLOR_BUFFER_BIT}z&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),I!==null&&I.dispose(),It.dispose(),pt.dispose(),tt.dispose(),Pt.dispose(),wt.dispose(),C.dispose(),nt.dispose(),H.dispose(),gt.dispose(),St.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",nh),rt.removeEventListener("sessionend",ih),Hi.stop()};function ne(S){S.preventDefault(),uc("WebGLRenderer: Context Lost."),N=!0}function Ot(){uc("WebGLRenderer: Context Restored."),N=!1;let S=ee.autoReset,z=mt.enabled,J=mt.autoUpdate,X=mt.needsUpdate,$=mt.type;Ht(),ee.autoReset=S,mt.enabled=z,mt.autoUpdate=J,mt.needsUpdate=X,mt.type=$}function bt(S){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ie(S){let z=S.target;z.removeEventListener("dispose",ie),ze(z)}function ze(S){Bn(S),wt.remove(S)}function Bn(S){let z=wt.get(S).programs;z!==void 0&&(z.forEach(function(J){Q.releaseProgram(J)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,J,X,$,xt){z===null&&(z=Rt);let Dt=$.isMesh&&$.matrixWorld.determinantAffine()<0,_t=Vd(S,z,J,X,$);ot.setMaterial(X,Dt);let At=J.index,zt=1;if(X.wireframe===!0){if(At=H.getWireframeAttribute(J),At===void 0)return;zt=2}let Xt=J.drawRange,ue=J.attributes.position,Ft=Xt.start*zt,oe=(Xt.start+Xt.count)*zt;xt!==null&&(Ft=Math.max(Ft,xt.start*zt),oe=Math.min(oe,(xt.start+xt.count)*zt)),At!==null?(Ft=Math.max(Ft,0),oe=Math.min(oe,At.count)):ue!=null&&(Ft=Math.max(Ft,0),oe=Math.min(oe,ue.count));let Oe=oe-Ft;if(Oe<0||Oe===1/0)return;gt.setup($,X,_t,J,At);let Ae,Te=K;if(At!==null&&(Ae=M.get(At),Te=st,Te.setIndex(Ae)),$.isMesh)X.wireframe===!0?(ot.setLineWidth(X.wireframeLinewidth*Qt()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if($.isLine){let nn=X.linewidth;nn===void 0&&(nn=1),ot.setLineWidth(nn*Qt()),$.isLineSegments?Te.setMode(O.LINES):$.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else $.isPoints?Te.setMode(O.POINTS):$.isSprite&&Te.setMode(O.TRIANGLES);if($.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Te.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let nn=$._multiDrawStarts,Nt=$._multiDrawCounts,hn=$._multiDrawCount,ve=At?M.get(At).bytesPerElement:1,Wi=wt.get(X).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)Wi.setValue(O,"_gl_DrawID",sn),Te.render(nn[sn]/ve,Nt[sn])}else if($.isInstancedMesh)Te.renderInstances(Ft,Oe,$.count);else if(J.isInstancedBufferGeometry){let nn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,nn);Te.renderInstances(Ft,Oe,Nt)}else Te.render(Ft,Oe)};function eh(S,z,J,X){B!==null&&S.isNodeMaterial&&B.setObject(X,S),pe===!0&&et.setState(S,J,!1),S.transparent===!0&&S.side===ke&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Gs(S,z,X),S.side=Ui,S.needsUpdate=!0,Gs(S,z,X),S.side=ke):Gs(S,z,X)}this.compile=function(S,z,J=null){J===null&&(J=S),B!==null&&B.renderStart(S,z,J),T=tt.get(J),T.init(z),y.push(T),J.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),S!==J&&S.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),k=this.localClippingEnabled,pe=et.init(this.clippingPlanes,k),pe===!0&&et.setGlobalState(this.clippingPlanes,z),B!==null&&mt.render(T.state.shadowsArray,J,z);let X=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let _t=xt[Dt];eh(_t,J,z,$),X.add(_t)}else eh(xt,J,z,$),X.add(xt)}),T=y.pop(),B!==null&&B.renderEnd(),X},this.compileAsync=function(S,z,J=null){let X=this.compile(S,z,J);return new Promise($=>{function xt(){if(X.forEach(function(Dt){let At=wt.get(Dt).currentProgram;(At===void 0||At.isReady())&&X.delete(Dt)}),X.size===0){$(S);return}setTimeout(xt,10)}Vt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let jo=null;function zd(S){jo&&jo(S)}function nh(){Hi.stop()}function ih(){Hi.start()}let Hi=new ed;Hi.setAnimationLoop(zd),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(S){jo=S,rt.setAnimationLoop(S),S===null?Hi.stop():Hi.start()},rt.addEventListener("sessionstart",nh),rt.addEventListener("sessionend",ih),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(S,z);let J=rt.enabled===!0&&rt.isPresenting===!0,X=I!==null&&(U===null||J)&&I.begin(E,U);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(z),z=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,z,U),T=tt.get(S,y.length),T.init(z),T.state.textureUnits=Pt.getTextureUnits(),y.push(T),j.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ne.setFromArrayCamera(z):jt.setFromProjectionMatrix(j,Nn,z.reversedDepth),k=this.localClippingEnabled,pe=et.init(this.clippingPlanes,k),R=pt.get(S,g.length),R.init(),g.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&Qo(Dt,z,-1/0,E.sortObjects)}Qo(S,z,0,E.sortObjects),R.finish(),B!==null&&B.updateLights(T.state.lightsArray),E.sortObjects===!0&&R.sort(Gt,we),Bt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Bt&&It.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),pe===!0&&et.beginShadows();let $=T.state.shadowsArray;if(mt.render($,S,z),pe===!0&&et.endShadows(),(X&&I.hasRenderPass())===!1){let Dt=R.opaque,_t=R.transmissive;if(T.setupLights(),z.isArrayCamera){let At=z.cameras;if(_t.length>0)for(let zt=0,Xt=At.length;zt<Xt;zt++){let ue=At[zt];rh(Dt,_t,S,ue)}Bt&&It.render(S);for(let zt=0,Xt=At.length;zt<Xt;zt++){let ue=At[zt];sh(R,S,ue,ue.viewport)}}else _t.length>0&&rh(Dt,_t,S,z),Bt&&It.render(S),sh(R,S,z)}U!==null&&P===0&&(Pt.updateMultisampleRenderTarget(U),Pt.updateRenderTargetMipmap(U)),X&&I.end(E),S.isScene===!0&&S.onAfterRender(E,S,z),gt.resetDefaultState(),G=-1,W=null,y.pop(),y.length>0?(T=y[y.length-1],Pt.setTextureUnits(T.state.textureUnits),pe===!0&&et.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,B!==null&&B.renderEnd()};function Qo(S,z,J,X){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Dt=z.isArrayCamera?Ne:jt;if(!S.frustumCulled||S.intersectsFrustum(Dt)){X&&Ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(j);let _t=nt.update(S),At=S.material;At.visible&&R.push(S,_t,At,J,Ct.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){let Dt=z.isArrayCamera?Ne:jt;if(!S.frustumCulled||S.intersectsFrustum(Dt)){let _t=nt.update(S),At=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ct.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ct.copy(_t.boundingSphere.center)),Ct.applyMatrix4(S.matrixWorld).applyMatrix4(j)),Array.isArray(At)){let zt=_t.groups;for(let Xt=0,ue=zt.length;Xt<ue;Xt++){let Ft=zt[Xt],oe=At[Ft.materialIndex];oe&&oe.visible&&R.push(S,_t,oe,J,Ct.z,Ft,z)}}else At.visible&&R.push(S,_t,At,J,Ct.z,null,z)}}}let xt=S.children;for(let Dt=0,_t=xt.length;Dt<_t;Dt++)Qo(xt[Dt],z,J,X)}function sh(S,z,J,X){let{opaque:$,transmissive:xt,transparent:Dt}=S;T.setupLightsView(J),pe===!0&&et.setGlobalState(E.clippingPlanes,J),X&&ot.viewport(it.copy(X)),$.length>0&&Or($,z,J),xt.length>0&&Or(xt,z,J),Dt.length>0&&Or(Dt,z,J),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function rh(S,z,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let Ft=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Sn(1,1,{generateMipmaps:!0,type:Ft?$n:An,minFilter:is,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let xt=T.state.transmissionRenderTarget[X.id],Dt=X.viewport||it;xt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let _t=E.getRenderTarget(),At=E.getActiveCubeFace(),zt=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(Z),dt=E.getClearAlpha(),dt<1&&E.setClearColor(16777215,.5),E.clear(),Bt&&It.render(J);let Xt=E.toneMapping;E.toneMapping=ri;let ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),pe===!0&&et.setGlobalState(E.clippingPlanes,X),Or(S,J,X),Pt.updateMultisampleRenderTarget(xt),Pt.updateRenderTargetMipmap(xt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let oe=0,Oe=z.length;oe<Oe;oe++){let Ae=z[oe],{object:Te,geometry:nn,material:Nt,group:hn}=Ae;if(Nt.side===ke&&Te.layers.test(X.layers)){let ve=Nt.side;Nt.side=Ze,Nt.needsUpdate=!0,ah(Te,J,X,nn,Nt,hn),Nt.side=ve,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Pt.updateMultisampleRenderTarget(xt),Pt.updateRenderTargetMipmap(xt))}E.setRenderTarget(_t,At,zt),E.setClearColor(Z,dt),ue!==void 0&&(X.viewport=ue),E.toneMapping=Xt}function Or(S,z,J){let X=z.isScene===!0?z.overrideMaterial:null;for(let $=0,xt=S.length;$<xt;$++){let Dt=S[$],{object:_t,geometry:At,group:zt}=Dt,Xt=Dt.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),_t.layers.test(J.layers)&&ah(_t,z,J,At,Xt,zt)}}function ah(S,z,J,X,$,xt){B!==null&&$.isNodeMaterial&&B.setObject(S,$),S.onBeforeRender(E,z,J,X,$,xt),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(E,z,J,X,S,xt),$.transparent===!0&&$.side===ke&&$.forceSinglePass===!1?($.side=Ze,$.needsUpdate=!0,E.renderBufferDirect(J,z,X,$,S,xt),$.side=Ui,$.needsUpdate=!0,E.renderBufferDirect(J,z,X,$,S,xt),$.side=ke):E.renderBufferDirect(J,z,X,$,S,xt),S.onAfterRender(E,z,J,X,$,xt)}function oh(S){let z=0;for(let J of S)J.texture!==null&&z++;return z}function Gs(S,z,J){z.isScene!==!0&&(z=Rt);let X=wt.get(S),$=T.state.lights,xt=T.state.shadowsArray,Dt=$.state.version,_t=Q.getParameters(S,$.state,xt,z,J,T.state.lightProbeGridArray),At=Q.getProgramCacheKey(_t),zt=X.programs;X.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Xt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;X.envMap=C.get(S.envMap||X.environment,Xt),X.envMapRotation=X.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",ie),zt=new Map,X.programs=zt,X.programVariants=new Map);let ue=zt.get(At);if(ue!==void 0){if(X.currentProgram===ue&&X.lightsStateVersion===Dt)return ch(S,_t),ue}else _t.uniforms=Q.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,J,_t),S.onBeforeCompile(_t,E),ue=Q.acquireProgram(_t,At),zt.set(At,ue),X.uniforms=_t.uniforms;let Ft=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=et.uniform),ch(S,_t),X.needsLights=Wd(S),X.lightsStateVersion=Dt,X.needsLights&&(Ft.ambientLightColor.value=$.state.ambient,Ft.sunLights.value=$.state.sun,Ft.sunLightShadows.value=$.state.sunShadow,Ft.directionalLights.value=$.state.directional,Ft.directionalLightShadows.value=$.state.directionalShadow,Ft.spotLights.value=$.state.spot,Ft.spotLightShadows.value=$.state.spotShadow,Ft.rectAreaLights.value=$.state.rectArea,Ft.ltc_1.value=$.state.rectAreaLTC1,Ft.ltc_2.value=$.state.rectAreaLTC2,Ft.pointLights.value=$.state.point,Ft.pointLightShadows.value=$.state.pointShadow,Ft.hemisphereLights.value=$.state.hemi,Ft.sunShadowMatrix.value=$.state.sunShadowMatrix,Ft.sunShadowCascade.value=$.state.sunShadowCascade,Ft.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ft.spotLightMatrix.value=$.state.spotLightMatrix,Ft.spotLightMap.value=$.state.spotLightMap,Ft.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=oh(T.state.lightProbeGridArray),X.currentProgram=ue,X.uniformsList=null,ue}function Gd(S,z,J,X,$){let xt=wt.get(S),Dt=xt.currentProgram.id+","+X+","+$,_t=xt.programVariants.get(Dt);return _t===void 0?(_t=Gs(S,z,J),xt.programVariants.set(Dt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=$),_t}function lh(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Ls.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function ch(S,z){let J=wt.get(S);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Vd(S,z,J,X,$){z.isScene!==!0&&(z=Rt),Pt.resetTextureUnits();let xt=z.fog,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,_t=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:de.workingColorSpace,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=C.get(X.envMap||Dt,At),Xt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ue=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,Oe=!!J.morphAttributes.color,Ae=ri;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ae=E.toneMapping);let Te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,nn=Te!==void 0?Te.length:0,Nt=wt.get(X),hn=T.state.lights;if(pe===!0&&(k===!0||S!==W)){let Ee=S===W&&X.id===G;et.setState(X,S,Ee)}let ve=!1,Wi=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==hn.state.version||$.isBatchedMesh&&Nt.batching===!1||!$.isBatchedMesh&&Nt.batching===!0||$.isBatchedMesh&&Nt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Nt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Nt.instancing===!1||!$.isInstancedMesh&&Nt.instancing===!0||$.isSkinnedMesh&&Nt.skinning===!1||!$.isSkinnedMesh&&Nt.skinning===!0||$.isInstancedMesh&&Nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Nt.instancingMorph===!1&&$.morphTexture!==null||Nt.envMap!==zt||X.fog===!0&&Nt.fog!==xt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==ue||Nt.morphTargets!==Ft||Nt.morphNormals!==oe||Nt.morphColors!==Oe||Nt.morphTargetsCount!==nn||Nt.numLightProbeGrids!==oh(T.state.lightProbeGridArray)?ve=!0:(Nt.outputColorSpace!==_t||Nt.toneMapping!==Ae)&&(Wi=!0):(ve=!0,Nt.__version=X.version);let sn=Nt.currentProgram;(ve===!0||Wi===!0)&&(sn=Wi===!0?Gd(X,z,$,_t,Ae):Gs(X,z,$),B&&X.isNodeMaterial&&B.onUpdateProgram(X,sn,Nt));let Br=!1,wi=!1,Xi=!1,xe=sn.getUniforms(),tn=Nt.uniforms;if(ot.useProgram(sn.program)&&(Br=!0,wi=!0,Xi=!0),X.id!==G&&(G=X.id,wi=!0),Br||W!==S){ot.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),xe.setValue(O,"projectionMatrix",S.projectionMatrix),xe.setValue(O,"viewMatrix",S.matrixWorldInverse);let Ye=xe.map.cameraPosition;Ye!==void 0&&Ye.setValue(O,ct.setFromMatrixPosition(S.matrixWorld)),te.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),W!==S&&(W=S,wi=!0,Xi=!0)}if(Nt.needsLights&&(hn.state.sunShadowMap.length>0&&xe.setValue(O,"sunShadowMap",hn.state.sunShadowMap,Pt),hn.state.directionalShadowMap.length>0&&xe.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,Pt),hn.state.spotShadowMap.length>0&&xe.setValue(O,"spotShadowMap",hn.state.spotShadowMap,Pt),hn.state.pointShadowMap.length>0&&xe.setValue(O,"pointShadowMap",hn.state.pointShadowMap,Pt)),$.isSkinnedMesh){xe.setOptional(O,$,"bindMatrix"),xe.setOptional(O,$,"bindMatrixInverse");let Ee=$.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),xe.setValue(O,"boneTexture",Ee.boneTexture,Pt))}$.isBatchedMesh&&(xe.setOptional(O,$,"batchingTexture"),xe.setValue(O,"batchingTexture",$._matricesTexture,Pt),xe.setOptional(O,$,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",$._indirectTexture,Pt),xe.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",$._colorsTexture,Pt));let kn=J.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&D.update($,J,sn),(wi||Nt.receiveShadow!==$.receiveShadow)&&(Nt.receiveShadow=$.receiveShadow,xe.setValue(O,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=wx()),wi){if(xe.setValue(O,"toneMappingExposure",E.toneMappingExposure),Nt.needsLights&&Hd(tn,Xi),xt&&X.fog===!0&&ut.refreshFogUniforms(tn,xt),ut.refreshMaterialUniforms(tn,X,vt,Ut,T.state.transmissionRenderTarget[S.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ee=b,Ye=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(Ee.textures[Ye]=Jn.texture,Ee.min[Ye]=Jn.boundingBox.min,Ee.max[Ye]=Jn.boundingBox.max,Ee.resolution[Ye]=Jn.resolution,Ee.intensity[Ye]=Jn.intensity,Ye++);for(let Jn in Ee)Ee[Jn].length=Ye;tn.probesSH.value=Ee.textures,tn.probesMin.value=Ee.min,tn.probesMax.value=Ee.max,tn.probesResolution.value=Ee.resolution,tn.probesIntensity.value=Ee.intensity}Ls.upload(O,lh(Nt),tn,Pt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ls.upload(O,lh(Nt),tn,Pt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(O,"center",$.center),xe.setValue(O,"modelViewMatrix",$.modelViewMatrix),xe.setValue(O,"normalMatrix",$.normalMatrix),xe.setValue(O,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let Ee=X.uniformsGroups;for(let Ye=0,Jn=Ee.length;Ye<Jn;Ye++){let uh=Ee[Ye];St.update(uh,sn),St.bind(uh,sn)}}return sn}function Hd(S,z){S.ambientLightColor.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Wd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,z,J){let X=wt.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),wt.get(S.texture).__webglTexture=z,wt.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let J=wt.get(S);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,J=0){U=S,V=z,P=J;let X=null,$=!1,xt=!1;if(S){let _t=wt.get(S);if(_t.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),it.copy(S.viewport),lt.copy(S.scissor),Lt=S.scissorTest,ot.viewport(it),ot.scissor(lt),ot.setScissorTest(Lt),G=-1;return}else if(_t.__webglFramebuffer===void 0)Pt.setupRenderTarget(S);else if(_t.__hasExternalTextures)Pt.rebindTextures(S,wt.get(S.texture).__webglTexture,wt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Xt=S.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&wt.has(Xt)&&(S.width!==Xt.image.width||S.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(S)}}let At=S.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let zt=wt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?X=zt[z][J]:X=zt[z],$=!0):S.samples>0&&Pt.useMultisampledRTT(S)===!1?X=wt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[J]:X=zt,it.copy(S.viewport),lt.copy(S.scissor),Lt=S.scissorTest}else it.copy(kt).multiplyScalar(vt).round(),lt.copy(ge).multiplyScalar(vt).round(),Lt=ye;if(J!==0&&(X=w),ot.bindFramebuffer(O.FRAMEBUFFER,X)&&ot.drawBuffers(S,X),ot.viewport(it),ot.scissor(lt),ot.setScissorTest(Lt),$){let _t=wt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,J)}else if(xt){let _t=z;for(let At=0;At<S.textures.length;At++){let zt=wt.get(S.textures[At]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+At,zt.__webglTexture,J,_t)}}else if(S!==null&&J!==0){let _t=wt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,J)}G=-1};function hh(S){let z=wt.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=te.textureFormatReadable(S.format),z.__typeReadable=te.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,J,X,$,xt,Dt,_t=0){if(!(S&&S.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At){let zt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,At);try{let Xt=S.textures[_t],ue=Xt.format,Ft=Xt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let oe=hh(Xt);if(oe.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-X&&J>=0&&J<=S.height-$&&O.readPixels(z,J,X,$,ht.convert(ue),ht.convert(Ft),xt)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(S,z,J,X,$,xt,Dt,_t=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At)if(z>=0&&z<=S.width-X&&J>=0&&J<=S.height-$){let zt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,At);let Xt=S.textures[_t],ue=Xt.format,Ft=Xt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let oe=hh(Xt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Oe),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(z,J,X,$,ht.convert(ue),ht.convert(Ft),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,zt);let Ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ru(O,Ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Oe),O.deleteSync(Ae),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,J=0){let X=Math.pow(2,-J),$=Math.floor(S.image.width*X),xt=Math.floor(S.image.height*X),Dt=z!==null?z.x:0,_t=z!==null?z.y:0;Pt.setTexture2D(S,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Dt,_t,$,xt),ot.unbindTexture()},this.copyTextureToTexture=function(S,z,J=null,X=null,$=0,xt=0){let Dt,_t,At,zt,Xt,ue,Ft,oe,Oe,Ae=S.isCompressedTexture?S.mipmaps[xt]:S.image;if(J!==null)Dt=J.max.x-J.min.x,_t=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,Xt=J.min.y,ue=J.isBox3?J.min.z:0;else{let xe=Math.pow(2,-$);Dt=Math.floor(S.width*xe),_t=Math.floor(S.height*xe),S.isDataArrayTexture?At=Ae.depth:S.isData3DTexture?At=Math.floor(Ae.depth*xe):At=1,zt=0,Xt=0,ue=0}X!==null?(Ft=X.x,oe=X.y,Oe=X.z):(Ft=0,oe=0,Oe=0);let Te=ht.convert(z.format),nn=ht.convert(z.type),Nt;z.isData3DTexture?(Pt.setTexture3D(z,0),Nt=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Pt.setTexture2DArray(z,0),Nt=O.TEXTURE_2D_ARRAY):(Pt.setTexture2D(z,0),Nt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let hn=ot.getParameter(O.UNPACK_ROW_LENGTH),ve=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),Wi=ot.getParameter(O.UNPACK_SKIP_PIXELS),sn=ot.getParameter(O.UNPACK_SKIP_ROWS),Br=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,Ae.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,ue);let wi=S.isDataArrayTexture||S.isData3DTexture,Xi=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let xe=wt.get(S),tn=wt.get(z),kn=wt.get(xe.__renderTarget),Ee=wt.get(tn.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ye=0;Ye<At;Ye++)wi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(S).__webglTexture,$,ue+Ye),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(z).__webglTexture,xt,Oe+Ye)),O.blitFramebuffer(zt,Xt,zt+Dt,Xt+_t,Ft,oe,Ft+Dt,oe+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||wt.has(S)){let xe=wt.get(S),tn=wt.get(z);ot.bindFramebuffer(O.READ_FRAMEBUFFER,L),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let kn=0;kn<At;kn++)wi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,$,ue+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,$),Xi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tn.__webglTexture,xt,Oe+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tn.__webglTexture,xt),$!==0?O.blitFramebuffer(zt,Xt,zt+Dt,Xt+_t,Ft,oe,Ft+Dt,oe+_t,O.COLOR_BUFFER_BIT,O.NEAREST):Xi?O.copyTexSubImage3D(Nt,xt,Ft,oe,Oe+kn,zt,Xt,Dt,_t):O.copyTexSubImage2D(Nt,xt,Ft,oe,zt,Xt,Dt,_t);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xi?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Nt,xt,Ft,oe,Oe,Dt,_t,At,Te,nn,Ae.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,xt,Ft,oe,Oe,Ae.width,Ae.height,At,Te,Ae.data):O.texSubImage3D(Nt,xt,Ft,oe,Oe,Dt,_t,At,Te,nn,Ae):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,Ft,oe,Dt,_t,Te,nn,Ae.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,Ft,oe,Ae.width,Ae.height,Te,Ae.data):O.texSubImage2D(O.TEXTURE_2D,xt,Ft,oe,Dt,_t,Te,nn,Ae);ot.pixelStorei(O.UNPACK_ROW_LENGTH,hn),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Wi),ot.pixelStorei(O.UNPACK_SKIP_ROWS,sn),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,Br),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),ot.unbindTexture()},this.initRenderTarget=function(S){wt.get(S).__webglFramebuffer===void 0&&Pt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Pt.setTextureCube(S,0):S.isData3DTexture?Pt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Pt.setTexture2DArray(S,0):Pt.setTexture2D(S,0),ot.unbindTexture()},this.resetState=function(){V=0,P=0,U=null,ot.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var me=["#e8442e","#ff8a3d","#f7c531","#b6d94c","#2fa866","#19b5b0","#3a8fe0","#2b4aa0","#7b4fd0","#e0559b","#f6efe0","#9aa4ad","#3b4350","#17181d"],Us=["#ffd9bd","#f2bd94","#d99a6c","#b57548","#85502f","#553220"],Pr=["#1d1815","#4a2f1f","#8a5a2f","#d9a441","#c4512a","#b9b9be","#e0559b","#3a8fe0"],fd=["Plain","Band","Hoops","Halves","Sash","Checks"],pd=["Full face","Trail","Skate"],md=["None","Short","Ponytail","Long","Plaits","Curly"],gd={body:0,skin:1,hair:1,hairC:1,helmet:0,hel:0,hel2:10,pat:1,jer:0,jer2:10,legs:0,leg:12,glove:13,frame:0,trim:2,name:"RIDER",num:7},Nc=(i,t)=>{let e=r=>Math.floor(i()*r),n=e(me.length-2),s=(n+3+e(8))%me.length;return Object.assign({body:e(2),skin:e(6),hair:e(6),hairC:e(i()<.8?6:8),helmet:e(3),hel:i()<.6?n:e(14),hel2:s,pat:e(6),jer:n,jer2:s,legs:e(2),leg:i()<.6?12+e(2):e(14),glove:i()<.5?13:s,frame:i()<.5?n:e(14),trim:s,name:"RIDER",num:1+e(98)},t)},Ax=["Dot","Fern","Priya","Isla","Kestrel","Lena","Colette","Nova","Valentina","Jinx"],Ex=i=>[...i].reduce((t,e)=>t*33+e.charCodeAt(0)>>>0,5381),Dc=i=>[1,3,5].map(t=>parseInt(i.substr(t,2),16)),Rx=(i,t)=>Math.hypot(...Dc(i).map((e,n)=>e-Dc(t)[n])),Wo=i=>{let t=Dc(i);return t[0]*.3+t[1]*.59+t[2]*.11};function Uc(i,t){let e=[me[t.jer]];return i.map(n=>{let s=Ex(n),r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),a=Nc(r,{name:n.toUpperCase().slice(0,10)});a.body=Ax.includes(n)?1:0,a.body&&a.hair<2&&(a.hair=2+Math.floor(r()*3)),!a.body&&a.hair>1&&r()<.7&&(a.hair=1),n==="Old Pete"&&(a.hair=1,a.hairC=5),n==="The Ghost"&&Object.assign(a,{jer:10,jer2:11,pat:0,hel:10,hel2:11,helmet:0,leg:10,frame:10,trim:11,glove:10,skin:0});for(let o=0;o<14&&e.some(l=>Rx(l,me[a.jer])<95);o++)a.jer=(a.jer+5)%13;return a.jer2===a.jer&&(a.jer2=(a.jer+4)%14),e.push(me[a.jer]),a})}var Fs=i=>new $t(i).convertLinearToSRGB(),at=(i,t,e)=>new q(i,t,e),Bc=at(0,1,0);function Bs(i){return new $e({uniforms:{c:{value:Fs(i)}},vertexShader:`varying vec3 n; varying vec3 k; void main(){ mat4 m=modelMatrix; k=vec3(1.);
  #ifdef USE_INSTANCING
  m=m*instanceMatrix;
  #endif
  #ifdef USE_INSTANCING_COLOR
  k=instanceColor;
  #endif
  n=normalize(mat3(m)*normal); gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"uniform vec3 c; varying vec3 n; varying vec3 k; void main(){ float d=dot(normalize(n),normalize(vec3(-.55,.75,.05))); gl_FragColor=vec4(c*k*mix(.66,1.,smoothstep(.0,.05,d)),1.); }"})}var re={bike:0,rw:1,front:2,fw:3,crank:4,pelvis:5,torso:6,head:7,hair:8,uaL:9,uaR:10,faL:11,faR:12,haL:13,haR:14,thL:15,thR:16,shL:17,shR:18,foL:19,foR:20,peL:21,peR:22},Sd=23,yt={jersey:0,sleeve:1,legs:2,shin:3,sock:4,helmet:5,skin:6,hair:7,glove:8,shoe:9,frame:10,trim:11,dark:12,metal:13,lens:14,decal:15,pad:16,white:17,mouth:18,nose:19},bd=20,kc=class{constructor(){this.p=[],this.n=[],this.u=[],this.b=[],this.c=[]}add(t,e,n,s){t=t.index?t.toNonIndexed():t,s&&t.applyMatrix4(s),t.attributes.normal||t.computeVertexNormals();let r=t.attributes,a=r.position.count;for(let o=0;o<a;o++)this.p.push(r.position.getX(o),r.position.getY(o),r.position.getZ(o)),this.n.push(r.normal.getX(o),r.normal.getY(o),r.normal.getZ(o)),this.u.push(r.uv?r.uv.getX(o):0,r.uv?r.uv.getY(o):0),this.b.push(e),this.c.push(n);return this}done(){let t=new Se,e=(n,s,r)=>t.setAttribute(n,new ae(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("bone",this.b,1),e("slot",this.c,1),t}};function pn(i,t,e){let n=[],s=[],r=i.length;t=t||14,e=e||1;let a=c=>Math.sign(c)*Math.pow(Math.abs(c),e);for(let[c,h,f,u]of i)for(let p=0;p<t;p++){let x=p/t*Math.PI*2;n.push(a(Math.sin(x))*h,c,a(Math.cos(x))*f+(u||0))}for(let c=0;c<r-1;c++)for(let h=0;h<t;h++){let f=c*t+h,u=c*t+(h+1)%t;s.push(f,u,f+t,u,u+t,f+t)}let o=(c,h)=>{let f=n.length/3,u=i[c];n.push(0,u[0],u[3]||0);for(let p=0;p<t;p++){let x=c*t+p,_=c*t+(p+1)%t;h?s.push(f,x,_):s.push(f,_,x)}};o(0,!1),o(r-1,!0);let l=new Se;return l.setAttribute("position",new ae(n,3)),l.setIndex(s),l.computeVertexNormals(),l}var Fe=(i,t,e,n,s,r,a,o,l)=>new _e().compose(at(i||0,t||0,e||0),new Mn().setFromEuler(new ii(n||0,s||0,r||0)),at(a||1,o||a||1,l||a||1)),De=(i,t,e,n,s)=>{let r=t.clone().sub(i),a=new Tn(n??e,e,r.length(),s||9);return a.applyQuaternion(new Mn().setFromUnitVectors(Bc,r.clone().normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2),a},Rn=(i,t,e,n,s,r)=>{let a=new Mi(1,14,10);return a.applyMatrix4(Fe(i,t,e,0,0,0,n,n*(s||1),n*(r||1))),a},Bi=(i,t,e,n,s,r,a,o,l)=>{let c=new fn(i,t,e);return c.applyMatrix4(Fe(n,s,r,a,o,l)),c},ci=.37,Os=at(0,.36,-.02),xd=at(0,ci,-.56),_d=at(0,ci,.68),Fc=at(0,.72,.475),Cn=at(0,.88,.415),Cx=at(0,.9,-.3),vd=.36;function yd(i,t,e){let n=new Un(ci-.055,.058,9,44);{let a=n.attributes.position;for(let o=0;o<=9;o++)for(let l=0;l<=44;l++){let c=o*45+l,h=o/9*Math.PI*2,f=Math.cos(h);if(f>.1){let u=1+((l+(Math.abs(Math.sin(h))>.45?1:0))%2?.045:-.005)*f,p=a.getX(c),x=a.getY(c);a.setXY(c,p*u,x*u)}}}n.computeVertexNormals(),n.rotateY(Math.PI/2),i.add(n,t,yt.dark);let s=new Un(ci-.118,.019,6,30);s.rotateY(Math.PI/2),i.add(s,t,yt.trim),i.add(De(at(-.06,0,0),at(.06,0,0),.032),t,yt.trim);for(let a=0;a<14;a++){let o=a/14*Math.PI*2,l=a&1?1:-1,c=o+l*.35;i.add(De(at(l*.04,Math.cos(o)*.03,Math.sin(o)*.03),at(0,Math.cos(c)*(ci-.12),Math.sin(c)*(ci-.12)),.0045,.0045,4),t,yt.metal)}let r=new Tn(.085,.085,.008,18);r.rotateZ(Math.PI/2),r.translate(-.072,0,0),i.add(r,t,yt.metal)}var Oc=new Map;function Px(i){let t=[i.body,i.helmet,i.hair].join();if(Oc.has(t))return Oc.get(t);let e=new kc,n=i.body===1,s=[[-1,"L"],[1,"R"]],r=(d,v,A,b)=>e.add(De(d,v,A,b),0,yt.frame);r(Os,Fc,.05,.042),r(at(0,.79,-.21),Cn,.036,.04),r(Os,at(0,.82,-.225),.036,.032),e.add(Rn(0,.36,-.02,.062),0,yt.frame),e.add(De(at(0,.565,.13),at(0,.7,.29),.034,.034),0,yt.metal),e.add(De(at(0,.7,.29),at(0,.725,.32),.022,.018),0,yt.trim);for(let[d]of s)e.add(De(at(d*.045,.4,-.05),at(d*.085,ci,-.56),.024,.018),0,yt.trim),e.add(De(at(d*.035,.66,-.17),at(d*.085,ci+.02,-.55),.017,.015),0,yt.trim);e.add(De(at(0,.44,.02),at(0,.66,-.14),.02),0,yt.metal);for(let d=0;d<6;d++){let v=new Un(.034,.009,5,10);v.rotateX(Math.PI/2+.62),v.translate(0,.5+d*.024,-.024-d*.0175),e.add(v,0,yt.trim)}e.add(De(at(0,.8,-.22),Cx,.018),0,yt.dark);{let d=pn([[-.17,.07,.022,.006],[-.1,.066,.028],[.02,.036,.024],[.13,.022,.018,-.006]],10);d.rotateX(Math.PI/2),e.add(d,0,yt.dark,Fe(0,.925,-.31,.06))}{let d=Bi(.12,.012,.3,0,.77,-.72,.32);e.add(d,0,yt.dark)}yd(e,re.rw),yd(e,re.fw);let a=d=>d.clone().sub(Cn);for(let[d]of s)e.add(De(a(at(d*.088,.74,.47)),a(at(d*.088,.5,.585)),.026),re.front,yt.trim),e.add(De(a(at(d*.088,.54,.565)),a(at(d*.088,ci,.68)),.034,.03),re.front,yt.dark),e.add(De(a(at(d*.03,1.02,.38)),a(at(d*.22,1.06,.36)),.016),re.front,yt.dark),e.add(De(a(at(d*.21,1.058,.36)),a(at(d*.41,1.05,.33)),.015),re.front,yt.dark),e.add(De(a(at(d*.3,1.053,.347)),a(at(d*.425,1.05,.328)),.022),re.front,yt.trim),e.add(De(a(at(d*.27,1.04,.37)),a(at(d*.36,1.02,.43)),.008),re.front,yt.metal);e.add(Bi(.21,.05,.07,0,Fc.y-Cn.y+.03,Fc.z-Cn.z+.005),re.front,yt.trim),e.add(De(at(0,-.1,.03),at(0,.16,-.03),.032),re.front,yt.dark),e.add(Bi(.075,.05,.09,0,.145,-.01),re.front,yt.trim);{let d=Bi(.1,.012,.36,0,.75-Cn.y,.7-Cn.z,-.12);e.add(d,re.front,yt.trim)}{let d=new yi(.2,.18,1,1),v=d.attributes.uv;for(let A=0;A<4;A++)v.setX(A,.5+v.getX(A)*.5);e.add(d,re.front,yt.decal,Fe(0,.1,.075,-.25)),e.add(Bi(.205,.185,.008,0,.1,.07,-.25),re.front,yt.white)}{let d=new Un(.072,.012,5,20);d.rotateY(Math.PI/2),d.translate(.062,0,0),e.add(d,re.crank,yt.metal);let v=new Tn(.068,.068,.006,6);v.rotateZ(Math.PI/2),v.translate(.062,0,0),e.add(v,re.crank,yt.trim),e.add(De(at(-.09,0,0),at(.09,0,0),.02),re.crank,yt.metal),e.add(De(at(.09,0,0),at(.09,0,.165),.017,.013),re.crank,yt.dark),e.add(De(at(-.09,0,0),at(-.09,0,-.165),.017,.013),re.crank,yt.dark)}for(let[d,v]of s)e.add(Bi(.1,.022,.1,0,0,0),re["pe"+v],yt.trim);let o=n?.86:1;e.add(pn(n?[[-.02,.15,.115],[.05,.172,.125,.004],[.13,.148,.108],[.22,.142,.104,.004],[.32,.162,.128,.022],[.4,.176,.112,.012],[.46,.15,.088],[.505,.07,.066]]:[[-.02,.15,.112],[.05,.166,.12],[.14,.163,.115],[.24,.178,.122,.004],[.34,.202,.132,.008],[.41,.212,.12,.004],[.465,.175,.094],[.51,.08,.072]],18,.86),re.torso,yt.jersey);{let d=new Un(.07,.014,6,16);d.rotateX(Math.PI/2),e.add(d,re.torso,yt.sleeve,Fe(0,.51,0,0,0,0,1,1,.95))}e.add(De(at(0,.47,0),at(0,.62,.015),.053,.05),re.torso,yt.skin);{let v=[],A=[],b=[],R=n?.125:.15;for(let g=0;g<=6;g++)for(let y=0;y<=8;y++){let I=(y/8-.5)*2,E=.13+g/6*.27,N=n?[.15,.143,.142,.15,.164,.172,.176][g]:[.164,.168,.177,.188,.199,.207,.21][g],B=n?[.108,.104,.104,.112,.12,.112,.1][g]:[.115,.117,.121,.124,.125,.12,.113][g],w=I*R,L=Math.pow(Math.max(0,1-Math.pow(Math.abs(w)/N,2/.86)),.43)*B;if(v.push(-w,E,-L-.006),A.push(y/8*.5,g/6),y<8&&g<6){let F=g*9+y;b.push(F,F+1,F+8+1,F+1,F+8+2,F+8+1)}}let T=new Se;T.setAttribute("position",new ae(v,3)),T.setAttribute("uv",new ae(A,2)),T.setIndex(b),T.computeVertexNormals(),e.add(T,re.torso,yt.decal)}e.add(pn([[-.13,.12,.1,-.01],[-.06,n?.176:.162,.135,-.018],[.02,n?.178:.168,.135,-.012],[.09,n?.158:.163,.118]],16,.9),re.pelvis,yt.legs);{let d=new Un(1,.09,5,20);d.rotateX(Math.PI/2),e.add(d,re.pelvis,yt.pad,Fe(0,.078,0,0,0,0,n?.158:.163,.13,.12))}for(let[d,v]of s){e.add(pn([[-.03,.05*o,.055*o],[0,.07*o,.07*o],[.2,.066*o,.066*o],[.7,.056*o,.056*o],[1,.05*o,.05*o],[1.03,.036*o,.036*o]],12),re["ua"+v],yt.sleeve),e.add(pn([[-.04,.034*o,.036*o],[0,.051*o,.052*o],[.25,.053*o,.05*o],[.8,.038*o,.036*o],[.97,.037*o,.035*o]],12),re["fa"+v],yt.sleeve),e.add(pn([[.9,.033*o,.03*o],[1.05,.031*o,.028*o]],10),re["fa"+v],yt.skin),e.add(Rn(0,.005,.01,.043*(n?.92:1),.85,1.25),re["ha"+v],yt.glove);for(let b=0;b<4;b++)e.add(De(at((b-1.5)*.02,.018,.04),at((b-1.5)*.02,-.014,.062),.011,.01,6),re["ha"+v],yt.glove);e.add(De(at(-d*.035,0,0),at(-d*.045,-.02,.035),.012,.01,6),re["ha"+v],yt.glove);let A=n?.96:1;e.add(pn([[-.06,.07*A,.075*A],[.04,.098*A,.1*A],[.3,.094*A,.096*A],[.65,.078*A,.08*A],[.92,.066*A,.068*A],[1.03,.05*A,.055*A]],14),re["th"+v],yt.legs),e.add(pn([[-.05,.046*A,.05*A],[0,.062*A,.066*A],[.2,.064*A,.068*A,-.012],[.45,.056*A,.06*A,-.012],[.68,.045*A,.046*A,-.003],[.72,.043*A,.044*A]],14),re["sh"+v],yt.shin),e.add(pn([[.66,.047*A,.049*A],[.72,.046*A,.047*A],[.92,.04*A,.042*A],[1,.042*A,.045*A]],12),re["sh"+v],yt.sock),e.add(Rn(0,.03,.042*A,.056*A,1.5,.75),re["sh"+v],yt.pad);{let b=pn([[-.1,.034,.028,.004],[-.06,.044,.042,.012],[.02,.046,.04,.004],[.1,.05,.029,-.008],[.165,.04,.02,-.014],[.185,.02,.012,-.017]],12);b.rotateX(Math.PI/2),b.scale(1,-1,1);{let R=b.index.array;for(let T=0;T<R.length;T+=3){let g=R[T];R[T]=R[T+1],R[T+1]=g}b.computeVertexNormals()}e.add(b,re["fo"+v],yt.shoe),e.add(Bi(.088,.016,.265,0,-.033,.04),re["fo"+v],yt.white)}}let l=re.head;e.add(pn([[-.055,.045,.05,.035],[-.03,.07,.078,.022],[.02,.086,.098,.012],[.08,.093,.108,.004],[.14,.088,.104,-.002],[.19,.06,.075]],16),l,yt.skin);{let d=De(at(0,.062,.1),at(0,.026,.122),.007,.0145,10);e.add(d,l,yt.nose),e.add(Rn(0,.025,.114,.0145,.75,1),l,yt.nose)}let c=(d,v,A,b,R)=>{let T=new Mi(1,22,14,0,Math.PI*2,0,Math.PI*.62),g=T.attributes.position;for(let y=0;y<g.count;y++){let I=g.getX(y),E=g.getY(y),N=g.getZ(y);N>.2&&E<R&&(E=Zt(E,R,Le(.2,.6,N))),N<-.2&&E<-.1&&(E*=1.25),g.setXYZ(y,I*d,A+E*b,N*v)}return T.computeVertexNormals(),T},h=(d,v,A,b)=>{let R=new fn(.22,.013,d,10,1,5),T=R.attributes.position;for(let g=0;g<T.count;g++){let y=T.getX(g),I=T.getZ(g)/d+.5;T.setX(g,y*(1-I*.28)),T.setY(g,T.getY(g)-y*y*3.2*(1-I*.35))}return R.computeVertexNormals(),e.add(R,l,yt.helmet,Fe(0,v,A,b))},f=(d,v,A,b,R,T,g)=>{let I=[],E=[];for(let B=0;B<4;B++)for(let w=0;w<=14;w++){let L=(w/14-.5)*2*R,F=B<2?0:-.014,V=A+(B===0||B===3?-b:b)*(1-Math.pow(Math.abs(w/14-.5)*2,4)*.45)*(Math.abs(L)<.16&&(B===0||B===3)?.62:1);I.push(Math.sin(L)*(d+F),V,Math.cos(L)*(v+F)+(g||0))}for(let B=0;B<4;B++)for(let w=0;w<14;w++){let L=B*15+w,F=(B+1)%4*15+w;E.push(L,L+1,F,L+1,F+1,F)}let N=new Se;return N.setAttribute("position",new ae(I,3)),N.setIndex(E),N.computeVertexNormals(),e.add(N,l,T)};if(i.helmet===0){e.add(c(.134,.158,.085,.138,.2),l,yt.helmet),e.add(pn([[-.075,.075,.075,-.005],[-.05,.112,.115,-.008],[0,.13,.135,-.014],[.06,.133,.14,-.012]],20),l,yt.helmet,Fe(0,0,-.022,0,0,0,1,1,.9));{let d=new Un(.125,.034,9,22,Math.PI),v=d.attributes.position;d.rotateX(-Math.PI/2);for(let b=0;b<v.count;b++){let R=v.getZ(b);v.setZ(b,-R*1.24),v.setY(b,v.getY(b)*1.15+R*.05)}d.computeVertexNormals();let A=d.index.array;for(let b=0;b<A.length;b+=3){let R=A[b];A[b]=A[b+1],A[b+1]=R}d.computeVertexNormals(),e.add(d,l,yt.helmet,Fe(0,-.03,.02))}for(let d of[-.035,0,.035])e.add(Bi(.012,.034,.012,d,-.03,.205),l,yt.dark);f(.121,.146,.062,.047,1.1,yt.dark),f(.126,.153,.062,.034,.92,yt.lens),e.add(Rn(0,.02,.118,.022,1.1,1.2),l,yt.dark),h(.17,.176,.17,-.3),f(.1365,-.1605,.07,.014,1.25,yt.dark,0)}else{let d=i.helmet===2;if(e.add(c(d?.132:.126,d?.15:.16,.1,d?.13:.122,d?.05:.16),l,yt.helmet),d)for(let v of[-.05,.05])for(let A of[-.05,.03])e.add(Rn(v,.212,A,.013,.6,1),l,yt.dark);else{for(let v of[-.052,0,.052])for(let[A,b]of[[.07,.198],[-.03,.217],[-.115,.17]])e.add(Rn(v,b-Math.abs(v)*.33,A,.011,.9,3.1),l,yt.dark);h(.105,.158,.175,-.12)}f(.094,.122,.07,.024,.98,yt.lens),f(.098,.108,.072,.006,1.6,yt.dark);for(let v of[-1,1])e.add(De(at(v*.106,.075,0),at(v*.03,-.058,.055),.007,.007,6),l,yt.dark),e.add(Rn(v*.093,.045,-.006,.017,1.5,1),l,yt.skin);{let v=new Un(.036,.0042,5,14,1.7),A=v.attributes.position;v.rotateZ(-Math.PI/2-.85);for(let b=0;b<A.count;b++)A.setZ(b,A.getZ(b)-A.getX(b)*A.getX(b)*7);v.computeVertexNormals(),e.add(v,l,yt.mouth,Fe(0,.028,.121,.1))}}let u=.03,p=-.098,x=re.hair,_=i.hair;if(_){if(e.add(pn([[-.03,.05,.03,-.075],[0,.082,.055,-.066],[.05,.094,.07,-.056]],14),l,yt.hair),_===1)for(let d of[-.06,-.02,.02,.06])e.add(Rn(d,-.012,-.112+Math.abs(d)*.35,.028,1,.8),l,yt.hair);if(_===2&&(e.add(Rn(0,0,0,.028),x,yt.trim),e.add(pn([[-.37,.004,.004],[-.3,.02,.017,-.012],[-.17,.042,.034,-.012],[-.06,.036,.03],[0,.02,.02]],12),x,yt.hair)),_===3&&e.add(pn([[-.3,.05,.012],[-.25,.085,.022,-.006],[-.12,.092,.032,-.006],[.02,.08,.04,.012]],14),x,yt.hair),_===4)for(let d of[-1,1]){for(let v=0;v<7;v++)e.add(Rn(d*(.055+v*.005),-.02-v*.043,.008,.03-v*.0018,.95,.9),x,yt.hair);e.add(Rn(d*.09,-.325,.008,.017),x,yt.trim)}if(_===5)for(let d=0;d<15;d++){let v=(d%5-2)*.52,A=.02-Math.floor(d/5)*.05;e.add(Rn(Math.sin(v)*.105,A,-Math.cos(v)*.115,.038+d%3*.004),l,yt.hair)}}let m=e.done();return m.userData.nape=at(0,u,p),m.boundingSphere=new qn(at(0,1,0),3),Oc.set(t,m),m}var Md=`attribute float bone,slot; uniform mat4 bones[${Sd}]; uniform float line; varying vec3 n,o,w; varying float sl; varying vec2 uvv; void main(){ mat4 m=modelMatrix*bones[int(bone+.5)]; o=position; sl=slot; uvv=uv; n=normalize(mat3(m)*normal); vec4 q=m*vec4(position,1.); w=q.xyz; vec4 v=viewMatrix*q; if(line>0.) { v.xyz+=normalize(mat3(viewMatrix)*n)*line*clamp(-v.z*.16,.55,3.2); if(slot>14.5&&slot<15.5||slot>17.5) v.z-=.05; } gl_Position=projectionMatrix*v; }`,Ix=`precision highp float; uniform vec3 pal[${bd}]; uniform vec3 jerB,helB,mudC; uniform float pat,mud,fade; uniform sampler2D tex; varying vec3 n,o,w; varying float sl; varying vec2 uvv;
  float h(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); } float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float st(float e,float x){ float a=fwidth(x)+1e-4; return smoothstep(e-a,e+a,x); }
  void main(){ if(fade<.99){ vec2 g=floor(mod(gl_FragCoord.xy,4.)); float b=mod(g.x*2.+g.y*3.+floor(g.y*.5)*g.x,4.)*.25+mod(g.x+g.y*2.,4.)*.0625+.03; if(b>fade) discard; } int s=int(sl+.5); vec3 c=pal[s]; vec3 N=normalize(n),E=normalize(cameraPosition-w); float gl=0.;
    if(s==0){ float k=0.; if(pat>4.5) k=abs(st(.5,fract(o.x*9.+.25))-st(.5,fract(o.y*9.))); else if(pat>3.5) k=st(-.055,o.x*.9+o.y-.27)*(1.-st(.055,o.x*.9+o.y-.27)); else if(pat>2.5) k=st(0.,o.x); else if(pat>1.5) k=st(.5,fract(o.y*8.2)); else if(pat>.5) k=st(.245,o.y)*(1.-st(.345,o.y)); c=mix(c,jerB,k); if(o.y<.012) c=jerB; }
    if(s==1){ if(pat>.5&&pat<1.5||pat>4.5) c=mix(c,jerB,st(.74,o.y)); else if(pat>1.5&&pat<2.5) c=mix(c,jerB,st(.5,fract(o.y*2.6))); else c=mix(c,jerB,st(.86,o.y)); }
    if(s==5){ float k=1.-st(.022,abs(o.x)); k=max(k,st(.055,abs(o.x))*(1.-st(.068,abs(o.x)))); c=mix(c,helB,k*smoothstep(.055,.06,o.y)); gl=1.; } if(s==10||s==11||s==13) gl=.8; if(s==14){ c=mix(c,vec3(1.),.55*st(.62,vn(vec3(o.x*7.+o.y*9.,1.,2.)))); gl=1.; }
    if(s==15){ vec4 t=texture2D(tex,uvv); if(t.a<.5) discard; c=t.rgb; }
    float d=dot(N,normalize(vec3(-.55,.72,.12))); float cr=(s==0||s==1||s==2||s==3)?(vn(vec3(o.x*16.,o.y*(s==0?26.:7.),o.z*16.))-.5)*.34:0.; float a=max(fwidth(d),.01); float t=mix(.60,.82,smoothstep(-.16-a,-.16+a,d+cr)); t=mix(t,1.,smoothstep(.2-a,.2+a,d+cr)); c*=t; if(s!=12&&s!=15) c=mix(c,vec3(1.),.10*smoothstep(.72-a,.72+a,d+cr));
    if(gl>0.){ float q=pow(max(dot(N,normalize(normalize(vec3(-.45,.75,.2))+E)),0.),s==14?60.:38.); c=mix(c,vec3(1.),gl*.62*smoothstep(.45,.55,q)); } float rim=pow(1.-max(dot(N,E),0.),3.2)*max(0.,N.y*.6+.5); c+=vec3(.20,.19,.16)*smoothstep(.38,.5,rim);
    if(mud>.01&&s!=14&&s!=15){ float lo=(s==9||s==4||s==12||s==3)?.30:(s==10||s==11||s==2)?.14:(s==0&&o.z<0.)?.10:0.; float q=vn(o*13.+sl)*.62+vn(o*31.+sl)*.38; c=mix(c,mudC*(.75+.3*t),st(1.-mud*(.34+lo),q)*.94); }
    gl_FragColor=vec4(c,1.); }`,Ir=class i{constructor(){let t=this.u={bones:{value:Array.from({length:Sd},()=>new _e)},pal:{value:Array.from({length:bd},()=>new $t)},jerB:{value:new $t},helB:{value:new $t},mudC:{value:Fs("#6b4326")},pat:{value:0},mud:{value:0},tex:{value:null},line:{value:0},fade:{value:1}};this.mat=new $e({uniforms:t,vertexShader:Md,fragmentShader:Ix,side:ke}),this.out=new $e({uniforms:Object.assign({},t,{line:{value:.0125},ink:{value:new $t}}),vertexShader:Md,fragmentShader:"uniform vec3 ink; uniform float fade; void main(){ if(fade<.99){ vec2 g=floor(mod(gl_FragCoord.xy,4.)); float b=mod(g.x*2.+g.y*3.+floor(g.y*.5)*g.x,4.)*.25+mod(g.x+g.y*2.,4.)*.0625+.03; if(b>fade) discard; } gl_FragColor=vec4(ink,1.); }",side:Ze}),this.g=new ln,this.a=new Ie(new Se,this.mat),this.b=new Ie(this.a.geometry,this.out),this.a.frustumCulled=this.b.frustumCulled=!1,this.g.add(this.a,this.b),this.g.scale.setScalar(1.32),this.up=at(0,1,0),this.q=0,this.dab=0,this.hs=.6,this.hv=0,this.cv=document.createElement("canvas"),this.cv.width=256,this.cv.height=128,t.tex.value=new ur(this.cv),t.tex.value.anisotropy=4}dress(t,e){let n=[t.body,t.helmet,t.hair].join();this.key!==n&&(this.key=n,this.a.geometry=this.b.geometry=Px(t));let s=this.u.pal.value,r=(p,x)=>s[p].copy(Fs(x)),a=t.legs===1;r(0,me[t.jer]),r(1,me[t.jer]),r(2,me[t.leg]),r(3,a?Us[t.skin]:me[t.leg]),r(4,a?me[t.jer2]:me[t.leg]),r(5,me[t.hel]),r(6,Us[t.skin]),r(7,Pr[t.hairC]),r(8,me[t.glove]),r(9,me[t.glove]),r(10,me[t.frame]),r(11,me[t.trim]),r(12,"#22242b"),r(13,"#b9c1c8"),r(14,"#2a2f45"),r(16,"#2b2e37"),r(17,"#f4efe2"),r(18,t.skin>3?"#3a1712":"#8e3a33"),r(19,Us[t.skin]),this.u.jerB.value.copy(Fs(me[t.jer2])),this.u.helB.value.copy(Fs(me[t.hel2])),this.u.pat.value=t.pat,this.out.uniforms.ink.value.copy(Fs(e||"#1a1c26")),this.look=t;let o=this.cv.getContext("2d"),l=t.pat?(Wo(me[t.jer])+Wo(me[t.jer2]))/2:Wo(me[t.jer]),c=l>125,h=c?"#17181d":"#ffffff",f=c?"#ffffff":"#17181d";o.clearRect(0,0,256,128),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let u=(p,x,_,m,d,v)=>{o.font=m,o.lineWidth=v,o.strokeStyle=f,o.strokeText(p,x,_,d),o.fillStyle=h,o.fillText(p,x,_,d)};t.name&&u(t.name,64,21,"800 27px Nunito,sans-serif",116,t.pat?7:.01),u(String(t.num),64,81,"900 88px Nunito,sans-serif",118,t.pat?12:.01),o.fillStyle="#f4efe2",o.fillRect(128,0,128,128),o.fillStyle="#17181d",o.font="900 104px Nunito,sans-serif",o.fillText(String(t.num),192,71,116),this.u.tex.value.needsUpdate=!0}limb(t,e,n,s,r){let a=n.clone().sub(e),o=a.length()||.001;a.multiplyScalar(1/o);let l=at(0,0,0).crossVectors(a,s).normalize(),c=at(0,0,0).crossVectors(l,a);this.u.bones.value[t].makeBasis(l,a.multiplyScalar(o),c).setPosition(e).premultiply(r)}static bend(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.995;o>l&&(a.multiplyScalar(l/o),e.copy(t).add(a),o=l);let c=(n*n-s*s+o*o)/(2*o),h=Math.sqrt(Math.max(0,n*n-c*c)),f=a.multiplyScalar(1/o),u=r.clone().addScaledVector(f,-r.dot(f)).normalize();return t.clone().addScaledVector(f,c).addScaledVector(u,h)}pose(t,e,n,s,r){let a=s||at(0,1,0),o=at(-Math.sin(t.th),0,Math.cos(t.th));s?o.addScaledVector(a,-o.dot(a)).normalize():(o.y=Mt(t.vy/Math.max(14,t.v),-.7,.5)*.7,o.normalize()),this.up.lerp(a,r?1:Math.min(1,e*9)).normalize();let l=at(0,0,0).crossVectors(this.up,o).normalize(),c=at(0,0,0).crossVectors(o,l),h=this.u.bones.value,f=this.look&&this.look.body===1;this.g.position.set(-t.x,t.y,t.z),this.g.quaternion.setFromRotationMatrix(new _e().makeBasis(l,c,o));let u=t.rot?t.rot.a*6.283:0,p=t.rot?t.rot.k:"",x=p==="whip",_=t.done&&t.pos<4&&!t.air&&t.v<36,m=t.v<.6&&!t.done&&!t.air,d=t.gas||0,v=t.lean,A=p==="back"?-u:p==="front"?u:0,b=p==="spin"?u:0,R=v*(t.air?.3:.62);t.tumble>0&&(A=(1.15-t.tumble)*11,R+=Math.sin(t.tumble*8)*.8);let T=Fe(0,.85,0,A,b,R).multiply(Fe(0,-.85,0)),g=!t.air&&!_&&!m&&d>.1,y=x?Fe(-Math.sin(u)*.42,.12,.42-Math.cos(u)*.42,0,u,0):Fe(0,0,0,0,0,g?Math.sin(t.pedal)*.055:m?-.05:-v*.06),I=T.clone().multiply(y);h[0].copy(I),this.wr=(this.wr||0)+t.v*e/ci*.75;let E=Mt(-v*.1-(t.slide||0)*Math.sign(v)*-.4,-.4,.4);h[1].copy(I).multiply(Fe(0,xd.y,xd.z,this.wr));let N=I.clone().multiply(Fe(Cn.x,Cn.y,Cn.z,-vd)).multiply(Fe(0,0,0,0,E,0)).multiply(Fe(0,0,0,vd));h[2].copy(N),h[3].copy(N).multiply(Fe(0,_d.y-Cn.y,_d.z-Cn.z,this.wr));let B=t.air||t.v<1||d<.02?Math.round((t.pedal||0)/Math.PI)*Math.PI:t.pedal;this.ph=this.ph==null?B:this.ph+(B-this.ph)*Math.min(1,e*16),h[4].copy(I).multiply(Fe(0,Os.y,Os.z,this.ph));let w=t.air?t.rot&&!x?1:.45:t.airWas?1.1:0;t.airWas=t.air||t.airWas&&this.q<.9,this.q=Zt(this.q,w,Math.min(1,e*11)),w=this.q;let L=this.gs=Zt(this.gs||0,_?0:d,Math.min(1,e*6)),F=Math.max(0,L),V=Math.max(0,-L),P=t.air||m?0:Math.sin(n*.021+t.x)*.01*Math.min(1,t.v/20)+(g?Math.abs(Math.sin(this.ph))*.018:0),U=g?Math.sin(this.ph)*.02:0,G=at(U+v*-.05,(_||m?1:1.09-F*.05)-w*.17-V*.07+P,(_||m?-.24:-.28+F*.03)-w*.12-V*.15),W=_?-.12:m?.55:.86+F*.3-V*.2+w*.12,it=f?.485:.5,lt=-v*.12,Lt=at(lt,Math.cos(W),Math.sin(W)).normalize(),Z=at(0,-Math.sin(W),Math.cos(W)),dt=G.clone().addScaledVector(Lt,.43),Et=at(0,0,0).crossVectors(Lt,Z).normalize();h[6].makeBasis(Et,Lt,at(0,0,0).crossVectors(Et,Lt)).setPosition(G).premultiply(T);{let pe=W*.45,k=at(lt*.5,Math.cos(pe),Math.sin(pe)).normalize(),j=at(0,-Math.sin(pe),Math.cos(pe)),ct=at(0,0,0).crossVectors(k,j).normalize();h[5].makeBasis(ct,k,at(0,0,0).crossVectors(ct,k)).setPosition(G).premultiply(T)}let Ut=G.clone().addScaledVector(Lt,it+.105);this.hy=Zt(this.hy||0,Mt(-v*.55,-.6,.6),Math.min(1,e*6));let vt=_?-.25:m?.05:.12+F*.05+w*.1,Gt=T.clone().multiply(Fe(Ut.x,Ut.y,Ut.z+.015,vt,this.hy,v*-.25));h[7].copy(Gt);let we=Math.min(1.5,Math.max(.1,W)+(_?.5:.2)+Mt(t.v*.014,0,.45))+(t.air?.3:0)+Math.sin(n*.017+t.x)*.09*Math.min(1,t.v/12);this.hv+=(we-this.hs)*60*e,this.hv*=Math.exp(-7*e),this.hs=Mt(this.hs+this.hv*e,Math.max(0,W)+.12,2);let kt=this.a.geometry.userData.nape||at(0,0,0);h[8].copy(Gt).multiply(Fe(kt.x,kt.y,kt.z,this.hs-vt,0,v*.5+Math.sin(n*.011)*.08*Math.min(1,t.v/12)));let ge=v>0?1:-1,ye=!t.air&&!_&&t.tumble<=0&&Math.abs(v)>.5&&t.v<24?Le(.5,.85,Math.abs(v)):0;this.dab=Zt(this.dab,ye,Math.min(1,e*9)),ye>.05&&(this.ds=ge);let jt=f?.152:.182,Ne=at(0,0,1);for(let[pe,k,j]of[[-1,0,0],[1,1,1]]){let ct=-pe,Ct=G.clone().addScaledVector(Lt,.425).add(at(ct*jt,0,0)),Rt=at(ct*.355,1.052-Cn.y,.338-Cn.z).applyMatrix4(new _e().copy(T).invert().multiply(N));x&&(Rt=at(ct*.32,1.14,.4)),_&&(Rt=at(ct*(.42+.05*Math.sin(n*.009)),2+.07*Math.sin(n*.013+pe),.02)),m&&pe>0&&t.wave&&(Rt=at(ct*.42,1.95,.12));let Bt=f?.27:.285,Qt=f?.265:.28,O=i.bend(Ct,Rt,Bt,Qt,at(ct*.8,_?.1:.35-w*.2,-.45));this.limb(9+j,Ct,O,Ne,T),this.limb(11+j,O,Rt,Ne,T);{let nt=Rt.clone().sub(O).normalize(),Q=_?nt:at(0,-.25,1).normalize(),ut=at(0,0,0).crossVectors(Bc,Q).normalize();if(_){let pt=at(0,0,1);ut.crossVectors(pt,Q).normalize(),h[13+j].makeBasis(ut,pt,Q).setPosition(Rt).premultiply(T)}else h[13+j].makeBasis(ut,at(0,0,0).crossVectors(Q,ut),Q).setPosition(Rt.clone().add(at(0,.018,-.02))).premultiply(T)}let ce=this.ph+(ct>0?0:Math.PI),Vt=at(ct*.15,Os.y-Math.sin(ce)*.165,Os.z+Math.cos(ce)*.165),te=new _e().copy(T).invert().multiply(I),ot=Vt.clone().applyMatrix4(te);h[21+j].copy(I).multiply(Fe(Vt.x,Vt.y,Vt.z));let ee=ot.clone().add(at(0,.115,-.03)),wt=at(0,-.12,1);if(x&&(ee=at(ct*.2,.68,-.42),wt=at(0,-.7,.7)),m&&ct<0&&(ee=at(-.3,.09,.06),wt=at(-.2,0,1)),this.dab>.02&&ct===-(this.ds||1)){let nt=at(ct*.42,.34,.42);ee.lerp(nt,this.dab),wt.lerp(at(ct*.35,.35,1),this.dab)}let Pt=G.clone().add(at(ct*.092,-.035,0)),C=f?.415:.42,M=f?.415:.425,H=i.bend(Pt,ee,C,M,at(ct*(.34+w*.3+(_?.1:0)),.35,1));this.limb(15+j,Pt,H,Ne,T),this.limb(17+j,H,ee,at(ct*.15,.3,1),T);{let nt=wt.normalize(),Q=at(0,0,0).crossVectors(Bc,nt).normalize();h[19+j].makeBasis(Q,at(0,0,0).crossVectors(nt,Q),nt).setPosition(ee.clone().add(at(0,-.062,.02))).premultiply(T)}}}};var Fn=i=>new $t(i).convertLinearToSRGB(),gn=(i,t,e)=>new q(i,t,e),On=gn(-.62,.44,.65).normalize(),Td="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",wd=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xo=class{constructor(t){this.c=t;let e=this.r=new Go({canvas:t,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=Ki,this.pr=Math.min(devicePixelRatio||1,1.75),e.setPixelRatio(this.pr),this.s=new Es,this.cam=new on(60,1,.3,6e3),this.cp=gn(0,0,0),this.ct=gn(0,0,0),this.shake=0,this.slow=0,this.bf=0,this.cl={},this.d=new bn,this.mk()}size(){let t=this.c.clientWidth,e=this.c.clientHeight;t&&(t!==this.w||e!==this.h)&&(this.w=t,this.h=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}mk(){let t=this.u={sun:{value:On},fogK:{value:1},front:{value:1e6},map:{value:0},tm:{value:0},fin:{value:0},sta:{value:0},c0:{value:new $t("#35d07f")},c1:{value:new $t("#ffc23c")},c2:{value:new $t("#ff4b3a")}};for(let a of["sky1","sky2","sunC","f0","f1","f2","lit","mid","shade","hot","d0","d1","pale","ink"])t[a]={value:new $t};this.sky=new Ie(new Mi(900,32,20),new $e({side:Ze,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 sky1,sky2,sunC,f0,f1,f2,sun; vec3 band(float e){ float k=floor(clamp(1.-e/.62,0.,.999)*7.)/6.; return mix(sky1,sky2,k);}
      float h1(float x){ return fract(sin(x*127.1)*43758.5); } float rg(float a,float f,float s){ float K=floor(f*6.28),x=(a/6.2831853+.5)*K,i=floor(x),u=fract(x),j=i*2.+floor(u*2.); return mix(h1(mod(i,K)+s),h1(mod(i+1.,K)+s),u)*.65+mix(h1(mod(j,2.*K)+s+90.),h1(mod(j+1.,2.*K)+s+90.),fract(u*2.))*.35; }
      void main(){ vec3 n=normalize(d); float e=n.y, a=atan(n.x,n.z); vec3 c=band(e+.12); float s=acos(clamp(dot(n,normalize(vec3(sun.x*.62,.2,sun.z))),-1.,1.)); float w=fwidth(s); c=mix(sunC,c,smoothstep(.125-w,.125+w,s));
        float y=e+.13; float w2=fwidth(e)*1.2; c=mix(f0,c,smoothstep(-w2,w2,y-.05-rg(a,7.,2.)*.13)); c=mix(f1,c,smoothstep(-w2,w2,y-.02-rg(a,9.,31.)*.105)); c=mix(f2,c,smoothstep(-w2,w2,y+.005-rg(a,13.,77.)*.075)); c=mix(c,sky2,smoothstep(-.10,-.27,e)*.95); gl_FragColor=vec4(c,1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.s.add(this.sky),this.grass=new $e({uniforms:t,vertexShader:"attribute float sh; varying vec3 n,w; varying float s; void main(){ n=normal; s=sh; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying float s; uniform vec3 lit,mid,shade,sky2,sun; uniform float fogK; ${Td}
      void main(){ vec3 N=normalize(n); float dist=length(cameraPosition-w); float g=(vn(w.xz*vec2(.9,.9))-.5)*.14+(vn(w.xz*.17)-.5)*.24; float d=dot(N,sun)*mix(.42,1.,s)+g; float a=max(fwidth(d),.006); vec3 c=mix(shade,mid,smoothstep(.27-a,.27+a,d)); c=mix(c,lit,smoothstep(.47-a,.47+a,d)); float near=smoothstep(75.,6.,dist); c*=1.+(vn(w.xz*vec2(5.,5.))-.5)*.28*near;
        c=mix(c,sky2,smoothstep(190.,540.,dist)*.93*fogK); gl_FragColor=vec4(c,1.); }`}),this.dirt=new $e({uniforms:t,side:ke,vertexShader:"attribute vec2 sd; attribute float lv,kick,sh; varying vec2 p; varying vec3 n,w; varying float l,q,s; void main(){ p=sd; l=lv; q=kick; s=sh; n=normal; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec2 p; varying vec3 n,w; varying float l,q,s; uniform vec3 d0,d1,pale,ink,hot,sky2,lit,mid,shade,sun,c0,c1,c2; uniform float fogK,front,map,fin,sta; ${Td}
      void main(){ float at=abs(p.y); if(p.x>front) discard; vec3 N=normalize(n); float dist=length(cameraPosition-w), near=smoothstep(75.,6.,dist); float ed=${Ve.toFixed(1)}+.35+(vn(vec2(p.x*.35,p.y*.2))-.5)*1.5+(vn(w.xz*2.1)-.5)*.6; float ae=max(fwidth(at),.03);
        float r1=vn(vec2(p.y*2.1,p.x*.13)), r2=vn(vec2(p.y*6.,p.x*.45)); float d=dot(N,sun)*mix(.45,1.,s)+(vn(w.xz*.8)-.5)*.12, a=max(fwidth(d),.006);
        vec3 c=mix(d1,d0,smoothstep(.24-a,.24+a,d+.06)); c=mix(c,mix(d0,pale,.28),smoothstep(.62,.66,d+r1*.26)); c=mix(c,mix(d0,d1,.55),smoothstep(.60,.72,r1)*.55); c*=1.+(r2-.5)*.24*near; c=mix(c,mix(d1,pale,.5),step(.985,h2(floor(vec2(p.y*6.,p.x*3.5))))*near);
        vec3 g=mix(shade,mid,smoothstep(.27-a,.27+a,d)); g=mix(g,lit,smoothstep(.47-a,.47+a,d)); g*=1.+(vn(w.xz*5.)-.5)*.28*near; c=mix(c,d1,(1.-smoothstep(0.,.5,abs(at-ed)))*.5*near); c=mix(c,g,smoothstep(ed-ae,ed+ae,at)*(1.-map));
        if(q>.02&&at<${Ve.toFixed(1)}){ float al=fwidth(p.x*.8), pl=fract(p.x*.8); vec3 wd=mix(mix(d0,pale,.42),mix(d1,ink,.25),1.-smoothstep(.04,.04+al*1.5,pl)); float ch=step(.5,fract(p.x*.42-at*.34)); c=mix(wd,mix(pale,hot,ch),smoothstep(.74,.78,q)); }
        float ck=step(.5,fract(floor(p.x-fin)*.5+floor(p.y)*.5)); if(abs(p.x-fin-1.5)<1.5&&at<ed) c=mix(pale,ink,ck); if(abs(p.x-sta)<.35&&at<ed) c=pale;
        vec3 lc=l<.5?mix(pale,d0,.2):l<1.5?c0:l<2.5?c1:c2; c=mix(c,lc,map*.92); if(map>.5&&at>4.6) c=mix(c,ink,map);
        c=mix(c,sky2,smoothstep(190.,540.,dist)*.93*fogK); gl_FragColor=vec4(c,1.); }`}),this.bk=Array.from({length:6},()=>{let a=new Ir;return this.s.add(a.g),a});let e=this.m={};e.sha=new en({color:"#000",transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.blob=new ji(new ts(1,18),e.sha,6),this.blob.frustumCulled=!1,this.s.add(this.blob),e.track=new en({side:ke,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});{let o=new Se;o.setAttribute("position",new Xe(new Float32Array(780),3).setUsage(cc));let l=[];for(let c=0;c<129;c++)l.push(c*2,c*2+1,c*2+2,c*2+1,c*2+3,c*2+2);o.setIndex(l),this.tr=new Ie(o,e.track),this.tr.frustumCulled=!1,this.s.add(this.tr),this.tp=[]}let n=520;this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)};let s=new Se;s.setAttribute("position",new Xe(this.fx.p,3)),s.setAttribute("sz",new Xe(this.fx.z,1)),s.setAttribute("co",new Xe(this.fx.c,3)),this.fx.m=new $e({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(k*.042,sz*k/max(.8,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ if(length(gl_PointCoord-.5)>.5) discard; gl_FragColor=vec4(c,1.); }"}),this.pt=new cr(s,this.fx.m),this.pt.frustumCulled=!1,this.s.add(this.pt),e.air=new en({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.air=new ji(new fn(.035,.035,5),e.air,40),this.air.frustumCulled=!1;let r=di(5);this.ap=Array.from({length:40},()=>{let a=r()*6.28,o=3.4+r()*6;return[Math.cos(a)*o,Math.sin(a)*o*.8+1.2,r()*60]}),this.airG=new ln,this.airG.add(this.air),this.s.add(this.airG)}load(t,e,n){this.world&&(this.s.remove(this.world),this.world.traverse(k=>{k.geometry&&k.geometry.dispose(),k.dispose&&k.isInstancedMesh&&k.dispose()}));let s=this.world=new ln,r=this.props=new ln;this.s.add(s),s.add(r),this.M=t;let a=this.u,o=(k,j)=>a[k].value.copy(Fn(j)),l=this.d,c=di(t.seed+3);o("sky1",e.sky[0]),o("sky2",e.sky[1]),o("sunC",e.sun),e.far.forEach((k,j)=>o("f"+j,k));for(let k of["lit","mid","shade","hot","d0","d1","pale","ink"])o(k,e[k]),this.cl[k]=Fn(e[k]);a.fin.value=t.finish,a.sta.value=t.start+18,this.m.track.color.copy(Fn(e.d1)).multiplyScalar(.8),this.s.background=Fn(e.sky[1]),this.s.fog=new nr(Fn(e.sky[1]),190,520),this.looks=n,this.tint=n.map(k=>me[k.jer]),this.bk.forEach((k,j)=>{k.dress(n[j],e.ink),k.u.mud.value=0,k.u.mudC.value.copy(this.cl.d1).multiplyScalar(.72)});let{C:h,R:f,h:u,ox:p,oz:x}=t,_=new Float32Array(h*f*3),m=new Float32Array(h*f),d=On.x*-1/Re,v=On.z/Re;for(let k=0;k<f;k++)for(let j=0;j<h;j++){let ct=k*h+j,Ct=(u[k*h+Math.min(h-1,j+1)]-u[k*h+Math.max(0,j-1)])/(2*Re),Rt=(u[Math.min(f-1,k+1)*h+j]-u[Math.max(0,k-1)*h+j])/(2*Re),Bt=Math.hypot(Ct,1,Rt);_[ct*3]=Ct/Bt,_[ct*3+1]=1/Bt,_[ct*3+2]=-Rt/Bt;let Qt=1;for(let O=1;O<15;O++){let ce=O*4,Vt=Math.round(j+d*ce),te=Math.round(k+v*ce);if(Vt<0||te<0||Vt>=h||te>=f||(Qt=Math.min(Qt,Mt(.5+(u[ct]+.2+On.y*ce-u[te*h+Vt])/(.6+ce*.05),0,1)),Qt<=0))break}m[ct]=Qt}t.shade=(k,j)=>m[Mt(Math.round((j-x)/Re),0,f-1)*h+Mt(Math.round((k-p)/Re),0,h-1)];let A=40;for(let k=0;k<f-1;k+=A)for(let j=0;j<h-1;j+=A){let ct=Math.min(A,h-1-j),Ct=Math.min(A,f-1-k),Rt=ct+1,Bt=new Float32Array(Rt*(Ct+1)*3),Qt=new Float32Array(Bt.length),O=new Float32Array(Rt*(Ct+1)),ce=new Uint16Array(ct*Ct*6),Vt=0;for(let ot=0;ot<=Ct;ot++)for(let ee=0;ee<=ct;ee++){let wt=(k+ot)*h+j+ee,Pt=ot*Rt+ee;Bt[Pt*3]=-(p+(j+ee)*Re),Bt[Pt*3+1]=u[wt],Bt[Pt*3+2]=x+(k+ot)*Re,Qt[Pt*3]=_[wt*3],Qt[Pt*3+1]=_[wt*3+1],Qt[Pt*3+2]=_[wt*3+2],O[Pt]=m[wt],ot<Ct&&ee<ct&&(ce[Vt++]=Pt,ce[Vt++]=Pt+Rt,ce[Vt++]=Pt+1,ce[Vt++]=Pt+1,ce[Vt++]=Pt+Rt,ce[Vt++]=Pt+Rt+1)}let te=new Se;te.setAttribute("position",new Xe(Bt,3)),te.setAttribute("normal",new Xe(Qt,3)),te.setAttribute("sh",new Xe(O,1)),te.setIndex(new Xe(ce,1)),s.add(new Ie(te,this.grass))}this.grass.side=ke;let b=[-8.6,-7.2,-6.2,-5.2,-3.6,-1.8,0,1.8,3.6,5.2,6.2,7.2,8.6],R=b.length,T=1.5,g=Math.floor((t.len-2)/T),y=k=>{for(let j of t.corners)if(k>=j.a&&k<=j.b)return j.level+1;return 0},I=k=>{for(let j of t.jumps)if(k>j-15&&k<=j+.4)return(k-j+15)/15;return 0};this.rib=new ln,s.add(this.rib);for(let k=0;k<g;k+=60){let j=Math.min(g,k+60),ct=j-k+1,Ct=[],Rt=[],Bt=[],Qt=[],O=[],ce=[],Vt=[];for(let ee=0;ee<ct;ee++){let wt=(k+ee)*T,Pt=(t.top(wt+1,0)-t.top(wt-1,0))/2,C=t.head(wt),M=y(wt),H=I(wt);b.forEach((nt,Q)=>{let ut=Math.abs(nt)>7,pt=t.kap(wt),tt=Math.abs(pt)>.03&&nt*pt>0?Math.min(Math.abs(nt),1/Math.abs(pt)-1.5)*Math.sign(nt):nt,[et,mt]=t.at(wt,tt),It=t.top(wt,nt)-(Math.abs(nt)>8?1.7:ut?.25:0),D=Mt(t.top(wt,nt+.5)-t.top(wt,nt-.5),-.8,.8);Ct.push(-et,It,mt);let K=-Pt*Math.sin(C)-D*Math.cos(C),st=-Pt*Math.cos(C)+D*Math.sin(C),ht=Math.hypot(K,1,st);if(Rt.push(-K/ht,1/ht,st/ht),Bt.push(wt,nt),Qt.push(M),O.push(H),ce.push(t.shade(et,mt)),ee<ct-1&&Q<R-1){let gt=ee*R+Q;Vt.push(gt,gt+R,gt+1,gt+1,gt+R,gt+R+1)}})}let te=new Se,ot=(ee,wt,Pt)=>te.setAttribute(ee,new ae(wt,Pt));ot("position",Ct,3),ot("normal",Rt,3),ot("sd",Bt,2),ot("lv",Qt,1),ot("kick",O,1),ot("sh",ce,1),te.setIndex(Vt),this.rib.add(new Ie(te,this.dirt))}let E=(k,j,ct,Ct,Rt)=>{let Bt=new ji(k,j,Math.max(1,ct.length));return Bt.frustumCulled=!1,Bt.count=ct.length,ct.forEach((Qt,O)=>{l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.set(1,1,1),l.up.set(0,1,0),Ct(Qt,O),l.updateMatrix(),Bt.setMatrixAt(O,l.matrix),Rt&&Bt.setColorAt(O,Rt(Qt,O))}),r.add(Bt),Bt},N=(k,j,ct)=>{let[Ct,Rt]=t.at(k,j);return[-Ct,t.ground(k,j)+(ct||0),Rt]},B=k=>-t.head(k),w=k=>{let j=[];for(let[Ct,Rt,Bt]of[[.7,2.9,1.25],[2,4.1,.98],[3.2,5.4,.68]])for(let Qt=0;Qt<7;Qt++){let O=Qt/7*6.2832,ce=(Qt+1)/7*6.2832,Vt=(O+ce)/2;Math.sin(Vt)*On.x+Math.cos(Vt)*On.z>-.1===k&&j.push(Math.sin(O)*Bt,Ct,Math.cos(O)*Bt,Math.sin(ce)*Bt,Ct,Math.cos(ce)*Bt,0,Rt,0)}let ct=new Se;return ct.setAttribute("position",new ae(j,3)),ct},L=[];for(let k=0;k<3e4&&L.length<1150;k++){let j=p+8+c()*(t.W-16),ct=x+8+c()*(t.D-16),Ct=t.dist[Math.round((ct-x)/Re)*h+Math.round((j-p)/Re)];Ct<Ai+6||Ct>90&&c()<.55||Ct<24&&c()<.35||L.push([-j,t.grid(j,ct)-.2,ct,.9+c()*1.25,j])}let F=k=>{l.position.set(k[0],k[1],k[2]),l.scale.setScalar(k[3]),l.rotation.y=k[4]},V=k=>new en({color:Fn(k),side:ke});E(w(!1),V(e.tree),L,k=>{F(k),l.rotation.y=0}),E(w(!0),V(e.treeLit),L,k=>{F(k),l.rotation.y=0});let P=(k,j)=>gn((t.grid(k+1.5,j)-t.grid(k-1.5,j))/3,1,-(t.grid(k,j+1.5)-t.grid(k,j-1.5))/3).normalize();E(new ts(1,10),new en({color:Fn(e.shade),transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:ke}),L,k=>{let j=3.6*k[3],ct=Math.hypot(On.x,On.z),Ct=k[0]-On.x/ct*j,Rt=k[2]-On.z/ct*j,Bt=P(-Ct,Rt);l.position.set(Ct,t.grid(-Ct,Rt)+.14,Rt),l.up.set(0,0,1),l.lookAt(l.position.clone().add(Bt)),l.rotateZ(Math.atan2(-On.x,On.z)+Math.PI),l.scale.set(1.05*k[3],j*1.1,1)});let U=new Se;{let k=[];for(let j=0;j<5;j++){let ct=j*1.26,Ct=Math.cos(ct),Rt=Math.sin(ct),Bt=.55+.25*(j%3);k.push(-Rt*.09+Ct*.1,0,Ct*.09+Rt*.1,Rt*.09+Ct*.1,0,-Ct*.09+Rt*.1,Ct*.42,Bt,Rt*.42)}U.setAttribute("position",new ae(k,3))}let G=[];for(let k=0;k<2300;k++)G.push([4+c()*(t.len-10),(c()<.5?-1:1)*(Ve+1.3+Math.pow(c(),1.5)*9),c()]);let W=[this.cl.shade,this.cl.mid,this.cl.lit];E(U,new en({side:ke}),G,k=>{l.position.set(...N(k[0],k[1],-.05)),l.rotation.y=k[2]*6.28,l.scale.setScalar(.7+k[2]*1.1)},k=>W[k[2]<.4?0:k[2]<.65?1:2]);let it=[],lt=[],Lt=[];for(let k of t.corners){let j=-k.dir;if(k.level)for(let ct=k.a-8;ct<k.b+14;ct+=2.7)it.push([ct,j*(Ai+.7),k.level]);if(k.level){let ct=k.level===2?5:3;for(let Ct=0;Ct<ct;Ct++)lt.push([Zt(k.a+2,Math.min(k.b,k.apex+12),Ct/(ct-1)),j*(Ai+2.6),k.dir,k.level,k.a]);if(k.level===2)for(let[Ct,Rt]of[[60,3],[40,2],[20,1]])k.a-Ct>40&&Lt.push([k.a-Ct,j*(Ve+2.6),Rt])}}for(let k=6;k<t.start+40;k+=2.8)for(let j of[-1,1])it.push([k,j*(Ai-1),0]);E(new fn(1.1,.95,2.4),Bs("#fff"),it,k=>{l.position.set(...N(k[0],k[1],.4)),l.rotation.y=B(k[0])},(k,j)=>k[2]===2&&j%2?this.cl.hot:Fn("#e8c873"));let Z=new Se;{let k=[];for(let j of[-.75,.15]){let ct=[j,.62],Ct=[j+.36,.62],Rt=[j+.72,0],Bt=[j+.36,0],Qt=[j+.36,-.62],O=[j,-.62];for(let ce of[[ct,Ct,Rt],[ct,Rt,Bt],[Bt,Rt,Qt],[Bt,Qt,O]])for(let Vt of ce)k.push(Vt[0],Vt[1],.06)}Z.setAttribute("position",new ae(k,3))}let dt=k=>{let j=N(k[0],k[1],1.75),ct=t.at(k[4]-14,0);l.position.set(...j),l.up.set(0,1,0),l.lookAt(-ct[0],j[1],ct[1])};E(new fn(2.5,1.7,.08),new en,lt,dt,k=>k[3]===2?this.cl.hot:Fn("#ffcf3f")),E(Z,new en({side:ke}),lt,k=>{dt(k),k[2]<0&&(l.scale.x=-1)},k=>k[3]===2?this.cl.pale:this.cl.ink),E(new Tn(.07,.07,1.6),V(e.ink),lt,k=>{l.position.set(...N(k[0],k[1],.6))}),E(new fn(.9,1.5,.08),new en({color:this.cl.pale}),Lt,k=>{l.position.set(...N(k[0],k[1],1)),l.rotation.y=B(k[0])});let Et=[];for(let k of Lt)for(let j=0;j<k[2];j++)Et.push([k[0],k[1],j]);E(new fn(.86,.2,.12),new en({color:this.cl.hot}),Et,k=>{l.position.set(...N(k[0],k[1],.6+k[2]*.42)),l.rotation.y=B(k[0]),l.rotation.z=.35});let Ut=[];for(let k=30,j=0;k<t.len-20;k+=13,j++)if(Math.abs(t.kap(k))<.012)for(let ct of[-1,1])Ut.push([k,ct*(Ve+3.1),j&1,ct]);E(new Tn(.05,.05,2.6,5),V(e.ink),Ut,k=>{l.position.set(...N(k[0],k[1],1.2))});let vt=new Se;vt.setAttribute("position",new ae([0,.45,0,0,-.45,0,1.5,0,0],3)),this.fp=Ut.map(k=>[...N(k[0],k[1],2.05),B(k[0])+(k[3]>0?.5:2.6),k[0]]),this.flags=E(vt,new en({side:ke}),Ut,(k,j)=>{l.position.set(...this.fp[j].slice(0,3)),l.rotation.y=this.fp[j][3]},k=>k[2]?this.cl.hot:this.cl.pale);let Gt=[],we=(k,j,ct,Ct)=>{for(let Rt=0;Rt<Ct;Rt++)Gt.push([Mt(k+(c()-.5)*ct,3,t.len-5),j*(Ai+3+c()*4.5)])};for(let k of[-1,1])we(36,k,40,20),we(t.finish,k,44,24);for(let k of t.corners)k.level===2&&we(k.apex,-k.dir,Math.min(34,k.b-k.a+10),11);this.sp=Gt.map(k=>[...N(k[0],k[1]),c()*6.28,.85+c()*.3,k[0]]);let kt=[e.hot,e.pale,e.ink,"#3a7bd5","#f4c430","#8e44ad","#17a589"],ge=["#f2c09a","#c98a5e","#8a5534","#5f3a26"],ye=(k,j)=>{let ct=this.sp[j];l.position.set(ct[0],ct[1]+.62*ct[4],ct[2]),l.scale.setScalar(ct[4])};this.crowdB=E(new pr(.27,.75,3,8),Bs("#fff"),Gt,ye,()=>Fn(kt[Math.floor(c()*7)])),this.crowdH=E(new Mi(.21,9,7),Bs("#fff"),Gt,(k,j)=>{ye(k,j),l.position.y+=.86*this.sp[j][4]},()=>Fn(ge[Math.floor(c()*4)]));let jt=V(e.ink),Ne=V(e.hot),pe=V(e.pale);for(let[k,j]of[[t.finish+1.5,1],[t.start+18,0]]){let ct=new ln,Ct=t.at(k,0);ct.position.set(-Ct[0],t.top(k,0),Ct[1]),ct.rotation.y=B(k);for(let Rt of[-1,1]){let Bt=new Ie(new Tn(.3,.3,9.5),jt);Bt.position.set(Rt*8.6,3.9,0),ct.add(Bt)}for(let Rt=0;Rt<12;Rt++)for(let Bt=0;Bt<2;Bt++){let Qt=new Ie(new yi(1.45,1.2),j?Rt+Bt&1?jt:pe:Bt?pe:Ne);Qt.position.set((Rt-5.5)*1.43,6.9+Bt*1.2,0),ct.add(Qt)}r.add(ct)}this.tp=[],this.fx.l.fill(0),this.fx.z.fill(0),this.first=!0,this.bf=0,this.fov=0,this.hd=null}studio(t,e,n,s,r,a,o){if(this.size(),!this.w)return;if(!this.gs){let _=this.gs=new Es;this.gb=new Ir,_.add(this.gb.g);let m=this.gf=new Ie(new Tn(1.75,1.85,.16,44),Bs("#c98a55"));m.position.y=-.085,_.add(m),this.gt=new Ie(new Tn(2.05,2.25,.14,44),Bs("#8fb05a")),this.gt.position.y=-.17,_.add(this.gt);let d=new Ie(new ts(1,28),new en({color:"#000",transparent:!0,opacity:.22}));d.rotation.x=-Math.PI/2,d.scale.set(.55,1.25,1),d.position.y=.004,this.gs2=new ln,this.gs2.add(d),_.add(this.gs2),this.gc=new on(30,1,.1,50),this.gr={x:0,y:0,z:0,th:0,v:9,vy:0,lean:0,gas:.35,pedal:0,tumble:0,slide:0,air:!1,rot:null,done:""}}this.gl0!==t&&(this.gl0=t,this.gb.dress(t,"#1a1c26")),this.gs.background=Fn(o);let l=this.gr,c=Math.min(e,.04);l.pedal+=c*5,l.th=s,l.lean=Math.sin(n*7e-4)*.07,this.gs2.rotation.y=-s,this.gb.pose(l,c,n,gn(0,1,0),!this.gd),this.gd=!0;let h=this.gc,f=this.w/(this.h*a),u=this.gz=Zt(this.gz==null?r:this.gz,r,Math.min(1,e*6)),p=Zt(Math.max(6.9,5.3/Math.min(1.2,f)),3.1,u),x=Zt(1.12,1.95,u);h.position.set(0,x+Zt(.85,.2,u),p),h.lookAt(0,x,0),h.aspect=f,h.fov=30,h.setViewOffset(this.w,this.h*a,0,0,this.w,this.h),h.updateProjectionMatrix(),this.r.render(this.gs,h)}snap(t){this.gz=.86,this.size();let e=document.createElement("canvas"),n=Math.min(this.c.width,this.c.height*.72);return this.studio(t,.02,0,.5,.86,1,"#31406f"),e.width=e.height=220,e.getContext("2d").drawImage(this.c,(this.c.width-n)/2,(this.c.height-n)/2,n,n,0,0,220,220),e.toDataURL("image/jpeg",.86)}puff(t,e,n,s,r,a,o,l,c,h){let f=this.fx,u=f.i=(f.i+1)%f.n,p=c||this.cl.d0,x=.86+Math.random()*.24;f.p.set([t,e,n],u*3),f.v.set([s,r,a],u*3),f.l[u]=f.L[u]=l,f.b[u]=o,f.z[u]=o,f.g[u]=h??11,f.c.set([p.r*x,p.g*x,p.b*x],u*3)}burst(t,e,n){let s=-Math.sin(t.th)*t.v*.3,r=Math.cos(t.th)*t.v*.3;for(let a=0;a<e;a++){let o=Math.random()*6.28,l=Math.random();this.puff(-t.x,t.y+.2,t.z,s+Math.cos(o)*n*l,1.5+Math.random()*n*.7,r+Math.sin(o)*n*l,.16+Math.random()*.42,.4+Math.random()*.45,a&1?this.cl.d0:this.cl.d1,7)}}sparks(t){for(let e=0;e<24;e++){let n=Math.random()*6.28;this.puff(-t.x,t.y+.8,t.z,-Math.sin(t.th)*t.v*.9+Math.cos(n)*7,Math.sin(n)*7+2,Math.cos(t.th)*t.v*.9+Math.sin(n*2)*4,.09+Math.random()*.12,.25+Math.random()*.25,e&1?this.cl.pale:this.cl.hot,14)}}normal(t){let e=this.M,n=e.head(t.s),s=(e.ground(t.s+.9,t.d)-e.ground(t.s-.9,t.d))/1.8,r=Mt(e.ground(t.s,t.d+.5)-e.ground(t.s,t.d-.5),-1,1),a=-s*Math.sin(n)-r*Math.cos(n),o=-s*Math.cos(n)+r*Math.sin(n);return gn(-a,1,o).normalize()}frame(t,e,n,s,r){this.size();let a=this.M;if(!a||!this.w)return;let o=t.me,l=this.u,c=this.d,h=s!=="map",f=this.fx,u=this.w<this.h;l.tm.value=n*.001;let p=s==="map"?1:s==="dive"?1-Le(0,.45,r):0;l.map.value=p,l.fogK.value=1-p,this.s.fog.near=190+p*5e3,this.s.fog.far=520+p*6e3,this.props.visible=p<.6,this.sky.visible=p<.9,t.riders.forEach((w,L)=>{let F=this.bk[L],V=(w.x*-1-this.cam.position.x)*-Math.sin(o.th)+(w.z-this.cam.position.z)*Math.cos(o.th),P=h&&Math.abs(w.s-o.s)<330&&(!L||s!=="ride"||V>3);F.g.visible=P;{let it=1;if(L&&s==="ride"){let lt=Z=>(-Z.x-this.cam.position.x)*Math.cos(o.th)+(Z.z-this.cam.position.z)*Math.sin(o.th),Lt=(-o.x-this.cam.position.x)*-Math.sin(o.th)+(o.z-this.cam.position.z)*Math.cos(o.th);it=Le(3.2,4.8,V),V<Lt-.6&&(it=Math.min(it,.22+.78*Le(.9,1.7,Math.abs(lt(w)/Math.max(1,V)-lt(o)/Math.max(1,Lt))*Lt)))}F.fd=F.fd==null||this.first?it:Zt(F.fd,it,Math.min(1,e*9)),F.u.fade.value=F.fd}let U=this.normal(w),G=a.ground(w.s,w.d);P&&(F.pose(w,e,n,w.air?null:U,this.first),F.b.visible=Math.abs(w.s-o.s)<60,F.u.mud.value=Mt(w.s/a.len,0,1)*.62+(w.crashes?.16:0));let W=w.y-G;if(c.position.set(-w.x,G+.07,w.z).addScaledVector(U,.05),c.up.set(0,1,0),c.lookAt(c.position.x+U.x,c.position.y+U.y,c.position.z+U.z),c.scale.set(1,1,1).multiplyScalar(P?Mt(.95-W*.03,.4,.95):1e-4),c.updateMatrix(),this.blob.setMatrixAt(L,c.matrix),P&&s==="ride"&&Math.abs(w.s-o.s)<80&&!w.air&&w.v>7){w.du=(w.du||0)+e*(L?13:28)*(w.v/26)*(1+.8*Math.abs(w.lean)+3.2*w.slide+(w.gas<-.3?1.6:0));let it=-Math.sin(w.th),lt=Math.cos(w.th);for(;w.du>1;){w.du--;let Lt=w.dirt?Math.random()<.7?this.cl.d0:this.cl.d1:Math.random()<.6?this.cl.mid:this.cl.d1,Z=-w.lean*5*Math.random();this.puff(-w.x-it*.9+(Math.random()-.5)*.5,G+.12,w.z-lt*.9,it*w.v*.45+lt*-Z+(Math.random()-.5)*2.2,1+Math.random()*2.8,lt*w.v*.45+it*Z+(Math.random()-.5)*2.2,.14+Math.random()*.36,.3+Math.random()*.4,Lt,4)}}}),this.blob.instanceMatrix.needsUpdate=!0,this.blob.visible=h;for(let w=0;w<f.n;w++)if(f.l[w]>0){f.l[w]-=e,f.v[w*3+1]-=f.g[w]*e;for(let L=0;L<3;L++)f.p[w*3+L]+=f.v[w*3+L]*e;f.z[w]=f.l[w]<=0?0:f.b[w]*Math.min(1,f.l[w]/f.L[w]*1.8)}let x=this.pt.geometry.attributes;if(x.position.needsUpdate=x.sz.needsUpdate=x.co.needsUpdate=!0,f.m.uniforms.k.value=this.h*this.pr*.6,s==="ride"){let w=this.tp[0];(!w||Math.abs(w.s-o.s)>.7)&&(this.tp.unshift({s:o.s,d:o.d,w:.06+o.slide*.13+(o.gas<-.3?.05:0),on:!o.air&&o.tumble<=0}),this.tp.length>130&&this.tp.pop())}{let w=this.tr.geometry.attributes.position,L=(V,P)=>{let U=a.at(V.s,V.d+P);return[-U[0],a.ground(V.s,V.d)+.05,U[1]]},F=[0,-99,0];for(let V=0;V<130;V++){let P=this.tp[V];if(P&&P.on){let U=P.p||(P.p=[L(P,P.w),L(P,-P.w)]);F=U[0],w.setXYZ(V*2,...U[0]),w.setXYZ(V*2+1,...U[1])}else{let U=this.tp[V+1],G=U&&U.on?(U.p||(U.p=[L(U,U.w),L(U,-U.w)]))[0]:F;w.setXYZ(V*2,...G),w.setXYZ(V*2+1,...G)}}w.needsUpdate=!0,this.tr.visible=s==="ride"}if(this.props.visible){let w=n*.001;c.up.set(0,1,0),this.fp.forEach((L,F)=>{Math.abs(L[4]-o.s)>150||(c.position.set(L[0],L[1],L[2]),c.rotation.set(0,L[3]+Math.sin(w*7+F)*.35,Math.sin(w*9+F*2)*.09),c.scale.setScalar(1),c.updateMatrix(),this.flags.setMatrixAt(F,c.matrix))}),this.flags.instanceMatrix.needsUpdate=!0,this.sp.forEach((L,F)=>{let V=Math.abs(L[5]-o.s);if(V>150)return;let P=V<60?Math.abs(Math.sin(w*8+L[3]))*.45:Math.abs(Math.sin(w*3+L[3]))*.08;c.position.set(L[0],L[1]+.62*L[4]+P,L[2]),c.rotation.set(0,0,Math.sin(w*6+L[3])*.08),c.scale.setScalar(L[4]),c.updateMatrix(),this.crowdB.setMatrixAt(F,c.matrix),c.position.y+=.86*L[4],c.updateMatrix(),this.crowdH.setMatrixAt(F,c.matrix)}),this.crowdB.instanceMatrix.needsUpdate=this.crowdH.instanceMatrix.needsUpdate=!0}let _=gn(0,0,0),m=gn(0,0,0),d=62;this.bf+=(Math.max(o.boost>0?1:0,o.draft*.5)-this.bf)*Math.min(1,e*5);let v=a.head(o.s)+o.a*.45;this.hd=this.hd==null||this.first?v:Zt(this.hd,v,1-Math.exp(-e*8));let A=()=>{let w=(u?6.1:5.6)+o.v*.022+this.bf*.7,L=-Math.sin(this.hd),F=Math.cos(this.hd),V=a.ground(o.s,o.d),P=Zt(V,o.y,.75);_.set(-o.x-L*w,P+2.95,o.z-F*w);let U=9+o.v*.22,G=a.at(Math.min(a.len-5,o.s+U),o.d*.5),W=.62/(1+Math.pow(Math.abs(wd(a.head(Math.min(a.len-5,o.s+U))-this.hd))*1.5,2));m.set(Zt(-o.x+L*10,-G[0],W),P+.9+Mt(a.top(Math.min(a.len-5,o.s+14),0)-V+2.4,-4,4)*.35,Zt(o.z+F*10,G[1],W)),_.y=Math.max(_.y,a.grid(Mt(-_.x,a.ox,a.ox+a.W),Mt(_.z,a.oz,a.oz+a.D))+1.3),d=(u?65:55)+Mt(o.v-14,0,28)*.5+this.bf*6},b=-(a.x0+a.x1)/2,R=(a.z0+a.z1)/2,T=a.elev(a.len/2),g=a.z1-a.z0+90,y=a.x1-a.x0+80,I=Math.tan(30*Math.PI/180),E=u?Math.max(g/2/I/.7,y/2/I/(this.w/this.h)):Math.max(g/2/I/(this.w/this.h),y/2/I);if(s==="map"){let w=Zt(1,.94,r);_.set(b,T+E*w,R+(u?E*.115:0)),m.set(b,T,R+(u?E*.085:0)),d=60,this.cam.up.set(0,0,u?-1:1),u||this.cam.up.set(1,0,0)}else if(s==="dive"){A();let w=Le(0,1,r),L=Math.pow(w,.8),F=gn(b,T+E*.94,R+(u?E*.115:0)),V=gn(b,T,R+(u?E*.085:0)),P=_.y;_.lerpVectors(F,_,L),_.y=Zt(F.y,P,1-Math.pow(1-w,2.2)),m.lerpVectors(V,m,Le(0,.55,r)),d=Zt(60,d,w);let U=u?gn(0,0,-1):gn(1,0,0);this.cam.up.copy(U.lerp(gn(0,1,0),Le(.05,.6,r)).normalize())}else A(),this.cam.up.set(0,1,0);if(s==="ride"&&!this.first){let w=1-Math.exp(-e*14);this.cp.lerp(_,w),this.ct.lerp(m,1-Math.exp(-e*11))}else this.cp.copy(_),this.ct.copy(m);if(s==="ride"&&this.cp.distanceTo(_)>4&&this.cp.lerp(_,.5),s==="ride"){let w=-o.x-this.cp.x,L=o.z-this.cp.z,F=this.ct.x-this.cp.x,V=this.ct.z-this.cp.z,P=wd(Math.atan2(F,V)-Math.atan2(w,L)),U=u?.17:.35;if(Math.abs(P)>U){let G=Math.sign(P)*U-P,W=Math.cos(G),it=Math.sin(G);this.ct.x=this.cp.x+F*W+V*it,this.ct.z=this.cp.z-F*it+V*W}}this.shake=Math.max(0,this.shake-e*2.6);let N=this.shake*this.shake*.5+(s==="ride"&&!o.air?Mt((o.v-24)/20,0,1)*.03*(o.dirt?1:3)+o.slide*.05:0);this.cam.position.copy(this.cp).add(gn((Math.random()-.5)*N,(Math.random()-.5)*N,0)),this.cam.lookAt(this.ct),this.fov=s!=="ride"?d:Zt(this.fov||d,d,Math.min(1,e*5)),this.cam.fov=this.fov,this.cam.updateProjectionMatrix(),s==="ride"&&this.cam.rotateZ(-o.lean*.13),this.sky.position.copy(this.cam.position),this.first=!1;let B=s==="ride"?Mt((o.v-27)/12,0,1)*.3+this.bf*.35:0;this.m.air.opacity=B,this.airG.visible=B>.02,this.airG.visible&&(this.airG.position.set(this.cam.position.x,this.cam.position.y-1.6,this.cam.position.z),this.airG.rotation.set(0,-this.hd,0),this.ap.forEach((w,L)=>{w[2]-=e*(o.v*1.7+30),w[2]<-6&&(w[2]+=62),c.position.set(w[0],w[1]-w[2]*.12,w[2]),c.rotation.set(.12,0,0),c.scale.set(1,1,.5+o.v/34),c.updateMatrix(),this.air.setMatrixAt(L,c.matrix)}),this.air.instanceMatrix.needsUpdate=!0),this.r.render(this.s,this.cam),e>.024?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}};var Lr=window.Native||null,Ad=180/Math.PI,Kt={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,p0:null,fwd:0,sum:0,n:0,roll:0,pitch:0,live:!1,touch:{steer:0,gas:.45,id:null},has:()=>!!(Lr&&Lr.hasTilt&&Lr.hasTilt()),on(i){this.has()&&Lr.tiltOn(!!i),this.live=!1},useTilt(){return this.mode==="tilt"&&this.has()},read(i){if(!this.useTilt()){let u=this.touch,p=Math.min(1,i*14);this.steer=Zt(this.steer,u.steer,p),this.gas=Zt(this.gas,u.gas,p);return}let t=Lr.tilt();if(!t)return;let[e,n,s]=t.split(",").map(Number),r=Math.hypot(e,n,s);if(!(r>4))return;this.roll=Math.asin(Mt(-e/r,-1,1))*Ad,this.pitch=Math.atan2(s,n)*Ad,this.live=!0,this.p0==null&&(this.p0=this.pitch);let a=[32,24,17][this.sens],o=u=>(u+540)%360-180,l=(u,p)=>Math.sign(u)*Math.max(0,Math.abs(u)-p),c=Mt(l(this.roll,1.5)/a,-1,1),h=l(o(this.pitch-this.p0)*(this.flip?-1:1),2),f=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(c)*Math.pow(Math.abs(c),1.18),this.gas=Mt(h/(h>0?f:[15,12,9][this.sens]),-1,1)},settle(i){if(i&&(this.sum=this.n=0),this.useTilt()&&this.live){this.n||(this.ref=this.pitch);let t=(this.pitch-this.ref+540)%360-180;this.sum+=t,this.n++,this.p0=this.ref+this.sum/this.n}},centre(){this.useTilt()&&(this.p0=this.pitch)}};var ft=i=>document.querySelector(i),xn=window.Native||null,Gi=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Lx=i=>Math.round(i).toLocaleString("en-GB"),ui=["","1st","2nd","3rd","4th","5th","6th"],ki=(i,t)=>{try{let e=xn?xn.load(i):localStorage.getItem("hh_"+i);return e?JSON.parse(e):t}catch{return t}},In=(i,t)=>{try{let e=t==null?"":JSON.stringify(t);xn?xn.save(i,e):localStorage.setItem("hh_"+i,e)}catch{}},Y={best:ki("times",{}),own:ki("own",[]),mute:ki("mute",!1),lg:Object.assign({open:0,s:{}},ki("league",{})),set:Object.assign({mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0},ki("set",{})),look:Object.assign({},gd,ki("look",{})),face:ki("face",null),seen:ki("seen3",0),mode:"",M:null,r:null},Pn=i=>{xn&&xn.haptic(i)},$c=()=>{Kt.mode=Y.set.mode,Kt.sens=Y.set.sens,Kt.flip=Y.set.flip,Kt.fwd=Y.set.fwd};$c();var Ed=["Mount Scribble","Wobble Ridge","Squiggle Peak","Mount Kerfuffle","Zigzag Pass","Biro Bluff","Mount Rumpus","Wallop Hill","Mount Smudge","Wonky Alp"],zc=new Map,Ur=i=>(zc.has(i.id)||zc.set(i.id,i.prof?il(i.prof):nl(i.seed,i.diff,i.len)),zc.get(i.id)),Gc=new Map,Zo=i=>(Gc.has(i.id)||Gc.set(i.id,i.prof||gh(Ur(i))),Gc.get(i.id)),Id=i=>as(i)||Y.own.find(t=>t.id===i),Zc=i=>i.seed||[...i.id].reduce((t,e)=>t*31+e.charCodeAt(0)|0,7),Nr=i=>i>=60?Math.floor(i/60)+":"+(i%60).toFixed(1).padStart(4,"0"):i.toFixed(1)+" s";var ks=i=>Y.lg.s[i]||(Y.lg.s[i]={round:0,pts:{},res:[],best:0}),Ld=()=>In("league",Y.lg);function Jc(i){let t=ks(i);return["You",...mn[i].riders].map((n,s)=>({name:n,me:!s,p:t.pts[n]||0,w:(t.wins||{})[n]||0,i:s})).sort((n,s)=>s.p-n.p||s.w-n.w||s.me-n.me||n.i-s.i)}var Dd=(i,t)=>`<ol class="table">${i.map(e=>`<li class="${e.me?"me":""}">${e.c?`<i style="background:${e.c}"></i>`:""}<b>${Gi(e.name)}</b>${t(e)}</li>`).join("")}</ol>`;function Nd(i,t,e,n){let s=Math.min(devicePixelRatio||1,2),r=e*1.42;i.width=Math.round(e*s),i.height=Math.round(r*s);let a=i.getContext("2d");a.scale(s,s),Hs(a,e,r,Object.assign({pal:zn[t.pal],S:{prof:Zo(t)},seed:Math.abs(Zc(t)),name:t.name},n))}var Wc=[];function Ud(){let i=Wc.shift();i&&i[0].isConnected&&Nd(i[0],i[1],220),Wc.length&&setTimeout(Ud,12)}var zs=i=>{document.body.className=i};function Ti(){Y.mode="home",le.hush(),Kt.on(!1),zs("home");let i=ft("#home"),t=(a,o)=>{let l=Y.best[a.id];return`<button class="card" data-p="${a.id}" ${o?'data-locked="1"':""}><canvas></canvas><span class="cap">${o?"":l?`${ui[l.p]}, ${Nr(l.t)}`:"Not raced yet"}</span></button>`},e=Math.min(Y.lg.open,4),n=ks(e),s=mn[e],r=n.round>=4;i.innerHTML=`<header><h1>Doodlehorn</h1><button class="snd" id="gear">Settings</button></header>
  <button class="hero" id="lgo"><canvas id="hero"></canvas><span><b>${s.name}</b>${r?"Season finished. See the table":`Round ${n.round+1} of 4: ${Gi(s.rounds[n.round].name)}`}</span></button>
  <button class="hero small" id="draw"><canvas id="hero2"></canvas><span><b>Draw your own track</b>Your line becomes the course</span></button>
  <button class="mine" id="ride"><img id="face" alt=""><span><b>${Gi(Y.look.name||"Your rider")} ${Y.look.num}</b>Change your rider and bike</span></button>
  <h2>Leagues</h2><div class="lgs">${mn.map((a,o)=>{let l=ks(o),c=o>Y.lg.open;return`<button class="lg" data-l="${o}" ${c?'data-locked="1"':""}><b>${a.name}</b><span>${c?`Finish in the top 3 of the ${mn[o-1].name}`:l.best?`Best season: ${ui[l.best]}`:a.blurb}</span></button>`}).join("")}</div>
  ${Y.own.length?`<h2>Your tracks</h2><div class="grid">${Y.own.map(a=>t(a)).join("")}</div>`:""}
  <h2>Single race</h2><div class="grid">${mn.map((a,o)=>o<=Y.lg.open?a.rounds.map((l,c)=>t(as(Gr(o,c)))).join(""):"").join("")}</div>`;{let a=JSON.stringify(Y.look),o=()=>{Y.mode==="home"&&ft("#face")&&(ft("#face").src=Y.face.u)};Y.face&&Y.face.k===a?o():setTimeout(()=>{Y.mode==="home"&&(jc(),Y.face={k:a,u:be.snap(Y.look)},In("face",Y.face),o())},350)}Wc=[...i.querySelectorAll(".card")].map(a=>[a.querySelector("canvas"),Id(a.dataset.p)]),Ud();for(let[a,o]of[["#hero",as(Gr(e,Math.min(3,n.round)))],["#hero2",{pal:7,prof:Array.from({length:Be},(l,c)=>.14+.7*Math.exp(-(((c/Be-.3)/.09)**2))+.45*Math.exp(-(((c/Be-.66)/.08)**2))),id:"h2"}]]){let l=ft(a),c=l.clientWidth||360,h=l.clientHeight||190,f=Math.min(devicePixelRatio||1,2);l.width=c*f,l.height=h*f;let u=l.getContext("2d");u.scale(f,f),Hs(u,c,h,{pal:zn[o.pal],S:{prof:Zo(o)},seed:4,sunY:.3,skier:!1})}}function Vi(i,t){Y.mode="league",Y.l=i,zs("page");let e=mn[i],n=ks(i),s=Jc(i),r=n.round>=4;ft("#page").innerHTML=`<div class="wrap"><div class="res">${t||""}<h1>${e.name}</h1><p class="score">${r?"Season finished":n.round?`After ${n.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${i<4?"move up":"take a medal"}.`}</p></div>
  <div class="full">${Dd(s,a=>`<span>${a.p} pts</span>`)}</div>
  <ul class="rounds">${e.rounds.map((a,o)=>`<li class="${o===n.round?"now":""}"><b>${Gi(a.name)}</b><span>${n.res[o]?ui[n.res[o]]:o===n.round?"Next":""}</span></li>`).join("")}</ul>
  <div class="info">${r?`${i<4&&Y.lg.open>i?`<button class="btn" id="up">Go to the ${mn[i+1].name}</button>`:""}<button class="btn ${i<4&&Y.lg.open>i?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${n.round+1}</button>`}<div class="links"><button id="hm">Home</button></div></div></div>`,ft("#page").scrollTop=0,ft("#go")&&(ft("#go").onclick=()=>Fr(as(Gr(i,n.round)),{league:i})),ft("#re")&&(ft("#re").onclick=()=>{Y.lg.s[i]={round:0,pts:{},res:[],best:n.best},Ld(),Vi(i)}),ft("#up")&&(ft("#up").onclick=()=>Vi(i+1)),ft("#hm").onclick=Ti}function Jo(i,t){Y.mode="page",Y.p=i,zs("page");let e=Y.best[i.id],n=!!i.prof,s=Vs(Ur(i)).corners.reduce((a,o)=>(a[o.level]++,a),[0,0,0]);ft("#page").innerHTML=`<div class="wrap">${t?`<div class="res"><h1>${t.pos===1?"You won!":ui[t.pos]+" place"}</h1><p class="score">${Nr(t.time)}${t.record?", your fastest yet":""}</p></div><div class="side"><canvas id="big" class="${t.pos<4?"stamp":""}"></canvas>${Dd(t.table,a=>`<span>${a.t}</span>`)}</div>`:'<canvas id="big"></canvas>'}
  <div class="info">${t&&t.league!=null?"":Kc(s)}${e&&!t?`<p class="score">Best: ${ui[e.p]} in ${Nr(e.t)}</p>`:""}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t?"Race again":"Race it"}</button>`}<button class="btn alt" id="sh">Share the poster</button>
  <div class="links">${n?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div></div>`,ft("#page").scrollTop=0;let r=e?`${ui[e.p]} place   ${Nr(e.t)}`:`${Lx(Ur(i).length*3)} m, ${s[0]+s[1]+s[2]} corners`;Nd(ft("#big"),i,340,{foot:r}),ft("#tb")&&(ft("#tb").onclick=()=>Vi(t.league,t.news)),ft("#go")&&(ft("#go").onclick=()=>Fr(i,{quick:!!t})),ft("#hm").onclick=Ti,ft("#sh").onclick=()=>{let a=document.createElement("canvas");a.width=1080,a.height=1534,Hs(a.getContext("2d"),1080,1534,{pal:zn[i.pal],S:{prof:Zo(i)},seed:Math.abs(Zc(i)),name:i.name,foot:r});let o=a.toDataURL("image/png");if(xn)xn.shareFile("Doodlehorn "+i.name.replace(/[^\w ]/g,"")+".png","image/png",o.split(",")[1]);else{let l=document.createElement("a");l.href=o,l.download="Doodlehorn.png",l.click()}},n&&(ft("#rn").onclick=()=>Rd("Name your track",i.name,a=>{i.name=a,In("own",Y.own),Jo(i,t)}),ft("#dl").onclick=()=>Rd("Delete "+i.name+"?",null,()=>{Y.own=Y.own.filter(a=>a!==i),In("own",Y.own),delete Y.best[i.id],In("times",Y.best),Ti()}))}var Kc=i=>`<p class="cor"><i class="g"></i>${i[0]} flat out<i class="a"></i>${i[1]} ease off<i class="r"></i>${i[2]} brake</p>`,qe=ft("#ask");function Rd(i,t,e){qe.innerHTML=`<form method="dialog"><h2>${Gi(i)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${Gi(t)}" aria-label="Name" autocomplete="off">`:"<p>The drawing and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no">Cancel</button></form>`,qe.showModal(),t!=null&&ft("#nm").select(),ft("#ok").onclick=()=>{let n=t!=null?ft("#nm").value.trim():1;qe.close(),n&&e(n)},ft("#no").onclick=()=>qe.close()}function $o(){let i=Y.set,t=(e,n)=>`<div class="seg">${n.map(([s,r])=>`<button type="button" data-k="${e}" data-v='${JSON.stringify(s)}' aria-pressed="${i[e]===s}">${r}</button>`).join("")}</div>`;qe.innerHTML=`<form method="dialog"><h2>Settings</h2><p class="lb">Controls</p>${t("mode",[["tilt","Tilt"],["touch","Touch"]])}${Kt.has()?"":'<p class="nt">This phone has no motion sensor, so touch is used.</p>'}<p class="lb">Tilt sensitivity</p>${t("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}${Kt.has()?'<button type="button" class="btn alt" id="tn">Set up tilt again</button>':""}<p class="lb">Steering help</p>${t("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button type="button" data-m="0" aria-pressed="${!Y.mute}">On</button><button type="button" data-m="1" aria-pressed="${Y.mute}">Off</button></div><button class="btn" id="ok">Done</button></form>`,qe.open||qe.showModal(),ft("#tn")&&(ft("#tn").onclick=()=>Qc(()=>$o())),qe.querySelectorAll(".seg button").forEach(e=>e.onclick=()=>{e.dataset.m?(Y.mute=e.dataset.m==="1",le.mute(Y.mute),In("mute",Y.mute)):(i[e.dataset.k]=JSON.parse(e.dataset.v),e.dataset.k==="sens"&&(i.fwd=0),In("set",i),$c()),$o()})}var jc=()=>be||(be=new Xo(ft("#gl"))),Qe={tab:"Rider",yaw:.5,to:.5,zoom:0},Cd={Rider:[.55,.8],Helmet:[.75,1],Kit:[2.5,.3],Bike:[1.25,0],Name:[2.95,.62]},Dx={Rider:[["Rider","body",["Man","Woman"]],["Skin","skin",Us],["Hair","hair",md],["Hair colour","hairC",Pr]],Helmet:[["Style","helmet",pd],["Colour","hel",me],["Stripes","hel2",me]],Kit:[["Jersey pattern","pat",fd],["Jersey","jer",me],["Second colour","jer2",me],["Bottoms","legs",["Trousers","Shorts"]],["Bottoms colour","leg",me],["Gloves and shoes","glove",me]],Bike:[["Frame","frame",me],["Forks and wheels","trim",me]]},Nx=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],Ux=["Black","Dark brown","Light brown","Blonde","Ginger","Grey","Pink","Blue"];function Fd(){Y.mode="gar",zs("gar"),jc(),ft("#gar").innerHTML='<div id="turn"></div><button class="back" id="gb">Done</button><button class="back paint" id="gr">Surprise me</button><div class="bench"><div class="tabs" role="tablist"></div><div class="opts"></div></div>',ft("#gb").onclick=Ti,ft("#gr").onclick=()=>{qo(Nc(Math.random,{name:Y.look.name,num:Y.look.num,body:Y.look.body,skin:Y.look.skin})),le.init(),le.tick(1),Xc()};let i=ft("#turn"),t=null;i.onpointerdown=e=>{t=e.clientX;try{i.setPointerCapture(e.pointerId)}catch{}},i.onpointermove=e=>{t!=null&&(Qe.to+=(e.clientX-t)*.012,Qe.yaw=Qe.to,t=e.clientX)},i.onpointerup=i.onpointercancel=()=>{t=null},Qe.tab="Rider",Qe.yaw=-.6,Xc(!0)}var qo=i=>{Y.look=i,In("look",i)};function Xc(i){let t=Y.look,e=ft(".opts"),n=e.scrollTop;if(i){let[r,a]=Cd[Qe.tab];Qe.to=r+Math.round((Qe.yaw-r)/6.2832)*6.2832,Qe.zoom=a}ft(".tabs").innerHTML=Object.keys(Cd).map(r=>`<button role="tab" aria-selected="${r===Qe.tab}" data-t="${r}">${r}</button>`).join(""),e.innerHTML=Qe.tab==="Name"?`<p class="lb">Name on your back</p><input id="gn" maxlength="10" value="${Gi(t.name)}" aria-label="Name on your back" autocomplete="off" autocapitalize="characters"><p class="lb">Race number</p><div class="num"><button data-n="-1" aria-label="Lower">\u2212</button><input id="gm" inputmode="numeric" maxlength="2" value="${t.num}" aria-label="Race number"><button data-n="1" aria-label="Higher">+</button></div>`:Dx[Qe.tab].map(([r,a,o])=>`<p class="lb">${r}</p><div class="${o[0][0]==="#"?"sw":"chips"}">${o.map((l,c)=>l[0]==="#"?`<button data-k="${a}" data-i="${c}" aria-pressed="${t[a]===c}" aria-label="${o===me?Nx[c]:o===Pr?Ux[c]:"Skin tone "+(c+1)}"><i style="background:${l}"></i></button>`:`<button data-k="${a}" data-i="${c}" aria-pressed="${t[a]===c}">${l}</button>`).join("")}</div>`).join(""),e.scrollTop=i?0:n,ft(".tabs").onclick=r=>{let a=r.target.closest("button");a&&(Qe.tab=a.dataset.t,Xc(!0))},e.onclick=r=>{let a=r.target.closest("button");if(a&&(a.dataset.k&&(qo(Object.assign({},Y.look,{[a.dataset.k]:+a.dataset.i})),Pn(0),e.querySelectorAll(`[data-k="${a.dataset.k}"]`).forEach(o=>o.setAttribute("aria-pressed",o===a))),a.dataset.n)){let o=(Y.look.num+ +a.dataset.n)%100||(a.dataset.n>0?1:99);s(o),ft("#gm").value=o}};let s=r=>qo(Object.assign({},Y.look,{num:r}));ft("#gn")&&(ft("#gn").oninput=r=>qo(Object.assign({},Y.look,{name:r.target.value.toUpperCase().trim()})),ft("#gm").oninput=r=>{let a=parseInt(r.target.value.replace(/\D/g,""),10);a>0&&s(a)},ft("#gm").onblur=r=>{r.target.value=Y.look.num})}var Yt={prof:null},Vc=i=>.12+.62*Math.exp(-Math.pow((i-.36)/.1,2))+.42*Math.exp(-Math.pow((i-.68)/.09,2));function Fx(){Y.mode="draw",zs("rec"),Yt.prof=new Float32Array(Be),Yt.any=!1,Yt.dirty=!0,Yt.cs=[],Yt.t0=performance.now(),Yt.pal=Yt.pal==null?Math.floor(Math.random()*zn.length):(Yt.pal+1)%zn.length,ft("#rec").innerHTML='<canvas id="live"></canvas><button class="back" id="rb">Back</button><button class="back paint" id="pal">Change colours</button><div class="deck"><p id="rt"></p><button class="btn" id="up" disabled>Race it</button><button class="btn alt" id="cl" disabled>Start again</button></div>',Pd(),Hc(),ft("#rb").onclick=Ti,ft("#pal").onclick=()=>{Yt.pal=(Yt.pal+1)%zn.length,Pd(),Yt.dirty=!0},ft("#cl").onclick=()=>{Yt.prof.fill(0),Yt.any=!1,Yt.dirty=!0,Yt.cs=[],Yt.t0=performance.now(),Hc()},ft("#up").onclick=zx;let i=ft("#live"),t=null,e=-1,n=a=>{let o=i.getBoundingClientRect(),l=(a.clientX-o.left)/o.width,c=(a.clientY-o.top)/o.height;return[Mt(l,0,1)*(Be-1),Mt((.79-c)/.56,0,1)]},s=(a,o)=>{let l=Math.max(1,Math.ceil(Math.abs(o[0]-a[0])));for(let c=0;c<=l;c++)Yt.prof[Mt(Math.round(a[0]+(o[0]-a[0])*c/l),0,Be-1)]=a[1]+(o[1]-a[1])*c/l},r=a=>{let o=al(a[1]),l=performance.now();a[1]<.035||o===e&&l-Yt.st<260||l-(Yt.st||0)<55||(e=o,Yt.st=l,le.c&&(le.tone(o,le.c.currentTime,.5,.16,"sine",1),le.tone(o*2,le.c.currentTime,.2,.05,"triangle")),Pn(0))};i.onpointerdown=a=>{le.init();try{i.setPointerCapture(a.pointerId)}catch{}t=n(a),Yt.any=!0,Yt.cs=[],s(t,t),Yt.dirty=!0,r(t)},i.onpointermove=a=>{if(!t)return;let o=a.getCoalescedEvents?a.getCoalescedEvents():[];for(let l of o.length?o:[a]){let c=n(l);s(t,c),t=c}Yt.dirty=!0,r(t)},i.onpointerup=i.onpointercancel=()=>{if(t=null,e=-1,Yt.any){let a=Vs(il(qc(Yt.prof))),o=qc(Yt.prof);Yt.prof.reduce((l,c)=>l+(c>.03?1:0),0)>Be*.6&&Yt.prof.set(o),Yt.cs=a.corners.map(l=>[a.pz[Math.round(l.apex/3)]/1250,l.level])}Yt.dirty=!0,Hc()}}var Pd=()=>{let i=zn[Yt.pal],t=ft("#rec").style;t.setProperty("--ink",i.ink),t.setProperty("--hot",i.hot),t.setProperty("--lit",i.pale);let e=parseInt(i.hot.slice(1),16),n=(e>>16)*.3+(e>>8&255)*.59+(e&255)*.11;t.setProperty("--bt",n>150?i.ink:"#fff")};function Hc(){let i=Yt.prof.reduce((n,s)=>n+(s>.03?1:0),0),t=i>Be*.6,e=[0,0,0];Yt.cs.forEach(n=>e[n[1]]++),ft("#up").disabled=!t,ft("#cl").disabled=!Yt.any,ft("#rt").innerHTML=Yt.any?t?Yt.cs.length?Kc(e):"Dead straight. Add some curves for corners.":"Keep going, right across":"Your line is the track. Gentle curves are fast, sharp peaks are hairpins."}var Ox=["#35d07f","#ffc23c","#ff4b3a"];function Bx(i){let t=ft("#live"),e=t.clientWidth,n=t.clientHeight,s=Math.min(devicePixelRatio||1,1.5);if(!e||!Yt.dirty&&Yt.any)return;(t.width!==Math.round(e*s)||t.height!==Math.round(n*s))&&(t.width=Math.round(e*s),t.height=Math.round(n*s)),Yt.dirty=!1;let r=t.getContext("2d"),a=zn[Yt.pal];r.setTransform(s,0,0,s,0,0),Hs(r,e,n,{pal:a,S:{prof:Yt.prof},seed:9,sunY:.2,skier:!1});let o=(l,c,h,f,u)=>{r.strokeStyle=u,r.lineWidth=f,r.beginPath();for(let p=0;p<=160;p++){let x=kx(c,h,p/160),_=l(x);_>.02&&r.lineTo(x*e,n*(.79-.56*_))}r.stroke()};if(r.lineCap=r.lineJoin="round",Yt.any){let l=c=>Yt.prof[Mt(Math.round(c*(Be-1)),0,Be-1)];o(l,0,1,11,a.ink),o(l,0,1,6,a.d0);for(let[c,h]of Yt.cs)c<0||c>1||(r.fillStyle=Ox[h],r.strokeStyle=a.ink,r.lineWidth=3,r.beginPath(),r.arc(c*e,n*(.79-.56*l(c)),9,0,7),r.fill(),r.stroke())}else{let l=Math.min(1,(i-Yt.t0)/2600%1.35);r.setLineDash([1,13]),o(Vc,.06,.94,5,a.ink),r.setLineDash([]),o(Vc,.06,.06+.88*l,7,a.ink);let c=.06+.88*l;r.fillStyle=a.hot,r.lineWidth=3,r.beginPath(),r.arc(c*e,n*(.79-.56*Vc(c)),13,0,7),r.fill(),r.stroke()}}var kx=(i,t,e)=>i+(t-i)*e;function qc(i){let t=Float32Array.from(i),e=-1;for(let n=0;n<Be;n++)if(i[n]>.02){if(e<0)t.fill(i[n],0,n);else for(let s=e+1;s<n;s++)t[s]=i[e]+(i[n]-i[e])*(s-e)/(n-e);e=n}return e>=0&&t.fill(i[e],e),Array.from(t,(n,s)=>+((t[Math.max(0,s-1)]+2*n+t[Math.min(Be-1,s+1)])/4).toFixed(3))}function zx(){let i={id:"d"+Date.now().toString(36),name:"",pal:Yt.pal,prof:qc(Yt.prof)};for(let t=0;t<20&&(!i.name||Y.own.some(e=>e.name===i.name));t++)i.name=Ed[Math.floor(Math.random()*Ed.length)];Pn(2),Y.own.unshift(i),Y.own.length>60&&(Y.own.length=60),In("own",Y.own),Fr(i,{})}var be=null,Yc=0,Dr=0,je={t:0,n:0},Gx=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],Vx=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"];function Qc(i){let t=0,e=0,n=0,s=0,r=1,a=0,o=0,l=!1;Kt.on(!0),qe.innerHTML='<div class="tune"><h2></h2><p></p><div class="gauge"><i></i><b></b></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button></div>',qe.open||qe.showModal();let c=qe.querySelector("h2"),h=qe.querySelector("p"),f=qe.querySelector(".gauge i"),u=ft("#ok"),p=(v,A,b)=>{c.textContent=v,h.textContent=A,u.textContent=b||"",u.hidden=!b},x=()=>{l||(l=!0,cancelAnimationFrame(a),qe.removeEventListener("close",x),qe.open&&qe.close(),Kt.on(!1),i&&i())},_=()=>{t=0,p("Set up tilt","Hold the phone the way you want to ride, then press the button.","This is comfortable")},m=()=>(Kt.pitch-e+540)%360-180;_();let d=v=>{a=requestAnimationFrame(d);let A=Math.min(.05,(v-o)/1e3||0);if(o=v,Kt.read(A),t!==1)return;let b=m();f.style.width=Math.min(100,Math.abs(b)/12*100)+"%",Math.abs(b)>7?(Math.sign(b)!==r&&(r=Math.sign(b),n=0,s=0),n+=A,s=Math.max(s,Math.abs(b)),n>.6&&(t=2,Y.set.flip=r<0,Y.set.fwd=Mt(s*.8,7,16),Y.set.tuned=1,Y.set.mode="tilt",In("set",Y.set),$c(),Pn(2),le.tick(1),f.style.width="100%",p("Got it","That now makes you go faster. Tip the other way to brake, and lean left or right to steer.","Ready to ride"),ft("#no").textContent="Do it again")):n=0};a=requestAnimationFrame(d),u.onclick=()=>{if(t===0){if(!Kt.live){h.textContent="No tilt reading yet. Give the phone a little move and try again.";return}e=Kt.pitch,t=1,n=0,s=0,p("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")}else x()},ft("#no").onclick=()=>{t===2?(ft("#no").textContent="Skip",f.style.width="0",_()):(Y.set.tuned=1,In("set",Y.set),x())},qe.addEventListener("close",x)}function Fr(i,t){if(t=t||{},Kt.useTilt()&&!Y.set.tuned)return le.init(),Qc(()=>Fr(i,t));le.init(),zs("run"),Y.mode="load",Y.p=i,Y.o=t,ft("#hud").className="",ft("#hud").style.setProperty("--o",zn[i.pal].ink);let e=Vs(Ur(i)).corners.reduce((n,s)=>(n[s.level]++,n),[0,0,0]);ft("#hud").innerHTML=`<div class="top"><b id="ps">6th</b><button id="quit">Leave</button><b id="sp">0<small>km/h</small></b></div><div id="bar">${[5,4,3,2,1,0].map(n=>`<i data-i="${n}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><div id="intro"><h1>${Gi(i.name)}</h1>${t.league!=null?`<p>${mn[t.league].name}, round ${ks(t.league).round+1}</p>`:""}${Kc(e)}</div><div id="tip"></div><div id="ball"><i></i></div><button id="cen">Reset tilt</button>`,ft("#quit").onclick=()=>{th(),t.league!=null?Vi(t.league):Ti()},ft("#cen").onclick=()=>{Kt.centre(),Pn(1),zi("Tilt reset")},setTimeout(()=>{if(Y.mode!=="load")return;(!Y.M||Y.Mid!==i.id)&&(Y.M=dh(Ur(i),Math.abs(Zc(i))%9973+1),Y.Mid=i.id),jc();let n=i.l==null,s=n&&Y.best[i.id]?1:0,r=n?Y.lg.open:i.l,a=mh(r,n?-.01+.01*s:0);be.load(Y.M,zn[i.pal],[Y.look,...Uc(a.map(o=>o.name),Y.look)]),Y.race=new kr(Y.M,a,Date.now()%9999,Y.set.help?.55:.2),Y.r=Y.race.me,Y.over=0,Y.lastPos=6,Kt.on(!0),Kt.p0=null,Kt.touch.steer=0,Kt.touch.gas=.45,ft("#ball").hidden=ft("#cen").hidden=!Kt.useTilt(),document.querySelectorAll("#bar i").forEach(o=>{o.style.background=be.tint[o.dataset.i]}),xn&&xn.keepOn(!0),t.quick?(Y.mode="grid",ft("#intro").hidden=!0,je.t=0,je.n=4,be.u.front.value=1e6,ft("#hud").classList.add("go")):(Y.mode="map",je.t=0,le.voice(xh(Zo(i))),setTimeout(()=>{Y.mode==="map"&&le.whole(1)},60))},40)}function th(){le.hush(),Kt.on(!1),xn&&xn.keepOn(!1)}function zi(i,t){let e=ft("#msg");e&&(e.innerHTML=i,e.className="",e.offsetWidth,e.className="pop "+(t||""))}function Hx(i){let t=Y.r,e=s=>{be.shake=Math.max(be.shake,s)};for(let[s,r]of i){if(s!==t){Math.abs(s.s-t.s)<45&&r[0]==="crash"?(be.burst(s,40,8),le.thud(.25),s.s>t.s&&zi(s.name+" is down")):r[0]==="wall"&&Math.abs(s.s-t.s)<30&&be.burst(s,6,4);continue}if(r[0]==="land")r[1]>.4&&(le.thud(Mt(r[1]*.34,.12,.6)),e(Mt(r[1]*.42,0,.8)),be.burst(t,24,6)),r[2]&&(le.boost(),zi("Boost"));else if(r[0]==="bump"){let a=performance.now();a-(Y.bt||0)>260&&(Y.bt=a,le.clash(),Pn(2),e(.6),be.sparks(t))}else if(r[0]==="wall"){let a=performance.now();a-(Y.wt||0)>260&&(Y.wt=a,le.thud(.4),Pn(2),e(.8),be.burst(t,22,6))}else if(r[0]==="crash")le.thud(.65),Pn(3),be.shake=1.3,be.burst(t,80,10),zi(r[1]==="bales"?"Into the bales":"Wipeout","bad");else if(r[0]==="finish"){le.end(t.pos<4),Pn(3),zi(t.pos===1?"You won!":ui[t.pos]+" place"),Y.over=3,le.band=!1;for(let a=0;a<60;a++)be.puff(-t.x+(Math.random()-.5)*18,t.y+8+Math.random()*3,t.z+(Math.random()-.5)*18,(Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5,.3+Math.random()*.3,2+Math.random(),[be.cl.hot,be.cl.pale,be.cl.ink][a%3],3)}}let n=t.pos;if(n!==Y.lastPos&&!t.done){let s=performance.now();n<Y.lastPos&&t.t>3&&s-(Y.pt||0)>1500&&(Y.pt=s,zi(n===1?"You lead!":"Up to "+ui[n])),Y.lastPos=n;let r=ft("#ps");r.textContent=ui[n],r.classList.remove("hop"),r.offsetWidth,r.classList.add("hop")}}function Wx(){let i=Y.r,t=ft("#note"),e=i.done?null:ph(Y.M,i);if(!e){t.className="",Y.nc=null;return}let{c:n,dist:s}=e,r=Math.sqrt(n.v*n.v*.94+22*Math.max(0,s+(n.apex-n.a)*.5-4)),a=n.level===0?"g":i.v>r?"r":i.v>r*.86||n.level===2?"a":"g";if(Y.nc!==n){Y.nc=n;let c=n.angle>1.75?2:n.angle>.85?1:0;ft("#na").setAttribute("d",Gx[c]),ft("#nh").setAttribute("d",Vx[c]),t.querySelector("svg").style.transform=n.dir<0?"scaleX(-1)":"",n.level===2&&(le.tick(0),Pn(0))}t.className="on "+a;let o=a==="r"?"Brake!":n.level===0?"Flat out":n.level===1?"Ease off":"Slow",l=t.querySelector("b");l.textContent!==o&&(l.textContent=o),a==="r"&&Y.warn!==n&&(Y.warn=n,le.tick(1),Pn(1))}function Od(){th();let i=Y.race,t=Y.r,e=Y.p,n=Y.o.league;t.steer=t.gas=0;for(let c=0;c<7200&&i.riders.some(h=>!h.done);c++)i.step(1/60);let s=i.order(),r=s[0].time,a=Y.best[e.id],o=!a||t.time<a.t;Y.best[e.id]={p:Math.min(t.pos,a?a.p:6),t:Math.min(t.time,a?a.t:1e9)},In("times",Y.best);let l={pos:t.pos,time:t.time,record:o&&!!a,league:n,table:s.map((c,h)=>({name:c.name,me:c===t,c:be.tint[c.id],t:n!=null?`+${rl[h]} pts`:c.done?h?"+"+(c.time-r).toFixed(1):Nr(r):""}))};if(n!=null){let c=ks(n);if(s.forEach((h,f)=>{c.pts[h.name]=(c.pts[h.name]||0)+rl[f],f||(c.wins=c.wins||{},c.wins[h.name]=(c.wins[h.name]||0)+1)}),c.res[c.round]=t.pos,c.round++,c.round>=4){let h=Jc(n).findIndex(u=>u.me)+1,f=h<=zr&&Y.lg.open===n;c.best=Math.min(h,c.best||6),f&&n<4&&(Y.lg.open=n+1),l.news=`<p class="news ${h<=zr?"good":""}">${h===1?"Champion!":ui[h]+" overall."} ${h<=zr?n<4?f?`You're promoted to the ${mn[n+1].name}.`:"Another podium.":"A World Series medal.":"The top 3 go up. Have another go."}</p>`}Ld()}Jo(e,l)}var Xx=[[2,()=>Kt.useTilt()?"Lean the phone left and right to steer":"Drag left and right to steer"],[8,()=>Kt.useTilt()?"Tip it forward to go faster":"Drag up to go faster"],[15,()=>Kt.useTilt()?"Tip it back to brake when the sign turns red":"Drag down to brake when the sign turns red"],[23,()=>"Tuck in behind a rider for a slipstream"],[30,()=>""]],Yo=["map","dive","grid","ride"];function Bd(i){requestAnimationFrame(Bd);let t=Math.min(.05,(i-Yc)/1e3||.016);if(Yc=i,Y.mode==="draw")return Bx(i);if(Y.mode==="gar"){if(Y.hold)return;Qe.yaw+=(Qe.to-Qe.yaw)*Math.min(1,t*7);let o=ft(".bench");return be.studio(Y.look,t,i,Qe.yaw,Qe.zoom,o.offsetTop/ft("#gar").clientHeight,"#31406f")}if(!Yo.includes(Y.mode)||Y.hold)return;let e=Y.r,n=Y.M,s=Y.race;if(Kt.read(t),Kt.useTilt()&&(ft("#ball i").style.transform=`translate(${Kt.steer*21}px,${-Kt.gas*21}px)`,ft("#ball").className=Kt.gas>.12?"go":Kt.gas<-.12?"br":""),Y.mode==="map"){je.t+=t,be.u.front.value=Le(0,3.4,je.t)*n.len+20,be.frame(s,t,i,"map",Mt(je.t/4.6,0,1)),je.t>4.6&&(Y.mode="dive",je.t=0,be.u.front.value=1e6,ft("#intro").classList.add("off"));return}if(Y.mode==="dive"){je.t+=t;let o=je.t/2.1;be.frame(s,t,i,"dive",Mt(o,0,1)),o>=1&&(Y.mode="grid",je.t=0,je.n=4,ft("#hud").classList.add("go"));return}if(Y.mode==="grid"){je.t+=t;let o=3-Math.floor(je.t/.8);je.t<2.1&&Kt.settle(je.t<=t),o<je.n&&(je.n=o,o===3&&Kt.useTilt()&&(ft("#tip").textContent="Hold the phone how you like it"),o>0?(zi(o,"cnt"),le.tick(0),Pn(1)):(ft("#tip").textContent="",Y.mode="ride",le.tick(1),le.startBand(),zi("Go!","cnt"),Pn(2),Dr=0)),s.riders.forEach((l,c)=>{l.lean=Math.sin(i*.004+c)*.05}),be.frame(s,t,i,"ride",1);return}if(Y.auto){let o=sl(e,1.05,0,0);e.steer=Mt((o-e.help*n.kap(e.s)*e.v)/Math.max(.7,Math.min(2.1,21/Math.max(e.v,5))),-1,1),Kt.steer=e.steer}else e.steer=Kt.steer,e.gas=Kt.gas;for(Dr=Math.min(Dr+t,.1);Dr>=1/120;)Hx(s.step(1/120)),Dr-=1/120;le.ride(n,e),be.frame(s,t,i,"ride",1);let r=Math.round(e.v*2.1),a=ft("#sp");if(Y.kmh!==r&&(Y.kmh=r,a.firstChild.nodeValue=r),document.querySelectorAll("#bar i").forEach(o=>{o.style.left=Mt(s.riders[o.dataset.i].s/n.finish,0,1)*100+"%"}),Wx(),Y.seen){let o=e.draft>.45&&!e.done?"Slipstream":"";ft("#tip").textContent!==o&&(ft("#tip").textContent=o)}else{let o="";for(let[l,c]of Xx)e.t>l&&(o=c());ft("#tip").textContent!==o&&(ft("#tip").textContent=o),e.done&&(Y.seen=1,In("seen3",1),ft("#tip").textContent="")}Y.over>0&&(Y.over-=t,Y.over<=0&&Od())}var Ko=ft("#gl"),hi=null,qx=0;Ko.addEventListener("pointerdown",i=>{if(Y.mode==="map"){le.hush(),je.t=99;return}hi={id:i.pointerId,x:i.clientX,y:i.clientY,g:Kt.touch.gas},Y.mode==="ride"&&Y.r.air&&Kt.useTilt()&&Y.r.trick(["back","whip","spin","front"][qx++%4])});Ko.addEventListener("pointermove",i=>{if(!hi||i.pointerId!==hi.id||Kt.useTilt())return;let t=Math.min(120,innerWidth*.26),e=i.clientX-hi.x;Math.abs(e)>t&&(hi.x=i.clientX-Math.sign(e)*t),Kt.touch.steer=Mt((i.clientX-hi.x)/t,-1,1);let n=hi.y-i.clientY;Kt.touch.gas=Mt(.45+n/70,-1,1)});var kd=i=>{hi&&i.pointerId===hi.id&&(hi=null,Kt.touch.steer=0,Kt.touch.gas=.45)};Ko.addEventListener("pointerup",kd);Ko.addEventListener("pointercancel",kd);ft("#home").addEventListener("click",i=>{le.init();let t=n=>i.target.closest(n),e=t("[data-locked]");if(e){e.classList.remove("no"),e.offsetWidth,e.classList.add("no");return}if(t("#gear"))return $o();if(t("#lgo"))return Vi(Math.min(Y.lg.open,4));if(t("#draw"))return Fx();if(t("#ride"))return Fd();if(t(".lg"))return Vi(+t(".lg").dataset.l);t(".card")&&Jo(Id(t(".card").dataset.p))});window.HH={G:Y,Ctl:Kt,get view(){return be},start:Fr,home:Ti,leaguePage:Vi,trackPage:Jo,trackOf:as,settings:$o,tuneTilt:Qc,garage:Fd,rivalLooks:Uc,Q:Qe,LEAGUES:mn,table:Jc,finish:Od,insets(i,t){document.documentElement.style.setProperty("--top",i+"px"),document.documentElement.style.setProperty("--bot",t+"px")},onPause(){Y.hold=!0,Yo.includes(Y.mode)&&Kt.on(!1),le.c&&le.c.suspend()},onResume(){Y.hold=!1,Yc=performance.now(),Yo.includes(Y.mode)&&Kt.on(!0),le.c&&le.c.resume()},back(){return qe.open?(qe.close(),!0):Y.mode==="home"?!1:["load",...Yo].includes(Y.mode)&&(th(),Y.o.league!=null)?(Vi(Y.o.league),!0):(Ti(),!0)}};le.on=!Y.mute;(document.fonts?Promise.all([document.fonts.load("40px Federo"),document.fonts.ready]):Promise.resolve()).then(()=>{Ti(),xn&&xn.ready(),requestAnimationFrame(Bd)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
