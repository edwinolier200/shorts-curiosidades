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
T=dict(aguantas=at(1,'aguantas'), navy=at(1,'navy'),
 revientan=at(2,'revientan'), error=at(2,'error'),
 milla=at(3,'milla'), km=at(3,'kilómetros'),
 cien=at(4,'cien'), doscientas=at(5,'doscientas'), trescientas=at(6,'trescientas'),
 cerrar=at(7,'cerrar'), milla2=at(7,'milla'),
 chaleco=at(8,'chaleco'), nueve=at(8,'nueve'),
 murph=at(9,'murph'), teniente=at(9,'teniente'),
 afganistan=at(10,'afganistán'), dosmil=at(10,'dos'),
 favorita=at(11,'favorita'), body=at(11,'body'),
 error2=at(12,'error'), cien2=at(12,'cien'), seguidas=at(12,'seguidas'),
 brazos=at(13,'brazos'), flexiones=at(13,'flexiones'),
 truco=at(14,'truco'), veinte=at(14,'veinte'),
 cinco=at(15,'cinco'), diez=at(15,'diez'), quince=at(15,'quince'),
 empezando=at(16,'empezando'), mitad=at(16,'mitad'), chaleco2=at(16,'chaleco'),
 reto=at(17,'reto'), cuantas=at(17,'cuántas'),
 qa=at(18,'a'), qb=at(18,'b'),
 guarda=at(19,'guárdalo'), manda=at(19,'mándaselo'), entrena=at(19,'entrena'),
 viernes=at(20,'viernes'), imposible=at(20,'imposible'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":11},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
