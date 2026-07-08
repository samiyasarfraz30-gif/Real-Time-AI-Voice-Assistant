"""
helper.py
------------------------------------------
Common utility functions used throughout
the AI Voice Agent project.
"""

import os
import uuid
from datetime import datetime

from logger import logger


def create_directories():
    """
    Create all required project folders.
    """

    folders = [
        "logs",
        "static",
        "static/css",
        "static/js",
        "static/images",
        "templates"
    ]

    for folder in folders:
        os.makedirs(folder, exist_ok=True)

    logger.info("Project directories verified.")


def generate_session_id():
    """
    Generate a unique session ID.
    """

    return str(uuid.uuid4())


def get_timestamp():
    """
    Return current date and time.
    """

    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def clean_text(text: str):
    """
    Remove unnecessary spaces.
    """

    if not text:
        return ""

    return text.strip()


def validate_api_key(api_key):
    """
    Check whether the API key exists.
    """

    return api_key is not None and len(api_key) > 20