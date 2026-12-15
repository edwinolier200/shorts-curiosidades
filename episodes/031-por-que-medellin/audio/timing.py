# Scene starts + key-word times for film.js and score.py, read from the aligned voice-over.
import json, re
d=json.load(open('vo.json'))
n=lambda w: re.sub(r'[^a-záéíóúñü0-9]','',w.lower())
def at(seg, word, occ=1):
    c=0
    for w in d['segments'][seg-1]['words']:
        if n(w['w']).startswith(word):
            c+=1
            if c==occ: return w['t']
    raise SystemExit(f'missing {word} in {seg}')
seg=d['segments']
S=[0.0]+[s['start'] for s in seg[1:]]
T=dict(medellin1=at(1,'medellín'), colombiano=at(2,'colombiano'), lorenzo=at(3,'lorenzo'), aburra=at(3,'aburr'), poblado=at(4,'poblado'),
 indigenas=at(4,'indígenas'), larguisimo=at(6,'larguísimo'), candelaria=at(7,'candelaria'), medellin7=at(7,'medellín'), conde=at(8,'conde'),
 espanol=at(8,'español'), aprobaran=at(9,'aprobaran'), espana=at(9,'españa'), pueblo=at(10,'pueblo'), extremadura=at(10,'extremadura'),
 reto=at(11,'reto'), qa=at(12,'a'), qb=at(12,'b'), escribe=at(13,'escribe'), guarda=at(14,'guárdalo'), manda=at(14,'mándaselo'),
 respuesta=at(15,'respuesta'), romana=at(15,'romana'), metellinum=at(16,'metel'), metelo=at(16,'metelo'), romano=at(17,'romano'), shakira=at(18,'shakira'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":14},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
