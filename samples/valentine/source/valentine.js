// Valentine Frame · a botanical border in ruby enamel and champagne gold
// 1080 x 1920 · 30 fps · 0 through 359
const draw=(()=>{
 const O=document.createElement('canvas'),B=document.createElement('canvas')
 const {PI,sin,cos,abs,sqrt,max,min,pow}=Math,TAU=2*PI
 let c,t
 function S(x=0,y=0,k=1,b=k,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(k,b)}
 const R=()=>c.restore(),fade=q=>c.globalAlpha*=max(0,min(1,q))
 function smooth(v){v=min(1,max(0,v));return v*v*(3-2*v)}
 // Compress only the staged reveals. Motion, sway and sparkle keep their normal clock.
 const IN=1, OUT=1, END=359/30, exitStart=12-OUT
 const cue=(start,d,end=END,last=d)=>{
   const enterTime=t*2.39/IN
   const leaveTime=(END-t)*(END-9.71)/(END-exitStart)
   return smooth((enterTime-start)/d)*smooth((leaveTime-(END-end))/last)
 }
 const pulse=(at,d)=>smooth(1-abs(t-at)/d)
 const path=p=>typeof p==='string'?new Path2D(p):p
 function art(p,f,s,w=1){p=path(p);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
 const line=(p,s,w)=>art(p,null,s,w)
 function oval(x,y,a,b,f,s,w){let p=new Path2D();p.ellipse(x,y,a,b,0,0,TAU);art(p,f,s,w)}
 function grad(g,cs){cs.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(cs.length-1),v));return g}
 const L=(x,y,u,v,...cs)=>grad(c.createLinearGradient(x,y,u,v),cs)
 const G=(x,y,r,...cs)=>grad(c.createRadialGradient(x,y,0,x,y,r),cs)
 const gold=()=>L(-75,-65,63,72,'#b5642e','#ffe9a5','#fffccd','#dc8954','#ffda83','#fff7cf','#ab4b25')
 const cream='#fff3cb',peach='#ffc188'
 function glow(x,y,w,h,col){S(x,y,w,h);oval(0,0,1,1,G(0,0,1,col,col.slice(0,7)+'00'));R()}
 function pearl(x,y,r){oval(x,y,r,r,G(x-r*.35,y-r*.44,1.57*r,'#fff','#ffecbf','#e9966d','#8c3951'),'#ffe6ac',.75)}
 function blink(x,y,r,q){
   if(q<.02)return
   S(x,y,r*q,r*q);fade(q*2)
   glow(0,0,2.55,2.55,'#ffaf687e')
   art('M0 -1.5 Q.08 -.12 .92 0 Q.09 .12 0 1.5 Q-.1 .12 -.92 0 Q-.09 -.13 0 -1.5','#ffebac')
   oval(0,0,.21,.21,'#ffffff');R()
 }
 const hp='M0 88 C-20 70 -99 19 -99 -32 C-99 -89 -31 -106 0 -58 C35 -106 99 -87 99 -32 C99 16 26 65 0 88Z'
 function heart(x,y,r,angle,q,phase,light=false){
   if(q<.01)return
   let v=q*r*.01*(1+.027*sin(t*3+phase)+.048*sin(PI*q))
   S(x,y,v*(.94+.06*cos(t*2.1+phase)),v,angle+.06*sin(t*2.3+phase)+.42*(1-q))
   fade(q*3)
   art(hp,gold(),'#a84d3e',3)
   S(0,0,.918)
   art(hp,light?L(-63,-81,40,82,'#fff7de','#ffb4c5','#fc7598','#dc315f','#f66881'):L(-68,-85,57,89,'#ffccc0','#fa4362','#df032f','#92012f','#fd3659'),cream,2.8)
   S();c.clip(path(hp))
   glow(-45,-32,70,75,light?'#fffbeac7':'#ff8998f5')
   glow(48,-37,55,61,'#ff9487ae')
   glow(2,50,57,32,'#ff985da3')
   line('M-81 -35 C-80 -58 -55 -74 -33 -61',L(-80,-36,-35,-70,'#fffbee27','#fffef6','#fff6e890'),8.8)
   oval(-79,-20,4.5,5.8,'#fff9efd7')
   line('M-83 1Q-57 42 0 78Q63 31 77 9','#ffdfbc77',3)
   const dx=((t*.36+phase*.133)%1)*900-300
   art(hp,L(dx-70,-30,dx+40,30,'#fff9ed00','#fff9ed78','#fff9ed00'))
   R();R()
   blink(65,-72,19,pow(max(0,sin(t*2.6+phase)),9))
   R()
 }
 const shades=[
 ['#670424','#ac0029','#e00840','#fa3051','#ff7780','#ffb696'],
 ['#aa1b48','#d53461','#fa6989','#ff9ba7','#ffd1bd','#fff3d8'],
 ['#ac1936','#de2a51','#f94b6d','#ff819e','#ffc1c5','#fff1dc']]
 function rose(x,y,r,phase,q,tone){
   if(q<.008)return
   let a=shades[tone],k=r*.00955*(.17+.83*q)*(1+.017*sin(2.5*t+phase))
   S(x,y,k,k,phase+.057*sin(1.6*t+phase)+.7*(1-q))
   fade(q*3)
   glow(0,8,113,110,'#5c0328e6')
   oval(0,0,77,78,a[0])
   // Folded petal tiers share a center. Each successive tier curls in a little later.
   for(let [j,n,size,tw] of [[0,7,1,0],[1,6,.797,.46],[2,5,.59,.83],[3,4,.417,1.39],[4,3,.274,1.7]]){
     let b=smooth((q-.042*j)/.83)
     for(let i=0;i<n;i++){
       let h=i*TAU/n+tw+(.93-b)*.55+.028*sin(phase+2.15*t+i*j)
       let f=size*(.96+.057*cos(23*i+j)),tilt=.85+.15*cos(h-phase)
       S(0,0,f*7/n*(.84+.16*b),f*(.72+.28*b)*tilt,h)
       let p='M-52 -55 C-66 -93 -32 -100 -13 -97 C9 -94 27 -115 46 -85 C58 -63 42 -48 24 -22 Q18 -48 -14 -46 Q-44 -44 -48 -14 Q-45 -38 -52 -55Z'
       art(p,L(-24,-101,0,-32,a[4],a[3],a[2],a[1],a[0]))
       art('M-53 -67 C-61 -92 -32 -100 -12 -97 Q4 -94 17 -101 C35 -106 50 -87 50 -69 C28 -99 14 -82 -11 -90 Q-44 -97 -53 -67Z',L(-50,-85,50,-85,a[2],a[5],a[4],a[3]))
       line('M-45 -26Q-22 -78 24 -29',L(-46,-58,23,-28,a[1],a[3],a[1]),2.5)
       R()
     }
   }
   oval(0,0,14,14,a[0])
   line('M-14 7C-29 -13 8 -24 13 -6C16 5 -3 9 -4 0Q-6 -5 2 -4',L(-8,-16,6,10,a[4],a[2],a[1]),5.7)
   R()
 }
 function blossom(x,y,r,a,q,pink=false){
   if(q<.01)return
   let k=q*r*.01
   S(x,y,k,k,a+1.24*(1-q)+.083*sin(t*2+a))
   fade(q*3);glow(0,0,122,122,'#75112aa6')
   for(let i=0;i<5;i++){
     S(0,0,1,1,i*TAU/5)
     art('M0 0C-69 -26 -53 -112 -4 -94Q3 -88 9 -95C55 -103 65 -31 0 0Z',L(0,-92,0,0,pink?'#ffdde0':'#fffef1',pink?'#fc8ca9':'#fff1d5',pink?'#d82966':'#ffab8a'),'#fff4d982',2)
     line('M0 -12Q6 -38 1 -71','#fffef299',3)
     R()
   }
   for(let i=0;i<9;i++)pearl(25*cos(i*TAU/9),25*sin(i*TAU/9),7)
   pearl(0,0,19);R()
 }
 function leaf(x,y,len,theta,q,type){
   if(q<.01)return
   let v=len/100
   S(x,y,q*q*v,q*v,theta+.065*sin(t*1.78+theta+x)+.30*(1-q))
   const cols=type===2?['#904126','#ec9c58','#fff4aa','#cc702b']:type?['#0c4540','#208374','#81bc94','#195c5c']:['#14373c','#2c6759','#61a486','#1b504e']
   art('M0 0Q-55 -48 2 -100Q47 -34 0 0Z',L(-24,-60,19,-60,cols[1],cols[2],cols[0],cols[1]))
   art('M0 0Q-9 -58 2 -100Q47 -34 0 0Z',L(0,-98,10,-14,cols[2],cols[1],cols[3]))
   line('M0 -2Q-7 -39 1 -90','#ffe398ab',1.4)
   for(let i=0;i<4;i++){
     let y=-18-i*12
     line('M-2 '+y+'q-12 -8 -17 -17 M-2 '+y+'q11 -7 18 -17','#ffeab050',1.15)
   }
   R()
 }
 function spray(x,y,a,len,q){
   if(q<.005)return
   S(x,y,q*len/140,q*len/140,a+.036*sin(t*1.65+y))
   line('M0 0Q-20 -55 0 -140',peach,2.5)
   for(let j=0;j<6;j++){
     let d=j%2?-1:1,yy=-19-18*j
     line('M-9 '+yy+'q'+d*12+' -8 '+d*23+' -25','#ffc683',1.7)
     pearl(-9+d*23,yy-25,7-j*.41)
   }
   pearl(0,-140,6.4);R()
 }
 function bouquet(x,y,sx,sy,id){
   S(x,y,sx,sy)
   let q=cue(.21+id*.14,.99,11.74-id*.12,1.02)
   for(const [x,y,l,a,h] of [
    [146,227,103,-.82,0],[198,195,82,.72,2],[220,207,97,1.16,0],
    [248,181,115,1.26,1],[266,178,109,1.93,0],[314,175,90,1.54,2],
    [188,233,106,2.36,1],[149,262,123,3.76,0],[138,265,110,2.93,1],
    [117,339,103,3.43,1],[121,325,99,2.76,2],[140,298,67,2.62,0]
   ])leaf(x,y,l,a,q,h)
   spray(239,202,1.87,138,q);spray(119,317,3.02,139,q)
   let b=cue(.41+.12*id,1.22,11.49-.12*id,1.08)
   let m=cue(.83+.10*id,1.01,11.21-id*.11,1.04)
   let rich=id===0||id===1
   rose(135,314,51,.1+id,m,rich?1:0)
   rose(271,188,57,.9+id,m,rich?2:0)
   rose(178,226,rich?94:84,.36+id,b,rich?0:1)
   let h=cue(1.07+id*.11,.76,10.91-id*.1,.77)
   blossom(227,297,30,1.32+id,h)
   blossom(103,277,21,2.25,h)
   blossom(258,248,22,.12,h,true)
   blossom(326,164,19,.51,h)
   blossom(151,367,17,.39,h,true)
   S(314,245,1,sy);heart(0,0,35,.28,h,1.9+id,!rich);R()
   S(120,415,1,sy);heart(0,0,31,-.34,h,4.6+id,rich);R()
   R()
 }
 // Start at opposite corners and trace the rails in both directions.
 function border(){
   let q=cue(0,1.78,359/30,1.73)
   if(q<.00001)return
   S();fade(min(1,10*q))
   for(let j=0;j<2;j++){
     S(540,960,1,1,j*PI)
     for(let n=0;n<2;n++){
       let a=440-n*14,b=794-n*15,r=108-n*10
       const g=L(-440,-750,435,812,'#a64a2c','#ffe7a2','#ffad73','#fff1a1','#ffb380','#fff1b8','#c6754c','#ffce82')
       for(let d of [1,-1]){
         let len=(b-r+PI*r/2+(d===1?2*(a-r):0)+2)*q
         let p=new Path2D()
         p.moveTo(-a+r,-b)
         p.lineTo(a-r,-b);p.arc(a-r,-b+r,r,-PI/2,0);p.lineTo(a,b-r)
         if(d===-1){
           p=new Path2D();p.moveTo(-a+r,-b);p.arc(-a+r,-b+r,r,-PI/2,-PI,true)
           p.lineTo(-a,b-r);p.arc(-a+r,b-r,r,PI,PI/2,true);p.lineTo(a-r,b)
         }
         // Each traced segment covers one rail up to the midpoint.
         c.setLineDash([len,5000])
         if(!n)line(p,'#853047',7.7)
         line(p,g,n?2.3:5.6)
         c.setLineDash([])
       }
     }
     R()
   }
   R()
 }
 function sideOrnaments(id){
   S(id?1080:0,0,id?-1:1,1)
   const k=cue(1.15+id*.045,.91,10.86-id*.045,.78)
   if(k>.004){
     S(107,960,k,k);fade(k*3)
     for(let dir of [-1,1]){
       S(0,0,1,dir)
       line('M-5 0C-80 92 78 180 16 272 Q-10 312 4 423',L(-35,12,15,417,'#ffd486','#ba5e44','#ffe7a4','#d97549','#ffe7a4'),3)
       for(let j=0;j<11;j++)pearl(0,149+j*30,j%3?3:5)
       leaf(0,48,76,2.66,k,2);leaf(0,61,56,3.66,k,1)
       leaf(4,373,65,2.59,k,1);leaf(6,367,56,3.76,k,2)
       blossom(3,354,24,id+3*dir,k,true)
       R()
     }
     R()
   }
   for(let j of [-1,0,1]){
     let q=cue(1.17+abs(j)*.3+.08*id,.84,10.9-abs(j)*.24,.82)
     let y=960+j*234+sin(t*1.81+j+id)*10
     heart(116+(j?11:1)+5*sin(t*2+j),y,j?29:43,j*.23,q,j*2+id*3,!!j)
   }
   R()
 }
 function necklace(){
   const q=cue(.8,1.14,11.17,1.12)
   if(q<.01)return
   for(let d of [-1,1]){
     S(540,167,d,1);fade(q)
     for(let j=0;j<2;j++){
       S(0,0,1,q*(1+j*.51))
       line('M0 0Q120 110 236 9',L(0,10,236,10,'#ffb781','#fff2b7','#ef9875','#ffe89d'),j?2:3.7)
       for(let i=1;i<14;i++){
         let u=i/14
         S(240*u-4*u*u,220*u*(1-u)+9*u*u,1,1/(1+j*.51));pearl(0,0,i%3?2.9:4.8);R()
       }
       R()
     }
     R()
   }
   S(540,167,1,1,.104*sin(2.14*t)+.32*(1-q))
   let y=q*89
   line('M0 0V'+y,peach,4);pearl(0,0,q*10)
   heart(0,y,59,0,cue(1.14,.89,10.91,.83),1)
   R()
 }
 function bow(){
   let q=cue(.96,1.07,11.05,.95)
   if(q<.006)return
   S(540,1708+20*(1-q),q,q,.023*sin(t*2))
   fade(q*3)
   for(let side of [-1,1]){
     S(0,0,side,1,.027*sin(t*2.13+side))
     art('M-5 5 C67 -9 110 70 180 17 L164 49 L191 65 Q122 92 69 51 Q29 21 1 33Z',L(0,0,166,84,'#bc093d','#ff7593','#ffd2bb','#ee3569','#960731','#f94c69'),peach,2.1)
     art('M0 0C48 -48 117 -101 132 -51Q171 76 0 17Z',L(35,-12,125,29,'#aa0331','#fb3860','#ff9ba2','#ff5170','#ae0539'),'#ffbe81',2.5)
     art('M8 10Q112 -3 135 -47 Q163 65 8 10Z',L(33,20,124,-8,'#ec3c66','#a1002c','#780325','#ed415e'),'#f88280',2)
     line('M37 -24Q91 -73 111 -67','#ffe0c8b0',3)
     R()
   }
   heart(0,0,51,0,1,2.47)
   R()
 }
 function finish(){
   for(let j=0;j<2;j++){
     S(540,960,1,1,PI*j)
     for(let [x,y,i] of [[-363,-788,0],[-198,-671,2],[-395,-451,1],[-435,-159,4],[-391,338,3],[104,-717,6],[-47,-744,7]]){
       let q=cue(1.3,.98,10.62,.91)*pow(max(0,cos(t*2+i*2.61+j*1.39)),5)
       blink(x,y,11+i*.78,q)
     }
     let f=cue(1.38,.77,10.67,.73)
     for(let i=0;i<11;i++){
       let u=(t*.154+i*.373+.44*j)%1
       const x=-394+14*cos(11*u+6*i),y=531-u*1080
       S();fade(f*sin(u*PI)**2)
       if(i%4===0){S(x,y,1,j?-1:1);heart(0,0,10,.35*sin(11*u),1,i,true);R()}
       else pearl(x,y,2.3+sin(i*8))
       R()
     }
     R()
   }
 }
 function scene(){
   border()
   necklace()
   sideOrnaments(0);sideOrnaments(1)
   bouquet(0,0,1,1,0);bouquet(1080,1920,-1,-1,1)
   bouquet(1080,0,-1,1,2);bouquet(0,1920,1,-1,3)
   bow();finish()
 }
 return function draw(frame,aa=2){
   t=frame/30
   if(O.width!==1080){O.width=1080;O.height=1920}
   if(B.width!==1080*aa){B.width=1080*aa;B.height=1920*aa}
   c=B.getContext('2d')
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,B.width,B.height)
   c.scale(aa,aa);c.lineCap=c.lineJoin='round'
   if(frame>0&&frame<359)scene()
   const dest=O.getContext('2d');dest.clearRect(0,0,1080,1920)
   dest.imageSmoothingEnabled=true;dest.imageSmoothingQuality='high'
   dest.drawImage(B,0,0,1080,1920)
   return O
 }
})()
