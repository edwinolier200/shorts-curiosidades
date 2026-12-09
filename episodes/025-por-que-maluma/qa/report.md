# QA · 025-por-que-maluma · 2026-12-09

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
- ❌ Pronunciación: ninguna palabra del guion mal dicha o cortada (revisar: guinness, marlli)
- ✅ Final completo: la voz termina entre 0,8 y 2,5 s antes del final
- ✅ Cierre audible: el último segundo no es silencio (remate musical)

```
{
 "slug": "025-por-que-maluma",
 "date": "2026-12-09",
 "duration": 45.9,
 "mean_light": 50.0,
 "worst_blown_pct": 6.1,
 "worst_crushed_pct": 12.8,
 "visual_changes_per_10s": 19.2,
 "longest_still_s": 1.5,
 "lufs": -14.0,
 "true_peak_dbfs": -1.3,
 "voice_match": 0.982,
 "misheard_words": [
  "guinness",
  "marlli"
 ],
 "voice_end_s": 44.08,
 "tail_mean_db": -32.4,
 "passed": 11,
 "total": 12
}
```

![hoja de contacto](sheet.png)