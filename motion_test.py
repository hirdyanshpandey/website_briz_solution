from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,mode in [(1440,'no-preference'),(390,'no-preference'),(390,'reduce')]:
  a=b.new_page(viewport={'width':width,'height':840},reduced_motion=mode,extra_http_headers={'x-test-region':'US'})
  a.set_default_timeout(25000)
  errors=[]
  a.on('pageerror',lambda e: errors.append(str(e)))
  a.goto('http://127.0.0.1:3210/')
  a.wait_for_timeout(300)
  a.evaluate("document.querySelector('[data-go=\"7\"]').click()")
  assert a.locator('#room-7').evaluate("el=>el.getAnimations().length>0")== (mode=='no-preference')
  a.evaluate("""for(let i of [3,6,1,7]) document.querySelector('[data-go="'+i+'"]').click()""")
  a.wait_for_function("document.querySelectorAll('.exhibit').length === 8 && [...document.querySelectorAll('.exhibit')].filter(el => getComputedStyle(el).visibility==='visible').length === 1")
  assert a.locator('.exhibit:visible').count()==1
  assert a.locator('#room-7').is_visible()
  a.click('#room-7 a')
  a.click('[data-phase="3"]')
  a.wait_for_selector('#phase-3')
  a.click('.bars details:first-child summary')
  a.locator('.bars details:first-child a').first.click()
  a.wait_for_selector('.detailPage')
  a.click('#back')
  a.wait_for_selector('.company')
  a.click('#exit')
  a.wait_for_selector('#panel',state='hidden')
  a.click('.assistantBtn');a.wait_for_selector('#guide')
  a.keyboard.press('Escape')
  a.wait_for_selector('#guide',state='hidden')
  if width<800:a.click('#menu')
  a.click('nav a[href="/technology"]');a.click('.n2')
  assert 'automation' in a.locator('#capTitle').text_content().lower()
  print(width,mode,errors)
  assert not errors
