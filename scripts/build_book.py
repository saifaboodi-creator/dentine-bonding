#!/usr/bin/env python3
"""Build the book: manuscript/*.md -> output/Bonding_in_Dentistry_updated_<YYYY-MM>.md and .docx.

Usage: python3 scripts/build_book.py YYYY-MM [--md-only OUTDIR]
"""
import calendar, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BREAK = '```{=openxml}\n<w:p><w:r><w:br w:type="page"/></w:r></w:p>\n```'

ym = sys.argv[1]
year, month = ym.split('-')
out = Path(sys.argv[3]) if '--md-only' in sys.argv else ROOT / 'output'
src = ROOT / 'manuscript'
text = '\n\n'.join((src / f).read_text().strip()
                   for f in ['00_front_matter.md'] + [f'ch{n:02d}.md' for n in range(1, 28)])
text = re.sub(r'^\*[A-Z][a-z]{2} \d{1,2}, \d{4} · @[^*\n]*\*\n\n?', '', text, flags=re.M)
def brk(m):
    return f'{BREAK}\n\n{m[0]}'
text = re.sub(r'^# (Contents|Part |Chapter |Bonding in Dentistry — Glossary).*$', brk, text, flags=re.M)
text = re.sub(r'(?m)^date: .*$', f'date: "Manuscript draft · updated {calendar.month_name[int(month)]} {year}"', text, count=1)
md = out / f'Bonding_in_Dentistry_updated_{ym}.md'
md.write_text(text + '\n')
if '--md-only' not in sys.argv:
    subprocess.run(['pandoc', str(md), '-o', str(md.with_suffix('.docx')), '--toc', '--toc-depth=1',
                    f'--resource-path={src}'], check=True)
