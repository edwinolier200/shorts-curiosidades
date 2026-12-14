# Aprendizajes (lo actualiza el estudio semanal y cada video; reglas que ya probamos)

- El usuario rechaza lo genérico: objetos tipo emoji, fondos que no explican la frase, estilos copiados. Quiere realismo y que la imagen cuente lo que dice la voz. (2026-11-23)
- Cada video debe enlazar con el siguiente capítulo de su serie ("en el próximo capítulo…"), nunca "mañana" si mañana toca otra serie. (2026-11-23)
- Retención: gancho con pregunta/imposible en < 2 s, promesa ("te lo cuento al final"), escalera de datos, giro, gesto físico del espectador, enlace. (PLAYBOOK v4/v6)
- Competencia LatAm (TubeAlfred, nov-2026): identidad/orgullo, mapas, títulos con "tú", 35-57 s los que más pegan.
- Estilo elegido por el usuario para la serie del cuerpo: INFOGRAFÍA plana (organs2d.js, opción A). Ni realista ni el símbolo ❤: anatomía simplificada, colores vivos, fondo azul noche. (2026-11-24)

## Referente 2026-11-24: Short de salud práctica (glucómetro y el "TAM"), 38 s, ~84 mil likes, 769 comentarios, ~9,9 mil compartidos
- Lo que más destaca: los COMPARTIDOS (~12 % de los likes). La gente comparte lo que le sirve para sí misma o para un familiar: "¿cuál es el que te agrede A TI?", "para saber cuál es EL TUYO".
- Estructura: pregunta personal (0-4 s) → un sabio/mentor con nombre y frase memorable (sigla "TAM") → "cada cuerpo es distinto" → PRUEBA EN CASA paso a paso con un aparato cotidiano (gotita de sangre, antes de comer, 2 horas después) → regla simple para interpretar (vuelve cerca de 90 = bien; sigue en 160 = mal) → consecuencia (el azúcar que no gastas se guarda como grasa).
- Visual: personaje-narrador caricatura recurrente que da confianza; fondos azul oscuro con textura; UN objeto grande por frase (glucómetro, reloj, platos bajo focos numerados 1-2-3, siluetas con medidor); números que cambian EN la pantalla del aparato; gráfica verde (bien) vs roja (mal); palomita verde de "correcto"; subtítulos arriba tipo karaoke (frase gris, palabra actual blanca y en negrita, clave resaltada).
- Ojo: era "contenido de IA" y repetía ideas de un divulgador sin título médico. Nosotros tomamos el FORMATO, no las afirmaciones: cada dato de salud con 2 fuentes médicas, rangos oficiales y una advertencia ("no reemplaza a tu médico").
- Salud: las cifras de un estudio siempre con su contexto (quién, comparado con qué). Nunca en la miniatura una cifra sin ese contexto. (2026-11-25)
- 2026-11-26 (crítica del usuario al 012): "inconsistencias en el lenguaje" y "al final se cortó". Causas: la voz IA dijo "comprébalo" y "mírete"; frase del estudio enredada y sin "30 minutos"; leyenda "caminando" antes de tiempo; final = 3 s de imagen quieta + música desvaneciéndose. Arreglos de sistema: TTS rechaza palabras mal dichas, QA de pronunciación y de final, música con remate, escena y tarjeta de cierre, fin calculado desde la última palabra.
- 2026-11-27: al usuario le encantó la serie de Don Tito y pidió más ganchos de ese tipo → "Fórmulas de gancho Don Tito" en el PLAYBOOK para todas las series; ganchos del calendario reescritos hasta el 31-dic.
- 2026-11-27: Don Tito presentará también los lunes del cuerpo (pedido del usuario). Él es la cara del canal: mismo diseño siempre.

## Semana 2026-11-29 (estudio semanal; 12 Shorts publicados, datos públicos de TubeAlfred)
1. **Ningún Short ha despegado todavía:** 10 de 12 están entre 907 y 1.564 vistas (los 2 del 19-nov: 95 y 275). Es la franja de prueba inicial del feed. Con 15 suscriptores, la palanca es la RETENCIÓN (que solo se ve en YouTube Studio), no el tema. → pedir la captura de retención al usuario.
2. **Lo que más gusta: historias de personas al límite o que superan un rechazo.** Likes por 1000 vistas: "11 días sin dormir" 21,2 · "382 días sin comer" 19,9 · "Shakira la sacaron del coro" 17,3 (y la más vista: 1.564). Lo que menos: "Ciudad de México se hunde" 7,5 (939 vistas), tema técnico y lejano. → En cada serie, contar el dato a través de UNA persona o de TI (el espectador), no de un lugar o un número.
3. **Los comentarios salen de los retos:** el reto "¿Qué país tiene marina pero no tiene mar?" dio 5 de los 9 comentarios de los 12 videos ("escribe tu respuesta ANTES de que se revele"). Los demás piden "te leo en los comentarios" y dan 0-2. → Cada video lleva una adivinanza con respuesta retrasada o una pregunta de opinión con 2 bandos ("¿Colombia o Perú?"). (A probar: 1 solo dato.)
4. **Duración:** los de 61-72 s (esta semana) no rinden peor que los de 43-51 s; no hay evidencia para cambiarla todavía.
5. **Falta la competencia esta semana:** las búsquedas de TubeAlfred volvieron vacías y el lote de métricas costó 12 créditos (quedan 13). La semana que viene: 1 búsqueda + 1 transcripción, y métricas solo de los videos nuevos.
**Problemas de sistema encontrados:** (a) las sesiones diarias NO pueden guardar en GitHub (el repositorio no está en las fuentes de la rutina): sus mejoras del motor se pierden cada día (ej. 29-nov: mapas en estilo infografía, barco y kit de comercio). (b) El handle real es @EdinTops16, pero la marca de agua y las descripciones dicen @EdinTops.
- 2026-12-05: con la voz Piper, "Don Tito" al empezar la frase o tras "Don Tito siempre dice" rápido sale "Nondito". Escribir "como siempre dice Don Tito" y generar esa línea con PIPER_LENGTH=1.0. El Whisper small del alineado no sirve para juzgar nombres: usar el medium.
- 2026-12-06: una gráfica que se dibuja despacio cuenta como "imagen quieta" para el espectador y para el QA: añadir movimiento propio (banda de luz, punto que recorre la curva).

## Semana 2026-12-13 (estudio semanal; 4 Shorts medidos con TubeAlfred; competencia sin datos)
Medidos: Maluma 1.803 vistas · 11,6 likes/1000 · 46 s (4 días); Orina 1.382 · 9,4 · 49 s (2 días); 10.000 pasos 1.189 · 13,5 · 59 s (6 días); Alimentos 984 · 18,3 · 54 s (menos de 1 día, provisional).
1. **Los artistas siguen ganando en vistas:** Maluma es el más visto de la semana (1.803), como antes Shakira y Bad Bunny (1.229). Mantener miércoles y sábado de artistas, con el nombre del artista al principio del título.
2. **El reto A/B con "escribe tu respuesta ANTES de ver el final" sí da comentarios:** Orina 4 y Maluma 1, frente a 0 en 10.000 pasos y Alimentos (sin ese llamado). La semana pasada fueron 1 comentario en 4 videos. Muestra pequeña, pero va en la dirección esperada. → UI.quiz con esa frase en TODOS los videos (PLAYBOOK).
3. **Los de 46-49 s rinden más por día que los de 54-59 s:** Maluma unas 450 vistas/día y Orina unas 690/día, frente a 10.000 pasos (59 s) unas 200/día. Evidencia débil (temas distintos), pero coincide con la semana pasada. → Apuntar a 45-50 s dentro del rango 40-55 s.
4. **Comida y "lista de alimentos" da muchos likes por vista:** Alimentos 18,3 likes/1000 en su primer día (el máximo de la semana). Provisional: revisar el 20-dic si se mantiene.
5. **Competencia:** esta semana NO se pudo analizar (TubeAlfred en 0 créditos; vidIQ con 4 y cada búsqueda cuesta 5, se renueva el 24-dic). No se inventa nada; queda pendiente para el 20-dic.
Retención: solo hay la del Maluma (61,6 %, captura del usuario). Se pide la captura de "Retención de la audiencia" del último Short.
Aviso: 023, 024 (Bogotá) y 027 (Murph) no aparecen en el canal; si no se subieron, se pueden publicar en días libres.

## Semana 2026-12-06 (estudio semanal; 4 Shorts nuevos medidos con TubeAlfred + 1 competidor con vidIQ)
Medidos: Buñuelo o aguardiente 1.325 vistas · 6,0 likes/1000 · 55 s (subido hoy, cifra provisional); Bad Bunny empacador 1.229 · 11,4 · 54 s; Hígado 687 · 18,9 · 68 s; Canal de Panamá 311 · 38,6 (solo 12 likes, muestra pequeña) · 69 s.
1. **Los videos de 68-69 s se quedaron cortos de vistas:** esta semana los de 54-55 s llegaron a 1.229-1.325 vistas y los de 68-69 s a 311 y 687. En los 16 Shorts del canal, los de más de 65 s promedian unas 984 vistas y los de 55 s o menos unas 1.160 (sin contar los 2 del 19-nov). Evidencia moderada, y va en la misma dirección que los éxitos de la competencia (35-57 s). → **Objetivo 40-55 s; nunca más de 58 s** (PLAYBOOK actualizado).
2. **Los lugares y la economía siguen perdiendo:** Panamá 311 vistas (lo más bajo desde el 19-nov) y antes Ciudad de México 939. Confirma el cambio de parrilla a salud y artistas; esos temas siguen en el banco.
3. **Los retos en la voz no están dando comentarios:** 1 comentario en los 4 videos, aunque los 4 tenían reto ("¿un año o dos meses?", "¿disfraz o mascota?"). El único que dio 5 fue el de la marina, con la pregunta en el título y una respuesta de una sola palabra. → A probar: la pregunta en el TÍTULO y en pantalla, con 2 opciones cortas ("escribe A o B"), y una pausa de 2 s con cuenta atrás antes de revelar.
4. **Competidor "¿Y si te quitaran un órgano?"** (canal de 1.800 suscriptores, 331.000 vistas, 16× su media, 1,5 % de interacción, 41 s): 20 frases de 1-3 s (unas 6 palabras cada una); una escalera ordenada por gravedad (toda la vida → un par de días → unos minutos → unos diez segundos); cada escalón tiene un remate que habla al "tú" ("el otro trabaja por dos, como tú en agosto"); y el cierre es un chiste sobre el espectador ("¿Y sin cerebro? … Tú llevas años probándolo"), que invita a repetir y a mandárselo a alguien. Nuestras frases tienen 12-15 palabras. → **Frases de 8 palabras o menos, escalera de menos a más y un remate corto en cada escalón.**
5. **Las listas de 6-21 s ("16 hábitos que dañan tus órganos ⚠️") rinden 11-31× la media de su canal, pero con solo 0,2-0,6 % de interacción:** dan alcance por repetición, no fidelidad. No las copiamos; es una idea a probar como formato extra (lista de 15 s dibujada).
No se pudo medir la retención (TubeAlfred solo ve datos públicos) → se le pide al usuario la captura de YouTube Studio.
- 2026-12-07 (usuario): "No podemos publicar videos de Don Tito todos los días; el que más vistas tuvo es el de Shakira; seguir con curiosidades de ciudades (por qué se llaman así) y de artistas, aunque sean un poco polémicas; mejorar la calidad de las imágenes y de los dibujos animados". → Parrilla v8 (PLAYBOOK): Don Tito solo los jueves; martes ciudades y domingo países ("¿Por qué se llama así?"); miércoles artistas y sábado polémicas de artistas (solo hechos documentados, los dos lados, sin caras); la calidad del dibujo es la prioridad 0 de MEJORAS (un paso por día).

## Referencia enviada por el usuario (2026-12-08): Reel de un creador de fitness (30 s, dibujo animado)
Datos visibles en la grabación: 4.658 me gusta, 91 comentarios, 2.423 guardados, 488 compartidos → guardados = la mitad de los me gusta (muy alto). Qué hace (para aprender la técnica, nunca copiar sus personajes, textos ni marca):
- **Personajes tipo "sticker":** contorno negro grueso + borde blanco, sombreado plano en 2 tonos, caras muy expresivas (cansado, enfadado, seguro). Se leen en un celular a primera vista.
- **Texto enorme y condensado** (tipo Anton) en amarillo-lima sobre fondo oscuro; a veces una sola palabra a pantalla completa sobre color plano ("CUÁNTO") como golpe.
- **Cortes cada ~1,5-2 s**, cada frase tiene su imagen.
- **Comparación partida en dos** (3 años / físico normal vs 1 año / estético) y tarjetas A / B.
- **Gancho de serie:** "NUEVA SERIE GRATIS · EP. 1 HOY" con los episodios 2-4 con candado → motivo para seguir la cuenta.
- **Voz en primera persona, rápida y con energía** (confirma el cambio a la voz Antonio).
→ Aplicar: kit "sticker" (contorno grueso + borde blanco) para personajes y objetos, palabras-golpe a pantalla completa, tarjeta final de serie con episodios con candado.

## 2026-12-09 · El usuario eligió el estilo PEGATINA
- Comparación "como ahora" vs "pegatina" (aprendizaje/estilo_pegatina.png) → "Dejémoslo así". Desde el 10-dic todos los videos y Reels usan ST.sticker para personajes y objetos (también Don Tito), UI.punch para palabras clave y UI.seriesCard al cierre. Ver PLAYBOOK, "Estilo PEGATINA".

## 2026-12-11 · Miniaturas: el ejercicio tiene que leerse en 1 segundo (pedido del usuario)
- El usuario dijo que en la miniatura del 027 "no se entiende lo que está haciendo el personaje": la dominada vista de lado (brazos arriba con la barra cruzando la cabeza) parece una cruz.
- Regla: en miniaturas usa poses que se reconocen de lado (flexión, sentadilla, carrera), grandes y sin tapar manos ni pies; la dominada solo dentro del video, con la barra y el movimiento. Pon el nombre del ejercicio en una etiqueta al lado.

## 2026-12-12 · Personajes que parezcan humanos
- El usuario rechazó el atleta de "cápsulas" (brazos y piernas como tubos). Para personas usar engine/human2d.js (HU.human), no athlete2d.athlete: proporciones reales, músculos, manos, cara de perfil y miembros de atrás más oscuros.
- Revisar siempre la pose en grande (miniatura) además de en pequeño: las manos planas, la barra y la cara se leen o no se leen a ese tamaño.

- 2026-12-14 (usuario): "Esa voz de estos dos videos se escucha muy genérica y aburrida" (Piper). → Voz de respaldo = Chatterbox expresiva (exaggeration 0,85) con recorte de silencios y ×1,12; Piper solo si Chatterbox falla. Antonio sigue siendo la voz principal cuando hay 15 créditos o más.
