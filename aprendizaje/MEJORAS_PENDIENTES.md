# Mejoras pendientes (la primera que encaje con el tema de hoy se hace hoy)

| prioridad | mejora | cómo medirla | estado |
|---|---|---|---|
| 0 | CALIDAD DE DIBUJO (pedido del usuario 7-dic) · paso 1: engine/style2d.js — una sola luz arriba-izquierda para todo: degradados (lit, radialLit), sombra de contacto, viñeta y grano (grade) | antes/después en la hoja de contacto | hecho 2026-12-07 (Don Tito, pierna; ST.grade en 023). Falta: aplicarlo a athlete2d, organs2d (corazón, hígado, cerebro), top5, timeline2d |
| 0 | CALIDAD · paso 2: kit de ciudades (cities2d.js) para la serie ¿Por qué se llama así?: cielos por hora del día, montañas/cerros en capas con bruma, casas coloniales, río, mar, iglesia y plaza genéricas, parallax al mover la cámara | usado en 024 Bogotá; cada martes y domingo | hecho 2026-12-08 (024): sky, range con bruma y parallax, house/street, church, chapel, skyline, river, bohio, palisade, fields, tree, sign. Falta: mar/playa/puerto (Barranquilla 038, Buenos Aires 045) y nieve/volcán |
| 0 | CALIDAD · paso 3: escenario de artistas (stage2d.js): tarima con luces que barren, público en siluetas, micrófono, disco de oro, titulares de prensa genéricos, celular con comentarios — sin caras ni parecidos | usado en 025/032/035 | pendiente |
| 0 | CALIDAD · paso 4: animación secundaria en todos los personajes: respirar, parpadeo, rebote (squash & stretch) al aparecer, ojos que siguen la acción; transiciones con barrido y desenfoque | hoja de contacto + QA "cambios por 10 s" | pendiente |
| 0 | CALIDAD · paso 5: personajes genéricos mejores (proporciones, manos, ropa con pliegues, 3 expresiones) sobre el esqueleto de athlete2d.floorTest | reutilizados en ciudades y artistas | pendiente |
| 1 | tools/check_script.py: antes de generar la voz, calcula la duración estimada del guion y avisa si pasa de 55 s o si una frase tiene más de 8 palabras (se llama desde build_audio.sh) | duración final 40-55 s en todos los videos de la semana | nuevo 6-dic (estudio semanal: 68-69 s → 311-687 vistas) |
| 1 | Reto A/B en pantalla: componente UI.quiz (dos opciones cortas, "escribe A o B", cuenta atrás de 2 s antes de revelar) + la pregunta en el título | comentarios por video (esta semana: 1 en 4 videos; la marina dio 5) | hecho 2026-12-07 (023); medir sus comentarios en el estudio del 13-dic |
| 1 | Contar cada dato a través de una persona o del espectador (historias al límite / superación) | likes por 1000 vistas (personas: 17-21; lugar técnico: 7,5) | nuevo 29-nov |
| 1 | Primer fotograma con gancho visual + texto grande (los primeros 2 s deciden si se quedan) | % de vistas que siguen viendo (Analytics del usuario) / revisión de la hoja | pendiente |
| 2 | organs2d.js: dibujar cerebro, pulmones, estómago, riñones, ojo e intestinos en estilo infografía | cada video de "cuerpo" usa sus órganos dibujados | pendiente |
| 3 | Onda eléctrica más nítida (banda fina azul) y destellos de "chispa" en el nodo sinusal | revisión de fotogramas | pendiente |
| 4 | Transición "zoom a través del tejido" reutilizable (para entrar a un órgano) | reutilizada en ≥ 2 videos | pendiente |
| 5 | Kit de países/ciudades en 3D: relieve real con elevación (no solo mapa plano) | videos de martes/jueves/sábado | pendiente |
| 6 | Banco de efectos de sonido orgánicos (latido real, respiración, burbujas) | mezcla más rica sin tapar la voz | pendiente |
| 7 | Miniatura A/B: generar 2-3 variantes por video y anotar cuál eligió el usuario | APRENDIZAJES.md | en marcha 24-nov: miniaturas dibujadas en estilo infografía (examples/miniatura_infografia_film.js), 3 variantes A/B/C |
| 9 | Ninguna imagen quieta > 3 s (QA) | tools/qa.py | E02 v4 cumple; E01 no (5 s) |
| 2 | Pasar las demás poses del atleta (flexión, abdominal, sentadilla) al esqueleto con poses clave, para que todas se muevan igual de suave | hoja de contacto de 027 (Murph) | nuevo 3-dic |
| 3 | props2d.js: vaso/frasco con escala de color de la orina (para 026) | usado en 026 | nuevo 3-dic |
| 1 | "Don Tito" con Piper: al inicio de frase suena "Nondito/Lontito". Escribirlo DESPUÉS de una vocal ("como siempre dice Don Tito") y con PIPER_LENGTH 1.0; comprobar con Whisper medium | QA de pronunciación sin ❌ en "tito" | regla nueva 5-dic |
| 2 | Escenas con "fuente" en pantalla: componente único (UI.source(ctx, texto)) en vez de escribir el texto a mano en cada film | menos código repetido; misma posición siempre | nuevo 6-dic |
| 0 | SISTEMA: que la rutina diaria pueda hacer push (añadir edwinolier200/shorts-curiosidades a las fuentes de la rutina) — sin esto las mejoras del motor se pierden | commits diarios en main | hecho 2026-12-02: el vídeo diario se produce en la conversación principal, que sí hace push |
| 0 | Handle: unificar @EdinTops vs @EdinTops16 (marca de agua, descripciones, tarjeta final) | búsqueda del canal en YouTube encuentra el handle que mostramos | hecho 2026-11-30: todo dice @EdinTops16 (ui.js HANDLE, PLAYBOOK, plantillas, tarea diaria) |
| 8 | Acelerar el render | minutos de render en la bitácora | hecho 24-nov: 2D infografía 5 min (3D era 45 min) |
| 1 | athlete2d.js: esqueleto con articulaciones y poses clave (A.floorTest: de pie → sentado en el piso → de pie, apoyos de mano/rodilla, tambaleo) + más volumen (piernas y brazos más gruesos, pierna/brazo de atrás en tono oscuro) | usado en 019; reutilizable para plancha, zancada, burpee | hecho 2026-12-03 |
| 1 | engine/top5.js: kit de la serie de los sábados (insignia Nº con estallido, riel de progreso 5→1 que se llena con los iconos, lista resumen final) + objetos de autocuidado (protector solar sin marca, cama con Z, zapatilla, mancuerna, grupo de amigos, sol) | usado en 021; se reutiliza cada sábado | hecho 2026-12-05 |
| 1 | engine/timeline2d.js: kit de los domingos (camino con hitos DÍA 1 → SEMANA 1 → MES 1 → MESES y punto que avanza, calendario con hoja que pasa, celular genérico con anillo de pasos, contador de pasos antiguo, curva de beneficio que se aplana con zonas) | usado en 022; se reutiliza cada domingo | hecho 2026-12-06 |
| 2 | organs2d: pulmones, estómago, riñones, ojo e intestinos (cerebro y pierna con nervio ya hechos el 7-dic) | cada video de "cuerpo" usa sus órganos dibujados | en marcha |
| 3 | Voz: lista de palabras que Piper dice mal (hormigueo, Don Tito al inicio, empiezas; 8-dic: "Bacatá no" → "Bacatán", "la labranza" → "Alarranza", "cercado" tras dos puntos → "cerca o", "del zipa" → "de El Cipa" con música, "Guarda" → "Guarde": usar "Guárdalo") que tools/tts_piper.py avise ANTES de generar | ningún reintento por pronunciación | nuevo 7-dic |

