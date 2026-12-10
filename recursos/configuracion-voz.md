# Configuración de la voz

## Decisión cerrada

**Kore**, del modelo `gemini-3.8-flash-tts` de Google, con instrucción de estilo rioplatense. Validada por el dueño del podcast el 2026-12-04 como "voz perfecta".

## API

- Endpoint: `https://generativelanguage.googleapis.com/v1beta/interactions`
- Autenticación: header `x-goog-api-key` con una clave de Google AI Studio (la clave vive fuera de este repo, jamás se commitea).

## Cuerpo del pedido (referencia)

```json
{
  "model": "gemini-3.8-flash-tts",
  "input": [{
    "type": "user_input",
    "content": [{
      "type": "text",
      "text": "<texto del episodio>",
      "annotations": [{
        "type": "speech_metadata",
        "style": "español rioplatense, acento argentino, tono cálido y conversacional de podcast de noticias, ritmo natural, pausas breves, buena dicción"
      }]
    }]
  }],
  "response_format": { "type": "audio" },
  "generation_config": { "speech_config": [{ "voice": "Kore" }] }
}
```

La respuesta trae el audio en base64 en `steps[0].content[0].data`, mime `audio/wav`.

## Reglas operativas verificadas

- La instrucción de estilo va en `annotations`. En el texto se lee en voz alta.
- `language_code` no se acepta en este endpoint (error 400). El acento se pide solo por la anotación.
- Tope verificado: unos 13.500 caracteres por pedido (ep003 salió en una sola llamada, 114 s). Si el guion excede, bloques de unos 12.000 cortados en límites de párrafo.
- Medición propia: 25 tokens de audio por segundo de audio.

## Costo

- Con nivel gratuito del proyecto en Google AI Studio: u$s 0 por episodio.
- En nivel pago (precios hasta el 31/12/2026): unos u$s 0,18 por episodio de 13 minutos.

## Alternativa de respaldo

Nadine, de `heygen/heygen-voice-1-turbo:free` vía OpenRouter. Costo cero pero calidad inferior (algo robótica, sin control de acento). Solo si la voz principal deja de estar disponible.
