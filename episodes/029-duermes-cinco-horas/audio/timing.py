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
T=dict(cinco1=at(1,'cinco'), mira=at(1,'mira'), siete=at(2,'siete'), primer=at(3,'primer'), hambre=at(3,'hambre'),
 hormona=at(4,'hormona'), comida=at(4,'comida'), llena=at(5,'llena'), disminuye=at(5,'disminuye'),
 semana=at(6,'semana'), cerebro=at(6,'cerebro'), lento=at(6,'lento'), noches=at(7,'noches'),
 peor=at(8,'peor'), notas=at(8,'notas'), volante=at(9,'volante'), cuatro=at(9,'cuatro'), choques=at(9,'choques'),
 mes=at(10,'mes'), enfermas=at(10,'enfermas'), resfriado=at(11,'resfriado'), doble=at(11,'doble'),
 anos=at(12,'años'), diabetes=at(12,'diabetes'), finde=at(13,'fin'), arregla=at(13,'arregla'), reemplaza=at(14,'reemplaza'),
 reto=at(15,'reto'), qa=at(16,'a'), qb=at(16,'b'), guarda=at(17,'guárdalo'), celular=at(17,'celular'),
 manda=at(18,'mándaselo'), trasnocha=at(18,'trasnocha'), domingo=at(19,'domingo'), venezuela=at(19,'venezuela'),
 end=round(d['segments'][-1]['end']+1.7,2))
json.dump({"S":S,"T":T,"twist_scene":7},open('timing.json','w'),indent=1)
print([round(s,2) for s in S]); print(T['end'])
