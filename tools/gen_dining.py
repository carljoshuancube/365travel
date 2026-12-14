import json,re,unicodedata
rows=[x for x in json.load(open('work2/rows.json')) if x['cells'][0].isdigit()]
img=lambda u: bool(re.search(r'\.(jpe?g|png|webp)(?=$|[?&#])',u,re.I)) or bool(re.search(r'url=[^&]*\.(jpe?g|png|webp)',u,re.I))
used=set(); out=[]
slug=lambda n: re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode().lower()).strip('-')
for x in rows:
    c=x['cells']; L=x['links']; i=int(c[0]); name=c[1].strip(); city=c[3].strip()
    sl=slug(name); 
    if city.split(' ')[0].lower() not in sl: sl+='-'+slug(city.split(' /')[0])
    if sl in used: sl+=f'-{i}'
    used.add(sl)
    menu=c[6].strip()
    murl=re.findall(r'https?://[^\s|,)]+',menu); murl=[u.rstrip('.;') for u in murl]
    mtext=re.sub(r'\s*Menu:\s*https?://\S+','',menu).strip(' .')
    revs=[]
    for m in re.finditer(r'(?m)^\s*\d+\)\s*(.+?)(?=\n\s*\d+\)\s|\Z)',c[7].strip(),re.S):
        t=m.group(1).strip()
        q=re.match(r'(.+?):\s*[“"](.+)[”"]\s*$',t,re.S)
        revs.append({'text':q.group(2).strip(),'by':q.group(1).strip()} if q else {'text':t,'by':''})
    imgs=[];gals=[]
    for k in (8,9,10):
        u=(L[k][0] if L[k] else '').strip()
        imgs.append(u if u and img(u) else ''); gals.append(u if u and not img(u) else '')
    src=(L[11][0] if L[11] else '').strip() or (murl[0] if murl else '')
    out.append(dict(id=i,slug=sl,name=name,category=c[2].strip(),city=city,address=c[4].strip(),desc=c[5].strip(),
        menuText=mtext,menuUrl=murl[0] if murl else '',reviews=revs,images=imgs,galleries=gals,src=src))
json.dump(out,open('site/src/dining.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),len({o['slug'] for o in out}))
print('img counts',[sum(1 for o in out if o['images'][k]) for k in range(3)])
print('nosrc',[o['id'] for o in out if not o['src']],'norev<2',[o['id'] for o in out if len(o['reviews'])<2],'nomenuurl',sum(1 for o in out if not o['menuUrl']))
print(json.dumps(out[0],ensure_ascii=False)[:900]); print(json.dumps(out[40],ensure_ascii=False)[:900])
