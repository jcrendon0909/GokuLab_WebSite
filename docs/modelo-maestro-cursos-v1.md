# Modelo maestro de cursos GōkuLab — versión 1

**Estado:** propuesta de arquitectura para revisión; no modifica aplicaciones ni datos.  
**Objetivo:** establecer una identidad única por oferta formativa y separar información académica, comercial y digital sin romper los consumidores actuales.

## 1. Principios no negociables

1. Una identidad estable por curso/oferta, independiente del nombre del archivo, slug, nombre comercial o imagen.
2. El syllabus es fuente de evidencia académica, no autoridad para decidir precio, audiencia comercial, publicación o SEO.
3. Los datos desconocidos se representan como pendientes/null, nunca con defaults que aparenten certeza.
4. Las correcciones humanas aprobadas tienen prioridad sobre cualquier extracción posterior de IA.
5. Los consumidores actuales reciben una proyección compatible mientras se migra gradualmente el contrato.
6. No cambiar slugs, URLs, ni claves R2 como efecto secundario de editar nombre, syllabus o audiencia.
7. Publicación es un estado editorial/comercial explícito, no un booleano inferido.

## 2. Entidad canónica

Propuesta de documento lógico por curso:

```json
{
  "schemaVersion": 1,
  "courseId": "uuid-or-stable-id",
  "identity": {
    "slug": "unique-seo-slug",
    "legacySlugs": [],
    "status": "draft"
  },
  "academic": {
    "name": null,
    "shortDescription": null,
    "ageRange": { "min": null, "max": null, "unit": "years" },
    "recommendedAudience": [],
    "level": null,
    "modalities": [],
    "duration": {
      "sessionCount": null,
      "sessionMinutes": null,
      "totalHours": null,
      "weeks": null,
      "displayText": null
    },
    "modules": [],
    "learningObjectives": [],
    "assessment": null,
    "source": {
      "fileName": null,
      "fileHash": null,
      "extractedAt": null,
      "promptVersion": null,
      "model": null
    },
    "review": {
      "status": "pending",
      "reviewedBy": null,
      "reviewedAt": null,
      "notes": []
    }
  },
  "commercial": {
    "offerType": null,
    "primaryAudience": null,
    "targetAudiences": [],
    "price": {
      "amount": null,
      "currency": "MXN",
      "billingPeriod": null,
      "displayText": null,
      "approvalStatus": "pending"
    },
    "availability": "draft",
    "approvedBy": null,
    "approvedAt": null
  },
  "digital": {
    "title": null,
    "description": null,
    "seo": {
      "indexable": false,
      "canonicalPath": null,
      "metaTitle": null,
      "metaDescription": null
    },
    "images": {
      "provider": "cloudflare-r2",
      "key": null,
      "version": null,
      "verifiedAt": null
    },
    "videoUrl": null
  },
  "governance": {
    "humanOverrides": {},
    "createdAt": null,
    "updatedAt": null,
    "changeLog": []
  }
}
```

El ejemplo define estructura y estados, no valores reales de ningún curso. Los campos se completan solo con evidencia o aprobación.

## 3. Catálogos controlados

### Tipo de oferta (`commercial.offerType`)
- `recurring`: precio periódico, normalmente mensual.
- `workshop`: precio por taller o paquete de sesiones.
- `corporate_program`: programa para organización/empresa.
- `academic_pathway`: ruta académica (por ejemplo, ReStart).
- `other`: requiere descripción y revisión.

El precio no determina el tipo de oferta. La regla comercial aprobada para cursos recurrentes es desde **$1,800 MXN al mes**, con una sesión semanal de 90 minutos como referencia; los talleres cortos mantienen precio independiente. No se aplicará esa regla automáticamente a registros sin clasificación aprobada.

### Audiencias (`commercial.targetAudiences`)
Valores permitidos: `kids`, `teens`, `adults`, `company`.  
Puede haber varias audiencias. `primaryAudience` puede ser null mientras no se apruebe. No deducir la audiencia exclusivamente de edad ni asignar `kids` como fallback.

### Estados de revisión y publicación
- Revisión académica: `pending`, `in_review`, `approved`, `changes_requested`.
- Disponibilidad comercial/editorial: `draft`, `ready_for_review`, `approved`, `published`, `archived`.
- `published` requiere aprobación académica, comercial y digital. La compatibilidad temporal con `publicable` se calcula desde el estado aprobado; nunca se usa como fuente de verdad.

## 4. Duración: no mezclar magnitudes

Guardar separadamente:
- número de sesiones;
- minutos por sesión;
- horas totales;
- semanas o meses de calendario;
- texto de presentación aprobado.

No calcular horas si falta la duración de sesión; no convertir lecciones en sesiones; no suponer que semanas equivalen a clases. Las discrepancias generan advertencias para revisión.

## 5. Módulos y lecciones

Cada módulo tendrá identificador estable, título, orden y lecciones. Cada lección podrá incluir título, temas y duración solo si el syllabus lo documenta. Mantener separados:
- `lessonCount`: número de lecciones explícitas;
- `sessionCount`: número de sesiones;
- `totalHours`: carga horaria total.

No generar módulos ficticios para satisfacer un mínimo. Cuando el syllabus no especifique estructura, marcar `academic.review.status = pending` y conservar el extracto como evidencia.

## 6. Identidad, slugs y rutas

- `courseId` es la identidad interna permanente y no cambia.
- `identity.slug` es único y se utiliza para URL pública.
- Renombrar el curso no cambia `courseId`; cambiar slug exige alias/redirect y validación SEO.
- Variantes con duración/formato/alcance distintos son cursos/ofertas distintos cuando se comercializan de forma independiente.
- Bloquear cualquier upsert/PATCH por slug si hay más de una coincidencia.
- Los slugs heredados se conservan para resolver URLs antiguas, no para identificar registros ambiguos.

Aplicación directa a los casos conocidos:
- Gobernanza IA de 60 minutos y programa de 12 semanas: dos identidades distintas.
- ReStart: paraguas de familia y cuatro rutas independientes (Secundaria Adolescentes, Secundaria Adultos, Preparatoria Adolescentes, Preparatoria Adultos). Los dos registros actuales permanecen como antecedentes hasta mapearlos.

## 7. Imágenes y activos

- `digital.images.key` conserva el objeto existente en R2 (por ejemplo, nombre de archivo exacto).
- No reconstruir la clave desde el slug.
- No renombrar ni borrar objetos R2 automáticamente.
- Validar existencia y registrar `verifiedAt`; si no se puede verificar, mantener el valor y mostrar advertencia, no sustituirlo con una imagen genérica silenciosamente.
- `imgKey` e `imagen_key` permanecen como alias de compatibilidad durante transición.

## 8. Contrato de compatibilidad para los consumidores

| Consumidor actual | Hallazgo estático | Contrato objetivo |
|---|---|---|
| Backend `GET /api/cursos` | Lee todos los documentos; rellena audiencia con `kids`; compatibilidad con campos heredados. | Filtrar por estado publicado; mapear el modelo canónico a la respuesta legacy mientras se migra. |
| Frontend `courseService.ts` | Fallback por slug a audiencias y luego `kids`; precio con chequeo truthy; imagen derivada del slug si falta. | Consumir valores explícitos; ausencia permanece pendiente; preservar R2. |
| `CursoDetalle.tsx` | Schema SEO inventa precio 1600 cuando no encuentra precio. | No emitir Offer/price si el precio aprobado no existe; URL canónica desde slug único. |
| `generate-sitemap.js` | Tiene tabla manual de audiencias y fallback a niños; genera URLs para todos los registros. | Incluir solo cursos publicados e indexables, con audiencia/slug aprobados. |
| Cloudflare Function de detalle | Busca por id/slug y utiliza `imgKey`; fallback a imagen principal. | Resolver por slug único/alias; OG y canonical de la ficha digital aprobada. |
| Chatbot backend | Consulta Mongo directamente y no comparte una proyección única; RAG filtra `publicable != false`. | Compartir servicio/consulta de cursos publicados; RAG y catálogo respetan el mismo estado editorial. |
| DebugCursos | Edita algunos campos mediante PATCH por slug. | Administrar campos por dominio y usar `courseId`; mostrar estado y validaciones antes de guardar. |

## 9. API y transición segura

### Fase A — adaptador sin romper el contrato
- Mantener `GET /api/cursos` y sus nombres actuales.
- Añadir un mapper desde el documento canónico hacia el contrato legacy.
- No cambiar rutas ni nombres de campos consumidos por React, sitemap, chatbot o panel.
- Registrar advertencias de registros sin identidad, precio, audiencia o publicación aprobados.

### Fase B — endpoints versionados
- Introducir endpoint nuevo versionado (por ejemplo, `/api/v2/courses`) solo después de definir autenticación, filtros y paginación.
- El endpoint legacy queda como adaptador hasta migrar consumidores y validar paridad.
- Todas las mutaciones administrativas se identifican por `courseId`; el slug solo es ruta/alias.

### Fase C — publicación gobernada
- Una sola función decide elegibilidad de publicación/indexación.
- Catálogo, sitemap, SEO de detalle, chatbot y RAG usan esa regla.
- No publicar por defecto ni interpretar ausencia de `publicable` como true.

## 10. UX/UI para el panel editorial (recomendación)

El panel debe funcionar como una mesa de revisión, no como un formulario largo:
1. **Resumen de estado:** Académico, Comercial y Digital con indicadores separados.
2. **Comparador de cambios:** valor actual vs. propuesta IA vs. corrección humana.
3. **Evidencia:** extracto/página del syllabus que respalda cada campo académico.
4. **Alertas accionables:** duración inconsistente, audiencia pendiente, slug duplicado, imagen no verificada, precio sin aprobación.
5. **Acciones independientes:** aprobar ficha académica, aprobar ficha comercial y publicar.
6. **Vista previa:** tarjeta de catálogo y detalle móvil/escritorio antes de publicar.
7. **Historial y reversión:** quién aprobó qué y cuándo; snapshot previo antes de persistir.

No usar un semáforo único para mezclar aprobación académica y comercial: un curso puede estar académicamente completo y comercialmente pendiente.

## 11. Reglas de aceptación antes de implementar

- [ ] Ningún precio es inferido por IA o default.
- [ ] Ninguna audiencia se rellena con `kids` como fallback.
- [ ] Ningún registro se publica por defecto.
- [ ] Ningún cambio de syllabus sobrescribe `humanOverrides`.
- [ ] Slugs duplicados bloquean actualización y publicación.
- [ ] Sesiones, lecciones, horas y semanas se conservan como magnitudes distintas.
- [ ] Imágenes R2 no cambian al renombrar o editar un curso.
- [ ] El API legacy mantiene forma y comportamiento esperado durante migración.
- [ ] Sitemap, OG, canonical, chatbot y RAG respetan un único estado de publicación.
- [ ] Creadores Digitales Integrales mantiene 32 sesiones y recurrente candidato.
- [ ] ReStart conserva sus cuatro rutas y la acreditación oficial externa.
- [ ] Gobernanza IA 60 minutos y 12 semanas son identidades separadas.

## 12. Alcance de este documento

Es una propuesta de modelo y contrato, basada en revisión estática de los repositorios. No es una migración aplicada. No modifica código, MongoDB, rutas, R2 ni producción. La implementación requiere pruebas unitarias/de integración y PR revisable independiente.


## 13. Hallazgos adicionales confirmados en código (prioridad de implementación)

| Prioridad | Archivo / consumidor | Hallazgo exacto | Corrección prevista |
|---|---|---|---|
| P0 | Backend `chatbot_v2.py`, `GET /api/cursos` | Consulta `find({})` sin filtro de publicación; cuando falta audiencia devuelve `["kids"]`; precio se serializa como texto si no es null. | Aplicar regla central de publicación y dejar audiencia/precio ausentes como pendientes. |
| P0 | `src/Data/courseService.ts` | Si audiencia no existe o está vacía, usa tabla manual y luego `["kids"]`; `precio_desde` usa chequeo truthy, así que cero se interpreta como ausencia; si falta imagen deriva `imgKey` del slug. | Quitar fallbacks semánticos; preservar cero como valor explícito solo si está aprobado; preservar R2 key y reportar faltantes. |
| P0 | `src/app/pages/CursoDetalle.tsx` | Si no encuentra precio en el texto, genera `schema.org Offer` con precio `1600`. | No generar `Offer`/precio hasta tener precio aprobado. |
| P0 | `generate-sitemap.js` | Recorre todo lo devuelto por API; cuando falta audiencia usa tabla manual y termina asignando `ninos`; genera URLs/HTML para cada registro. | Generar solo cursos publicados e indexables con audiencia y slug aprobados. |
| P1 | `chatbot_v2.py`, consultas de intención | Las consultas de cursos, modalidad, edad y duración consultan Mongo directamente con distintas proyecciones; no comparten filtro editorial. | Crear una única función de consulta/proyección que use catálogo elegible y campos canónicos. |
| P1 | RAG `cargar_chunks_conocimiento()` | Filtra `publicable != false`, por lo que documentos sin el campo también entran al índice. | Usar estado explícito `published` y alinear publicación de conocimiento con la ficha de curso. |
| P1 | Cloudflare Function `functions/cursos/[segmento]/[id].js` | Resuelve por id/slug y usa imagen R2; si falta imagen cae a imagen principal. | Resolver con slug único/alias y conservar imagen existente; marcar activo faltante en lugar de reemplazar silenciosamente. |
| P2 | `src/app/pages/DebugCursos.tsx` | El panel permite editar precio, audiencias y campos digitales; PATCH se dirige por slug. | Convertirlo en mesa de revisión con aprobaciones separadas y mutaciones por `courseId`. |

### Criterios de no regresión para el primer cambio de código

1. Respuesta actual de `GET /api/cursos` conserva nombres y tipos de campos para clientes existentes.
2. El filtro de publicación se introduce con modo de auditoría/preview primero; no ocultar cursos hasta tener inventario de producción y aprobación de la regla.
3. No se aplican fallbacks de audiencia ni precio inventado en ningún consumidor.
4. Un precio cero no se convierte automáticamente en “gratis” ni se descarta: su significado se revisa y aprueba.
5. La ausencia de precio elimina el bloque `Offer` del JSON-LD; no se reemplaza por 1600.
6. Las imágenes existentes conservan su clave exacta R2; el nuevo código no recalcula claves a partir del slug.
7. Antes de activar el filtro de publicación, comparar conteos y slugs entre API actual y resultado propuesto en un reporte, sin mutar datos.
8. El chatbot, sitemap, OG y detalle deben consumir la misma decisión de elegibilidad editorial.
