"""Which videos are marked "Lagt op" in the overview doc -> deliver/side/posted.json (the download page colours them green).
python3 scripts/side_posted.py <saved result of the docs read tool (json)>   then upload posted.json to the hub"""
import sys, json, re, html
s = open(sys.argv[1]).read(); d = json.loads(s)
if isinstance(d, list): d = next(j for j in (json.loads(b['text']) for b in d if b['text'].startswith('{')) if 'data' in j)
x = d['data']['xml']; n = lambda t: re.sub(r'[^a-z0-9]', '', t.lower()); P = {}; seen = set()
for t in re.findall(r'<table .*?</table>', x, re.S):
    R = [[html.unescape(re.sub(r'<[^>]+>', '', c)).strip() for c in re.findall(r'<cell .*?</cell>', r, re.S)] for r in re.findall(r'<row .*?</row>', t, re.S)]
    if R[0][0] != 'Titel': continue
    for c in R[1:]:
        seen.add(n(c[0])); w = [p for p, v in (('YouTube', c[3]), ('TikTok', c[4])) if v == 'Lagt op']
        if w: P[n(c[0])] = w
D = '/home/user/thestart/deliver/side'; json.dump(P, open(f'{D}/posted.json', 'w'), indent=0)
print(len(P), 'posted; not in the doc:', [v['title'] for v in json.load(open(f'{D}/videos.json')) if n(v['title']) not in seen])
