"""take1 -> voice.wav + words.json: every pause longer than CAP frames is shortened to CAP (cut in the middle of the silence, 8 ms fades), padded to TOTAL frames"""
import json,wave,numpy as np
SR=48000;TOTAL=624;CAP=3;F=int(.008*SR)
W=json.load(open('take1.json'));r=wave.open('take1.wav');a=np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(float)
parts=[];pos=0;shift=0.;N=[]
for i,w in enumerate(W):
    if i:
        g=(w['s']-W[i-1]['e'])*30
        if g>(CAP):
            cut=(g-(CAP))/30;mid=(w['s']+W[i-1]['e'])/2;c0=int((mid-cut/2)*SR);c1=int((mid+cut/2)*SR)
            q=a[c0:c1];print(f"cut {cut*30:.1f} fr before {w['w']} rms {np.sqrt((q**2).mean()):.0f}")
            if np.sqrt((q**2).mean())>60: print('  not silent, kept');N.append({'w':w['w'],'s':round(w['s']-shift,3),'e':round(w['e']-shift,3)});continue
            A=a[pos:c0].copy();A[-F:]*=np.linspace(1,0,F)
            if pos:A[:F]*=np.linspace(0,1,F)
            parts.append(A);pos=c1;shift+=(c1-c0)/SR
    N.append({'w':w['w'],'s':round(w['s']-shift,3),'e':round(w['e']-shift,3)})
A=a[pos:].copy();A[:F]*=np.linspace(0,1,F);parts.append(A);y=np.concatenate(parts);n=TOTAL*1600
print('speech ends',N[-1]['e']*30,'len',len(y)/1600);y=np.pad(y,(0,max(0,n-len(y))))[:n]
json.dump(N,open('words.json','w'),indent=0)
v=wave.open('voice.wav','w');v.setnchannels(1);v.setsampwidth(2);v.setframerate(SR);v.writeframes(y.astype(np.int16).tobytes())
print(' '.join(f"{w['w']}{round(w['s']*30)}" for w in N))
