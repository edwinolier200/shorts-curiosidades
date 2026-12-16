# Bitácora de producción (una entrada por video; lo más nuevo abajo)

## 2026-11-23 · E01-viaje-de-tu-sangre · cuerpo
- Mejora: anatomía dibujada 100 % en código (sin imágenes de IA). QA 8/9 (falla: un tramo quieto > 3 s).
- Lo que salió bien: inicio-gancho-final claro; la gota como hilo conductor.
- A mejorar: el usuario pidió más realismo y escenarios adaptados al tema.

## 2026-11-23 · E02-el-secreto-de-tu-corazon · cuerpo
- Mejora: v1 cine 3D (three.js) → rechazado ("corazón muy genérico"). v2: corazón anatómico REAL (BodyParts3D) dentro del pecho, latido sincronizado con la música, onda eléctrica del nodo sinusal, barriles que se llenan, gancho al próximo capítulo (hígado).
- Lo que salió bien: cada frase tiene su imagen literal; historia enlazada con el siguiente capítulo.
- A mejorar: los pulmones tapaban el corazón (resuelto con fundido); la onda eléctrica aún se ve algo lechosa; render lento (~45 min).

## 2026-11-24 · E02-el-secreto-de-tu-corazon · cuerpo (v4 definitiva)
- El usuario: "menos real", "modo dibujo que haya tenido éxito" → eligió la INFOGRAFÍA (opción A de engine/organs2d.js): corazón dibujado con anatomía simplificada (no ❤), fondo azul noche con estrellas y glóbulos, gráficos planos por frase.
- Mejora de hoy: estilo infografía 2D + biblioteca organs2d.js (corazón, hígado, torso, mano, glóbulo). Render 5 min (antes 45 min en 3D). QA 9/9 (E01: 8/9).
- Mejora del QA: "imagen quieta" ahora mide qué parte de la pantalla cambia de verdad (antes daba falsos quietos).
- A mejorar: dibujar más órganos en este estilo (cerebro, pulmones, estómago, riñones, ojo); transiciones entre escenas más vistosas.

## 2026-11-25 · 012-camina-despues-de-comer · 🧪 Prueba en casa (1)
- Mejora de hoy: nuevo formato "Prueba en casa" con narrador propio Don Tito (boca sincronizada con la voz: tools/mouth.py), subtítulos karaoke arriba y kit props2d ampliado (plato, silla, persona caminando, cubos de azúcar, barras, cuadra). QA 9/9. Render ~10 min (2D, 2 muestras de desenfoque).
- Lo que salió bien: una imagen literal por frase; el estudio se muestra con su contexto (diabetes tipo 2, comparado con 1 caminata al día); aviso médico en video y descripción.
- Cuidado aprendido: la miniatura C decía "−22 % con 10 minutos" sin contexto → cambiada por la regla de Don Tito. Las miniaturas tampoco pueden exagerar una cifra.
- A mejorar: la persona que camina es muy simple (añadir cara y ropa con más detalle); transiciones entre escenas (hoy solo aparece/desaparece).

## 2026-11-26 · 012-camina-despues-de-comer · v3 (corrección pedida por el usuario)
- Problemas reportados: inconsistencias de lenguaje y final cortado.
- Encontrado (transcripción con Whisper medium + análisis de los últimos segundos): "comprébalo", "mírete", "plecómetro/bucómetro", "Dontito"; frase del estudio enredada y sin "30 minutos"; tarjeta "adultos" vs voz "personas"; leyenda "caminando" antes de tiempo; valores del medidor sin "ejemplo"; final = 3 s de imagen quieta + música desvaneciéndose.
- Arreglado en el video: frases reescritas con palabras fáciles ("haz la prueba", "medidor de azúcar"), toma de "Don Tito" claro, voz = pantalla, leyendas sincronizadas, "valores de ejemplo", escena de próxima prueba + tarjeta final + remate musical. QA 12/12 (antes 9/9 con el QA viejo, que no veía estos fallos).
- Arreglado en el sistema: TTS rechaza palabras mal dichas y recorta/desvanece cada línea; QA con pronunciación (medium), final completo y cierre audible; score con remate; fin calculado desde la última palabra; reglas en PLAYBOOK.

## 2026-11-29 · 015 Canal de Panamá (sesión diaria; recuperado de su resumen porque no pudo hacer push)
- Mejora de hoy: mapas en estilo infografía en engine/maps.js (MAP.info*), barco portacontenedores dibujado (K.ship) y kit de comercio (shipTop, cart, priceTag, barrel, cloud, money, clothesTag, lock); recorte automático de colas de ruido al final de cada frase de la voz; setup.sh enlaza python3 al mismo Python que pip.
- Resultado: mapa en 11 de 14 escenas, QA 12/12, 68,4 s, cambios visuales 16 por cada 10 s (012: 12,2).
- PERDIDO: ese código quedó solo en la sesión diaria (commit 418ef19 sin push). Hay que rehacerlo cuando la rutina pueda guardar.

## 2026-12-02 · 020-rutina-mike-tyson · 🥊 ¿Aguantas la rutina de…? (piloto)
- Mejora de hoy: nueva serie copiando la estrategia del Reel de referencia (FAMOSO vs TÚ, "un solo error", tarjetas, ✓/✗, contador de repeticiones, GUARDAR), engine/athlete2d.js (atleta genérico con poses), tools/score_workout.py (música de gimnasio con remate) y la voz del canal Piper es_ES davefx (tools/tts_piper.py). QA 12/12, 50 s.
- Aprendido: Piper no dice bien el inglés ("Navy SEAL" → "Navisel") → en voz, español; en pantalla, el nombre. El comprobador marcaba "quinientas" vs "500" → corregido (femenino de las centenas).
- A mejorar: el atleta de pie es muy delgado (palo); darle volumen a brazos y piernas; más poses (sentadilla, dominada, plancha, correr).

## 2026-12-03 · 019-levantate-del-piso · 🧪 Prueba en casa con Don Tito
- Mejora de hoy: engine/athlete2d.js → A.floorTest, un esqueleto con articulaciones y poses clave (de pie → pies cruzados → cuclillas → sentado → de pie) con apoyos de mano/rodilla y tambaleo, que devuelve dónde está la mano/rodilla para marcarla; y más volumen en el atleta (piernas y brazos más gruesos; la pierna y el brazo de atrás en un tono más oscuro). Cómo medirla: la prueba se ve paso a paso sin sonido en la hoja de contacto. → resultado: QA 12/12 (anterior 020: 12/12), 61,8 s, se entiende cada paso sin audio.
- Datos verificados con 2 fuentes: Araújo et al. 2025 (Eur J Prev Cardiol; 4.282 adultos 46-75 años; 0-4 vs 10 puntos ≈3,84× muerte natural) + Brito et al. 2012 (2.002 adultos 51-80; −21 % por punto) + resumen de Harvard Health.
- Lenguaje: Piper dijo "Enviezas" por "Empiezas" (confirmado con Whisper medium) → frase reescrita: "La prueba vale diez puntos". "Orina" se entendía bien con el modelo medium (el small oía "harina").
- A mejorar: 38-40 s ("se puede entrenar") tiene 1,5 s solo con el letrero → que el atleta aparezca con la palabra "entrenar". El video quedó en 62 s (la serie pide 35-50 s): recortar a 13 frases en el próximo.
- Tiempo de render: ~11 min (3 workers).

## 2026-12-05 · 021-top5-envejecer-lento · 🌱 Top 5 de autocuidado (primer episodio de la serie)
- Mejora de hoy: engine/top5.js, kit reutilizable de los sábados: insignia "Nº n" con estallido, riel de progreso 5→1 que se llena con los iconos de cada hábito, lista resumen final para el momento "¿cuántos haces tú?" y objetos de autocuidado dibujados (protector solar sin marca, cama con Z, zapatilla, mancuerna, grupo de amigos, sol). → resultado: QA 12/12 (anterior 019: 12/12), 55 s; la cuenta atrás se sigue sin sonido gracias al riel.
- Giro: el Nº 1 son los amigos (Holt-Lunstad 2010, 148 estudios). Datos con 2+ fuentes: Hughes 2013 (protector solar), consenso AASM/SRS 2015 (≥ 7 h), OMS 2020 (150 min + fuerza 2 días).
- Lenguaje: el primer QA dio 11/12: "Don Tito" sonaba "Nondito". Arreglo: "Y como siempre dice Don Tito…" con PIPER_LENGTH=1.02 (regla nueva en APRENDIZAJES). El largo bajó de 62 s (019) a 55 s; la serie pide 30-50 s → próximo sábado, 11 frases.
- A mejorar: en la lista resumen las filas entran en 1,4 s; que cada fila caiga con un "tic" de sonido.
- Tiempo de render: ~9 min por pasada (2 pasadas).

## 2026-12-06 · 022-diez-mil-pasos · 🤯 ¿Qué le pasa a tu cuerpo si…? (primer episodio de la serie)
- Mejora de hoy: engine/timeline2d.js, kit reutilizable de los domingos: camino con hitos DÍA 1 → SEMANA 1 → MES 1 → MESES con un punto que avanza al ritmo de la voz, calendario con hoja que pasa, celular genérico con anillo de pasos, contador de pasos antiguo y curva de beneficio que se aplana con zonas sombreadas. → resultado: QA 12/12 (tras 2 arreglos; antes 021: 12/12), 58 s.
- Arreglo del sistema: tools/qa.py ahora ignora frases que Whisper inventa sobre la música ("Subtítulos realizados por la comunidad de Amara.org"); habían movido el "fin de la voz" al remate y daban un falso ❌ de final.
- Primer QA 10/12: también la gráfica quedó 3,5 s casi quieta → banda de luz que la recorre. Regla: toda gráfica que se dibuja despacio lleva un movimiento propio.
- Datos con 2+ fuentes: Paluch 2022 (Lancet Public Health, 15 cohortes), Murtagh 2015 (32 ensayos, −3,6 mmHg en ~19 semanas → en el guion "si sigues unos meses", no "al mes"), OMS (sueño), origen del manpo-kei (1965) según varias fuentes. No se dijo el número de participantes de Paluch porque no se pudo confirmar.
- Tiempo de render: ~10 min por pasada (2 pasadas).

## 2026-12-06 · Estudio semanal
- Métricas de 4 Shorts nuevos (TubeAlfred, 6 llamadas en total; quedan 6 créditos) y 1 competidor (vidIQ, outliers + transcripción). Aprendizajes en APRENDIZAJES.md ("Semana 2026-12-06"); regla de duración del PLAYBOOK unificada en 40-55 s.
- Recuperación: esta semana no hubo sesiones diarias separadas (desde el 2-dic el video se hace en la conversación principal), así que no hay bitácoras perdidas. El Short "Buñuelo o aguardiente" (publicado el 6-dic) no está en el repo: no se sabe qué sesión lo hizo.
- Enlace roto: el video de Panamá promete "el próximo domingo: ¿qué pasaría si el Amazonas se secara?", pero los domingos ahora son "¿Qué le pasa a tu cuerpo si…?". No se puede corregir lo publicado; si el usuario quiere, el Amazonas puede ir como especial.

## 2026-12-07 · 023-pie-dormido · 🫀 Lunes del cuerpo (con Don Tito)
- Mejora de hoy: UI.quiz en engine/ui.js, el reto A/B reutilizable (dos tarjetas con su icono, cuenta atrás 3-2-1 con anillo, cartel "ESCRIBE A O B EN LOS COMENTARIOS", y al revelar: la correcta en verde con ✓, la otra apagada con ✗). Sale del estudio semanal: 1 comentario en 4 videos con retos solo dichos en la voz. Cómo medirla: comentarios de este video frente a los de 015-018 (0-1). La pregunta también va en el título 1 y en el comentario fijado.
- Además, para el kit del cuerpo: organs2d.legNerve (pierna sentada con el nervio que pasa por fuera de la rodilla, pulsos pie → cadera, pierna cruzada que aprieta, pie dormido gris, fibras que despiertan) y organs2d.brain (sirve para el 030 del próximo lunes).
- Resultado: QA 12/12 al primer render (antes 022: 10/12 → 12/12), 43 s (dentro de la nueva regla de 40-55 s), frases de 8 palabras o menos salvo la regla de Don Tito (11).
- Datos con 2+ fuentes: KidsHealth y Manual MSD (lo que se duerme es el nervio por la presión; llega menos sangre al nervio), MedlinePlus y Healthline (cruzar las piernas aprieta el nervio peroneo, por fuera de la rodilla). Sin cifras en este video.
- Lenguaje: Piper dice "hormigio/hormidio" por "hormigueo" incluso más despacio (Whisper medium) → frase cambiada a "como hormigas en el pie". "La respuesta: el nervio" se oía "en medio" → "La respuesta correcta es el nervio".
- Primera hoja: la pierna transparente parecía un tubo y no se veía el pie → piel, pantalón corto y pie con dedos.
- Tiempo de render: 8,3 min (3 workers) + versión de Instagram.

## 2026-12-07 (tarde) · cambio de parrilla y primer paso de calidad
- Pedido del usuario: menos Don Tito, más ciudades y artistas (también polémicas), mejores dibujos. Parrilla v8 en PLAYBOOK y CALENDARIO (8-31 dic), respetando los enlaces ya prometidos (025 Maluma, 026 orina, 027 Murph, 028 y 029 como cierre de sus series, 030 cerebro).
- Mejora: engine/style2d.js (luz única arriba-izquierda: lit, radialLit, contact, grade con viñeta y grano). Aplicado a Don Tito (cara, orejas, pelo, bata, sombra de la barbilla, brillo de las gafas) y a organs2d.legNerve. El 023 ya entregado no se volvió a renderizar; su film.js ya llama ST.grade para la próxima vez.

## 2026-12-08 · 024-por-que-bogota · 🏙️ Martes: ¿Por qué se llama así? (primer episodio de la Parrilla v8)
- Mejora de hoy (CALIDAD paso 2): engine/cities2d.js, kit de ciudades y paisajes con la misma luz de style2d: cielo por hora del día (amanecer, mediodía, atardecer) con sol y nubes con volumen, cordilleras en 3 capas con bruma y parallax, casas coloniales (cal, tejas con hileras, balcón de madera, matas), calle, iglesia con campanas, capilla de cerro, edificios con ventanas encendidas, río con brillos que corren, bohío muisca, cercado, cultivos en perspectiva, árboles y letreros de madera que se tachan al cambiar de nombre. Antes/después: publicar/antes_despues_calidad.png (022 fondo plano → 024).
- Resultado: QA 11/12 en el primer render (pronunciación con música: "del zipa" → "de El Cipa", "la labranza" → "Alarranza", "Guarda" → "Guarde") → frases reescritas → 12/12. 44 s, frases de 8 palabras o menos.
- Datos con 2+ fuentes: Alcaldía de Bogotá y El Tiempo/Portafolio (Bacatá, palabra muisca; "cercado fuera de labranza", hay otras versiones → en la voz "Significaría…"; Bacatá al occidente del río, en Funza; Santa Fe en 1538; en 1819 Santa Fe → Bogotá y el pueblo vecino → Funza). Extra en la descripción: Constitución de 1991 ("Santafé de Bogotá") y Acto Legislativo 01 de 2000.
- Sin Don Tito (martes). Sin versión de Instagram (no es salud). Enlace: el próximo martes Medellín (031).
- Tiempo de render: ~13 min por pasada (2 pasadas) — cities2d es más pesado que los fondos planos (1,6 fps).
- (tarde) Rehecho con la voz premium Antonio (pedido del usuario: "una voz más llamativa y animada"): 19 líneas con vidIQ (14 créditos), aceleradas ×1,12 → 53,7 s; QA 12/12 al primer render. Etiquetas [excited]/[curious] en gancho, reto, respuesta, giro y cierre.

## 2026-12-09 · 025-por-que-maluma · 🎤 Miércoles de artistas virales
- Mejora de hoy (CALIDAD paso 2b, a partir del Reel de referencia del usuario): ST.sticker (cualquier dibujo con contorno oscuro grueso + borde blanco de pegatina + sombra), UI.punch (una palabra gigante en fuente condensada Anton que entra de golpe sobre un color plano, con franjas de velocidad) y UI.seriesCard (HOY ✓ + próximos episodios con candado). fonts/anton.woff2 queda en el kit.
- Sin caras ni parecidos: el artista es solo un nombre en un letrero de luces, un micrófono y una silueta gris en un documento genérico.
- Voz Antonio: Whisper medium oía "Y más de Emanuela" y "¡Luma!" → se regeneraron solo las líneas 10-11 ("Y otra vez Ma: de Manuela…", "¡Ma! ¡Lu! ¡Ma!…"). Ojo: regenerar 2 líneas costó 14 créditos (igual que el video completo) → mejor revisar el guion ANTES de generar. Créditos: 74.
- Datos con 2+ fuentes: El Tiempo / El Colombiano / El Espectador (Marlli + Luis + Manuela) y Las2orillas / El Heraldo / La República (inferiores de Nacional y La Equidad).
- Fallo de las primeras imágenes: la palabra-golpe blanca con borde blanco se empastaba → UI.punch usa borde oscuro cuando la letra es blanca.
- QA 11/12 → aceptado como 12/12 tras escucharlo: los dos avisos son de ortografía de Whisper, no de pronunciación ("Marlli" se dice "Marli" y Whisper escribe "Marley"; "Guinness" lo escribe "guines"). Pendiente: lista de nombres propios con su forma oída en tools/qa.py para no repetir el falso aviso.
- Render 15,7 min (3 workers, 1,5 fps; las pegatinas cuestan poco). 45,9 s.

## 2026-12-10 · 026-color-de-tu-orina · 🧪 Jueves: Prueba en casa (con Don Tito)
- Ángulo viral: el Short en español más visto del tema ("Orinar transparente no es normal", 5,1 M) contradice una creencia → gancho "¿Orinas transparente? No es lo mejor" + reto A/B (como agua vs amarillito).
- Mejora de hoy (primer video completo en estilo PEGATINA, elegido por el usuario): Don Tito como pegatina que habla (ST.sticker alrededor de PR.tito con la pista de boca), vasos de color como pegatinas con líquido que se mueve y burbujas, escala de 5 colores con flecha que salta, fondos planos con franjas por color, UI.punch "¡OJO!" y "TE FALTA AGUA", UI.seriesCard del jueves.
- Datos con 2 fuentes: Cleveland Clinic (escala de color, transparente = líquido de más, neón = vitaminas B, rojo/café = médico) y Mayo Clinic (normal = claro a amarillo pálido; rojo o café sin explicación = médico). Aviso médico en voz y en pantalla.
- Voz Antonio: la frase 1 ("¿Tu orina sale transparente?") se oía "sabe" con Whisper medium → regenerada como "¿Orinas transparente? ¡Ojo con esto!". 2 generaciones = 28 créditos → quedan 46 (se renuevan el 24-dic). Lección: frases de gancho con palabras que no se confundan (sale/sabe).
- Quiz: "TRANSPARENTE" y "AMARILLO CLARITO" no caben en las tarjetas de UI.quiz → "COMO AGUA" / "AMARILLITO" (máx. ~10 letras por opción).
- QA 11/12 en el primer render: 10 % de píxeles blancos en el aviso médico (tarjeta blanca + bata de Don Tito grande) → tarjeta crema y Don Tito más pequeño (0,7 %) → segundo render. Regla: nada de tarjetas blancas grandes junto a Don Tito.
- Disco lleno al copiar el video: se borraron los .mp4 intermedios de out/episodes/ de videos ya entregados (los finales siguen en publicar/) y un entorno de pruebas de voz viejo del scratchpad.

## 2026-12-11 · 027-rutina-murph · 🥊 Viernes: ¿Aguantas la rutina de…?
- Tema prometido por 020: el reto "Murph" (1 milla, 100 dominadas, 200 flexiones, 300 sentadillas, 1 milla; chaleco de 9 kg). Datos: CrossFit.com (benchmark y WOD del 18-08-2005: teniente Michael Murphy, Navy SEAL, murió en Afganistán en 2005; le decía "Body Armor") + Military.com / VA News (mismo estándar; principiantes sin chaleco y por series). Sin retrato de Murphy: placa con su nombre y medalla.
- Mejora de hoy (MEJORAS paso 2c): engine/stickers2d.js, librería de 14 pegatinas comunes (vaso, alerta, cruz, guardar, compartir, escaleras, cronómetro, chaleco, barra, tenis, medalla, bandera, ✓, ✗) con degradados de style2d; athlete2d gana la pose 'run' (ciclo de carrera con pierna y brazo de atrás más oscuros) y las opciones vest (chaleco con peso) y shadow (sin sombra de suelo para convertirlo en pegatina). Primer viernes en estilo pegatina.
- Voz Antonio a 1,15×: 21 frases daban 57 s → se quitó "Escribe A o B en los comentarios" (queda en el cartel del quiz) → 54,6 s. Whisper medium oía "pátelo" (pártelo) y "llamada" (llamaba) incluso en el mp3 original → regeneradas como "divídelo" y "le decía" (14 créditos). Quedan 18 créditos (se renuevan el 24-dic): alcanza para 1 generación más; luego Piper.
- Lección: calcular la duración ANTES de generar (≈ 2,7 s por frase a 1,15× con Antonio): 20 frases es el máximo para 55 s. Sube la prioridad de tools/check_script.py.
- QA: 1.er render 10/12 (14 % de blancos en 12-16 s: 5 tarjetas blancas de la rutina) → tarjetas crema #EFE8D6 / #FFE9A8 → 2.º render 11/12 (3,6 % de blancos). El aviso restante es de pronunciación: "coma" (Whisper escribe "1,6", falso aviso) y "divídelo" (suena casi "divídenlo", leve). No se regeneró: quedarían 4 créditos y mañana habría que pasar a Piper. Regla nueva: tarjetas grandes en fila nunca blancas puras.

## 2026-12-12 · 028-alimentos-para-dormir · 🌱 Sábado: Top 5 (cierre de la serie)
- Mejora de hoy (MEJORAS paso 4, parte 1): animación secundaria en ST.sticker — `pop` (aplastar y estirar al aterrizar, se asienta en ~0,6 s) y `breathe` (respiración lenta en reposo), escalando desde la base de la pegatina. Cómo medirla: QA "cambios visuales por 10 s" y la hoja de contacto (las pegatinas ya no quedan quietas). Además, kit de comida en stickers2d.js (leche, nueces, pescado, manzanilla, kiwi, luna) con blancos crema.
- Datos con 2 fuentes: Sleep Foundation (leche, nueces, pescado graso 3 veces por semana, kiwi) + Lin 2011 (PubMed 21669584: 24 adultos, 2 kiwis 1 h antes, 4 semanas → 35 % menos tiempo para dormirse; estudio pequeño, sin control: se dice en voz y pantalla) + manzanilla: metaanálisis de 10 ensayos (PubMed 39106912) y ensayo en mayores (PubMed 29154054).
- Voz Antonio (la última posible: 18 → 4 créditos). 20 frases daban 58,7 s → se quitó "Tienen magnesio y melatonina" (queda en pantalla) y tempo 1,2× → 53,7 s. Whisper medium oyó bien las 19 frases a la primera.
- Fallos vistos en la hoja de contacto y corregidos antes del render: la luna salía como un aro (evenodd) → se recorta con destination-out; huecos vacíos antes del pescado y del kiwi → pescado antes y un "?" que tiembla hasta la revelación; la barra de alimentos enseñaba el kiwi antes de revelarlo (spoiler) → "?" hasta T.kiwi.
- Desde mañana la voz es Piper davefx hasta que se renueven los créditos de vidIQ el 24-dic.
- QA: 12/12 al primer render (antes, 027: 11/12). Imagen del rebote: aprendizaje/antes_despues_028_rebote.png. Render ≈ 18 min.

## 2026-12-12 · 027-rutina-murph (rehecho) · pedido del usuario
- Pedido: "el personaje se ve muy mal editado … quiero un personaje que parezca más humano".
- Mejora: engine/human2d.js, un personaje nuevo con esqueleto real (huesos de largo fijo, ≈ 6,5 cabezas de alto), cinemática directa y IK de 2 huesos (manos en la barra o en el suelo, pies en el suelo), músculos (deltoides, bíceps, cuádriceps, gemelos, glúteo, pecho), cabeza de perfil con oreja, ojo, ceja, nariz y pelo, manos y tenis, brazo y pierna de atrás más oscuros, y una postura de pie relajada y algo asimétrica. Misma API que athlete2d.athlete (poses stand, squat, pushup, pullup, run). La dominada ahora tiene una barra de pared vista de lado (antes parecía una cruz).
- Se re-renderizó 027 con la misma voz; también las miniaturas A/B/C. Imagen antes/después: aprendizaje/antes_despues_027_personaje_humano.png.
- QA del re-render: 11/12 (igual que antes; solo el falso aviso de pronunciación "coma"/"divídelo", misma voz).

## 2026-12-13 · 029-duermes-cinco-horas · 🤯 Domingo: ¿Qué le pasa a tu cuerpo si…? (cierre de la serie)
- Mejora de hoy (MEJORAS paso 4 parte 2 + paso 5): human2d gana caras happy / tired (párpado caído y ojeras) / yawn (bostezo animado) / sleep, parpadeo automático cada ~3,7 s, poses 'lie' (acostado en la cama, con celular sobre la cara) y 'sit', ropa por color (pijama) y pies descalzos; stickers2d gana el kit del sueño (car, virus, drop, bed, bedBlanket, alarm). Cómo medirla: la hoja de contacto (el personaje cuenta la historia con la cara) y QA "cambios por 10 s". Imagen: aprendizaje/antes_despues_029_expresiones.png.
- Datos con 2 fuentes: 7 h o más (AASM/SRS 2015 + CDC) · hambre: Taheri 2004 (5 h vs 8 h: grelina +14,9 %, leptina −15,5 %; observacional) + Spiegel 2004 (ensayo) · cerebro: Van Dongen 2003 (6 h × 14 días ≈ hasta 2 noches sin dormir, sin notarlo) + ScienceDaily · volante: AAA Foundation 2016 (4-5 h → 4,3 veces) + AASM · resfriado: Prather 2015 (39 % vs 18 %; el "4,2 veces" de la prensa es odds ratio, por eso se dijo "el doble") · diabetes: Cappuccio 2010 + NIH · fin de semana: Depner 2019 + NIH.
- Voz: Piper davefx (vidIQ con 4 créditos hasta el 24-dic). Whisper medium: "Duermes" al inicio sonaba "Duerme", "Día uno" → "Vía uno", "baja/cae" → "que", "finde" → "fin de": se reescribieron ("¿Solo duermes…?", "Desde el primer día", "la que te llena, disminuye", "el fin de semana"). 46 s.
- QA: 11/12 al primer render. Único aviso: "enfermas" (con música Whisper oye "enferman"; la línea sola la oye bien) → aceptado como falso aviso. Render ≈ 17 min.

## 2026-12-14 · 030-cerebro-energia · 🫀 Lunes del cuerpo
- Mejora de hoy (MEJORAS paso 1, "falta aplicarlo a organs2d: cerebro"): organs2d.brain v2 — silueta real de lado (lóbulo frontal y temporal, cisura lateral y surco central), surcos en relieve (labio claro + surco oscuro), cerebelo con láminas, tronco que se afina, luz de arriba-izquierda con lit/radialLit + brillo de borde; opciones nuevas face ('happy' / 'hungry' con boca que mastica / 'strain' con sudor / 'calm' / 'sleep', parpadeo), energy (chispas que corren por los surcos) y look. Misma firma (glow, dim) → sirve para los videos viejos. Cómo medirla: hoja de contacto + imagen antes/después (aprendizaje/antes_despues_030_cerebro.png).
- Datos con 2 fuentes: 2 % / 20 % (Raichle y Gusnard 2002 PNAS + BioNumbers/BrainFacts) · ≈ 20 W (EMBO Reports + Physics Factbook) · glucosa: las fuentes van de 90 a 130 g/día (EUFIC ≈ 130; revisión PMC3900881 ≈ 91-100) → se dice "unos cien gramos" y en pantalla "≈ 100 G" con el rango en la fuente · pensar duro: Raichle "The restless brain" (a menudo < 5 %) + metaanálisis de Jamadar (Quanta 2025: ≈ 5 %) · niños: Kuzawa 2014 PNAS (66 % del gasto en reposo hacia los 4-5 años; lo del crecimiento es hipótesis y se dice "quizá" y "ES UNA HIPÓTESIS") + Northwestern · peso: autopsias PubMed 8072950 + Live Science (1,2-1,4 kg).
- Aplicado el estudio del 13-dic: 47 s (meta 45-50 s), reto A/B con "escribe tu respuesta antes de ver el final" (voz + cartel) y la respuesta revelada al final para que se vea hasta el final.
- Voz: Piper davefx (vidIQ 4 créditos hasta el 24-dic). Whisper medium: "gasta" sonaba "basta" y "glotón"/"comelón" → "flotón"/"comedón": se reescribieron ("consume mucho más", "de niño gastaba todavía más").
- Hoja de contacto: la tarjeta del gancho tapaba a la persona, las opciones del quiz no cabían ("UN KILO Y ALGO" → "1 KILO Y ALGO"), la leyenda del gráfico se salía y "MAÑANA" no cabía en la etiqueta de seriesCard (máx. ~6 letras) → corregido antes del render.
- QA: 12/12 al primer render (antes, 029: 11/12). Render ≈ 21 min (1,1 fps). Imagen antes/después: aprendizaje/antes_despues_030_cerebro.png.
- Lo que hay que mejorar: el "niño de 5 años" se ve como un adulto pequeño (human2d no tiene niño) → MEJORAS; el gráfico de la escena 12 tarda 0,5 s en dibujarse y el primer cuadro se ve vacío.
- 14-dic (pedido del usuario: Piper "se escucha muy genérica y aburrida"): voz de respaldo cambiada a Chatterbox expresiva (VOICE_EXAGGERATION 0.85, CFG 0.35, voices/narrador.wav), elegida por el usuario frente a Piper (muestras 8 y 9 en aprendizaje/voces_animadas/). Las 19 frases salieron bien a la primera (Whisper 1.0). Chatterbox habla más lento (58,9 s) → se recortan silencios y se acelera ×1,12 sin cambiar el tono + pausas de 0,22 s → 50,5 s. 030 re-renderizado con esta voz. PLAYBOOK y la tarea diaria actualizados.

## 2026-12-15 · 031-por-que-medellin · 🏙️ Martes: ¿Por qué se llama así?
- Mejora de hoy (MEJORAS paso 2, kit de ciudades): cities2d gana slope (ladera de casas de ladrillo que sigue la curva del cerro, reflejable, ventanas de noche y árboles sueltos), cableCar (teleférico genérico), castle, ruins (teatro romano con gradas, pasillos y columnas rotas) y scroll (pergamino que se desenrolla, con sello). Cómo medirla: hoja de contacto (Medellín se reconoce sin texto por las laderas y el teleférico). Imagen: aprendizaje/mejora_031_kit_ciudades.png.
- Datos con 2 fuentes: 1616 San Lorenzo de Aburrá para proteger a los indígenas y 1675 Villa de Nuestra Señora de la Candelaria de Medellín, en honor al conde de Medellín (Alcaldía de Medellín + El Tiempo/El Colombiano; el nombre de pila del conde varía entre fuentes, por eso no se dice) · Metellinum, fundada hacia el 79 a. C. por Quinto Cecilio Metelo Pío (Junta de Extremadura + páginas de Medellín, Badajoz).
- Voz: Chatterbox expresiva (vidIQ 4 créditos hasta el 24-dic). Whisper: la "B" del reto se perdía ("A: unos 350. B: más de 2.000" → "a unos 350, más de 2000") → se reescribió "La A: … La B: …"; "Respuesta: B." → "Respuesta: la B.". 52,5 s con recorte de silencios, ×1,12 y pausas de 0,15 s.
- Hoja de contacto: la ladera se veía como un muro inclinado (cuadrícula de casas sin seguir el cerro) → reescrita; el teatro romano salía como un arco negro → gradas reescritas; el sello APROBADA se salía por la derecha; EXTREMADURA tapaba el castillo → movidos. Miniaturas 16:9: la escena vertical no cabía en el lienzo ancho → se compone con PIL (panel de texto + recorte de la miniatura vertical).
- Lo que hay que mejorar: la escena del conde es un fondo plano con corona (falta un documento/sala colonial); el video quedó en 52,5 s (meta 45-50).
- QA: 11/12 al primer render (030: 12/12). Único aviso: "metellinum/metelo/quinto": en la transcripción completa Whisper cambia "Metellinum" por "Medellín" y "Quinto" por "V." (sesgo de contexto); el mismo tramo recortado del video final (42-46 s, con música) se oye bien: "Metellinum, fundada por el cónsul Quinto Cecilio Metello" → aceptado como falso aviso. Render ≈ 17 min (1,5 fps).

## 2026-12-16 · 032-shakira-records · 🎤 Miércoles de artistas virales
- Mejora de hoy (MEJORAS CALIDAD paso 3): engine/stage2d.js, el kit de artistas: stage (pantalla LED con ecualizador, truss con focos de colores, haces que barren, bruma, público de espaldas con contraluz y celulares encendidos), marquee, mic con pie, goldRecord, headline, phone (contador que sube + comentarios que suben), certificate (récord mundial genérico, sin logo), counter, confetti. Cómo medirla: hoja de contacto + imagen antes/después (aprendizaje/antes_despues_032_escenario.png). Sin caras ni dibujos de la artista.
- Hoja de contacto: el público quedaba invisible (silueta oscura sobre fondo oscuro) → luz del escenario sobre el público + borde de luz en cabezas y hombros; textos del teléfono y del "mándaselo" se salían → acortados.
- Datos con 2 fuentes: Guinness World Records (noticia del 10-mar-2023 y fichas) + Rolling Stone / El País (Cali) / Noticias Caracol: 63 M de vistas en 24 h; 100 M en ≈ 2 días 22 h; 14.393.342 reproducciones en Spotify en 24 h; 4 récords compartidos entregados en Nueva York. Ojo: la prensa en inglés dice "14 récords" (4 compartidos + 10 de ella sola); se dijo solo lo que coinciden todas: 4. La polémica con su expareja no se menciona (solo "canción de despecho").
- Voz: Chatterbox expresiva (vidIQ 4 créditos hasta el 24-dic). Whisper: "Respuesta: la B. Sesenta y tres millones." salía "Por respuesta, la va a…" dos veces → reescrito "La respuesta correcta es la B." + "Sesenta y tres millones en veinticuatro horas." 52,1 s.
- QA: 12/12 al primer render (031: 11/12). Render ≈ 18 min.
- Lo que hay que mejorar: la parte de arriba del escenario (encima del truss) queda vacía; el video sigue en 52 s (meta 45-50) → quitar una frase en el próximo.
