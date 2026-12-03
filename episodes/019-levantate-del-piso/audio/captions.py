import json,re
d=json.load(open('vo.json'))
REP=[("diez puntos:","10 puntos:"),("cinco al bajar","5 al bajar"),("cinco al subir.","5 al subir."),("ocho a diez","8 a 10"),("de ocho,","de 8,"),("cuatro mil","4.000"),("cuarenta y seis","46"),("setenta y cinco","75"),("Doce años","12 años"),("de cinco","de 5"),("casi cuatro veces","casi 4 veces"),("sacaron diez.","sacaron 10.")]
KEY={"piso","manos?","Pruébalo","prueba","fuerza","equilibrio.","10","puntos:","bajar","subir.","Cruza","pies,","sentarte","pie.","mano","rodilla,","punto.","medio","8","10","bien.","entrenar.","Brasil,","4.000","prueba.","12","5","4","morir","solo,","lejos.","entrenar.","Sentadillas","rodillas","cadera,","médico.","sí","no?","comentarios","guarda","papá,","roble.","próxima","orina.","agua"}
out=[]
for s in d['segments']:
    toks=[(w['w'],w['t']) for w in s['words']]
    # merge replacements
    merged=[]; i=0
    while i<len(toks):
        hit=False
        for a,b in REP:
            n=len(a.split())
            if " ".join(x[0] for x in toks[i:i+n])==a:
                bt=b.split(' '); 
                for j,x in enumerate(bt): merged.append((x,toks[i][1] if j==0 else toks[min(i+n-1,i+j)][1]))
                i+=n; hit=True; break
        if not hit: merged.append(toks[i]); i+=1
    # chunk: <=3 words, <=16 chars, break after punctuation
    ch=[]; cur=[]
    for w,tt in merged:
        if cur and (len(cur)>=3 or len(" ".join(x[0] for x in cur+[(w,0)]))>17): ch.append(cur); cur=[]
        cur.append((w,tt))
        if re.search(r'[.,:?…]$',w): ch.append(cur); cur=[]
    if cur: ch.append(cur)
    for c in ch:
        out.append({"t":c[0][1],"seg":s['i'],"words":[{"w":w.upper(),"o":w.replace("\u00a0"," "),"t":tt,"k":w in KEY} for w,tt in c]})
for i,c in enumerate(out):
    nxt=out[i+1]["t"] if i+1<len(out) else d["duration"]
    seg_end=[s['end'] for s in d['segments'] if s['i']==c['seg']][0]
    c["end"]=round(min(nxt, seg_end+0.25 if (i+1==len(out) or out[i+1]['seg']!=c['seg']) else nxt),3)
json.dump({"segments":[{k:s[k] for k in ('i','start','end')} for s in d['segments']],"captions":out},open('captions.json','w'),ensure_ascii=False,indent=0)
for c in out: print(f"{c['t']:6.2f}-{c['end']:6.2f}", " ".join(w['w'] for w in c['words']))
