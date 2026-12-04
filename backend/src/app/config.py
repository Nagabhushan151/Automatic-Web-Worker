# Application configuration. We will write this together.

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Automatic Web Worker"
    APP_ENV: str = "development"

    FRONTEND_URL: str = "http://localhost:5173"

    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "qwen3:8b"

    DATABASE_URL: str = (
        "postgresql+psycopg://postgres:your_password"
        "@localhost:5432/automatic_web_worker"
    )

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


settings = Settings()
