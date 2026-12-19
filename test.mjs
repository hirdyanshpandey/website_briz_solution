import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawn} from 'node:child_process'
import {mkdtempSync} from 'node:fs'
import assert from 'node:assert/strict'
const origin='http://localhost:3987',password='local-test-password'
const server=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:'3987',DATA:mkdtempSync(join(tmpdir(),'briz-')),ADMIN_PASSWORD:password,SITE_URL:origin,SMTP_URL:''},stdio:['ignore','pipe','inherit']})
try {
await new Promise((ok,fail)=>{server.stdout.once('data',ok);server.once('exit',()=>fail(Error('Server failed')))})
const req=(path,cookie='',body)=>fetch(origin+path,{headers:{origin,cookie},redirect:'manual',...(body?{body:new URLSearchParams(body),method:'POST'}:{})})
const login=async name=>(await req('/admin/login','',{name,password})).headers.get('set-cookie').split(';')[0]
const admin=await login('admin')
for(let role of ['Employee','Manager','CEO'])assert.equal((await req('/admin/users',admin,{role,name:role,password})).status,302)
const employee=await login('Employee'),manager=await login('Manager'),ceo=await login('CEO')
for(let p of ['/','/solutions','/industries','/about','/insights','/case-studies','/contact','/book-consultation','/admin','/admin/users','/admin/edit/1','/admin/new/insights','/admin/leads','/admin/settings','/admin/analytics','/sitemap.xml'])assert.equal((await req(p,admin)).status,200,p)
for(let p of ['/admin/new/case-studies','/admin/leads','/admin/edit/1','/admin/users'])assert.equal((await req(p,employee)).status,403)
async function save(id,version,action,cookie,expected=303,more={}){
let res=await req('/admin/save/'+id,cookie,{kind:'insights',title:'Testing',body:'Original',version,action,note:'Improve',...more})
assert.equal(res.status,expected,action+' '+await res.text())
}
await save(0,0,'Publish',employee,403)
await save(0,0,'Submit',employee,403,{kind:'case-studies'})
await save(0,0,'Save draft',employee)
await save(2,1,'Submit',employee)
await save(2,2,'Request changes',manager)
await save(2,3,'Submit',employee)
assert.equal((await req('/insights/testing')).status,404)
await save(2,4,'Approve',ceo)
await save(2,5,'Publish',ceo)
await save(2,6,'Save draft',employee,303,{body:'Private update'})
assert.match(await (await req('/insights/testing')).text(),/Original/)
await save(1,0,'Publish',manager,303,{title:'Training',rights:'on'})
assert.equal((await req('/case-studies/training')).status,200)
assert.equal((await req('/enquiry','',{name:'Test',email:'test@example.com',consent:'on',message:'Demo'})).status,303)
assert.match(await (await req('/admin/leads',manager)).text(),/test@example.com/)
console.log('Passed role, publishing, revision, route and lead checks')
} finally{server.kill()}
