"""Berechnet Mini-Kursverläufe (3 Monate, 32 Punkte) für idx.json aus den Datenpaketen."""
import json, glob, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def run():
    idx = json.load(open(f'{ROOT}/idx.json'))
    D = {}
    for p in glob.glob(f'{ROOT}/d/*.json'):
        D.update(json.load(open(p)))
    def sp(key):
        v = D.get(key) or {}
        p = v.get('p')
        if not p: return None
        t = 0; pts = []
        for d, c in zip(p['t'], p['c']):
            t += d; pts.append((t, c))
        L = pts[-1][0]; s = [c for d, c in pts if d >= L - 92]
        if len(s) < 5: return None
        step = max(1, len(s) // 32)
        s = s[::step] + ([s[-1]] if (len(s) - 1) % step else [])
        lo, hi = min(s), max(s)
        return [round((c - lo) / (hi - lo) * 100) if hi > lo else 50 for c in s]
    for f in idx['F']: f['sp'] = sp(f['i'])
    for a in idx['A']: a['sp'] = sp('a:' + a['n'])
    x = D.get('x:Euro Stoxx 50', {}).get('p')
    json.dump(idx, open(f'{ROOT}/idx.json', 'w'), ensure_ascii=False, separators=(',', ':'))
if __name__ == '__main__':
    run(); print('ok')
