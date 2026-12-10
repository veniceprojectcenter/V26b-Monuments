"""ICOMOS-ISCS Illustrated Glossary on Stone Deterioration Patterns (Vergès-Belmin, 2008).

The five families and their terms, as shown on the reference chart. Each term gets a stable
snake_case id that the model must use, so results can be aggregated across artifacts.
"""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class Pattern:
    id: str
    name: str  # English term
    family: str
    parent: str | None = None  # set for sub-terms (e.g. "star crack" -> "crack")


FAMILIES: dict[str, str] = {
    "crack_deformation": "Crack & deformation",
    "detachment": "Detachment",
    "material_loss": "Features induced by material loss",
    "discoloration_deposit": "Discoloration & deposit",
    "biological_colonization": "Biological colonization",
}

# Default family weights for the priority score. Irreversible loss of original material
# (detachment, material loss, cracking) outranks surface changes that can usually be cleaned.
# Override with --family-weights on the command line.
DEFAULT_FAMILY_WEIGHTS: dict[str, float] = {
    "crack_deformation": 1.3,
    "detachment": 1.5,
    "material_loss": 1.4,
    "discoloration_deposit": 0.6,
    "biological_colonization": 0.8,
}

_P = Pattern
PATTERNS: list[Pattern] = [
    # 1. Crack & deformation
    _P("crack", "Crack", "crack_deformation"),
    _P("fracture", "Fracture", "crack_deformation", "crack"),
    _P("star_crack", "Star crack", "crack_deformation", "crack"),
    _P("hair_crack", "Hair crack", "crack_deformation", "crack"),
    _P("craquele", "Craquelé", "crack_deformation", "crack"),
    _P("splitting", "Splitting", "crack_deformation", "crack"),
    _P("deformation", "Deformation", "crack_deformation"),
    # 2. Detachment
    _P("blistering", "Blistering", "detachment"),
    _P("bursting", "Bursting", "detachment"),
    _P("delamination", "Delamination", "detachment"),
    _P("exfoliation", "Exfoliation", "detachment", "delamination"),
    _P("disintegration", "Disintegration", "detachment"),
    _P("crumbling", "Crumbling", "detachment", "disintegration"),
    _P("granular_disintegration", "Granular disintegration", "detachment", "disintegration"),
    _P("powdering", "Powdering / chalking", "detachment", "granular_disintegration"),
    _P("sanding", "Sanding", "detachment", "granular_disintegration"),
    _P("sugaring", "Sugaring", "detachment", "granular_disintegration"),
    _P("fragmentation", "Fragmentation", "detachment"),
    _P("splintering", "Splintering", "detachment", "fragmentation"),
    _P("chipping", "Chipping", "detachment", "fragmentation"),
    _P("peeling", "Peeling", "detachment"),
    _P("scaling", "Scaling", "detachment"),
    _P("flaking", "Flaking", "detachment", "scaling"),
    _P("contour_scaling", "Contour scaling", "detachment", "scaling"),
    # 3. Features induced by material loss
    _P("alveolization", "Alveolization", "material_loss"),
    _P("coving", "Coving", "material_loss", "alveolization"),
    _P("erosion", "Erosion", "material_loss"),
    _P("differential_erosion", "Differential erosion", "material_loss", "erosion"),
    _P("loss_of_components", "Loss of components", "material_loss", "erosion"),
    _P("loss_of_matrix", "Loss of matrix", "material_loss", "erosion"),
    _P("rounding", "Rounding", "material_loss", "erosion"),
    _P("roughening", "Roughening", "material_loss", "erosion"),
    _P("mechanical_damage", "Mechanical damage", "material_loss"),
    _P("impact_damage", "Impact damage", "material_loss", "mechanical_damage"),
    _P("cut", "Cut", "material_loss", "mechanical_damage"),
    _P("scratch", "Scratch", "material_loss", "mechanical_damage"),
    _P("abrasion", "Abrasion", "material_loss", "mechanical_damage"),
    _P("keying", "Keying", "material_loss", "mechanical_damage"),
    _P("microkarst", "Microkarst", "material_loss"),
    _P("missing_part", "Missing part", "material_loss"),
    _P("gap", "Gap", "material_loss", "missing_part"),
    _P("perforation", "Perforation", "material_loss"),
    _P("pitting", "Pitting", "material_loss"),
    # 4. Discoloration & deposit
    _P("crust", "Crust", "discoloration_deposit"),
    _P("black_crust", "Black crust", "discoloration_deposit", "crust"),
    _P("salt_crust", "Salt crust", "discoloration_deposit", "crust"),
    _P("deposit", "Deposit", "discoloration_deposit"),
    _P("discoloration", "Discoloration", "discoloration_deposit"),
    _P("colouration", "Colouration", "discoloration_deposit", "discoloration"),
    _P("bleaching", "Bleaching", "discoloration_deposit", "discoloration"),
    _P("moist_area", "Moist area", "discoloration_deposit", "discoloration"),
    _P("staining", "Staining", "discoloration_deposit", "discoloration"),
    _P("efflorescence", "Efflorescence", "discoloration_deposit"),
    _P("encrustation", "Encrustation", "discoloration_deposit"),
    _P("concretion", "Concretion", "discoloration_deposit", "encrustation"),
    _P("film", "Film", "discoloration_deposit"),
    _P("glossy_aspect", "Glossy aspect", "discoloration_deposit"),
    _P("graffiti", "Graffiti", "discoloration_deposit"),
    _P("patina", "Patina", "discoloration_deposit"),
    _P("iron_rich_patina", "Iron-rich patina", "discoloration_deposit", "patina"),
    _P("oxalate_patina", "Oxalate patina", "discoloration_deposit", "patina"),
    _P("soiling", "Soiling", "discoloration_deposit"),
    _P("subflorescence", "Subflorescence", "discoloration_deposit"),
    # 5. Biological colonization
    _P("biological_colonization", "Biological colonization", "biological_colonization"),
    _P("alga", "Alga", "biological_colonization"),
    _P("lichen", "Lichen", "biological_colonization"),
    _P("moss", "Moss", "biological_colonization"),
    _P("mould", "Mould", "biological_colonization"),
    _P("plant", "Plant", "biological_colonization"),
]

PATTERNS_BY_ID: dict[str, Pattern] = {p.id: p for p in PATTERNS}

# 0-4 severity scale used for every pattern (the glossary itself names patterns, not grades)
SEVERITY_SCALE: dict[int, str] = {
    0: "absent",
    1: "slight - small, localized, surface only",
    2: "moderate - clearly visible over part of the object, no loss of form",
    3: "severe - widespread, or causing loss of carved detail / original surface",
    4: "very severe - structural, loss of parts, or imminent risk of further loss",
}


def glossary_prompt_block() -> str:
    """Render the glossary as a compact list for the model prompt."""
    lines: list[str] = []
    for fam_id, fam_name in FAMILIES.items():
        lines.append(f"{fam_name} [{fam_id}]:")
        for p in PATTERNS:
            if p.family != fam_id:
                continue
            indent = "    " if p.parent else "  "
            lines.append(f"{indent}- {p.id}: {p.name}")
    return "\n".join(lines)
