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
T=dict(tyson=at(1,'tyson'), diez=at(1,'diez'), revientas=at(1,'revientas'), error=at(1,'error'),
 abd=at(2,'abdominales'), fondos=at(2,'fondos'), flex=at(2,'flexiones'), enc=at(2,'encogimientos'),
 terapeuta=at(3,'terapeuta'), rondas=at(3,'rondas'), seis=at(3,'seis'), pelea=at(3,'pelea'),
 dosmil=at(4,'dos'), quinientas=at(4,'quinientas'), dia=at(4,'día'),
 pecho=at(5,'pecho'), tabla=at(5,'tabla'),
 barriga=at(6,'barriga'), cuello=at(6,'cuello'),
 error2=at(7,'error'), tiron=at(7,'tirón'), mitad=at(7,'mitad'), brazos=at(7,'brazos'),
 partelo=at(8,'pártelo'), diez2=at(8,'diez'), respira=at(8,'respira'), otra=at(8,'otra'),
 empezando=at(9,'empezando'), mitad2=at(9,'mitad'),
 cuantas=at(10,'cuántas'), comentarios=at(10,'comentarios'),
 guardalo=at(11,'guárdalo'), amigo=at(11,'amigo'), todos=at(11,'todos'),
 proximo=at(12,'próximo'), navy=at(12,'soldado'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":6},open('timing.json','w'),indent=1)
print(S); print(T)
