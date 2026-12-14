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
T=dict(ves=at(1,'ves'), comiendo=at(1,'comiendo'), dos=at(2,'dos'), quinto=at(3,'quinto'), energia=at(3,'energía'),
 bombillo=at(4,'bombillo'), veinte=at(4,'veinte'), encendido=at(4,'encendido'), azucar=at(5,'azúcar'), sangre=at(5,'sangre'),
 cien=at(6,'cien'), glucosa=at(6,'glucosa'), duro=at(7,'duro'), consume=at(7,'consume'), no=at(8,'no'), poquito=at(8,'poquito'),
 listo=at(9,'listo'), nino=at(10,'niño'), cinco=at(11,'cinco'), tercios=at(11,'tercios'), cuerpo=at(12,'cuerpo'), despacio=at(12,'despacio'),
 reemplaza=at(13,'reemplaza'), reto=at(14,'reto'), pesa=at(14,'pesa'), qa=at(15,'a'), qb=at(15,'b'), escribe=at(16,'escribe'), final=at(16,'final'),
 guarda=at(17,'guárdalo'), manda=at(17,'mándaselo'), respuesta=at(18,'respuesta'), kilo=at(18,'kilo'), martes=at(19,'martes'), medellin=at(19,'medellín'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":7},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
