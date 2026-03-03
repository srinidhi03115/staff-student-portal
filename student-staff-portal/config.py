"""
==================================================
MYSQL ONLY CONFIGURATION
==================================================

Before running:

1. Install MySQL Server
2. Run in MySQL Workbench:
       CREATE DATABASE student_portal;
3. Install driver:
       pip install mysql-connector-python
==================================================
"""

import os

# ===============================
# MYSQL DATABASE SETTINGS
# ===============================

MYSQL_USERNAME = 'root'
MYSQL_PASSWORD = '1234567890'   # 🔴 CHANGE THIS
MYSQL_HOST = 'localhost'
MYSQL_PORT = 3306
MYSQL_DATABASE = 'student_portal'

SQLALCHEMY_DATABASE_URI = (
    f"mysql+mysqlconnector://{MYSQL_USERNAME}:"
    f"{MYSQL_PASSWORD}@{MYSQL_HOST}:"
    f"{MYSQL_PORT}/{MYSQL_DATABASE}"
)

SQLALCHEMY_TRACK_MODIFICATIONS = False
SQLALCHEMY_ECHO = True  # Set False in production

# ===============================
# FLASK SETTINGS
# ===============================

DEBUG = True
TESTING = False
SECRET_KEY = os.environ.get("SECRET_KEY", "super-secret-key-change-this")
CORS_ORIGINS = "*"