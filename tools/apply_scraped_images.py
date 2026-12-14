import json,re
from urllib.parse import urlparse
res=json.load(open('work/fc_imgs.json'))
S=json.load(open('site/src/listings.json')); D=json.load(open('site/src/dining.json'))
SKIP_PAGE=re.compile(r'/cities/|bar-drinks|hotels-list|/menu$|spursteakranches')
AGG=re.compile(r'themenu\.co\.zw|dinexp|postcard\.inc|wanderlog|wanderboat|evendo|staywyze|woza|trip\.com|agoda|expedia|hotels\.com|dineplan|govisitzimbabwe|zimplaza|fambayi')
def key(u):
    p=urlparse(u)
    if 'muscache' in p.netloc or 'bstatic' in p.netloc: return p.path.split('/')[-1].split('.')[0]
    return u
def fix(u):
    if 'muscache' in u: return re.sub(r'\?.*','',u)+'?im_w=960' if '/user/' not in u else ''
    return u
def cands(url):
    v=res.get(url)
    if not v or SKIP_PAGE.search(url): return []
    host=urlparse(url).netloc
    og=v['og']; out=[]
    if og and '/api/og/' not in og and not re.search(r'maps|staticmap|/places/\d+/',og): out.append(fix(og))
    extra=[]
    if re.search(r'airbnb|booking\.com',host):
        extra=[u for u in v['imgs'] if not re.search(r'im_w=(120|240|320)\b|/user/|platform-assets|max(300|500)|square|/xdata/images/hotel/(max)?(\d{2,3}x\d{2,3})?/?[^/]*$' ,u) or 'max1024' in u]
        if 'booking' in host: extra=[u for u in v['imgs'] if 'bstatic.com/xdata/images/hotel/' in u and 'square' not in u]
    elif AGG.search(host):
        extra=[]
    else:
        extra=[u for u in v['imgs'] if not re.search(r'1\.png$|banner-ad|partner|award|certificate|menu|\.png',u,re.I) or 'wp-content/uploads' in u]
    seen={key(x) for x in out if x}; res_=[x for x in out if x]
    for u in extra:
        u=fix(u)
        if u and key(u) not in seen: seen.add(key(u)); res_.append(u)
    return res_[:4]
fs=fd=0; ns=nd=0
for s in S:
    c=cands(s['web'] or s['src'])
    if not s['ext'] and c: s['ext']=c[0]; ns+=1; used={key(c[0])}
    else: used={key(s['ext'])} if s['ext'] else set()
    if not s['room']:
        for u in c:
            if key(u) not in used: s['room']=u; ns+=1; break
for v in D:
    c=cands(v['src'] or v['menuUrl'])
    used={key(u) for u in v['images'] if u}
    for i in range(3):
        if v['images'][i]: continue
        for u in c:
            if key(u) not in used: v['images'][i]=u; used.add(key(u)); nd+=1; break
json.dump(S,open('site/src/listings.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(D,open('site/src/dining.json','w'),ensure_ascii=False,separators=(',',':'))
print('stay slots filled',ns,'dining slots filled',nd)
print('stays ext',sum(1 for s in S if s['ext']),'/100 room',sum(1 for s in S if s['room']),'/100')
print('dining',[sum(1 for v in D if v['images'][k]) for k in range(3)],'/74')
print([ (s['id'],s['name']) for s in S if not s['ext']][:40])
