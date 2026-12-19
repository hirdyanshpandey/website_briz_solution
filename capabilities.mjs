export const portfolio=[
 ['Aviation & immersive learning','plane',[
 ['virtual-reality','Rehearse A320 family walkarounds, wheel chock installation, oil servicing and LEAP-1A engine starts in VR.'],
 ['simulation','Visualise facility layouts, passenger lounges and equipment before construction. Connect VR lessons to a learning management system.'],
 ['metaverse','Build AR brand experiences, tourism and handloom kiosks, entertainment zones and virtual tours.'],
 ['aviation-software','Connect airline operations, maintenance work orders, training and equipment health data.']]],
 ['Cloud & operations','cloud',[
 ['cloud','Decide which workloads to move, rebuild or keep on site. Review database performance and delivery costs across AWS, Azure, Google Cloud and VMware Cloud Foundation.'],
 ['managed','Spot service interruptions early with application and database monitoring. Schedule patches, check backups and rehearse failover before an outage.'],
 ['devops','Automate releases with CI/CD, infrastructure as code, DevSecOps and automatic recovery. Prototype new services and consolidate underused instances.'],
 ['security','Manage identities, firewalls, endpoint protection, malware detection, central logs and SIEM. Encrypt data at rest and in transit.']]],
 ['Enterprise platforms','blocks',[
 ['oracle','Keep Oracle applications responsive during upgrades and cloud migrations. Our database administrators tune queries, manage Exadata, replicate data and audit access.'],
 ['sap','Connect orders, inventory and production in SAP. Link RFID scanners and supplier portals to plant systems, then manage testing, rollout and support with SAP ITSM and Focused Build.'],
 ['salesforce','Give sales and service teams a shared customer record. Migrate data, connect Salesforce to SAP and tailor workflows with Apex and Lightning Web Components.'],
 ['guidewire','Keep claims moving between teams and systems. Configure Guidewire ClaimCenter for commercial insurance, including batch processing and event notifications.']]],
 ['Data & connected systems','cpu',[
 ['ai','Use sales history to forecast demand or equipment readings to flag maintenance needs. Test predictions against past outcomes before putting them into daily use.'],
 ['iot','Connect sensors and PLCs to live dashboards. Build embedded firmware and track equipment across the production floor.'],
 ['automation','Route requests to the right approver and track each handoff. Automate repeat data transfers to Amazon S3 and manage who can access the files.']]],
 ['Software & design','monitor-smartphone',[
 ['web','Build responsive portals and progressive web apps using PHP, Node.js, Angular and React.'],
 ['mobile','Prototype accessible interfaces and build mobile apps with Swift, Objective-C, Flutter, React Native and Firebase.'],
 ['enterprise','Develop APIs, integrations and analytics with Java, Spring, .NET and Python. Work with MySQL, PostgreSQL, MongoDB, Redis, Cassandra and Elasticsearch.'],
 ['digital','Map processes and validate a pilot before rollout across banking, pharma, automotive, property, consumer goods, power, retail, oil and gas, telecom and steel.']]]]
const projects=[
 ['A320 maintenance training','/vr-training-engineer.jpg','Engineers needed a way to repeat safety checks and servicing tasks before working on an aircraft.','Briz built VR lessons for the Air India and Vistara A320 family fleets. Engineers can walk around the aircraft, inspect compartments, place wheel chocks and practise an engine start.','18.75%','28.94%','virtual-reality'],
 ['Planning an airport lounge','/aviation-banner.jpg','Airport operations and marketing teams needed to see how passengers would move through a planned lounge.','Briz created virtual walkthroughs for Noida International Airport. Teams could review the layout and explore interactive spaces for tourism, handloom displays and entertainment.','8%','6%','simulation'],
 ['Training on the factory floor','/deck/iot.jpg','Kuksons Electronics needed a consistent way to train staff and monitor equipment on the production floor.','Briz combined VR exercises with a learning management system. Connecting industrial controllers to IoT software also gave operators live equipment readings.','21%','16%','iot']]
export function projectResults(full){
 return `<div class="results"><h2>Project results</h2><p>Briz Solution reported these results for individual projects. The figures compare project timelines and operating costs.</p>
 <div class="capGrid">${projects.map(([title,img,need,work,time,cost,id])=>`<article><img loading="lazy" alt="" src="${img}"><h3>${title}</h3>${full?`<p>${need}</p>`:''}<p>${work}</p><div><strong>${time}</strong> <span>shorter timeframe</span><br><strong>${cost}</strong> <span>lower operating costs</span></div>${full?`<a class="line" href="/solutions/${id}">Explore the solution</a>`:''}</article>`).join('')}</div></div>`
}
export function showcase(icon,solutions,link){
 const photos={'virtual-reality':'vr',sap:'sap',salesforce:'salesforce',oracle:'oracle',ai:'ai',iot:'iot',cloud:'cloud','aviation-software':'flight'}
 return `<div class="cap"><div class="capHero"><div class="eyebrow">Briz Solution / Capabilities</div><h1>What would you like to improve?</h1><p>Find a way to train engineers, connect business systems or keep critical applications running.</p><label>${icon('search')}<input type="search" placeholder="Search capabilities" aria-label="Search capabilities"></label><button class="readDeck">Capability deck ${icon("arrow-down")}</button></div>
 <div class="filters"><button aria-pressed="true" data-cat="all">All</button>${portfolio.map(([title,i],n)=>`<button aria-pressed="false" data-cat="${n}">${icon(i)}${title}</button>`).join('')}</div>
 <p hidden role="status">No matches. Try another service or select All.</p>
 ${portfolio.map(([title,i,items],n)=>`<div data-family="${n}"><h2>${title}</h2><div class="capGrid">${items.map(([id,d])=>`<a href="/solutions/${id}">${photos[id]?`<img class="sample sample-${id}" loading="lazy" src="/deck/${photos[id]}.${id==='oracle'?'png':'jpg'}" alt="">`:icon(i)}<h3>${solutions[id][0]}</h3><p>${d}</p>${icon('arrow-up-right')}</a>`).join('')}</div></div>`).join('')}
 ${projectResults(false)}${link('/case-studies','Explore case studies','line')}
 <h2>How we run projects</h2><div class="capGrid">${['Weekly delivery checkpoints','Account reviews','Executive alignment'].map((t,n)=>`<article><strong>0${n+1}</strong><h3>${t}</h3><p>${['Each week, your team reviews working software with our engineers and agrees who will resolve each open issue.','Every week or two, project leads review changes to scope and decide which requests belong in the next release.','Every two weeks, senior leaders from both teams check delivery against business objectives.'][n]}</p></article>`).join('')}</div>${link('/contact','Discuss your project','btn')}</div>`
}

const chapters=['Briz Solution','Company overview','Cloud, mobile & VR','Enterprise software','Technology stack','Clients','Partners','Cloud architecture','AR & VR','Oracle DBA','SAP','SAP integrations','Salesforce','Salesforce services','Artificial intelligence','AI & ML','VMware Cloud Foundation','Guidewire','Managed services','Project governance','Success stories','Aircraft engineering','Airport experiences','Industrial training','Why Briz Solution','Our culture','Contact']
export function deck(icon){
 return `<div class="deckViewer">
 <div class="deckBar"><div><div class="eyebrow">Briz Solution · 27</div><h2>Capability deck</h2></div>
 <select aria-label="Choose a slide">${chapters.map((name,i)=>`<option value="${i+1}">${String(i+1).padStart(2,'0')} · ${name}</option>`).join('')}</select></div>
 <div class="deckFrame"><img loading="lazy" src="/deck/slide-01.jpg" alt="Briz Solution"></div>
 <div class="deckTools"><button data-step="-1" aria-label="Previous slide">${icon('arrow-left')}</button><output>01 / 27</output><button data-step="1" aria-label="Next slide">${icon('arrow-right')}</button><button class="deckZoom" aria-label="Zoom" aria-pressed="false">${icon('zoom-in')}</button></div>
 <p hidden>Original slide. Please confirm the office address with our team before visiting.</p></div>`
}
