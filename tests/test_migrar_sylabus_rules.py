import unittest
from argparse import Namespace
from pathlib import Path
import re

from migrar_sylabus import (
    APPROVED_RULES_VERSION,
    PROMPT_CHAR_LIMIT,
    PROMPT_VERSION,
    approved_design_thinking_rule,
    build_ai_fields,
    build_preview_document,
    build_user_prompt,
    should_process,
    resolve_execution_mode,
    find_existing_course,
)


class ApprovedDesignThinkingRulesTests(unittest.TestCase):
    def setUp(self):
        self.ai = {
            "nombreCurso": "Curso de prueba",
            "edad_dirigida": "dato incorrecto de IA",
            "duracion": "duración incorrecta de IA",
            "audiencia_principal": "kids",
            "targetAudience": ["kids", "adults"],
            "modulos": [{"id": "m1", "titulo": "Empatizar", "temas": ["Entrevistas"]}],
            "contenidoWeb": {"titular": "Titular", "aprendizajes": ["Entrevistar"]},
        }

    def test_four_approved_files_have_exact_rules(self):
        expected = {
            "design-thinking-peques.pdf": (20, 90, 30, "6 a 11 años", "kids"),
            "design-thinking-adolecentes.pdf": (20, 90, 30, "12 a 17 años", "teens"),
            "design-thinking-adultos.pdf": (20, 150, 50, "18 años en adelante", "adults"),
            "design-thinking-empresas.pdf": (20, 180, 60, None, "company"),
        }
        for filename, values in expected.items():
            with self.subTest(filename=filename):
                fields = build_ai_fields(self.ai, Path(filename))
                sessions, minutes, hours, age, audience = values
                self.assertEqual(fields["duracion"], f"{sessions} sesiones de {minutes} minutos ({hours} horas)")
                self.assertEqual(fields["edad_dirigida"], age or "")
                self.assertEqual(fields["audiencia_principal"], audience)
                self.assertEqual(fields["targetAudience"], [audience])
                self.assertEqual(fields["normalizacion_aprobada"]["status"], "human_approved")
                self.assertEqual(fields["normalizacion_aprobada"]["total_hours"], hours)

    def test_approved_rule_does_not_rewrite_source_modules_or_web_copy(self):
        fields = build_ai_fields(self.ai, Path("design-thinking-peques.pdf"))
        self.assertEqual(fields["modules"][0]["titulo"], "Empatizar")
        self.assertEqual(fields["modules"][0]["temas"], ["Entrevistas"])
        self.assertEqual(fields["contenidoWeb"]["titular"], "Titular")

    def test_rule_is_not_applied_to_other_courses(self):
        path = Path("python-para-ninos.pdf")
        self.assertIsNone(approved_design_thinking_rule(path))
        fields = build_ai_fields(self.ai, path)
        self.assertEqual(fields["duracion"], "duración incorrecta de IA")
        self.assertIsNone(fields["normalizacion_aprobada"])

    def test_rule_version_reprocesses_only_matching_design_thinking_file(self):
        existing = {
            "_meta": {
                "hash": "same-hash",
                "prompt_version": PROMPT_VERSION,
                "approved_rules_version": "old-version",
            },
            "audiencia_principal": "kids",
            "targetAudience": ["kids"],
            "orden_kids": 1,
        }
        self.assertEqual(
            should_process(existing, "same-hash", False, Path("design-thinking-peques.pdf")),
            (True, "reglas_aprobadas_actualizadas"),
        )
        existing["_meta"]["approved_rules_version"] = APPROVED_RULES_VERSION
        self.assertEqual(
            should_process(existing, "same-hash", False, Path("design-thinking-peques.pdf")),
            (False, "sin_cambios"),
        )
        self.assertEqual(
            should_process(existing, "same-hash", False, Path("python-para-ninos.pdf")),
            (False, "sin_cambios"),
        )


    def test_preview_document_is_review_only_and_mongo_independent(self):
        doc = build_preview_document(
            self.ai, Path("design-thinking-peques.pdf"), "abc123", "test-model", 13950
        )
        self.assertEqual(doc["schemaVersion"], "gokulab.course-preview.v1")
        self.assertEqual(doc["status"], "pending_human_review")
        self.assertTrue(doc["review"]["humanApprovalRequired"])
        self.assertFalse(doc["review"]["publicationAuthorized"])
        self.assertTrue(doc["review"]["sourceSyllabusWasNotModified"])
        self.assertIsNone(doc["course"]["precio_desde"])
        self.assertFalse(doc["course"]["publicable"])
        self.assertEqual(doc["course"]["duracion"], "20 sesiones de 90 minutos (30 horas)")
        self.assertEqual(doc["source"]["fileName"], "design-thinking-peques.pdf")
        self.assertIn("contenidoWeb.descripcion", doc["review"]["missingOrIncompleteFields"])

    def test_complete_known_syllabus_fits_without_truncation(self):
        text = "x" * 13_950
        self.assertGreater(PROMPT_CHAR_LIMIT, len(text))
        self.assertIn(text, build_user_prompt(text, "design-thinking-peques.pdf"))
        with self.assertRaises(ValueError):
            build_user_prompt("x" * (PROMPT_CHAR_LIMIT + 1), "too-large.pdf")



class ExecutionModeSafetyTests(unittest.TestCase):
    def test_default_mode_is_preview_without_mongo(self):
        mode, output = resolve_execution_mode(Namespace(
            apply_mongo=False, confirm_mongo_write=False, file=None, preview_json=None, dry_run=False
        ))
        self.assertEqual(mode, "preview")
        self.assertEqual(output, Path("previews_sylabus"))

    def test_explicit_preview_directory_is_respected(self):
        mode, output = resolve_execution_mode(Namespace(
            apply_mongo=False, confirm_mongo_write=False, file=None, preview_json="./review", dry_run=False
        ))
        self.assertEqual(mode, "preview")
        self.assertEqual(output, Path("./review"))

    def test_mongo_requires_explicit_opt_in(self):
        mode, output = resolve_execution_mode(Namespace(
            apply_mongo=True, confirm_mongo_write=True, file="curso.pdf",
            preview_json=None, dry_run=False
        ))
        self.assertEqual(mode, "mongo")
        self.assertIsNone(output)

    def test_real_mongo_write_requires_second_confirmation(self):
        with self.assertRaisesRegex(ValueError, "confirm-mongo-write"):
            resolve_execution_mode(Namespace(
                apply_mongo=True, confirm_mongo_write=False, file="curso.pdf",
                preview_json=None, dry_run=False
            ))

    def test_real_mongo_write_requires_single_file(self):
        with self.assertRaisesRegex(ValueError, "--file"):
            resolve_execution_mode(Namespace(
                apply_mongo=True, confirm_mongo_write=True, file=None,
                preview_json=None, dry_run=False
            ))

    def test_confirm_flag_requires_mongo_mode(self):
        with self.assertRaisesRegex(ValueError, "requiere --apply-mongo"):
            resolve_execution_mode(Namespace(
                apply_mongo=False, confirm_mongo_write=True, file="curso.pdf",
                preview_json=None, dry_run=False
            ))

    def test_dry_run_requires_mongo_opt_in(self):
        with self.assertRaises(ValueError):
            resolve_execution_mode(Namespace(
                apply_mongo=False, confirm_mongo_write=False, file=None,
                preview_json=None, dry_run=True
            ))

    def test_preview_and_mongo_modes_are_mutually_exclusive(self):
        with self.assertRaises(ValueError):
            resolve_execution_mode(Namespace(
                apply_mongo=True, confirm_mongo_write=False, file=None, preview_json="./review", dry_run=False
            ))


class FakeCursor:
    def __init__(self, documents):
        self.documents = documents

    def limit(self, count):
        self.documents = self.documents[:count]
        return self

    def __iter__(self):
        return iter(self.documents)


class FakeCourseCollection:
    def __init__(self, documents):
        self.documents = documents

    def find(self, query):
        key, expected = next(iter(query.items()))
        def value_for(document):
            if key.startswith("_meta."):
                return (document.get("_meta") or {}).get(key.split(".", 1)[1])
            return document.get(key)
        if isinstance(expected, re.Pattern):
            matches = [d for d in self.documents if isinstance(value_for(d), str) and expected.fullmatch(value_for(d))]
        else:
            matches = [d for d in self.documents if value_for(d) == expected]
        return FakeCursor(matches)


class CourseIdentitySafetyTests(unittest.TestCase):
    def test_duplicate_slug_blocks_lookup(self):
        docs = [
            {"slug": "taller-gobernanza", "_meta": {"file_name": "gobernanza-60min.pdf"}},
            {"slug": "taller-gobernanza", "_meta": {"file_name": "gobernanza-12-semanas.pdf"}},
        ]
        with self.assertRaisesRegex(ValueError, "más de un curso"):
            find_existing_course(FakeCourseCollection(docs), "taller-gobernanza", "new-hash", "gobernanza-12-semanas.pdf")


    def test_case_insensitive_duplicate_slug_blocks_lookup(self):
        docs = [
            {"slug": "taller-gobernanza-IA-ciberseguridad", "_meta": {"file_name": "gobernanza-60min.pdf"}},
            {"slug": "taller-gobernanza-ia-ciberseguridad", "_meta": {"file_name": "gobernanza-12-semanas.pdf"}},
        ]
        with self.assertRaisesRegex(ValueError, "más de un curso"):
            find_existing_course(
                FakeCourseCollection(docs),
                "taller-gobernanza-ia-ciberseguridad",
                "new-hash",
                "gobernanza-12-semanas.pdf",
            )

    def test_slug_owned_by_another_syllabus_blocks_upsert(self):
        docs = [{"slug": "taller-gobernanza", "_meta": {"file_name": "gobernanza-60min.pdf", "hash": "hash-a"}}]
        with self.assertRaisesRegex(ValueError, "pertenece a otro syllabus"):
            find_existing_course(FakeCourseCollection(docs), "taller-gobernanza", "hash-b", "gobernanza-12-semanas.pdf")

    def test_matching_source_file_allows_existing_course_match(self):
        doc = {"slug": "taller-gobernanza", "_meta": {"file_name": "gobernanza-60min.pdf", "hash": "hash-a"}}
        found, match_by = find_existing_course(FakeCourseCollection([doc]), "taller-gobernanza", "hash-b", "gobernanza-60min.pdf")
        self.assertIs(found, doc)
        self.assertEqual(match_by, "slug")

if __name__ == "__main__":
    unittest.main()
