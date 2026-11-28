"""Komplett-Update der Deka-Fondsdaten (Top-Positionen, Struktur, Kosten, Wertentwicklung, Risiko).
Aufruf: python3 tools/refresh_deka.py   (danach optional tools/update.py für Kurse)"""
import json, os, glob, re, subprocess, unicodedata
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = ('hero', 'uebersicht', 'portfolio', 'fondsdaten', 'wertentwicklung')

def getj(url):
    for _ in range(3):
        r = subprocess.run(['curl', '-sS', '-m', '30', '-A', 'Mozilla/5.0', url], capture_output=True, text=True)
        try:
            return json.loads(r.stdout)
        except Exception:
            pass
    return None

def num(s):
    if s is None or s == '': return None
    if isinstance(s, (int, float)): return s
    try: return float(str(s).replace('.', '').replace(',', '.').replace('%', '').strip())
    except Exception: return None

def norm(s):
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 ]+', ' ', s)).strip()

idx = json.load(open(f'{ROOT}/idx.json'))
shards = {int(os.path.basename(p)[:-5]): json.load(open(p)) for p in glob.glob(f'{ROOT}/d/*.json')}
where = {k: h for h, o in shards.items() for k in o}

# bekannte Zuordnung Positionsname -> Aktien-Slug aus dem bisherigen Bestand
known = {}
for h, o in shards.items():
    for k, v in o.items():
        d = v.get('d')
        if d and d.get('t'):
            for (n, _), sl in zip(d['t'], d.get('tk') or []):
                if sl: known[norm(n)] = sl
byname = sorted(((norm(a['n']), a['id']) for a in idx['A']), key=lambda q: -len(q[0]))
def tk_of(n):
    k = norm(n)
    if k in known: return known[k]
    for a, sl in byname:
        if len(a) >= 3 and (k == a or k.startswith(a + ' ')): return sl
    return None

def fetch(i):
    return i, {e: getj(f'https://www.deka.de/fonds/api/fonds/{i}/{e}') or {} for e in EP}

with ThreadPoolExecutor(12) as ex:
    res = dict(ex.map(fetch, [f['i'] for f in idx['F']]))

changed = 0
for f in idx['F']:
    i = f['i']; A = res[i]; h, u, p, d, w = (A[e] for e in EP)
    if i not in where or not u or u.get('error'): continue
    r = shards[where[i]][i]['d']; before = json.dumps(r, sort_keys=True)
    upd = {'fv': num(u.get('fondsvermoegenInMio')), 'lk': num(u.get('laufendeKostenInProzent')), 'ek': num(u.get('einstiegskostenInProzent')),
           'rk': h.get('dekaRisikoklasse'), 'la': u.get('letzteAusschuettung'),
           'r1': num(u.get('rendite1Jahr')), 'r3': num(u.get('rendite3JahrePerAnno')), 'r5': num(u.get('rendite5JahrePerAnno')), 'ra': num(u.get('renditeSeitAuflegungPerAnno')),
           'sk': p.get('strukturkategorie'), 'sd': p.get('strukturdatum'), 'td': p.get('topPositionenDatum'), 'fk': p.get('fondsmanagementkommentar'),
           'pr': h.get('ruecknahmepreis'), 'pd': h.get('preisdatum'), 'ms': (h.get('morningstarRating') or {}).get('rating')}
    if p.get('strukturwerte'): upd['sw'] = [[x.get('positionsname'), num(x.get('anteilProzent'))] for x in p['strukturwerte']]
    if p.get('topPositionen'):
        upd['t'] = [[x.get('wertpapiername'), num(x.get('anteilProzent'))] for x in p['topPositionen']]
        upd['tk'] = [tk_of(n) for n, _ in upd['t']]
    for k, v in upd.items():
        if v not in (None, '', [], {}): r[k] = v
    if w:
        r['we'] = {'v1': w.get('volatilitaet1Jahr'), 's1': w.get('sharpeRatio1Jahr'), 'hi': w.get('wochen52Hoch'), 'lo': w.get('wochen52Tief'), 'rd': w.get('risikobetrachtungsdatum'), 'ds': w.get('datenstand')}
    for k in ('fv', 'lk', 'rk', 'r1', 'r3', 'r5'):
        if r.get(k) is not None: f[k] = r[k]
    if r.get('t'): f['t10'] = round(sum(x or 0 for _, x in r['t']), 1)
    changed += json.dumps(r, sort_keys=True) != before

# "In Fonds enthalten" je Aktie neu aufbauen
sl2a = {a['id']: a for a in idx['A']}
for a in idx['A']: a['f'] = []
for f in idx['F']:
    r = shards[where[f['i']]][f['i']]['d'] if f['i'] in where else {}
    for (n, wv), sl in zip(r.get('t') or [], r.get('tk') or []):
        if sl in sl2a: sl2a[sl]['f'].append([f['i'], wv])
for a in idx['A']: a['f'].sort(key=lambda q: -(q[1] or 0))

for h, o in shards.items():
    json.dump(o, open(f'{ROOT}/d/{h}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(idx, open(f'{ROOT}/idx.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(f'Deka-Daten: {sum(1 for v in res.values() if v["uebersicht"])}/{len(res)} Fonds abgerufen, {changed} geändert')
