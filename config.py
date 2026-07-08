"""
config.py
---------------------------------------
Application Configuration
---------------------------------------
Loads all environment variables.
"""

import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()


class Settings:
    """Application settings."""

    # Application
    APP_NAME = os.getenv("APP_NAME", "AI Voice Agent")
    APP_VERSION = os.getenv("APP_VERSION", "1.0.0")
    DEBUG = os.getenv("DEBUG", "True").lower() == "true"

    # Server
    HOST = os.getenv("HOST", "127.0.0.1")
    PORT = int(os.getenv("PORT", 8000))

    # Groq
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    MODEL_NAME = "llama-3.3-70b-versatile"

    # LLM Parameters
    TEMPERATURE = 0.7
    MAX_TOKENS = 1024

    # Project Directories
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

    STATIC_DIR = os.path.join(BASE_DIR, "static")
    TEMPLATE_DIR = os.path.join(BASE_DIR, "templates")
    LOG_DIR = os.path.join(BASE_DIR, "logs")


settings = Settings()