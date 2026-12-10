"""SYNTHETIC session/learning plan tests. Run with CHROMIUM_PATH if needed."""
import functools, http.server, json, os, pathlib, threading
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
lessons=[x for x in json.loads((root/'lessons.json').read_text()) if x['grade']==11 and not x.get('locked')]
a,b=lessons[:2]
data={'completed':{},'history':[{'type':'view','id':a['id'],'at':'2026-12-01T10:00:00Z'}],
      'quiz':{'x':{'id':b['id'],'last':50,'level':2,'attempts':1,'lastAt':'2026-12-01','best':50}}}
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 for remember in (False,True):
  ctx=browser.new_context(viewport={'width':360,'height':800});ctx.add_init_script("window.MATHBRIDGE_API='/fixture'")
  ctx.route('https://**',lambda r:r.abort())
  ctx.route('**/fixture',lambda r:r.fulfill(json={'ok':True,'token':'fixture','user':{'tk':'demo','ten':'DEMO','lop':'11B2'},'progress':data}))
  p=ctx.new_page();p.goto(url);p.locator('[name=user]').fill('demo');p.locator('[name=pass]').fill('fixture')
  if remember:p.locator('[name=remember]').check()
  p.locator('#loginForm button').click()
  assert p.locator('#gradeSel').input_value()=='11'
  assert p.get_by_role('heading',name='Học tiếp bài đang dở').locator('..').locator('a').get_attribute('href').endswith(a['id'])
  assert '50%' in p.get_by_role('heading',name='Nên luyện lại').locator('..').inner_text()
  p.reload();p.locator('#gradeSel').wait_for();p.goto(url);p.locator('#gradeSel').wait_for()
  q=ctx.new_page();q.goto(url)
  if remember:
   q.locator('#gradeSel').wait_for();q.goto(url+'#/login');q.get_by_role('button',name='Đăng xuất').click();q.locator('#loginForm').wait_for()
  else:q.locator('#loginForm').wait_for()
  ctx.close()
 browser.close()
print('PASS · phiên riêng, ghi nhớ, mở lại, lớp 11, học tiếp, gợi ý theo điểm và đăng xuất')
