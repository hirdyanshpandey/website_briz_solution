(()=>{
const available=['en','hi','es','fr','de','pt','ar']
const supported=l=>available.includes(l)
const browser=(navigator.languages||[navigator.language]).map(l=>l.toLowerCase().split('-')[0]).filter(supported)
const country=document.documentElement.dataset.region||''
const regions={
 es:'ES MX AR BO CL CO CR CU DO EC GQ GT HN NI PA PE PR PY SV UY VE',
 fr:'FR MC SN CI BF BJ GA ML NE TG CD CG GN MF GP MQ RE YT NC PF',
 de:'DE AT LI',pt:'PT BR AO CV MZ GW ST TL',
 ar:'SA AE BH EG IQ JO KW LB LY MA OM QA SD SY TN YE PS DZ MR',
 en:'US GB IE AU NZ NG GH KE ZA SG PH JM TT ZW UG PK'
}
const mixed={IN:['hi','en'],BE:['fr','de','en'],CA:['en','fr'],CH:['de','fr','en'],LU:['fr','de','en'],CM:['fr','en'],DZ:['ar','fr'],MA:['ar','fr'],TN:['ar','fr'],AE:['ar','en'],QA:['ar','en']}
function detect(cc){
 if(mixed[cc])return browser.find(l=>mixed[cc].includes(l))||mixed[cc][0]
 return Object.keys(regions).find(k=>regions[k].split(' ').includes(cc))||browser[0]||'en'
}
const key='briz-language-v1'
let saved
try{saved=localStorage.getItem(key)}catch{}
const explicit=new URL(location.href).searchParams.get('lang')
const choice=supported(explicit)?explicit:supported(saved)?saved:'auto'
const lang=choice==='auto'?detect(country):choice
let dict={}
const html=document.documentElement
window.brizLang=lang
window.tr=text=>typeof text==='string'&&Object.hasOwn(dict,text)?dict[text]:text
const translatable=node=>!node.closest('script,style,textarea,code,svg,.fromUser,.fromBriz,[translate=no],#siteLang,#language')
function translate(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let n
 while(n=walk.nextNode()){
  const s=n.data.trim()
  if(!s||!translatable(n.parentElement))continue
  const t=tr(s)
  if(t!==s)n.data=n.data.replace(s,()=>t)
 }
 root.querySelectorAll('[placeholder],[aria-label],meta[name="description"],meta[property="og:title"]').forEach(el=>{
  for(const attr of ['placeholder','aria-label','content']){
   const a=el.getAttribute(attr)
   if(a)el.setAttribute(attr,tr(a))
  }
 })
}
const ready=lang==='en'?Promise.resolve():fetch('/locales/'+lang+'.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
 dict=data;html.lang=lang;html.dir=lang==='ar'?'rtl':'ltr'
}).catch(()=>{window.brizLang='en'})
window.brizReady=ready.then(()=>{
 const select=document.querySelector('#siteLang')
 if(!select)return
 const code=window.brizLang
 select.value=choice
 document.querySelector('#languageCode').textContent=code.toUpperCase()
 const name=new Intl.DisplayNames([code],{type:'language'}).of(code)
 select.options[0].textContent='Auto · '+new Intl.DisplayNames([code],{type:'language'}).of(detect(country))
 select.title=name+' · '+(choice==='auto'?'Auto':'Manual')
 select.onchange=()=>{
  const v=select.value,u=new URL(location.href)
  try{if(v==='auto')localStorage.removeItem(key);else localStorage.setItem(key,v)}catch{}
  if(v==='auto')u.searchParams.delete('lang');else u.searchParams.set('lang',v)
  location.replace(u.href)
 }
 const speech=document.querySelector('#language')
 if(speech)speech.value=({en:'en-IN',hi:'hi-IN',es:'es-ES',ar:'ar-SA',pt:'pt-BR',de:'de-DE',fr:'fr-FR'})[code]
 if(code==='en')return
 translate(document)
 const watcher=new MutationObserver(events=>{
  const changed=new Set()
  for(const event of events){
   if(event.type==='childList'&&event.target.nodeType===1)changed.add(event.target)
  }
  for(const el of changed)if(el.isConnected)translate(el)
 })
 watcher.observe(document.body,{childList:true,subtree:true})
 const pos=document.querySelector('#position')
 if(pos&&document.querySelector('.steps [aria-pressed=true]'))pos.textContent=pos.textContent.split(' · ')[0]+' · '+document.querySelector('.steps [aria-pressed=true]').textContent.slice(3)
})
})()

window.brizReady.then(()=>{
 const toggle=document.querySelector('#langToggle'),list=document.querySelector('#languages'),select=document.querySelector('#siteLang')
 if(!toggle)return
 function show(open){
  toggle.setAttribute('aria-expanded',String(open))
  list.hidden=!open
 }
 for(const item of select.options){
  const button=document.createElement('button')
  button.textContent=item.textContent
  button.lang=item.value==='auto'?document.documentElement.lang:item.value
  button.setAttribute('aria-pressed',String(item.selected))
  button.onclick=()=>{show(false);select.value=item.value;select.dispatchEvent(new Event('change'))}
  list.append(button)
 }
 toggle.onclick=()=>{show(list.hidden);if(!list.hidden)list.querySelector('[aria-pressed=true]')?.focus()}
 document.addEventListener('click',e=>{if(!e.target.closest('.localeSwitch'))show(false)})
 document.addEventListener('keydown',e=>{
  if(list.hidden)return
  if(e.key==='Escape'){show(false);toggle.focus()}
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault()
   const buttons=[...list.children]
   buttons[(buttons.indexOf(document.activeElement)+(e.key==='ArrowUp'?-1:1)+buttons.length)%buttons.length].focus()
  }
 })
 toggle.parentElement.onfocusout=e=>{if(!toggle.parentElement.contains(e.relatedTarget))show(false)}
})
