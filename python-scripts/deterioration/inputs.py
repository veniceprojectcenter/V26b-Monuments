"""Load the artifact manifest and resolve each image to bytes ready for the model."""

from __future__ import annotations

import hashlib
import io
import json
import mimetypes
import urllib.request
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Optional

try:
    from PIL import Image, ImageOps

    HAVE_PIL = True
except ImportError:  # Pillow is optional; without it images are sent as-is
    HAVE_PIL = False


@dataclass
class Collection:
    id: str  # "c1", "c2", ... in chronological order
    year: int
    label: str
    images: list[str]  # original references (paths or URLs) as given in the manifest


@dataclass
class Artifact:
    rizzi_code: str
    title: str = ""
    collections: list[Collection] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    @property
    def baseline(self) -> Optional[Collection]:
        return self.collections[0] if self.collections else None

    @property
    def latest(self) -> Optional[Collection]:
        return self.collections[-1] if self.collections else None


class ManifestError(ValueError):
    pass


def load_manifest(path: Path) -> list[Artifact]:
    """Parse the input JSON.

    Accepted shape (a bare list, or {"artifacts": [...]}):

        [
          {
            "rizzi_code": "SM-0123",
            "title": "optional display name",
            "collections": [
              {"year": 2009, "label": "PreserVenice survey", "images": ["old/sm0123_a.jpg"]},
              {"year": 2026, "images": ["new/sm0123_1.jpg", "https://.../sm0123_2.jpg"]}
            ]
          }
        ]

    Image paths are resolved relative to the manifest file. Collections may be in any order and
    are sorted by year; collections without images are dropped. Extra keys are kept and copied
    into the outputs.
    """
    raw = json.loads(path.read_text(encoding="utf-8"))
    items = raw.get("artifacts") if isinstance(raw, dict) else raw
    if not isinstance(items, list):
        raise ManifestError("Manifest must be a list of artifacts or an object with an 'artifacts' list.")

    artifacts: list[Artifact] = []
    seen: set[str] = set()
    for idx, item in enumerate(items):
        if not isinstance(item, dict):
            raise ManifestError(f"Artifact #{idx} is not an object.")
        code = str(item.get("rizzi_code") or item.get("rizzi") or item.get("code") or "").strip()
        if not code:
            raise ManifestError(f"Artifact #{idx} has no 'rizzi_code'.")
        if code in seen:
            raise ManifestError(f"Duplicate rizzi_code '{code}'. Merge its collections into one entry.")
        seen.add(code)

        cols_raw = item.get("collections") or []
        parsed: list[tuple[int, str, list[str]]] = []
        for c in cols_raw:
            try:
                year = int(c["year"])
            except (KeyError, TypeError, ValueError):
                raise ManifestError(f"{code}: every collection needs an integer 'year'.") from None
            images = [str(i) for i in (c.get("images") or []) if str(i).strip()]
            if images:
                parsed.append((year, str(c.get("label") or year), images))

        parsed.sort(key=lambda t: t[0])
        collections = [
            Collection(id=f"c{i + 1}", year=year, label=label, images=images)
            for i, (year, label, images) in enumerate(parsed)
        ]
        extra = {k: v for k, v in item.items() if k not in {"rizzi_code", "rizzi", "code", "title", "collections"}}
        artifacts.append(Artifact(rizzi_code=code, title=str(item.get("title") or ""), collections=collections, extra=extra))
    return artifacts


def is_url(ref: str) -> bool:
    return ref.startswith("http://") or ref.startswith("https://")


def resolve_local(ref: str, base_dir: Path) -> Path:
    p = Path(ref)
    return p if p.is_absolute() else (base_dir / p)


@dataclass
class LoadedImage:
    ref: str
    data: bytes
    mime_type: str


class ImageLoader:
    """Reads local files or downloads URLs (cached on disk) and downsizes them to save tokens."""

    def __init__(self, base_dir: Path, cache_dir: Path, max_side: int = 1600):
        self.base_dir = base_dir
        self.cache_dir = cache_dir
        self.max_side = max_side

    def _read_raw(self, ref: str) -> tuple[bytes, str]:
        if is_url(ref):
            self.cache_dir.mkdir(parents=True, exist_ok=True)
            cached = self.cache_dir / hashlib.sha256(ref.encode()).hexdigest()
            if not cached.exists():
                req = urllib.request.Request(ref, headers={"User-Agent": "preservenice-deterioration/1.0"})
                with urllib.request.urlopen(req, timeout=60) as resp:
                    cached.write_bytes(resp.read())
            mime = mimetypes.guess_type(ref.split("?")[0])[0] or "image/jpeg"
            return cached.read_bytes(), mime
        path = resolve_local(ref, self.base_dir)
        if not path.exists():
            raise FileNotFoundError(f"Image not found: {path}")
        return path.read_bytes(), mimetypes.guess_type(path.name)[0] or "image/jpeg"

    def load(self, ref: str) -> LoadedImage:
        data, mime = self._read_raw(ref)
        if HAVE_PIL:
            with Image.open(io.BytesIO(data)) as img:
                img = ImageOps.exif_transpose(img).convert("RGB")
                img.thumbnail((self.max_side, self.max_side))
                out = io.BytesIO()
                img.save(out, format="JPEG", quality=88)
                return LoadedImage(ref=ref, data=out.getvalue(), mime_type="image/jpeg")
        return LoadedImage(ref=ref, data=data, mime_type=mime)
