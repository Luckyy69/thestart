"""After a video's own page exists: put its link in the hub list and give the hub a light JPG thumbnail (the PNG stays on the video's own page).
python3 scripts/side_link.py <id> <url>"""
import sys, json
from PIL import Image
D = '/home/user/thestart/deliver/side'; k, url = sys.argv[1:3]; p = f'{D}/videos.json'; L = json.load(open(p))
for v in L:
    if v['id'] == k: v['link'] = url
    if v.get('link'):
        j = f"v/{v['id']}-thumb.jpg"
        if v['png'] != j: Image.open(f"{D}/{v['png']}").convert('RGB').save(f'{D}/{j}', quality=93, subsampling=0, optimize=True); v['png'] = j
json.dump(L, open(p, 'w'), ensure_ascii=False, indent=1); print(k, [v['png'] for v in L if v['id'] == k])
