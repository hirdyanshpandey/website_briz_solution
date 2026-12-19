import fs from 'node:fs'
const out='sites/briz/source',base='https://briz-solution.hirdyansh-pandey.chatgpt.site'
fs.cpSync('public',out,{recursive:true})
fs.mkdirSync(out+'/engine',{recursive:true})
for(const file of ['three.core.js','three.module.js'])fs.copyFileSync('node_modules/three/build/'+file,out+'/engine/'+file)
fs.copyFileSync('node_modules/three/LICENSE',out+'/engine/LICENSE.txt')
const get=async p=>{let res=await fetch('http://127.0.0.1:3197'+p);if(!res.ok)throw Error(p);return (await res.text()).replace(/https?:\/\/(?:localhost(?::\d+)?|[^/"']*preview\.chatgpt\.site)/g,x=>x.includes('localhost')||x.includes('preview.chatgpt.site')?base:x)}
fs.writeFileSync(out+'/briz-data.json',await get('/briz-data.json'))
let map=await get('/sitemap.xml')
let paths=[...map.matchAll(/<loc>([^<]+)/g)].map(m=>new URL(m[1]).pathname)
for(let p of paths){
 let h=(await get(p)).replace('<a href="/admin">Team login</a>','').replace('method="post" action="/enquiry"','action="mailto:info@solutionbriz.com" method="post" enctype="text/plain"').replace(/<button>(Submit|Request consultation)<\/button>/,'<p>Continue in your email app and press Send to reach info@solutionbriz.com.</p><button>Open email draft</button>').replace('We store the details','We receive by email the details').replace('We count page views and use a session cookie for team login.','')
 if(h.includes('/admin')||h.includes('localhost:')||h.includes('preview.chatgpt.site'))throw Error(p)
 for(let [,url] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g))if(!paths.includes(url.split('#')[0])&&!fs.existsSync(out+url))throw Error(url)
 fs.mkdirSync(out+p,{recursive:true});fs.writeFileSync(out+p+'/index.html',h)
}
fs.writeFileSync(out+'/sitemap.xml',map)
fs.writeFileSync(out+'/robots.txt',await get('/robots.txt'))
console.log(paths.length)
const legacy={ContactUs:'contact',career:'careers',blogs:'insights','Industry/Aviation/CaseStudy1':'case-studies','Industry/Aviation/CaseStudy2':'case-studies'}
const serviceMap={DigitalTransformation:'digital',Mobility:'mobile',InternetOfThings:'iot',Cloud_Infrastructure:'cloud',Augument_Reality_And_Virtual_Reality:'virtual-reality',EmbeddedSystem:'embedded',MachineLearningAndArtificialIntelligence:'ai'}
for(const [,route] of JSON.parse(fs.readFileSync('catalog.json')).nav){
 const [kind,k]=route.split('/')
 if(kind==='products')continue
 legacy[route]=kind==='Company'?'about':kind==='Industry'?'industries/'+(k==='Aviation'?'airlines':k.toLowerCase()):'solutions/'+(serviceMap[k]||k.toLowerCase())
}
for(const [old,dest] of Object.entries(legacy)){
 const anchor=({'Company/MissionAndVision':'#mission','Company/CorporatePhilosophy':'#quality','Company/Quality':'#quality','Company/MeetTheTeam':'#leadership','Company/Location':'#office'})[old]||''
 if(!paths.includes('/'+dest))throw Error(dest)
 fs.mkdirSync(out+'/'+old,{recursive:true})
 fs.writeFileSync(out+'/'+old+'/index.html',`<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/${dest}${anchor}"><link rel="canonical" href="${base}/${dest}"><a href="/${dest}${anchor}">Continue to Briz Solution</a>`)
}
console.log('Legacy routes:',Object.keys(legacy).length)
