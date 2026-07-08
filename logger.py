"""
logger.py
------------------------------------------------
Application Logging Configuration
------------------------------------------------
"""

import os
import sys
from loguru import logger

from config import settings

# Create logs directory if it doesn't exist
os.makedirs(settings.LOG_DIR, exist_ok=True)

# Log file path
LOG_FILE = os.path.join(settings.LOG_DIR, "app.log")

# Remove default logger
logger.remove()

# Console logger
logger.add(
    sys.stdout,
    level="INFO",
    colorize=True,
    format="<green>{time:YYYY-MM-DD HH:mm:ss}</green> | "
           "<level>{level}</level> | "
           "<cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> | "
           "<level>{message}</level>"
)

# File logger
logger.add(
    LOG_FILE,
    level="DEBUG",
    rotation="5 MB",
    retention="10 days",
    compression="zip",
    encoding="utf-8",
    format="{time:YYYY-MM-DD HH:mm:ss} | {level} | {name}:{function}:{line} | {message}"
)