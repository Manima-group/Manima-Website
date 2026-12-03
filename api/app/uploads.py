import hashlib
import os
import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile
from .config import get_settings

ALLOWED = {
    ".pdf": ("application/pdf", [b"%PDF"]),
    ".png": ("image/png", [b"\x89PNG"]),
    ".jpg": ("image/jpeg", [b"\xff\xd8\xff"]),
    ".jpeg": ("image/jpeg", [b"\xff\xd8\xff"]),
    ".docx": ("application/vnd.openxmlformats-officedocument.wordprocessingml.document", [b"PK\x03\x04"]),
    ".xlsx": ("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", [b"PK\x03\x04"]),
    ".doc": ("application/msword", [b"\xd0\xcf\x11\xe0"]),
    ".xls": ("application/vnd.ms-excel", [b"\xd0\xcf\x11\xe0"]),
    ".csv": ("text/csv", []),
    ".txt": ("text/plain", []),
}


def _is_text(data: bytes) -> bool:
    try:
        data[:4096].decode("utf-8")
        return b"\x00" not in data[:4096]
    except UnicodeDecodeError:
        return False


async def read_and_validate(files: list[UploadFile]) -> list[dict]:
    s = get_settings()
    if len(files) > s.max_uploads:
        raise HTTPException(422, f"Attach up to {s.max_uploads} files.")
    out = []
    for f in files:
        name = os.path.basename(f.filename or "file")[:200]
        ext = Path(name).suffix.lower()
        if ext not in ALLOWED:
            raise HTTPException(422, f"{name}: file type not allowed.")
        data = await f.read(s.max_upload_mb * 1024 * 1024 + 1)
        if len(data) > s.max_upload_mb * 1024 * 1024:
            raise HTTPException(422, f"{name} is larger than {s.max_upload_mb} MB.")
        if not data:
            raise HTTPException(422, f"{name} is empty.")
        ctype, magics = ALLOWED[ext]
        if magics and not any(data.startswith(m) for m in magics):
            raise HTTPException(422, f"{name}: file content does not match its type.")
        if not magics and not _is_text(data):
            raise HTTPException(422, f"{name}: file content does not match its type.")
        out.append({"name": name, "data": data, "content_type": ctype, "sha256": hashlib.sha256(data).hexdigest()})
    return out


def store(data: bytes) -> str:
    """Private local storage. Replace with a private S3-compatible bucket in production (see INTEGRATION_SETUP.md)."""
    s = get_settings()
    key = uuid.uuid4().hex
    d = Path(s.upload_dir)
    d.mkdir(parents=True, exist_ok=True)
    (d / key).write_bytes(data)
    return key


def path_for(key: str) -> Path:
    if not key.isalnum():
        raise HTTPException(400, "Invalid key")
    return Path(get_settings().upload_dir) / key
