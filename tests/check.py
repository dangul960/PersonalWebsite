from playwright.sync_api import sync_playwright
import os,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader'])
 p=b.new_page(reduced_motion="reduce",viewport=dict(width=1280,height=800))
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 start=time.monotonic()
 p.goto(os.getenv('URL','http://127.0.0.1:4173/'))
 p.wait_for_selector('#finance-pin')
 print('marker ready',round(time.monotonic()-start,2),flush=True)
 p.screenshot(path='desktop.png')
 for key in p.locator('.pin').evaluate_all('els=>els.map(e=>e.id)'):
  p.locator('#'+key).click(timeout=5000)
  p.wait_for_selector('dialog[open]')
  assert p.url.endswith('#'+key[:-4])
  print(key,flush=True)
  p.keyboard.press('Escape')
  p.wait_for_selector('dialog',state='hidden')
 p.set_viewport_size(dict(width=390,height=844))
 p.wait_for_timeout(800)
 p.screenshot(path='mobile.png')
 p.locator('#finance-pin').click()
 p.wait_for_timeout(700)
 p.screenshot(path='receipt.png')
 p.go_back()
 p.wait_for_selector('dialog',state='hidden')
 p.go_forward()
 p.wait_for_selector('dialog[open]')
 assert not errors,errors
 print('Passed')
