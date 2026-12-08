# QA · 024-por-que-bogota · 2026-12-08

Resultado: **11/12**

- ✅ Duración 30-90 s
- ✅ Luz media 35-150
- ✅ Sin zonas quemadas (<8 % de píxeles a blanco en el peor fotograma)
- ✅ Sin pantallas negras (<70 % de píxeles negros en el peor fotograma)
- ✅ Cambio visual frecuente (≥ 3 por cada 10 s)
- ✅ Ninguna imagen quieta > 3 s
- ✅ Volumen -14 LUFS ±1
- ✅ Pico ≤ -1 dBTP
- ✅ Voz entendible (≥ 0,85 de coincidencia con el guion)
- ❌ Pronunciación: ninguna palabra del guion mal dicha o cortada (revisar: guarda, labranza, zipa)
- ✅ Final completo: la voz termina entre 0,8 y 2,5 s antes del final
- ✅ Cierre audible: el último segundo no es silencio (remate musical)

```
{
 "slug": "024-por-que-bogota",
 "date": "2026-12-08",
 "duration": 43.0,
 "mean_light": 119.7,
 "worst_blown_pct": 2.8,
 "worst_crushed_pct": 0.5,
 "visual_changes_per_10s": 19.1,
 "longest_still_s": 1.5,
 "lufs": -14.1,
 "true_peak_dbfs": -1.2,
 "voice_match": 0.957,
 "misheard_words": [
  "guarda",
  "labranza",
  "zipa"
 ],
 "voice_end_s": 41.26,
 "tail_mean_db": -29.2,
 "passed": 11,
 "total": 12
}
```

![hoja de contacto](sheet.png)