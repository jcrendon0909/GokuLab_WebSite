# Auditoría de chatbot y Assessment Lab — 27 dic 2026

## Objetivo
Evolucionar los activos existentes de GōkuLab sin rehacerlos ni romper el catálogo, MongoDB, R2, rutas o integraciones actuales. Esta auditoría es técnica y de producto; no cambia datos de alumnos ni publica nuevas ofertas.

## 1. Chatbot GōkuLab

### Repositorio correcto y arquitectura observada
- Repositorio operativo compartido por el usuario: `jcrendon0909/AgenteVirtual_Gokulab`.
- Backend Flask desplegado en Render: `https://chatbot-gokulab-valeria.onrender.com`.
- Base de datos MongoDB Atlas, base `chatbot_Goku_lab`.
- Clasificador TF-IDF/SVC, Groq para generación y RAG TF-IDF sobre la colección `conocimiento`.
- El sitio principal abre el chatbot en `https://chat.gokulab.mx`.
- Existe otro repositorio histórico/copia de trabajo bajo `ValeriaDeita/chatbot_gokulab_valeria`; no debe tratarse como fuente de verdad sin confirmar su relación de despliegue.

### Hallazgo principal: el RAG de syllabus ya existe
El backend operativo sí carga documentos desde `chatbot_Goku_lab.conocimiento`, indexando `tema`, `palabras_clave` y `contenido`. El filtro actual es `publicable != false`; los documentos creados por el migrador con `publicable: false` quedan fuera. Las preguntas se atienden con contexto híbrido, pero el listado directo de cursos puede prevalecer cuando el clasificador detecta `Consultar_Cursos` y no encuentra una palabra que fuerce RAG.

### Mejora preparada
- PR #2: [Chatbot: priorizar RAG para preguntas sobre syllabi](https://github.com/jcrendon0909/AgenteVirtual_Gokulab/pull/2)
- Añade vocabulario de syllabus/temario, aprendizajes, módulos, sesiones, objetivos y competencias a la lista que fuerza RAG.
- Mantiene el filtro de publicación y el esquema Mongo actual.
- Es draft y no está fusionado ni desplegado.
- Antes de merge: probar `/test-rag?q=...` con preguntas reales y confirmar que los syllabi que deben responder estén marcados `publicable: true`.

### Seguridad y operación por corregir
- `CORS(app)` está abierto a todos los orígenes; restringirlo a dominios oficiales y entornos necesarios.
- Los endpoints administrativos `/retrain`, `/retrain-rag`, `/test-groq`, `/list-models` y `/test-rag` usan `ADMIN_TOKEN`; verificar que esté configurado y que la comparación del token sea constante en tiempo.
- `/chat` acepta `numero` desde el cliente; el identificador no debe considerarse autenticación. Añadir límites por IP/sesión y proteger contra abuso.
- Se almacenan conversaciones en Mongo; falta revisar aviso de privacidad, retención y eliminación.
- El índice RAG se construye al iniciar y se refresca mediante `/retrain-rag`; documentar y monitorear el refresco tras publicar syllabi.
- Revisar la configuración de webhooks Meta/Kommo y secretos sin exponer valores.

### Siguiente paso de calidad
Probar una matriz de preguntas por curso y audiencia: qué aprenderá, módulos, proyectos, duración, edad, modalidad, precio, clase muestra, y preguntas sin evidencia. El bot debe enlazar a la ficha oficial, responder “no tengo ese dato” cuando falte evidencia y ofrecer WhatsApp/clase muestra sin presionar.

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
