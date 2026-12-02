#!/usr/bin/env python3
"""Rank PreserVenice artifacts by how much they deteriorated between photo surveys.

For every Rizzi code in the manifest, all dated photo collections are sent (oldest first) to a
Gemini vision model, which grades each ICOMOS-ISCS stone deterioration pattern per collection.
The script then scores the change between the earliest and latest collection and writes:

  <out>/artifacts/<rizzi_code>.json   full model assessment + scores
  <out>/artifacts/<rizzi_code>.csv    one row per deterioration pattern
  <out>/ranking.csv                   ranked list, degradation forms in one column
  <out>/ranking.html                  ranked list with earlier/latest photos beside the forms

Usage:
  export GEMINI_API_KEY=...
  python rank_deterioration.py manifest.json --out results
  python rank_deterioration.py manifest.json --dry-run        # validate inputs, no API calls
  python rank_deterioration.py manifest.json --report-only    # re-rank saved results, no API calls
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from deterioration.glossary import DEFAULT_FAMILY_WEIGHTS
from deterioration.inputs import Artifact, ImageLoader, ManifestError, is_url, load_manifest, resolve_local
from deterioration.report import safe_filename, write_artifact_csv, write_html_report, write_ranking_csv
from deterioration.scoring import RANK_KEYS, rank, score_artifact

# Same chain the app's Lens endpoint uses (server.ts); override with GEMINI_MODEL / GEMINI_FALLBACK_MODELS.
DEFAULT_MODEL = "gemini-3.8-flash"
DEFAULT_FALLBACKS = "gemini-3.6-flash,gemini-3.5-flash-lite"


def model_chain() -> list[str]:
    primary = (os.environ.get("GEMINI_MODEL") or DEFAULT_MODEL).strip()
    fallbacks = [m.strip() for m in (os.environ.get("GEMINI_FALLBACK_MODELS") or DEFAULT_FALLBACKS).split(",")]
    return [primary] + [m for m in fallbacks if m and m != primary]


def load_dotenv_key(start: Path) -> None:
    """Pick up GEMINI_API_KEY from the repo's .env if it is not already set (no extra dependency)."""
    if os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY"):
        return
    for d in [start, *start.parents]:
        env = d / ".env"
        if env.is_file():
            for line in env.read_text(encoding="utf-8").splitlines():
                k, _, v = line.partition("=")
                if k.strip() == "GEMINI_API_KEY" and v.strip():
                    os.environ["GEMINI_API_KEY"] = v.strip().strip('"').strip("'")
                    return
            return


def artifact_to_record(a: Artifact) -> dict[str, Any]:
    return {
        "rizzi_code": a.rizzi_code,
        "title": a.title,
        "extra": a.extra,
        "collections": [{"id": c.id, "year": c.year, "label": c.label, "images": c.images} for c in a.collections],
    }


def analyze_one(client, models, artifact: Artifact, loader: ImageLoader, max_images: int) -> dict[str, Any]:
    from deterioration.assess import assess_artifact

    record = artifact_to_record(artifact)
    record["analyzed_at"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    if not artifact.collections:
        record.update(status="error", error="No collections with images.")
        return record
    try:
        assessment, model, used = assess_artifact(client, models, artifact, loader, max_images)
        record.update(status="ok", model=model, images_sent=used, assessment=assessment.model_dump())
    except Exception as err:  # noqa: BLE001 - keep going with the other artifacts
        record.update(status="error", error=str(err))
    return record


def build_entry(record: dict[str, Any], weights: dict[str, float]) -> dict[str, Any]:
    a = record.get("assessment") or {}
    scores = score_artifact(record, weights)
    return {
        "rizzi_code": record["rizzi_code"],
        "title": record.get("title", ""),
        "collections": record["collections"],
        "images_sent": record.get("images_sent"),
        "model": record.get("model", ""),
        "error": record.get("error", ""),
        "urgent_risk": a.get("urgent_risk"),
        "confidence": a.get("confidence"),
        "comparable_views": a.get("comparable_views"),
        "same_object": a.get("same_object"),
        "summary": a.get("summary", ""),
        "scores": scores,
    }


def check_images(artifacts: list[Artifact], base_dir: Path) -> list[str]:
    problems = []
    for a in artifacts:
        if not a.collections:
            problems.append(f"{a.rizzi_code}: no collections with images")
        for c in a.collections:
            for ref in c.images:
                if not is_url(ref) and not resolve_local(ref, base_dir).exists():
                    problems.append(f"{a.rizzi_code} {c.year}: missing file {ref}")
    return problems


def parse_weights(text: str | None) -> dict[str, float]:
    weights = dict(DEFAULT_FAMILY_WEIGHTS)
    if text:
        for pair in text.split(","):
            k, _, v = pair.partition("=")
            if k.strip() not in weights:
                raise SystemExit(f"Unknown family '{k.strip()}'. Valid: {', '.join(weights)}")
            weights[k.strip()] = float(v)
    return weights


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("manifest", type=Path, help="JSON manifest of Rizzi codes and their dated photo collections")
    ap.add_argument("--out", type=Path, default=Path("deterioration-results"), help="output folder")
    ap.add_argument("--workers", type=int, default=4, help="parallel model calls (default 4)")
    ap.add_argument("--max-images", type=int, default=4, help="max photos sent per collection (default 4)")
    ap.add_argument("--max-side", type=int, default=1600, help="downscale photos to this many px on the long side")
    ap.add_argument("--rank-by", choices=sorted(RANK_KEYS), default="deterioration",
                    help="deterioration = total worsening (default); rate = worsening per decade; current = worst now")
    ap.add_argument("--family-weights", help="e.g. 'detachment=2,biological_colonization=0.5'")
    ap.add_argument("--only", help="comma-separated Rizzi codes to (re)analyze")
    ap.add_argument("--force", action="store_true", help="re-analyze artifacts that already have saved results")
    ap.add_argument("--dry-run", action="store_true", help="validate the manifest and images, no API calls")
    ap.add_argument("--report-only", action="store_true", help="rebuild CSV/HTML from saved results, no API calls")
    args = ap.parse_args(argv)

    try:
        artifacts = load_manifest(args.manifest)
    except (ManifestError, json.JSONDecodeError) as err:
        print(f"Manifest error: {err}", file=sys.stderr)
        return 2

    base_dir = args.manifest.resolve().parent
    weights = parse_weights(args.family_weights)
    if args.only:
        wanted = {c.strip() for c in args.only.split(",")}
        artifacts = [a for a in artifacts if a.rizzi_code in wanted]

    problems = check_images(artifacts, base_dir)
    n_compare = sum(1 for a in artifacts if len(a.collections) >= 2)
    print(f"{len(artifacts)} artifacts ({n_compare} with 2+ dated collections, {len(artifacts) - n_compare} single-survey).")
    for p in problems:
        print(f"  ! {p}")
    if args.dry_run:
        print("Dry run: no model calls made.")
        return 1 if problems else 0

    art_dir = args.out / "artifacts"
    art_dir.mkdir(parents=True, exist_ok=True)

    if not args.report_only:
        def needs_run(a: Artifact) -> bool:
            p = art_dir / f"{safe_filename(a.rizzi_code)}.json"
            if args.force or not p.exists():
                return True
            try:  # retry previous failures; also redo if the photo sets changed since the last run
                saved = json.loads(p.read_text(encoding="utf-8"))
            except json.JSONDecodeError:
                return True
            return saved.get("status") != "ok" or saved.get("collections") != artifact_to_record(a)["collections"]

        todo = [a for a in artifacts if needs_run(a)]
        if todo:
            load_dotenv_key(base_dir)
            if not (os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")):
                print("GEMINI_API_KEY is not set.", file=sys.stderr)
                return 2
            from google import genai

            client = genai.Client()
            models = model_chain()
            loader = ImageLoader(base_dir, args.out / "_image_cache", args.max_side)
            print(f"Analyzing {len(todo)} artifact(s) with {models[0]} (fallbacks: {', '.join(models[1:]) or 'none'})...")
            with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
                futures = {pool.submit(analyze_one, client, models, a, loader, args.max_images): a for a in todo}
                for i, fut in enumerate(as_completed(futures), start=1):
                    rec = fut.result()
                    (art_dir / f"{safe_filename(rec['rizzi_code'])}.json").write_text(
                        json.dumps(rec, indent=2, ensure_ascii=False), encoding="utf-8"
                    )
                    status = rec["status"] if rec["status"] == "ok" else f"ERROR: {rec.get('error', '')[:120]}"
                    print(f"  [{i}/{len(todo)}] {rec['rizzi_code']}: {status}")
        else:
            print("All artifacts already analyzed (use --force to redo).")

    entries = []
    for a in artifacts:
        p = art_dir / f"{safe_filename(a.rizzi_code)}.json"
        if not p.exists():
            continue
        record = json.loads(p.read_text(encoding="utf-8"))
        entry = build_entry(record, weights)
        write_artifact_csv(art_dir / f"{safe_filename(a.rizzi_code)}.csv", record, entry["scores"])
        entries.append(entry)

    ranked = rank(entries, args.rank_by)
    write_ranking_csv(args.out / "ranking.csv", ranked)
    generated = datetime.now().strftime("%Y-%m-%d %H:%M")
    write_html_report(args.out / "ranking.html", ranked, base_dir, generated)
    (args.out / "ranking.json").write_text(json.dumps(ranked, indent=2, ensure_ascii=False), encoding="utf-8")

    failed = sum(1 for e in ranked if e["scores"]["status"] not in ("ok", "single_survey"))
    print(f"Wrote {args.out / 'ranking.csv'}, ranking.html and {len(entries)} per-artifact CSV/JSON files.")
    if failed:
        print(f"{failed} artifact(s) failed; rerun to retry only those.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
