from pathlib import Path
from hashlib import sha256
from urllib.request import urlopen
import json

base = Path(__file__).resolve().parent
manifest = json.loads((base / "runtime.json").read_text())
for name, digest in manifest.items():
    dest = base / "preview" / name
    if dest.exists() and sha256(dest.read_bytes()).hexdigest() == digest:
        continue
    print("Downloading", name)
    dest.parent.mkdir(exist_ok=True, parents=True)
    temp = dest.with_suffix(dest.suffix + ".part")
    with urlopen("https://www.boxedwine.org/test/" + name, timeout=120) as response, temp.open("wb") as out:
        while chunk := response.read(1024 * 1024):
            out.write(chunk)
    if sha256(temp.read_bytes()).hexdigest() != digest:
        raise ValueError("Unexpected runtime file: " + name)
    temp.replace(dest)
print("BoxedWine runtime verified.")
