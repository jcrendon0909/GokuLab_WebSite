# Evidencia de syllabus y discrepancias del catálogo — 26 dic 2026

**Alcance:** contraste de los 39 registros de `chatbot_Goku_lab.cursos.json` en `main` con las fuentes encontradas en `sylabus_pdfs/` y `sylabus_pdfs/Documentos Originales/`.
**Extracción:** workflow GitHub Actions run [#51953566757](https://github.com/jcrendon0909/GokuLab_WebSite/actions/runs/51953566757), artifact `gokulab-all-syllabus-text` (22 PDF y 35 DOCX; 57 documentos extraídos).
**Estado:** auditoría documental. No cambia el JSON, MongoDB, API, frontend, chatbot, SEO, R2 ni publicación.

## 1. Reglas de evidencia

- El syllabus respalda contenido, público, duración y requisitos académicos; no aprueba precio, oferta, audiencia comercial, publicación ni SEO.
- Las correcciones humanas aprobadas prevalecen sobre el archivo fuente, pero una diferencia con el syllabus debe quedar documentada.
- No convertir lecciones en sesiones ni horas académicas en horas reloj sin evidencia explícita.
- Los campos no respaldados permanecen pendientes; no se completan por inferencia.
- Las variantes de un programa con distinto público, alcance o duración pueden requerir identidades comerciales separadas.
- Los valores heredados de precio y `publicable:true` no son aprobación comercial/editorial.
- La extracción de texto no equivale a revisión académica ni valida derechos de uso de materiales.

## 2. Hallazgos que requieren corrección antes de una migración

| Curso / registro actual | Evidencia encontrada | Discrepancia / acción recomendada |
|---|---|---|
| **Creadores Digitales Integrales: El Arte Detrás del Código** — `taller-creatividad` | PDF `taller-creatividad.pdf`: plan comunitario de 4 sesiones / 6 horas. | **Prevalece la decisión humana aprobada de 32 sesiones y recurrente candidato.** El PDF extraído corresponde a una versión corta anterior y no acredita por sí solo el programa de 32 sesiones. Conseguir/validar el syllabus completo de 32 sesiones antes de publicar esa versión. No interpretar el precio heredado 0 como gratuito. |
| **Transforma tu Trabajo: Crea Retos Mágicos con IA** — `taller-prompt-engeneering` | PDF `taller-prompt-engeneering.pdf`: el título fuente es “Transforma tu Clase: Crea retos que encienden la imaginación e incentiven la creatividad”; está dirigido a docentes y trata creación de prompts para el aula. | El nombre comercial, el público `adults + teens` y la duración 6 sesiones / 3 horas del JSON no quedan respaldados por el PDF. Propuesta: corregir el nombre al título de la fuente, orientar el público a docentes/adultos y dejar edad y duración pendientes hasta confirmar. No publicar la ficha actual como si fuera el mismo producto. |
| **Design Thinking en el Aula** — `taller-design-thinking` | PDF `taller-design-thinking.pdf`: taller de 2 sesiones; objetivo explícito de aplicar Design Thinking al desarrollo de clases; público: asistentes/docentes. | Duración de 2 sesiones / 4 horas respaldada. La edad `6 a 1 años` es inválida y debe quedar sin especificar. La audiencia comercial sugerida es adultos/docentes; confirmar antes de escribir. Verificar autoría/licencia: el PDF identifica a una especialista externa (Andrea Rodríguez). |
| **IA Zero to Hero** — `inteligencia-artificial-adultos` | DOCX `inteligencia-artificial-adultos.docx`: 36 lecciones / 54 horas; dirigido a profesionales de 25–55 años, emprendedores, directivos y adultos sin perfil técnico. | El rango actual 13–18 años es incorrecto frente a la fuente. Corregir a 25–55 años y 54 horas (manteniendo 36 lecciones); audiencia adultos sí coincide. Precio heredado $1,600 no aprobado. |
| **Gobernanza de IA para Ciberseguridad** — dos registros con el mismo slug | PDF `taller-gobernanza-ia-ciberseguridad.pdf`: propuesta original de 60 minutos para líderes de TI/Ciberseguridad. DOCX `taller-gobernanza-ia-ciberseguridad.docx`: dos ofertas independientes: corporativa, 12 semanas × 90 min = 18 h; adultos, 8 semanas × 90 min = 12 h. | Mantener las dos decisiones aprobadas: taller de 60 min y programa corporativo de 12 semanas, pero darles slugs distintos antes de cualquier upsert o ruta. Propuesta de slugs: `taller-gobernanza-ia-ciberseguridad-60-min` y `programa-gobernanza-ia-ciberseguridad-12-semanas`. El DOCX también describe una tercera oferta potencial de 8 semanas para adultos; no crearla en catálogo sin aprobación. La audiencia del programa de 12 semanas debe ser corporativa; no mezclarla con el público del curso de adultos. |
| **Ciber Seguridad Niños** — `Ciber Seguridad Ninos` | PDF/DOCX: 4 módulos × 45 min = 3 horas, dirigido a niños de 5–13 años. El acompañamiento de una persona adulta es requisito de supervisión. | La audiencia objetivo `adults` del JSON parece confundir supervisión con público del curso. Propuesta de audiencia objetivo: solo `kids`; mantener acompañamiento adulto como requisito. Confirmar antes de actualizar. |
| **Administración de Proyectos** — `adminitracion-de-proyectos` | `Syllabus.docx`: programa para profesionales/líderes/colaboradores, 6 sesiones × 4 h = 24 h. El mismo archivo contiene además un curso distinto de Desarrollo de Proyectos de Software e IA: 8 sesiones × 3 h = 24 h, con rutas adolescentes y adultos. | El JSON declara 5 sesiones / 40 h y adultos; no coincide con el syllabus de Administración de Proyectos. Además, existe posible solapamiento con `Equipos que Entregan` (6 × 4 h / 24 h). Revisar identidad y duplicidad antes de corregir. El curso de Software e IA no tiene registro inequívoco en los 39; tratarlo como oferta candidata no incorporada. |
| **Programación Visual Avanzada** — `programacion-visual-avanzada` | DOCX: módulos de 8 + 8 + 6 + 10 lecciones, más proyecto final de 4 lecciones = 36 lecciones. | El JSON declara 30 lecciones / 6 meses. Conciliar a 36 lecciones si la versión vigente es la del DOCX; confirmar duración calendario y edad antes de actualizar. |
| **Robótica** — `robotica-principiantes` | DOCX: tres niveles independientes/progresivos; 13.5 h + 15 h + 12–15 h; rango 8–16 años según nivel; puede variar 2–3 clases. | El JSON “42 lecciones (1 año)” no es equivalente a las horas del documento. Separar duración por nivel y duración de la trayectoria completa; no fijar número de lecciones sin evidencia. |
| **Stop Motion** — `taller-stop-motion` | PDF: 4 módulos y 12 sesiones; cada sesión de 2 horas. | El JSON 12 lecciones / 24 h coincide en cantidad y carga total; conviene normalizar el término a “sesiones” si el documento confirma que son sesiones presenciales. |
| **Impresión 3D** — `taller_impresion-3D` | DOCX: 4 módulos, 12 clases; 9 obligatorias + 3 opcionales; edad 10–16 años. | El JSON de 12 lecciones coincide en total, pero la ficha debe distinguir 9 obligatorias y 3 opcionales; no presentarlas como obligatorias para todos los grupos. |
| **Video-blogging** — `video-blogging` | DOCX: 20, 24, 28 o 32 lecciones; 90 minutos por lección; 5 módulos; el quinto solo aparece en la versión de 32. Edad 9–15. | El JSON “5 módulos (40–64 horas)” mezcla variantes. Representar la duración como versiones y distinguir horas reloj de horas académicas. No anunciar cinco módulos para todas las versiones. |
| **Unity** — `diseno-videojuegos-unity` | DOCX: 20, 24, 28 o 32 lecciones; incluye graduación; edad 12–16. | El JSON fija 32 lecciones / 64 horas, que corresponde a la versión máxima, no a todas. Confirmar qué versión se vende; distinguir horas académicas de reloj. |
| **Roblox** — `diseno-videojuegos-roblox` | DOCX: 20, 24, 28 o 32 lecciones; edad 10–14; incluye presentación final. | El JSON conserva 20–32 lecciones, pero debe reflejar la lección final y la selección de versión. |
| **Diseño Gráfico para Niños** — `diseno-grafico-ninos` | DOCX: 36 lecciones; edad 12–15. | Los datos de duración y edad coinciden. Revisar que la audiencia principal `kids` sea coherente con el rango 12–15; puede corresponder a adolescentes según la taxonomía comercial aprobada. |
| **Python Start** — `python-start-avanzado` | DOCX: 31 lecciones + examen final; 62 horas académicas; edad 10–19, nivel intermedio. | La cantidad y edad coinciden. Aclarar si “62 horas” son académicas y revisar el rango amplio para separar grupos si la operación lo requiere. |
| **Python Pro** — `python-pro` | DOCX: 64 lecciones; 2 años académicos; edad 14–17. | Los datos principales coinciden. |
| **MathXplorer Kids** — `regularizacion-matematicas` | DOCX: 3 niveles; cada nivel aprox. 10–12 meses; edades 5–13 por nivel. | El JSON 12 meses como trayectoria única puede simplificar indebidamente los tres niveles. Presentar la estructura por nivel y duración individual. |
| **MathXcelerator Teen** — `regularizacion-matematicas-adolecentes` | DOCX: cuatro niveles de 3 meses; dirigido a 14–17 años. | El JSON 12 meses / 14–17 coincide como trayectoria de referencia; aclarar que el avance depende de dominio y diagnóstico. |
| **ReStart** — `gokuLab-restart-adultos` y `gokulab-restart` | `gokulab-restart`: piloto de reincorporación a secundaria para adolescentes (13–18 años), con referencia a continuidad INEA. `gokuLab-restart-adultos`: piloto de Prepa Abierta SEP para adolescentes (15–17 años), con 24 sesiones / 12 semanas en el registro histórico. Los documentos fuente describen requisitos y tiempos dependientes de antecedentes y vía de acreditación. | Mapear el primer antecedente a **ReStart Secundaria Adolescentes** y el segundo a **ReStart Preparatoria Adolescentes**. Las duraciones de 12 semanas son históricas/piloto y no deben convertirse en promesa pública. Los dos documentos permanecen intactos. Las rutas **Secundaria Adultos** y **Preparatoria Adultos** no tienen todavía un syllabus adulto inequívoco validado en estos antecedentes; no inventar contenidos, requisitos ni plazos. GōkuLab acompaña; SEP/INEA o institución competente acredita. |
| **Ciber Seguridad Adolescentes** | PDF: 4 módulos × 60 min = 4 h; adolescentes de 14–18 años. | JSON coincide en duración, edad y audiencia. |
| **Ciber Seguridad Adultos** | DOCX: 6 módulos / 2 h, ampliable a 3 h con práctica. | JSON coincide en duración base. Confirmar si `teens` es audiencia real o si el producto se comercializa como experiencia familiar. |
| **Ciber Seguridad Empresas** | DOCX: 7 módulos / 3 h, ampliable a 4–6 h y con refuerzos trimestrales. | JSON coincide en duración base. Mantener ampliaciones y refuerzos como opciones, no como parte automática de la oferta base. |
| **Resolución de conflictos** | PDF: 10 horas. | Duración coincide. Precio y audiencia comercial siguen pendientes de aprobación. |
| **Programación Visual para Niños** | DOCX: 7 módulos y 36 lecciones. | El JSON declara 36 lecciones; revisar edad/audiencia por la posible superposición kids/teens, pero la duración coincide. |

## 3. Fuentes sin correspondencia inequívoca o con alcance distinto

1. **Diseño Gráfico Profesional para adultos:** DOCX `diseno-grafico-adultos.docx`, 10 módulos / 80 horas, dirigido a estudiantes universitarios de Diseño Gráfico. No hay un registro equivalente claro entre los 39 cursos. Es una oferta candidata no incorporada; no crearla automáticamente.
2. **Desarrollo de Proyectos de Software e IA:** incluido como segunda oferta dentro de `Syllabus.docx`, 8 sesiones × 3 h = 24 h, con ruta adolescentes y ruta adultos. No tiene registro inequívoco propio en el catálogo actual.
3. **Diseño 2D a 3D:** `diseno-2d-y-3d.docx` es principalmente una guía de orientación sobre herramientas/proceso, no un syllabus estructurado de 12 lecciones. La duración 12 lecciones / 3 meses del JSON no queda demostrada por ese archivo.
4. **Prompt Engineering para docentes:** el PDF no establece duración ni edad. La ficha actual no debe heredar duración o edad sin otra fuente.
5. **Design Thinking en el Aula:** la fuente identifica a una autora/especialista externa. Verificar permiso/licencia y procedencia antes de republicar contenido o usarlo como material propio.
6. **Alfabetización Digital:** hay DOCX fuente, pero la extracción disponible no permitió identificar una duración inequívoca en los campos revisados; conservar el dato del JSON como no verificado hasta revisión completa.
7. **Creadores Digitales Integrales:** la fuente PDF localizada corresponde a 4 sesiones/6 h; la versión aprobada de 32 sesiones requiere syllabus propio o evidencia documental adicional.

## 4. Design Thinking — reglas aprobadas y límites de fuente

| Programa | Regla humana aprobada | Evidencia / reserva |
|---|---|---|
| Mini Innovators | 20 × 90 min = 30 h; 6–11 años | El syllabus principal indica 6–11; otra tabla de perfil menciona 7–11. Prevalece la edad humana aprobada 6–11, pero conservar la discrepancia en el expediente. |
| Teen Innovators Lab | 20 × 90 min = 30 h; 12–17 años | La fuente contiene versiones de 12/16/20 sesiones y Demo Day con jurado externo. No prometer jurado/mentores externos sin confirmarlos operativamente. |
| Rediseña tu Camino | 20 × 150 min = 50 h; adultos 18+ | La fuente original presenta 8/10/12 sesiones (20/25/30 h). La extensión a 20 sesiones es decisión humana aprobada; revisar alcance y cotización antes de vender. |
| Innovation Sprint | 20 × 180 min = 60 h; empresas | La fuente ya contempla versión Transformación de 20/60 h. Varios retos, facilitadores internos y coaching deben acordarse con cada organización. |

Estas 20 sesiones son una decisión particular de esta familia, no una regla general para los demás cursos.

## 5. Orden de remediación recomendado

1. **Identidad:** separar Gobernanza IA 60 min y 12 semanas con slugs únicos; revisar posible duplicidad de Administración de Proyectos.
2. **Correcciones respaldadas:** IA Zero to Hero (25–55 años, 54 h), Design Thinking en el Aula (docentes/adultos; edad sin dato), Ciber Seguridad Niños (audiencia kids), Programación Visual Avanzada (36 lecciones).
3. **Datos no demostrados:** Prompt Engineering, Diseño 2D a 3D, Robótica y Creadores Digitales 32 sesiones; obtener aprobación o syllabus faltante.
4. **Variantes:** Unity, Roblox, Video-blogging, MathXplorer y ReStart; modelar versiones/rutas en vez de aplanarlas en una sola duración.
5. **Comercial:** clasificar oferta y aprobar precio curso por curso. Para cursos recurrentes, respetar el mínimo aprobado desde $1,800 MXN/mes; talleres y corporativos tienen precio propio.
6. **Publicación y activos:** ningún registro pasa a publicado por tener `publicable:true`; verificar ficha, CTA, slug, canonical, imagen y objeto R2 antes de activar.
7. **Integración:** preparar después un PR de datos/contrato con snapshot, validación de duplicados, compatibilidad API/chatbot/SEO y pruebas de lectura. No escribir en MongoDB hasta tener el lote aprobado.

## 6. Estado de los datos productivos

- `chatbot_Goku_lab.cursos.json`: sin cambios.
- MongoDB: sin conexión ni escrituras.
- API, frontend y chatbot: sin cambios.
- R2: sin escrituras, borrados ni renombrados.
- Publicación: sin cambios.
- Las correcciones propuestas en este documento son recomendaciones sustentadas por fuentes; no son una orden de migración automática.
