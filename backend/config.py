"""
Centralized configuration. Keeping this separate from app.py means
switching from SQLite to another database, or changing the JWT
secret source, only ever touches this one file.
"""

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


class Config:
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{BASE_DIR / 'instance' / 'tasks.db'}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # In a real deployment this comes from an environment variable, never
    # hardcoded. python-dotenv loads it from a local .env file if present.
    JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "dev-secret-change-this-in-production")
