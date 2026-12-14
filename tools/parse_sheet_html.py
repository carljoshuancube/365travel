import re,html,json,csv
s=open('work/zip/Listings.html',encoding='utf-8').read()
rows=re.findall(r'<tr[^>]*>(.*?)</tr>',s,re.S)
out=[]
for r in rows:
    cells=re.findall(r'<td[^>]*>(.*?)</td>',r,re.S)
    if len(cells)<11: continue
    def txt(c): return html.unescape(re.sub(r'<br\s*/?>','\n',re.sub(r'<(?!br)[^>]+>','',re.sub(r'<br\s*/?>','<br>',c)))).strip()
    def href(c):
        m=re.search(r'href="([^"]+)"',c); 
        if not m: return ''
        u=html.unescape(m.group(1))
        g=re.search(r'[?&]q=(https?[^&]+)',u)
        if 'google.com/url' in u and g:
            from urllib.parse import unquote; u=unquote(g.group(1))
        return u
    out.append(dict(cells=[txt(c) for c in cells[:11]],ext=href(cells[8]),room=href(cells[9]),src=href(cells[10])))
print(len(out)); print(out[0]['cells'][0],out[1]['cells'][0])
json.dump(out,open('work/rows.json','w'))
