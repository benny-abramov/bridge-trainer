"""Turns sayc_data.ts (the SAYC test hands from saycbridge/yarborough) into cases.json.

Each case: group, line, hand (clubs.diamonds.hearts.spades), expected call, history, vulnerability, comment.
"""
import json, re, sys
from pathlib import Path

here = Path(__file__).parent
text = (here / 'sayc_data.ts').read_text(encoding='utf-8')
cases, group = [], None
entry = re.compile(r'\[\s*("[^"]*"(?:\s*,\s*"[^"]*")*)\s*,?\s*\]\s*,?\s*(?://\s*(.*))?$')
for n, line in enumerate(text.splitlines(), 1):
    m = re.match(r'\s*(test_\w+)\s*:\s*\[', line)
    if m:
        group = m.group(1)
        line = line[m.end() - 1:]
    if not group:
        continue
    for m in re.finditer(r'\[\s*"[^"\]]*"(?:\s*,\s*"[^"]*")*\s*,?\s*\]', line):
        parts = re.findall(r'"([^"]*)"', m.group(0))
        rest = line[m.end():]
        comment = rest.split('//', 1)[1].strip() if '//' in rest else ''
        hand, call, hist, vul = (parts + ['', 'None'])[:4] if len(parts) >= 2 else (None,) * 4
        if hand is None or not re.fullmatch(r'[2-9TJQKA]*(\.[2-9TJQKA]*){3}', hand):
            print(f'skipped line {n}: {line.strip()}', file=sys.stderr)
            continue
        cases.append(dict(group=group, line=n, hand=hand, expected=call, history=hist, vul=vul or 'None', comment=comment))
(here / 'cases.json').write_text(json.dumps(cases, indent=1), encoding='utf-8')
# The same list as a script, for run.html (a file:// page can't fetch JSON).
(here / 'cases.js').write_text('const CASES = ' + json.dumps(cases) + ';\n', encoding='utf-8')
print(len(cases), 'cases in', len({c['group'] for c in cases}), 'groups')
