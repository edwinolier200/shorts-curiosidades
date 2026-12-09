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
T=dict(maluma=at(1,'maluma'), maluma2=at(1,'maluma',2),
 nombre=at(2,'nombre'), real=at(2,'real'),
 juan=at(3,'juan'), luis=at(3,'luis'), londono=at(3,'londoño'), arias=at(3,'arias'),
 reto=at(4,'reto'), apodo=at(4,'apodo'), familia=at(4,'familia'),
 escribe=at(5,'escribe'), tres=at(5,'tres'), dos=at(5,'dos'), uno=at(5,'uno'),
 respuesta=at(6,'respuesta'), b=at(6,'b'),
 junta=at(7,'junta'), casa=at(7,'casa'),
 ma1=at(8,'ma'), marlli=at(8,'marlli'), mama=at(8,'mamá'),
 lu=at(9,'lu'), luis2=at(9,'luis'), papa=at(9,'papá'),
 ma2=at(10,'ma'), manuela=at(10,'manuela'), hermana=at(10,'hermana'),
 m1=at(11,'ma'), m2=at(11,'lu'), m3=at(11,'ma',2), palabra=at(11,'palabra'),
 cantar=at(12,'cantar'), futbolista=at(12,'futbolista'),
 nino=at(13,'niño'), futbol=at(13,'fútbol'), anos=at(13,'años'),
 suena=at(14,'suena'), mundo=at(14,'mundo'),
 guarda=at(15,'guárdalo'), amigos=at(15,'amigos'),
 manda=at(16,'mándaselo'), sabia=at(16,'sabía'),
 proximo=at(17,'próximo'), shakira=at(17,'shakira'), guinness=at(17,'guinness'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":5},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
