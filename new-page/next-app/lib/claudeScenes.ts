// @ts-nocheck
// Scene art copied verbatim from Paper_Wilderness_Storybook (1).html.
// Used only to bake Canvas2D artwork into Three.js textures; no animation code.
// The source script defined S0 for its own stage sizing; boatPath uses it for
// pixel offsets, so keep the same default here.
const S0 = 300;

const $=s=>document.querySelector(s),cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},
rng=a=>()=>{a|=0;a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
PW=520,PH=416,FS=512,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const lg=(c,y0,y1,st)=>{const g=c.createLinearGradient(0,y0,0,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g};
function streaks(c,seed,n){const r=rng(seed);c.save();c.strokeStyle='rgba(255,255,255,.5)';c.lineCap='round';for(let i=0;i<n;i++){const x=r()*PW*2,y=10+r()*PH*.3,l=30+r()*80;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y-l*.1);c.stroke()}c.restore()}
function grain(c,w,h,seed,n){const r=rng(seed);for(let i=0;i<n;i++){c.fillStyle=r()<.5?'rgba(255,255,255,.08)':'rgba(70,40,30,.07)';c.fillRect(r()*w,r()*h,2+r()*3,1+r()*2)}}
function ridge(c,y,amp,col,seed,fr){const r=rng(seed),a=r()*9,b=r()*9,d=r()*9;c.beginPath();c.moveTo(0,PH);for(let x=0;x<=PW*2;x+=4){const t=x/fr;c.lineTo(x,y-amp*(.5+.3*Math.sin(t+a)+.2*Math.sin(2.3*t+b)+.12*Math.sin(5.1*t+d)))}c.lineTo(PW*2,PH);c.fillStyle=col;c.fill()}
function firs(c,seed,x0,x1,y,h0,h1,col,n){const r=rng(seed);c.fillStyle=col;for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),h=h0+r()*(h1-h0);for(let k=0;k<3;k++){const ay=y-h+k*h*.26,hw=h*.11*(1+k*.55);c.beginPath();c.moveTo(x,ay);c.lineTo(x-hw,ay+h*.42);c.lineTo(x+hw,ay+h*.42);c.fill()}}}
function mist(c,y,h,a,w=PW*2){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(255,245,235,0)');g.addColorStop(.5,`rgba(255,245,235,${a})`);g.addColorStop(1,'rgba(255,245,235,0)');c.fillStyle=g;c.fillRect(0,y,w,h)}
function sun(c,x,y,r,col,glow){const g=c.createRadialGradient(x,y,r*.5,x,y,r*3.2);g.addColorStop(0,glow);g.addColorStop(1,'rgba(255,230,180,0)');c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8);c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function ink(c,w,h,seed){const r=rng(seed);c.strokeStyle='#4a3b3b';c.lineCap='round';for(let p=0;p<2;p++){c.lineWidth=p?1.2:3;c.beginPath();const j=()=>(r()-.5)*(p?3:2.4);c.moveTo(j()+1,j()+1);for(const [x,y] of[[w,0],[w,h],[0,h],[0,0]]){const n=6;for(let i=1;i<=n;i++){const px=c.__x??0}}c.stroke()}
 c.lineWidth=2.6;c.beginPath();const pts=[[1,1],[w-1,1],[w-1,h-1],[1,h-1],[1,1]];pts.forEach((q,i)=>{if(!i)return c.moveTo(q[0],q[1]);const a=pts[i-1];for(let k=1;k<=8;k++){const t=k/8;c.lineTo(a[0]+(q[0]-a[0])*t+(r()-.5)*2.2,a[1]+(q[1]-a[1])*t+(r()-.5)*2.2)}});c.stroke()}
function spark(seed,col,n,x0=0,y0=0,w=FS,h=FS){const c=cv(FS,FS),g=c.getContext('2d'),r=rng(seed);g.fillStyle=col;for(let i=0;i<n;i++){g.beginPath();g.ellipse(x0+r()*w,y0+r()*h,2+r()*6,.9+r()*1.2,0,0,7);g.fill()}c.className='sp'+(seed%2?' b':'');c.style.cssText='position:absolute;inset:0;width:100%;height:100%';return c}
function tree(seed,w,h,pal){const c=cv(w,h),x=c.getContext('2d'),r=rng(seed),cx=w>>1,T=9,base=h-13;
 x.fillStyle='#4a3126';x.fillRect(cx-4,h-16,8,16);x.fillStyle='#6d4b33';x.fillRect(cx,h-15,4,15);x.fillStyle='#2e1f19';x.fillRect(cx-4,h-16,1,16);
 for(let t=0;t<T;t++){const ty=3+t*(base-3)/(T+.6),th=(base-3)/T*1.9,mw=4+t*(w/2-6)/(T-1);
  for(let i=-Math.round(mw);i<=Math.round(mw);i++){const a=Math.abs(i)/mw,y0=Math.round(ty+Math.pow(a,1.05)*th*.55),yb=Math.min(base+5,Math.round(ty+th+a*5+2*Math.abs(Math.sin(i*.9+t*1.7))+(r()-.5)*2));if(a>.88&&r()<.35)continue;
   for(let y=y0;y<=yb;y++){const u=(i/mw+1)/2,vv=(y-y0)/Math.max(1,yb-y0),l=(1-u)*.5+(1-vv)*.35+(r()-.5)*.35-(y>yb-2?.35:0);x.fillStyle=pal[l>.62?3:l>.4?2:l>.2?1:0];x.fillRect(cx+i,y,1,1)}}}
 const d=x.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4+3;if(a[k])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>{const ii=i+p,jj=j+q;return ii>=0&&jj>=0&&ii<w&&jj<h&&a[(jj*w+ii)*4+3]>0})){o[k-3]=22;o[k-2]=38;o[k-1]=25;o[k]=255}}
 d.data.set(o);x.putImageData(d,0,0);return c}
const FP=['#1f3d2c','#2f5a38','#4a7a45','#86a458'],MP=['#2c4a42','#3c6354','#587f6a','#8fae98'];
function grass(g,seed,x0,y0,w,h,cols,n){const r=rng(seed);for(let i=0;i<n;i++){g.strokeStyle=cols[r()*cols.length|0];g.lineWidth=1.2;const x=x0+r()*w,y=y0+r()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*5,y-4-r()*9);g.stroke()}}
function split(P){const o=[0,1].map(i=>{const c=cv(PW,PH);c.getContext('2d').drawImage(P,i*PW,0,PW,PH,0,0,PW,PH);ink(c.getContext('2d'),PW,PH,7+i);return c});return o}
const crisp=(c,w,h)=>{const x=c.getContext('2d'),d=x.getImageData(0,0,w,h);for(let i=3;i<d.data.length;i+=4)d.data[i]=d.data[i]>110?255:0;x.putImageData(d,0,0)};
function outl(c,w,h,rgb=[30,24,24]){const x=c.getContext('2d'),d=x.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4+3;if(a[k])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>{const ii=i+p,jj=j+q;return ii>=0&&jj>=0&&ii<w&&jj<h&&a[(jj*w+ii)*4+3]>0})){o[k-3]=rgb[0];o[k-2]=rgb[1];o[k-1]=rgb[2];o[k]=255}}d.data.set(o);x.putImageData(d,0,0)}
const RC_=(x,col)=>(a,b,w,h)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),w,h)};
function ln(x,x0,y0,x1,y1,col,wd=1){x.fillStyle=col;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)x.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),wd,wd)}
function disc(x,cx,cy,r,col){x.fillStyle=col;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.5)x.fillRect(Math.round(cx+i),Math.round(cy+j),1,1)}
function spr(w,h,fn,rgb){const c=cv(w,h),x=c.getContext('2d');c.draw=t=>{x.clearRect(0,0,w,h);const o=fn(x,t)||{};outl(c,w,h,rgb);return o};c.draw(0);return c}
const mkn=(cls,css)=>{const d=document.createElement('i');d.className=cls;d.style.cssText=css;return d};
const sm=(x,y,n,dk,dl)=>{const a=[];for(let i=0;i<n;i++)a.push(mkn('sm'+(dk?' dk':''),`left:${x}%;top:${y}%;animation-delay:${-i*5/n-dl}s`));return a};
const skyfill=(c,st,h=.75)=>{c.fillStyle=lg(c,0,PH*h,st);c.fillRect(0,0,PW*2,PH)};
function stars(c,seed,n,ym){const r=rng(seed);for(let i=0;i<n;i++){c.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;const s=r()<.1?2:1;c.fillRect(r()*PW*2,r()*PH*ym,s,s)}}
function wins(c,x,y,w,h,cols,seed,p){const r=rng(seed);for(let yy=y+6;yy<y+h-4;yy+=9)for(let xx=x+4;xx<x+w-4;xx+=8)if(r()<p){c.fillStyle=cols[r()*cols.length|0];c.fillRect(xx,yy,4,5)}}
function gearShape(c,cx,cy,r,n,col){c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr=i%2?r*.82:r;c.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(cx,cy,r*.3,0,7);c.fill();c.globalCompositeOperation='source-over'}
const noise=(g,w,h,seed,n,cols)=>{const r=rng(seed);for(let i=0;i<n;i++){g.fillStyle=cols[r()*cols.length|0];g.fillRect(r()*w,r()*h,1+r()*3,1+r()*2)}};
/* ---------- sprites ---------- */
const windmill=()=>spr(44,64,(x,t)=>{const b=RC_(x,'#d8c29c');for(let y=28;y<63;y++){const hw=Math.round(4+(y-28)*.11);b(22-hw,y,hw*2,1);RC_(x,'#b99b72')(22+hw-3,y,3,1)}
 RC_(x,'#9c5a46')(16,22,12,2);RC_(x,'#9c5a46')(18,20,8,2);RC_(x,'#9c5a46')(20,18,4,2);RC_(x,'#5a3c28')(20,52,5,11);
 const a0=t*1.3;for(let k=0;k<4;k++){const a=a0+k*Math.PI/2,cx=Math.cos(a),cy=Math.sin(a);ln(x,22,24,22+cx*20,24+cy*20,'#6b4a30');for(let s=6;s<20;s+=2)ln(x,22+cx*s,24+cy*s,22+cx*s-cy*4,24+cy*s+cx*4,'#f6ecd4')}disc(x,22,24,2,'#3a2a20');return{}});
const train=()=>spr(76,40,(x,t)=>{const T=(t%14)/14,F=RC_(x,'#2f2c2e');F(22,16,36,12);RC_(x,'#8f3a32')(4,8,18,20);RC_(x,'#5a1f1c')(2,6,22,3);F(54,8,6,8);RC_(x,'#d9b24a')(52,6,10,2);RC_(x,'#4a4448')(22,16,36,2);RC_(x,'#9aa0a6')(36,12,4,4);
 [12,30,48].forEach(cx=>{disc(x,cx,32,5,'#26242a');for(let k=0;k<3;k++){const a=T*60+k*Math.PI/3;ln(x,cx-Math.cos(a)*4,32-Math.sin(a)*4,cx+Math.cos(a)*4,32+Math.sin(a)*4,'#b8bec4')}});ln(x,12,32,48,32,'#b8bec4');
 for(let i=0;i<4;i++){const q=((t*.9+i*.25)%1);disc(x,56-q*34,6-q*5,3+Math.round(q*3),`rgba(235,230,225,${.85-q*.7})`)}
 const op=T<.07?T/.07:T>.93?(1-T)/.07:1;return{pos:T,op}},[30,24,26]);
const gear=(r,n,dir,col)=>spr(r*2+4,r*2+4,(x,t)=>{x.fillStyle=col;const a0=t*.9*dir;x.beginPath();for(let i=0;i<n*2;i++){const a=a0+i*Math.PI/n,rr=i%2?r*.8:r;x.lineTo(r+2+Math.cos(a)*rr,r+2+Math.sin(a)*rr)}x.fill();disc(x,r+2,r+2,Math.round(r*.3),'#4a413a');disc(x,r+2,r+2,Math.round(r*.14),'#bda684');return{}});
const crt=()=>spr(48,46,(x,t)=>{RC_(x,'#d8d0b8')(4,2,40,30);RC_(x,'#a9a190')(4,28,40,4);RC_(x,'#0f2a1a')(8,6,32,20);RC_(x,'#c9c1a8')(8,34,32,8);RC_(x,'#a9a190')(10,36,28,2);RC_(x,'#a9a190')(10,39,28,2);
 for(let i=0;i<4;i++)RC_(x,'#4dff88')(10,8+i*4,6+((i*7+Math.floor(t*2))%14),2);if(Math.sin(t*5)>0)RC_(x,'#4dff88')(10,24,4,2);RC_(x,'#c24a3a')(38,30,2,2);return{}});
const mainframe=()=>spr(44,64,(x,t)=>{RC_(x,'#8f9aa3')(2,2,40,60);RC_(x,'#6f7a84')(2,2,40,4);RC_(x,'#aeb8c0')(4,8,36,20);
 [[13,18],[31,18]].forEach(([cx,cy],i)=>{disc(x,cx,cy,7,'#2c3238');disc(x,cx,cy,2,'#aeb8c0');for(let k=0;k<3;k++){const a=t*(i?-3:3)+k*2.09;ln(x,cx,cy,cx+Math.cos(a)*6,cy+Math.sin(a)*6,'#7e8a94')}});
 for(let i=0;i<5;i++)for(let j=0;j<6;j++)RC_(x,((Math.floor(t*3)+i*3+j*5)%4<1)?'#ffd24a':'#4a3f1e')(6+j*6,32+i*5,3,3);return{}});
const monolith=()=>spr(30,76,(x,t)=>{RC_(x,'#1b2147')(2,2,26,72);RC_(x,'#2c356b')(2,2,4,72);for(let i=0;i<16;i++)for(let j=0;j<4;j++){const on=Math.sin(t*3+i*1.7+j*2.9)>.2;RC_(x,on?(j%2?'#6ff':'#f6f'):'#2a2f63')(8+j*5,6+i*4,3,2)}return{}},[10,12,40]);
const orb=()=>spr(44,44,(x,t)=>{disc(x,22,22,9,'#6a5cff');disc(x,19,19,5,'#a79bff');disc(x,17,17,2,'#fff');for(let k=0;k<2;k++){const tilt=k?1:-1;for(let a=0;a<6.28;a+=.12){const px=22+Math.cos(a+t*2*tilt)*19,py=22+Math.sin(a+t*2*tilt)*Math.sin(.9+k*1.2)*19;x.fillStyle=k?'#6ff':'#f6f';x.fillRect(Math.round(px),Math.round(py),2,2)}}return{}},[20,20,70]);
const boatSpr=()=>{const w=48,h=40,c=cv(w,h),x=c.getContext('2d');x.fillStyle='#fffaf0';x.beginPath();x.moveTo(24,2);x.lineTo(24,24);x.lineTo(6,24);x.fill();x.fillStyle='#e4d6b8';x.beginPath();x.moveTo(24,2);x.lineTo(42,24);x.lineTo(24,24);x.fill();x.fillStyle='#f3ead6';x.beginPath();x.moveTo(2,26);x.lineTo(46,26);x.lineTo(38,36);x.lineTo(10,36);x.fill();x.fillStyle='#d6c6a4';x.beginPath();x.moveTo(24,26);x.lineTo(46,26);x.lineTo(38,36);x.lineTo(24,36);x.fill();crisp(c,w,h);outl(c,w,h,[74,58,58]);return c};
function hut(c,x,y,s,wall,roof){c.fillStyle=wall;c.fillRect(x,y,s*1.2,s*.7);c.fillStyle=roof;c.beginPath();c.moveTo(x-s*.18,y+2);c.lineTo(x+s*.6,y-s*.62);c.lineTo(x+s*1.38,y+2);c.fill();c.strokeStyle='rgba(70,45,20,.4)';c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x+s*.6-i*s*.12,y-s*.55+i*s*.1);c.lineTo(x+s*.6+i*s*.12,y-s*.55+i*s*.1);c.stroke()}c.fillStyle='#5a3c28';c.fillRect(x+s*.5,y+s*.3,s*.22,s*.4);c.fillStyle='#f7d87a';c.fillRect(x+s*.14,y+s*.18,s*.16,s*.16);c.fillStyle='#8a6a48';c.fillRect(x+s*1.0,y-s*.5,s*.1,s*.32)}
function factory(c,x,y,w,h,col,teeth){c.fillStyle=col;c.fillRect(x,y,w,h);for(let i=0;i<teeth;i++){c.beginPath();c.moveTo(x+i*w/teeth,y);c.lineTo(x+i*w/teeth,y-h*.35);c.lineTo(x+(i+1)*w/teeth,y);c.fill()}}
function chimney(c,x,y,w,h,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w*.82,y-h);c.lineTo(x+w*.18,y-h);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.fillRect(x+w*.2,y-h*.9,w*.6,3)}
function riverXY(s,FSz=FS){const off=.1*Math.sin(4*Math.PI*s);return[(s-off)*FSz,(s+off)*FSz]}
/* ---------- scenes ---------- */
const SC=[()=>{const P=cv(PW*2,PH),c=P.getContext('2d');skyfill(c,['#f2b78a','#f8d6a4','#fdeccb']);streaks(c,3,10);sun(c,PW*1.5,PH*.5,24,'#fbe7a6','rgba(255,214,150,.55)');
 ridge(c,PH*.58,80,'#d3a48d',3,110);ridge(c,PH*.68,70,'#a9a17f',4,80);mist(c,PH*.52,PH*.18,.35);
 for(let i=0;i<5;i++){const y=PH*(.7+i*.06);c.fillStyle=['#8fae66','#c9b865','#78a05c','#d2bb68','#6f9a58'][i];c.beginPath();c.moveTo(0,PH);for(let x=0;x<=PW*2;x+=8)c.lineTo(x,y+Math.sin(x/37+i*2)*4);c.lineTo(PW*2,PH);c.fill()}
 [[70,.66,30],[190,.7,38],[330,.67,26],[430,.72,34],[PW+60,.68,32],[PW+190,.66,28],[PW+300,.72,40],[PW+430,.67,26]].forEach(([x,y,s],i)=>hut(c,x,PH*y,s,i%2?'#e3cfa8':'#d6bd92',i%3?'#b08a52':'#9a7440'));
 firs(c,2,0,PW*2,PH*.78,18,30,'#5f8a54',16);grain(c,PW*2,PH,1,1400);
 const [l,b]=split(P),f=cv(FS,FS),g=f.getContext('2d');g.fillStyle=lg(g,0,FS,['#8fb35e','#7ba556','#6a9650']);g.fillRect(0,0,FS,FS);
 ['#d6bf6a','#a8c46a','#d6bf6a','#9bbd62'].forEach((col,i)=>{g.fillStyle=col;g.fillRect(FS*.4,FS*(.1+i*.22),FS*.58,FS*.15);g.strokeStyle='rgba(90,70,20,.25)';g.lineWidth=1.2;for(let k=0;k<9;k++){g.beginPath();g.moveTo(FS*.4+k*FS*.065,FS*(.1+i*.22));g.lineTo(FS*.4+k*FS*.065,FS*(.25+i*.22));g.stroke()}});
 g.lineCap='round';g.strokeStyle='#bf9f72';g.lineWidth=34;g.beginPath();g.moveTo(FS*.05,FS*.06);g.bezierCurveTo(FS*.3,FS*.2,FS*.18,FS*.6,FS*.48,FS*.96);g.stroke();g.strokeStyle='#d3b68c';g.lineWidth=22;g.stroke();
 g.fillStyle='#78b2b8';g.beginPath();g.ellipse(FS*.16,FS*.82,46,26,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.stroke();
 grass(g,6,0,0,FS,FS,['#a5c260','#7ea24c','#4f7a3a'],240);
 return{t:'炊烟村落',l,b,f,fx:()=>[],birds:1,wl:()=>[...sm(19,62,2,0,0),...sm(43,65,2,0,1.3),...sm(68,63,2,0,2.1),...sm(89,68,2,0,.7)],wr:()=>[...sm(17,64,2,0,.4),...sm(42,62,2,0,1.8),...sm(65,67,2,0,2.6)],
  tr:[{c:tree(41,88,136,FP),u:.84,v:.16,w:.46},{c:windmill(),u:.42,v:.74,w:.26}],bg:0,ink:'#4a3a2a',paper:'#d8c9a8'}},
()=>{const P=cv(PW*2,PH),c=P.getContext('2d');skyfill(c,['#a39890','#cbbba5','#e8d8bb']);sun(c,PW*1.45,PH*.42,20,'#f3e4c6','rgba(255,235,200,.45)');streaks(c,5,6);
 ridge(c,PH*.62,50,'#a99c92',6,120);
 for(let i=0;i<11;i++)factory(c,i*96-20,PH*(.66+(i%3)*.01),84,PH*.1,'#8d8179',3);
 [[100,170],[330,200],[PW+80,190],[PW+300,160],[PW+470,210]].forEach(([x,h])=>chimney(c,x,PH*.7,20,h,'#8a5a4a'));
 for(let i=0;i<8;i++)factory(c,i*140-30,PH*.78,120,PH*.14,'#463d38',4);
 [[40,.8,22],[PW-30,.78,30],[PW+210,.82,26],[PW+380,.8,34]].forEach(([x,y,r])=>{c.save();gearShape(c,x,PH*y,r,10,'rgba(60,52,48,.55)');c.restore()});
 [[60,.9],[250,.88],[PW+120,.9],[PW+330,.89]].forEach(([x,y],i)=>wins(c,x,PH*y-30,70,50,['#f5c25a','#e8a24a'],i+3,.5));
 mist(c,PH*.6,PH*.2,.1);c.fillStyle='#4e4540';c.fillRect(0,PH*.9,PW*2,PH*.1);grain(c,PW*2,PH,2,1500);
 const [l,b]=split(P),f=cv(FS,FS),g=f.getContext('2d');g.fillStyle='#85796b';g.fillRect(0,0,FS,FS);noise(g,FS,FS,5,1800,['#6f655a','#9a8e7e','#5f564d']);g.fillStyle='rgba(30,24,20,.2)';g.beginPath();g.ellipse(FS*.3,FS*.25,60,30,0,0,7);g.fill();
 g.fillStyle='#4a3528';for(let x=8;x<FS;x+=17)g.fillRect(x,FS*.55-20,9,40);g.fillStyle='#b4b0a8';g.fillRect(0,FS*.55-12,FS,4);g.fillRect(0,FS*.55+8,FS,4);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,FS*.55-12,FS,1.5);g.fillRect(0,FS*.55+8,FS,1.5);
 g.fillStyle='#6a5f55';g.fillRect(FS*.12,FS*.1,70,50);g.fillStyle='#8a7e70';g.fillRect(FS*.12,FS*.1,70,10);
 return{t:'钢铁蒸汽',l,b,f,fx:()=>[],birds:0,wl:()=>[...sm(21,36,3,1,0),...sm(63,32,3,1,1.2)],wr:()=>[...sm(17,34,3,1,.5),...sm(44,31,3,1,1.7),...sm(74,37,3,1,2.4),...sm(93,30,3,1,.9)],
  tr:[{c:train(),u:.55,v:.04,w:.5,rg:.82},{c:gear(15,10,1,'#4f453c'),u:.82,v:.72,w:.17},{c:gear(10,8,-1,'#6a5846'),u:.7,v:.86,w:.12}],bg:1,ink:'#3f3732',paper:'#c2b5a4'}},
()=>{const P=cv(PW*2,PH),c=P.getContext('2d');skyfill(c,['#2b3a6b','#6a5a93','#e2917e'],.85);stars(c,4,120,.5);
 ridge(c,PH*.66,40,'#3b3a6a',7,140);
 for(let i=0;i<13;i++){const x=i*84-10,h=60+((i*53)%90),y=PH*.82-h;c.fillStyle=i%2?'#232850':'#1b2044';c.fillRect(x,y,70,h+PH*.2);wins(c,x,y,70,h,['#ffd98a','#8fe4ff','#ffd98a'],i+9,.45)}
 c.strokeStyle='#161a38';c.lineWidth=3;const mx=PW+380;c.beginPath();c.moveTo(mx-26,PH*.82);c.lineTo(mx,PH*.18);c.lineTo(mx+26,PH*.82);c.stroke();for(let k=0;k<9;k++){const y=PH*.82-k*PH*.07,w=26*(1-k/9.5);c.beginPath();c.moveTo(mx-w,y);c.lineTo(mx+w,y-PH*.035);c.moveTo(mx+w,y);c.lineTo(mx-w,y-PH*.035);c.stroke()}
 c.fillStyle='#161a38';c.beginPath();c.ellipse(120,PH*.5,30,18,-.5,0,7);c.fill();c.fillRect(116,PH*.5,4,PH*.32);
 c.fillStyle='#10132c';c.fillRect(0,PH*.88,PW*2,PH*.12);grain(c,PW*2,PH,3,900);
 const [l,b]=split(P),f=cv(FS,FS),g=f.getContext('2d');g.fillStyle='#1d5a45';g.fillRect(0,0,FS,FS);noise(g,FS,FS,6,1500,['#164a38','#256b52','#12402f']);
 g.strokeStyle='#d6ac4e';g.lineWidth=5;g.lineJoin='round';[[[0,.15],[.4,.15],[.48,.23],[1,.23]],[[0,.3],[.25,.3],[.33,.38],[.33,.6],[1,.6]],[[0,.8],[.55,.8],[.62,.72],[1,.72]],[[.2,0],[.2,.1]],[[.7,.23],[.7,.6]],[[.5,.6],[.5,1]]].forEach(p=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*FS,y*FS):g.moveTo(x*FS,y*FS));g.stroke()});
 g.fillStyle='#e8c870';[[.4,.15],[.48,.23],[.25,.3],[.7,.6],[.55,.8]].forEach(([x,y])=>{g.beginPath();g.arc(x*FS,y*FS,7,0,7);g.fill();g.fillStyle='#1d5a45';g.beginPath();g.arc(x*FS,y*FS,3,0,7);g.fill();g.fillStyle='#e8c870'});
 [[.6,.3,70,52],[.1,.45,52,40],[.74,.76,60,46]].forEach(([x,y,w,h])=>{g.fillStyle='#14161c';g.fillRect(x*FS,y*FS,w,h);g.fillStyle='#8a8f9c';for(let k=0;k<7;k++){g.fillRect(x*FS-5,y*FS+4+k*(h-8)/7,5,3);g.fillRect(x*FS+w,y*FS+4+k*(h-8)/7,5,3)}g.fillStyle='#2a2e3a';g.fillRect(x*FS+6,y*FS+6,w-12,h-12)});
 const pls=()=>[.15,.3,.6,.8].map((y,i)=>mkn('pl',`top:${y*100}%;animation-duration:${3+i*.7}s;animation-delay:${-i*1.1}s`));
 return{t:'电子黎明',l,b,f,fx:()=>[],fn:pls,wr:()=>[mkn('bl','left:71.5%;top:17%'),mkn('bl','left:25%;top:51%;background:#6ff;box-shadow:0 0 8px 3px rgba(100,255,255,.6)')],
  tr:[{c:crt(),u:.55,v:.4,w:.26},{c:mainframe(),u:.82,v:.14,w:.24}],bg:2,ink:'#e6e0f0',paper:'#7f7aa6'}},
()=>{const P=cv(PW*2,PH),c=P.getContext('2d');skyfill(c,['#080b2a','#231a5c','#5b2a7e'],.9);stars(c,8,260,.7);
 [[.2,.3,'rgba(255,90,180,.22)',170],[.7,.4,'rgba(80,200,255,.2)',210],[1.5,.25,'rgba(150,90,255,.25)',190]].forEach(([x,y,col,r])=>{const g=c.createRadialGradient(x*PW,y*PH,0,x*PW,y*PH,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,PW*2,PH)});
 const nodes=[];const r=rng(21);for(let i=0;i<46;i++)nodes.push([r()*PW*2,PH*.08+r()*PH*.5]);c.lineWidth=1;nodes.forEach((p,i)=>{nodes.slice(i+1).filter(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<120).forEach(q=>{c.strokeStyle='rgba(120,230,255,.35)';c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()})});nodes.forEach(p=>{c.fillStyle='rgba(180,250,255,.9)';c.beginPath();c.arc(p[0],p[1],2.2,0,7);c.fill()});
 const cx=PW*1.5,cy=PH*.5,gr=c.createRadialGradient(cx,cy,10,cx,cy,120);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'rgba(255,210,120,.95)');gr.addColorStop(1,'rgba(255,120,60,0)');c.fillStyle=gr;c.fillRect(cx-130,cy-130,260,260);
 c.strokeStyle='rgba(255,220,140,.8)';c.lineWidth=3;c.beginPath();c.ellipse(cx,cy,150,34,-.3,0,7);c.stroke();c.lineWidth=1.5;c.beginPath();c.ellipse(cx,cy,190,48,-.3,0,7);c.stroke();
 for(let i=0;i<28;i++){const x=i*38-6,h=40+((i*37)%110),y=PH*.86-h;const g2=lg(c,y,y+h,['#2a3d8f','#12163a']);c.fillStyle=g2;c.fillRect(x,y,30,h+PH*.14);wins(c,x,y,30,h,['#7ff','#f6f','#ffe27a'],i+30,.4)}
 c.fillStyle='#070a20';c.fillRect(0,PH*.9,PW*2,PH*.1);c.strokeStyle='rgba(80,220,255,.35)';for(let x=0;x<PW*2;x+=24){c.beginPath();c.moveTo(x,PH*.9);c.lineTo(x,PH);c.stroke()}
 const [l,b]=split(P),f=cv(FS,FS),g=f.getContext('2d');g.fillStyle=lg(g,0,FS,['#0b1240','#0d1230','#070a20']);g.fillRect(0,0,FS,FS);g.strokeStyle='rgba(60,210,255,.4)';g.lineWidth=1.5;for(let i=0;i<=16;i++){g.beginPath();g.moveTo(i*FS/16,0);g.lineTo(i*FS/16,FS);g.moveTo(0,i*FS/16);g.lineTo(FS,i*FS/16);g.stroke()}
 for(let k=1;k<5;k++){g.strokeStyle=`rgba(255,120,255,${.55-k*.08})`;g.lineWidth=2;g.beginPath();g.arc(FS*.5,FS*.5,k*46,0,7);g.stroke()}
 const q=rng(5);for(let i=0;i<60;i++){g.fillStyle=q()<.5?'rgba(120,255,255,.8)':'rgba(255,120,255,.8)';g.fillRect(Math.round(q()*16)*FS/16-2,Math.round(q()*16)*FS/16-2,4,4)}
 const pls=()=>[.25,.5,.75].map((y,i)=>mkn('pl',`top:${y*100}%;animation-duration:${2.2+i*.8}s;animation-delay:${-i*.9}s`)),rg=()=>[0,1,2].map(i=>mkn('rg',`left:50%;top:50%;border-color:rgba(120,255,255,.8);animation-delay:${-i*1.1}s`));
 const ds=()=>{const a=[];for(let i=0;i<14;i++)a.push(mkn('ds',`left:${(i*7.3+3)%98}%;top:${52+(i*13)%20}%;animation-delay:${-i*.45}s;animation-duration:${2.6+i%4*.5}s`));return a};
 const tw=()=>{const a=[];for(let i=0;i<14;i++)a.push(mkn('tw2',`left:${(i*17+5)%96}%;top:${(i*23+7)%55}%;animation-delay:${-i*.37}s`));return a};
 return{t:'无限算力',l,b,f,fx:()=>[],fn:()=>[...pls(),...rg()],wl:()=>[...ds(),...tw()],wr:()=>[...ds(),...tw()],
  tr:[{c:monolith(),u:.82,v:.2,w:.15},{c:orb(),u:.46,v:.46,w:.2,lift:.2}],bg:3,ink:'#dfe9ff',paper:'#5a5fa0'}},
()=>{const P=cv(PW*2,PH),c=P.getContext('2d');skyfill(c,['#7ba7c4','#e8c4b0','#fbe3c4']);streaks(c,9,8);sun(c,PW*1.4,PH*.56,26,'#fff1c4','rgba(255,225,170,.6)');
 ridge(c,PH*.6,70,'#9fb6c4',11,120);ridge(c,PH*.7,60,'#7fa0a0',12,90);
 for(let i=0;i<5;i++)hut(c,40+i*26,PH*.68+(i%2)*4,13,'#d8c4a0','#9a7440');
 [[PW+250,70],[PW+280,110],[PW+310,60],[PW+345,95],[PW+375,50],[PW+410,80]].forEach(([x,h],i)=>{c.fillStyle='rgba(60,90,120,.85)';c.fillRect(x,PH*.7-h,16,h);c.fillStyle=i%2?'#7ff':'#ffe27a';for(let y=PH*.7-h+5;y<PH*.7-4;y+=8)c.fillRect(x+3,y,3,3),c.fillRect(x+9,y,3,3)});
 c.strokeStyle='rgba(120,240,255,.8)';c.lineWidth=2;c.beginPath();c.ellipse(PW+330,PH*.36,70,12,0,0,7);c.stroke();
 ridge(c,PH*.84,50,'#5f8a7a',13,70);firs(c,4,0,PW*2,PH*.82,18,34,'#3f6a58',34);mist(c,PH*.6,PH*.18,.3);grain(c,PW*2,PH,5,1300);
 const [l,b]=split(P),f=cv(FS,FS),g=f.getContext('2d');g.fillStyle=lg(g,0,FS,['#8fbd6a','#7aaa5e','#6a9a52']);g.fillRect(0,0,FS,FS);noise(g,FS,FS,3,800,['#a8cc7a','#5f8a48']);
 const draw=(wd,col,dx=0)=>{g.fillStyle=col;for(let s=0;s<=1;s+=.004){const[x,y]=riverXY(s),r=FS*(.07+.07*s)*wd/2;g.beginPath();g.arc(x+dx,y+dx,r,0,7);g.fill()}};
 draw(1.28,'#e8f4ee');draw(1.1,'#7fc4cc');draw(.9,'#4fa9bb');g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;const q=rng(9);for(let i=0;i<70;i++){const s=q(),[x,y]=riverXY(s);g.beginPath();g.moveTo(x-8,y-8);g.lineTo(x+6+q()*8,y+6+q()*8);g.stroke()}
 g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<14;i++){const[x,y]=riverXY(.95+q()*.05);g.beginPath();g.arc(x+(q()-.5)*30,y+(q()-.5)*30,3+q()*5,0,7);g.fill()}
 grass(g,6,0,0,FS,FS,['#a5c260','#7ea24c','#4f7a3a'],260);g.fillStyle='#e8d870';for(let i=0;i<26;i++){g.fillRect(q()*FS,q()*FS,3,3)}
 const riv=()=>[0,1,2,3].map(i=>{const s=.2+i*.2,[x,y]=riverXY(s);return mkn('rg',`left:${x/FS*100}%;top:${y/FS*100}%;animation-delay:${-i*.8}s;width:12%;height:12%`)});
 const boatPath=t=>{const T=t%18,S=S0;let s=.02,u,v,y=0,z=0,rot=0,op=1;const bob=Math.sin(t*2.2)*S*.006;
  if(T<10){const q=cl((T-1)/9);s=.02+.98*(.7*q+.3*q*q*(3-2*q));if(T<1)op=T;const o=.1*Math.sin(4*Math.PI*s);u=s+o;v=s-o;rot=Math.cos(4*Math.PI*s)*5+Math.sin(t*2)*2;y=bob}
  else{const q=cl((T-10)/1.6),q2=q*q,d=cl((T-11.6)/4);u=v=1+.25*q+.35*d;y=S*.24*q2+S*.05*d+Math.sin(t*2.4)*S*.01*d;rot=30*q2-10*d+Math.sin(t*2)*3*d;op=T<12.8?1:cl(1-(T-12.8)/1.8)}
  if(T>=14.6)op=0;return{u,v,y,rot,op,z}};
 return{t:'纸舟远行',l,b,f,fx:()=>[],fn:riv,birds:1,wl:()=>sm(9,66,2,0,.6),
  tr:[{c:tree(77,88,136,FP),u:.86,v:.1,w:.4},{c:boatSpr(),u:.1,v:.1,w:.2,path:boatPath}],bg:4,ink:'#4a3b3b',paper:'#d8cbbd'}}];

export const SCENES = SC;

