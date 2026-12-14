import json,re,unicodedata
rows=[x for x in json.load(open('work/rows.json')) if x['cells'][0].isdigit()]
img=lambda u: bool(re.search(r'\.(jpe?g|png|webp|avif)(\?|$)',u,re.I))
used=set(); out=[]
def slug(n):
    s=unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode().lower()
    s=re.sub(r'[^a-z0-9]+','-',s).strip('-')
    return s
for x in rows:
    c=x['cells']; i=int(c[0]); name=c[1].strip(); city=c[2].strip()
    sl=slug(name)+'-'+slug(city)
    if sl in used: sl+=f'-{i}'
    used.add(sl)
    contact=c[5].strip()
    emails=sorted(set(re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)+',contact)))
    urls=[u.rstrip('.,)') for u in re.findall(r'https?://[^\s|]+',contact)]
    phones=[]
    for seg in contact.split('|'):
        seg=seg.strip()
        m=re.match(r'(?:Phone|Tel|Mobile|WhatsApp)\s*:?\s*(.*)',seg,re.I)
        if m or re.match(r'^[+\d(]',seg):
            body=m.group(1) if m else seg
            for p in re.split(r'\s*/\s*(?=\+|\(|\d{2,}\s)|\s*,\s*',body):
                p=p.strip()
                if re.search(r'\d{6,}',re.sub(r'\D','',p)) : phones.append(p)
    host=re.match(r'((?:Super)?[Hh]ost [^:]+?) via',contact)
    revs=[]
    for m in re.finditer(r'(?m)^\s*\d\)\s*(.+?)(?=\n\s*\d\)\s|\Z)',c[7].strip(),re.S):
        t=m.group(1).strip()
        q=re.match(r'[“"](.+?)[”"]\s*[—–-]\s*(.+)$',t,re.S)
        revs.append({'text':q.group(1).strip(),'by':q.group(2).strip()} if q else {'text':t,'by':''})
    revs=revs[:5]
    ext,room,src=x['ext'].strip(),x['room'].strip(),x['src'].strip()
    web=urls[0] if urls else ''
    out.append(dict(id=i,slug=sl,name=name,city=city,type=c[3].strip(),address=c[4].strip(),contact=contact,
      phones=phones,emails=emails,web=web,host=host.group(1) if host else '',
      desc=c[6].strip(),reviews=revs,
      ext=ext if img(ext) else '',extGallery='' if (not ext or img(ext)) else ext,
      room=room if img(room) else '',roomGallery='' if (not room or img(room)) else room,
      src=src or web))
json.dump(out,open('site/src/listings.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),len({o['slug'] for o in out}))
print('imgs ext',sum(1 for o in out if o['ext']),'room',sum(1 for o in out if o['room']))
print('nosrc',[o['id'] for o in out if not o['src']],'noweb',sum(1 for o in out if not o['web']))
print('norev',[o['id'] for o in out if not o['reviews']],'nophone',sum(1 for o in out if not o['phones'] and not o['emails'] and not o['web']))
for o in (out[0],out[8],out[60]): print(json.dumps(o,ensure_ascii=False)[:700])
print([o['phones'] for o in out[:6]])
print([ (o['id'],o['contact']) for o in out if not o['phones'] and not o['emails'] and not o['web']][:5])
