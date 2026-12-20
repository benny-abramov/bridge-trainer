"""Bids every SAYC test hand with our bot (run.html in headless Chrome) and writes results.json.

Cases whose auction our bot didn't reproduce are retried with a larger budget. Our bot's call is
the same whenever the auction is reproduced, so the runs are combined.
Usage: python -I tools/sayc/run.py [retries]   (then report.py)
Delete results.json to start over.
"""
import html, json, re, subprocess, sys
from pathlib import Path

here = Path(__file__).parent
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

def run(query):
    url = (here / 'run.html').resolve().as_uri() + query
    dom = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--virtual-time-budget=60000000', '--dump-dom', url],
                         capture_output=True, text=True, encoding='utf-8', timeout=900).stdout
    return json.loads(html.unescape(re.search(r'<pre id="out">(.*)</pre>', dom, re.S).group(1)))['results']

# Resume from the last saved results (each pass is saved), or bid every case first.
out = here / 'results.json'
saved = json.loads(out.read_text(encoding='utf-8')) if out.exists() else None
if isinstance(saved, dict):
    saved = saved['results']  # the format of a run by hand
results = {r['index']: r for r in saved} if saved else {r['index']: r for r in run('')}

def save():
    out.write_text(json.dumps([results[i] for i in sorted(results)], indent=1), encoding='utf-8')

save()
for attempt in range(int(sys.argv[1]) if len(sys.argv) > 1 else 2):
    missing = [i for i, r in results.items() if r['status'] == 'unreached']
    if not missing:
        break
    for r in run(f'?seat=1000&restarts=20&only={",".join(map(str, missing))}'):
        if r['status'] != 'unreached' or r.get('depth', -1) > results[r['index']].get('depth', -1):
            results[r['index']] = r
    save()
    print('retry', attempt + 1, ':', len(missing), '->', sum(r['status'] == 'unreached' for r in results.values()), 'not reached', flush=True)
