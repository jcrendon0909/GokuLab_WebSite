# Auditoría inicial del catálogo GōkuLab — 39 cursos

**Estado:** documento de trabajo / no autoriza cambios de datos ni publicación.  
**Fuente:** `chatbot_Goku_lab.cursos.json` en `main`.  
**SHA del archivo fuente:** `47881d656c2c89ba9049e2ffa0a6f3861408b46f`.  
**Alcance:** inventario y banderas de revisión; no se modificó el JSON, MongoDB, API ni producción.

## Reglas aprobadas

1. Cursos recurrentes: precio base desde **$1,800 MXN al mes**, con una sesión semanal de 90 minutos como referencia; la duración puede variar por programa.
2. Talleres cortos (2, 4 o 6 sesiones): precio independiente; no subirlos automáticamente al precio mensual.
3. No clasificar un curso únicamente por su precio o por una duración aparente.
4. El syllabus es fuente de verdad pedagógica; precio, audiencia comercial, tipo de oferta y publicación son decisiones separadas.
5. Ningún curso nuevo se publica ni se escribe en MongoDB automáticamente sin revisión y aprobación.
6. Preservar claves y contrato de imágenes R2.

## Resumen del snapshot

- Registros: **39**.
- Distribución de precio actual (no equivale a clasificación comercial): `0`: 1; `1600`: 26; `1800`: 8; `2000`: 3; `2500`: 1.
- Los 39 registros del snapshot aparecen con `publicable: true`; esto no se interpreta como autorización de publicación ni se cambia en esta auditoría.
- Hay una colisión de identidad de slug al normalizar a minúsculas: `taller-gobernanza-IA-ciberseguridad` (60 minutos) y `taller-gobernanza-ia-ciberseguridad` (12 semanas). Aunque difieren en mayúsculas/minúsculas, el frontend normaliza ambos identificadores a minúsculas y puede resolverlos como la misma ruta.
- Se detectaron campos de edad/audiencia que requieren validación humana, además de discrepancias entre duración, sesiones, módulos y lecciones.

## Matriz de los 39 registros

| # | Slug actual | Curso | Precio actual | Duración declarada | Edad declarada | Audiencia principal | Audiencias objetivo | Observación / siguiente revisión |
|---:|---|---|---:|---|---|---|---|---|
| 1 | taller-creatividad | Creadores Digitales Integrales: El Arte Detrás del Código | 0 | 4 sesiones (6 horas) | 6 a 13 años | kids | kids, teens | CORRECCIÓN HUMANA APROBADA: 32 sesiones; recurrente candidato. El dato actual de 4 sesiones/6 h es incorrecto. |
| 2 | taller-prompt-engeneering | Transforma tu Trabajo: Crea Retos Mágicos con IA | 1800 | 6 sesiones (3 horas) | Adultos (18‑45 años) | adults | adults, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. Duración declarada y estructura de módulos/lecciones requieren conciliación. |
| 3 | taller-design-thinking | Design Thinking en el Aula | 1800 | 2 sesiones (4 horas) | 6 a 1 años | adults |  | Revisión pendiente: no inferir tipo comercial solo por precio o duración. Edad y audiencia inconsistentes; validar. |
| 4 | regularizacion-matematicas | MathXplorer Kids | 1600 | 12 meses (1 año) | 5 a 13 años | kids | kids | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 5 | adminitracion-de-proyectos | Administración de Proyectos | 1600 | 5 sesiones (40 horas) | Adultos (18‑45 años) | adults | adults, company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 6 | diseno-videojuegos-unity | Diseño de Videojuegos en Unity | 1600 | 32 lecciones (64 horas) | 12 a 16 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 7 | python-pro | Python Pro: Desarrollo Profesional para Adolescentes | 2500 | 64 lecciones (2 años) | 14 a 17 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 8 | diseno-videojuejos-lua-roblox | Programación en Lua con Roblox Studio | 2000 | 30 sesiones (45 horas) | 12 a 15 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 9 | alfabetizacion-digital | Alfabetización Digital para la Vida Cotidiana | 1600 | 32 lecciones (8 meses) | 15 a 65 años | adults | adults | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 10 | caballero-del-codigo | El Caballero del Código | 1600 | 24 lecciones (6 meses) | 5 a 8 años | kids | kids | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 11 | diseno-videojuegos-roblox | Diseño de Videojuegos con Roblox | 1800 | 20‑32 lecciones (1 año) | 10 a 14 años | teens | teens, kids | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 12 | diseno-grafico-ninos | Diseño Gráfico para Niños | 1600 | 36 lecciones (aprox. 9 meses) | 12 a 15 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 13 | programacion-visual-avanzada | Programación Visual Avanzada | 1800 | 30 lecciones (6 meses) | 10 a 16 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 14 | diseno-2d-y-3d | Diseño 2D a 3D para impresión | 1600 | 12 lecciones (3 meses) | 10 a 15 años | teens | teens, kids | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 15 | programacion-visual | Programación Visual para Niños | 1600 | 36 lecciones (1 año) | 6 a 13 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 16 | taller-gobernanza-IA-ciberseguridad | Gobernanza de IA para Ciberseguridad | 2000 | 1 sesión (60 minutos) | 30 a 55 años | company | company, adults | Taller independiente de 60 minutos. Requiere slug/identidad propia para no colisionar con el programa de 12 semanas. |
| 17 | taller-resolucion-de-conflictos | Resolución de conflictos | 1600 | 10 horas | 18 a 65 años | adults | adults, company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 18 | robotica-principiantes | Curso Básico de Robótica | 1800 | 42 lecciones (1 año) | 8 a 16 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 19 | diseno-videojuegos-minecraft | Programación y Diseño con Minecraft Education | 1800 | 26 lecciones (52 horas) | 8 a 14 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 20 | taller_impresion-3D | Curso de Impresión 3D | 1800 | 12 lecciones | 10 a 16 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 21 | video-blogging | Next Gen Creators — Creación de Videos y Contenido | 1800 | 5 módulos (40-64 horas) | 9 a 15 años | kids | kids, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 22 | python-start-avanzado | Python Start — El Curso de Programación | 1600 | 31 lecciones + examen final (62 horas) | 10 a 19 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 23 | inteligencia-artificial-adultos | IA Zero to Hero | 1600 | 36 lecciones (6 meses) | 13 a 18 años | adults | adults | Revisión pendiente: no inferir tipo comercial solo por precio o duración. Edad 13–18 contradice audiencia adults; validar. |
| 24 | administracion-de-proyectos-e-ia-adolecentes | Líderes de Proyecto Teens: Crea, Organiza y Lanza tu Idea | 1600 | 12 sesiones (24 horas) | 13 a 17 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 25 | administracion-de-proyectos-e-ia-empresas | Equipos que Entregan: Gestión de Proyectos para Organizaciones | 1600 | 6 sesiones (24 horas) | 18 a 65 años | company | company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 26 | adminstracion-de-proyectos-e-ia-adultos | Gestor de Proyectos Actual: Método, Agilidad y Resultados | 1600 | 6 sesiones (24 horas) | 18+ años | adults | adults, company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 27 | design-thinking-adolecentes | Design Thinking Experience (Teen Innovators Lab) | 1600 | 12-20 sesiones (18-30 h) | 12 a 17 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 28 | design-thinking-adultos | Rediseña tu Camino — Design Thinking para Adultos | 1600 | 8-12 sesiones (20-30 horas) | 18 a 99 años | adults | adults, company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 29 | design-thinking-empresas | Innovation Sprint — Design Thinking para Empresas | 1600 | 6-20 sesiones (18-60 horas) | 18 a 65 años | company | company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 30 | design-thinking-peques | Mini Innovators — Design Thinking para Niños | 1600 | 20 sesiones (30 horas) | 6 a 11 años | kids | kids | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 31 | taller-gobernanza-ia-ciberseguridad | Gobernanza de IA para Ciberseguridad | 2000 | 12 semanas (18 horas) | 30 a 55 años | company | company, adults | Programa corporativo de 12 semanas. Requiere slug/identidad propia para no colisionar con el taller de 60 minutos. |
| 32 | taller-stop-motion | Taller de Stop Motion y Creatividad | 1600 | 12 lecciones (24h) | 6 a 12 años | kids | kids | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 33 | Ciber Seguridad Adolescentes | Conectados con Criterio – Ciberseguridad para Adolescentes | 1600 | 4 módulos (4 horas) | 14 a 18 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 34 | Ciber Seguridad Adultos | Familias Digitalmente Protegidas | 1600 | 2 horas (120 minutos) | 18 a 65 años | adults | adults, teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 35 | Ciber Seguridad Empresas | Ciberseguridad en Acción | 1600 | 3 horas (180 minutos) | 18+ años | company | adults, company | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 36 | Ciber Seguridad Ninos | Pequeños Guardianes Digitales | 1600 | 4 módulos (3 horas) | 5 a 13 años | kids | kids, adults | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |
| 37 | gokuLab-restart-adultos | GōkuLab ReStart — Ruta Prepa Abierta SEP | 1600 | 12 semanas (24 sesiones) | 15 a 17 años | teens | teens, adults | Antecedente ReStart. No editar ni borrar; mapear a la familia de cuatro rutas (secundaria/prepa × adolescentes/adultos). |
| 38 | gokulab-restart | Gōkulab ReStart | 1600 | 12 semanas (90 días) | 13 a 18 años | teens | teens, adults | Antecedente ReStart. No editar ni borrar; mapear a la familia de cuatro rutas (secundaria/prepa × adolescentes/adultos). |
| 39 | regularizacion-matematicas-adolecentes | MathXcelerator Teen | 1600 | 12 meses (1 año) | 14 a 17 años | teens | teens | Revisión pendiente: no inferir tipo comercial solo por precio o duración. |

## Decisiones humanas que prevalecen sobre el snapshot

### Creadores Digitales Integrales: El Arte Detrás del Código
- La duración correcta es **32 sesiones**.
- Clasificación: **recurrente candidato**.
- El dato del JSON de 4 sesiones / 6 horas es incorrecto y no debe restaurarse desde una inferencia del syllabus o de IA.

### Gobernanza de IA para Ciberseguridad
- El formato de **60 minutos** es un taller independiente.
- El formato de **12 semanas** es un programa corporativo.
- Deben tener identidades y slugs distintos antes de cualquier operación por slug.

### ReStart
La familia se modelará con cuatro fichas independientes:
1. ReStart Secundaria Adolescentes.
2. ReStart Secundaria Adultos.
3. ReStart Preparatoria Adolescentes.
4. ReStart Preparatoria Adultos.

Los dos registros actuales son antecedentes. No borrarlos ni modificarlos durante esta fase. La duración se determinará según nivel, antecedentes y sistema de acreditación. GōkuLab ofrece diagnóstico, enseñanza y acompañamiento; la acreditación oficial corresponde a SEP o a una institución autorizada.

## Secuencia de resolución

1. Resolver identidad y slugs duplicados, incluyendo colisiones sin distinguir mayúsculas/minúsculas, sin tocar datos productivos.
2. Validar con criterio académico las duraciones, sesiones, módulos y lecciones.
3. Validar edad y audiencias objetivo, especialmente los casos señalados.
4. Aprobar tipo de oferta (recurrente, taller, programa corporativo u otra) por curso.
5. Aprobar precio y estado de publicación de manera independiente.
6. Diseñar el nuevo flujo de syllabus con vista previa, validaciones y aprobación humana.
7. Solo después preparar cambios técnicos y de datos en ramas/PR revisables.

## Restricciones operativas

- Este documento no modifica ni migra registros.
- No se ha conectado ni escrito en MongoDB.
- No se ha ejecutado el proceso de migración.
- No se ha cambiado el catálogo publicado ni desplegado nada.
- Cualquier cambio de código se hará en una rama y PR; cualquier escritura de datos o despliegue requiere autorización expresa.


## Hallazgos adicionales de integración confirmados en código

**Revisión estática:** `src/Data/courseService.ts` y `src/Data/images.ts` en `main`. No se hicieron llamadas de escritura ni cambios en producción.

### 1. Normalización de audiencia en frontend — riesgo alto
`courseService.ts` convierte el id/slug a minúsculas y, si `targetAudience` falta o está vacío, aplica una tabla de fallback y finalmente `["kids"]`. Esto contradice la regla aprobada de no inventar audiencia. El registro `taller-design-thinking` tiene `targetAudience: []` y `audiencia_principal: adults`, además de edad `6 a 1 años`. No corregirlo automáticamente: necesita resolución académica/comercial humana.

### 2. Precio cero y defaults — riesgo alto
`courseService.ts` evalúa `precio_desde` mediante una condición truthy. Un cero se transforma en ausencia de precio, aunque no se debe interpretar automáticamente como gratis ni como inválido. El mapper también asigna tecnologías genéricas cuando faltan. Debe preservar el dato original y dejar la decisión comercial como pendiente, sin fabricar información.

### 3. Identidad de Gobernanza IA — riesgo alto
Los dos registros del snapshot tienen slugs que solo difieren por capitalización: `taller-gobernanza-IA-ciberseguridad` y `taller-gobernanza-ia-ciberseguridad`. `courseService.ts` normaliza ambos a minúsculas para búsqueda. El migrador de esta rama ya bloquea coincidencias duplicadas sin distinguir mayúsculas/minúsculas y exige que archivo/hash coincidan para reutilizar una identidad. Los slugs finales independientes siguen pendientes de aprobación humana.

### 4. Claves R2 — discrepancia entre fuentes, existencia no verificada
`courseService.ts` prioriza `imgKey` / `imagen_key` de Mongo y solo deriva `<slug>.jpg` si faltan. `src/Data/images.ts` conserva un mapa alterno `CURSOS` con algunas claves distintas a las declaradas en el JSON. Ejemplos:
- `taller-design-thinking`: JSON `trabajo-en-equipo1.jpg`; el mapa alterno no incluye este curso.
- `taller-gobernanza-IA-ciberseguridad`: JSON `gobernanza_ciberseguridad.jpg`; el mapa alterno usa `capacitacion-orporativa.jpeg`.
- `taller-creatividad`: JSON `taller-creatividad.jpg`; coincide con el mapa alterno.

Esto confirma una divergencia de configuración, **no** que un objeto R2 esté roto. No se ha verificado existencia HTTP de los objetos ni el inventario del bucket. No cambiar ni renombrar claves; primero generar una matriz slug → clave Mongo → clave fallback → resultado de verificación R2.

### 5. Conteos y revisión de datos
- Los 39 registros del archivo tienen claves de imagen declaradas; eso no confirma que los objetos existan en R2.
- La colisión de Gobernanza IA debe contarse después de normalizar slug a minúsculas, no solo con comparación exacta.
- No se debe convertir automáticamente ningún registro con `publicable: true` en publicado definitivo sin revisar su oferta, precio, audiencia, identidad y activos.

## Cambios técnicos incorporados en esta rama
- Migrador en modo preview por defecto; Mongo requiere `--apply-mongo` explícito.
- `--apply-mongo --dry-run` permite simulación sin escritura.
- La búsqueda de identidad bloquea slugs ambiguos y colisiones sin distinguir mayúsculas/minúsculas.
- Las pruebas incluyen modo preview, opt-in de Mongo y colisiones de identidad.
- CI del commit `faedbeafb3da8632d54e2778767b5b825ea94c60` pasó: compilación del migrador y 18 pruebas unitarias aprobadas, incluida la colisión de slugs sin distinguir mayúsculas/minúsculas. La actualización documental posterior no cambia código.