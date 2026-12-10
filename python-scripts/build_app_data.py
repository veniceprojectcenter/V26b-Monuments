#!/usr/bin/env python3
"""Build the app's per-artwork data from preservenice.org and the deterioration ranking.

  python build_app_data.py                                   # preservenice.org details only
  python build_app_data.py --ranking results/ranking.json --csv results/status_scores.csv

Writes src/data/preserveniceRecords.json and src/data/conditionScores.json, keyed by Rizzi code.
An artwork needs restoration/preservation if the model flags urgent risk or grades its latest
overall condition at --min-condition or worse (default 3 = severe).
"""
import argparse, csv, json, re, urllib.request
from pathlib import Path

SITE = "https://preservenice.org/"
DATA = Path(__file__).resolve().parent.parent / "src" / "data"
FAMILIES = ["Crack & deformation", "Detachment", "Features induced by material loss",
            "Discoloration & deposit", "Biological colonization"]


def norm(code):
    return re.sub(r"[^A-Z0-9]", "", str(code or "").upper())


def fetch(path):
    req = urllib.request.Request(SITE + path, headers={"User-Agent": "preservenice-app-data/1.0"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def details(rec):
    """Same fields, labels and order as the information table on preservenice.org."""
    d = rec.get("data") or {}
    s = rec.get("survey2026") or {}
    rows = []

    def add(label, value):
        if value not in (None, ""):
            rows.append({"label": label, "value": str(value)})

    h, w, dia = d.get("height_cm"), d.get("width_cm"), d.get("diameter_cm")
    dims = f"{h} × {w} cm" if h and w else next((f"{x} cm" for x in (dia, h, w) if x), "")
    add("Type", d.get("type") or s.get("subtype"))
    add("Year", d.get("exact_year_if_known") or d.get("approximate_year"))
    add("Material", d.get("material"))
    add("Dimensions", dims)
    add("Code", d.get("rizzi_code"))
    add("Inscription", d.get("inscription"))
    add("Translation", d.get("inscription_english"))
    for label, key in (("Building", "building"), ("Crest", "crest"), ("Lid", "lid"), ("Access", "access")):
        add(label, d.get(key))
    for row in (rec.get("survey2025") or {}).get("rows") or []:
        add(row.get("label"), row.get("value"))
    add("Surveyor notes", (rec.get("monuments2026") or {}).get("notes"))
    add("3D model captured", (rec.get("monuments2026") or {}).get("model3d"))
    add("Source", d.get("bibliography"))

    photos = []
    for i in rec.get("images") or []:
        url = i.get("medium") or i.get("original") or i.get("url") or i.get("thumb")
        if url:
            photos.append({"year": i.get("year"), "url": url if url.startswith("http") else SITE + url})
    return rows, photos


def preservenice_records(codes):
    out = {}
    for layer in fetch("data/layers.json")["layers"]:
        for rec in fetch(layer["file"]).values():
            code = norm((rec.get("data") or {}).get("rizzi_code"))
            if code not in codes:
                continue
            rows, photos = details(rec)
            have = out.setdefault(code, {"rows": [], "photos": []})
            labels = {r["label"] for r in have["rows"]}
            have["rows"] += [r for r in rows if r["label"] not in labels]
            have["photos"] += [p for p in photos if p not in have["photos"]]
    return out


def condition_scores(ranking, min_condition):
    out = {}
    for e in ranking:
        s = e["scores"]
        if s.get("status") not in ("ok", "single_survey"):
            continue  # failed artworks stay unscored; rerun the ranking to fill them in
        fam = {f: 0 for f in FAMILIES}
        for f in s["findings"]:
            fam[f["family"]] = max(fam[f["family"]], f["latest_severity"] or 0)
        latest = s.get("overall_latest")
        out[norm(e["rizzi_code"])] = {
            "code": e["rizzi_code"],
            "needsRestoration": bool(e.get("urgent_risk")) or (latest or 0) >= min_condition,
            "urgentRisk": bool(e.get("urgent_risk")),
            "overallBaseline": s.get("overall_baseline"),
            "overallLatest": latest,
            "deteriorationScore": s.get("deterioration_score"),
            "ratePerDecade": s.get("rate_per_decade"),
            "currentSeverityScore": s.get("current_severity_score"),
            "families": fam,
            "confidence": e.get("confidence"),
            "summary": e.get("summary", ""),
        }
    return out


def write_csv(path, scores):
    cols = [("needs_restoration", "needsRestoration"), ("urgent_risk", "urgentRisk"),
            ("overall_condition_old", "overallBaseline"), ("overall_condition_2026", "overallLatest"),
            ("deterioration_score", "deteriorationScore"), ("rate_per_decade", "ratePerDecade"),
            ("current_severity_score", "currentSeverityScore")]
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["code"] + [c for c, _ in cols] + FAMILIES + ["confidence"])
        for key in sorted(scores):
            v = scores[key]
            w.writerow([v["code"]] + [v[k] for _, k in cols] + [v["families"][f] for f in FAMILIES] + [v["confidence"]])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--ranking", type=Path, help="ranking.json from rank_deterioration.py")
    ap.add_argument("--csv", type=Path, help="write one row of status scores per code")
    ap.add_argument("--min-condition", type=int, default=3)
    args = ap.parse_args()

    artworks = json.loads((DATA.parent.parent / "public/assets/aistudio/artworks_4421841a.json").read_text("utf-8"))
    records = preservenice_records({norm(a["properties"].get("monument_code")) for a in artworks} - {""})
    scores = condition_scores(json.loads(args.ranking.read_text("utf-8")), args.min_condition) if args.ranking else {}

    dump = lambda name, obj: (DATA / name).write_text(json.dumps(obj, ensure_ascii=False, sort_keys=True) + "\n", "utf-8")
    dump("preserveniceRecords.json", records)
    dump("conditionScores.json", scores)
    if args.csv:
        write_csv(args.csv, scores)
    print(f"{len(records)} preservenice records, {len(scores)} scored, "
          f"{sum(v['needsRestoration'] for v in scores.values())} need restoration/preservation.")


if __name__ == "__main__":
    main()
