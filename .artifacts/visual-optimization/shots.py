import json, os, subprocess, time, base64
from pathlib import Path
out = Path('/Users/edy/Desktop/hyper-ai-force-site/.artifacts/visual-optimization/screens')
out.mkdir(parents=True, exist_ok=True)
chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
profile = '/Users/edy/Desktop/hyper-ai-force-site/.artifacts/visual-optimization/chrome-profile'
Path(profile).mkdir(exist_ok=True)

# Use Chrome headless=new with screenshot via remote debugging + a small script is heavy.
# Simpler: --headless --screenshot --window-size
shots = [
  ('home-desktop.png', 'http://127.0.0.1:3020/', 1440, 900),
  ('home-desktop-products.png', 'http://127.0.0.1:3020/#home-products', 1440, 900),
  ('resources-desktop.png', 'http://127.0.0.1:3020/resources', 1440, 900),
  ('contact-desktop.png', 'http://127.0.0.1:3020/contact', 1440, 900),
  ('home-mobile-cookie.png', 'http://127.0.0.1:3020/?shot=cookie', 390, 844),
  ('contact-mobile.png', 'http://127.0.0.1:3020/contact', 390, 844),
]

for name, url, w, h in shots:
    dest = out / name
    cmd = [chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars',
           f'--window-size={w},{h}', f'--screenshot={dest}', url]
    print('shot', name)
    subprocess.run(cmd, check=False, capture_output=True, text=True)
    print(' exists', dest.exists(), dest.stat().st_size if dest.exists() else 0)

# Better multi-size favicon via png pack
from PIL import Image
base = Path('/Users/edy/Desktop/hyper-ai-force-site')
logo = Image.open(base/'public/images/logo/ai-force-logo-light.png').convert('RGBA')
def make_square(size):
    canvas = Image.new('RGBA', (size, size), (15, 17, 19, 255))
    pad = int(size * 0.14)
    ratio = min((size-2*pad)/logo.width, (size-2*pad)/logo.height)
    w, h = max(1,int(logo.width*ratio)), max(1,int(logo.height*ratio))
    scaled = logo.resize((w,h), Image.Resampling.LANCZOS)
    canvas.alpha_composite(scaled, ((size-w)//2, (size-h)//2))
    return canvas
imgs = [make_square(s) for s in (16,32,48)]
# PIL ICO: save largest with append_images
imgs[-1].save(base/'public/favicon.ico', format='ICO', sizes=[(16,16),(32,32),(48,48)], append_images=imgs[:-1])
print('favicon size', (base/'public/favicon.ico').stat().st_size)