from pathlib import Path
from PIL import Image
base = Path('/Users/edy/Desktop/hyper-ai-force-site')
logo = Image.open(base / 'public/images/logo/ai-force-logo-light.png').convert('RGBA')

def make_square(size):
    canvas = Image.new('RGBA', (size, size), (15, 17, 19, 255))
    pad = int(size * 0.14)
    max_w = size - pad * 2
    max_h = size - pad * 2
    ratio = min(max_w / logo.width, max_h / logo.height)
    w = max(1, int(logo.width * ratio))
    h = max(1, int(logo.height * ratio))
    scaled = logo.resize((w, h), Image.Resampling.LANCZOS)
    x = (size - w) // 2
    y = (size - h) // 2
    canvas.alpha_composite(scaled, (x, y))
    return canvas.convert('RGB')

icon32 = make_square(32)
icon180 = make_square(180)
icon192 = make_square(192)
icon512 = make_square(512)
ico_path = base / 'public/favicon.ico'
icon32.save(ico_path, format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])
icon180.save(base / 'public/apple-touch-icon.png', format='PNG')
icon192.save(base / 'public/icon-192.png', format='PNG')
icon512.save(base / 'public/icon-512.png', format='PNG')
icon32.save(base / 'app/favicon.ico', format='ICO', sizes=[(16,16),(32,32),(48,48)])
print('favicon', ico_path.stat().st_size, 'apple', (base/'public/apple-touch-icon.png').stat().st_size)