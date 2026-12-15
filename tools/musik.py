"""Reproduce the 63 original, synchronized MP3 stems with NumPy and FFmpeg.
The files are prepared ahead of time. No Python environment is needed by learners.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import numpy as np
import subprocess, base64, json
assets = Path(__file__).resolve().parents[1] / 'assets'
work = TemporaryDirectory()
root = Path(work.name)
sr = 32000
cycles = 2*np.pi
rng=np.random.default_rng(411)
bank={}
def save(name,sound):
    args=['ffmpeg','-hide_banner','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0','-codec:a','libmp3lame','-b:a','64k','-y',str(root/'take.mp3')]
    subprocess.run(args,input=sound.astype('<f4').tobytes(),check=True)
    bank[name]=base64.b64encode((root/'take.mp3').read_bytes()).decode('ascii')
def hit(track,start,signal):
    idx=round(start*sr)
    track[idx:idx+len(signal)] += signal
def time(length):
    return np.arange(round(sr*length))/sr
def tape(track):
    signal=track[:length].copy()
    tail=track[length:]
    signal[:len(tail)]+=tail
    return signal
def pitch(midi):
    return 440*2**((midi-69)/12)
for bpm in (90,120,105):
    bank={}
    b=60/bpm
    length=round(32*b*sr)
    for genre in ('lofi','house','breaks'):
        house=genre=='house'
        breaks=genre=='breaks'
        drums=np.zeros(length+sr*3)
        for bar in range(8):
            start=bar*4*b
            for pos in ([0,.75,2.5,3.75] if breaks and bar%2 else [0,1.5,2.75] if breaks else [0,1,2,3] if house else [0,1.75,2.5] if bar%2==0 else [0,1.5,2.75,3.5]):
                t=time(.43)
                thump=np.sin(cycles*((53 if house else 48)*t + 3.9*(1-np.exp(-43*t))))
                hit(drums,start+pos*b,.47*thump*np.exp(-t*11)*(1-np.exp(-t*900)))
            for pos in ([1,2.25,3] if breaks else [1,3]):
                t=time(.2)
                noise=rng.normal(size=len(t))
                clap=np.diff(noise,prepend=0)*.05*np.exp(-t*26)
                for delay in ([0,.012,.022] if house else [0,.013]):
                    hit(drums,start+pos*b+delay,clap)
                hit(drums,start+pos*b,.13*np.sin(180*cycles*t)*np.exp(-t*28))
            for i in range(16 if breaks else 8):
                t=time(.145)
                hiss=np.diff(rng.normal(size=len(t)),prepend=0)
                hit(drums,start+b*(i/(4 if breaks else 2)+(0 if house else .038*(i%2))),hiss*(.023 if i%2 else .009)*np.exp(-t*(32 if house else 57)))
        save(f'{genre}-{bpm}',tape(drums))
        for mood in ('hell','nacht','traum'):
            bass=np.zeros_like(drums)
            lead=np.zeros_like(drums)
            happy=mood=='hell'
            chords=([(41,45,48,52),(43,47,50,53),(40,43,47,50),(45,48,52,55)] if happy else
                    [(45,48,52,55),(41,45,48,52),(38,41,45,48),(40,43,47,50)])
            if mood=='traum':
                chords=[(38,45,52,54),(35,42,49,50),(43,47,50,57),(40,47,50,54)]
            for bar in range(8):
                start=b*4*bar
                c=chords[bar%4]
                for pos in ([0,.75,2,2.75] if breaks else [.5,1.5,2.5,3.5] if house else [0,1.75,3]):
                    t=time(b*(.44 if house else .82))
                    f=pitch(c[0] if pos!=3 else c[0]+7)
                    env=np.minimum(1,t/.01)*np.minimum(1,(t[-1]-t)/.055)*np.exp(-t*2)
                    hit(bass,start+pos*b,.235*env*(np.sin(cycles*f*t)+.21*np.sin(2*cycles*f*t)))
                for pos in ([.25,1.75,2.75] if breaks else [0,1.5,3] if house else [0,2.55]):
                    for index,note in enumerate(c):
                        t=time(1.15)
                        phase=cycles*pitch(note+12)*t
                        env=(1-np.exp(-t*140))*np.exp(-(5 if house else 3.2)*t)*np.minimum(1,(t[-1]-t)/.08)
                        sound=.048*env*(np.sin(phase+.44*np.sin(phase*2))+np.sin(phase*1.003)*.41)
                        hit(lead,start+pos*b+index*.009,sound)
                motif = [(0.5,2),(1,3),(1.75,2),(2.5,1),(3.5,0)] if bar%2==0 else [(0,1),(.75,2),(2,0),(2.5,2)]
                if breaks:
                    motif=[(0,0),(.5,2),(.75,3),(1.5,1),(2.5,2),(3.25,0)]
                if mood=='traum':
                    motif=[(.25,3),(1.75,2),(3,1)] if bar%2==0 else [(0,2),(2.25,3)]
                for pos,deg in motif:
                    t=time(.85)
                    phase=cycles*pitch(c[deg]+(24 if bar%4!=3 else 12))*t
                    env=(1-np.exp(-t*130))*np.exp(-5*t)*np.minimum(1,(t[-1]-t)/.06)
                    sound=.105*env*(np.sin(phase)+.27*np.sin(2*phase)+.09*np.sin(phase*3))
                    if breaks:sound += .035*np.sin(phase*3)*np.exp(-10*t)
                    if mood=='traum':sound=.092*env*(np.sin(phase)+.44*np.sin(phase*2.01))
                    hit(lead,start+pos*b,sound)
                    hit(lead,start+(pos+.75)*b,sound*.23)
            save(f'{genre}-{mood}-{bpm}-bass',tape(bass))
            save(f'{genre}-{mood}-{bpm}-melodie',tape(lead))
    filename='tracks.js' if bpm==90 else f'tracks-{bpm}.js'
    (assets/'ton'/filename).write_text('// Acht Takte pro Spur. MP3 in Base64 für den lokalen Dateizugriff.\nRL.tracks = Object.assign(RL.tracks || {},'+json.dumps(bank,indent=2)+');\n')
work.cleanup()
print(3*len(bank),'Spuren in 27 Arrangements')
