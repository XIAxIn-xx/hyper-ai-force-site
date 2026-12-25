from pathlib import Path
base = Path('/Users/edy/Desktop/hyper-ai-force-site')

# SiteDocument icons
path = base / 'components/site/SiteDocument.tsx'
text = path.read_text(encoding='utf-8')
if 'icons:' in text and 'favicon.ico' in text:
    print('SiteDocument icons already present')
else:
    old = '''export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hyper AI Force Limited | AI Robotics",
    template: "%s"
  },
  robots: process.env.VERCEL_ENV === "preview" || process.env.SITE_NOINDEX === "true" ? { index: false, follow: false } : undefined,
  description:
    "Hyper AI Force Limited develops robotic systems for physical security, autonomous patrol and facility operations.",
'''
    new = '''export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hyper AI Force Limited | AI Robotics",
    template: "%s"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }]
  },
  robots: process.env.VERCEL_ENV === "preview" || process.env.SITE_NOINDEX === "true" ? { index: false, follow: false } : undefined,
  description:
    "Hyper AI Force Limited develops robotic systems for physical security, autonomous patrol and facility operations.",
'''
    if old not in text: raise SystemExit('SiteDocument metadata block missing')
    path.write_text(text.replace(old, new, 1), encoding='utf-8')
    print('SiteDocument icons OK')

# Cookie button: slightly denser on mobile via class tweak already in JSX; tighten shared button padding
cpath = base / 'components/site/CookiePreferences.tsx'
ctext = cpath.read_text(encoding='utf-8')
old_btn = 'const button = "min-h-11 rounded-md border border-white/20 px-4 py-2 text-sm hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-300";'
new_btn = 'const button = "min-h-10 rounded-md border border-white/20 px-3 py-1.5 text-xs hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-300 md:min-h-11 md:px-4 md:py-2 md:text-sm";'
if old_btn in ctext:
    cpath.write_text(ctext.replace(old_btn, new_btn, 1), encoding='utf-8')
    print('Cookie button denser on mobile')
elif new_btn in ctext:
    print('Cookie button already denser')
else:
    print('Cookie button class not found; leave as-is')

# globals: resource card hover + slight header polish
gpath = base / 'app/globals.css'
gtext = gpath.read_text(encoding='utf-8')
if '.resource-card' not in gtext:
    snippet = '''
@media (hover: hover) and (pointer: fine) {
  .resource-card:hover {
    transform: translateY(-3px);
    border-color: rgb(114 122 132 / .7);
    box-shadow: inset 0 1px 0 white, inset 0 -1px 0 rgb(83 91 101 / .13), 0 18px 40px -28px rgb(15 17 19 / .5);
  }
}
'''
    gpath.write_text(gtext.rstrip() + '\n' + snippet, encoding='utf-8')
    print('globals resource-card hover OK')
else:
    print('globals already has resource-card')

# Verify key strings
checks = {
  'resources ese gone': 'ese' not in (base/'data/resources.ts').read_text() or 'ese-product' in (base/'data/resources.ts').read_text(),
  'resources title empty': 'title: ""' in (base/'data/resources.ts').read_text(),
  'country w42 gone': 'w-[42%]' not in (base/'components/sections/ContactSection.tsx').read_text(),
  'cookie compact': 'inset-x-0 bottom-0' in (base/'components/site/CookiePreferences.tsx').read_text(),
  'favicon': (base/'public/favicon.ico').exists(),
  'home 01': '01 / OUR ROBOTS' in (base/'data/home.ts').read_text(),
  'home 06 philosophy': '06 / OUR PHILOSOPHY' in (base/'data/home.ts').read_text(),
  'home 07': '07 / WORK WITH US' in (base/'data/home.ts').read_text(),
  'GLP label': 'Global Logistic Properties' in (base/'components/sections/HomeStory.tsx').read_text(),
  'Reveal initial': 'opacity: 0' in (base/'components/sections/Reveal.tsx').read_text(),
}
for k,v in checks.items():
    print(('OK' if v else 'FAIL'), k)