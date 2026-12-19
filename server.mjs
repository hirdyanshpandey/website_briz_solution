import express from 'express'
import {DatabaseSync} from 'node:sqlite'
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto'
import fs from 'node:fs'
import helmet from 'helmet'
import {rateLimit} from 'express-rate-limit'
import {marked} from 'marked'
import sanitize from 'sanitize-html'
import multer from 'multer'
import nodemailer from 'nodemailer'
const app=express(), env=process.env, dir=env.DATA||'data', uploadDir=dir+'/uploads', base=env.SITE_URL||'http://localhost:3000'
fs.mkdirSync(uploadDir,{recursive:true,mode:0o700})
const db=new DatabaseSync(dir+'/site.db'), run=(s,...p)=>db.prepare(s).run(...p), all=(s,...p)=>db.prepare(s).all(...p), one=(s,...p)=>db.prepare(s).get(...p)
db.exec(`pragma journal_mode=WAL;
create table if not exists users(id integer primary key,name text unique,role text,salt text,hash blob,active integer default 1);
create table if not exists sessions(token text primary key,uid integer,expires integer);
create table if not exists posts(id integer primary key,kind text,owner integer,status text,draft text,live text,slug text unique,due integer,version integer default 0);
create table if not exists history(id integer primary key,pid integer,actor text,status text,note text,data text,time text default current_timestamp);
create table if not exists leads(id integer primary key,data text,status text default 'New',notes text default '',assignee text default '',time text default current_timestamp);
create table if not exists hits(path text primary key,n integer);
create table if not exists settings(k text primary key,v text);
create table if not exists alerts(id integer primary key,uid integer,msg text,time text default current_timestamp);`)
const token=()=>randomBytes(32).toString('hex'), roles=['Super Admin','CEO','Manager','Employee']
function user(name,role,password){
 const salt=token()
 run('insert into users(name,role,salt,hash) values(?,?,?,?)',name,role,salt,scryptSync(password,salt,64))
}
if(!one('select id from users')){
 const pw=env.ADMIN_PASSWORD||token().slice(0,20)
 if(pw.length<12||(!env.ADMIN_PASSWORD&&env.NODE_ENV==='production'))throw Error('Set ADMIN_PASSWORD with at least 12 characters')
 user('admin',roles[0],pw)
 if(!env.ADMIN_PASSWORD)fs.writeFileSync(dir+'/initial-password',pw,{mode:0o600})
 run("insert into posts(kind,owner,status,draft) values('case-studies',1,'Draft',?)",JSON.stringify({title:'Airbus A320 engineering training in virtual reality',summary:'VR-based engineering training for the Airbus A320 family.',client:'Air India and Vistara fleets',category:'Aviation training',body:'## Project overview\nBriz Solution developed virtual reality training for engineers working on the Airbus A320 family.'}))
}
const e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const iconCache=new Map()
const icon=i=>{if(!iconCache.has(i))iconCache.set(i,fs.readFileSync('node_modules/lucide-static/icons/'+i+'.svg','utf8').replace(/<!--[^]*?-->/g,''));return iconCache.get(i)}
const link=(url,label,cls='btn',ico='arrow-up-right')=>`<a class="${cls}" href="${e(url)}">${e(label)} ${ico?icon(ico):''}</a>`
const field=(name,label,value='',type='text',required=false)=>`<label>${e(label)}${required?' *':''}${type==='area'?`<textarea name="${name}" ${required?'required':''}>${e(value)}</textarea>`:`<input name="${name}" type="${type}" value="${e(value)}" ${required?'required':''}>`}</label>`
const select=(name,label,opts,v)=>`<label>${label}<select name="${name}">${opts.map(o=>`<option ${o===v?'selected':''}>${e(o)}</option>`).join('')}</select></label>`
const setting=(k,f='')=>one('select v from settings where k=?',k)?.v||f
const rich=x=>sanitize(marked.parse(x||''),{allowedTags:sanitize.defaults.allowedTags.concat(['img']),allowedSchemes:['https','mailto'],allowedAttributes:{a:['href'],img:['src','alt','title']}})
const isProd=env.NODE_ENV==='production'
app.use("/engine",express.static("node_modules/three/build"))
app.use("/uploads",express.static(uploadDir,{maxAge:isProd?'7d':0,dotfiles:'ignore',index:false}))
app.use(helmet({strictTransportSecurity:isProd,contentSecurityPolicy:{directives:{'upgrade-insecure-requests':isProd?[]:null,'img-src':["'self'",'data:','https:']}}}),express.static('public',{maxAge:isProd?'1d':0}),express.urlencoded({extended:false,limit:'1mb'}))
const originOk=q=>{
 const allow=new Set([q.headers.host,new URL(base).host,...(isProd?[]:['localhost:'+(env.PORT||3000),'127.0.0.1:'+(env.PORT||3000)])])
 try{if(q.headers.origin&&q.headers.origin!=='null')return allow.has(new URL(q.headers.origin).host)}catch{return false}
 try{if(q.headers.referer)return allow.has(new URL(q.headers.referer).host)}catch{return false}
 return q.headers['sec-fetch-site']==='same-origin'||(!isProd&&!q.headers.origin)
}
app.use((q,r,next)=>{
 if(q.method==='POST'&&!originOk(q))return r.sendStatus(403)
 q.sid=q.headers.cookie?.match(/(?:^|; )briz=(\w+)/)?.[1]||''
 q.u=one('select users.id,name,role from users join sessions on users.id=uid where token=? and expires>? and active=1',q.sid,Date.now())
 q.staff=q.u&&q.u.role!=='Employee'
 if(q.path.startsWith('/admin'))r.set({'Cache-Control':'no-store','X-Robots-Tag':'noindex'})
 next()
})
const solutions={
'virtual-reality':['VR & AR training','Let engineers explore aircraft systems and rehearse tasks in an immersive environment before stepping into the hangar.','vr-headset-hero','Start with one training objective. We map the task with instructors, build an interactive environment and review each scenario with subject experts.'],
'simulation':['Engineering simulation','Turn complex components and procedures into interactive 3D learning experiences.','vr-cockpit-render','Give learners a repeatable way to explore connections between controls and components. A guided simulation can pair spatial cues with instructor feedback.'],
'aviation-software':['Aviation software','Connect the people, records and tools behind aviation operations with custom applications.','aviation-banner','We trace how information moves between teams, prototype the most important workflows and connect them to existing systems.'],
'ai':['AI, ML & data engineering','Build data pipelines, forecasting models, document intelligence and AI assistants connected to business systems.','vr-training-engineer','Start with a narrow question, review the source data and test results alongside domain experts. Keep human review in critical decisions.'],
'cloud':['Cloud infrastructure','Plan secure access to applications and training materials across locations.','pilot-cockpit-vr','Review workloads and access needs before choosing hosting, backup and monitoring options.'],
'digital':['Digital transformation','Move manual handoffs into shared workflows that teams can track.','vr-cockpit-render','We work with front-line users to identify repeated work, test improvements and plan adoption.']}
Object.assign(solutions,{
automation:['Workflow automation','Automate routine tasks like invoice entry, stock updates and follow-up emails.','workflow','Show us one recurring task. We map the inputs and exceptions, connect the tools you already use and give your team a way to review errors.'],
web:['Web & mobile apps','Launch a website, add a booking form or build a complete customer app.','monitor-smartphone','We can start with a single page or improve an existing product. Bring a sketch or a list of changes, and we’ll help define the first release.'],
erp:['SAP & Salesforce','Connect sales, finance and operations with ERP and CRM integrations.','blocks','Keep order status and customer records consistent across teams. We map the records, configure permissions and test the flow with your users.'],
iot:['IoT & embedded systems','Connect equipment and sensors to dashboards, alerts and business applications.','cpu','Start with one device and a question about its performance. We can help with firmware, data collection and the interface your operators use.'],
devops:['DevOps & support','Fix a deployment issue, improve an existing app or automate software releases.','code-xml','Bring us a specific bug or a release process you want to improve. We review the environment and test changes before rollout.']})
const toolsList={automation:'workflow',web:'monitor-smartphone',ai:'bot',erp:'blocks',cloud:'cloud',iot:'cpu',devops:'code-xml',digital:'blocks'}
const u=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`
const serviceImages={
 'virtual-reality':u('1622979135225-d2ba269cf1ac'),
 simulation:u('1540962351504-03099e0a754b'),
 'aviation-software':u('1436491865332-7a61a109cc05'),
 ai:u('1677442136019-21780ecad995'),
 cloud:u('1451187580459-43490279c0fa'),
 digital:u('1519389950473-47ba0277781c'),
 automation:u('1518770660439-4636190af475'),
 web:u('1461749280684-dccba630e2f6'),
 erp:u('1460925895917-afdab827c52f'),
 iot:u('1558346490-a72e53ae2d4f'),
 devops:u('1605745341112-85968b19335b'),
 marketing:u('1533750349088-cd871a92f312'),
 sap:u('1551288049-bebda4e38f71'),
 oracle:u('1558494949-ef010cbdcc31'),
 salesforce:u('1552664730-d307ca884978'),
 metaverse:u('1617802690992-15d93263d3a9'),
 security:u('1550751827-4bd374c3f58b'),
 social:u('1611162617474-5b21e879e113'),
 enterprise:u('1504384308090-c894fdcc538d'),
 mobile:u('1512941937669-90a1b58e7e9c'),
 embedded:u('1581091226825-a6a2a5aee158'),
 aws:u('1544197150-b99a580bb7a8'),
 azure:u('1483478550801-ceba5fe50e8e'),
 gcp:u('1573164713988-8665fc963095'),
 guidewire:u('1450101499163-c8848c66ca85'),
 managed:u('1553877522-43269d4ea984')
}
function serviceTile(k){
 const [t,d]=solutions[k]
 const img=serviceImages[k]||'/city.webp'
 return `<a class="service serviceVisual reveal" href="/solutions/${k}"><div class="serviceThumb"><img loading="lazy" decoding="async" src="${img}" alt="${e(t)}"></div><div class="serviceBody">${icon(toolsList[k])}<h3>${t} ${icon('arrow-up-right')}</h3><p>${d}</p></div></a>`
}
const industries={
airlines:['Airlines','Give engineering teams consistent access to fleet-specific training.','aviation-banner', 'virtual-reality'],
mro:['Maintenance, repair & overhaul','Bring the hangar into the classroom with repeatable maintenance scenarios.','vr-training-engineer','simulation'],
aerospace:['Aerospace','Make complex systems easier to explain during design reviews and onboarding.','vr-cockpit-render','simulation'],
'aeronautical-engineering':['Aeronautical engineering','Connect theory with practice through interactive component visualizations.','pilot-cockpit-vr','simulation'],
training:['Aviation training','Give instructors a consistent environment for guided practice.','vr-headset-hero','virtual-reality'],
engineering:['Aircraft engineering','Support engineering teams with shared records and digital workflows.','aviation-banner','aviation-software'],
enterprise:['Enterprise operations','Connect applications across departments to reduce duplicate data entry.','vr-training-engineer','digital']}
import products from './products.mjs'
const source=JSON.parse(fs.readFileSync('catalog.json'))
const specialties={
marketing:['Digital marketing & SEO','Help customers discover your site in search and across social channels.','Discuss technical SEO, content, campaign reporting and the digital tools your marketing team needs.'],
sap:['SAP consulting','Plan an SAP S/4HANA migration or support an existing ECC landscape.','We work on Fiori interfaces, SAP ITSM, Focused Build, integration and application maintenance.'],
oracle:['Oracle','Connect Oracle business applications to your reporting and operational workflows.','Start with an integration review or bring a process that needs to move between systems.'],
salesforce:['Salesforce & CRM','Connect sales, marketing and service records with Salesforce.','We develop custom workflows and integrate social listening, marketing tools and customer records.'],
metaverse:['Metaverse & WebXR','Explore shared 3D spaces for demonstrations and training.','We design experiences for Meta Quest 3, HTC Vive and compatible WebXR browsers.'],
security:['Cybersecurity & VAPT','Review application and network security and prepare for compliance assessments.','Discuss vulnerability assessment, security operations and requirements for ISO 27001, SOC 2, GDPR and PCI DSS.'],
social:['Social media technology','Connect campaign data across Meta, TikTok, YouTube and LinkedIn.','Combine monitoring, AI-assisted reporting and CRM integration with digital marketing and SEO.'],
enterprise:['Java & .NET development','Build custom enterprise applications and integrations.','We design APIs, automate workflows and connect operational data to analytics tools.'],
mobile:['UI/UX & mobility','Design web, iOS and Android experiences around real user tasks.','From research and interface prototypes through cross-platform mobile delivery.'],
embedded:['Embedded systems','Develop firmware for connected equipment.','Integrate sensors, edge processing, PLCs and telemetry with dashboards and 3D visualizations.'],
aws:['Amazon Web Services','Plan cloud migrations, DevSecOps and cost reviews on AWS.','Workloads include EC2, Lambda, API Gateway, Control Tower, Glue, Redshift, EMR and OpenSearch.'],
azure:['Microsoft Azure','Modernize Microsoft workloads and deploy cloud applications.','Review access, data migration and deployment pipelines for your existing Microsoft environment.'],
gcp:['Google Cloud','Move applications and data workloads to Google Cloud.','Map workload dependencies and design deployment, monitoring and cost controls.']
}
for(const [k,[t,d,b]] of Object.entries(specialties)){solutions[k]=[t,d,'city',b];toolsList[k]=['aws','azure','gcp'].includes(k)?'cloud':'blocks'}
const sectors={
Agriculture:['Track field and supply data from farms through distribution.','iot'],
Healthcare:['Connect patient scheduling, administration and reporting.','web'],
EnergyAndUtilities:['Track consumption, monitor assets and plan maintenance.','iot'],
Telecom:['Coordinate service tickets, field work and customer records.','salesforce'],
Ecommerce:['Link online stores with stock, orders and fulfilment.','web'],
TravelAndHospitality:['Manage bookings and guest enquiries across channels.','mobile'],
Technology:['Build, test and deploy new software products.','devops'],
IndependentVendor:['Extend software products with APIs and mobile interfaces.','enterprise'],
Insurance:['Organize policy records and automate claims handoffs.','automation'],
Logistics:['Trace shipments, dispatches and warehouse movements.','iot'],
Manufacturing:['Connect shop-floor equipment to planning and maintenance.','embedded'],
Banking:['Bring financial workflows, reporting and access controls together.','security'],
PublicServices:['Create accessible citizen portals and document workflows.','digital'],
Retail:['Synchronize point of sale, inventory and customer records.','erp']}
for(let [name,path] of source.nav){
 let id=path.split('/')[1]
 if(sectors[id])industries[id.toLowerCase()]=[name,sectors[id][0],'city',sectors[id][1]]
}
import {portfolio,showcase,deck,projectResults} from './capabilities.mjs'
solutions.guidewire=['Guidewire ClaimCenter','Deliver commercial insurance claims workflows.','city','']
solutions.managed=['Managed services','Keep business systems running and prepare for interruptions.','city','']
for(const [,symbol,items] of portfolio)for(const [id,text] of items){
 solutions[id][3]+=' '+text
 toolsList[id]=symbol
}
const catalogs={solutions,industries}
const groups=[
 ['Aviation & XR','plane',['virtual-reality','simulation','aviation-software','metaverse']],
 ['AI & data','bot',['ai','digital']],
 ['Automation','workflow',['automation','enterprise']],
 ['Cloud','cloud',['cloud','aws','azure','gcp','devops','managed']],
 ['ERP & CRM','blocks',['erp','sap','salesforce','oracle','guidewire']],
 ['Apps & web','monitor-smartphone',['web','mobile','marketing','social']],
 ['IoT','cpu',['iot','embedded']],
 ['Security','shield-check',['security']]
]
const knowledge=[
 ...Object.entries(solutions).map(([id,[title,summary,,detail]])=>({id,title,summary,detail,url:'/solutions/'+id})),
 ...Object.entries(products).map(([id,d])=>({id,title:d.title,summary:d.description,detail:d.features.join(' · '),url:'/products/'+id})),
 ...Object.entries(industries).map(([slug,[title,summary,,service]])=>({id:'sector-'+slug,title,summary,detail:solutions[service][3],url:'/industries/'+slug})),
 ...[
 ['company','About Briz Solution','BrizSolution Technology Pvt. Ltd. builds aviation training, enterprise software, cloud systems, websites and mobile apps. Our founder and CEO is Amit Prajapati.','/about'],
 ['cases','Client work','Briz developed Airbus A320 family VR engineering training for the Air India and Vistara fleets. The portfolio also covers SAP support and Salesforce projects.','/case-studies'],
 ['training','Aviation training','Training areas include flight deck familiarisation, walk-around inspections, ground operations and MRO practice. Briz develops for Meta Quest 3, HTC Vive and WebXR.','/aircraft'],
 ['catalog','Bharuwa product catalogue','Browse 24 applications for banking, accounting, healthcare, education, inventory, agriculture and more.','/products'],
 ['careers','Careers','See current openings or contact the Briz team about opportunities.','/careers'],
 ['contact','Contact Briz','Call +91 9811736844 or email info@solutionbriz.com. Our office is at H-86, Sector 63, Noida, Uttar Pradesh 201301, India.','/contact'],
 ['map','Technology map','Explore eight technology areas, including automation, cloud, AI and virtual reality. Choose one to see what Briz can build.','/technology']
 ].map(([id,title,summary,url])=>({id,title,summary,url}))
]
app.get('/briz-data.json',(q,r)=>r.json({groups,knowledge}))
const points=groups.map((_,i)=>[50+34*Math.sin(i*Math.PI/4),50-38*Math.cos(i*Math.PI/4)])
const graph=`<section class="techroom"><div class="eyebrow">Briz Solution · Interactive guide</div><h1>Technology map</h1><div class="mapLayout"><div class="mesh"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${points.map(([x,y],i)=>`<path d="M50 50 L${x} ${y} L${points[(i+1)%8].join(' ')}"/><path class="pulse" d="M50 50 L${x} ${y}"/>`).join('')}</svg><div class="core"><img src="/briz.png" alt="Briz"></div>${groups.map(([label,ic],i)=>`<button data-group="${i}" class="node n${i}" aria-pressed="${!i}">${icon(ic)}${label}</button>`).join('')}</div>
<div class="capability"><div class="chips"></div><div aria-live="polite"><h2 id="capTitle"></h2><p id="capSummary"></p><p id="capDetail"></p></div><div class="actions"><button data-chat id="askTopic">${icon('sparkles')} Ask Briz</button><a id="capLink" class="text">View service ${icon('arrow-right')}</a></div></div></div></section>`
app.get('/technology',(q,r)=>page(q,r,'Technology map',graph+`<div class="stackVisual"><h2>Technology stack</h2><img loading="lazy" src="/deck/slide-05.jpg" alt="Enterprise and mobility technologies"><div>${link('/capabilities','Capabilities')}</div></div>`))
const guide=`<script defer src="/guide.js"></script><dialog id="guide" aria-label="Ask Briz">
<div class="guideTop"><div>${icon('sparkles')} Ask Briz<small>AI guide · Briz service catalogue</small></div><button id="resetChat">New chat</button><button id="dismiss" aria-label="Close chat">${icon('x')}</button></div>
<div id="thread" role="log" aria-live="polite"></div><div id="suggest"></div>
<div class="composer"><div class="speech"><select id="language" aria-label="Voice input language"><option value="en-IN">English</option><option value="hi-IN">हिन्दी</option><option value="es-ES">Español</option><option value="fr-FR">Français</option><option value="de-DE">Deutsch</option><option value="pt-BR">Português</option><option value="ar-SA">العربية</option></select><button id="read" aria-pressed="false">${icon('volume-2')} Read aloud</button></div>
<form id="ask"><button id="listen" type="button" aria-label="Voice input">${icon('mic')}</button><input name="question" autocomplete="off" aria-label="Ask a question" maxlength="600" placeholder="What would you like to build?" required><button aria-label="Send question">${icon('send')}</button></form>
<small id="notice" role="status">Voice input may use your browser’s speech service.</small>
<div class="actions"><button id="handoff">${icon('message-circle')} WhatsApp</button><button id="brief">Save brief ${icon('download')}</button></div></div>
<div id="review" hidden><h3>Continue on WhatsApp</h3><p>Review what you’ll share with Briz at +91 9811736844. Send it from WhatsApp when ready.</p><textarea aria-label="WhatsApp message" maxlength="1400"></textarea><div class="actions"><button id="cancelShare">Back</button><button id="share">Open WhatsApp ${icon('arrow-up-right')}</button></div></div></dialog>`
const logo='<a class="logo" href="/" aria-label="Briz Solution home"><img src="/briz.png" alt="Briz Solution" width="150" height="48"></a>'
const names={solutions:'Solutions',industries:'Industries','case-studies':'Case Studies',insights:'Insights',about:'About Us'}
const mega=k=>`<details><summary>${names[k]} ${icon('chevron-down')}</summary><aside><a href="/${k}">${icon('layout-grid')} All ${names[k]}</a>${Object.entries(catalogs[k]).map(([slug,[t,,,service]])=>`<a href="/${k}/${slug}">${icon(k==='solutions'?toolsList[slug]:toolsList[service]||'building-2')}<span>${t}</span></a>`).join('')}</aside></details>`
const nav=`${mega('solutions')}${mega('industries')}<a href="/products">Products</a><details><summary>Work ${icon('chevron-down')}</summary><aside><a href="/capabilities">${icon('layout-grid')}<span>Capabilities</span></a><a href="/technology">${icon('network')}<span>Tech Map</span></a><a href="/case-studies">${icon('briefcase')}<span>Case Studies</span></a><a href="/clients">${icon('handshake')}<span>Clients</span></a></aside></details><details><summary>Company ${icon('chevron-down')}</summary><aside><a href="/about">${icon('building-2')}<span>About Us</span></a><a href="/insights">${icon('book-open')}<span>Insights &amp; Blogs</span></a><a href="/careers">${icon('users')}<span>Careers</span></a></aside></details>`
const head=`<header>${logo}<nav>${nav}<a class="smallContact" href="/contact">Contact</a><a class="jobs" href="/careers">Careers</a></nav><div class="localeSwitch" translate="no"><button id="langToggle" aria-label="Language" aria-expanded="false" aria-controls="languages">${icon('globe')}<b id="languageCode">EN</b>${icon("chevron-down")}</button><div id="languages" hidden></div><select hidden id="siteLang" aria-label="Language"><option value="auto">Auto</option><option value="en">English</option><option value="hi">हिन्दी</option><option value="es">Español</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="ar">العربية</option></select></div><button data-chat class="assistantBtn">${icon('sparkles')} Ask Briz</button>${link('/contact','Contact','btn')}<button id="menu" aria-label="Menu">${icon('menu')}</button></header>`
const foot=`<section class="closing"><h2>Have a project in mind?</h2>${link('/book-consultation','Book a Consultation')}</section><footer>${logo}<a href="/careers">Careers</a><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a><a href="/admin">Team login</a><small>© ${new Date().getFullYear()} Briz Solution · Website by Hirdyansh Pandey</small></footer>`
function page(q,r,title,body,desc='',admin=false,ogImage='/hangar.webp'){
 if(!admin&&r.statusCode===200)run('insert into hits values(?,1) on conflict(path) do update set n=n+1',q.path)
 const home=q.path==='/'
 const metaDesc=desc||title+' · Aviation software and immersive engineering training from Briz Solution.'
 const ld=home?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'BrizSolution Technology Pvt. Ltd.',url:base,logo:base+'/briz.png',telephone:'+91-9811736844',email:'info@solutionbriz.com',address:{'@type':'PostalAddress',streetAddress:'H-86, Sector 63',addressLocality:'Noida',addressRegion:'Uttar Pradesh',postalCode:'201301',addressCountry:'IN'}})}</script>`:''
 r.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)} | Briz Solution</title><meta name="description" content="${e(metaDesc)}"><link rel="icon" type="image/png" sizes="64x64" href="/favicon.png"><link rel="apple-touch-icon" href="/favicon.png"><link rel="preconnect" href="https://images.unsplash.com" crossorigin><link rel="dns-prefetch" href="https://images.unsplash.com"><meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(metaDesc)}"><meta property="og:url" content="${e(base+q.path)}"><meta property="og:image" content="${e(base+ogImage)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(title)}"><meta name="twitter:description" content="${e(metaDesc)}"><meta name="twitter:image" content="${e(base+ogImage)}"><link rel="canonical" href="${e(base+q.path)}"><link rel="stylesheet" href="/main.css"><link rel="stylesheet" href="/inner.css"><link rel="stylesheet" href="/navigation.css">${ld}${admin?'':'<script defer src="/locale.js"></script>'}<script defer src="/site.js"></script></head><body class="${admin?'admin':home?'home':''}">${admin?'':head}<main>${body}</main>${admin?'':guide}${admin||home?'':foot}</body></html>`)
}
const section=(tag,title,body)=>`<section><div class="eyebrow">${e(tag)}</div><h1>${e(title)}</h1>${body}</section>`
const card=(url,title,summary,img,tag='')=>`<a class="card reveal" href="${e(url)}">${img?`<img loading="lazy" decoding="async" src="${e(img)}" alt="${e(title)}">`:''}<div><small>${e(tag)}</small><h3>${e(title)}${icon('arrow-up-right')}</h3><p>${e(summary)}</p></div></a>`
function cards(k,n=100){return Object.entries(catalogs[k]).slice(0,n).map(([s,[t,d,i]])=>toolsList[s]?serviceTile(s):card('/'+k+'/'+s,t,d,'/'+i+(i==='city'?'.webp':'.jpg'))).join('')}
const clients=[['Air India','logo_airIndia.png','Aviation'],['Vistara','vistara.png','Aviation'],['NEC','nec.png','Technology'],['BHEL','1200px-BHEL_logo.svg.png','Engineering'],['Kalpataru','kalpataru.png','Engineering'],['US Tech Solutions','logo_ustech.png','Technology'],['Noida International Airport','noidainternational.jpeg','Aviation'],['Aarav Solutions','aarav-solutions-logo-1.png','Technology'],['Alam Ship Management','logo_alamship.png','Engineering'],
['FilmFans','45.jpeg','Business'],['Pro Corporate League','1.png','Business'],['KRBL','1591171753344.jpeg','Business'],['Uniglobe Mod Travel','2.png','Business'],['Fareportal','295219712_o.jpg','Business'],['Ocean Travel','5555.jpeg','Business'],['IEC College','56.png','Engineering'],['Ithala','576.png','Business'],['Futops','dhgdh.png','Technology'],['WardWiz','ersrs.png','Technology'],['Media Mosaic','mediaaaa.png','Technology'],['PI Infotech','pi.png','Technology']]
const deckClients=[['IndiGo','indigo.jpg','Aviation'],['Air Botswana','botswana.jpg','Aviation'],['Indian Air Force','iaf.jpg','Aviation'],['Appinventiv','appinventiv.png','Technology'],['DataToBiz','datatobiz.jpg','Technology'],['Genesis','genesis.jpg','Technology'],['Games91','games.jpg','Business'],['Kuksons Electronics','kuksons.jpg','Engineering']]
const network=`<div class="deckNetwork"><h2>Partners</h2><div class="partners">${['Redington','Ingram','Digiglass','Ingrowlogy'].map(n=>`<div><img loading="lazy" src="/deck/${n.toLowerCase()}.jpg" alt="${n}"></div>`).join('')}</div></div>`
const partners=`<section id="clients"><div class="eyebrow">Our network</div><div class="row"><h2>Clients &amp; partners</h2><div class="filters">${['All','Aviation','Engineering','Technology','Business'].map((t,i)=>`<button data-sector="${t}" aria-pressed="${i===0}">${t}</button>`).join('')}</div></div><div class="partners">${clients.map(([name,img,sector])=>`<div data-industry="${sector}"><img loading="lazy" alt="${name}" src="/clients/${img}"></div>`).join('')}${deckClients.map(([name,img,sector])=>`<div data-industry="${sector}"><img loading="lazy" src="/deck/${img}" alt="${name}"></div>`).join('')}</div>${network}
<div class="project"><img loading="lazy" src="/vr-cockpit-render.jpg" alt="Virtual hands interacting with a simulated cockpit"><div><div class="eyebrow">Featured work · Aviation</div><h2>Airbus A320 engineering training in VR</h2><p>We developed virtual reality training for engineers working on the Airbus A320 family in the Air India and Vistara fleets.</p>${link('/book-consultation','Request a walkthrough')}</div></div></section>`
function feed(k,n=100){return all('select slug,live from posts where kind=? and live is not null order by json_extract(live,\'$.published\') desc limit ?',k,n).map(({slug,live})=>{let d=JSON.parse(live);return card('/'+k+'/'+slug,d.title,d.summary,d.cover,d.category)}).join('')}
const address=`<h3>BrizSolution Technology Pvt. Ltd.</h3><p>H-86, Sector 63, Noida, Uttar Pradesh 201301, India</p><div class="actions"><a href="tel:+919811736844">+91 9811736844</a><a href="mailto:info@solutionbriz.com">info@solutionbriz.com</a>${link('https://api.whatsapp.com/send?phone=919811736844','WhatsApp')}</div>`
import {interiors} from "./inner.mjs"
const design=interiors({e,icon,link,source,groups,solutions,address,rich})
const training='<p>Our XR team develops for Meta Quest 3, HTC Vive and WebXR. Briz reports 200 AR/VR applications delivered, a library of 5,000 3D assets and 25+ XR specialists.</p>'+source.training.map(([t,d])=>`<details><summary>${e(t)}</summary><p>${e(d)}</p></details>`).join('')
const cases=source.cases.map(([platform,t,d,items])=>`<details><summary>${e(platform)} · ${e(t)}</summary><p>${e(d)}</p><ul>${items.map(x=>`<li>${e(x.replace(/^•/,'').trim())}</li>`).join('')}</ul></details>`).join('')
const productPalette=[
 '1554224155-6726b3ff858f','1553413077-190dd305871c','1576091160550-2173dba999ef','1503676260728-1c00da094a0b',
 '1500937386664-56d1dfef3854','1454165804606-c3d57bc86b40','1556742049-0cfed4f6a45d','1521791136064-7986c2920216',
 '1586528116311-ad8dd3c8310d','1551434678-e076c223a692','1531482615713-2afd69097998','1563986768609-322da13575f3',
 '1542744173-8e7e53415bb0','1581092918056-0c4c3acd3789','1522071820081-009f0129c71c','1560472354-b33ff0c44a43',
 '1486406146926-c627a92ad1ab','1573496359142-b8d87734a5a2','1517245386807-bb43f82c33c4','1559526324-4b87b5e36e44',
 '1526304640581-d334cdbbf45e','1590650153855-d9e808231d41','1532094349884-543bc11b234d','1497366216548-37526070297c'
]
const productCards=Object.entries(products).map(([k,d],i)=>card('/products/'+k,d.title,d.description,u(productPalette[i%productPalette.length]),d.category)).join('')
const productPaths=Object.keys(products).map(k=>'products/'+k)
app.get('/capabilities',(q,r)=>page(q,r,'Capabilities',showcase(icon,solutions,link)+deck(icon)))
app.get('/products',(q,r)=>page(q,r,'Bharuwa products',design.ribbon('Product gallery','Bharuwa Solutions','<p>Browse 24 products for finance, warehouses, healthcare, education, agriculture and more.</p>','cubes')+'<section class="products"><input id="search" type="search" placeholder="Search products by name or business need" aria-label="Search products"><p id="empty" hidden>No matching products.</p><div class="grid">'+productCards+'</div></section>'))
for(const [k,d] of Object.entries(products))app.get('/products/'+k,(q,r)=>page(q,r,d.title,design.ribbon(d.category,d.title,`<p>${e(d.overview||d.description)}</p>`,'cubes',link('/contact','Discuss your project'))+`<div class="productBody"><h2>Features</h2><div class="features">${d.features.map(f=>`<span>${icon('check-check')}${e(f)}</span>`).join('')}</div><div class="grid">${d.keyModules.map(x=>`<div><h3>${e(x.name)}</h3><p>${e(x.desc)}</p></div>`).join('')}</div><h2>Benefits</h2><ul>${d.benefits.map(x=>`<li>${e(x)}</li>`).join('')}</ul><div class="actions">${link('/contact','Discuss '+d.title)}${link('/products','All products','text')}</div></div>`,d.description))
const rooms=[
 ['Hangar','Aviation technology','Inside','Briz Solution.','Step into an A320 training session, then see how we connect factory equipment, automate approvals and build business software.','hangar','Explore aircraft','/aircraft'],
 ['Flight deck','A320 family','Take the','pilot’s seat.','Explore a virtual cockpit, from instrument familiarisation to hand-tracked procedures.','cockpit','Training modules','/solutions/virtual-reality'],
 ['Engineering','Maintenance & inspection','Inside the','airframe.','Walk around an A320, inspect the landing gear and rehearse oil servicing in a virtual hangar.','turbine','Explore engineering','/aircraft'],
 ['VR lab','Aviation training','Practice in','virtual reality.','We developed VR engineering training for the Airbus A320 family across the Air India and Vistara fleets.','headset','View case studies','/case-studies'],
 ['Technology','Software & automation','Beyond','aviation.','Start with a website fix, connect a production line to live dashboards or bring sales and inventory together in one system.','city','Technology map','/technology'],
 ['Products','Bharuwa Solutions','Business','applications.','Browse 24 products for finance, warehouses, healthcare, education, agriculture and more.','cubes','Browse products','/products'],
 ['Network','Clients & partners','Our global','network.','Meet the organizations featured in our work across aviation, engineering, technology and business services.','globe','View partners','/clients'],
 ['Studio','BrizSolution Technology Pvt. Ltd.','Meet the','team.','Get to know our leadership, visit our Noida office or tell us about a project of any size.','studio','About Briz','/about']]
const tour=`<div class="tour"><div class="stage">
${rooms.map(([name,tag,a,b,d,img,label,url],i)=>`<article class="exhibit" id="room-${i}" ${i?'inert':''}><img class="panorama" src="/${img}.webp" alt="" fetchpriority="${i?'low':'high'}"><div class="caption"><div class="eyebrow">${tag}</div><h1>${a}<br><em>${b}</em></h1><p>${d}</p><div class="actions">${i===0?`<button class="go" data-go="1">Begin tour ${icon('arrow-right')}</button>`:''}${link(url,label,i===0?'btn glass':'btn')}${i===4?link('/industries','Industries','btn glass'):i===7?link('/contact','Contact us','btn glass'):''}</div></div></article>`).join('')}
<div class="orbit" aria-hidden="true"></div>
<div class="hud"><button class="prev" aria-label="Previous room">${icon('arrow-left')}</button><div class="steps">${rooms.map(([t],i)=>`<button data-go="${i}" aria-label="Room ${i+1} · ${t}" aria-pressed="${i===0}"><small>0${i+1}</small> ${t}</button>`).join('')}</div><button class="next" aria-label="Next room">${icon('arrow-right')}</button></div>
<div class="hint"><span aria-live="polite" id="position">01 / 08 · Hangar</span><span>Scroll to explore ${icon('arrow-down')}</span><small class="siteCredit">Website by Hirdyansh Pandey</small><button hidden id="xr">Enter VR</button></div>
</div></div><dialog id="panel"><div class="bar"><button id="back">← Back</button><button data-chat>Ask Briz</button><button id="exit">Return to tour ×</button></div><div id="inside"></div></dialog>`
app.get('/',(q,r)=>page(q,r,'Briz virtual showroom',tour.replace('Inside<br><em>Briz Solution.</em>',e(setting('headline','Inside|Briz Solution.')).replace('|','<br><em>')+'</em>').replace('Step into an A320 training session, then see how we connect factory equipment, automate approvals and build business software.',e(setting('intro','Step into an A320 training session, then see how we connect factory equipment, automate approvals and build business software.')))))
app.get('/clients',(q,r)=>page(q,r,'Clients and partners',partners))
app.get('/aircraft',(q,r)=>page(q,r,'Aircraft explorer',`<section class="dark explorer"><div><div class="eyebrow">Interactive aircraft</div><h2>Explore the aircraft</h2><p>Choose a training area to see how engineers can explore it in a virtual environment.</p>
${[['Flight deck','Identify controls and instruments in a virtual cockpit.'],['Engine','Explore the layout of a turbofan and its surrounding components.'],['Airframe','Practice a guided walkaround in a virtual hangar.']].map(([t,d],i)=>`<button class="zone" data-zone="${i}" aria-pressed="${!i}"><span>0${i+1}</span>${t}<small>${d}</small></button>`).join('')}
${link('/solutions/virtual-reality','Explore VR training','text')}</div><div id="viewer"><img src="/jet.webp" loading="lazy" alt="Passenger aircraft"><button id="wire">Wireframe</button></div></section>
 <section><h2>Training modules</h2>${training}</section>`))
for(const [k,list] of Object.entries(catalogs)){
 app.get('/'+k,(q,r)=>page(q,r,names[k],design.ribbon('Briz Solution',names[k],'<p>'+ (k==='industries'?'Explore the sectors we work in and the technology behind them.':'From a single workflow to a complete training environment, find the right expertise for your project.')+'</p>',k==='industries'?'globe':'city')+(k==='solutions'?design.chart:'')+section('Explore',names[k],'<div class="grid directory">'+cards(k)+'</div>')))
 for(const [slug,[title,desc,img,detail]] of Object.entries(list))app.get('/'+k+'/'+slug,(q,r)=>page(q,r,title,design.service(k,slug,title,desc,detail,`${slug==='virtual-reality'?training:slug==='airlines'||slug==='aviation-software'?'<h2>Airline operations</h2><p>Briz works across passenger service systems, cargo and crew operations, revenue management, loyalty programmes and e-commerce. Integration projects can connect the passenger journey with commercial and back-office systems.</p>':slug==='cloud'?['aws','azure','gcp'].map(k=>link('/solutions/'+k,solutions[k][0],'line')).join(''):''}<details><summary>How do we start a project?</summary><p>Share your current workflow, audience and goals. We’ll identify a first scenario to prototype with your team.</p></details>`),desc))
}
function article(d){return section(d.category||'Briz Solution',d.title,`<div class="reading"><small>${e(d.author)} · ${Math.max(1,Math.ceil((d.body||'').split(/\s+/).length/200))} min read</small><p>${e(d.summary)}</p>${d.cover?`<img src="${e(d.cover)}" alt="${e(d.alt)}">`:''}${rich(d.body)}${['client','challenge','solution','technology','results'].map(k=>d[k]?`<h3>${k.toUpperCase()}</h3><p>${e(d[k])}</p>`:'').join('')}</div>`)}
const kinds=['insights','case-studies','careers']
names.careers='Careers'
for(let k of kinds){
 app.get('/'+k,(q,r)=>{let items=feed(k);page(q,r,names[k],design.ribbon('Briz Solution',names[k],'',k==='case-studies'?'cockpit':k==='careers'?'studio':'globe')+`<section class="stories">`+(items?`<input id="search" placeholder="Search ${names[k]}" aria-label="Search"><div class="grid">${items}</div><p id="empty" hidden>No matches found.</p>`:k==='careers'?'<p>We hire based on skills and experience. Our teams share knowledge, make time for learning and support a healthy balance between work and life.</p><p>No current openings.</p>':k==='insights'?'<p>Our editorial team is preparing new articles. Explore our technology in the meantime.</p>'+link('/solutions','Explore solutions'): '')+(k==='case-studies'?projectResults(true)+link('/book-consultation','Request a walkthrough')+'<h2>More enterprise projects</h2>'+cases:'')+'</section>')})
 app.get('/'+k+'/:slug',(q,r,next)=>{let p=one('select live from posts where kind=? and slug=?',k,q.params.slug);if(!p?.live)return next();let d=JSON.parse(p.live);page(q,r,d.seo||d.title,article(d)+(k==='careers'?section('Careers','Apply',form('Application · '+d.title)):''),d.meta||d.summary)})
}
const pages={about:['About us','Founded in 2015 in Noida, Briz Solution builds software for the people who maintain aircraft, run factories and serve customers. Our teams design and test applications, connect them to existing systems and support them after launch.'],'privacy-policy':['Privacy policy','The hosting network uses your IP country to suggest a language. We save manual language choices in your browser. We store the details you submit to respond to enquiries and applications. Authorized management can review these records. Use our contact form to request access or deletion. We count page views and use a session cookie for team login.'],terms:['Terms of use','This site provides general information. Training examples do not replace approved aircraft documentation, certified instruction or operational procedures.']}
for(let [k,[title,body]] of Object.entries(pages))app.get('/'+k,(q,r)=>page(q,r,title,k==='about'?design.about(setting(k,body)):section('Briz Solution',title,`<div class="reading">${rich(setting(k,body))}</div>`)))
const statuses=['New','Contacted','Qualified','Meeting Scheduled','Proposal Sent','Negotiation','Won','Lost']
function form(kind){return `<form method="post" action="/enquiry"><input type="hidden" name="kind" value="${e(kind)}"><div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="pair">${field('name','Full name','','text',true)+field('email','Business email','','email',true)+field('company','Company')+field('phone','Phone','','tel')+field('country','Country')+field('industry','Industry')+select('service','Interested in',['General enquiry','Small task or bug fix',...Object.values(solutions).map(s=>s[0])])+field('date','Preferred meeting date','','date')+field('budget','Budget')+field('portfolio','Portfolio or résumé URL','','url')}</div>${field('message','What would you like to build, fix or automate?','','area',true)}<label><input type="checkbox" required name="consent"> I agree to the <a href="/privacy-policy">privacy policy</a> and being contacted.</label><button>${kind==='Consultation'?'Request consultation':'Submit'}</button></form>`}
for(let [url,title,kind] of [['/contact','Discuss your project','Enquiry'],['/book-consultation','Book a consultation','Consultation']])app.get(url,(q,r)=>page(q,r,title,`<section class="connect"><div><div class="eyebrow">Contact us</div><h1>${title}</h1><p>Share a few details. Our team will follow up to confirm next steps.</p><img class="deckContact" src="/deck/contact.jpg" alt="">${address}</div>${form(kind)}</section>`))
const mail=env.SMTP_URL&&nodemailer.createTransport(env.SMTP_URL)
app.post('/enquiry',rateLimit({limit:8,windowMs:600000}),(q,r)=>{
 let d=q.body
 if(d.website)return r.redirect(303,'/thanks')
 if(!d.name||!d.message||!d.consent||!/^\S+@[^\s@]+\.\w+$/.test(d.email)||JSON.stringify(d).length>12000)return r.sendStatus(400)
 d.source=q.get('Referer')||''
 run('insert into leads(data) values(?)',JSON.stringify(d))
 notify(null,'New enquiry received')
 if(mail)for(let to of [env.MANAGEMENT_EMAIL,d.email].filter(Boolean))mail.sendMail({to,from:env.FROM,subject:'Briz Solution enquiry',text:to===d.email?'Thank you. Our team received your request.':'A new request is available in the admin portal.'}).catch(()=>console.warn('Email delivery failed'))
 r.redirect(303,'/thanks')
})
app.get('/thanks',(q,r)=>page(q,r,'Thank you',section('Request received','Thank you','<p>Our team has received your details.</p>'+link('/','Back home'))))
function notify(uid,msg){for(let u of all("select id from users where active=1 and (role!='Employee' or id=?)",uid))run('insert into alerts(uid,msg) values(?,?)',u.id,msg)}
app.get('/admin/login',(q,r)=>page(q,r,'Team login',`<section>${logo}<form method="post" action="/admin/login"><h2>Team login</h2>${q.query.error?'<p class="loginError" role="alert">Invalid username or password. Please try again.</p>':''}${field('name','Username','','text',true)+field('password','Password','','password',true)}<button>Sign in</button></form></section>`,'',true))
app.post('/admin/login',rateLimit({limit:15,windowMs:600000}),(q,r)=>{
 const name=String(q.body.name||'').trim(), password=String(q.body.password||'')
 const u=one('select * from users where active=1 and name=?',name)
 if(!u||!password||!timingSafeEqual(u.hash,scryptSync(password,u.salt,64)))return r.redirect('/admin/login?error=1')
 let id=token()
 run('insert into sessions values(?,?,?)',id,u.id,Date.now()+28800000)
 r.cookie('briz',id,{httpOnly:true,sameSite:'lax',secure:base.startsWith('https'),maxAge:28800000}).redirect('/admin')
})
app.use('/admin',(q,r,next)=>q.u?next():r.redirect('/admin/login'))
app.post('/admin/logout',(q,r)=>{run('delete from sessions where token=?',q.sid);r.clearCookie('briz').redirect('/')})
function panel(q,r,title,content){
 let links={'':'Dashboard',blogs:'Blogs',notifications:'Notifications',...(q.staff?{reviews:'Review queue','case-studies':'Case studies',careers:'Careers',leads:'Enquiries',analytics:'Analytics',settings:'Website',history:'Activity'}:{}),...(q.u.role===roles[0]?{users:'Users'}:{})}
 page(q,r,title,`<div class="panel"><aside>${logo}<p>${e(q.u.name)} · ${q.u.role}</p>${Object.entries(links).map(([url,t])=>`<a href="/admin/${url}">${t}</a>`).join('')}<form method="post" action="/admin/logout"><button>Sign out</button></form></aside><section><h2>${e(title)}</h2>${content}</section></div>`,'',true)
}
const staff=(q,r,next)=>q.staff?next():r.sendStatus(403)
const owned=(q,id)=>one('select * from posts where id=? and (owner=? or ?=1)',id,q.u.id,+!!q.staff)
const queue=['Submitted','In review','Resubmitted']
app.get(['/admin','/admin/dashboard','/admin/blogs','/admin/reviews','/admin/case-studies','/admin/careers','/admin/notifications'],(q,r)=>{
 let k=q.path.split('/')[2]||'dashboard'
 if(!q.staff&&!['dashboard','blogs','notifications'].includes(k))return r.sendStatus(403)
 let items=all('select posts.*,name from posts join users on users.id=owner where owner=? or ?=1 order by posts.id desc',q.u.id,+!!q.staff)
 let notes=all('select * from alerts where uid=? order by id desc limit 20',q.u.id).map(a=>`<p>${e(a.msg)} · ${a.time} UTC</p>`).join('')||'No notifications yet.'
 if(k==='notifications')return panel(q,r,'Notifications',notes)
 let kind=k==='blogs'?'insights':k
 let list=items.filter(p=>k==='dashboard'||p.kind===kind||k==='reviews'&&queue.includes(p.status))
 panel(q,r,k==='blogs'?'Blogs':k==='reviews'?'Review queue':names[k]||'Dashboard',`${k==='dashboard'?`<p>${items.filter(p=>p.live).length} live · ${items.filter(p=>queue.includes(p.status)).length} awaiting review · ${items.filter(p=>p.status==='Scheduled').length} scheduled</p>`:''}
 ${k==='reviews'?'':link('/admin/new/'+(kinds.includes(kind)?kind:'insights'),'New '+(kind==='case-studies'?'case study':kind==='careers'?'opening':'blog'))}
 ${list.map(p=>`<a class="line" href="/admin/edit/${p.id}"><span>${e(JSON.parse(p.draft).title)}<small> · ${e(p.name)}</small></span><small>${p.status}${p.live&&p.status!=='Published'?' · earlier version live':''}</small></a>`).join('')||'<p>No entries yet.</p>'}${k==='dashboard'?'<h3>Notifications</h3>'+notes:''}`)
})
app.get(['/admin/new/:kind','/admin/edit/:id'],(q,r)=>{
 const p=q.params.id?owned(q,q.params.id):{kind:q.params.kind,status:'Draft',draft:'{}',version:0}
 if(!p||!kinds.includes(p.kind)||(!q.staff&&p.kind!=='insights'))return r.sendStatus(403)
 const d=JSON.parse(p.draft),cs=p.kind==='case-studies'
 const actions=available(p,q.staff)
 const history=all('select * from history where pid=? order by id desc',p.id||0).map(a=>`<details><summary>${a.time} · ${e(a.actor)} · ${a.status}</summary><p>${e(a.note)}</p>${article(JSON.parse(a.data))}</details>`).join('')
 panel(q,r,names[p.kind]+' / '+p.status,`<form id="editor" method="post" enctype="multipart/form-data" action="/admin/save/${p.id||0}"><input type="hidden" name="version" value="${p.version}"><input type="hidden" name="kind" value="${p.kind}">
 ${field('title','Title',d.title,'text',true)+field('summary','Summary',d.summary)+field('category','Category',d.category)+field('tags','Tags',d.tags)}
 <div class="actions">${['**Bold**','## Heading','*Italic*','[Link](https://)','- List','> Quote'].map(x=>`<button type="button" data-mark="${x}">${x.split('(')[0]}</button>`).join('')}</div>
 ${field('body','Article · Markdown supported',d.body,'area')}
 ${cs?['client','challenge','solution','technology','results'].map(k=>field(k,k,d[k],'area')).join('')+'<label><input name="rights" type="checkbox"> I verified publication and client permissions</label>':''}
 ${field('image','Cover image · JPEG, PNG or WebP, max 5 MB','','file')+field('alt','Image description',d.alt)+field('slug','URL slug',p.slug||d.slug)+field('seo','SEO title',d.seo)+field('meta','Meta description',d.meta)+field('note','Feedback or review notes','','area')}
 ${q.staff?field('due','Publish at (UTC)',p.due?new Date(p.due).toISOString().slice(0,16):'','datetime-local'):''}
 <div class="actions"><button name="action" value="Preview" formtarget="_blank">Preview</button>${actions.map(a=>`<button name="action" value="${a}">${a}</button>`).join('')}</div><small id="saved"></small></form><h3>Revision history</h3>${history}`)
})
function available(p,staff){
 let a=staff||!queue.includes(p.status)&&!['Scheduled','Approved'].includes(p.status)?['Save draft','Submit']:[]
 if(staff){
 if(queue.includes(p.status))a.push('Review','Request changes','Reject','Approve')
 a.push('Publish','Schedule')
 if(p.live||p.status==='Scheduled')a.push('Archive')
 }
 return a
}
app.post('/admin/save/:id',multer({limits:{fileSize:5242880}}).single('image'),(q,r)=>{
 const b=q.body,a=b.action,p=q.params.id==='0'?{kind:b.kind,status:'Draft',owner:q.u.id,version:0,draft:'{}'}:owned(q,q.params.id)
 if(!p||!kinds.includes(p.kind)||(!q.staff&&p.kind!=='insights')||(!available(p,q.staff).includes(a)&&a!=='Preview'))return r.sendStatus(403)
 if(+b.version!==p.version)return r.status(409).send('This draft has changed. Reload to see the latest version.')
 if(!b.title?.trim()||(['Reject','Request changes'].includes(a)&&!b.note?.trim()))return r.status(400).send('Title and feedback for revision or rejection are required. Go back to continue.')
 let d={author:one('select name from users where id=?',p.owner).name,cover:JSON.parse(p.draft).cover||''}
 for(let key of ['title','summary','category','body','tags','slug','alt','seo','meta',...(p.kind==='case-studies'?['client','challenge','solution','technology','results']:[])])d[key]=String(b[key]||'')
 if(q.file){
 let data=q.file.buffer,fmt=data.toString('hex',0,3)==='ffd8ff'?'jpg':data.toString('hex',0,8)==='89504e470d0a1a0a'?'png':data.toString('ascii',8,12)==='WEBP'?'webp':null
 if(!fmt)return r.sendStatus(400)
 let fname=token().slice(0,24)+'.'+fmt
 fs.writeFileSync(uploadDir+'/'+fname,data,{mode:0o600})
 d.cover='/uploads/'+fname
 }
 if(a==='Preview')return page(q,r,'Preview',article(d),'',true)
 let status={'Save draft':'Draft',Submit:p.version?'Resubmitted':'Submitted',Approve:'Approved',Reject:'Rejected',Review:'In review','Request changes':'Changes requested',Publish:'Published',Schedule:'Scheduled',Archive:'Archived'}[a]
 let due=a==='Schedule'?Date.parse(b.due+'Z'):null
 if(a==='Schedule'&&!(due>Date.now()))return r.status(400).send('Select a future time in UTC.')
 if(['Publish','Schedule','Approve'].includes(a)){
 if(p.kind==='case-studies'&&!b.rights)return r.status(400).send('Confirm client permissions first.')
 if(!d.body.trim())return r.status(400).send('Add article text before approval.')
 d.published=due||Date.now()
 }
 let slug=p.slug||((d.slug||d.title).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||token().slice(0,8))
 if(!p.slug&&one('select id from posts where slug=?',slug))return r.status(409).send('URL slug already used. Enter another slug.')
 const data=JSON.stringify(d),live=a==='Publish'?data:a==='Archive'?null:p.live||null
 db.exec('begin')
 try{
 let id=p.id||run('insert into posts(kind,owner) values(?,?)',p.kind,p.owner).lastInsertRowid
 run('update posts set draft=?,live=?,status=?,due=?,slug=?,version=version+1 where id=?',data,live,status,due,slug,id)
 run('insert into history(pid,actor,status,note,data) values(?,?,?,?,?)',id,q.u.name,status,b.note||'',data)
 notify(p.owner,d.title+' · '+status+' '+(b.note||''))
 db.exec('commit')
 r.redirect(303,'/admin/edit/'+id)
 }catch(err){db.exec('rollback');throw err}
})
function scheduled(){
 run('delete from sessions where expires<?',Date.now())
 for(const p of all("select * from posts where status='Scheduled' and due<=?",Date.now())){
 run("update posts set status='Published',live=draft,due=null,version=version+1 where id=?",p.id)
 run("insert into history(pid,actor,status,data) values(?,'Scheduler','Published',?)",p.id,p.draft)
 notify(p.owner,JSON.parse(p.draft).title+' · Published')
}}
scheduled();setInterval(scheduled,10000).unref()
app.use('/admin',staff)
app.get('/admin/leads',(q,r)=>panel(q,r,'Enquiries',link('/admin/export','Download CSV')+all('select * from leads order by id desc').map(l=>{
 let d=JSON.parse(l.data)
 return `<details><summary>${e(d.name)} · ${e(d.kind)} · ${l.status}</summary><form method="post">${Object.entries(d).map(([k,v])=>`<div>${e(k)} — ${e(v)}</div>`).join('')}${field('id','',l.id,'hidden')+select('status','Stage',statuses,l.status)+field('assignee','Assigned to',l.assignee)+field('notes','Notes and follow-ups',l.notes,'area')}<button>Update</button></form></details>`
}).join('')))
app.post('/admin/leads',(q,r)=>{let b=q.body;if(!statuses.includes(b.status))return r.sendStatus(400);run('update leads set status=?,notes=?,assignee=? where id=?',b.status,b.notes,b.assignee,b.id);r.redirect('/admin/leads')})
app.get('/admin/export',(q,r)=>r.attachment('leads.csv').send('Name,Email,Status\n'+all('select * from leads').map(l=>{let d=JSON.parse(l.data);return [d.name,d.email,l.status].map(x=>'"'+String(x).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')}).join('\n')))
app.get('/admin/history',(q,r)=>panel(q,r,'Content activity',all('select time,actor,status,pid from history order by id desc limit 100').map(x=>link('/admin/edit/'+x.pid,x.time+' '+x.actor+' · '+x.status,'line')).join('')))
app.get('/admin/analytics',(q,r)=>panel(q,r,'Page views',all('select * from hits order by n desc').map(x=>`<p>${e(x.path)} · ${x.n}</p>`).join('')))
const settings=['headline','intro',...Object.keys(pages)]
app.get('/admin/settings',(q,r)=>panel(q,r,'Website copy','<form method="post">'+settings.map((k,i)=>field(k,i===0?'Headline · separate two lines with |':k,setting(k,pages[k]?.[1]||['Inside|Briz Solution.','Step into an A320 training session, then see how we connect factory equipment, automate approvals and build business software.'][i]),'area')).join('')+'<button>Save</button></form>'))
app.post('/admin/settings',(q,r)=>{for(let k of settings)run('insert or replace into settings values(?,?)',k,q.body[k]||'');r.redirect('/admin/settings')})
app.use('/admin/users',(q,r,next)=>q.u.role===roles[0]?next():r.sendStatus(403))
app.get('/admin/users',(q,r)=>panel(q,r,'Team users',`<form method="post">${field('name','Username')+field('password','Password · 12 characters minimum','','password')+select('role','Role',[...roles].reverse())}<button>Add user</button></form>`+all('select id,name,role,active from users').map(u=>`<form method="post">${e(u.name)} · ${u.role}${u.id!==q.u.id?`<button name="toggle" value="${u.id}">${u.active?'Disable':'Enable'}</button>`:''}</form>`).join('')))
app.post('/admin/users',(q,r)=>{
 let b=q.body
 if(b.toggle&&+b.toggle!==q.u.id){run('update users set active=1-active where id=?',b.toggle);run('delete from sessions where uid=?',b.toggle)}
 else if(roles.includes(b.role)&&b.password?.length>=12&&b.name?.trim()&&!one('select id from users where name=?',b.name))user(b.name,b.role,b.password)
 else return r.status(400).send('Choose a unique username and password of 12 characters or longer.')
 r.redirect('/admin/users')
})
app.get('/robots.txt',(q,r)=>r.type('text').send('User-agent: *\nDisallow: /admin\nSitemap: '+base+'/sitemap.xml'))
app.get('/sitemap.xml',(q,r)=>r.type('xml').send('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...Object.keys(names),'capabilities','technology','aircraft','clients','products',...productPaths,...Object.keys(pages).filter(k=>k!=='about'),'contact','book-consultation',...Object.entries(catalogs).flatMap(([k,v])=>Object.keys(v).map(s=>k+'/'+s)),...all('select kind,slug from posts where live is not null').map(x=>x.kind+'/'+x.slug)].map(p=>'<url><loc>'+e(base+'/'+p)+'</loc></url>').join('')+'</urlset>'))
for(let [from,to] of Object.entries({ContactUs:'contact','Company/AboutUs':'about',career:'careers',blogs:'insights','Industry/Aviation':'industries/airlines','Services/Augument_Reality_And_Virtual_Reality':'solutions/virtual-reality'}))app.get('/'+from,(q,r)=>r.redirect(301,'/'+to))
app.use((q,r)=>page(q,r.status(404),'Page unavailable',section('404','Page unavailable',link('/','Return home'))))
app.use((err,q,r,next)=>{console.error(err.message);r.status(500).send('Unable to complete the request. Check your entries and file size.')})
app.listen(env.PORT||3000,'0.0.0.0',()=>console.log('Briz running'))
