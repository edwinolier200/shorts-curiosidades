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
T=dict(cinco1=at(1,'cinco'), cuantos=at(1,'cuántos'), sorprender=at(2,'sorprender'),
 n5=at(3,'cinco'), leche=at(3,'leche'), trip=at(4,'triptófano'), mela=at(4,'melatonina'),
 n4=at(5,'cuatro'), nueces=at(5,'nueces'), almendras=at(5,'almendras'),
 n3=at(6,'tres'), sardina=at(6,'sardina'), salmon=at(6,'salmón'), semana=at(7,'semana'), mejoro=at(7,'mejoró'),
 n2=at(8,'dos'), manzanilla=at(8,'manzanilla'), diez=at(9,'diez'), despertares=at(9,'despertares'),
 n1=at(10,'uno'), kiwi=at(10,'kiwi'), dos=at(11,'dos'), hora=at(11,'hora'),
 mes=at(12,'mes'), treinta=at(12,'treinta'), rapido=at(12,'rápido'),
 ojo=at(13,'ojo'), pequeno=at(13,'pequeño'), magia=at(13,'magia'), reemplaza=at(14,'reemplaza'),
 reto=at(15,'reto'), qa=at(16,'a'), qb=at(16,'b'), guarda=at(17,'guárdalo'), noche=at(17,'noche'),
 manda=at(18,'mándaselo'), dormir3=at(18,'dormir'), sabado=at(19,'sábado'), artistas=at(19,'artistas'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":9},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
