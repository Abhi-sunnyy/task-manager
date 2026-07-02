"""
Entry point. Run this file: `python app.py`

Uses the "application factory" pattern (create_app()) instead of a
bare global Flask object -- the standard, testable way to structure a
Flask app once it grows past a single file.
"""

from pathlib import Path

from flask import Flask
from flask_cors import CORS

from config import Config, BASE_DIR
from extensions import db, jwt
from routes.auth import auth_bp
from routes.tasks import tasks_bp


def create_app() -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)

    # Allow the React dev server (a different origin) to call this API
    CORS(app)

    db.init_app(app)
    jwt.init_app(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(tasks_bp)

    with app.app_context():
        (BASE_DIR / "instance").mkdir(exist_ok=True)
        db.create_all()

    @app.route("/api/health")
    def health():
        return {"status": "ok"}

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)
