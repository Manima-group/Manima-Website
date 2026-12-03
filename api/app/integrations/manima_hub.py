"""Manima Hub CRM adapter. Idempotent: the lead reference is sent as the external key.
Disabled until MANIMA_HUB_API_URL and MANIMA_HUB_API_KEY are configured (API contract not yet supplied)."""
import httpx

from ..config import get_settings


class CRMNotConfigured(Exception):
    pass


def sync_lead(payload: dict) -> str:
    s = get_settings()
    if not (s.manima_hub_api_url and s.manima_hub_api_key):
        raise CRMNotConfigured("Manima Hub API credentials not configured")
    r = httpx.post(
        f"{s.manima_hub_api_url.rstrip('/')}/leads",
        json=payload,
        headers={"Authorization": f"Bearer {s.manima_hub_api_key}", "Idempotency-Key": payload["reference"]},
        timeout=15,
    )
    r.raise_for_status()
    return str(r.json().get("id", payload["reference"]))
