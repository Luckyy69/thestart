"""Add a finished video to the private download page: split into parts <= 24 MB + small thumb + entry in videos.json.
python3 scripts/side_add.py <id> <mp4> <thumb.png> <title> <description> <comment> <date>"""
import sys, os, json, glob, subprocess
D = '/home/user/thestart/deliver/side'; k, mp4, th, title, desc, com, date = sys.argv[1:8]; N = 24 * 1024 * 1024
for f in glob.glob(f'{D}/v/{k}-[0-9]*.*'): os.remove(f)
parts = []
with open(mp4, 'rb') as f:
    while b := f.read(N):
        n = f'v/{k}-{len(parts) + 1}.' + ('bin' if parts else 'mp4')  # the first part starts like a video and is served as one
        open(f'{D}/{n}', 'wb').write(b); parts.append(n)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', th, '-vf', 'scale=480:-1', '-q:v', '4', f'{D}/v/{k}.jpg'], check=True)
subprocess.run(['cp', th, f'{D}/v/{k}-thumb.png'], check=True)
p = f'{D}/videos.json'; L = json.load(open(p)) if os.path.exists(p) else []
L = [v for v in L if v['id'] != k]
L.insert(0, dict(id=k, title=title, description=desc, comment=com, date=date, size=os.path.getsize(mp4), thumb=f'v/{k}.jpg', png=f'v/{k}-thumb.png', parts=parts))
json.dump(L[:1], open(f'{D}/one.json', 'w'), ensure_ascii=False, indent=1)  # its own page (an artifact holds 256 MiB); the hub entry then gets "link"
json.dump(L, open(p, 'w'), ensure_ascii=False, indent=1); print(k, len(parts), 'parts')
