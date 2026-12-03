import re
from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator

FORM_TYPES = Literal["quick", "requirements", "quote", "ai_project", "chatbot", "digital_twin", "consultation", "demo", "training"]
PHONE_RE = re.compile(r"^\+?[0-9][0-9\s-]{7,16}$")

# Known optional, form-specific fields that are stored in Lead.details
DETAIL_FIELDS = {
    "ai_use_case", "available_data", "data_format", "existing_models", "expected_outcome",
    "channels", "knowledge_base", "expected_conversations", "languages", "crm_integration", "handoff",
    "asset_type", "machine_count", "existing_sensors", "plc_scada", "protocols", "available_apis", "simulation_env",
    "historical_data", "realtime_needs", "control_mode",
    "existing_software", "expected_users", "expected_features", "integrations",
    "meeting_mode", "preferred_date", "preferred_time",
    "training_type", "department", "participants", "preferred_topic", "training_mode",
    "form_source",
}

BUDGETS = {"Below ₹25,000", "₹25,000–₹1 lakh", "₹1 lakh–₹5 lakhs", "₹5 lakhs–₹15 lakhs", "Above ₹15 lakhs", "Need an estimate"}


def _clean(v: Any, max_len: int) -> str | None:
    if v is None:
        return None
    s = str(v).replace("\x00", "").strip()
    if not s:
        return None
    return s[:max_len]


class LeadIn(BaseModel):
    form_type: FORM_TYPES
    name: str = Field(min_length=2, max_length=150)
    email: EmailStr | None = None
    phone: str | None = None
    company: str | None = Field(default=None, max_length=200)
    designation: str | None = Field(default=None, max_length=120)
    industry: str | None = Field(default=None, max_length=120)
    service_interest: str | None = Field(default=None, max_length=120)
    product_interest: str | None = Field(default=None, max_length=120)
    requirement: str = Field(min_length=5, max_length=5000)
    budget: str | None = None
    timeline: str | None = Field(default=None, max_length=60)
    consent_contact: bool
    consent_marketing: bool = False
    website: str | None = None  # honeypot
    captcha_token: str | None = None
    page_url: str | None = Field(default=None, max_length=300)
    attribution: dict | None = None
    details: dict[str, str] = Field(default_factory=dict)

    @model_validator(mode="before")
    @classmethod
    def collect_details(cls, data: Any):
        if isinstance(data, dict):
            details = {k: _clean(data.pop(k), 2000) for k in list(data.keys()) if k in DETAIL_FIELDS}
            data["details"] = {k: v for k, v in details.items() if v}
            for k in ("email", "phone", "company", "designation", "industry", "service_interest", "product_interest", "budget", "timeline"):
                if k in data and isinstance(data[k], str) and not data[k].strip():
                    data[k] = None
        return data

    @field_validator("phone")
    @classmethod
    def phone_ok(cls, v: str | None):
        if v and not PHONE_RE.match(v.strip()):
            raise ValueError("Enter a valid phone number.")
        return v.strip() if v else v

    @field_validator("budget")
    @classmethod
    def budget_ok(cls, v: str | None):
        if v and v not in BUDGETS:
            raise ValueError("Unknown budget range.")
        return v

    @field_validator("name", "requirement")
    @classmethod
    def strip(cls, v: str):
        return v.replace("\x00", "").strip()

    @model_validator(mode="after")
    def rules(self):
        if not self.email and not self.phone:
            raise ValueError("Provide an email address or a phone number.")
        if not self.consent_contact:
            raise ValueError("Consent to be contacted is required.")
        if self.form_type == "demo" and not self.product_interest:
            raise ValueError("Select a product.")
        return self


class LeadCreated(BaseModel):
    reference: str
    duplicate: bool = False


class ConsentIn(BaseModel):
    consent_id: str = Field(min_length=8, max_length=64, pattern=r"^[A-Za-z0-9-]+$")
    functional: bool = False
    analytics: bool = False
    marketing: bool = False
    policy_version: str = Field(max_length=20)
    withdrawn: bool = False


class NewsletterIn(BaseModel):
    email: EmailStr
    consent: bool
    source: str | None = Field(default=None, max_length=200)


class LoginIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class UserOut(BaseModel):
    id: int
    email: str
    name: str
    role: str
    permissions: list[str] = []

    class Config:
        from_attributes = True


class LeadUpdate(BaseModel):
    stage: str | None = None
    assigned_to_id: int | None = None
    unassign: bool = False
    follow_up_at: datetime | None = None
    expected_value: float | None = Field(default=None, ge=0)
    won_value: float | None = Field(default=None, ge=0)
    lead_score: int | None = Field(default=None, ge=0, le=100)


class NoteIn(BaseModel):
    body: str = Field(min_length=1, max_length=5000)


class UserCreate(BaseModel):
    email: EmailStr
    name: str = Field(min_length=2, max_length=120)
    role: str
    password: str = Field(min_length=12, max_length=200)
