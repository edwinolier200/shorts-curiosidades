# QA · 027-rutina-murph · 2026-12-11

Resultado: **10/12**

- ✅ Duración 30-90 s
- ✅ Luz media 35-150
- ❌ Sin zonas quemadas (<8 % de píxeles a blanco en el peor fotograma)
- ✅ Sin pantallas negras (<70 % de píxeles negros en el peor fotograma)
- ✅ Cambio visual frecuente (≥ 3 por cada 10 s)
- ✅ Ninguna imagen quieta > 3 s
- ✅ Volumen -14 LUFS ±1
- ✅ Pico ≤ -1 dBTP
- ✅ Voz entendible (≥ 0,85 de coincidencia con el guion)
- ❌ Pronunciación: ninguna palabra del guion mal dicha o cortada (revisar: coma, dividelo)
- ✅ Final completo: la voz termina entre 0,8 y 2,5 s antes del final
- ✅ Cierre audible: el último segundo no es silencio (remate musical)

```
{
 "slug": "027-rutina-murph",
 "date": "2026-12-11",
 "duration": 54.6,
 "mean_light": 97.2,
 "worst_blown_pct": 14.1,
 "worst_crushed_pct": 0.4,
 "visual_changes_per_10s": 19.6,
 "longest_still_s": 1.0,
 "lufs": -14.0,
 "true_peak_dbfs": -1.3,
 "voice_match": 0.972,
 "misheard_words": [
  "coma",
  "dividelo"
 ],
 "voice_end_s": 52.86,
 "tail_mean_db": -32.9,
 "passed": 10,
 "total": 12
}
```

![hoja de contacto](sheet.png)