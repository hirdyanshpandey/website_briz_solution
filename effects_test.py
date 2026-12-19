from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,mode in [(1380,'no-preference'),(390,'no-preference'),(390,'reduce')]:
  a=b.new_page(viewport={'width':w,'height':880},has_touch=w<500,reduced_motion=mode)
  a.set_default_timeout(30000)
  errs=[]
  a.on('pageerror',lambda e:errs.append(str(e)))
  a.add_init_script("""window.fx=new Set();new MutationObserver(()=>{for(let x of document.querySelectorAll('.countFace'))window.fx.add(x.textContent); if(document.querySelector('.tapWave'))window.tap=true}).observe(document,{childList:true,subtree:true})""")
  a.goto('http://127.0.0.1:3210/about?lang=en',wait_until='domcontentloaded')
  a.locator('.figures').scroll_into_view_if_needed()
  a.wait_for_timeout(2100)
  vals=a.locator('.figures b').all_text_contents()
  print(w,mode,vals,a.evaluate('window.fx.size'))
  assert vals==['50+','500+','2+','200']
  assert (a.evaluate('window.fx.size')>0)==(mode!='reduce')
  if w>500:
   a.locator('.figures>div').first.hover()
   a.wait_for_timeout(450)
   assert a.locator('.figures svg').first.evaluate('el=>getComputedStyle(el).transform')!='none'
  a.locator('.bars summary').first.click()
  assert bool(a.evaluate('window.tap'))==(mode!='reduce')
  a.goto('http://127.0.0.1:3210/case-studies?lang=en',wait_until='domcontentloaded')
  a.locator('.results strong').first.scroll_into_view_if_needed()
  a.wait_for_timeout(2200)
  print('case',a.locator('.results strong').first.inner_text(),a.evaluate('window.fx.size'),errs)
  assert a.locator('.results strong').first.inner_text()=='18.75%' and not errs
  assert (a.evaluate('window.fx.size')>0)==(mode!='reduce')
  a.close()
