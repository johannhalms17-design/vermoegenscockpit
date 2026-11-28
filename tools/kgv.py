"""KGV (trailing P/E) je Aktie von Yahoo Finance in idx.json schreiben. Aufruf: python3 tools/kgv.py"""
import json, os, subprocess, time, datetime
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def pe(a):
    now = int(time.time())
    r = subprocess.run(['curl', '-sS', '-m', '20', '-A', 'Mozilla/5.0', f"https://query2.finance.yahoo.com/ws/fundamentals-timeseries/v1/finance/timeseries/{a['sym']}?type=trailingPeRatio&period1={now-86400*30}&period2={now+86400}"], capture_output=True, text=True)
    try:
        v = [x for x in json.loads(r.stdout)['timeseries']['result'][0]['trailingPeRatio'] if x][-1]
        return a['n'], round(v['reportedValue']['raw'], 1), v.get('asOfDate')
    except Exception:
        return a['n'], None, None
idx = json.load(open(f'{ROOT}/idx.json'))
with ThreadPoolExecutor(12) as ex:
    res = {n: (v, d) for n, v, d in ex.map(pe, idx['A'])}
for a in idx['A']:
    v, d = res.get(a['n'], (None, None))
    if v is not None: a['pe'] = v; a['ped'] = d
    else: a.pop('pe', None); a.pop('ped', None)
json.dump(idx, open(f'{ROOT}/idx.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('KGV:', sum(1 for v in res.values() if v[0] is not None), 'von', len(res))
