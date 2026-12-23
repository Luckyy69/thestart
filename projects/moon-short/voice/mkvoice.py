"""take1 -> voice.wav + words.json: +0.4 s before "Now the weird part", -0.3 s after "at all!", padded to TOTAL frames"""
import json,wave,numpy as np
SR=48000;TOTAL=816
W=json.load(open('take1.json'));r=wave.open('take1.wav');a=np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(float)
i=next(k for k,w in enumerate(W) if w['w']=='Now'); j=next(k for k,w in enumerate(W) if w['w']=='Low')
def cut(k): return (W[k-1]['e']+W[k]['s'])/2
c1,c2=cut(i),cut(j)
f=int(.008*SR)
def seg(x):
    x=x.copy();x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
A=a[:int(c1*SR)].copy();A[-f:]*=np.linspace(1,0,f)
B=seg(a[int(c1*SR):int((c2-.15)*SR)]);C=seg(a[int((c2+.15)*SR):])
y=np.concatenate([A,np.zeros(int(.4*SR)),B,C]);y=np.pad(y,(0,max(0,TOTAL*1600-len(y))))[:TOTAL*1600]
for k,w in enumerate(W):
    d=0.4 if i<=k<j else 0.1 if k>=j else 0
    w['s']=round(w['s']+d,3);w['e']=round(w['e']+d,3)
json.dump(W,open('words.json','w'),indent=0)
v=wave.open('voice.wav','w');v.setnchannels(1);v.setsampwidth(2);v.setframerate(SR);v.writeframes(y.astype(np.int16).tobytes())
print(W[-1],[ (w['w'],round(w['s']*30)) for w in W])
