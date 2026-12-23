"""take3 -> voice.wav + words.json: no extra pause before "Now the weird part", padded to TOTAL frames"""
import json,wave,numpy as np
SR=48000;TOTAL=852
W=json.load(open('take3.json'));r=wave.open('take3.wav');a=np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(float)
i=next(k for k,w in enumerate(W) if w['w']=='Now');c=int((W[i-1]['e']+W[i]['s'])/2*SR);f=int(.008*SR)
A=a[:c].copy();A[-f:]*=np.linspace(1,0,f);B=a[c:].copy();B[:f]*=np.linspace(0,1,f)
y=np.concatenate([A,np.zeros(int(.0*SR)),B]);y=np.pad(y,(0,max(0,TOTAL*1600-len(y))))[:TOTAL*1600]
for k,w in enumerate(W):
    if k>=i: w['s']=round(w['s']+.0,3);w['e']=round(w['e']+.0,3)
json.dump(W,open('words.json','w'),indent=0)
v=wave.open('voice.wav','w');v.setnchannels(1);v.setsampwidth(2);v.setframerate(SR);v.writeframes(y.astype(np.int16).tobytes())
print(' '.join(f"{w['w']}{round(w['s']*30)}" for w in W))
