# IA SIN HUMO

Las 3 o 4 noticias de inteligencia artificial que realmente importan, en unos 15 minutos y en español rioplatense. Sin hype, sin humo, con contexto.

🎧 **Escuchalo en Spotify:** https://open.spotify.com/show/5KKem9LY9y66OReUcxaLxQ

## Qué es este repositorio

La bitácora organizada del podcast. Acá vive todo lo que define y documenta el producto:

- **`adrs/`**: decisiones de arquitectura y editoriales (formato ADR). Cada decisión importante queda escrita una sola vez y no se reescribe: si cambia, se crea un ADR nuevo que referencia al anterior.
- **`editorial/`**: la línea editorial, el criterio de selección de noticias y el proceso de producción. Es lo primero que se lee antes de producir un episodio.
- **`episodios/`**: cada episodio con su guion completo, metadata y resumen del contenido.
- **`recursos/`**: portada y configuración técnica de la voz.

## Cómo se produce

Los episodios son producidos y publicados por un agente de IA (Donna): selecciona las noticias, escribe el guion, sintetiza la voz con el modelo TTS de Google y publica en Spotify. El detalle completo del pipeline está en [`editorial/proceso-produccion.md`](editorial/proceso-produccion.md).

## Licencia

MIT. El contenido es libre de reutilizar con atribución.
