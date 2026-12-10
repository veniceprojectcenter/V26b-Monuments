"""Gemini vision call: grade every ICOMOS-ISCS pattern on each dated photo collection."""

from __future__ import annotations

import time
from typing import List, Optional

from pydantic import BaseModel, Field

from .glossary import PATTERNS_BY_ID, SEVERITY_SCALE, glossary_prompt_block
from .inputs import Artifact, ImageLoader


# ---- Structured output schema (kept to Optional/List for Python 3.9 + Gemini schema support) ----

class CollectionGrade(BaseModel):
    collection_id: str = Field(description="Collection id exactly as given, e.g. 'c1'.")
    severity: int = Field(description="0-4 severity on the scale given in the instructions.")
    visible: bool = Field(description="False if the affected area cannot be judged in this collection's photos.")


class PatternFinding(BaseModel):
    pattern_id: str = Field(description="One glossary id, the most specific term that applies.")
    location: str = Field(description="Where on the object, e.g. 'lower left of the relief frame'.")
    evidence: str = Field(description="What in the photos shows it, and how it changed between collections.")
    grades: List[CollectionGrade]


class ArtifactAssessment(BaseModel):
    same_object: bool = Field(description="True if all collections show the same artifact.")
    comparable_views: bool = Field(description="True if the photos are similar enough in framing/lighting to compare.")
    comparability_notes: str
    image_quality_notes: str
    overall_condition: List[CollectionGrade] = Field(description="Overall condition 0-4 per collection.")
    findings: List[PatternFinding]
    urgent_risk: bool = Field(description="True if anything suggests imminent loss of material or a safety risk.")
    confidence: float = Field(description="0-1 confidence in the assessment as a whole.")
    summary: str = Field(description="2-3 sentences for a conservator: what changed and what to do first.")


SYSTEM_INSTRUCTION = f"""You are a stone conservator documenting outdoor statues, reliefs and monuments in Venice.
You compare dated photo collections of the SAME artifact and record deterioration using ONLY the
ICOMOS-ISCS Illustrated Glossary on Stone Deterioration Patterns. Allowed pattern ids:

{glossary_prompt_block()}

Severity scale (use for every pattern and for overall condition):
""" + "\n".join(f"  {k} = {v}" for k, v in SEVERITY_SCALE.items()) + """

Rules:
- Report one finding per distinct pattern present in ANY collection; use the most specific id that fits
  (e.g. black_crust rather than crust) and do not also report its parent for the same area.
- For every finding give a grade for EVERY collection id. If the area is hidden, cropped, too dark or too
  low-resolution in a collection, set visible=false and give your best severity estimate anyway.
- Judge real material change. Differences caused by lighting, angle, wetness, resolution or colour cast are
  not deterioration; mention them in comparability_notes instead.
- A pattern that was cleaned or restored should get a lower later grade.
- Be conservative: if unsure whether a pattern is present, leave it out.
- If the collections do not show the same object, set same_object=false and explain in comparability_notes.
"""


def build_contents(artifact: Artifact, loader: ImageLoader, max_images_per_collection: int):
    """Interleave a text label before each collection's images, oldest first."""
    from google.genai import types

    parts: list = []
    header = f"Artifact Rizzi code: {artifact.rizzi_code}"
    if artifact.title:
        header += f" - {artifact.title}"
    parts.append(types.Part.from_text(text=header + "\nCollections in chronological order follow."))

    used_refs: dict[str, list[str]] = {}
    for col in artifact.collections:
        refs = col.images[:max_images_per_collection]
        used_refs[col.id] = refs
        parts.append(
            types.Part.from_text(text=f"=== Collection {col.id} - year {col.year} ({col.label}) - {len(refs)} photo(s) ===")
        )
        for ref in refs:
            img = loader.load(ref)
            parts.append(types.Part.from_bytes(data=img.data, mime_type=img.mime_type))

    ids = ", ".join(c.id for c in artifact.collections)
    parts.append(types.Part.from_text(text=f"Grade every finding for each of these collection ids: {ids}."))
    return parts, used_refs


class AssessmentError(RuntimeError):
    pass


def _is_retryable(err: Exception) -> bool:
    msg = str(err).upper()
    return any(s in msg for s in ("429", "RESOURCE_EXHAUSTED", "500", "502", "503", "504", "UNAVAILABLE", "DEADLINE", "TIMEOUT"))


def _is_model_missing(err: Exception) -> bool:
    msg = str(err).upper()
    return "404" in msg or "NOT_FOUND" in msg or "NOT SUPPORTED" in msg


def assess_artifact(
    client,
    models: list[str],
    artifact: Artifact,
    loader: ImageLoader,
    max_images_per_collection: int = 4,
    max_retries: int = 4,
) -> tuple[ArtifactAssessment, str, dict[str, list[str]]]:
    """Return (assessment, model used, image refs actually sent per collection)."""
    from google.genai import types

    contents, used_refs = build_contents(artifact, loader, max_images_per_collection)
    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_INSTRUCTION,
        response_mime_type="application/json",
        response_schema=ArtifactAssessment,
        temperature=0.1,
    )

    last_err: Optional[Exception] = None
    for model in models:
        for attempt in range(max_retries):
            try:
                resp = client.models.generate_content(model=model, contents=contents, config=config)
                parsed = resp.parsed
                if parsed is None:
                    parsed = ArtifactAssessment.model_validate_json(resp.text)
                return _sanitize(parsed, artifact), model, used_refs
            except Exception as err:  # noqa: BLE001 - SDK raises several error types
                last_err = err
                if _is_model_missing(err):
                    break  # try the next model in the chain
                if _is_retryable(err) and attempt < max_retries - 1:
                    time.sleep(min(60, 4 * 2**attempt))
                    continue
                break
    raise AssessmentError(f"All models failed for {artifact.rizzi_code}: {last_err}")


def _sanitize(a: ArtifactAssessment, artifact: Artifact) -> ArtifactAssessment:
    """Drop unknown pattern ids, clamp grades, and keep only known collection ids."""
    valid_cols = {c.id for c in artifact.collections}

    def clean_grades(grades: List[CollectionGrade]) -> List[CollectionGrade]:
        out = {}
        for g in grades:
            if g.collection_id in valid_cols:
                out[g.collection_id] = CollectionGrade(
                    collection_id=g.collection_id, severity=max(0, min(4, int(g.severity))), visible=g.visible
                )
        return [out[c.id] for c in artifact.collections if c.id in out]

    findings = []
    seen: set[str] = set()
    for f in a.findings:
        pid = f.pattern_id.strip().lower().replace(" ", "_").replace("-", "_")
        if pid not in PATTERNS_BY_ID or pid in seen:
            continue
        seen.add(pid)
        findings.append(PatternFinding(pattern_id=pid, location=f.location, evidence=f.evidence, grades=clean_grades(f.grades)))

    return a.model_copy(
        update={
            "findings": findings,
            "overall_condition": clean_grades(a.overall_condition),
            "confidence": max(0.0, min(1.0, float(a.confidence))),
        }
    )
