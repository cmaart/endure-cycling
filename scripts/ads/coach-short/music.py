"""Soundtrack for the ad: synthesised, so no third-party rights. 120 bpm, scene hits at 2, 6, 11.5 and 14.5 s.
Usage: python music.py <out.wav>. When scene times in ad.html change, change them here too."""
import sys
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
R=48000;D=18.5;N=int(R*D);rng=np.random.default_rng(4);L=np.zeros((N,2));B=.5
def add(s,t,g=1,pan=0,bus=L):
    i=int(t*R)
    if i<0 or i>=N:return
    s=s[:N-i];bus[i:i+len(s),0]+=s*g*(1-max(0,pan));bus[i:i+len(s),1]+=s*g*(1+min(0,pan))
T=lambda d:np.arange(int(d*R))/R
F=lambda s,f,k:sosfilt(butter(2,f,k,fs=R,output='sos'),s)
def kick():t=T(.35);return np.sin(2*np.pi*(48*t+ (150-48)/32*(1-np.exp(-32*t))))*np.exp(-9*t)
def hat(d=45):t=T(.12);return F(rng.standard_normal(len(t)),7500,'high')*np.exp(-d*t)
def clap():t=T(.25);return F(rng.standard_normal(len(t)),[900,5000],'band')*np.exp(-18*t)
hz=lambda m:440*2**((m-69)/12)
def saw(m,d,fc):
    t=T(d);s=sum(2*((hz(m)*k*t)%1)-1 for k in(.995,1,1.006))/3
    return F(s,fc,'low')*np.minimum(1,t/.004)
music=np.zeros((N,2))
ch=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,72]),(43,[55,59,62,71])]
for b in range(37):
    t=b*B;bass,c=ch[int(t//2)%4]
    drop=t<2 or 11<=t<11.5
    if t<18:
        if not drop or b%2==0: add(kick(),t,.75)
        if t>=2 and b%2==1 and not drop:add(clap(),t,.32)
        for k in range(4):
            if t>=2 and not(11<=t<11.5):add(hat(70 if k%4!=2 else 22),t+k*.125,[.05,.07,.14,.07][k],(-1)**k*.3)
        for k in range(4):
            if t>=2 and k: x=saw(bass-12,.12,420);add(x*np.exp(-6*T(.12)),t+k*.125,.5,0,music)
        for k in range(4):
            n=c[(b*4+k)*3%4]+12*((b+k)%3==0);x=saw(n,.3,900+2200*min(1,t/12));p=(-1)**k*.5
            x=x*np.exp(-11*T(.3));add(x,t+k*.125,.16,p,music);add(x,t+k*.125+.375,.06,-p,music)
    if b%4==0:
        for n in c:
            x=saw(n,2.2,1100);e=np.minimum(1,T(2.2)/.15)*np.minimum(1,(2.2-T(2.2))/.3);add(x*e,t,.055,(n%3-1)*.5,music)
# sidechain
tt=np.arange(N)/R;music*=(1-.55*np.exp(-(tt%.5)*9)*(tt>=2))[:,None]
L+=music
def whoosh(t0,d=.5,g=.25):
    t=T(d);n=rng.standard_normal(len(t));e=np.sin(np.pi*(t/d)**1.6)
    add(F(n,[500,4500],'band')*e,t0,g)
for t in(1.7,5.6,9.9,11.2,14.2):whoosh(t)
def hit(t0):t=T(1);add(np.sin(2*np.pi*50*t)*np.exp(-4*t),t0,.5)
for t in(2,6,11.5,14.5):hit(t)
def blip(t0,f,g=.18):t=T(.16);add(np.sin(2*np.pi*(f*t+f*1.2*t*t))*np.exp(-22*t),t0,g)
for t,f in((3,520),(7,620),(7.9,480),(9.35,560),(12.3,660),(15.5,700)):blip(t,f)
for f,d in((880,0),(1319,.09)):blip(10.55+d,f,.25)
L*=np.minimum(1,(D-tt)/.7)[:,None]
L=np.tanh(L*1.1);L/=abs(L).max()/.9
wavfile.write(sys.argv[1],R,(L*32767).astype(np.int16))
