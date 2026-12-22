"""Fit fresh takes to the picture's word table (src/videos/parking/words.ts): phrase by phrase, best take each, pitch kept (atempo)."""
import re,json,subprocess,wave,math,numpy as np
t=open('/home/user/thestart/src/videos/parking/words.ts').read()
O=json.loads(re.search(r'WORDS: .*?= (\[.*?\]);',t).group(1)); SR=48000
T=[]
for k in (1,2):
    r=wave.open(f'take{k}.wav'); T.append((json.load(open(f'take{k}.json')),np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(float)))
ends=[i for i,w in enumerate(O) if w['w'][-1] in '.!?' or i in (24,26) ]
P=[];s=0
for e in ends: P.append((s,e));s=e+1
L=1308800; out=np.zeros(L); W=[]
def fit(N,i,j):
    n0,n1=N[i]['s'],N[j]['e'];o0,o1=O[i]['s'],O[j]['e'];f=(n1-n0)/(o1-o0)
    return f,max(abs(o0+(N[q]['s']-n0)/f-O[q]['s'])*30 for q in range(i,j+1))
for i,j in P:
    c=[fit(N,i,j) for N,_ in T]; k=min((0,1),key=lambda k:abs(math.log(c[k][0]))*10+c[k][1]*.35); N,a=T[k]; f,err=c[k]
    n0,n1=N[i]['s'],N[j]['e'];o0=O[i]['s']; f=max(.88,min(1.13,f))
    pre=min(.05,(n0-N[i-1]['e'])/2) if i else 0; post=min(.6,len(a)/SR-n1) if j+1>=len(N) else min(.12,(N[j+1]['s']-n1)/2)
    x=a[int((n0-pre)*SR):int((n1+post)*SR)]
    y=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','s16le','-ar','48000','-ac','1','-i','-','-af',f'atempo={f:.5f}','-f','s16le','-'],input=x.astype(np.int16).tobytes(),capture_output=True,check=True).stdout,np.int16).astype(float).copy()
    m=int(.005*SR); y[:m]*=np.linspace(0,1,m); y[-m:]*=np.linspace(1,0,m)
    b=max(0,int((o0-pre/f)*SR)); y=y[:L-b]; out[b:b+len(y)]+=y
    for q in range(i,j+1): W.append({'w':N[q]['w'],'s':round(o0+(N[q]['s']-n0)/f,3),'e':round(o0+(N[q]['e']-n0)/f,3)})
    print(f"{O[i]['w']}..{O[j]['w']}: take {k+1} tempo {f:.3f} err {err:.1f} f | alt {c[1-k][0]:.3f} {c[1-k][1]:.1f} | rms {20*math.log10(np.sqrt((y**2).mean())/32768):.1f} dB")
json.dump(W,open('words.json','w'),indent=0)
v=wave.open('voice.wav','w'); v.setnchannels(1);v.setsampwidth(2);v.setframerate(SR);v.writeframes(np.clip(out,-32767,32767).astype(np.int16).tobytes());print('peak',np.abs(out).max())
