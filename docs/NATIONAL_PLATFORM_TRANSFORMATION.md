# GōkuLab — National Platform Transformation

Status: strategy and implementation blueprint  
Working branch: `feat/gokulab-national-platform-restart`  
Production branch: `main` (untouched)

## Product vision

GōkuLab is a human-transformation and creative-capacity ecosystem. Technology is a means; the promise is helping people think, create, solve problems, regain educational momentum and build capabilities across life stages.

Core message:
- De doers a creadores.
- Transformamos personas y organizaciones para construir un México creador.

The website must sell outcomes and ongoing learning relationships, not merely list technology courses.

## Commercial architecture

1. **Membresías / suscripciones** — strategic concept for a recurring learning relationship. The commercial offer is not yet defined; do not publish prices, included hours, cancellation terms, guarantees or benefits until confirmed. Courses and workshops retain their own commercial conditions.
2. **Rutas de aprendizaje** — children, adolescents, adults and organizations, powered by the existing dynamic course catalog.
3. **ReStart** — four independent routes: secundaria para adolescentes, secundaria para adultos, preparatoria para adolescentes y preparatoria para adultos. Every route includes diagnosis, an individual plan, academic support, personal development and follow-up. Do not impose a universal duration: the plan depends on prior studies, individual needs and the applicable official accreditation pathway. GōkuLab accompanies and guides; it does not issue official SEP/INEA certificates or accredit studies.
4. **Acompañamiento académico** — homework assistance, tutoring and subject regularization. Subject coverage, ages, modality, schedule, group/individual format and prices must come from the approved operational offer; no invented commitments.
5. **Programas para empresas** — capability development and learning programs. Keep BehaviorLab's consulting/governance positioning distinct to avoid SEO cannibalization.

## Information architecture proposal

Primary navigation:
- Explora (audiences / learning paths)
- Membresías
- ReStart
- Apoyo académico
- Empresas
- Metodología
- Recursos
- Contacto

Core landing pages:
- /
- /membresias
- /cursos
- /cursos/ninos
- /cursos/adolescentes
- /cursos/adultos
- /cursos/empresas
- /restart
- /restart/secundaria/adolescentes
- /restart/secundaria/adultos
- /restart/preparatoria/adolescentes
- /restart/preparatoria/adultos
- /apoyo-academico
- /regularizacion
- /ayudantias
- /metodologia
- /eventos
- /contacto

Preserve existing URLs and traffic. Introduce redirects only after a route inventory and Search Console review. Do not rename or remove course IDs/slugs in the same change as the visual redesign.

## UX / visual direction

Use the previously approved hybrid strategic direction: premium, human, contemporary, technology-enabled and creator-focused. Avoid a childish visual language across the whole brand. Segment imagery and tone by audience:
- Children: curiosity, experimentation, making and playful discovery.
- Adolescents: identity, projects, digital creation, future options and agency.
- Adults: confidence, practical capabilities, reinvention and relevance.
- Families: educational continuity and shared progress.
- Organizations: people, capability, innovation and measurable application.

Homepage flow:
1. Clear transformation promise and two primary actions: explore a learning path / talk to an advisor.
2. Audience and life-stage selector.
3. Membership explanation and recurring-value proposition (only confirmed benefits).
4. Featured learning paths and dynamic courses.
5. ReStart feature.
6. Academic support feature.
7. Human transformation methodology and evidence.
8. Family / organization pathways.
9. Events, stories and community proof.
10. Strong final conversion section.

Every page should answer: who it is for, what problem it addresses, what changes, how the experience works, what is included (verified only), proof, next step.

## SEO / national reach

Build national organic reach through problem- and intent-led content, not fake nationwide location pages.
- National clusters: programming and robotics learning; creative technology for children; digital creation and programming for adolescents; adult digital/AI skills; ReStart / returning to school after interruption; homework help, tutoring and subject regularization; family learning; corporate capability development.
- Keep Naucalpan / Santa Cruz Acatlán as the principal physical-location page and Querétaro as the documented satellite location. Do not create city pages unless a real service location or documented local offering exists.
- Distinguish national informational pages from local conversion pages.
- Map one primary search intent to one canonical landing page; supporting articles link to the relevant offer.
- Preserve and improve the six approved priority pages: Home, Children, Adolescents, Adults, Companies, Contact / Visit.
- Track commercial events: membership CTA, ReStart inquiry, academic-support inquiry, course/class-trial inquiry and WhatsApp. A click is an intent signal, not a confirmed sale or enrollment.

## Existing platform capabilities — preserve

- Dynamic course generation and course metadata from the existing syllabus/Sylabius workflow.
- Dynamic audience assignment and per-audience course ordering.
- Dynamic image assignment and R2-backed media at media.gokulab.mx.
- Existing event handling, course detail routes, SEO metadata, sitemap generation, assessments, chatbot and analytics.
- Existing API and Mongo-backed course data.

Do not replace these systems with hard-coded arrays or static pages. New landing pages should consume existing data services where appropriate.

## Technical remediation priorities

1. Establish one validated course schema and one authoritative audience/image mapping. Remove contradictory fallbacks only after auditing MongoDB records and the syllabus generator.
2. Fix the current empty local `coursesData` fallback: create a tested, generated fallback or a clear graceful-degradation state. Never silently classify an unknown course as `kids`.
3. Use one image URL resolver for course cards, detail pages, sitemap and social metadata. Validate R2 object existence before changing keys.
4. Add responsive image delivery (width/format variants where supported), explicit dimensions, lazy loading below the fold and eager/high priority only for the hero.
5. Correct SEO generation: canonical URLs, unique metadata, valid JSON-LD escaping, no fabricated default prices, and sitemap entries only for published, canonical pages.
6. Audit route matching, redirects, mobile navigation, search, keyboard access, focus states, reduced motion and 404 handling.
7. Audit dependencies and build/lint; add regression checks for dynamic course data, images, audience routing, sitemap and conversion events.
8. Keep analytics instrumentation consistent with the live GTM container and GA4 property; do not duplicate tags.

## Cloudflare R2 migration rules

The repo already references R2 through `https://media.gokulab.mx/`; this does not prove every repository asset is already in R2. Build an inventory mapping local asset -> intended R2 key -> usage -> dimensions/format -> verified HTTP status. Upload only after the target bucket/account and write access are available. Never delete repository originals until every object, reference, cache behavior and rollback is verified.

## Delivery and release discipline

- Work only on this feature branch; do not push changes to `main` or trigger production deployment during development.
- Deliver in small reviewable commits and a pull request.
- Build, lint, route checks, image checks and sitemap checks must pass before merge.
- Compare generated HTML and live production behavior before release.
- Preserve the live GTM container and all current API / Render / Cloudflare deployment boundaries.

## Blocking facts to validate before public claims

- The official accreditation options, current requirements and institutions applicable to each ReStart case. The four GōkuLab support routes are already defined; duration is individualized.
- Academic-support subjects, ages, modality, availability and service model.
- Membership tiers, included services, renewal/cancellation, price and payment flow.
- Which services are available online nationwide versus in-person at existing locations.
- R2 account/bucket write access and current asset inventory.
