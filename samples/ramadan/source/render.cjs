const fs=require('node:fs'),path=require('node:path')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const [dest,...list]=process.argv.slice(2)
if(!dest)throw Error('node source/render.cjs output-folder [indices]')
const source=fs.readFileSync(path.join(__dirname,'mosque.js'),'utf8')
const draw=new Function('document','Path2D',source+'\nreturn draw')({createElement:()=>createCanvas(1,1)},Path2D)
fs.mkdirSync(dest,{recursive:true})
for (let i of list.length?list.map(Number):Array.from({length:300},(_,i)=>i)){
 const canvas=draw(i,2)
 fs.writeFileSync(path.join(dest,String(i).padStart(4,'0')+'.png'),canvas.toBuffer('image/png'))
 if(i%24===0)console.log('Frame',i)
}





