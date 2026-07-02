"""
Task CRUD. Every single route here requires a valid JWT, and every
query is filtered by the logged-in user's ID -- that's what stops
User A from ever seeing or editing User B's tasks.
"""

from datetime import datetime

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from extensions import db
from models import Task

tasks_bp = Blueprint("tasks", __name__, url_prefix="/api/tasks")


def _parse_due_at(raw_value):
    """
    Accepts the format the HTML <input type="datetime-local"> sends
    ("YYYY-MM-DDTHH:MM"), and also tolerates a trailing seconds part.
    """
    if not raw_value:
        return None
    raw_value = raw_value.strip()
    for fmt in ("%Y-%m-%dT%H:%M", "%Y-%m-%dT%H:%M:%S"):
        try:
            return datetime.strptime(raw_value, fmt)
        except ValueError:
            continue
    raise ValueError(f"Unrecognized datetime format: {raw_value}")


@tasks_bp.route("", methods=["GET"])
@jwt_required()
def list_tasks():
    user_id = get_jwt_identity()
    tasks = Task.query.filter_by(user_id=user_id).order_by(Task.created_at.desc()).all()
    return jsonify([t.to_dict() for t in tasks]), 200


@tasks_bp.route("", methods=["POST"])
@jwt_required()
def create_task():
    user_id = get_jwt_identity()
    data = request.get_json(silent=True) or {}
    title = (data.get("title") or "").strip()

    if not title:
        return jsonify({"error": "title is required"}), 400

    try:
        due_at = _parse_due_at(data.get("due_at"))
    except ValueError:
        return jsonify({"error": "due_at must look like YYYY-MM-DDTHH:MM"}), 400

    task = Task(
        user_id=user_id,
        title=title,
        description=data.get("description"),
        due_at=due_at,
    )
    db.session.add(task)
    db.session.commit()
    return jsonify(task.to_dict()), 201


@tasks_bp.route("/<int:task_id>", methods=["PUT"])
@jwt_required()
def update_task(task_id):
    user_id = get_jwt_identity()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    if not task:
        return jsonify({"error": "task not found"}), 404

    data = request.get_json(silent=True) or {}

    if "title" in data:
        new_title = (data.get("title") or "").strip()
        if not new_title:
            return jsonify({"error": "title cannot be empty"}), 400
        task.title = new_title
    if "description" in data:
        task.description = data.get("description")
    if "is_completed" in data:
        task.is_completed = bool(data.get("is_completed"))
    if "due_at" in data:
        try:
            task.due_at = _parse_due_at(data.get("due_at"))
        except ValueError:
            return jsonify({"error": "due_at must look like YYYY-MM-DDTHH:MM"}), 400

    db.session.commit()
    return jsonify(task.to_dict()), 200


@tasks_bp.route("/<int:task_id>", methods=["DELETE"])
@jwt_required()
def delete_task(task_id):
    user_id = get_jwt_identity()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    if not task:
        return jsonify({"error": "task not found"}), 404

    db.session.delete(task)
    db.session.commit()
    return jsonify({"message": "task deleted"}), 200
