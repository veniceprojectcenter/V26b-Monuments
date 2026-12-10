"""Turn a per-collection assessment into deterioration scores and a ranking."""

from __future__ import annotations

from typing import Any, Optional

from .glossary import FAMILIES, PATTERNS_BY_ID


def _grade_map(grades: list[dict]) -> dict[str, dict]:
    return {g["collection_id"]: g for g in grades}


def classify_change(old: Optional[int], new: Optional[int]) -> str:
    if old is None or new is None:
        return "unknown"
    if old == 0 and new > 0:
        return "new"
    if new > old:
        return "worsened"
    if new == old:
        return "stable"
    if new == 0:
        return "resolved"
    return "improved"


def score_artifact(record: dict[str, Any], family_weights: dict[str, float]) -> dict[str, Any]:
    """Compute scores from a saved artifact record (see rank_deterioration.analyze_one).

    - deterioration_score: sum over patterns of family_weight * max(0, latest - baseline severity),
      counting only patterns whose area is visible in both the baseline and latest photos.
    - current_severity_score: sum of family_weight * latest severity (how bad it is now).
    - rate_per_decade: deterioration_score normalised by the years between the two photos.
    """
    collections = record["collections"]
    assessment = record.get("assessment")
    if not assessment or not collections:
        return {"status": record.get("status", "error"), "findings": []}

    base_id = collections[0]["id"]
    last_id = collections[-1]["id"]
    has_baseline = len(collections) >= 2
    years = collections[-1]["year"] - collections[0]["year"] if has_baseline else 0

    findings_out = []
    det = 0.0
    cur = 0.0
    n_new = n_worse = 0
    for f in assessment["findings"]:
        pat = PATTERNS_BY_ID[f["pattern_id"]]
        w = family_weights.get(pat.family, 1.0)
        gm = _grade_map(f["grades"])
        last = gm.get(last_id)
        base = gm.get(base_id) if has_baseline else None

        new_sev = last["severity"] if last else None
        old_sev = base["severity"] if base else None
        comparable = bool(has_baseline and base and last and base["visible"] and last["visible"])
        change = classify_change(old_sev, new_sev) if has_baseline else "single_survey"
        delta = (max(0, new_sev - old_sev) if comparable and old_sev is not None and new_sev is not None else 0)

        det += w * delta
        cur += w * (new_sev or 0)
        if comparable and change == "new":
            n_new += 1
        elif comparable and change == "worsened":
            n_worse += 1

        findings_out.append(
            {
                "pattern_id": pat.id,
                "pattern": pat.name,
                "family": FAMILIES[pat.family],
                "location": f["location"],
                "baseline_severity": old_sev,
                "latest_severity": new_sev,
                "change": change if comparable or not has_baseline else f"{change} (not comparable)",
                "weighted_delta": round(w * delta, 2),
                "evidence": f["evidence"],
                "grades": {g["collection_id"]: g["severity"] for g in f["grades"]},
            }
        )

    order = {"new": 0, "worsened": 1}
    findings_out.sort(key=lambda x: (-x["weighted_delta"], order.get(x["change"], 2), -(x["latest_severity"] or 0)))

    oc = _grade_map(assessment.get("overall_condition", []))
    return {
        "status": "ok" if has_baseline else "single_survey",
        "baseline_year": collections[0]["year"] if has_baseline else None,
        "latest_year": collections[-1]["year"],
        "years_elapsed": years if has_baseline else None,
        "deterioration_score": round(det, 2) if has_baseline else None,
        "rate_per_decade": round(det / years * 10, 2) if has_baseline and years > 0 else None,
        "current_severity_score": round(cur, 2),
        "overall_baseline": oc.get(base_id, {}).get("severity") if has_baseline else None,
        "overall_latest": oc.get(last_id, {}).get("severity"),
        "n_new_patterns": n_new,
        "n_worsened_patterns": n_worse,
        "findings": findings_out,
    }


RANK_KEYS = {
    "deterioration": lambda s: (s["deterioration_score"] or 0, s["current_severity_score"]),
    "rate": lambda s: (s["rate_per_decade"] or 0, s["deterioration_score"] or 0),
    "current": lambda s: (s["current_severity_score"], s["deterioration_score"] or 0),
}


def rank(entries: list[dict[str, Any]], rank_by: str = "deterioration") -> list[dict[str, Any]]:
    """Compared artifacts first (by the chosen key), then single-survey ones by current severity,
    then failures. Urgent-risk flags win ties."""
    key = RANK_KEYS[rank_by]
    compared = [e for e in entries if e["scores"]["status"] == "ok"]
    single = [e for e in entries if e["scores"]["status"] == "single_survey"]
    failed = [e for e in entries if e["scores"]["status"] not in ("ok", "single_survey")]

    compared.sort(key=lambda e: (key(e["scores"]), e.get("urgent_risk", False)), reverse=True)
    single.sort(key=lambda e: (e["scores"]["current_severity_score"], e.get("urgent_risk", False)), reverse=True)
    ordered = compared + single + failed
    for i, e in enumerate(ordered, start=1):
        e["rank"] = i
    return ordered


def forms_label(scores: dict[str, Any], limit: int = 0) -> str:
    """'Black crust (new, 0->2); Scaling (worsened, 1->3)' for CSV cells."""
    parts = []
    for f in scores.get("findings", []):
        if f["latest_severity"] in (None, 0) and f["change"] not in ("resolved", "improved"):
            continue
        sev = (
            f"{f['baseline_severity']}->{f['latest_severity']}"
            if f["baseline_severity"] is not None
            else f"{f['latest_severity']}"
        )
        parts.append(f"{f['pattern']} ({f['change']}, {sev})")
    if limit:
        parts = parts[:limit]
    return "; ".join(parts)
