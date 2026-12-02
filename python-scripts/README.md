# Python scripts

## Deterioration ranking (`rank_deterioration.py`)

Pairs the older PreserVenice photos of each artifact (by Rizzi code) with the newly collected ones.
A Gemini vision model grades every pattern from the **ICOMOS-ISCS Illustrated Glossary on Stone
Deterioration Patterns** on each dated photo set. The script then ranks the artifacts by how much
they deteriorated, so you know which ones to target first.

### Setup

Requires Python 3.9 or newer.

```bash
cd python-scripts
python -m venv .venv && . .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
export GEMINI_API_KEY=...                         # or put GEMINI_API_KEY in the repo's .env
```

The model chain matches the app's Lens endpoint: `gemini-3.8-flash`, then `gemini-3.6-flash`, then
`gemini-3.5-flash-lite`. You can override it with `GEMINI_MODEL` and `GEMINI_FALLBACK_MODELS`
(comma-separated). The script makes one model call per artifact.

### Input manifest

The manifest is a JSON list, or `{"artifacts": [...]}`. Each artifact has its Rizzi code and one
collection per survey year (see `example_manifest.json`):

```json
{
  "rizzi_code": "SM-0001",
  "title": "optional",
  "collections": [
    { "year": 2009, "label": "PreserVenice survey", "images": ["photos/2009/SM-0001_a.jpg"] },
    { "year": 2026, "images": ["photos/2026/SM-0001_1.jpg", "https://.../SM-0001_2.jpg"] }
  ]
}
```

- Image paths are resolved relative to the manifest file. `http(s)` URLs are downloaded and cached.
- Collections can be in any order and are sorted by year. Missing years are fine, and collections
  with no images are ignored.
- All collections are sent to the model, oldest first. The score compares the **earliest** set with
  the **latest** set. Severities for the years in between are kept in the per-artifact CSV.
- An artifact with a single collection still gets a condition assessment. It is listed after all
  the compared artifacts.

### Run

```bash
python rank_deterioration.py manifest.json --dry-run          # check the manifest and image paths, no API calls
python rank_deterioration.py manifest.json --out results      # analyze and rank
python rank_deterioration.py manifest.json --out results --report-only --rank-by rate   # re-rank, no API calls
```

Runs can be resumed. An artifact that already has a successful result is skipped. Failed
artifacts, and artifacts whose photo sets changed, are re-analyzed on the next run. Use `--force`
to redo everything, or `--only CODE1,CODE2` to redo specific artifacts.

Other options:

- `--workers`: number of parallel calls (default 4)
- `--max-images`: photos sent per collection (default 4)
- `--max-side`: photos are downscaled to this many pixels on the long side (default 1600) to keep costs down
- `--family-weights`: override the family weights, e.g. `"detachment=2,biological_colonization=0.5"`

### Outputs

| File | Contents |
|---|---|
| `results/artifacts/<rizzi_code>.json` | Full model assessment, the images sent, and the model used |
| `results/artifacts/<rizzi_code>.csv` | One row per deterioration pattern: family, location, baseline and latest severity, change (new / worsened / stable / improved / resolved), evidence, and a severity column per survey year |
| `results/ranking.csv` | The ranked list: scores, years elapsed, and all degradation forms in one column, e.g. `Scaling (new, 0->2); Black crust (worsened, 1->3)` |
| `results/ranking.html` | The ranked list with the earlier and latest photos beside each artifact's degradation forms |
| `results/ranking.json` | Everything above in machine-readable form |

### Scoring

The model grades each pattern from 0 to 4: absent, slight, moderate, severe, very severe/structural.

- **deterioration_score** (default ranking): the sum over patterns of
  `family_weight × max(0, latest − baseline)`. A pattern only counts if its area is visible in both
  photo sets, so a cropped or hidden area does not count as damage.
- **rate_per_decade**: `deterioration_score` divided by the years between the two sets, times 10.
  Use it with `--rank-by rate`.
- **current_severity_score**: how bad the artifact is now, as `family_weight × latest severity`.
  Use it with `--rank-by current`.
- **Family weights** (default): detachment 1.5, material loss 1.4, crack & deformation 1.3,
  biological colonization 0.8, discoloration & deposit 0.6. Irreversible loss of original stone
  outranks surface changes that can usually be cleaned.

Each artifact is also flagged with `urgent_risk`, `comparable_views` (whether the framing and
lighting are similar enough to compare), and `same_object`.

### Caveats

These are model estimates, not a conservator's survey. Treat the ranking as a triage list. Check
the top entries by eye, starting with any marked `views differ` or `different object?`. Differences
in lighting, angle and resolution between old and new photos are the main source of error.

### Tests

```bash
python -m unittest discover tests     # stubbed model, no API key needed
```
