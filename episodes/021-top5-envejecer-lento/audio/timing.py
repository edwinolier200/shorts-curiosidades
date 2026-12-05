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
T=dict(cinco0=at(1,'cinco'), dedos=at(1,'dedos'), uno0=at(1,'uno'), sorprender=at(1,'sorprender'),
 protector=at(2,'protector'), dias=at(2,'días'),
 cuatro=at(3,'cuatro'), diario=at(3,'diario'), veinticuatro=at(3,'veinticuatro'), vez=at(3,'vez'),
 dormir=at(4,'dormir'), siete=at(4,'siete'), poco=at(4,'poco'), corazon=at(4,'corazón'), azucar=at(4,'azúcar'),
 moverte=at(5,'moverte'), ciento=at(5,'ciento'), veinte=at(5,'veinte'),
 fuerza=at(6,'fuerza'), dos=at(6,'dos',2), musculo=at(6,'músculo'),
 uno=at(7,'uno'), amigos=at(7,'amigos'),
 analisis=at(8,'análisis'), estudios=at(8,'estudios'), relaciones=at(8,'relaciones'), cincuenta=at(8,'cincuenta'), vivas=at(8,'vivas'),
 cuida=at(9,'cuida'), gente=at(9,'gente'),
 cero=at(10,'cero'), comentarios=at(10,'comentarios'), guarda=at(10,'guarda'),
 amigo=at(11,'amigo'), ves=at(11,'ves'),
 sabado=at(12,'sábado'), alimentos=at(12,'alimentos'), dormir2=at(12,'dormir'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":6},open('timing.json','w'),indent=1)
print(S); print(T)
