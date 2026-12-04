# ADR 0004: Publicación automática sin aprobación previa

- Fecha: 2026-12-04
- Estado: aceptada

## Contexto

La producción está delegada en un agente de IA de punta a punta (noticias, guion, audio). Se evaluó si la publicación en Spotify requería aprobación humana episodio por episodio.

## Decisión

El agente produce **y publica** el episodio completo sin aprobación previa. El dueño escucha el episodio ya publicado y da feedback, que se incorpora en los episodios siguientes.

## Consecuencias

- El feedback es posterior y correctivo, no previo y habilitante.
- Los ajustes de calidad se hacen por iteración, no por revisión previa.
- Si un episodio publicado tiene un problema grave, el mecanismo correcto es la corrección pública en el episodio siguiente, no la edición silenciosa.
