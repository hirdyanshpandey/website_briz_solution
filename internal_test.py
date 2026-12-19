from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,lang in [(1440,'en'),(390,'en'),(390,'ar'),(360,'hi'),(1280,'fr')]:
  a=b.new_page(viewport={'width':width,'height':900},reduced_motion='reduce',extra_http_headers={'x-test-region':'US'})
  a.set_default_timeout(3500)
  a.on('pageerror',lambda e:print('ERROR',e))
  for path in ['about','solutions/virtual-reality','industries/airlines','products/b-erp-suite','contact','case-studies','solutions','industries']:
   a.goto('http://127.0.0.1:3210/'+path+'?lang='+lang)
   a.wait_for_function("document.documentElement.lang==='"+lang+"'")
   if a.evaluate('document.documentElement.scrollWidth>innerWidth'): print('overflow',width,lang,path,a.evaluate('document.documentElement.scrollWidth'))
   if path=='about':
    a.screenshot(path='/tmp/about'+str(width)+lang+'.jpg')
    a.click('a[href="/about#mission"]')
    a.click('[data-phase="3"]')
    assert a.locator('#phase-3').is_visible()
    assert a.locator("[data-phase]").first.evaluate("el=>getComputedStyle(el).backgroundImage")=="none"
    a.click('.bars details:first-child summary')
    assert a.locator('.bars details:first-child a').first.is_visible()
    assert a.locator('.bars a').count()==24
    a.locator('#leadership').scroll_into_view_if_needed()
    a.wait_for_timeout(200)
    a.screenshot(path='/tmp/full'+str(width)+lang+'.jpg',full_page=True)
   if path=='solutions/virtual-reality':a.screenshot(path='/tmp/service'+str(width)+lang+'.jpg')
  if lang=='en':
   a.goto('http://127.0.0.1:3210/')
   if width<800:a.click('#menu')
   a.click('nav a[href="/about"]');a.click('a[href="/about#mission"]')
   assert a.locator('#mission').bounding_box()['y']<300
   a.click('[data-phase="2"]')
   a.click('.bars details:first-child summary')
   a.locator('.bars details:first-child a').first.click()
   a.wait_for_selector('.detailPage')
   a.click('#back');a.wait_for_selector('.company')
  print('passed',width,lang)
  a.close()
