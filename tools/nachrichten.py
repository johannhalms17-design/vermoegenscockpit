"""Wirtschaftsnachrichten aus öffentlichen RSS-Feeds sammeln und nach Bedeutung ordnen.

Schreibt news.json: Schlagzeilen mit Link, Quelle, Zeit und Rubrik sowie die
"Top-Themen" (Themen, über die mehrere Redaktionen gleichzeitig berichten).
Aufruf: python3 tools/nachrichten.py
"""
import json, os, re, subprocess, time, html, unicodedata
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'news.json')

# (Quelle, Rubrik, URL)
FEEDS = [
    ('tagesschau', 'Wirtschaft', 'https://www.tagesschau.de/wirtschaft/index~rss2.xml'),
    ('tagesschau', 'Weltwirtschaft', 'https://www.tagesschau.de/wirtschaft/weltwirtschaft/index~rss2.xml'),
    ('tagesschau', 'Unternehmen', 'https://www.tagesschau.de/wirtschaft/unternehmen/index~rss2.xml'),
    ('tagesschau', 'Börse & Finanzen', 'https://www.tagesschau.de/wirtschaft/finanzen/index~rss2.xml'),
    ('tagesschau', 'Verbraucher', 'https://www.tagesschau.de/wirtschaft/verbraucher/index~rss2.xml'),
    ('SPIEGEL', 'Wirtschaft', 'https://www.spiegel.de/wirtschaft/index.rss'),
    ('FAZ', 'Wirtschaft', 'https://www.faz.net/rss/aktuell/wirtschaft/'),
    ('FAZ', 'Börse & Finanzen', 'https://www.faz.net/rss/aktuell/finanzen/'),
    ('ZEIT', 'Wirtschaft', 'https://newsfeed.zeit.de/wirtschaft/index'),
    ('n-tv', 'Wirtschaft', 'https://www.n-tv.de/wirtschaft/rss'),
    ('Handelsblatt', 'Wirtschaft', 'https://www.handelsblatt.com/contentexport/feed/schlagzeilen'),
    ('Handelsblatt', 'Börse & Finanzen', 'https://www.handelsblatt.com/contentexport/feed/finanzen'),
    ('WirtschaftsWoche', 'Wirtschaft', 'https://www.wiwo.de/contentexport/feed/rss/schlagzeilen'),
]

# Schlagworte, die eine Meldung einer Rubrik zuordnen (vor der Feed-Rubrik)
CATS = [
    ('Außenwirtschaft & Handel', r'zoll|z[öo]lle|handelsstreit|handelskrieg|export|import|handelsabkommen|lieferkette|welthandel|freihandel|sanktion|wto|handelsbilanz'),
    ('Geldpolitik & Zinsen', r'\bezb\b|\bfed\b|notenbank|zentralbank|leitzins|zins|inflation|teuerung|lagarde|powell|anleihe|rendite'),
    ('Börse & Finanzen', r'\bdax\b|b[öo]rse|aktie|anleger|wall street|dow jones|nasdaq|s&p|kurs|bitcoin|krypto|gold|etf|dividende'),
    ('Konjunktur & Arbeit', r'konjunktur|rezession|wachstum|\bbip\b|ifo|arbeitsmarkt|arbeitslos|besch[äa]ftig|tarif|streik|mindestlohn|haushalt|schulden|steuer'),
    ('Energie & Rohstoffe', r'[öo]lpreis|\bopec\b|gaspreis|strompreis|energie|rohstoff|kupfer|lithium'),
]
STOP = set('der die das und oder aber mit von für fur auf aus bei nach über uber unter vor zum zur den dem des ein eine einer eines einem nicht noch auch wie was wer wird werden wurde sind ist hat haben im in an am als um so zu sich sie er es ihr ihre sein seine mehr neue neuen neuer gegen ab bis dass weil wenn man nur schon jetzt doch beim vom ins ums diese dieser dieses heute jahr jahre prozent milliarden millionen euro deutschland deutsche deutschen chef chefin'.split())


def get(url):
    try:
        r = subprocess.run(['curl', '-sSL', '-m', '20', '-A', 'Mozilla/5.0 (Vermoegenscockpit)', url],
                           capture_output=True, timeout=30)
        return r.stdout if r.returncode == 0 else b''
    except Exception:
        return b''


def clean(s):
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s or ''))
    return re.sub(r'\s+', ' ', s).strip()


def ts_of(s):
    try:
        d = parsedate_to_datetime(s)
        if d.tzinfo is None:
            d = d.replace(tzinfo=timezone.utc)
        return int(d.timestamp())
    except Exception:
        try:
            return int(datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp())
        except Exception:
            return 0


def parse(src, cat, raw):
    out = []
    try:
        root = ET.fromstring(raw)
    except Exception:
        return out
    ns = {'a': 'http://www.w3.org/2005/Atom'}
    items = root.findall('.//item') or root.findall('.//a:entry', ns)
    for it in items[:40]:
        def tx(tag):
            e = it.find(tag)
            if e is None:
                e = it.find('a:' + tag, ns)
            return e.text if e is not None and e.text else ''
        t = clean(tx('title'))
        link = tx('link').strip()
        if not link:
            le = it.find('a:link', ns)
            link = le.get('href', '') if le is not None else ''
        if not t or not link.startswith('https://'):
            continue
        d = clean(tx('description') or tx('summary'))
        if len(d) > 220:
            d = d[:217].rsplit(' ', 1)[0] + ' …'
        out.append({'t': t, 'u': link, 's': src, 'c': cat, 'd': d,
                    'ts': ts_of(tx('pubDate') or tx('published') or tx('updated') or tx('{http://purl.org/dc/elements/1.1/}date'))})
    return out


def words(t):
    t = unicodedata.normalize('NFKC', t.lower())
    return {w for w in re.findall(r'[a-zäöüß0-9&\-]{4,}', t) if w not in STOP}


def main():
    with ThreadPoolExecutor(8) as ex:
        raws = list(ex.map(lambda f: get(f[2]), FEEDS))
    items, ok = [], 0
    for (src, cat, _), raw in zip(FEEDS, raws):
        got = parse(src, cat, raw) if raw else []
        ok += bool(got)
        items += got
    now = int(time.time())
    # Doppelte Links/Titel entfernen, nur letzte 3 Tage
    seen, uniq = set(), []
    for it in sorted(items, key=lambda x: -x['ts']):
        k = re.sub(r'\W+', '', it['t'].lower())[:70]
        if it['u'] in seen or k in seen or (it['ts'] and now - it['ts'] > 3 * 86400):
            continue
        seen.add(it['u']); seen.add(k)
        txt = (it['t'] + ' ' + it['d']).lower()
        for name, rx in CATS:
            if re.search(rx, txt):
                it['c'] = name
                break
        uniq.append(it)
    if not uniq:
        print('Nachrichten: keine Quelle erreichbar, news.json unverändert')
        return
    # Bedeutung: wie viele andere Quellen berichten über dasselbe (gemeinsame Schlagworte), plus Aktualität
    W = [words(i['t']) for i in uniq]
    for i, it in enumerate(uniq):
        srcs = {it['s']}
        for j, o in enumerate(uniq):
            if i != j and o['s'] not in srcs and len(W[i] & W[j]) >= 2:
                srcs.add(o['s'])
        age_h = max(0, (now - it['ts']) / 3600) if it['ts'] else 48
        it['n'] = len(srcs)
        it['sc'] = round(len(srcs) * 3 + max(0, 24 - age_h) / 6, 2)
    # Top-Themen: beste Meldung je Thema, Themen nicht doppelt
    top, used = [], []
    for i in sorted(range(len(uniq)), key=lambda k: -uniq[k]['sc']):
        if re.search(r'\+\+\+|ticker|liveblog|newsblog|live\b|im überblick|am morgen|am abend|newsletter', uniq[i]['t'], re.I):
            continue
        if any(len(W[i] & W[j]) >= 2 for j in used):
            continue
        used.append(i); top.append(i)
        if len(top) >= 8:
            break
    uniq = uniq[:200]
    top = [i for i in top if i < len(uniq)]
    json.dump({'stand': datetime.now(timezone.utc).isoformat(timespec='minutes'), 'quellen': ok,
               'top': top, 'items': uniq}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
    print(f'Nachrichten: {len(uniq)} Meldungen aus {ok}/{len(FEEDS)} Feeds, {len(top)} Top-Themen')


if __name__ == '__main__':
    main()
