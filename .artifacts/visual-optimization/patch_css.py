from pathlib import Path
hs = Path('/Users/edy/Desktop/hyper-ai-force-site/components/sections/HomeStory.tsx').read_text(encoding='utf-8')
assert 'from "@/components/sections/Reveal"' in hs
assert 'copy.philosophy.eyebrow' in hs
assert 'Global Logistic Properties' in hs
assert 'styles.techGrid' in hs
print('HomeStory OK', 'Reveal count', hs.count('Reveal'))
path = Path('/Users/edy/Desktop/hyper-ai-force-site/components/sections/HomeStory.module.css')
text = path.read_text(encoding='utf-8')
if '.techGrid' in text:
    print('CSS already patched')
else:
    addition = '''.techGrid { position: relative; isolation: isolate; }
.techGrid::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: .35;
  background-image:
    linear-gradient(rgb(201 205 210 / .05) 1px, transparent 1px),
    linear-gradient(90deg, rgb(201 205 210 / .05) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: linear-gradient(180deg, rgb(0 0 0 / .55), transparent 88%);
}
.techGrid > * { position: relative; z-index: 1; }
.productImage, .applicationImage, .caseImage {
  transition: transform .55s cubic-bezier(.22, 1, .36, 1), box-shadow .55s cubic-bezier(.22, 1, .36, 1);
}
.productImage img, .applicationImage img, .caseVideo {
  transition: transform .7s cubic-bezier(.22, 1, .36, 1), filter .55s ease;
}
@media (hover: hover) and (pointer: fine) {
  .product:hover .productImage, .application:hover .applicationImage { transform: translateY(-4px); }
  .product:hover .productImage img, .application:hover .applicationImage img { transform: scale(1.035); }
  .application:hover .applicationArrow { transform: translate(3px, -3px); }
  .value:hover { border-top-color: rgb(173 64 13 / .55); }
  .primaryButton { transition: background .2s, transform .25s cubic-bezier(.22, 1, .36, 1), box-shadow .25s; }
  .primaryButton:hover { transform: translateY(-1px); box-shadow: 0 10px 28px -16px rgb(243 112 33 / .8); }
}
.applicationArrow { transition: transform .25s cubic-bezier(.22, 1, .36, 1); }
.philosophyTop { align-items: flex-end; }
.philosophyTop .eyebrow { margin-bottom: 10px; }

'''
    marker = '@media (prefers-reduced-motion: reduce) {'
    idx = text.rfind(marker)
    if idx < 0: raise SystemExit('motion marker missing')
    text = text[:idx] + addition + text[idx:]
    old = '''@media (prefers-reduced-motion: reduce) {
  .home a, .home img, .home svg { transition: none; }
  .textLink:hover svg { transform: none; }
}'''
    new = '''@media (prefers-reduced-motion: reduce) {
  .home a, .home img, .home svg, .productImage, .applicationImage, .caseImage, .productImage img, .applicationImage img, .caseVideo, .applicationArrow, .primaryButton { transition: none !important; }
  .textLink:hover svg, .application:hover .applicationArrow, .product:hover .productImage, .application:hover .applicationImage, .product:hover .productImage img, .application:hover .applicationImage img, .primaryButton:hover { transform: none !important; }
  .techGrid::before { opacity: .2; }
}'''
    if old not in text: raise SystemExit('old motion block missing')
    text = text.replace(old, new, 1)
    path.write_text(text, encoding='utf-8')
    print('CSS patched')