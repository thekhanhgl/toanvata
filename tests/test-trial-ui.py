"""Kiểm thử bằng dữ liệu DEMO trên một thiết bị dùng chung."""
import functools, http.server, json, os, pathlib, threading
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/lab/'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for width in (360,768,1366):
        ctx=b.new_context(viewport={'width':width,'height':820},accept_downloads=True)
        t=ctx.new_page();t.goto(url+'research.html');t.locator('#setup button').click()
        for arm in ('adaptive','fixed'):
            t.locator('#arm').select_option(arm);t.locator('#pre').fill('4');t.locator('#record button').click()
        hrefs=t.locator('#list a').evaluate_all('(links)=>links.map(l=>l.href)')
        p=ctx.new_page();p.goto(hrefs[0]);p.locator('#answer').fill('1');p.locator('#form button').click()
        assert 'Đúng' in p.locator('#feedback').inner_text()
        p.evaluate('navigator.serviceWorker.ready');p.reload();p.wait_for_function('!!navigator.serviceWorker.controller')
        ctx.set_offline(True);p.reload();assert '2 / 18' in p.locator('#step').inner_text()
        for i in range(2,19):
            p.locator('#answer').fill('0');p.locator('#form button').click();p.locator('#next').click()
        assert 'hoàn thành 18' in p.locator('#step').inner_text()
        with p.expect_download() as d:p.locator('#download').click()
        log=pathlib.Path(d.value.path());trace=json.loads(log.read_text());assert len(trace['responses'])==18
        p.goto(hrefs[1]);p.wait_for_function("document.querySelector('#step')?.textContent.includes('1 / 18')");assert '1 / 18' in p.locator('#step').inner_text()
        for i in range(2):
            t.locator('#list input[type=file]').nth(i).set_input_files({'name':'trace.json','mimeType':'application/json','buffer':log.read_bytes()})
        assert '18/18' in t.locator('#list [role=status]').first.inner_text()
        assert 'không khớp' in t.locator('#list [role=status]').last.inner_text()
        p.goto(url+'about.html');p.locator('#weak').select_option(index=2)
        assert 'Tích vô hướng: 12 lượt' in p.locator('#comparison').inner_text()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        ctx.close();print(width,'PASS trial, offline resume, replay, isolation and comparison',flush=True)
    b.close()
