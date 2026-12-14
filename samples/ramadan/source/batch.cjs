const {spawn}=require('node:child_process'),path=require('node:path')
const dir=process.argv[2]
if(!dir)throw Error('node source/batch.cjs frames')
for(let k=0;k<4;k++){
 let ids=Array.from({length:75},(_,i)=>k+i*4)
 spawn(process.execPath,[path.join(__dirname,'render.cjs'),dir,...ids],{windowsHide:true,stdio:'inherit'}).on('exit',code=>{if(code)process.exitCode=code})
}

