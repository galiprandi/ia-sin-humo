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
