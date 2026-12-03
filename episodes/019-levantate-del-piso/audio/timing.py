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
T=dict(piso=at(1,'piso'), manos=at(1,'manos'), pruebalo=at(1,'pruébalo'),
 prueba=at(2,'prueba'), fuerza=at(2,'fuerza'), equilibrio=at(2,'equilibrio'),
 diez=at(3,'diez'), bajar=at(3,'bajar'), subir=at(3,'subir'),
 cruza=at(4,'cruza'), baja=at(4,'baja'), sentarte=at(4,'sentarte'), vuelve=at(4,'vuelve'),
 mano=at(5,'mano'), rodilla=at(5,'rodilla'), punto=at(5,'punto'),
 equilibrio2=at(6,'equilibrio'), medio=at(6,'medio'),
 ocho=at(7,'ocho'), bien=at(7,'bien'), menos=at(7,'menos'), entrenar=at(7,'entrenar'),
 brasil=at(8,'brasil'), mil=at(8,'mil'), anos=at(8,'años'),
 doce=at(9,'doce'), cinco=at(9,'cinco'), cuatro=at(9,'cuatro'), diez2=at(9,'diez'),
 solo=at(10,'solo'), lejos=at(10,'lejos'),
 noticia=at(11,'noticia'), sentadillas=at(11,'sentadillas'), minutos=at(11,'minutos'),
 rodillas=at(12,'rodillas'), alguien=at(12,'alguien'), medico=at(12,'médico'),
 si=at(13,'sí'), comentarios=at(13,'comentarios'), guarda=at(13,'guarda'),
 papa=at(14,'papá'), roble=at(14,'roble'),
 proxima=at(15,'próxima'), orina=at(15,'orina'), agua=at(15,'agua'),
 end=round(d['segments'][-1]['end']+1.7,2))   # end from the last spoken word (+ outro)
json.dump({"S":S,"T":T,"twist_scene":8},open('timing.json','w'),indent=1)
print(S); print(T)
