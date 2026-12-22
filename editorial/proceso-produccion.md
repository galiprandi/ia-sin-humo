# Proceso de producción

Pipeline por episodio, validado con el episodio 001.

## 1. Selección de noticias

Buscar las noticias de IA de las últimas 48 a 72 horas en fuentes curadas en español e inglés. Elegir 3 o 4 según `criterio-seleccion.md`.

## 2. Guion

- Español rioplatense, tono según `linea-editorial.md`.
- Largo objetivo: unos 13.800 caracteres, que a 960 caracteres por minuto dan 13 a 15 minutos de audio.
- Estructura según línea editorial. Cierre fijo: "nos vemos en el próximo episodio".
- Revisión antes de sintetizar: cero em-dash, cero lenguaje de marketing, fechas y números escritos en palabras cuando se leen en voz alta.

## 3. Síntesis de voz

- Voz: **Kore**, modelo `gemini-3.8-flash-tts` de Google.
- La instrucción de estilo va en el campo de anotaciones de metadata de voz, nunca dentro del texto (si va en el texto, el modelo la lee en voz alta).
- Estilo: "español rioplatense, acento argentino, tono cálido y conversacional de podcast de noticias, ritmo natural, pausas breves, buena dicción".
- Límite de la API: unos 13.500 caracteres por pedido. Regla: intentar el guion entero en una sola llamada (voz uniforme); si supera el tope o la llamada falla, partir en bloques de unos 12.000 caracteres cortando SIEMPRE en límites de párrafo (u oración si un párrafo solo excede el tope): el corte cae donde el habla haría una pausa natural, nunca a mitad de frase.
- Configuración exacta en `recursos/configuracion-voz.md`.

## 4. Masterización

- Concatenar los bloques con ffmpeg.
- Normalizar a -16 LUFS.
- Exportar MP3 a 96 kbps.

## 5. Publicación

- Se publica en Spotify for Creators con la cuenta del dueño, sin aprobación previa (ver ADR 0004).
- Metadata del episodio: título con las 2 o 3 noticias principales, descripción con el resumen de todas, contenido explícito: No, tipo: Completo, fecha de publicación: Ahora.
- El episodio tarda un rato en indexarse en la búsqueda de Spotify, pero el enlace directo funciona de inmediato.
- Después de publicar se crea el draft del post de LinkedIn para validación.

## 6. Registro

Crear la carpeta del episodio en `episodios/` con guion, metadata y resumen, y commitear. Ver `AGENTS.md`.

## 3b. Verificación del audio (obligatoria desde 2026-12-11)

Incidente ep004: la toma única de ~13.300 caracteres alucinó dos veces seguidas — en una improvisó un cierre de episodio al 25% del audio ("hasta acá llegamos, mañana volvemos") y siguió; en otra repitió la agenda completa en el medio de la primera noticia. El texto del guion estaba bien: la alucinación es del modelo TTS con inputs largos.

Reglas nuevas:

- Sintetizar en bloques por noticia (intro+agenda, una por noticia, cierre), cortando en límites de párrafo. Bloques de 1.000-4.000 caracteres no alucinaron; 13.000 en una llamada sí, dos de dos veces.
- Actualización 2026-12-22 (ep 007, feedback de Germán): cada corte entre bloques puede introducir un cambio de tono de la voz. Probar SIEMPRE la toma única primero (14.300 caracteres salieron bien en ep 007, 81 s) y verificarla con transcripción; si falla, usar la menor cantidad de bloques posible cortando solo en límites de noticia (nunca dentro de una noticia ni a mitad de párrafo).
- Antes de publicar, transcribir el máster completo (media2text, provider gemini) y comparar contra el guion: similarity ratio >= 0.97 y cero bloques insertados. Si falla, re-sintetizar el bloque afectado, no todo.
- Criterio de ruido aceptable en el diff (validado con ep004): números escritos en palabra en el guion vs dígitos en la transcripción ("diecisiete"/"17"), y nombres propios o extranjeros que el transcriptor escribe mal ("duo" por Duet, "misuri" por Missouri). Eso NO es error del audio.
- Lo que sí invalida el máster: cualquier frase que no esté en el guion (cierres improvisados, agenda repetida, saltos de sección), aunque sean pocas palabras. La alucinación de ep004 agregaba contenido coherente y fluido — el oído distraído no lo detecta, el diff sí.
- El mismo diff cubre los joins de bloques: si la concatenación come palabras o duplica audio en un corte, el final de un bloque y el inicio del siguiente no van a aparecer contiguos y completos en la transcripción. No hace falta un chequeo aparte, pero conviene mirar explícitamente las 4 o 5 uniones al revisar el diff.
- Si el ritmo sale más rápido que lo habitual (>10%), corregir con `atempo` en el master, no re-sintetizar.
