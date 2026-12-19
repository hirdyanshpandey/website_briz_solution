import fs from 'node:fs'
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',woff2:'font/woff2',json:'application/json',xml:'application/xml'}
const files={}
const root='sites/briz/source'
for(const p of fs.readdirSync(root,{recursive:true})){
 const file=root+'/'+p
 if(!fs.statSync(file).isFile())continue
 const mime=types[p.split('.').at(-1)]||'text/plain; charset=utf-8'
 const data=fs.readFileSync(file,/^(image|font)/.test(mime)?'base64':'utf8')
 const key=('/'+p).replace(/\/index.html$/,'')||'/'
 files[key]=[mime,data]
}
fs.mkdirSync('edge/dist/server',{recursive:true})
fs.writeFileSync('edge/dist/server/index.js',fs.readFileSync('worker.mjs','utf8')+'\nconst files='+JSON.stringify(files))
console.log(Object.keys(files).length)
