"""Fetch the pinned Hampe release; import only verified, unmodified font files.

Python 3.10+, standard library only. Does not install fonts into the OS.
"""
import argparse
import hashlib
import json
import shutil
import tempfile
import urllib.request
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets/fonts/hampe"


def checksum(file):
    digest = hashlib.sha256()
    with file.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def relative(name):
    path = PurePosixPath(name)
    if path.is_absolute() or ".." in path.parts or "\\" in name or ":" in name:
        raise ValueError(f"Unsafe manifest path: {name}")
    return Path(*path.parts)


def verify(file, entry):
    if file.is_symlink() or not file.is_file():
        raise ValueError(f"Missing file or symlink: {entry['file']}")
    if file.stat().st_size != entry["bytes"] or checksum(file) != entry["sha256"]:
        raise ValueError(f"Size/SHA-256 mismatch: {entry['file']}")


def verify_notices(assets, manifest):
    for entry in manifest["notices"]:
        verify(assets / relative(entry["file"]), entry)


def verify_exports(assets, manifest):
    verify_notices(assets, manifest)
    exports = assets / "exports"
    if exports.is_symlink():
        raise ValueError("exports must not be a symlink")
    expected = {entry["file"] for entry in manifest["fonts"]}
    actual = {p.relative_to(exports).as_posix() for p in exports.rglob("*") if p.is_file() or p.is_symlink()}
    if actual != expected:
        raise ValueError("Font exports are missing or contain unexpected files; run npm run fetch:fonts on a clean exports directory")
    for entry in manifest["fonts"]:
        file = exports / relative(entry["file"])
        if file.parent.is_symlink():
            raise ValueError("Font directories must not be symlinks")
        verify(file, entry)


def import_archive(archive, assets, manifest):
    # Check the whole archive and bundled notices before publishing any font files.
    source = {**manifest["source"], "file": archive.name}
    verify(archive, source)
    verify_notices(assets, manifest)
    exports = assets / "exports"
    if exports.exists() or exports.is_symlink():
        verify_exports(assets, manifest)
        return
    with zipfile.ZipFile(archive) as bundle, tempfile.TemporaryDirectory(prefix=".import-", dir=assets) as temp:
        stage = Path(temp)
        for entry in manifest["notices"] + manifest["fonts"]:
            relative(entry["archivePath"])
            data = bundle.read(entry["archivePath"])
            if len(data) != entry["bytes"] or hashlib.sha256(data).hexdigest() != entry["sha256"]:
                raise ValueError(f"Archive member mismatch: {entry['file']}")
            if entry in manifest["fonts"]:
                file = stage / relative(entry["file"])
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_bytes(data)
        # Same filesystem: only the fully validated set becomes visible.
        stage.rename(exports)
    verify_exports(assets, manifest)


def fetch_archive(cache, manifest):
    source = manifest["source"]
    if cache.exists():
        verify(cache, {**source, "file": cache.name})
        return
    cache.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=cache.parent, delete=False) as stream:
        temp = Path(stream.name)
    try:
        request = urllib.request.Request(source["url"], headers={"User-Agent": "Hachure-font-import"})
        with urllib.request.urlopen(request, timeout=60) as response, temp.open("wb") as output:
            shutil.copyfileobj(response, output)
        verify(temp, {**source, "file": cache.name})
        temp.replace(cache)
    finally:
        temp.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive", type=Path, help="Use an existing official ZIP instead of downloading")
    parser.add_argument("--check", action="store_true", help="Verify local exports offline; never download or write")
    args = parser.parse_args()
    manifest = json.loads((ASSETS / "manifest.json").read_text())
    if args.check:
        verify_exports(ASSETS, manifest)
    else:
        archive = args.archive or ROOT / "work/hampe" / Path(manifest["source"]["url"]).name
        if not args.archive:
            fetch_archive(archive, manifest)
        import_archive(archive, ASSETS, manifest)
    print(f"Verified {len(manifest['fonts'])} font files and {len(manifest['notices'])} notices for Hampe {manifest['version']}. No OS font installation performed.")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, zipfile.BadZipFile, KeyError) as error:
        raise SystemExit(str(error)) from error
