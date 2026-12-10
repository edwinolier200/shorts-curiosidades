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
T=dict(transparente=at(1,'transparente'), ojo=at(1,'ojo'),
 cree=at(2,'cree'), ideal=at(2,'ideal'),
 reto=at(3,'reto'), color=at(3,'color'),
 qa=at(4,'a'), qb=at(4,'b'),
 escribe=at(5,'escribe'), tres=at(5,'3') if False else at(5,'tres'), dos=at(5,'dos'), uno=at(5,'uno'),
 b6=at(6,'b'),
 limonada=at(7,'limonada'), bien=at(7,'bien'),
 demas=at(8,'más'),
 miel=at(9,'miel'), falta=at(9,'falta'),
 vaso=at(10,'vaso'), mirar=at(10,'mirar'),
 neon=at(11,'neón'), vitaminas=at(11,'vitaminas'),
 rojo=at(12,'rojo'), remolacha=at(12,'remolacha'), tranquilo=at(12,'tranquilo'),
 medico=at(13,'médico'),
 reemplaza=at(14,'reemplaza'),
 guarda=at(15,'guárdalo'), hoy=at(15,'hoy'),
 manda=at(16,'mándaselo'), agua3=at(16,'agua'),
 jueves=at(17,'jueves'), pisos=at(17,'pisos'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":5},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
