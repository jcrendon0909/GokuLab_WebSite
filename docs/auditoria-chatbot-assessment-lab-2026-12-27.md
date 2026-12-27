# Auditoría de chatbot y Assessment Lab — 27 dic 2026

## Objetivo
Evolucionar los activos existentes de GōkuLab sin rehacerlos ni romper el catálogo, MongoDB, R2, rutas o integraciones actuales. Esta auditoría es técnica y de producto; no cambia datos de alumnos ni publica nuevas ofertas.

## 1. Chatbot GōkuLab

### Arquitectura observada
- El sitio abre `https://chat.gokulab.mx` desde `src/app/components/FloatingCTA.tsx`.
- El servicio conversacional está desplegado por separado en Render: `https://chatbot-gokulab-valeria.onrender.com`.
- Repositorio del chatbot: `ValeriaDeita/chatbot_gokulab_valeria`.
- Backend Flask; modelo de intención TF-IDF/SVC; Groq para generación; MongoDB Atlas para conversaciones y datos; PDF como fuente RAG.
- El chatbot actual construye conocimiento desde las colecciones `cursos`, `horarios` y `datos_generales`, además de `gokulab_info.pdf`.

### Hallazgo principal: syllabus no conectado al RAG
El migrador actual de syllabus escribe documentos en `chatbot_Goku_lab.conocimiento` con esta estructura:
- `tema`
- `palabras_clave`
- `contenido` (resumen RAG)
- `publicable` (por defecto `false`)

El backend del chatbot no consulta esa colección. Por lo tanto, aunque los syllabi ya se hayan procesado en Mongo, el motor RAG no los está incorporando. Además, el RAG solo se activa cuando el clasificador devuelve `Desconocido`; una pregunta sobre contenidos que el clasificador asigne a cursos, duración u otra intención conocida puede evitar la recuperación del syllabus.

### Trabajo propuesto
1. Incorporar a RAG exclusivamente documentos de `conocimiento` con `publicable: true`.
2. Excluir del contexto los cursos marcados explícitamente como `publicable: false`.
3. Enrutar consultas sobre temarios, módulos, sesiones, aprendizajes y proyectos al RAG de syllabus, conservando las consultas de precio/horarios en sus fuentes estructuradas.
4. Mejorar respuestas con enlaces a la ficha oficial del curso, CTA a clase muestra/WhatsApp y medición de eventos.
5. Alinear la base de datos consultada por el chatbot con el catálogo vigente; evitar mantener dos versiones divergentes de cursos.
6. Incorporar pruebas de preguntas frecuentes por audiencia y curso, respuestas sin evidencia, cursos no publicados y consultas comerciales.

### Seguridad y operación por corregir
- El backend utiliza `CORS(app)` sin una lista de orígenes permitidos.
- Las rutas `/retrain`, `/retrain-rag` y `/chunks-mongo` aparecen sin autenticación. La última expone el contenido de los chunks.
- El endpoint `/chat` acepta un identificador de usuario enviado por el cliente; debe sustituirse por un identificador de sesión no suplantable y aplicar límites de uso.
- Se persiste texto de conversaciones; falta una política visible de privacidad, retención y eliminación.
- La carga de RAG se hace al iniciar el proceso y requiere reconstrucción explícita cuando cambia el contenido.

### Restricción de repositorio
Se intentó preparar una rama de implementación en el repositorio del chatbot, pero GitHub rechazó la creación por permisos de integración. No se modificó ese repositorio ni se desplegó nada. La integración debe ejecutarse por un colaborador con permisos de escritura o mediante un repositorio/flujo autorizado.

## 2. Assessment Lab

### Estado observado
- Repositorio: `jcrendon0909/Gokulab_plataforma_de_evaluacion`.
- Frontend React/Vite en Cloudflare Pages; API Express en Render; MongoDB Atlas; Groq para generar análisis.
- Tres instrumentos implementados: inteligencias múltiples (56 reactivos), actitud emprendedora (10 atributos) y liderazgo integral (42 reactivos, 7 dimensiones).
- El flujo actual guarda nombre, correo, edad, ocupación y resultados. La edad permitida en los formularios va de 5 a 99 años.
- Los resultados y análisis generados se almacenan en MongoDB.
- Los formularios revisados no muestran un consentimiento explícito ni un aviso de privacidad junto a la captura de datos.
- El contacto de WhatsApp en `frontend/src/utils/constants.js` sigue siendo un valor de ejemplo y debe corregirse antes de promover conversiones.

### Seguridad: PR preparado
- PR #1: [Security: protect Assessment Lab admin API](https://github.com/jcrendon0909/Gokulab_plataforma_de_evaluacion/pull/1)
- Elimina credenciales administrativas del código y las mueve a variables de entorno `ADMIN_USERNAME` y `ADMIN_PASSWORD`.
- Protege consulta/listado, edición/eliminación y generación de análisis.
- Mantiene pública la captura de evaluaciones.
- Es un PR draft: no está fusionado ni desplegado. Antes del despliegue se deben configurar ambas variables en Render y rotar las credenciales anteriores.

### Trabajo de producto y calidad
1. Posicionar los resultados como autodiagnósticos orientativos y herramientas de reflexión/desarrollo, no como pruebas psicométricas validadas ni diagnósticos.
2. Revisar coherencia de reactivos, escalas, puntuación, perfiles, interpretación y recomendaciones de IA.
3. Separar las dos modalidades comerciales acordadas: autodiagnóstico + reporte automático; evaluación acompañada + reporte + sesión con especialista.
4. Crear reportes diferenciados Personal, PyME y Enterprise sin inventar validaciones ni garantías.
5. Corregir contacto, SEO técnico, metadatos, CTA, analítica y recorrido de conversión.
6. Incorporar consentimiento informado, aviso de privacidad, finalidad, retención, acceso/eliminación y controles de seguridad.

## 3. Decisión estratégica pendiente
La plataforma permite actualmente registrar edades desde 5 años y almacena datos identificables junto con perfiles de evaluación. Antes de promocionarla públicamente, definir si la primera versión comercial será exclusivamente para personas adultas y organizaciones, o si también incluirá menores con un flujo formal de consentimiento de madre/padre/tutor y salvaguardas adicionales. No se recomienda abrir evaluaciones a menores sin resolver ese punto.

## 4. Orden de ejecución recomendado
1. Cerrar la configuración de seguridad del backend de Assessment Lab y validar el PR #1.
2. Integrar el RAG con los syllabi aprobados en el chatbot y corregir rutas de administración expuestas.
3. Alinear chatbot, catálogo, API y SEO en una sola fuente editorial de cursos publicados.
4. Mejorar experiencia, reportes, CTA y medición de ambos productos.
5. Lanzar de forma controlada con pruebas reales y seguimiento de conversiones.

## Límites de esta auditoría
No se modificaron registros de MongoDB, respuestas de alumnos, syllabi, precios, publicación de cursos ni servicios desplegados. El único cambio de código preparado está aislado en el PR draft de seguridad de Assessment Lab.
