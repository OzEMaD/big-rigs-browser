from pathlib import Path
import argparse
import zipfile

parser = argparse.ArgumentParser(description="Package a local Big Rigs Steam installation.")
parser.add_argument("winner", type=Path, nargs="?", default=Path(
    "C:/Program Files (x86)/Steam/steamapps/common/Big Rigs Over the Road Racing/Winner"
))
root = parser.parse_args().winner.resolve()
files = [root / name for name in ("CarZ.exe", "Carz.res", "SCENE3D.INI")]
if not (root / "Data").is_dir() or not all(path.is_file() for path in files):
    parser.error("Pass the Winner folder containing CarZ.exe, Carz.res, SCENE3D.INI and Data.")

target = Path(__file__).resolve().with_name("rigs.zip")
temporary = target.with_suffix(".zip.part")
with zipfile.ZipFile(temporary, "w", zipfile.ZIP_DEFLATED, compresslevel=1) as archive:
    for path in files + sorted((root / "Data").rglob("*")):
        if path.is_file() and path.resolve().is_relative_to(root):
            method = zipfile.ZIP_STORED if path.suffix.lower() == ".res" else zipfile.ZIP_DEFLATED
            archive.write(path, path.relative_to(root).as_posix(), compress_type=method)
with zipfile.ZipFile(temporary) as archive:
    if archive.testzip() is not None:
        raise ValueError("Game archive failed verification")
temporary.replace(target)
print("Ready:", target)
