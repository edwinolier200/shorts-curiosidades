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
T=dict(levantas=at(1,'levantas'), pie=at(1,'pie'), otra=at(2,'otra'), persona=at(2,'persona'),
 reto=at(3,'reto'), duerme=at(3,'duerme'), sangre=at(3,'sangre'), nervio=at(3,'nervio'),
 escribe=at(4,'escribe'), a=at(4,'a'), b=at(4,'b'), tres=at(4,'tres'), dos=at(4,'dos'), uno=at(4,'uno'),
 respuesta=at(5,'respuesta'), nervio2=at(5,'nervio'),
 cruzas=at(6,'cruzas'), piernas=at(6,'piernas'), aprietas=at(6,'aprietas'), nervio3=at(6,'nervio'),
 fuera=at(7,'fuera'), rodilla=at(7,'rodilla'),
 aplastado=at(8,'aplastado'), sangre2=at(8,'sangre'), avisar=at(8,'avisar'),
 cerebro=at(9,'cerebro'), noticias=at(9,'noticias'), pie2=at(9,'pie'),
 pisas=at(10,'pisas'), piso=at(10,'piso'),
 moverte=at(11,'moverte'), despierta=at(11,'despierta'), golpe=at(11,'golpe'),
 fibras=at(12,'fibras'), callan=at(12,'callan'), gritan=at(12,'gritan'),
 hormigas=at(13,'hormigas'), pie3=at(13,'pie'),
 tito=at(14,'tito'), mueve=at(14,'mueve'), dedos=at(14,'dedos'), pararte=at(14,'pararte'),
 seguido=at(15,'seguido'), medico=at(15,'médico'),
 guarda=at(16,'guarda'), proxima=at(16,'próxima'),
 amigo=at(17,'amigo'), sienta=at(17,'sienta'), pie4=at(17,'pie'),
 lunes=at(18,'lunes'), energia=at(18,'energía'), cerebro2=at(18,'cerebro'),
 end=round(d['segments'][-1]['end']+1.7,2))   # end from the last spoken word (+ outro)
json.dump({"S":S,"T":T,"twist_scene":4},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
