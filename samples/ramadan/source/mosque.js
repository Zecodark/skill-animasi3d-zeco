// Ramadan Mosque | 1920 x 1080 | 30 fps | frames 0..299
const draw=(()=>{
 const O=document.createElement('canvas'),B=document.createElement('canvas')
 const {PI,sin,cos,abs,pow,min,max,sqrt}=Math,T=2*PI
 let c,t,lit,seed
 const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const smooth=x=>(x=max(0,min(1,x)),x*x*(3-2*x))
 const ramp=(s,d)=>smooth((t-s)/d)
 const cue=(s,d,e=9.96,f=d)=>ramp(s,d)*(1-ramp(e-f,f))
 const S=(x=0,y=0,scale=1,sy=scale,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(scale,sy)}
 const R=()=>c.restore()
 const fade=v=>c.globalAlpha*=max(0,min(1,v))
 const path=p=>typeof p==='string'?new Path2D(p):p
 function shape(p,f,s,w=1){p=path(p);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
 const line=(p,s,w)=>shape(p,null,s,w)
 function box(x,y,a,b,f,r=0,s=null,w=1){
   let d=new Path2D();if(r)d.roundRect(x,y,a,b,r);else d.rect(x,y,a,b);shape(d,f,s,w)
 }
 function oval(x,y,a,b,f,s,w){let d=new Path2D();d.ellipse(x,y,a,b,0,0,T);shape(d,f,s,w)}
 const dot=(x,y,a,f,s,w)=>oval(x,y,a,a,f,s,w)
 function gradient(g,colors){colors.forEach((a,i)=>Array.isArray(a)?g.addColorStop(...a):g.addColorStop(i/(colors.length-1),a));return g}
 const lin=(x,y,X,Y,...a)=>gradient(c.createLinearGradient(x,y,X,Y),a)
 const rad=(x,y,r,...a)=>gradient(c.createRadialGradient(x,y,0,x,y,r),a)
 function glow(x,y,a,b,col){S(x,y,a,b);dot(0,0,1,rad(0,0,1,col,col.slice(0,7)+'00'));R()}
 const gold=(a,b=-a)=>lin(a,0,b,0,'#905022','#e3a43e','#fff5bd','#ffc85d','#c07924','#ffdf7f','#ae6328')
 const ivory=a=>lin(-a,0,a,0,'#c18449','#ffeabd','#fff7db','#f2c588','#bea071','#926348')
 const jade=a=>lin(-a,0,a,0,'#063444','#119487','#21bca5','#057671','#054955','#032b41','#087774')
 const navy='#042638',honey='#ffda76',pale='#fff2bf'
 function trim(x,y,w,h){
   box(x-w/2,y,w,h,lin(0,y,0,y+h,'#fff8ce','#ffce6b','#c77d2e','#904522'),h*.29)
   box(x-w/2+1,y+1,w-2,h*.54,gold(x-w/2,x+w/2),h*.22)
 }
 function star(x,y,r,n,inner,f,angle=0,s,w){
   let p=new Path2D()
   for(let j=0;j<n*2;j++){let a=j*PI/n-PI*.5+angle,k=r*(j%2?inner:1);p[j?'lineTo':'moveTo'](x+k*cos(a),y+k*sin(a))}
   p.closePath();shape(p,f,s,w)
 }
 function spark(x,y,r,z=1){
   if(z<=.008)return
   S(x,y,r*z,r*z);fade(min(1,z*2))
   glow(0,0,3,3,'#ffbc357d')
   shape('M0 -1.4Q.1 -.12 .87 0Q.1 .12 0 1.4Q-.1 .12 -.87 0Q-.1 -.12 0 -1.4','#ffdf79')
   dot(0,0,.18,'#ffffe8');R()
 }
 function crescent(x,y,r){
   S(x,y,r/100,r/100,-.41)
   const p='M48 -88C-32 -119 -102 -60 -100 1C-99 79 -19 128 53 85Q84 67 96 35C30 107 -74 38 -44 -41Q-20 -97 48 -88Z'
   shape(p,lin(-71,-90,10,102,'#fff9ce','#f6bd47','#fff5ac','#eb9b26','#a44e16'),honey,2)
   line('M-78 46Q-123 -51 -16 -91','#fffce5',3)
   star(37,-12,34,5,.45,lin(23,-41,54,17,'#fff6b3','#f29420'),.41)
   R()
 }
 function arch(x,y,w,h){
   let p=new Path2D(),a=w/2,d=min(h*.7,w*.74)
   p.moveTo(x-a,y+h);p.lineTo(x-a,y+d)
   p.bezierCurveTo(x-a,y+d*.44,x-w*.18,y+d*.29,x,y)
   p.bezierCurveTo(x+w*.18,y+d*.29,x+a,y+d*.44,x+a,y+d)
   p.lineTo(x+a,y+h);p.closePath();return p
 }
 function mosaic(x,y,n){
   S(x,y,n/20)
   star(0,0,20,8,.64,'#064759',0,'#fcbb50',1.6)
   star(0,0,14,8,.54,'#0ca398',PI/8,pale,1.1);dot(0,0,4,honey);R()
 }
 function windowLight(x,y,w,h,detail=false){
   S(x,y)
   const a=w/2,p=arch(0,0,w,h)
   shape(arch(0,-6,w+11,h+7),navy,'#ffdb80',2.3)
   shape(p,lin(0,0,0,h,'#a14a17','#ffab2e','#fff6bb','#ffc54c','#f4891c'))
   S();c.clip(p)
   glow(0,h*.58,w,h*.57,'#ffffcfef')
   const g=detail?22:12
   for(let i=-w-h;i<w+h;i+=g){
     for(let d of [-1,1])line('M'+i+' 0l'+d*h*.61+' '+h,'#a34a16b0',detail?2:1.2)
   }
   for(let i of [-1,1])line('M'+i*w*.19+' 0v'+h,'#99531d',detail?4:1.8)
   if(detail){
     for(let i of [-1,1]){
       shape(arch(i*a*.5,h*.419,a*.84,h*.6),'#fea2113b','#9f4a16',4)
       dot(i*13,h*.77,6,gold(-22,22),'#854117',1.7)
     }
     box(-3,0,6,h,'#9f4a16');box(-1,3,2,h,pale)
     mosaic(0,h*.32,25)
   }
   S();fade((1-lit)*.88);box(-a,0,w,h,navy);R();R()
   line(p,'#f4ae40',2)
   S();fade(lit*(.81+.13*sin(t*2.37+x)))
   glow(0,h*.67,w*1.18,h*.87,'#ffbc394e');R()
   R()
 }

 // The scaled onion profile is shared by the central and satellite domes.
 function dome(x,y,k,main=false){
   S(x,y,k)
   const p=path('M0 0C-49 61 -300 81 -213 258L213 258C300 81 49 61 0 0Z')
   shape(p,lin(-236,0,236,0,'#00374a','#048f81','#28ccb0','#048b83','#034856','#052c47','#08817b'),'#ce9133',5)
   S();c.clip(p)
   glow(-90,103,200,134,'#8fffd992')
   box(-249,0,498,258,lin(0,40,0,258,'#08695c00','#053d4708','#011a37ab'))
   for(let i=-8;i<=8;i++){
     let a=sin(i*PI/18),q=new Path2D();q.moveTo(0,0);q.bezierCurveTo(a*49,61,a*300,81,a*213,258)
     line(q,'#002f4049',7);line(q,lin(0,0,0,260,'#f9c86e','#fff7b385','#e3be6872','#e3b957'),2.4)
   }
   for(let i=-7;i<=7;i++){
     let a=i*PI/15,b=sin(a)*227
     S(b,244,cos(a),1)
     shape('M-26 17Q-29 -5 -15 -14Q-1 -24 0 -39Q3 -22 15 -14Q29 -6 26 17',navy,honey,2.8)
     shape('M-9 3L0 -14L9 3L0 11Z','#25b5a3',honey,2)
     dot(0,-48,3.3,honey);R()
   }
   const z=(t-(main?2.05:2.47))*.68
   for(let start of [0,2.55]){
     let dx=(z-start)*690-405
     if(dx>-450&&dx<500)box(-250,0,500,260,lin(dx-110,0,dx+108,60,'#fffeca00','#fffeca49','#fffeca00'))
   }
   R()
   shape('M-88 48Q-31 25 0 -8Q31 25 88 48Q64 37 47 56Q25 45 0 74Q-25 45 -47 56Q-64 37 -88 48Z',gold(-85),'#ffe497',2.7)
   trim(0,253,452,19);trim(0,247,438,7)
   trim(0,-5,40,10)
   box(-4,-64,8,67,gold(-4))
   dot(0,-10,18,gold(-17));dot(0,-36,10,gold(-10))
   if(main){
     crescent(0,-104,58)
     spark(-41,-138,12,glint(2.07)+glint(6.45))
   }else {crescent(0,-96,45)}
   R()
 }
 function glint(at){return max(0,1-abs(t-at)*2.25)**2}
 function balcony(y,w){
   S(0,y,w/120)
   shape('M-36 35L-58 3H58L36 35Z',jade(53),honey,2)
   for(let j=-4;j<=4;j++)line('M'+j*12+' 1L'+j*8+' 29',honey,2.3)
   trim(0,26,82,8);trim(0,-3,128,12)
   for(let i=-5;i<=5;i++)box(i*10-2,-21,4,19,gold(-50),1)
   trim(0,-22,117,6);R()
 }
 function tower(){
   box(-43,539,86,376,ivory(43))
   box(-34,367,68,182,ivory(34))
   box(-28,316,56,74,jade(28))
   for(let i=-1;i<=1;i++)windowLight(i*17,327+abs(i)*4,9,39)
   balcony(384,105);balcony(554,131)
   for(let y of [408,422,490,505,604,689,708,869])trim(0,y,y>560?95:74,7)
   for(let [y,w,h] of [[438,16,43],[620,23,56],[746,26,87]])windowLight(0,y,w,h)
   for(let x of [-32,32])box(x,596,3,264,'#9162337d')
   dome(0,272,.18)
 }
 function arcade(){
   box(-418,657,836,250,ivory(418))
   for(let side of [-1,1]){
     S(310*side,0)
     box(-108,627,216,55,jade(110))
     for(let j=-3;j<=3;j++)windowLight(j*28,640,13,28)
     trim(0,673,231,15);trim(0,690,219,6)
     for(let j=-1;j<=1;j++){
       let x=j*70
       shape(arch(x,709,59,177),jade(113),'#b07730',3)
       windowLight(x,736+abs(j)*4,32,140)
       mosaic(x,709,8)
     }
     for(let i=-1.5;i<=1.5;i++){
       box(i*70-6,783,12,110,ivory(102),3)
       trim(i*70,777,17,8);trim(i*70,875,20,12)
     }
     R()
   }
 }
 function hall(){
   box(-202,528,404,379,ivory(202))
   box(-196,529,392,60,jade(196))
   for(let i=-6;i<=6;i++)windowLight(i*29,540,14,32)
   trim(0,584,428,16);trim(0,604,415,7)
   for(let d of [-1,1]){
     S(d*173,0)
     box(-18,611,36,282,ivory(20),4)
     for(let y of [621,634,840,854,882])trim(0,y,46,9)
     for(let y of [669,713,757,801])mosaic(0,y,14)
     R()
   }
   box(-154,615,308,291,'#012638',8,'#e8ac3a',5)
   box(-145,623,290,283,jade(150),3,'#ffd671',2)
   for(let d of [-1,1]){
     mosaic(110*d,663,25);mosaic(73*d,644,12);mosaic(125*d,704,11)
   }
   shape(arch(0,638,242,262),gold(-121),pale,3)
   shape(arch(0,651,217,249),navy,'#8a491b',3)
   shape(arch(0,668,189,233),'#086463',honey,3)
   windowLight(0,690,147,210,true)
   for(let d of [-1,1]){
     box(d*121-10,799,20,102,ivory(12),3)
     trim(d*121,794,26,13);trim(d*121,878,26,16)
   }
   S();fade(lit);glow(0,875,153,84,'#ffb83366');R()
 }
 function foundation(){
   shape('M-764 898L-659 931H659L764 898Z',jade(764))
   trim(0,891,1538,12);trim(0,925,1362,15)
   box(-707,938,1414,14,'#064553',6)
   trim(0,948,1450,8)
   for(let j=0;j<4;j++){
     let w=153+j*23,y=892+j*17
     box(-w,y,w*2,20,lin(0,y,0,y+20,'#ffebba','#ebba72','#92542a'),2)
     trim(0,y,w*2+6,5)
   }
   glow(0,909,174,53,'#ffdf7066')
 }
 function lamp(x,y,len,k,phase){
   let q=cue((len>40?1.32:1.08)+phase*.026,.78,(len>40?8.56:8.87)+phase*.022,.6)
   if(q<=0)return
   S(x,y,1,1,.084*sin(t*2.42+phase)+.18*(1-q)*sin(phase+1))
   fade(q)
   const h=len*q
   line('M0 0V'+h,'#d68b29',3)
   for(let i=0;i<h-6;i+=11)dot(0,i,2.3,pale)
   S(0,h,k*q)
   const v=.88+.12*sin(3.3*t+phase)
   glow(0,80,104*v,111*v,'#ffb32d6b')
   dot(0,5,8,navy,honey,3)
   shape('M-33 40Q-31 25 -13 21L0 10L13 21Q31 25 33 40Z',jade(32),honey,2)
   shape('M-31 46H31L24 116L0 138L-24 116Z',gold(-32),honey,2)
   shape('M-25 47H25L19 110H-19Z',rad(0,81,44,'#ffffef','#ffe179','#ff8d13'))
   for(let i of [-1,1])line('M'+i*15+' 47L'+i*12+' 112','#a7641d',3)
   trim(0,39,74,9);trim(0,109,60,9)
   shape('M-23 118L0 137L23 118Z',jade(20))
   dot(0,138,6,gold(-6))
   glow(0,80,70*v,70*v,'#ffe96a8c')
   star(0,81,13,8,.63,'#fffada')
   R();R()
 }
 function heavens(){
   let f=cue(.72,.83,9.24,.87)
   if(!f)return
   for(let side of [-1,1]){
     S(0,0,side,1);fade(min(1,f*2.5))
     for(let j=0;j<2;j++){
       let a=703-j*14,b=667-j*14
       let d=new Path2D();d.ellipse(0,830,a,b,0,-1.425*f,.098)
       line(d,j?'#e7a536':'#ffda74',j?1.65:4.2)
       if(j===0){
         for(let i=1;i<32.6*f;i++){
           const h=i/36*PI*.5
           dot((a-7)*cos(h),830-(b-7)*sin(h),i%4?1.7:3.7,honey)
         }
         spark(a*cos(1.425*f),830-b*sin(1.425*f),15,.73+.27*sin(t*2+side))
       }
     }
     R()
   }
   for(let d of [-1,1]){
     for(let [x,len,k,n] of [[312,57,.78,1],[592,24,.62,3]]){
       lamp(x*d,830-667*sqrt(1-(x/703)**2),len,k,n+d)
     }
   }
 }
 function palm(side){
   S(590*side,905,side,1)
   const trunk=path('M-24 0Q-30 -110 66 -218Q4 -106 14 0Z')
   shape(trunk,gold(-34,60),'#774127',3)
   S();c.clip(trunk)
   for(let j=0;j<11;j++)line('M'+(-38+j*j*.57)+' '+(-j*19)+'l33 12 52 -22','#7e4927',4)
   R()
   S(61,-212,1,1,.025*sin(t*2+side))
   for(let [rot,k] of [[-.51,.89],[.04,1],[.57,.77],[-.41,-.76],[.22,-.85],[.69,-.77],[1.06,.65]]){
     S(0,0,k,abs(k),rot*Math.sign(k))
     shape('M0 0Q87 -125 170 40Q85 -49 0 0Z',lin(0,-48,0,20,'#63cf95','#078579','#053749'),'#06464a',1.6)
     for(let i=1;i<=13;i++){
       let x=i*11,y=-1.04*x+.00745*x*x
       S(x,y,1,1,Math.atan(2*.00745*x-1.04))
       shape('M-8 0Q13 4 21 43Q3 12 -17 12Z',i%2?'#086358':'#068775')
       R()
     }
     line('M0 0Q85 -88 170 40','#add988',2);R()
   }
   R();R()
 }
 function leaves(side){
   S(590*side,899,side,1)
   for(let i=0;i<13;i++){
     S(i*10,0,1,1,-.91+i*.18+.038*sin(1.8*t+i))
     const h=65+51*sin(i*1.3)**2
     shape('M0 0Q-42 -40 0 -'+h+'Q40 -46 0 0Z',lin(-15,0,17,0,i%2?'#044958':'#087262',i%2?'#15b197':'#32aa70'))
     line('M0 0V-'+(h*.82),'#f1d2678f',1.65)
     R()
   }
   R()
 }
 function stars(){
   S();fade(cue(.72,1.34,9.01,.85))
   for(let i=0;i<76;i++){
     const d=i%2?-1:1,x=d*(122+652*rng()),y=131+447*rng(),a=rng()*T
     let b=.48+.42*sin(t*(1.4+rng()*1.4)+a)
     if((i%8===0)||(i%8===5))spark(x+sin(t+a)*9,y+cos(t*1.41+a)*12,6+rng()*10,.10+.76*b)
     else {S();fade(.25+.75*b);dot(x+13*cos(t*.91+a),y+26*sin(t*.88+a),1.4+rng()*2.4,honey);R()}
   }
   R()
 }
 function rise(q,base,travel,fn){
   if(q<=.001)return
   S();c.beginPath();c.rect(-885,65,1770,min(base,903)-65);c.clip()
   c.translate(0,travel*(1-q));fade(min(1,q*3.7))
   fn();R()
 }
 function scene(){
   seed=140925
   lit=cue(1.22,.98,8.91,.85)*(.946+.05*sin(2.03*t))
   stars();heavens()
   const wing=cue(.32,.93,9.43,.86),center=cue(.14,.9,9.62,.92)
   for(let d of [-1,1]){
     rise(cue(.46+.055*d,1.12,9.25+.04*d,1.06),904,711,()=>{S(d*486,0);tower();R()})
     rise(cue(.87,.83,9.19,.79),910,374,()=>palm(d))
     rise(cue(.73+.08*d,.99,9.16-.06*d,.84)*wing,627+310*(1-wing),222,()=>dome(d*311,510+310*(1-wing),.448))
   }
   rise(wing,910,310,arcade)
   rise(cue(.61,1.23,9.47,1.32)*center,533+430*(1-center),480,()=>dome(0,264+430*(1-center),1,true))
   rise(center,907,430,hall)
   for(let d of [-1,1])rise(cue(.78,.88,9.43,.7),902,141,()=>leaves(d))
   let q=cue(0,.72,299/30,.72)
   if(q>0){S(0,932-932*q,.19+.81*q,q);fade(q);foundation();R()}
   spark(-208,588,19,glint(2.38)+glint(6.58))
   spark(339,677,14,glint(4.26)+glint(7.62))
   spark(-477,381,13,glint(3.22)+glint(7.04))
 }
 return function draw(i,aa=2){
   t=i/30
   if(O.width!==1920){O.width=1920;O.height=1080}
   if(B.width!==1920*aa){B.width=1920*aa;B.height=1080*aa}
   c=B.getContext('2d')
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,B.width,B.height)
   c.scale(aa,aa);c.translate(960,0);c.lineJoin=c.lineCap='round'
   if(i>0&&i<299)scene()
   let dest=O.getContext('2d');dest.clearRect(0,0,1920,1080)
   dest.imageSmoothingEnabled=true;dest.imageSmoothingQuality='high'
   dest.drawImage(B,0,0,1920,1080)
   return O
 }
})()
