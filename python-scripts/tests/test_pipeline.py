"""End-to-end test with a stubbed Gemini client (no network, no API key).

Run from python-scripts/:  python -m unittest discover tests
"""

from __future__ import annotations

import csv
import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

import rank_deterioration  # noqa: E402
from deterioration.assess import ArtifactAssessment  # noqa: E402

REPO_IMAGES = HERE.parent.parent / "public" / "assets" / "aistudio"


def canned(code: str) -> ArtifactAssessment:
    """A worsening artifact (A1) and a stable one (A2)."""
    worse = code == "A1"
    return ArtifactAssessment.model_validate(
        {
            "same_object": True,
            "comparable_views": True,
            "comparability_notes": "Similar framing.",
            "image_quality_notes": "",
            "overall_condition": [{"collection_id": "c1", "severity": 1, "visible": True},
                                  {"collection_id": "c2", "severity": 3 if worse else 1, "visible": True}],
            "findings": [
                {"pattern_id": "Black crust", "location": "upper cornice", "evidence": "darker, thicker crust",
                 "grades": [{"collection_id": "c1", "severity": 1, "visible": True},
                            {"collection_id": "c2", "severity": 3 if worse else 1, "visible": True}]},
                {"pattern_id": "scaling", "location": "base", "evidence": "new scales",
                 "grades": [{"collection_id": "c1", "severity": 0, "visible": True},
                            {"collection_id": "c2", "severity": 2 if worse else 0, "visible": True}]},
                {"pattern_id": "not_a_real_pattern", "location": "x", "evidence": "x",
                 "grades": [{"collection_id": "c1", "severity": 2, "visible": True}]},
                {"pattern_id": "moss", "location": "joints", "evidence": "partly hidden later",
                 "grades": [{"collection_id": "c1", "severity": 1, "visible": True},
                            {"collection_id": "c2", "severity": 4, "visible": False}]},
            ],
            "urgent_risk": worse,
            "confidence": 0.8,
            "summary": "Test summary.",
        }
    )


class StubModels:
    def __init__(self):
        self.calls = []

    def generate_content(self, model, contents, config):
        self.calls.append((model, contents))
        header = contents[0].text
        code = header.split("Rizzi code: ")[1].split()[0]
        return mock.Mock(parsed=canned(code), text="")


class PipelineTest(unittest.TestCase):
    def setUp(self):
        imgs = sorted(REPO_IMAGES.glob("*.jpg"))[:4]
        if len(imgs) < 4:
            self.skipTest("repo sample images not found")
        self.tmp = Path(tempfile.mkdtemp())
        for i, p in enumerate(imgs):
            shutil.copy(p, self.tmp / f"img{i}.jpg")
        manifest = [
            {"rizzi_code": "A1", "title": "Worsening relief", "collections": [
                {"year": 2026, "images": ["img1.jpg"]},
                {"year": 2009, "label": "PreserVenice", "images": ["img0.jpg"]},
                {"year": 2015, "images": []},
            ]},
            {"rizzi_code": "A2", "collections": [
                {"year": 2010, "images": ["img2.jpg"]},
                {"year": 2026, "images": ["img3.jpg"]},
            ]},
            {"rizzi_code": "A3/x", "collections": [{"year": 2026, "images": ["img3.jpg"]}]},
        ]
        self.manifest = self.tmp / "manifest.json"
        self.manifest.write_text(json.dumps(manifest))
        self.out = self.tmp / "out"

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def run_cli(self, *extra):
        stub = mock.Mock(models=StubModels())
        with mock.patch.dict("os.environ", {"GEMINI_API_KEY": "test"}), \
                mock.patch("google.genai.Client", return_value=stub):
            code = rank_deterioration.main([str(self.manifest), "--out", str(self.out), "--workers", "1", *extra])
        return code, stub.models.calls

    def test_end_to_end(self):
        code, calls = self.run_cli()
        self.assertEqual(code, 0)
        self.assertEqual(len(calls), 3)
        # images were sent oldest collection first, and the empty 2015 collection was dropped
        a1_parts = next(c for _, c in calls if "Rizzi code: A1" in c[0].text)
        labels = [p.text for p in a1_parts if getattr(p, "text", None) and p.text.startswith("===")]
        self.assertTrue(labels[0].startswith("=== Collection c1 - year 2009"))
        self.assertEqual(len(labels), 2)

        rows = list(csv.DictReader((self.out / "ranking.csv").open(encoding="utf-8")))
        self.assertEqual([r["rizzi_code"] for r in rows], ["A1", "A2", "A3/x"])
        a1 = rows[0]
        # black crust 1->3 (weight 0.6 * 2) + scaling 0->2 (weight 1.5 * 2); moss not visible later -> not counted
        self.assertAlmostEqual(float(a1["deterioration_score"]), 0.6 * 2 + 1.5 * 2)
        self.assertEqual(a1["years_elapsed"], "17")
        self.assertIn("Scaling (new, 0->2)", a1["degradation_forms"])
        self.assertIn("Black crust (worsened, 1->3)", a1["degradation_forms"])
        self.assertNotIn("not_a_real_pattern", a1["degradation_forms"])
        self.assertEqual(rows[2]["status"], "single_survey")

        per = list(csv.DictReader((self.out / "artifacts" / "A1.csv").open(encoding="utf-8")))
        self.assertEqual(per[0]["pattern_id"], "scaling")
        self.assertIn("severity_2009", per[0])
        self.assertTrue((self.out / "artifacts" / "A3_x.json").exists())
        html = (self.out / "ranking.html").read_text(encoding="utf-8")
        self.assertIn("../img0.jpg", html)

        # second run makes no new calls; report-only still works
        _, calls2 = self.run_cli()
        self.assertEqual(len(calls2), 0)

    def test_failed_artifact_is_retried(self):
        class Boom(StubModels):
            def generate_content(self, model, contents, config):
                raise RuntimeError("400 INVALID_ARGUMENT")

        stub = mock.Mock(models=Boom())
        with mock.patch.dict("os.environ", {"GEMINI_API_KEY": "test"}), \
                mock.patch("google.genai.Client", return_value=stub):
            rank_deterioration.main([str(self.manifest), "--out", str(self.out), "--workers", "1"])
        rows = list(csv.DictReader((self.out / "ranking.csv").open(encoding="utf-8")))
        self.assertTrue(all(r["error"] for r in rows))
        _, calls = self.run_cli()
        self.assertEqual(len(calls), 3)


if __name__ == "__main__":
    unittest.main()
