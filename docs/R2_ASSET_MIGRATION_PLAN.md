# Cloudflare R2 — Asset migration and image delivery plan

Status: inventory required; no objects moved in this phase.

## What is already present

- The frontend references the public media host `https://media.gokulab.mx/` from `src/Data/images.ts`.
- Course data from the API may contain `imgKey` / `imagen_key`; `src/Data/courseService.ts` maps those values.
- The repository still contains local media under `public/images`, `src/assets`, `src/imports` and `sylabus_pdfs`.
- Image references are distributed across `src/Data/images.ts`, `src/Data/courseService.ts`, the audience pages and `generate-sitemap.js`. The syllabus migration script also assigns image keys.

## Required target architecture

1. One image manifest keyed by stable course ID and content role.
2. One resolver that returns the canonical R2 URL and, when supported by the delivery layer, width/format variants.
3. The same resolver/data contract for course cards, course details, homepage sections, social metadata and sitemap generation.
4. The syllabus generator writes metadata and stable asset keys; it must not invent a key when an image has not been mapped and verified.
5. Keep originals and source documents until every target object and every reference has been verified.

## Inventory columns

`source_path, source_sha, source_size, course_or_section_id, current_reference, target_r2_key, mime_type, width, height, optimized_variants, public_url, http_status, used_by, migration_status, rollback_path`

## Migration sequence

1. Enumerate all tracked image/video/PDF assets and calculate hashes.
2. Search all code, data and generated files for each asset reference.
3. Compare source hashes against existing R2 objects where metadata or downloadable objects are available.
4. Choose stable, lowercase, URL-safe keys; preserve existing public keys where they are already in use.
5. Generate optimized web formats and responsive widths for raster images; preserve a high-quality original.
6. Upload to R2 using an authorized Cloudflare account or scoped upload workflow.
7. Verify every object with HTTP status, content type, dimensions and cache headers.
8. Update the single manifest and resolver; then update course cards, detail pages, homepage and SEO generation.
9. Run broken-image checks and compare key pages on desktop/mobile.
10. Only after a successful production observation window, consider removing duplicate local copies in a separate change.

## Current code issues to resolve before bulk migration

- `images.ts` has multiple mappings for hero, galleries and course images; the helper accepts a width argument but does not use it.
- `courseService.ts` constructs course image keys from API values and applies a default `.jpg`; it needs validation rather than guessing.
- Audience pages independently construct `https://media.gokulab.mx/Galery/${imgKey}`.
- `generate-sitemap.js` independently constructs image URLs for social metadata.
- `actualizar_cursos.py` and `migrar_sylabus.py` are additional sources of course image metadata.

## Safety gates

- Do not move, rename or delete R2 objects based on filenames alone.
- Do not overwrite an existing public object without a versioned replacement and rollback plan.
- Do not remove repository originals until references and object delivery are verified.
- Do not put Cloudflare API tokens, account IDs or secrets in GitHub or chat.
- This migration requires authorized R2 write access; the current session has GitHub access but no Cloudflare R2 write connector.
