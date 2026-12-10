"""Run with CHROMIUM_PATH pointing to a Chromium binary if needed."""
import functools, http.server, os, pathlib, threading
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
    for width in (360,768,1366):
        ctx=b.new_context(viewport={'width':width,'height':800})
        p=ctx.new_page()
        p.goto(f'http://127.0.0.1:{server.server_port}/exam/')
        p.get_by_text('Tạo đề và bắt đầu').click()
        p.locator('input[value=A]').check()
        p.reload()
        assert p.locator('input[value=A]').is_checked()
        for i in range(22):
            p.locator('select').select_option(index=i)
            p.wait_for_function("Array.from(document.querySelectorAll('.piece img')).every(im=>im.naturalWidth>0)")
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.locator('select').select_option(index=12)
        p.locator('input[value=Đ]').first.check()
        p.locator('select').select_option(index=16)
        p.locator('input').fill('1,04')
        p.on('dialog',lambda dialog:dialog.accept())
        p.locator('#submit').click()
        assert p.locator('tbody tr').count()==22
        assert p.locator('[data-answer]').nth(16).inner_text()=='1,04'
        p.get_by_text('Tạo đề thử mới').click()
        p.evaluate("let x=JSON.parse(localStorage.getItem('pks-exam-v1'));x.end=1;localStorage.setItem('pks-exam-v1',JSON.stringify(x))")
        p.reload()
        assert '0/10' in p.locator('#work h2').inner_text()
        for summary in p.locator('summary').all():
            summary.click()
        p.wait_for_function("document.querySelectorAll('#archive img').length===9")
        assert p.locator('#archive img').count()==9
        print(width,'PASS exam UI',flush=True)
        ctx.close()
    b.close()
