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
T=dict(records=at(1,'récords'), shakira=at(1,'shakira'), bizarrap=at(2,'bizarrap'), enero=at(3,'enero'), veintitres=at(3,'veintitrés'),
 despecho=at(4,'despecho'), frases=at(4,'frases'), mundo=at(5,'mundo'), spotify=at(6,'spotify'), catorce=at(6,'catorce'), dia6=at(6,'día'),
 latina=at(7,'latina'), alto=at(7,'alto'), cien=at(8,'cien'), tres=at(8,'tres'), reto=at(9,'reto'), qa=at(10,'a'), qb=at(10,'b'), escribe=at(11,'escribe'),
 guarda=at(12,'guárdalo'), manda=at(12,'mándaselo'), marzo=at(13,'marzo'), cuatro=at(13,'cuatro'), guinness=at(13,'guinness'),
 respuesta=at(14,'respuesta'), correcta=at(14,'correcta'), veinticuatro=at(15,'veinticuatro'), sesenta=at(15,'sesenta'), record=at(15,'horas'), artista=at(16,'artista'),
 manana=at(17,'mañana'), pisos=at(17,'pisos'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":13},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
