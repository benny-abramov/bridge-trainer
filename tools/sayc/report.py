"""Writes docs/sayc-differences.md from cases.json and results.json (see run.py)."""
import json
from collections import Counter, defaultdict
from pathlib import Path

here = Path(__file__).parent
cases = json.loads((here / 'cases.json').read_text(encoding='utf-8'))
results = {r['index']: r for r in json.loads((here / 'results.json').read_text(encoding='utf-8'))}
HCP = dict(A=4, K=3, Q=2, J=1)

def hand(spec):
    c, d, h, s = spec.split('.')
    pts = sum(HCP.get(x, 0) for x in spec)
    shape = '-'.join(str(len(x)) for x in (s, h, d, c))
    return f"♠{s or '—'} ♥{h or '—'} ♦{d or '—'} ♣{c or '—'} ({pts} HCP, {shape})"

def auction(c, lead):
    calls = c['history'].split()
    if not calls:
        return 'opening bid'
    text = ' '.join(calls) + ' → ?'
    return text + (f' (the first {lead} pass{"es" if lead > 1 else ""} dropped)' if lead else '')

def label(c):
    return f"L{c['line']}"

same, diff, unreached, other = [], [], [], []
for i, c in enumerate(cases):
    r = results[i]
    (diff if r['status'] == 'ok' and r['ours'] != c['expected'] else
     same if r['status'] == 'ok' else unreached if r['status'] == 'unreached' else other).append(i)

groups = list(dict.fromkeys(c['group'] for c in cases))
out = []
w = out.append
w('# Our bot against the SAYC test hands')
w('')
w('The test hands come from [saycbridge/yarborough](https://github.com/saycbridge/yarborough), file')
w('`src/engine/harness/sayc_data.ts`: hands with the auction so far and the call Standard American')
w('Yellow Card (SAYC) expects. They are © 2013 The SAYCBridge Authors, under the BSD 3-Clause license.')
w('')
w('Made by `tools/sayc/` (`extract.py`, `run.py`, `report.py`; see the notes at the end). Each')
w('**L** number is the line in `tools/sayc/sayc_data.ts`.')
w('')
w('| | Cases |')
w('|---|---:|')
w(f'| Our bot bids the same as SAYC | {len(same)} |')
w(f'| Our bot bids differently | {len(diff)} |')
w(f"| Our bot never reaches the test's auction | {len(unreached)} |")
if other:
    w(f'| Errors | {len(other)} |')
w(f'| **Total** | **{len(cases)}** |')
w('')
w('## Contents')
w('')
w('- [1. Different calls](#1-different-calls), by topic')
w("- [2. Auctions our bot never reaches](#2-auctions-our-bot-never-reaches)")
w('- [3. Topics where our bot agrees](#3-topics-where-our-bot-agrees)')
w('- [4. How this was made](#4-how-this-was-made)')
w('')
w('Topics, with the number of different calls / auctions not reached / same:')
w('')
for g in groups:
    ids = [i for i, c in enumerate(cases) if c['group'] == g]
    n = lambda lst: sum(i in lst for i in ids)
    w(f"- `{g}`: {n(diff)} / {n(unreached)} / {n(same)}")
w('')

w('## 1. Different calls')
w('')
w("Our bot reached the test's auction but chose another call. \"Ours\" is followed by the")
w("explanation our bot gives in Play a Hand; \"Note\" is the comment in the SAYC file (page and hand")
w('numbers refer to the SAYC book), if any.')
for g in groups:
    ids = [i for i in diff if cases[i]['group'] == g]
    if not ids:
        continue
    w('')
    w(f'### {g} ({len(ids)})')
    for i in ids:
        c, r = cases[i], results[i]
        w('')
        w(f"- **{label(c)}** {hand(c['hand'])}")
        w(f"  - Auction: {auction(c, r['lead'])}" + (f"; vulnerable: {c['vul']}" if c['vul'] != 'None' else ''))
        w(f"  - SAYC: **{c['expected']}** · Ours: **{r['ours']}**" + (f" ({r['why']})" if r['why'] else ''))
        if c['comment']:
            w(f"  - Note: {c['comment']}")

w('')
w('## 2. Auctions our bot never reaches')
w('')
w("For these the other three hands were dealt at random many times, and our bot never bid the")
w("test's auction. \"Stops at\" is the first call our bot never made, with the calls it made there")
w("instead (how often, in the deals that got that far). Often it's a call our bot doesn't know")
w("(a convention it doesn't play), or a call the test hand itself would have made differently.")
for g in groups:
    ids = [i for i in unreached if cases[i]['group'] == g]
    if not ids:
        continue
    w('')
    w(f'### {g} ({len(ids)})')
    for i in ids:
        c, r = cases[i], results[i]
        calls = c['history'].split()[r['lead']:]
        d = r['depth']
        got = ', '.join(f'{k} ×{v}' for k, v in Counter(r['got']).most_common(4))
        w('')
        w(f"- **{label(c)}** {hand(c['hand'])}: SAYC **{c['expected']}** after {auction(c, r['lead'])}")
        w(f"  - Stops at: **{r['wanted']}** (call {d + 1}: {' '.join(calls[:d]) or 'the opening'} → {r['wanted']}); ours instead: {got or '—'}")
        if c['comment']:
            w(f"  - Note: {c['comment']}")

w('')
w('## 3. Topics where our bot agrees')
w('')
for g in groups:
    ids = [i for i in same if cases[i]['group'] == g]
    total = sum(c['group'] == g for c in cases)
    if ids:
        w(f'- `{g}`: {len(ids)} of {total}')

if other:
    w('')
    w('## Errors')
    for i in other:
        w(f"- **{label(cases[i])}**: {results[i].get('error', results[i]['status'])}")

w('')
w('## 4. How this was made')
w('')
w("- Our bot always deals as South and South always opens, so when the test's auction starts with")
w("  passes, those passes are dropped and the first bidder is treated as the dealer.")
w('- The test hand is put in its seat; the other three hands are dealt at random, one seat at a')
w("  time, until our bot (`bidAuction` in `js/auction.js`) bids the test's auction. Our bot judges")
w("  partner only by the auction, so its call with the test hand is then the same for any such deal.")
w("- Vulnerability is ignored: our bot doesn't use it.")
w("- East-West use our bot's competitive rules (section 8.2 of `docs/bot-rules.md`), which are much")
w("  narrower than North-South's, so many competitive auctions can't be reached.")
w('- To run it again: `python -I tools/sayc/run.py` then `python -I tools/sayc/report.py`.')
(here.parent.parent / 'docs' / 'sayc-differences.md').write_text('\n'.join(out) + '\n', encoding='utf-8')
print('same', len(same), 'diff', len(diff), 'unreached', len(unreached), 'other', len(other))
