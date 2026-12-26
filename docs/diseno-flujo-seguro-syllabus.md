# Revisión de `migrar_sylabus.py` y diseño del flujo seguro

**Estado:** auditoría estática y propuesta; no se ejecutó el script ni se conectó a MongoDB.  
**Archivo revisado:** `migrar_sylabus.py` en `main`.  
**SHA revisado:** `cbd4c31d93a15c5dfcb0b891a7d15c8bf3db255`.

## Hallazgos que deben corregirse antes de usarlo para migraciones reales

| Área | Comportamiento observado | Riesgo | Requisito |
|---|---|---|---|
| Fidelidad académica | El prompt permite crear módulos cuando el syllabus no los detalla. | Contenido pedagógico inventado. | Extraer solo lo documentado; usar `null`/vacío y marcar faltantes. |
| Precio | `DEFAULT_PRICE = 1600` y los defaults rellenan precio ausente. | La IA decide un dato comercial y puede publicar un precio falso. | Precio siempre pendiente si no existe aprobación humana; nunca inferirlo del syllabus. |
| Publicación | `publicable` puede tomar `true` por defecto. | Un curso nuevo podría quedar marcado como publicable sin revisión. | Todo curso nuevo inicia como borrador/no publicable hasta aprobación explícita. |
| Audiencia | Puede inferirse audiencia desde edad y caer en `kids` como respaldo. | Clasificación incorrecta, especialmente rangos mixtos. | Audiencia sin evidencia queda como pendiente; no usar audiencia por defecto. |
| Sobrescritura | Al cambiar syllabus/prompt, campos de IA se incluyen en el `$set` del documento existente. | Se pueden perder correcciones humanas, como la duración aprobada de Creadores Digitales Integrales. | Separar campos extraídos, campos curados y overrides humanos; nunca sobrescribir overrides. |
| Validación temporal | No hay conciliación robusta entre horas, sesiones, semanas, módulos y lecciones. | Fichas contradictorias. | Validaciones cruzadas y advertencias; no “arreglar” datos inventando equivalencias. |
| Aprobación | `--dry-run` existe, pero es optativo y no constituye una aprobación editorial. | Escritura directa sin revisión académica/comercial. | Flujo por defecto de vista previa y aprobación; persistencia deshabilitada hasta confirmación. |
| Tamaño de syllabus | `PROMPT_CHAR_LIMIT = 12_000` trunca texto. | Se puede omitir contenido sin que el usuario lo advierta. | Detectar truncamiento, reportarlo y bloquear extracción incompleta o dividir por secciones. |
| PDF escaneado | `pypdf` extrae texto normal; no hay OCR. | PDF escaneado puede generar extracción vacía/incompleta. | Detectar baja extracción y solicitar OCR o revisión manual; nunca completar con imaginación. |
| Unicidad | El índice único de slug puede fallar y el proceso continúa; existen slugs duplicados en el catálogo. | Upsert/PATCH ambiguo o curso equivocado. | Validar unicidad antes de procesar; bloquear duplicados y exigir identidad estable. |
| Renombrado e imágenes | El slug deriva del nombre del archivo; se advierte del nombre de imagen, pero no se verifica/migra R2. | Romper imágenes o referencias existentes. | Slug, identidad del curso e imagen deben gestionarse separadamente; preservar `imgKey`/R2. |
| Cache y fuerza | La documentación de `--force` puede sugerir reprocesar, aunque el cache se puede reutilizar; `--no-cache` fuerza nueva llamada. | Resultado inesperado o gasto de tokens. | Comportamiento explícito, visible y probado; mostrar modelo, hash y estado de cache. |
| Consistencia de colecciones | Curso y conocimiento se escriben por separado. | Fallo parcial y registros desincronizados. | Preparar ambos documentos, validar antes de escribir y usar transacción cuando la infraestructura lo soporte; si no, estado/reintento idempotente. |
| Contrato de salida | La normalización permite valores faltantes y defaults de estructura. | JSON formalmente válido pero ficha incompleta o engañosa. | Schema estricto, campos obligatorios por etapa y errores explícitos. |
| Idempotencia | Si se omite un archivo por hash, no se reconcilian necesariamente todos los artefactos relacionados. | Conocimiento o datos derivados pueden quedar faltantes. | Verificar estado de cada artefacto y reportar divergencias incluso en skips. |

## Arquitectura objetivo: tres fichas, una fuente pedagógica

### 1. Ficha académica (fuente de verdad: syllabus + aprobación académica)
- Objetivos y resultados de aprendizaje.
- Público recomendado/edad solo cuando esté respaldado.
- Módulos, temas y lecciones documentados.
- Número de sesiones, duración por sesión y horas totales, distinguidos.
- Modalidad, requisitos y evaluación, si aparecen en la fuente.
- Campos faltantes marcados como **pendientes**, nunca completados por invención.

### 2. Ficha comercial (decisión humana)
- Tipo de oferta: recurrente, taller, programa corporativo u otra.
- Audiencia principal y secundaria.
- Beneficios, modalidad comercial y propuesta de valor.
- Precio y periodicidad.
- Estado comercial y autorización de publicación.
- Nunca se determina automáticamente desde el precio o el número de páginas/sesiones.

### 3. Ficha digital (proyección para web/API/chatbot/SEO)
- Slug e identificador estable y único.
- Nombre, descripción aprobada, metadatos SEO.
- Claves de imagen R2 preservadas y verificadas.
- Relaciones con las fichas académica y comercial.
- Versionado y trazabilidad de la fuente y de cada aprobación.

## Flujo recomendado

1. **Ingesta:** identificar archivo, tipo, nombre, hash, tamaño y fecha; detectar duplicados.
2. **Extracción:** PDF/DOCX/TXT/MD; medir calidad y advertir sobre OCR/truncamiento.
3. **Interpretación IA:** proponer únicamente datos explícitos en el documento; conservar citas o fragmentos de origen por campo cuando sea posible.
4. **Validación automática:** schema, campos faltantes, coherencia de horas/sesiones/módulos, edades/audiencias, slug único y referencias de imagen.
5. **Revisión académica:** aprobar contenido y duración; registrar correcciones humanas.
6. **Revisión comercial:** definir audiencia, tipo de oferta, precio y condiciones por separado.
7. **Vista previa:** comparar valores existentes vs. propuestos; mostrar qué se crea, cambia, conserva o queda pendiente.
8. **Aprobación explícita:** aprobación por curso y por conjunto de cambios.
9. **Persistencia controlada:** solo después de aprobar; snapshot previo, operación idempotente y log de cambios.
10. **Verificación:** leer de vuelta, validar API y comprobar que no se rompieron imágenes ni consumidores.

## Reglas de preservación obligatorias

- Un override humano aprobado siempre tiene prioridad sobre cualquier salida de IA o syllabus posterior.
- El caso **Creadores Digitales Integrales** debe preservar las **32 sesiones** y su condición de **recurrente candidato**.
- Gobernanza IA de 60 minutos y programa de 12 semanas deben ser identidades diferentes.
- ReStart se conserva como familia de cuatro rutas: secundaria/preparatoria × adolescentes/adultos; los dos documentos actuales son antecedentes sin editar.
- El syllabus no establece precio, estado de publicación ni estrategia SEO.
- No se escribe en MongoDB durante extracción, análisis o vista previa.
- No se alteran nombres ni claves de imágenes R2 como efecto colateral de cambiar slugs.

## Alcance de esta fase

Esta auditoría documenta requisitos y riesgos. No cambia el script, no ejecuta migraciones, no crea ni actualiza documentos en MongoDB y no despliega servicios. La implementación técnica se realizará en una fase posterior, con pruebas y revisión en PR separado. En la versión actual del migrador, el modo predeterminado ya es preview sin Mongo; cualquier acceso a Mongo requiere `--apply-mongo` explícito. Esta bandera es una barrera técnica, no sustituye la aprobación humana del contenido.
