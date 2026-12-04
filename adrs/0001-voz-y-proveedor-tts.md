# ADR 0001: Voz y proveedor de síntesis

- Fecha: 2026-12-04
- Estado: aceptada

## Contexto

El requisito que decide el proyecto es la voz: femenina, natural, en español rioplatense. Si la voz no convence, el proyecto no existe.

## Decisión

Voz **Kore** del modelo `gemini-3.8-flash-tts` de Google, con instrucción de estilo rioplatense en las anotaciones de metadata de voz. Acceso directo a la API de Google (no vía OpenRouter, que cobra 5,5% de comisión).

## Alternativas evaluadas

- Otras cinco voces femeninas de Gemini (Leda, Aoede, Callirrhoe, Despina, Achernar): descartadas en escucha comparativa.
- HeyGen `heygen-voice-1-turbo:free` (voz Nadine): costo cero pero algo robótica. Queda como respaldo.
- ElevenLabs: referencia del mercado en acento rioplatense, pero entre 6 y 25 veces más cara. No se llegó a probar porque Kore ya convenció.
- Fish Audio y MiniMax: buen precio y naturalidad reportada, sin verificar por oído. Queda pendiente la comparativa si Kore deja de satisfacer.

## Consecuencias

- Costo por episodio: u$s 0 en nivel gratuito, unos u$s 0,18 en nivel pago.
- Dependencia de la API de Google y de la permanencia del modelo.
