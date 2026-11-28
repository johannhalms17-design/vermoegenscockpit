"""Heatmap-Daten: DAX 40, Dow Jones 30, S&P 500, MSCI World (Annäherung über die größten Werte).
Aufruf: python3 tools/heat.py          (Kurse neu, Börsenwerte aus Cache)
        python3 tools/heat.py --mc     (zusätzlich Börsenwerte neu laden, ca. 1 Minute)"""
import json, os, sys, csv, io, time, subprocess, datetime
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f'{ROOT}/heat.json'

def get(url):
    for i in range(3):
        r = subprocess.run(['curl', '-sS', '-m', '25', '-A', 'Mozilla/5.0', url], capture_output=True, text=True)
        if r.returncode == 0 and r.stdout: return r.stdout
        time.sleep(1 + i)
    return ''
def getj(url):
    try: return json.loads(get(url))
    except Exception: return None

SEC = {'Information Technology': 'Technologie', 'Health Care': 'Gesundheit', 'Financials': 'Finanzen', 'Consumer Discretionary': 'Zyklischer Konsum',
       'Communication Services': 'Kommunikation', 'Industrials': 'Industrie', 'Consumer Staples': 'Basiskonsum', 'Energy': 'Energie', 'Utilities': 'Versorger',
       'Real Estate': 'Immobilien', 'Materials': 'Grundstoffe'}
DOW = ['AAPL', 'AMGN', 'AMZN', 'AXP', 'BA', 'CAT', 'CRM', 'CSCO', 'CVX', 'DIS', 'GS', 'HD', 'HON', 'IBM', 'JNJ', 'JPM', 'KO', 'MCD', 'MMM', 'MRK',
       'MSFT', 'NKE', 'NVDA', 'PG', 'SHW', 'TRV', 'UNH', 'V', 'VZ', 'WMT']
# Große Werte aus Industrieländern außerhalb der USA (für die MSCI-World-Annäherung)
INTL = [('ASML.AS', 'ASML', 'Technologie'), ('SAP.DE', 'SAP', 'Technologie'), ('NOVO-B.CO', 'Novo Nordisk', 'Gesundheit'), ('NESN.SW', 'Nestlé', 'Basiskonsum'),
 ('ROG.SW', 'Roche', 'Gesundheit'), ('NOVN.SW', 'Novartis', 'Gesundheit'), ('MC.PA', 'LVMH', 'Zyklischer Konsum'), ('AZN.L', 'AstraZeneca', 'Gesundheit'),
 ('SHEL.L', 'Shell', 'Energie'), ('HSBA.L', 'HSBC', 'Finanzen'), ('SIE.DE', 'Siemens', 'Industrie'), ('ALV.DE', 'Allianz', 'Finanzen'), ('TTE.PA', 'TotalEnergies', 'Energie'),
 ('SU.PA', 'Schneider Electric', 'Industrie'), ('OR.PA', "L'Oréal", 'Basiskonsum'), ('RMS.PA', 'Hermès', 'Zyklischer Konsum'), ('SAN.PA', 'Sanofi', 'Gesundheit'),
 ('ULVR.L', 'Unilever', 'Basiskonsum'), ('AIR.PA', 'Airbus', 'Industrie'), ('DTE.DE', 'Deutsche Telekom', 'Kommunikation'), ('IBE.MC', 'Iberdrola', 'Versorger'),
 ('SAN.MC', 'Banco Santander', 'Finanzen'), ('BBVA.MC', 'BBVA', 'Finanzen'), ('ITX.MC', 'Inditex', 'Zyklischer Konsum'), ('UCG.MI', 'UniCredit', 'Finanzen'),
 ('ISP.MI', 'Intesa Sanpaolo', 'Finanzen'), ('ENEL.MI', 'Enel', 'Versorger'), ('RACE.MI', 'Ferrari', 'Zyklischer Konsum'), ('RHM.DE', 'Rheinmetall', 'Industrie'),
 ('MUV2.DE', 'Münchener Rück', 'Finanzen'), ('ZURN.SW', 'Zurich Insurance', 'Finanzen'), ('UBSG.SW', 'UBS', 'Finanzen'), ('ABBN.SW', 'ABB', 'Industrie'),
 ('CFR.SW', 'Richemont', 'Zyklischer Konsum'), ('LSEG.L', 'London Stock Exchange', 'Finanzen'), ('REL.L', 'RELX', 'Industrie'), ('BATS.L', 'British American Tobacco', 'Basiskonsum'),
 ('GSK.L', 'GSK', 'Gesundheit'), ('RIO.L', 'Rio Tinto', 'Grundstoffe'), ('BP.L', 'BP', 'Energie'), ('DGE.L', 'Diageo', 'Basiskonsum'), ('RR.L', 'Rolls-Royce', 'Industrie'),
 ('BA.L', 'BAE Systems', 'Industrie'), ('CS.PA', 'AXA', 'Finanzen'), ('BNP.PA', 'BNP Paribas', 'Finanzen'), ('SAF.PA', 'Safran', 'Industrie'), ('EL.PA', 'EssilorLuxottica', 'Gesundheit'),
 ('AI.PA', 'Air Liquide', 'Grundstoffe'), ('DG.PA', 'Vinci', 'Industrie'), ('ABI.BR', 'AB InBev', 'Basiskonsum'), ('INGA.AS', 'ING', 'Finanzen'), ('PRX.AS', 'Prosus', 'Zyklischer Konsum'),
 ('ADYEN.AS', 'Adyen', 'Finanzen'), ('ENR.DE', 'Siemens Energy', 'Industrie'), ('IFX.DE', 'Infineon', 'Technologie'), ('DB1.DE', 'Deutsche Börse', 'Finanzen'),
 ('DBK.DE', 'Deutsche Bank', 'Finanzen'), ('MBG.DE', 'Mercedes-Benz', 'Zyklischer Konsum'), ('BMW.DE', 'BMW', 'Zyklischer Konsum'), ('BAS.DE', 'BASF', 'Grundstoffe'),
 ('ATCO-A.ST', 'Atlas Copco', 'Industrie'), ('INVE-B.ST', 'Investor', 'Finanzen'), ('VOLV-B.ST', 'Volvo', 'Industrie'), ('EQNR.OL', 'Equinor', 'Energie'),
 ('DSV.CO', 'DSV', 'Industrie'), ('SIKA.SW', 'Sika', 'Grundstoffe'), ('HOLN.SW', 'Holcim', 'Grundstoffe'), ('LONN.SW', 'Lonza', 'Gesundheit'), ('AI.PA', 'Air Liquide', 'Grundstoffe'),
 ('7203.T', 'Toyota', 'Zyklischer Konsum'), ('6758.T', 'Sony', 'Zyklischer Konsum'), ('8306.T', 'Mitsubishi UFJ', 'Finanzen'), ('6861.T', 'Keyence', 'Technologie'),
 ('9984.T', 'SoftBank Group', 'Kommunikation'), ('9983.T', 'Fast Retailing', 'Zyklischer Konsum'), ('8035.T', 'Tokyo Electron', 'Technologie'), ('6501.T', 'Hitachi', 'Industrie'),
 ('4063.T', 'Shin-Etsu Chemical', 'Grundstoffe'), ('8316.T', 'Sumitomo Mitsui', 'Finanzen'), ('7974.T', 'Nintendo', 'Kommunikation'), ('8058.T', 'Mitsubishi Corp', 'Industrie'),
 ('8001.T', 'Itochu', 'Industrie'), ('9432.T', 'NTT', 'Kommunikation'), ('6098.T', 'Recruit', 'Industrie'), ('4502.T', 'Takeda', 'Gesundheit'), ('7011.T', 'Mitsubishi Heavy', 'Industrie'),
 ('6367.T', 'Daikin', 'Industrie'), ('RY.TO', 'Royal Bank of Canada', 'Finanzen'), ('TD.TO', 'Toronto-Dominion', 'Finanzen'), ('SHOP.TO', 'Shopify', 'Technologie'),
 ('ENB.TO', 'Enbridge', 'Energie'), ('CNQ.TO', 'Canadian Natural', 'Energie'), ('BMO.TO', 'Bank of Montreal', 'Finanzen'), ('CP.TO', 'Canadian Pacific Kansas City', 'Industrie'),
 ('CNR.TO', 'Canadian National Railway', 'Industrie'), ('BN.TO', 'Brookfield', 'Finanzen'), ('BNS.TO', 'Scotiabank', 'Finanzen'), ('CBA.AX', 'Commonwealth Bank', 'Finanzen'),
 ('BHP.AX', 'BHP', 'Grundstoffe'), ('CSL.AX', 'CSL', 'Gesundheit'), ('NAB.AX', 'National Australia Bank', 'Finanzen'), ('WBC.AX', 'Westpac', 'Finanzen'), ('ANZ.AX', 'ANZ', 'Finanzen'),
 ('WES.AX', 'Wesfarmers', 'Zyklischer Konsum'), ('MQG.AX', 'Macquarie', 'Finanzen'), ('1299.HK', 'AIA', 'Finanzen'), ('D05.SI', 'DBS', 'Finanzen'), ('0388.HK', 'HKEX', 'Finanzen')]

idx = json.load(open(f'{ROOT}/idx.json'))
dax = [a for a in idx['A'] if a.get('g') == 'DAX 40']
old = json.load(open(OUT)) if os.path.exists(OUT) else {}
oldmc = {r['s']: r for k in ('dax', 'dj', 'sp', 'w') for r in old.get(k, [])}

sp = []
for r in csv.DictReader(io.StringIO(get('https://raw.githubusercontent.com/datasets/s-and-p-500-companies/main/data/constituents.csv'))):
    sp.append({'s': r['Symbol'].replace('.', '-'), 'n': r['Security'], 'sec': SEC.get(r['GICS Sector'], r['GICS Sector'])})
if not sp and old.get('sp'): sp = [{'s': r['s'], 'n': r['n'], 'sec': r['sec']} for r in old['sp']]
DUP = {'GOOG', 'FOX', 'NWS'}
import re
def clean(n):
    n = {'Lilly (Eli)': 'Eli Lilly', 'Alphabet Inc. (Class A)': 'Alphabet', 'Berkshire Hathaway': 'Berkshire Hathaway', 'Meta Platforms': 'Meta', 'JPMorgan Chase': 'JPMorgan'}.get(n, n)
    n = re.sub(r',? (Inc\.?|Corporation|Corp\.?|Company|Co\.|Incorporated|plc|Ltd\.?|Holdings?|Group)$', '', n)
    return re.sub(r',? (Inc\.?|Corporation|Corp\.?)$', '', n).strip()
sp = [dict(r, n=clean(r['n'])) for r in sp if r['s'] not in DUP]
SPS = {r['s']: r for r in sp}
DAXSEC = {'Technologie': 'Technologie', 'Finanzen': 'Finanzen', 'Gesundheit': 'Gesundheit', 'Industrie': 'Industrie', 'Konsum': 'Zyklischer Konsum', 'Energie': 'Energie',
          'Versorger': 'Versorger', 'Telekommunikation': 'Kommunikation', 'Grundstoffe': 'Grundstoffe', 'Immobilien': 'Immobilien'}
daxl = [{'s': a['sym'], 'n': a['n'], 'sec': DAXSEC.get(a['sec'], a['sec']), 'id': a['id']} for a in dax]
intl = []
seen = set()
for s, n, sec in INTL:
    if s not in seen: seen.add(s); intl.append({'s': s, 'n': n, 'sec': sec})
syms = sorted({r['s'] for r in sp} | {r['s'] for r in daxl} | {r['s'] for r in intl} | set(DOW))

# Kurse (Spark, 20 Symbole je Abruf): 1 Tag und 1 Jahr
q = {}
def spark(chunk):
    d = getj('https://query1.finance.yahoo.com/v7/finance/spark?range=1y&interval=1d&symbols=' + ','.join(chunk)) or {}
    out = {}
    for r in (d.get('spark') or {}).get('result') or []:
        try:
            x = r['response'][0]; m = x['meta']; c = [v for v in x['indicators']['quote'][0]['close'] if v is not None]
            px = m['regularMarketPrice']; pc = m.get('chartPreviousClose')
            d1 = m.get('regularMarketChangePercent')
            if d1 is None and len(c) > 1: d1 = (c[-1] / c[-2] - 1) * 100
            out[r['symbol']] = {'px': px, 'cur': m.get('currency'), 'd1': d1, 'y1': (px / c[0] - 1) * 100 if c else None}
        except Exception:
            pass
    return out
with ThreadPoolExecutor(8) as ex:
    for o in ex.map(spark, [syms[i:i + 20] for i in range(0, len(syms), 20)]):
        q.update(o)

# Wechselkurse in USD
fx = {'USD': 1}
for c in sorted({v['cur'] for v in q.values() if v.get('cur')} - {'USD'}):
    cc = {'GBp': 'GBP', 'ILA': 'ILS', 'ZAc': 'ZAR'}.get(c, c)
    d = getj(f'https://query1.finance.yahoo.com/v8/finance/chart/{cc}USD=X?range=5d&interval=1d')
    try: fx[c] = d['chart']['result'][0]['meta']['regularMarketPrice'] * (0.01 if c in ('GBp', 'ZAc', 'ILA') else 1); fx[cc] = fx[c] / (0.01 if c in ('GBp', 'ZAc', 'ILA') else 1)
    except Exception: pass

# Börsenwerte (Yahoo Fundamentals-Timeseries), in USD
def mcap(s):
    now = int(time.time())
    d = getj(f'https://query2.finance.yahoo.com/ws/fundamentals-timeseries/v1/finance/timeseries/{s}?type=trailingMarketCap&period1={now - 86400 * 60}&period2={now + 86400}')
    try:
        vals = d['timeseries']['result'][0]['trailingMarketCap']
        v = [x for x in vals if x][-1]; cur = next((x.get('currencyCode') for x in reversed(vals) if x and x.get('currencyCode')), None)
        return s, v['reportedValue']['raw'], cur
    except Exception:
        return s, None, None
need = [s for s in syms if '--mc' in sys.argv or not oldmc.get(s, {}).get('mc')]
mcs = {}
with ThreadPoolExecutor(16) as ex:
    for s, v, cur in ex.map(mcap, need):
        if v:
            c = cur or {'GBp': 'GBP'}.get((q.get(s) or {}).get('cur'), (q.get(s) or {}).get('cur')) or 'USD'
            f = fx.get(c)
            if f: mcs[s] = v * f
for s in syms:
    if s not in mcs and oldmc.get(s, {}).get('mc'): mcs[s] = oldmc[s]['mc'] * 1e9

def row(r, extra=None):
    x = q.get(r['s'])
    if not x: return None
    o = {'s': r['s'], 'n': r['n'], 'sec': r['sec'], 'd1': round(x['d1'], 2) if x['d1'] is not None else None, 'y1': round(x['y1'], 1) if x['y1'] is not None else None,
         'mc': round(mcs[r['s']] / 1e9, 1) if mcs.get(r['s']) else None}
    if r.get('id'): o['id'] = r['id']
    if extra: o.update(extra)
    return o
A_BY_SYM = {a['sym']: a['id'] for a in idx['A']}
def link(rows):
    for o in rows:
        if o and not o.get('id') and A_BY_SYM.get(o['s']): o['id'] = A_BY_SYM[o['s']]
    return [o for o in rows if o]
res = {'stand': datetime.date.today().strftime('%d.%m.%Y')}
res['dax'] = link([row(r) for r in daxl])
res['sp'] = link([row(r) for r in sp])
res['dj'] = link([row(SPS.get(s, {'s': s, 'n': s, 'sec': 'Sonstige'}), {'px': round(q[s]['px'], 2)}) for s in DOW if s in q])
w = [o for o in link([row(r) for r in sp] + [row(r) for r in intl]) if o.get('mc')]
w.sort(key=lambda o: -o['mc'])
res['w'] = w[:250]
json.dump(res, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print('Heatmaps:', {k: len(v) for k, v in res.items() if isinstance(v, list)}, 'Börsenwerte', len(mcs), 'Kurse', len(q))
