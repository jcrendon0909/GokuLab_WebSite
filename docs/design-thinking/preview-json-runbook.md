# Generación de fichas JSON de Design Thinking

## Objetivo
Generar cuatro archivos JSON de previsualización a partir de los PDF originales, sin conexión ni escritura en MongoDB y sin publicar cambios en el sitio.

## Ejecución local
Desde la raíz del repositorio, con dependencias instaladas:

```bash
python migrar_sylabus.py --folder sylabus_pdfs --preview-json artifacts/design-thinking
```

El modo `--preview-json`:
- Extrae los PDF y usa la caché local de IA si está disponible.
- Si no hay caché, usa Groq únicamente cuando exista `GROQ_API_KEY_1` o `GROQ_API_KEY`.
- Genera un JSON por archivo en el directorio indicado.
- Nunca llama a `get_collections`, no crea índices, no consulta ni escribe en MongoDB.
- No modifica los PDF ni los DOCX originales.
- Rechaza syllabus demasiado largos; no los trunca.
- Marca cada ficha como `pending_human_review`, mantiene `precio_desde: null` y `publicable: false`.

## Ejecución desde GitHub
1. Abrir la pestaña **Actions** del repositorio.
2. Seleccionar **Generate Design Thinking course previews**.
3. Pulsar **Run workflow** sobre la rama `audit/catalogo-39-cursos-y-reglas`.
4. Dejar `use_groq` activado para generar contenido si no existe caché; desactivarlo para exigir caché existente.
5. Al terminar, descargar el artifact `gokulab-design-thinking-course-previews`.

El workflow usa los cuatro PDF ubicados directamente en `sylabus_pdfs/`. Necesita que el secreto de repositorio `GROQ_API_KEY_1` esté configurado si se activa `use_groq`. El secreto no se imprime ni se incorpora a los artifacts.

## Archivos esperados
- `design-thinking-peques.json`
- `design-thinking-adolecentes.json`
- `design-thinking-adultos.json`
- `design-thinking-empresas.json`

Cada archivo incluye:
- `source`: archivo, hash, longitud del texto, versión del prompt y versión de reglas aprobadas.
- `course`: contenido web, aprendizajes, público, duración, módulos, identidad e imagen por clave.
- `review`: campos faltantes, decisión de precio pendiente, aprobación humana requerida y publicación desactivada.

## Importante
El JSON es una propuesta para revisión. No es todavía un registro del catálogo productivo ni autoriza cambios en MongoDB, API, frontend, chatbot, R2 o publicación.
