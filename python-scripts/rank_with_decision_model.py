#!/usr/bin/env python3
"""rank_deterioration.py, but grading with a decision model on OpenRouter's Decisions API.

Same manifest, glossary, severity scale, scoring and reports. Each dated photo set is graded on
its own, so one year's photos cannot sway the other's grade. A decision model returns grades only,
so the summary text is assembled from them, and only the common glossary patterns are asked.

  export OPENROUTER_API_KEY=...      # or put it in a .env beside the manifest
  python rank_with_decision_model.py manifest.json --out results
"""
import argparse, base64, io, json, os, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path

from PIL import Image

from deterioration.glossary import DEFAULT_FAMILY_WEIGHTS, PATTERNS_BY_ID, SEVERITY_SCALE
from deterioration.inputs import ImageLoader, load_manifest
from deterioration.report import safe_filename, write_artifact_csv, write_html_report, write_ranking_csv
from deterioration.scoring import rank, score_artifact

URL = "https://openrouter.ai/api/alpha/decisions"
ASKED = ["crack", "delamination", "scaling", "flaking", "granular_disintegration", "fragmentation",
         "erosion", "missing_part", "mechanical_damage", "pitting", "black_crust", "soiling", "deposit",
         "discoloration", "efflorescence", "graffiti", "biological_colonization", "plant"]
LEVELS = [SEVERITY_SCALE[i] for i in range(5)]


def api_key(manifest: Path) -> str:
    if os.environ.get("OPENROUTER_API_KEY"):
        return os.environ["OPENROUTER_API_KEY"]
    env = manifest.resolve().parent / ".env"
    for line in env.read_text().splitlines() if env.is_file() else []:
        k, _, v = line.partition("=")
        if k.strip() == "OPENROUTER_API_KEY":
            return v.strip()
    sys.exit("OPENROUTER_API_KEY is not set.")


def decide(key, model, state, questions):
    body = json.dumps({"model": model, "state": state, "questions": questions}).encode()
    headers = {"Authorization": f"Bearer {key}", "Content-Type": "application/json"}
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(URL, body, headers), timeout=180) as r:
                return json.load(r)
        except urllib.error.HTTPError as err:
            msg = f"HTTP {err.code}: {err.read().decode(errors='replace')[:300]}"
            if err.code not in (408, 429, 500, 502, 503, 504):
                raise RuntimeError(msg) from None
        except (urllib.error.URLError, TimeoutError) as err:
            msg = str(err)
        time.sleep(4 * 2 ** attempt)
    raise RuntimeError(msg)


def image_part(loader, ref):
    img = Image.open(io.BytesIO(loader.load(ref).data))
    if min(img.size) < 256:  # some models reject tiny archive scans
        k = 256 / min(img.size)
        img = img.resize((round(img.width * k), round(img.height * k)))
    out = io.BytesIO()
    img.save(out, format="JPEG", quality=85)
    return {"type": "image_url", "image_url": {"url": "data:image/jpeg;base64," + base64.b64encode(out.getvalue()).decode()}}


def questions():
    scale = "Judge only real damage to the carved artwork, not lighting, wetness, angle or photo quality."
    q = {p: {"type": "score", "instructions": f"How severe is '{PATTERNS_BY_ID[p].name}' (ICOMOS-ISCS stone "
             f"deterioration glossary) on the artwork in these photos? {scale}", "criteria": LEVELS} for p in ASKED}
    q["overall"] = {"type": "score", "instructions": f"Overall deterioration of the artwork. {scale}", "criteria": LEVELS}
    q["urgent"] = {"type": "noul", "instructions": "Is there a sign of imminent loss of material or a safety risk?"}
    return q


def analyze(key, model, art, loader, max_images):
    rec = {"rizzi_code": art.rizzi_code, "title": art.title, "extra": art.extra,
           "collections": [{"id": c.id, "year": c.year, "label": c.label, "images": c.images} for c in art.collections],
           "analyzed_at": datetime.now(timezone.utc).isoformat(timespec="seconds"), "model": model}
    try:
        grades, overall, used, parts, conf, urgent, cost = {}, [], {}, {}, [], 0.0, 0.0
        for col in art.collections:
            used[col.id] = col.images[:max_images]
            parts[col.id] = [image_part(loader, r) for r in used[col.id]]
            res = decide(key, model, [f"Photos of one outdoor Venetian sculpture or relief, taken in {col.year}.",
                                      *parts[col.id]], questions())
            cost += res["usage"].get("cost") or 0
            ans = res["answers"]
            for name in ASKED + ["overall"]:
                a = ans[name]
                if a["type"] != "score":
                    raise RuntimeError(f"model declined to grade '{name}'")
                g = {"collection_id": col.id, "severity": max(0, min(4, round(a["score"]))), "visible": True}
                (overall if name == "overall" else grades.setdefault(name, [])).append(g)
                if a.get("confidence") is not None:
                    conf.append(a["confidence"])
            urgent = ans["urgent"].get("noul", 0.0)  # the last, i.e. latest, set wins
        same = None
        if len(art.collections) > 1:
            first, last = art.collections[0].id, art.collections[-1].id
            res = decide(key, model, ["Earlier photo:", parts[first][0], "Later photo:", parts[last][0]],
                         {"same": {"type": "noul", "instructions": "Do the two photos show the same artwork?"}})
            cost += res["usage"].get("cost") or 0
            same = res["answers"]["same"].get("noul", 1.0) >= 0.5
        findings = [{"pattern_id": p, "location": "", "evidence": "", "grades": g}
                    for p, g in grades.items() if any(x["severity"] for x in g)]
        worst = sorted(findings, key=lambda f: -f["grades"][-1]["severity"])[:3]
        main = ", ".join(f"{PATTERNS_BY_ID[f['pattern_id']].name.lower()} {f['grades'][-1]['severity']}/4"
                         for f in worst if f["grades"][-1]["severity"])
        rec.update(status="ok", images_sent=used, cost=cost, assessment={
            "same_object": same, "comparable_views": same, "comparability_notes": "", "image_quality_notes": "",
            "overall_condition": overall, "findings": findings, "urgent_risk": urgent >= 0.5,
            "confidence": round(sum(conf) / len(conf), 2) if conf else 0.0,
            "summary": f"Overall condition {overall[-1]['severity']}/4" + (f"; mainly {main}." if main else ".")})
    except Exception as err:  # noqa: BLE001 - keep going with the other artworks
        rec.update(status="error", error=str(err))
    return rec


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("manifest", type=Path)
    ap.add_argument("--out", type=Path, default=Path("decision-results"))
    ap.add_argument("--model", default="typesafe/jev-1.14")
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--max-images", type=int, default=4)
    ap.add_argument("--only", help="comma-separated Rizzi codes")
    args = ap.parse_args()

    arts = load_manifest(args.manifest)
    if args.only:
        wanted = set(args.only.split(","))
        arts = [a for a in arts if a.rizzi_code in wanted]
    base = args.manifest.resolve().parent
    art_dir = args.out / "artifacts"
    art_dir.mkdir(parents=True, exist_ok=True)
    path = lambda a: art_dir / f"{safe_filename(a.rizzi_code)}.json"
    done = lambda a: path(a).exists() and json.loads(path(a).read_text()).get("status") == "ok"
    todo = [a for a in arts if not done(a)]
    if todo:
        key = api_key(args.manifest)
        loader = ImageLoader(base, base / "_image_cache", 1280)
        with ThreadPoolExecutor(args.workers) as pool:
            futures = [pool.submit(analyze, key, args.model, a, loader, args.max_images) for a in todo]
            for i, fut in enumerate(as_completed(futures), 1):
                rec = fut.result()
                (art_dir / f"{safe_filename(rec['rizzi_code'])}.json").write_text(json.dumps(rec, indent=2))
                print(f"[{i}/{len(todo)}] {rec['rizzi_code']}: {rec['status']} {rec.get('error', '')[:200]}", flush=True)

    entries, cost = [], 0.0
    for a in arts:
        if not path(a).exists():
            continue
        rec = json.loads(path(a).read_text())
        cost += rec.get("cost") or 0
        x = rec.get("assessment") or {}
        scores = score_artifact(rec, DEFAULT_FAMILY_WEIGHTS)
        write_artifact_csv(path(a).with_suffix(".csv"), rec, scores)
        entries.append({"rizzi_code": rec["rizzi_code"], "title": rec.get("title", ""), "collections": rec["collections"],
                        "images_sent": rec.get("images_sent"), "model": rec.get("model", ""), "error": rec.get("error", ""),
                        "urgent_risk": x.get("urgent_risk"), "confidence": x.get("confidence"),
                        "comparable_views": x.get("comparable_views"), "same_object": x.get("same_object"),
                        "summary": x.get("summary", ""), "scores": scores})
    ranked = rank(entries)
    write_ranking_csv(args.out / "ranking.csv", ranked)
    write_html_report(args.out / "ranking.html", ranked, base, datetime.now().strftime("%Y-%m-%d %H:%M"))
    (args.out / "ranking.json").write_text(json.dumps(ranked, indent=2))
    failed = sum(e["scores"]["status"] not in ("ok", "single_survey") for e in ranked)
    print(f"{len(ranked)} artworks, {failed} failed, cost ${cost:.4f}")


if __name__ == "__main__":
    main()
