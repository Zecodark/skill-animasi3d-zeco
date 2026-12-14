// BloodFlow | original longitudinal cutaway | 240 frames
const draw=(()=>{
 const {sin,cos,PI,atan,abs,sqrt,pow,max,min}=Math,T=2*PI
 const out=document.createElement('canvas'),buf=document.createElement('canvas')
 let C,t,w,seed
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const stops=(g,a)=>{a.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(a.length-1),s));return g}
 const lin=(x,y,X,Y,...a)=>stops(C.createLinearGradient(x,y,X,Y),a)
 const rad=(x,y,r,...a)=>stops(C.createRadialGradient(x,y,0,x,y,r),a)
 const fill=(p,f)=>{C.fillStyle=f;C.fill(p)}
 const stroke=(p,f,d)=>{C.lineWidth=d;C.strokeStyle=f;C.stroke(p)}
 const oval=(x,y,a,b)=>{const p=new Path2D();p.ellipse(x,y,a,b,0,0,T);return p}
 const e=(x,y,a,b,f)=>fill(oval(x,y,a,b),f)
 const glow=(x,y,a,b,col)=>{C.save();C.translate(x,y);C.scale(a,b);e(0,0,1,1,rad(0,0,1,col,col.slice(0,7)+'00'));C.restore()}
 const S=(x,y,angle,s=1,sy=s)=>{C.save();C.translate(x,y);C.rotate(angle);C.scale(s,sy)}
 const R=()=>C.restore()
 const mid=x=>540-158*sin((x-960)*.00288)
 const slope=x=>-.45504*cos((x-960)*.00288)
 const r=x=>238+5*sin(9*w-x*.004)+1.8*sin(18*w-x*.008-.8)
 const Y=(x,a)=>mid(x)+a*r(x)
 const L=210,H=1710
 // Blend longitudinal lighting along the spline using a tangent at each strip.
 function paint(path,palette){
   C.save();C.clip(path)
   for(let i=100;i<1830;i+=28){
     let x=i+14,m=slope(x),d=r(x)/(1+m*m),y=mid(x)
     C.fillStyle=lin(x+d*m,y-d,x-d*m,y+d,...palette)
     C.fillRect(i,55,29,970)
   }
   R()
 }
 function body(){
   const p=new Path2D();p.moveTo(L,Y(L,-1))
   for(let x=L+5;x<=H;x+=5)p.lineTo(x,Y(x,-1))
   p.bezierCurveTo(H+113,Y(H,-1)+19,H+113,Y(H,1)+19,H,Y(H,1))
   for(let x=H-5;x>=L;x-=5)p.lineTo(x,Y(x,1))
   p.bezierCurveTo(L-113,Y(L,1)-19,L-113,Y(L,-1)-19,L,Y(L,-1));p.closePath()
   return p
 }
 function trace(a,b,z,phase=0,amp=0){
   const p=new Path2D()
   for(let i=0,n=Math.ceil((b-a)/6);i<=n;i++){
    const x=a+(b-a)*i/n,y=Y(x,z)+amp*sin(x*.01+phase)
    if(i)p.lineTo(x,y);else p.moveTo(x,y)
   }
   return p
 }
 function windowShape(d){
   let a=435,b=1450,u=.762+d/238,p=new Path2D(),ext=192+d
   p.moveTo(a,Y(a,-u))
   for(let x=a+5;x<=b;x+=5)p.lineTo(x,Y(x,-u))
   p.bezierCurveTo(b+ext,Y(b,-u)-12,b+ext,Y(b,u)-12,b,Y(b,u))
   for(let x=b-5;x>=a;x-=5)p.lineTo(x,Y(x,u))
   p.bezierCurveTo(a-ext,Y(a,u)+6,a-ext,Y(a,-u)+6,a,Y(a,-u));p.closePath()
   return p
 }
 function vessel(){
   const p=body()
   paint(p,['#a62140',[.036,'#fa4d51'],[.116,'#ff9582'],[.235,'#fb4c4b'],[.51,'#dd162f'],[.81,'#a70832'],[.95,'#720825'],'#ce3447'])
   C.save();C.clip(p)
   glow(322,477,275,279,'#ffb78588')
   glow(1452,212,302,222,'#ffc5966a')
   for(let i=0;i<82;i++){
     const x=120+rand()*1470,z=rand()*2-1
     stroke(trace(x,x+rand()*247+34,z,rand()*6,1.7),i%2?'#fffac527':'#8c001f23',rand()*2.2+.5)
   }
   R()
   stroke(trace(213,1690,-.972),'#ffbf9777',2)
   stroke(trace(240,1690,.96),'#f9325466',3)
   // Exposed layers along the cut.
   ;[[30,'#7c12285a'],[24,'#ffccb2'],[21,'#fb785b'],[16,'#cf2438'],[12,'#982038'],[10,'#ffac78'],[6,'#ffdfaf'],[3,'#fc896b']].forEach(([d,col])=>fill(windowShape(d),col))
   const window=windowShape(0)
   paint(window,['#3d031c','#450320','#740522','#ae0f30','#be1c37','#8a0925','#50041e','#38021a','#4f061c'])
   return window
 }
 function opening(){
   C.save();C.transform(1,.19,0,r(H)/238,H,mid(H))
   for(const [a,b,up,down] of [[85,238,'#ffaaa0','#e63b47'],[81,231,'#f05b50','#bc142e'],[73,213,'#ffd896','#ff9778'],[70,208,'#e52b32','#9c1132'],[65,193,'#fe8067','#ffd08d'],[61,185,'#eb302f','#ff9674']]){
     e(0,0,a,b,lin(0,-b,-8,b,up,down))
   }
   e(0,0,58,178,lin(0,-178,26,182,'#31051d','#580721','#9d072b','#fa4648'))
   C.clip(oval(0,0,58,178))
   glow(-46,102,86,138,'#fd5b4559')
   R()
 }

 // Model a rounded disc as an underside, a tilted upper face and a shallow bowl.
 function red(x,y,a,size,tilt,depth){
   S(x,y,a,size/100)
   const h=tilt*80,d=36*(1-tilt*.81)
   glow(4,d+16,146,h*1.85+20,'#30011ec0')
   const side=lin(-105,0,106,0,'#f72a28','#b8011c','#820320','#97001e','#ec1633')
   e(0,d,96,h,lin(2,-h,6,h+d,'#8b001b','#e40619','#a10123',[.9,'#760521'],'#f31931'))
   for(let j=7;j>0;j--){
     const s=j/8
     e(0,d*s,100+sin(PI*s)*d*.16-4*s*s,h,side)
   }
   S(0,0,0,1,h/100)
   e(0,0,100,100,rad(-23,-47,150,'#ffbc8f','#ff7660','#ff302c',[.82,'#dc001a'],'#fc3445'))
   e(0,0,98.5,98.5,rad(-15,-14,120,'#930018',[.26,'#c90016'],[.49,'#fd2023'],[.70,'#ff4938'],[.84,'#f41524'],'#cc041b'))
   glow(-21,-59,78,42,'#ffb086d2')
   glow(42,-40,42,59,'#ff916787')
   glow(-69,13,27,58,'#ff89527a')
   S(0,-2,0,1,.92)
   e(0,0,60,60,rad(2,-5,60,'#94001ddd','#c7001acc','#ff230e00'))
   glow(6,-18,48,30,'#550020a7')
   glow(12,36,48,23,'#ff664eaf')
   R()
   stroke(new Path2D('M-73 -35 Q-55 -67 -19 -72'),lin(-73,-35,-19,-72,'#ffedc900','#ffe8c6bb','#ffe8c600'),5)
   e(-31,-69,5,2.3,'#fff8cf97')
   stroke(new Path2D('M-84 44 Q-31 122 53 78'),'#ffa8795f',2)
   if(depth)e(0,0,100,100,depth)
   R();R()
 }
 function white(x,y,angle,size){
   S(x,y,angle,size/100)
   glow(3,10,147,141,'#470b31c6')
   const shape=new Path2D()
   for(let i=0;i<180;i++){
    let v=i*T/180,b=94+3*sin(16*v)+2.5*sin(21*v)+1.8*cos(7*v),X=cos(v)*b,Y=sin(v)*b
    if(i)shape.lineTo(X,Y);else shape.moveTo(X,Y)
   }
   shape.closePath()
   fill(shape,rad(-24,-37,143,'#ffffff','#fff9fb','#e4d8ff',[.87,'#a291dc'],'#7653a8'))
   stroke(shape,'#ffeeea95',2)
   C.clip(shape)
   for(let [cx,cy,rot] of [[-29,-12,.28],[17,-26,-.9],[18,25,.83]]){
     S(cx,cy,rot)
     glow(0,0,47,62,'#5d28aa91')
     e(0,0,25,37,rad(-11,-24,59,'#c094fa','#9461d2','#6643ac'))
     R()
   }
   for(let i=0;i<185;i++){
     let a=i*2.4,k=91*sqrt(i/185),b=1.5+2.8*cos(i*7)**2
     e(cos(a)*k,sin(a)*k,b,b,i%3?'#fffcff77':'#764dac49')
   }
   glow(-49,-56,52,48,'#ffffffab')
   R()
 }
 const fract=v=>v-Math.floor(v)
 function stream(){
   const pulse=sin(w*9-.5)+.23*sin(w*18-1)
   function pos(f,turns){return 103+fract(f+turns*(t+.0053*pulse))*1692}
   for(let i=0;i<72;i++){
     const x=pos(rand(),1),y=Y(x,(rand()-.5)*1.46),len=rand()*60+8
     S(x,y,atan(slope(x)))
     stroke(new Path2D('M0 0H'+len),lin(0,0,len,0,'#ffb57a00','#ffb8754a'),rand()*2+.7)
     R()
   }
   // Back field. Small cells drift through the gaps between the foreground lanes.
   for(let i=0;i<26;i++){
     const x=pos(i/26+.014*rand(),1),a=i*12.73+rand()*2
     let y=Y(x,.49*sin(i*4.82)+.08*cos(a+w*3))
     C.save();C.globalAlpha=.58
     red(x,y,atan(slope(x))+.9*cos(a+w),30+rand()*19,.42+.5*sin(a+w)**2,'#59021f55')
     R()
   }
   for(let i=0;i<12;i++){
     const x=pos(i/12+.038,2),a=i*8.31
     C.save();C.globalAlpha=.87
     red(x,Y(x,.10*sin(a+w*3)),atan(slope(x))+.6*sin(w*2+a),42+rand()*14,.47+.47*cos(w*2+a)**2,'#6700192b')
     R()
   }
   for(let k=0;k<2;k++)for(let i=0;i<8;i++){
     const u=i/8+.061*k+.006*sin(4.6*i+w*2),x=pos(u+.036,1)
     const a=2.4*i+k*1.14
     let y=Y(x,(k?1:-1)*(.35+.048*sin(w*3+a)))+7*sin(w*2-i)
     const roll=atan(slope(x))+.62*sin(w*2+a)+.19*cos(w*3-a)
     if(i===3&&k===1)white(x,y,w+.13*sin(2*w),75)
     else red(x,y,roll,73+rand()*12+3*sin(w*2+a),.32+.62*(.5+.5*cos(w*3+a*1.65)))
   }
   for(let i=0;i<78;i++){
     const x=pos(rand(),2),y=Y(x,(rand()-.5)*1.34+.055*sin(w*3+i))
     const z=rand()*3.8+1
     glow(x,y,z*2.65,z*2.65,'#ffbe6763')
     S(x,y,w*2+i)
     e(0,0,z,z*.72,i%3?'#ffdb998f':'#fff6c6cc')
     R()
   }
 }
 return function draw(index,aa=2){
   t=(index%240)/240;w=T*t;seed=410824
   if(out.width!==1920){out.width=1920;out.height=1080}
   if(buf.width!==1920*aa){buf.width=1920*aa;buf.height=1080*aa}
   C=buf.getContext('2d')
   C.setTransform(1,0,0,1,0,0);C.clearRect(0,0,buf.width,buf.height)
   C.scale(aa,aa);C.lineJoin=C.lineCap='round'
   const win=vessel()
   C.save();C.clip(win)
   stream()
   for(let j=1;j<=18;j++)stroke(win,'#31001c14',j*4.5)
   R()
   stroke(win,'#7c0629',3)
   opening()
   const dest=out.getContext('2d')
   dest.clearRect(0,0,1920,1080);dest.imageSmoothingEnabled=true;dest.imageSmoothingQuality='high'
   dest.drawImage(buf,0,0,1920,1080)
   return out
 }
})()
