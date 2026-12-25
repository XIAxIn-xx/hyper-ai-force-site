import json, subprocess, time, urllib.request, base64, shutil, sys
from pathlib import Path

user_site = subprocess.check_output([sys.executable, '-m', 'site', '--user-site'], text=True).strip()
if user_site not in sys.path:
    sys.path.insert(0, user_site)
import websocket

chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
out = Path('/Users/edy/Desktop/hyper-ai-force-site/.artifacts/visual-optimization/screens')
out.mkdir(parents=True, exist_ok=True)
profile = Path('/Users/edy/Desktop/hyper-ai-force-site/.artifacts/visual-optimization/cdp-profile')
if profile.exists():
    shutil.rmtree(profile)
profile.mkdir()

port = 9333
proc = subprocess.Popen([
    chrome, '--headless=new', '--remote-debugging-port=%d' % port,
    '--user-data-dir=%s' % profile, '--disable-gpu', '--hide-scrollbars', 'about:blank'
], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

for _ in range(50):
    try:
        urllib.request.urlopen('http://127.0.0.1:%d/json/version' % port, timeout=1)
        break
    except Exception:
        time.sleep(0.2)
else:
    raise SystemExit('cdp not up')

tabs = json.loads(urllib.request.urlopen('http://127.0.0.1:%d/json/list' % port).read().decode())
ws_url = tabs[0]['webSocketDebuggerUrl']
ws = websocket.create_connection(ws_url)
state = {'n': 0}

def call(method, params=None):
    state['n'] += 1
    i = state['n']
    ws.send(json.dumps({'id': i, 'method': method, 'params': params or {}}))
    while True:
        data = json.loads(ws.recv())
        if data.get('id') == i:
            return data

call('Page.enable')
call('Runtime.enable')

jobs = [
    ('home-desktop.png', 'http://127.0.0.1:3020/', 1440, 900, None),
    ('home-desktop-products.png', 'http://127.0.0.1:3020/', 1440, 900, "var el=document.getElementById('home-products'); if(el) el.scrollIntoView({block:'start'});"),
    ('home-mobile-cookie.png', 'http://127.0.0.1:3020/', 390, 844, None),
    ('resources-desktop.png', 'http://127.0.0.1:3020/resources', 1440, 1100, 'window.scrollTo(0, 520);'),
    ('contact-desktop.png', 'http://127.0.0.1:3020/contact', 1440, 1100, "var f=document.querySelector('form'); if(f) f.scrollIntoView({block:'center'});"),
    ('contact-mobile.png', 'http://127.0.0.1:3020/contact', 390, 900, "var f=document.querySelector('form'); if(f) f.scrollIntoView({block:'center'});"),
]

for name, url, w, h, js in jobs:
    call('Emulation.setDeviceMetricsOverride', {
        'width': w, 'height': h, 'deviceScaleFactor': 1, 'mobile': w < 800
    })
    call('Page.navigate', {'url': url})
    # wait for load + hydration
    for _ in range(80):
        val = call('Runtime.evaluate', {
            'expression': "!!document.querySelector('main#main-content') && document.body.innerText.length > 80",
            'returnByValue': True
        })
        if val.get('result', {}).get('result', {}).get('value'):
            break
        time.sleep(0.2)
    time.sleep(1.3)
    if js:
        call('Runtime.evaluate', {'expression': js})
        time.sleep(0.9)
    if 'cookie' in name:
        for _ in range(30):
            val = call('Runtime.evaluate', {
                'expression': "!!document.getElementById('cookie-banner-title')",
                'returnByValue': True
            })
            if val.get('result', {}).get('result', {}).get('value'):
                break
            time.sleep(0.2)
        time.sleep(0.4)
    result = call('Page.captureScreenshot', {'format': 'png', 'fromSurface': True})
    (out / name).write_bytes(base64.b64decode(result['result']['data']))
    body = call('Runtime.evaluate', {'expression': 'document.body.innerText', 'returnByValue': True})
    text = body.get('result', {}).get('result', {}).get('value', '')
    print(name, (out / name).stat().st_size)
    print('  Request a Demo', 'Request a Demo' in text)
    print('  Explore Technology', 'Explore Technology' in text)
    print('  cookie', 'Cookies & preferences' in text)
    print('  Country / region code', 'Country / region code' in text)
    print('  Product literature', 'Product literature' in text)

ws.close()
proc.terminate()
print('done')