# Scene starts + key-word times for film.js and score.py, read from the aligned voice-over.
import json, re
d=json.load(open('vo.json'))
n=lambda w: re.sub(r'[^a-záéíóúñü]','',w.lower())
def at(seg, word, occ=1):
    c=0
    for w in d['segments'][seg-1]['words']:
        if n(w['w']).startswith(word):
            c+=1
            if c==occ: return w['t']
    raise SystemExit(f'missing {word} in {seg}')
seg=d['segments']
S=[0.0]+[s['start'] for s in seg[1:]]
T=dict(pasos=at(1,'pasos'), mes0=at(1,'mes'), cuerpo=at(1,'cuerpo'),
 kilometros=at(2,'kilómetros'), hora=at(2,'hora'),
 musculos=at(3,'músculos'), azucar=at(3,'azúcar'), comer=at(3,'comer'),
 semana=at(4,'semana'), dormir=at(4,'dormir'), organizacion=at(4,'organización'),
 mes=at(5,'mes'), rutina=at(5,'rutina'), meses=at(5,'meses'), presion=at(5,'presión'), tres=at(5,'tres'),
 curioso=at(6,'curioso'), estudio=at(6,'estudio'),
 japones=at(7,'japonés'), sesenta=at(7,'sesenta'), sonaba=at(7,'sonaba'),
 quince=at(8,'quince'), antes=at(8,'antes'), seis=at(8,'seis'), mayores=at(8,'sesenta'), joven=at(8,'joven'), ocho2=at(8,'ocho',2),
 paso=at(9,'paso'), hoy=at(9,'hoy'),
 celular=at(10,'celular'), comentarios=at(10,'comentarios'),
 amigo=at(11,'amigo'), gimnasio=at(11,'gimnasio'),
 domingo=at(12,'domingo'), horas=at(12,'horas'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":5},open('timing.json','w'),indent=1)
print(S); print(T)
