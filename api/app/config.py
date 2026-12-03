from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    environment: str = "development"  # development | staging | production
    database_url: str = "sqlite:///./manima_dev.db"
    secret_key: str = "change-me-in-env"  # used for hashing IPs and tokens; must be set in production
    allowed_origins: str = "http://localhost:3000"
    site_url: str = "http://localhost:3000"

    session_hours: int = 12
    cookie_secure: bool = False  # True behind HTTPS

    upload_dir: str = "./private_uploads"
    max_upload_mb: int = 10
    max_uploads: int = 3

    turnstile_secret: str | None = None

    # Email (adapter selects SMTP when host is configured, otherwise logs only)
    smtp_host: str | None = None
    smtp_port: int = 587
    smtp_ssl: bool | None = None  # None = auto (SSL on port 465, STARTTLS otherwise)
    smtp_user: str | None = None
    smtp_password: str | None = None
    smtp_from: str = "Manima AI-Tech Solutions <business@manima.co.in>"
    admin_notify_email: str = "business@manima.co.in"

    # Manima Hub CRM (disabled until API details are supplied)
    manima_hub_api_url: str | None = None
    manima_hub_api_key: str | None = None

    rate_limit_per_10min: int = 8

    @property
    def is_production(self) -> bool:
        return self.environment == "production"


@lru_cache
def get_settings() -> Settings:
    s = Settings()
    if s.is_production and (s.secret_key == "change-me-in-env" or len(s.secret_key) < 32):
        raise RuntimeError("SECRET_KEY must be set to a strong value in production")
    return s
