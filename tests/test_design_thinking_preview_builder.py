import unittest
from pathlib import Path

from scripts.build_design_thinking_previews import PROGRAMS, build_preview


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs/design-thinking/20-sesiones-consolidadas-borrador.md"


class DesignThinkingPreviewBuilderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.markdown = SOURCE.read_text(encoding="utf-8")
        cls.digest = "test-document-sha256"

    def test_all_four_programs_generate_twenty_session_previews(self):
        self.assertEqual(len(PROGRAMS), 4)
        for config in PROGRAMS:
            with self.subTest(slug=config["slug"]):
                preview = build_preview(self.markdown, self.digest, config)
                course = preview["course"]
                sessions = course["sessionPlan"]["sessions"]
                self.assertEqual(preview["status"], "pending_human_review")
                self.assertNotRegex(course["nombreCurso"], r"^\\d+\\.")
                self.assertIn("Design Thinking", course["nombreCurso"])
                self.assertEqual(len(sessions), 20)
                self.assertEqual([s["session"] for s in sessions], list(range(1, 21)))
                self.assertEqual(sum(m["lecciones"] for m in course["modules"]), 20)
                self.assertIsNone(course["precio_desde"])
                self.assertFalse(course["publicable"])
                self.assertTrue(preview["review"]["humanApprovalRequired"])
                self.assertTrue(preview["review"]["sessionPlanRequiresEditorialReview"])

    def test_approved_duration_and_audience_are_applied(self):
        expected = {
            "design-thinking-peques": ("kids", "6 a 11 años", 30),
            "design-thinking-adolecentes": ("teens", "12 a 17 años", 30),
            "design-thinking-adultos": ("adults", "18 años en adelante", 50),
            "design-thinking-empresas": ("company", None, 60),
        }
        for config in PROGRAMS:
            with self.subTest(slug=config["slug"]):
                preview = build_preview(self.markdown, self.digest, config)
                course = preview["course"]
                audience, age, hours = expected[config["slug"]]
                self.assertEqual(course["audiencia_principal"], audience)
                self.assertEqual(course["normalizacion_aprobada"]["age_range"], age)
                self.assertEqual(course["normalizacion_aprobada"]["total_hours"], hours)

    def test_web_copy_is_read_from_consolidated_document(self):
        for config in PROGRAMS:
            with self.subTest(slug=config["slug"]):
                preview = build_preview(self.markdown, self.digest, config)
                web = preview["course"]["contenidoWeb"]
                self.assertTrue(web["titular"])
                self.assertTrue(web["subtitulo"])
                self.assertTrue(web["descripcion"])
                self.assertGreaterEqual(len(web["aprendizajes"]), 3)


if __name__ == "__main__":
    unittest.main()
