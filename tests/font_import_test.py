"""Exercise import failure boundaries without network access or full binaries."""
import hashlib
import importlib.util
import tempfile
import unittest
import zipfile
from pathlib import Path

spec = importlib.util.spec_from_file_location("font_import", Path(__file__).resolve().parents[1] / "scripts/fetch-fonts.py")
importer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(importer)


class FontImportTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.assets = self.root / "assets"
        self.assets.mkdir()
        self.archive = self.root / "fonts.zip"
        self.font = b"fixture-font-original-bytes"
        self.notice = b"fixture-original-license"
        (self.assets / "OFL.txt").write_bytes(self.notice)
        def entry(name, archive, data):
            return {"file": name, "archivePath": archive, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
        self.manifest = {"notices": [entry("OFL.txt", "bundle/OFL.txt", self.notice)],
                         "fonts": [entry("ttf/Font.ttf", "bundle/dist/Font.ttf", self.font)]}
        self.write_archive()

    def write_archive(self, notice=None):
        with zipfile.ZipFile(self.archive, "w") as bundle:
            bundle.writestr("bundle/OFL.txt", self.notice if notice is None else notice)
            bundle.writestr("bundle/dist/Font.ttf", self.font)
            bundle.writestr("../../unselected.ttf", b"not imported")
        self.manifest["source"] = {"bytes": self.archive.stat().st_size, "sha256": importer.checksum(self.archive)}

    def test_corrupt_archive_preserves_existing_files(self):
        exports = self.assets / "exports"
        exports.mkdir()
        (exports / "user-file").write_bytes(b"keep")
        self.archive.write_bytes(b"corrupt")
        with self.assertRaisesRegex(ValueError, "SHA-256 mismatch"):
            importer.import_archive(self.archive, self.assets, self.manifest)
        self.assertEqual((exports / "user-file").read_bytes(), b"keep")
        self.assertEqual(list(exports.iterdir()), [exports / "user-file"])

    def test_modified_or_missing_license_prevents_import(self):
        (self.assets / "OFL.txt").write_bytes(b"changed")
        with self.assertRaisesRegex(ValueError, "SHA-256 mismatch"):
            importer.import_archive(self.archive, self.assets, self.manifest)
        self.assertFalse((self.assets / "exports").exists())
        (self.assets / "OFL.txt").unlink()
        with self.assertRaisesRegex(ValueError, "Missing file"):
            importer.import_archive(self.archive, self.assets, self.manifest)

    def test_wrong_archive_member_cannot_publish_partial_exports(self):
        self.write_archive(notice=b"different license")
        with self.assertRaisesRegex(ValueError, "Archive member mismatch"):
            importer.import_archive(self.archive, self.assets, self.manifest)
        self.assertFalse((self.assets / "exports").exists())
        self.assertEqual(list(self.assets.glob(".import-*")), [])

    def test_valid_import_is_repeatable_and_selective(self):
        importer.import_archive(self.archive, self.assets, self.manifest)
        file = self.assets / "exports/ttf/Font.ttf"
        self.assertEqual(file.read_bytes(), self.font)
        before = file.stat().st_mtime_ns
        importer.import_archive(self.archive, self.assets, self.manifest)
        importer.verify_exports(self.assets, self.manifest)
        self.assertEqual(file.stat().st_mtime_ns, before)
        self.assertFalse((self.root / "unselected.ttf").exists())
        file.write_bytes(b"user changed font")
        with self.assertRaisesRegex(ValueError, "SHA-256 mismatch"):
            importer.import_archive(self.archive, self.assets, self.manifest)
        self.assertEqual(file.read_bytes(), b"user changed font")

    def test_export_symlink_and_manifest_traversal_are_rejected(self):
        target = self.root / "outside"
        target.mkdir()
        (self.assets / "exports").symlink_to(target, target_is_directory=True)
        with self.assertRaisesRegex(ValueError, "symlink"):
            importer.import_archive(self.archive, self.assets, self.manifest)
        for path in ["../../outside", "/absolute", "ttf\\file", "C:/absolute"]:
            with self.assertRaisesRegex(ValueError, "Unsafe manifest path"):
                importer.relative(path)
