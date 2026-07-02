"""
Flask extension instances live here, separate from app.py, to avoid
circular imports: models.py needs `db`, and routes need both `db` and
`jwt`, but none of them need to import the app factory itself.
"""

from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager

db = SQLAlchemy()
jwt = JWTManager()
