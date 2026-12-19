from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,l in [(1440,'en'),(1280,'en'),(390,'en'),(360,'hi'),(390,'ar'),(1360,'fr'),(320,'en')]:
  a=b.new_page(viewport={'width':w,'height':840},reduced_motion='reduce')
  a.set_default_timeout(15000)
  a.on('pageerror',lambda e:print('ERROR',e))
  a.goto('http://127.0.0.1:3210/capabilities?lang='+l,wait_until='domcontentloaded')
  a.evaluate('window.brizReady')
  def check(sel):
   box=a.locator(sel).first.bounding_box()
   if not box or box['x']<0 or box['x']+box['width']>w+1: print('overflow',w,l,sel,box)
  check('header .btn' if a.locator('header .btn').is_visible() else '#menu')
  a.click('#langToggle')
  check('#languages')
  a.keyboard.press('Escape')
  if a.locator('#menu').is_visible():a.click('#menu')
  a.locator('nav summary').first.click()
  check('nav details[open] aside')
  a.keyboard.press('Escape')
  a.click('[data-cat="2"]')
  assert a.locator('[data-family]:visible').count()==1
  if l=='en':
   a.fill('.cap input','Guidewire')
   assert a.locator('[data-family] a:visible').count()==1
  print(w,l,'OK')
  a.close()
