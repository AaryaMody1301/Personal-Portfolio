"""Create and verify a portable, deterministic Hostinger archive."""
import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import tempfile
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED

ROOT = Path(__file__).resolve().parent.parent
RESUME = "assets/docs/AaryaMody_Resume.pdf"
DOCUMENTS = [".htaccess", "robots.txt", "sitemap.xml", "assets/manifest.json",
             RESUME, "assets/js/app.js.LEGAL.txt"]


def digest(data):
    return hashlib.sha256(data).hexdigest()


def source(name):
    parts = name.split("/")
    if any(p in ("", ".", "..") or not re.fullmatch(r"[a-zA-Z0-9_.-]+", p) for p in parts):
        raise ValueError(f"Unsafe path: {name}")
    path = ROOT
    for part in parts:
        path = path / part
        if path.is_symlink() or getattr(path, "is_junction", lambda: False)():
            raise ValueError(f"Link: {name}")
    if not path.is_file() or ROOT not in path.resolve().parents:
        raise ValueError(f"Missing production file: {name}")
    return path.read_bytes()


def package():
    timestamp = datetime.datetime.now(datetime.timezone.utc)
    reports = (ROOT / os.getenv("PORTFOLIO_REPORTS_DIR", "reports/local/" +
                                timestamp.strftime("%Y%m%dT%H%M%S%f-package"))).resolve()
    if ROOT / "reports" not in reports.parents:
        raise ValueError("Package evidence must be within reports/")
    manifest = json.loads(source("assets/manifest.json"))
    files = [item["path"] for item in manifest["pages"] + manifest["assets"]] + DOCUMENTS
    if len(set(name.casefold() for name in files)) != len(files) or "index.html" not in files:
        raise ValueError("Duplicate path or missing root index")
    data = {name: source(name) for name in files}
    if digest(data[RESUME]) != "ee0bcbfad252e33f07b9428b13c76c56b7efe08a261552604d3ae190c1e12115":
        raise ValueError("Authoritative resume bytes changed")
    folders = sorted({p.as_posix() + "/" for name in files
                      for p in Path(name).parents if p != Path(".")})
    modes = {name: stat.S_IFDIR | 0o755 for name in folders}
    modes.update({name: stat.S_IFREG | 0o644 for name in files})
    output = ROOT / "output/portfolio-hostinger.zip"
    output.parent.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temp:
        archive = Path(temp) / output.name
        with ZipFile(archive, "w") as z:
            for name, mode in modes.items():
                entry = ZipInfo(name)
                entry.create_system = 3  # Unix attributes even when built on Windows
                entry.external_attr = (mode << 16) | (16 if entry.is_dir() else 0)
                z.writestr(entry, data.get(name, b""),
                           ZIP_STORED if entry.is_dir() else ZIP_DEFLATED)
        with ZipFile(archive) as z:
            if z.namelist() != list(modes):
                raise ValueError("Wrong ZIP paths or order")
            for entry in z.infolist():
                if (entry.create_system != 3 or entry.external_attr >> 16 != modes[entry.filename]
                        or z.read(entry) != data.get(entry.filename, b"")):
                    raise ValueError(f"Bad permissions or bytes: {entry.filename}")
        os.replace(archive, output)
    report = dict(date=timestamp.isoformat(), scope="package", entries=files,
                  directories=folders, bytes=output.stat().st_size, verified=True,
                  sha256=digest(output.read_bytes()), htmlSHA256=digest(data["index.html"]),
                  manifestSHA256=digest(data["assets/manifest.json"]),
                  fingerprint=digest(data["index.html"] + data["assets/manifest.json"]))
    reports.mkdir(parents=True, exist_ok=True)
    (reports / "package.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf8")
    print(f"{output}: {len(files)} files (0644), {len(folders)} directories (0755), SHA256 {report['sha256']}")


if __name__ == "__main__":
    package()
