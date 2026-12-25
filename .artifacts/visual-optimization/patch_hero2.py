from pathlib import Path
import re
path = Path('/Users/edy/Desktop/hyper-ai-force-site/components/sections/HeroSection.tsx')
text = path.read_text(encoding='utf-8')
if 'heroReady' not in text:
    text = text.replace(
        'const [playing, setPlaying] = useState(false);',
        'const [playing, setPlaying] = useState(false);\n  const [heroReady, setHeroReady] = useState(false);\n  useEffect(() => {\n    const id = window.setTimeout(() => setHeroReady(true), 40);\n    return () => window.clearTimeout(id);\n  }, []);'
    )
text = text.replace('initial={reduced ? false : { opacity: 0, y: 18 }}', 'initial={false}')
text = text.replace('initial={reduced ? false : { opacity: 0, y: 28 }}', 'initial={false}')
text = text.replace('initial={reduced ? false : { opacity: 0, y: 20 }}', 'initial={false}')
repls = [
('''            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="zh-eyebrow text-lg font-semibold uppercase tracking-[0.16em] text-slate-300 md:text-xl"
''', '''            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [18, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="zh-eyebrow text-lg font-semibold uppercase tracking-[0.16em] text-slate-300 md:text-xl"
'''),
('''            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
''', '''            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [28, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.75, delay: reduced || !heroReady ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
'''),
('''            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="zh-copy zh-hero-copy mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg md:leading-8"
''', '''            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [20, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.7, delay: reduced || !heroReady ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="zh-copy zh-hero-copy mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg md:leading-8"
'''),
('''            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
''', '''            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [18, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.7, delay: reduced || !heroReady ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
'''),
('''                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.14 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
''', '''                initial={false}
                animate={heroReady && !reduced ? { opacity: [0, 1], y: [18, 0] } : { opacity: 1, y: 0 }}
                transition={{ duration: reduced || !heroReady ? 0 : 0.65, delay: reduced || !heroReady ? 0 : 0.14 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
'''),
]
for old, new in repls:
    if old not in text:
        print('skip missing block', old[:60].replace('\n',' '))
    else:
        text = text.replace(old, new, 1)
        print('replaced', old[20:40].replace('\n',' '))
path.write_text(text, encoding='utf-8')
print('heroReady count', text.count('heroReady'))