"""Write per-artifact CSVs, the ranked CSV, and an HTML report with photos beside each form."""

from __future__ import annotations

import csv
import html
import os
from pathlib import Path
from typing import Any

from .inputs import is_url, resolve_local
from .scoring import forms_label

CHANGE_COLORS = {
    "new": "#b91c1c",
    "worsened": "#ea580c",
    "stable": "#64748b",
    "improved": "#15803d",
    "resolved": "#15803d",
    "single_survey": "#0369a1",
}


def safe_filename(code: str) -> str:
    return "".join(ch if ch.isalnum() or ch in "-_." else "_" for ch in code) or "artifact"


def write_artifact_csv(path: Path, record: dict[str, Any], scores: dict[str, Any]) -> None:
    col_ids = [c["id"] for c in record["collections"]]
    col_years = {c["id"]: c["year"] for c in record["collections"]}
    header = [
        "rizzi_code", "pattern_id", "pattern", "family", "location",
        "baseline_year", "baseline_severity", "latest_year", "latest_severity",
        "change", "weighted_delta", "evidence",
    ] + [f"severity_{col_years[c]}" for c in col_ids]
    with path.open("w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(header)
        for f in scores.get("findings", []):
            w.writerow(
                [
                    record["rizzi_code"], f["pattern_id"], f["pattern"], f["family"], f["location"],
                    scores.get("baseline_year"), f["baseline_severity"], scores.get("latest_year"), f["latest_severity"],
                    f["change"], f["weighted_delta"], f["evidence"],
                ]
                + [f["grades"].get(c, "") for c in col_ids]
            )


RANKING_HEADER = [
    "rank", "rizzi_code", "title", "status", "baseline_year", "latest_year", "years_elapsed",
    "deterioration_score", "rate_per_decade", "current_severity_score",
    "overall_baseline", "overall_latest", "n_new_patterns", "n_worsened_patterns",
    "urgent_risk", "confidence", "comparable_views", "degradation_forms", "summary", "model", "error",
]


def write_ranking_csv(path: Path, ranked: list[dict[str, Any]]) -> None:
    with path.open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=RANKING_HEADER)
        w.writeheader()
        for e in ranked:
            s = e["scores"]
            w.writerow(
                {
                    "rank": e["rank"],
                    "rizzi_code": e["rizzi_code"],
                    "title": e.get("title", ""),
                    "status": s.get("status"),
                    "baseline_year": s.get("baseline_year"),
                    "latest_year": s.get("latest_year"),
                    "years_elapsed": s.get("years_elapsed"),
                    "deterioration_score": s.get("deterioration_score"),
                    "rate_per_decade": s.get("rate_per_decade"),
                    "current_severity_score": s.get("current_severity_score"),
                    "overall_baseline": s.get("overall_baseline"),
                    "overall_latest": s.get("overall_latest"),
                    "n_new_patterns": s.get("n_new_patterns"),
                    "n_worsened_patterns": s.get("n_worsened_patterns"),
                    "urgent_risk": e.get("urgent_risk"),
                    "confidence": e.get("confidence"),
                    "comparable_views": e.get("comparable_views"),
                    "degradation_forms": forms_label(s),
                    "summary": e.get("summary", ""),
                    "model": e.get("model", ""),
                    "error": e.get("error", ""),
                }
            )


def _img_src(ref: str, base_dir: Path, out_dir: Path) -> str:
    if is_url(ref):
        return ref
    return Path(os.path.relpath(resolve_local(ref, base_dir).resolve(), out_dir.resolve())).as_posix()


def write_html_report(path: Path, ranked: list[dict[str, Any]], base_dir: Path, generated_at: str) -> None:
    esc = html.escape
    rows = []
    for e in ranked:
        s = e["scores"]
        cols = e.get("collections") or []
        used = e.get("images_sent") or {}

        def photo_cell(col: dict | None) -> str:
            if not col:
                return '<td class="photo empty">-</td>'
            refs = used.get(col["id"]) or col["images"]
            imgs = "".join(
                f'<a href="{esc(_img_src(r, base_dir, path.parent))}" target="_blank"><img loading="lazy" src="{esc(_img_src(r, base_dir, path.parent))}" alt=""></a>'
                for r in refs[:2]
            )
            return f'<td class="photo"><div class="year">{col["year"]}</div>{imgs}</td>'

        baseline = cols[0] if len(cols) >= 2 else None
        latest = cols[-1] if cols else None

        forms = []
        for f in s.get("findings", []):
            if f["latest_severity"] in (None, 0) and f["change"] not in ("resolved", "improved"):
                continue
            change_key = f["change"].split(" ")[0]
            color = CHANGE_COLORS.get(change_key, "#64748b")
            sev = (
                f"{f['baseline_severity']}&rarr;{f['latest_severity']}"
                if f["baseline_severity"] is not None
                else f"{f['latest_severity']}"
            )
            forms.append(
                f'<li title="{esc(f["evidence"])}"><span class="badge" style="background:{color}">{esc(f["change"])}</span> '
                f'<b>{esc(f["pattern"])}</b> <span class="sev">{sev}</span>'
                f'<div class="meta">{esc(f["family"])} &middot; {esc(f["location"])}</div></li>'
            )
        forms_html = f'<ul class="forms">{"".join(forms)}</ul>' if forms else '<span class="muted">No deterioration recorded</span>'
        if e.get("error"):
            forms_html = f'<span class="err">{esc(e["error"])}</span>'

        score = s.get("deterioration_score")
        flags = []
        if e.get("urgent_risk"):
            flags.append('<span class="flag urgent">urgent</span>')
        if e.get("comparable_views") is False:
            flags.append('<span class="flag">views differ</span>')
        if e.get("same_object") is False:
            flags.append('<span class="flag urgent">different object?</span>')

        rows.append(
            f"""<tr>
<td class="rank">{e['rank']}</td>
<td class="code"><b>{esc(e['rizzi_code'])}</b><div class="muted">{esc(e.get('title', ''))}</div>{''.join(flags)}</td>
{photo_cell(baseline)}{photo_cell(latest)}
<td>{forms_html}<p class="summary">{esc(e.get('summary', ''))}</p></td>
<td class="num"><div class="big">{'' if score is None else score}</div>
<div class="muted">rate/decade: {s.get('rate_per_decade') if s.get('rate_per_decade') is not None else '-'}</div>
<div class="muted">current: {s.get('current_severity_score', '-')}</div>
<div class="muted">confidence: {e.get('confidence', '-')}</div></td>
</tr>"""
        )

    doc = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Deterioration Ranking</title>
<style>
:root {{ --bg:#f8fafc; --fg:#0f172a; --muted:#64748b; --card:#fff; --line:#e2e8f0; }}
@media (prefers-color-scheme: dark) {{ :root {{ --bg:#0b1120; --fg:#e2e8f0; --muted:#94a3b8; --card:#111827; --line:#1f2937; }} }}
body {{ margin:0; padding:24px 16px; font:14px/1.45 system-ui, sans-serif; background:var(--bg); color:var(--fg); }}
h1 {{ font-size:20px; margin:0 0 4px; }}
.wrap {{ max-width:1400px; margin:0 auto; }}
table {{ width:100%; border-collapse:collapse; background:var(--card); }}
th, td {{ border-bottom:1px solid var(--line); padding:10px; vertical-align:top; text-align:left; }}
th {{ position:sticky; top:0; background:var(--card); font-size:12px; text-transform:uppercase; color:var(--muted); }}
.rank {{ font-size:20px; font-weight:700; text-align:center; width:40px; }}
.photo img {{ width:180px; max-width:100%; display:block; margin-bottom:4px; border-radius:6px; }}
.photo .year {{ font-weight:700; margin-bottom:4px; }}
.forms {{ list-style:none; margin:0; padding:0; }}
.forms li {{ margin:0 0 6px; }}
.badge {{ color:#fff; border-radius:999px; padding:1px 8px; font-size:11px; }}
.sev {{ font-family:ui-monospace, monospace; color:var(--muted); }}
.meta, .muted {{ color:var(--muted); font-size:12px; }}
.summary {{ margin:8px 0 0; }}
.big {{ font-size:22px; font-weight:700; }}
.flag {{ display:inline-block; margin-top:4px; margin-right:4px; font-size:11px; border:1px solid var(--muted); border-radius:4px; padding:0 4px; }}
.flag.urgent {{ border-color:#b91c1c; color:#b91c1c; }}
.err {{ color:#b91c1c; }}
.scroll {{ overflow-x:auto; }}
</style></head><body><div class="wrap">
<h1>Deterioration Ranking</h1>
<p class="muted">Generated {esc(generated_at)}. Patterns follow the ICOMOS-ISCS Illustrated Glossary on Stone Deterioration
Patterns; severity 0 (absent) to 4 (very severe). Score = family-weighted increase in severity from the earliest to the latest
photo set. Model output: review before acting on it.</p>
<div class="scroll"><table>
<thead><tr><th>#</th><th>Rizzi code</th><th>Earlier photo</th><th>Latest photo</th><th>Degradation forms</th><th>Score</th></tr></thead>
<tbody>{''.join(rows)}</tbody></table></div></div></body></html>"""
    path.write_text(doc, encoding="utf-8")
