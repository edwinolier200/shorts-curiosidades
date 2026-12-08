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
T=dict(bogota=at(1,'bogotá'), llama=at(1,'llama'), bogota2=at(1,'bogotá',2),
 siempre=at(2,'siempre'), llamo=at(2,'llamó'),
 reto=at(3,'reto'), espana=at(3,'españa'), indigena=at(3,'indígena'),
 escribe=at(4,'escribe'), tres=at(4,'tres'), dos=at(4,'dos'), uno=at(4,'uno'),
 respuesta=at(5,'respuesta'), b=at(5,'b'),
 bacata=at(6,'bacatá'), muisca=at(6,'muisca'),
 ciudad=at(7,'vivía'), zipa=at(7,'jefe'),
 cercado=at(8,'cercado'), labranza=at(8,'cultivos'),
 y1538=at(9,'1538'), espanoles=at(9,'españoles'),
 fundaron=at(10,'fundaron'), santafe=at(10,'santa'),
 pueblo=at(11,'pueblo'), granada=at(11,'granada'),
 ojo=at(12,'ojo'), bacata2=at(12,'bacatá'), lugar=at(12,'lugar'),
 rio=at(13,'río'), funza=at(13,'funza'),
 y1819=at(14,'1819'), independencia=at(14,'independencia'), cambio=at(14,'cambió'),
 santafe2=at(15,'santa'), bogota3=at(15,'bogotá'),
 vieja=at(16,'vieja'), funza2=at(16,'funza'),
 guarda=at(17,'guárdalo'), apuesta=at(17,'apuesta'),
 amigo=at(18,'amigo'), rolo=at(18,'rolo'),
 martes=at(19,'martes'), medellin=at(19,'medellín'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":4},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
