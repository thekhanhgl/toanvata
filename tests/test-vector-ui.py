from playwright.sync_api import sync_playwright
import pathlib, os, functools
import threading,http.server
repo=pathlib.Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=repo))
threading.Thread(target=server.serve_forever,daemon=True).start()
root=f'http://127.0.0.1:{server.server_port}/'

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 for width in (360,768,1366):
  ctx=b.new_context(viewport={'width':width,'height':820},accept_downloads=True)
  pg=ctx.new_page();pg.set_default_timeout(5000)
  ctx.route('https://**',lambda r:r.abort())
  for version in ('',):
   pg.goto(root)
   pg.locator('#view h1').wait_for()
   for route in ('/','/dashboard','/courses','/courses?grade=10','/courses?grade=11','/courses?grade=12','/vocab','/progress','/login','/courses?q=vect%C6%A1','/lesson/g10-vec-04'):
    pg.goto(root+'#'+route);pg.wait_for_function("document.querySelector('#view h1,#view iframe') !== null")
   print(width,version,'menu routes OK',flush=True)
  pg.goto(root+'lab/');pg.locator('#quiz').wait_for()
  assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth')
  pg.locator('#x').fill('-4');assert '√32' in pg.locator('#measure').inner_text()
  pg.locator('#lang').select_option('en');assert 'horizontal' in pg.locator('#prompt').inner_text()
  pg.locator('#answer').fill('1');pg.locator('#quiz button').click();assert pg.locator('#feedback').inner_text().startswith('Đúng')
  pg.reload();assert 'magnitude' in pg.locator('#skill').inner_text()
  pg.locator('#wordanswer').fill('displacement');pg.locator('#wordquiz button').click();assert 'Đúng' in pg.locator('#wordfeedback').inner_text()
  if width==360 and os.getenv('PKS_SCREENSHOT'):pg.screenshot(path=os.environ['PKS_SCREENSHOT'],full_page=True)
  pg.evaluate('navigator.serviceWorker.ready');pg.reload();pg.wait_for_function('!!navigator.serviceWorker.controller')
  ctx.set_offline(True);pg.reload();assert 'magnitude' in pg.locator('#skill').inner_text()
  pg.locator('#mode').select_option('fixed');pg.wait_for_function("document.querySelector('#reason')?.textContent.includes('cố định')")
  pg.goto(root+'lab/research.html');pg.locator('#setup button').click();pg.locator('#pre').fill('4');pg.locator('#record button').click();assert '0/1' in pg.locator('#summary').inner_text()
  pg.locator('#list input[type=number]').fill('7');pg.locator('#list input[type=number]').press('Tab');assert '3.00' in pg.locator('#summary').inner_text()
  with pg.expect_download() as f:pg.locator('#export').click()
  data=pathlib.Path(f.value.path()).read_text();assert 'DEMO,' in data and ',fixed,4,7' in data
  pg.reload();pg.locator('#importfile').set_input_files({'name':'session.csv','mimeType':'text/csv','buffer':data.encode()});pg.locator('#list input[type=number]').wait_for();assert '3.00' in pg.locator('#summary').inner_text()
  print(width,'math, state, offline reload, fixed arm, anonymous CSV PASS',flush=True);ctx.close()
 b.close()
