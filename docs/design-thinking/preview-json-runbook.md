# Generación de fichas JSON de Design Thinking

## Objetivo
Generar cuatro archivos JSON de previsualización a partir del documento de consolidación editorial de los syllabus originales. Este flujo no usa Groq ni MongoDB.

## Ejecución local
Desde la raíz del repositorio:

```bash
python scripts/build_design_thinking_previews.py \
  --source docs/design-thinking/20-sesiones-consolidadas-borrador.md \
  --output artifacts/design-thinking
```

El generador:
- Lee los titulares, subtítulos, descripciones y aprendizajes del borrador consolidado.
- Extrae las 20 sesiones y sus entregables de cada tabla.
- Construye módulos agrupados por fase.
- Aplica las duraciones y audiencias aprobadas.
- Genera un JSON por programa.
- No necesita claves API, no llama a servicios externos y no conecta a MongoDB.

## Ejecución desde GitHub
1. Abrir la pestaña **Actions** del repositorio.
2. Seleccionar **Generate Design Thinking course previews**.
3. Pulsar **Run workflow** sobre la rama `audit/catalogo-39-cursos-y-reglas` (cuando el workflow esté disponible en la rama por defecto o se active por su trigger de rama).
4. Al terminar, descargar el artifact `gokulab-design-thinking-course-previews`.

## Archivos esperados
- `design-thinking-peques.json`
- `design-thinking-adolecentes.json`
- `design-thinking-adultos.json`
- `design-thinking-empresas.json`

Cada archivo incluye:
- `source`: documento editorial fuente y generador utilizado.
- `course`: contenido web, aprendizajes, público, duración, módulos, herramientas y plan de 20 sesiones.
- `review`: pendientes humanos y publicación desactivada.

## Estado y límites
Los JSON son borradores de revisión, no registros del catálogo productivo.
- Precio: `null`.
- Publicación: `false`.
- El plan de sesiones se marca `editorial_draft_review_required`.
- No se modifican syllabus PDF/DOCX, catálogo principal, MongoDB, API, frontend, chatbot ni R2.
- La duración y audiencia siguen las decisiones humanas aprobadas; el contenido sesión por sesión requiere revisión editorial antes de publicarse.
