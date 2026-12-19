;(async()=>{
await window.brizReady
const find=s=>document.querySelector(s),guide=find('#guide'),thread=find('#thread'),field=find('#ask input'),notice=find('#notice')
const button=(label,fn)=>{const el=document.createElement('button');el.type='button';el.textContent=tr(label);el.onclick=fn;return el}
let groups,knowledge
try{({groups,knowledge}=await (await fetch('/briz-data.json')).json())}catch{
 document.addEventListener('click',ev=>{if(ev.target.closest('[data-chat]'))location.href='/contact'})
 if(find('.capability'))find('.capability').innerHTML='<a href="/solutions">Browse services</a>'
 return
}
const by=id=>knowledge.find(k=>k.id===id)
function drawMap(){
 const chips=find('.chips')
 if(!chips)return
 const nodes=[...document.querySelectorAll('.node')]
 function select(id){
  const k=by(id)
  find('#capTitle').textContent=k.title
  find('#capSummary').textContent=k.summary
  find('#capDetail').textContent=k.detail
  find('#askTopic').dataset.chat=id
  find('#capLink').href=k.url
  for(const child of chips.children)child.setAttribute('aria-pressed',String(child.textContent===tr(k.title)))
 }
 function group(i){
  const ids=groups[i][2]
  nodes.forEach((n,j)=>n.setAttribute('aria-pressed',String(j===i)))
  chips.replaceChildren(...ids.map(id=>button(by(id).title,()=>select(id))))
  select(ids[0])
 }
 nodes.forEach((n,i)=>n.onclick=()=>group(i))
 group(0)
}
document.addEventListener('briz-page',drawMap);drawMap()
const synonyms={
 'virtual-reality':'vr virtual reality xr ar immersive augmented headset goggles वीआर वर्चुअल',
 'aviation-software':'airline aviation airplane aeroplane विमान एयरलाइन',
 training:'pilots pilot aviation training a320 mro inspection engineer cockpit ground crew ट्रेनिंग प्रशिक्षण',
 cases:'clients partners references case studies vistara air india examples portfolio previous projects',
 web:'website websites sites webpages webshop site shop website बनवाना वेबसाइट साइट portal landing ecommerce',
 mobile:'android ios mobile app apps मोबाइल ऐप एप',
 automation:'automation automated automating repetitive automate invoices billing spreadsheet excel invoice rpa ऑटोमेशन',
 ai:'ai chatbot bot voice machine learning generative llm chatgpt आर्टिफिशियल एआई',
 security:'cyber protection cybersecurity audit vapt',
 cloud:'cloud hosting infrastructure migration क्लाउड',
 iot:'iot sensor hardware telemetry',marketing:'seo advertising marketing',devops:'fix bug support deployment error',
 company:'founder leadership team ceo history team leader company owner about कौन कंपनी',contact:'contact contacts whatsapp call number phone email address location office reach मोबाइलनंबर पता संपर्क वाट्सऐप',
 careers:'jobs hiring recruiting vacancies internships resume internship vacancy career',catalog:'products bharuwa catalogue catalog प्रोडक्ट',map:'services solutions capabilities technologies service technology offer काम सर्विस',
 'b-wms':'warehouse inventory stock', 'b-banking':'banking bank','b-people':'payroll hr employees',sap:'sap hana',salesforce:'salesforce pardot'
}
// Weighted nearest-neighbour intent retrieval over the published catalogue.
const stop=new Set('briz solution solutions what which would how why do does can could is it are you your have has want like need help to in i an my about on any with please for a and the of me we our from tell provide build make project projects business get more ka ke hai hain kya kar sakte ho mujhe chahiye aur mein की का के है हैं क्या मुझे चाहिए'.split(' '))
const words=s=>[...new Set(s.toLowerCase().replace(/[^\p{L}\p{M}0-9]+/gu,' ').split(' ').filter(t=>t.length>1&&!stop.has(t)))]
const docs=knowledge.map(k=>{
 const features=new Map()
 for(const [t,w] of [[k.summary,1],[tr(k.summary),1],[k.title,3],[tr(k.title),4],[synonyms[k.id]||'',5]])for(const term of words(t))features.set(term,w)
 return {k,features}
})
const idf=new Map()
for(const d of docs)for(const w of d.features.keys())idf.set(w,(idf.get(w)||0)+1)
const rank=q=>{
 const terms=words(q)
 return docs.map(({k,features})=>({k,score:terms.reduce((s,t)=>s+(features.get(t)||0)*Math.log((1+docs.length)/(idf.get(t)||1)),0)+(q.toLowerCase().includes(k.title.toLowerCase())?40:0)})).sort((a,b)=>b.score-a.score)
}
let topic,history=[],recognition,session,epoch=0,lastAnswer='',speaking=false
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
function speak(t){
 if(!speaking||!window.speechSynthesis)return
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(t);u.lang=brizLang==='en'?'en-IN':brizLang;speechSynthesis.speak(u)
}
function add(t,user=false,k){
 const bubble=document.createElement('div');bubble.className=user?'fromUser':'fromBriz'
 t=tr(t);bubble.textContent=t
 if(k){
  const a=document.createElement('a');a.href=k.url;a.textContent=tr(k.title)+' ↗';a.onclick=()=>guide.close();bubble.append(a)
 }
 thread.append(bubble);thread.scrollTop=thread.scrollHeight
 if(!user){lastAnswer=t;speak(t)}
}
function suggestions(options){
 find('#suggest').replaceChildren(...options.map(s=>button(s,()=>ask(s))))
}
function initial(k){
 topic=k
 if(k){add(tr(k.summary)+' '+tr('What would you like to know?'),false,k);suggestions(['How would we start?','Request a demo','What does it cost?'])}
 else{add('Hi, I’m the Briz guide. Tell me what you’d like to build or explore.');suggestions(['A320 training','Automate invoices','Explore products'])}
}
function context(){
 const path=(find('#panel')?.open?find('#inside').dataset.path:location.pathname)?.replace(/\/$/,'')
 if(path==='/technology')return by(find('#askTopic')?.dataset.chat)
 if(path==='/clients')return by('cases')
 if(!path)return by(['company','training','simulation','virtual-reality','map','catalog','cases','company'][Number(find('.steps [aria-pressed=true]')?.dataset.go)])
 return knowledge.find(k=>k.url===path)
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-chat]')
 if(!b)return
 const k=by(b.dataset.chat)||context()
 if(!thread.children.length||k&&k!==topic&&(b.id==='askTopic'||find('#panel')?.open))initial(k)
 guide.showModal()
 if(innerWidth>700)field.focus()
})
function stopVoice(){if(recognition){recognition.abort();recognition=null}window.speechSynthesis?.cancel()}
guide.onclose=()=>{stopVoice();find('#review').hidden=true}
find('#dismiss').onclick=()=>fadeClose(guide)
find('#resetChat').onclick=()=>{epoch++;stopVoice();history=[];thread.replaceChildren();field.value='';initial();find('#review').hidden=true}
// Where an on-device language model is already installed, it can resolve ambiguous
// requests to an approved topic. Only catalogue text is displayed to visitors.
async function resolve(q){
 if(!window.LanguageModel)return
 try{
  if(await LanguageModel.availability()!=='available')return
  session??=await LanguageModel.create()
  const id=await session.prompt('Select only one exact catalogue ID matching this question, or none if unrelated. IDs: '+knowledge.map(v=>v.id).join(', ')+'. Question: '+JSON.stringify(q))
  return by(id.trim())
 }catch{}
}
async function ask(raw){
 const q=raw.trim().slice(0,600);if(!q)return
 const rev=++epoch
 field.value='';add(q,true)
 const [best]=rank(q)
 let k=best.score>=8?best.k:null,answer,source
 if(/\b(vr|xr|ar)\b/i.test(q))k=by('virtual-reality')
 if(/\bai\b|chatbot/i.test(q))k=by('ai')
 if(/\bcrm\b/i.test(q)&&!/b-crm/i.test(q))k=by('salesforce')
 if(/\b(sap|oracle|salesforce|aws|azure|gcp)\b/i.test(q))k=by(q.match(/\b(sap|oracle|salesforce|aws|azure|gcp)\b/i)[1].toLowerCase())
 const follow=/^(how would we start|tell me more|more|how do we start|next steps)/i.test(q)
 if(/automatiz|automatis|automação|أتمتة/i.test(q))k=by('automation')
 if(/sitio web|site web|webseite|página web|موقع|वेबसाइट/i.test(q))k=by('web')
 if(/contacto|kontakt|contato|اتصال|رابط/i.test(q))k=by('contact')
 if(/inteligencia artificial|intelligence artificielle|künstliche intelligenz|inteligência artificial|ذكاء اصطناعي/i.test(q))k=by('ai')
 if(/(?:air india|vistara|a320)/i.test(q)&&!/price|cost|demo|quote/i.test(q)){
   source=topic=by('cases')
   answer='Briz developed VR engineering training for the Airbus A320 family across the Air India and Vistara fleets. You can explore the cockpit and aircraft inspection modules in the showroom.'
 }else if(/^(hi|hello|hey|hola|bonjour|hallo|olá|مرحبا|مرحباً|namaste|नमस्ते)[!. ]*$/i.test(q))answer='Welcome! Ask about aviation, automation, a website, or any other project.'
 else if(/precio|cuánto|tarif|combien|prix|kosten|preis|quanto|preço|سعر|تكلفة|price|cost|budget|quote|pricing|how much|timeline|how long|कितना|कीमत|बजट/i.test(q)){
  if(k)topic=k
  answer=brizLang!=='en'?tr('Estimate answer'):'The team can estimate '+(topic?.title||'your project')+' after reviewing the scope. Share your main task, number of users and target date. You can review a WhatsApp draft below.'
 }else if(/demo|réserver|reunião|موعد|عرض توضيحي|book a|walkthrough|consultation|meeting/i.test(q)){
  if(k)topic=k
  answer=brizLang!=='en'?tr('Demo answer'):'For a '+(topic?.title||'project')+' walkthrough, tell us which workflow you want to see and a preferred time.'
  source={title:'Request a consultation',url:'/book-consultation'}
 }else{
  if(follow)k=topic
  if(!k&&/services|solutions|what can briz do/i.test(q))k=by('map')
  if(!k&&/experience|portfolio|examples|similar work/i.test(q))k=by('cases')
  if(!k&&/talk|human|connect|people|representative/i.test(q))k=by('contact')
  if(!k)k=await Promise.race([resolve(q),new Promise(r=>setTimeout(r,2500))])
  if(rev!==epoch)return
  if(k){
   source=topic=k
   answer=follow&&brizLang!=='en'?tr('Start answer'):follow?'Start with one goal for '+k.title+'. Tell us who will use it, how they work today and when you need the first version. You can add those details to your WhatsApp draft.':[k.summary,k.detail].filter(Boolean).map(tr).join(' ')
   if(k.id==='virtual-reality'&&/aviation|aircraft|airline|a320/i.test(q))answer=tr(by('cases').summary)+' '+answer
  }else answer='I couldn’t match that to a Briz service. Try a specific task like “automate invoices”, or share your question with our team on WhatsApp.'
 }
 if(rev!==epoch)return
 history.push({q:tr(q),topic:topic?.title||'General enquiry',answer:tr(answer)})
 add(answer,false,source)
 suggestions(['How would we start?','Request a demo','See case studies'])
}
find('#ask').onsubmit=ev=>{ev.preventDefault();ask(field.value)}
const mic=find('#listen'),read=find('#read')
if(!Speech){mic.disabled=true;notice.textContent='Voice input unavailable here. Type a question or use keyboard dictation.'}
if(!window.speechSynthesis)read.hidden=true
read.onclick=()=>{speaking=!speaking;read.setAttribute('aria-pressed',speaking);if(speaking)speak(lastAnswer);else speechSynthesis.cancel()}
mic.onclick=()=>{
 if(recognition){recognition.stop();return}
 window.speechSynthesis?.cancel()
 const rec=recognition=new Speech()
 rec.lang=find('#language').value;rec.interimResults=false
 rec.onstart=()=>{mic.classList.add('listening');notice.textContent='Listening… tap the mic to stop.'}
 rec.onresult=ev=>{if(recognition!==rec)return;field.value=ev.results[0][0].transcript.slice(0,600);notice.textContent='Review your words, then send.';field.focus()}
 rec.onerror=()=>{notice.textContent='Microphone unavailable. Check permissions or type your question.'}
 rec.onend=()=>{mic.classList.remove('listening');recognition=null;if(notice.textContent.startsWith('Listening'))notice.textContent='Tap to retry or type a question.'}
 try{rec.start()}catch{rec.onend();rec.onerror()}
}
const review=find('#review'),draft=find('#review textarea')
find('#handoff').onclick=()=>{
 stopVoice()
 const focus=topic?.title||'General enquiry'
 draft.value=(tr('Hello Briz Solution, I’d like to discuss')+' '+tr(focus)+'.\n'+history.filter(x=>x.topic===focus).slice(-3).map(x=>x.q).concat(field.value.trim()).filter(Boolean).join('\n')+'\n'+tr('Please suggest the next step.')).slice(0,1400)
 review.hidden=false
 draft.focus()
}
find('#cancelShare').onclick=()=>review.hidden=true
find('#share').onclick=()=>{
 if(!draft.value.trim())return draft.focus()
 window.open('https://wa.me/919811736844?text='+encodeURIComponent(draft.value),'_blank','noopener,noreferrer')
 review.hidden=true
}
find('#brief').onclick=()=>{
 const text=[tr('BRIZ SOLUTION  /  PROJECT BRIEF'),tr(topic?.title||'General enquiry'),tr(topic?.summary||''),...history.map(x=>'\n'+x.topic+'\n'+x.q+'\nBriz guide: '+x.answer),field.value,tr('Start answer'),'info@solutionbriz.com  |  +91 9811736844'].join('\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='Briz-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
})()
