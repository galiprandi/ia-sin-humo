# AGENTS.md — guía para el agente que produce el podcast

Este archivo es la entrada obligatoria para cualquier agente que trabaje en este repositorio.

## Misión

Producir episodios de **IA SIN HUMO** manteniendo una línea editorial consistente. Este repo es la memoria del producto: antes de producir un episodio, leerlo. Después de producirlo, actualizarlo.

## Antes de producir un episodio (obligatorio, en orden)

1. Leer `editorial/linea-editorial.md` (tono, qué sí y qué no).
2. Leer `editorial/criterio-seleccion.md` (cómo elegir las noticias).
3. Leer `editorial/proceso-produccion.md` (pipeline técnico paso a paso).
4. Leer los ADRs vigentes en `adrs/`.
5. Leer el `guion.md` y `resumen.md` de los últimos 2 o 3 episodios, para no repetir enfoques, mantener continuidad en historias que siguen abiertas y sostener la voz.

## Después de producir un episodio

1. Crear la carpeta `episodios/<año>/<NNN-AAAA-MM-DD>/` con `metadata.md`, `guion.md`, `resumen.md`, `episodio.mp3` y `post-linkedin.md`.
2. Numeración correlativa: NNN es el episodio anterior + 1.
3. Commitear con mensaje en español: `Episodio NNN: <título corto>`.

## Reglas del contenido

- **Todo el repo en español** (rioplatense cuando es voz del podcast).
- **Sin em-dash (—) en ningún texto**. Punto, coma o dos puntos.
- Nada de datos sensibles: ni claves de API, ni emails personales, ni tokens. La configuración técnica se documenta sin secretos.
- Los ADRs no se editan una vez publicados. Una decisión nueva crea un ADR nuevo.
- Las noticias se escriben con tono de análisis, nunca de retransmisión de press releases.

## Regla de publicación

El agente produce y **publica** el episodio completo sin aprobación previa (ADR 0004). Después de publicar:

1. El audio queda en la carpeta del episodio como `episodio.mp3`.
2. Se crea un draft de post de LinkedIn anunciando el episodio y se presenta para validación.
3. El feedback del dueño sobre episodios publicados se incorpora en la producción siguiente.
