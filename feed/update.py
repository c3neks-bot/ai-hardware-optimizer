"""Public GPU prices. Standard library only, no shopper input or merchant redirects."""
from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from pathlib import Path
from urllib import request, robotparser
from urllib.parse import urlsplit
import json, math, re, sys, os

ROOT = Path(__file__).resolve().parent
FILE = ROOT / 'prices.json'
RU = 'https://itvse.ru/stati/ceny-na-videokarty/'
US = 'https://www.gpurestock.com/api/agents/stock'
UA = 'AIHardwareOptimizer/1.0 (+https://github.com/c3neks-bot/ai-hardware-optimizer)'
ALLOWED = {'RTX 3050-6','RTX 3050-8','RTX 3060-12','RTX 3090-24','RTX 4090-24',
           'RTX 5050-8','RTX 5060-8','RTX 5060 Ti-8','RTX 5060 Ti-16','RTX 5070-12',
           'RTX 5070 Ti-16','RTX 5080-16','RTX 5090-32','RX 7600-8','RX 9060 XT-16',
           'RX 9070-16','RX 9070 XT-16'}
NOW = datetime.now(timezone.utc)

class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def get(url, kind):
    req = request.Request(url, headers={'User-Agent': UA, 'Accept':kind})
    with request.build_opener(NoRedirect).open(req, timeout=20) as res:
        if res.status != 200 or res.headers.get_content_type() != kind:
            raise ValueError('bad HTTP response')
        raw = res.read(1000001)
        if len(raw) > 1000000:
            raise ValueError('oversize')
        return raw.decode('utf-8-sig')

def dated(iso):
    ts = datetime.fromisoformat(iso.replace('Z','+00:00'))
    if ts.tzinfo is None or not -timedelta(minutes=30) <= NOW-ts <= timedelta(hours=48):
        raise ValueError('timestamp')
    return ts.astimezone(timezone.utc).date().isoformat()

class Rubles(HTMLParser):
    def __init__(self):
        super().__init__()
        self.active = self.byline = self.in_name = self.in_price = False
        self.date = self.name = self.value = ''
        self.table_count = 0
        self.rows = {}
        self.header = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'p':
            self.byline = a.get('class') == 'byline'
        if tag == 'time' and self.byline:
            self.date = a.get('datetime','')
        if tag == 'table' and a.get('data-ux-gpu') == '1':
            self.table_count += 1
            self.active = True
        if not self.active:
            return
        if tag == 'tr':
            self.name = self.value = ''
        if tag == 'th':
            self.header = a.get('scope') == 'row'
        if tag == 'a' and self.header and not self.name:
            self.in_name = True
        if tag == 'td':
            self.in_price = a.get('data-label') == 'Цена от'

    def handle_data(self, s):
        if self.active and self.in_name:
            self.name += s
        if self.active and self.in_price:
            self.value += s

    def handle_endtag(self, tag):
        if tag == 'p':
            self.byline = False
        if tag == 'table':
            self.active = False
        if tag == 'a':
            self.in_name = False
        if tag == 'th':
            self.header = False
        if tag == 'td':
            self.in_price = False
        if tag != 'tr' or not self.active:
            return
        match = re.fullmatch(r'(?:GeForce|Radeon) (.+) (\d+) ГБ', ' '.join(self.name.split()))
        if match:
            key = '-'.join(match.groups())
            value = ''.join(self.value.split())
            if key in ALLOWED and re.fullmatch(r'\d+₽',value):
                if key in self.rows:
                    raise ValueError('duplicate GPU')
                self.rows[key] = int(value[:-1])

def rub(text):
    p = Rubles()
    p.feed(text)
    p.close()
    if p.table_count != 1 or not re.fullmatch(r'\d{4}-\d\d-\d\d',p.date):
        raise ValueError('unknown RU schema')
    if not 0 <= ((NOW+timedelta(hours=3)).date()-datetime.fromisoformat(p.date).date()).days <= 2:
        raise ValueError('stale RU')
    return {'date':p.date,'prices':p.rows}

def usd(text):
    obj = json.loads(text)
    day = dated(obj['generatedAt'])
    if obj['amazonExcluded'] is not True:
        raise ValueError('unexpected feed')
    rows = {}
    for gpu in obj['models']:
        # A combined 8/16 GB listing cannot establish a 16 GB price.
        v = re.fullmatch(r'(\d+) GB GDDR[0-9]X?',gpu['vramLabel'])
        offer = gpu.get('lowestShippableNonAmazon')
        if not v or not offer or gpu['inStockShipCount'] < 1:
            continue
        key = gpu['shortName']+'-'+v[1]
        if key not in ALLOWED or offer['fulfillment'] != 'shipping':
            continue
        if key in rows:
            raise ValueError('duplicate GPU')
        try:
            seen = dated(offer['observedAt'])
        except ValueError:
            continue
        cost = offer['priceUsd']
        if type(cost) not in (int,float) or not math.isfinite(cost):
            raise ValueError('not a numeric price')
        rows[key] = math.ceil(cost)
        day = min(day,seen)
    return {'date':day,'prices':rows}

def check(market, new, old):
    prices = new['prices']
    if old and new['date'] < old['date']:
        raise ValueError('date rolled back')
    lo, hi, minimum = (7000,2500000,7) if market=='RUB' else (80,25000,4)
    if len(prices)<minimum or (old and len(prices)*2<len(old['prices'])):
        raise ValueError('low coverage')
    for key, price in prices.items():
        prev = old and old['prices'].get(key)
        if key not in ALLOWED or type(price)!=int or not lo<=price<=hi:
            raise ValueError('bad price')
        if prev and not prev*0.55<=price<=prev*1.8:
            raise ValueError('unusual price shift')

def fetch(market):
    if market=='USD':
        return usd(get(US,'application/json'))
    policy = robotparser.RobotFileParser()
    policy.parse(get('https://'+urlsplit(RU).netloc+'/robots.txt','text/plain').splitlines())
    if not policy.can_fetch(UA,RU):
        raise ValueError('robots policy')
    return rub(get(RU,'text/html'))

def record(data, market, new):
    # Source day, not the clock of the job. A retry replaces the same day.
    days = data.setdefault('history', {}).setdefault(market, {})
    if not days and market in data:
        prior = data[market]
        days[prior['date']] = prior['prices']
    days[new['date']] = new['prices']
    end = datetime.fromisoformat(new['date'])
    data['history'][market] = {day: rows for day, rows in days.items()
                               if 0 <= (end-datetime.fromisoformat(day)).days < 90}
    data[market] = new

def run():
    data = json.loads(FILE.read_text(encoding='utf8')) if FILE.exists() else {'version':1}
    failures = 0
    for market in ('RUB','USD'):
        try:
            new = fetch(market)
            check(market,new,data.get(market))
            record(data,market,new)
            print(market,new['date'],len(new['prices']))
        except (OSError,ValueError,TypeError,KeyError,AttributeError,OverflowError) as err:
            failures += 1
            print('::warning::'+market+' retained, '+type(err).__name__,getattr(err,'code',''))
    if failures==2 or not {'RUB','USD'}<=data.keys():
        return 1
    temp = FILE.with_suffix('.tmp')
    body = (json.dumps(data,sort_keys=True,separators=(',',':'))+'\n').encode()
    if len(body)>90000:
        raise ValueError('history too large')
    temp.write_bytes(body)
    os.replace(temp,FILE)
    return 0

if __name__=='__main__':
    sys.exit(run())
