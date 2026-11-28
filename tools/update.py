"""Schnell-Update: holt nur neue Kurstage, Intraday-Kurse und Deka-Preise und schreibt idx.json + d/*.json neu.
Aufruf: python3 tools/update.py   (aus dem Projektordner)"""
import json, subprocess, sys, os, time, math, statistics, datetime, glob, urllib.parse
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def getj(url):
    for i in range(3):
        r = subprocess.run(['curl', '-sS', '-m', '20', '-A', 'Mozilla/5.0', url], capture_output=True, text=True)
        try:
            return json.loads(r.stdout)
        except Exception:
            time.sleep(1 + i)
    return None
def chart(sym, rng, iv, div=False):
    d = getj(f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?range={rng}&interval={iv}' + ('&events=div' if div else ''))
    try:
        return d['chart']['result'][0]
    except Exception:
        return None
def sig(v): return float(f'{v:.5g}')
def dec(o):
    t = 0; out = []
    for d, c in zip(o['t'], o['c']):
        t += d; out.append([t, c])
    return out
def enc(pts):
    t = [p[0] for p in pts]
    return {'t': [t[0]] + [t[k] - t[k - 1] for k in range(1, len(t))], 'c': [p[1] for p in pts]}

idx = json.load(open(f'{ROOT}/idx.json'))
shards = {int(os.path.basename(p)[:-5]): json.load(open(p)) for p in glob.glob(f'{ROOT}/d/*.json')}
D = {}
for h, o in shards.items():
    for k, v in o.items():
        D[k] = (h, v)

def upd(key):
    h, v = D[key]
    p = v.get('p')
    if not p or not p.get('sym'):
        return key, None
    sym = p['sym']
    r = chart(sym, '1mo', '1d', div=key.startswith('a:'))
    if not r or not r.get('timestamp'):
        return key, None
    m = r['meta']; cl = r['indicators']['quote'][0].get('close') or []
    pts = dec(p); last = pts[-1][0]
    new = [[int(t // 86400), sig(c)] for t, c in zip(r['timestamp'], cl) if c is not None]
    for d, c in new:
        if d > last: pts.append([d, c])
        elif d == last: pts[-1][1] = c
    q = enc(pts); p['t'], p['c'] = q['t'], q['c']
    p['hi'], p['lo'] = m.get('fiftyTwoWeekHigh', p.get('hi')), m.get('fiftyTwoWeekLow', p.get('lo'))
    dv = (r.get('events') or {}).get('dividends') or {}
    if dv:
        have = {d for d, _ in p.get('div', [])}
        for x in dv.values():
            d = int(x['date'] // 86400)
            if all(abs(d - h0) > 3 for h0 in have):
                p.setdefault('div', []).append([d, round(x['amount'], 4)])
    if 'i1' in p or key.startswith('a:') or sym.endswith('.DE'):
        for rng, iv, k in (('1d', '5m', 'i1'), ('5d', '30m', 'i5')):
            x = chart(sym, rng, iv)
            try:
                c = x['indicators']['quote'][0]['close']
                pp = [[int(t // 60), sig(v2)] for t, v2 in zip(x['timestamp'], c) if v2 is not None]
                if len(pp) > 3: p[k] = enc(pp)
            except Exception:
                pass
    return key, pts

def deka(row):
    hdr = getj(f"https://www.deka.de/fonds/api/fonds/{row['i']}/hero")
    return row['i'], hdr

t0 = time.time()
keys = [k for k in D if D[k][1].get('p')]
with ThreadPoolExecutor(16) as ex:
    res = dict(ex.map(upd, keys))
with ThreadPoolExecutor(16) as ex:
    heroes = dict(ex.map(deka, idx['F']))

def chg(pts, days):
    if len(pts) < 2: return None
    if days == 1: return round((pts[-1][1] / pts[-2][1] - 1) * 100, 2)
    L = pts[-1][0]; i = next((k for k, p in enumerate(pts) if p[0] >= L - days), None)
    if i is None: return None
    b = pts[i - 1][1] if i > 0 else pts[i][1]
    return round((pts[-1][1] / b - 1) * 100, 2)
for f in idx['F']:
    pts = res.get(f['i'])
    if pts:
        f['px'], f['d1'], f['y1'] = pts[-1][1], chg(pts, 1), chg(pts, 365)
    hdr = heroes.get(f['i'])
    if hdr and hdr.get('ruecknahmepreis'):
        d = D[f['i']][1].get('d')
        if d is not None:
            d['pr'], d['pd'] = hdr['ruecknahmepreis'], hdr.get('preisdatum')
for a in idx['A']:
    pts = res.get('a:' + a['n'])
    if not pts: continue
    p = D['a:' + a['n']][1]['p']; L = pts[-1][0]
    ttm = sum(x for d, x in p.get('div', []) if d > L - 365)
    a['px'], a['d1'], a['y1'], a['y5'] = pts[-1][1], chg(pts, 1), chg(pts, 365), chg(pts, 1900)
    a['yl'] = round(ttm / pts[-1][1] * 100, 2) if ttm else 0
idx['stand'] = datetime.date.today().strftime('%d.%m.%Y')
for h, o in shards.items():
    json.dump(o, open(f'{ROOT}/d/{h}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(idx, open(f'{ROOT}/idx.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(f'Aktualisiert: {sum(1 for v in res.values() if v)} Kursreihen, {sum(1 for v in heroes.values() if v)} Deka-Preise in {time.time() - t0:.0f} s')

try:
    import importlib.util as _u
    _s=_u.spec_from_file_location("spark",os.path.join(ROOT,"tools","spark.py"));_m=_u.module_from_spec(_s);_s.loader.exec_module(_m);_m.run()
except Exception as e:
    print("Sparklines nicht aktualisiert:",e)

try:
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'heat.py')], check=False)
except Exception as e:
    print('Heatmaps nicht aktualisiert:', e)
