import { useState, useRef } from "react";
import { formatDueAt, isOverdue } from "../dateUtils";

export default function TaskItem({ task, onToggle, onDelete }) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const confirmTimer = useRef(null);

  function handleDeleteClick() {
    if (confirmingDelete) {
      clearTimeout(confirmTimer.current);
      onDelete(task.id);
      return;
    }
    setConfirmingDelete(true);
    confirmTimer.current = setTimeout(() => setConfirmingDelete(false), 2800);
  }

  const overdue = isOverdue(task.due_at, task.is_completed);
  const dueLabel = formatDueAt(task.due_at);

  return (
    <div className={`task-item${task.is_completed ? " completed" : ""}`}>
      <button
        className="task-check"
        role="checkbox"
        aria-checked={task.is_completed}
        aria-label={task.is_completed ? "Mark as not done" : "Mark as done"}
        onClick={() => onToggle(task)}
      >
        <svg viewBox="0 0 24 24" width="16" height="16">
          <rect x="1" y="1" width="22" height="22" rx="6" className="task-check-box" />
          <path d="M5.5 12.5L10 17L18.5 7.5" className="task-check-mark" />
        </svg>
      </button>

      <div className="task-body">
        <span className="task-title">{task.title}</span>
        {task.description && <p className="task-desc">{task.description}</p>}
        {dueLabel && (
          <span className={`task-due${overdue ? " overdue" : ""}`}>
            {overdue ? "Overdue \u2014 " : "Due "}
            {dueLabel}
          </span>
        )}
      </div>

      <button
        className={`task-delete${confirmingDelete ? " confirming" : ""}`}
        onClick={handleDeleteClick}
        aria-label={confirmingDelete ? "Click again to confirm delete" : "Delete task"}
      >
        {confirmingDelete ? "Confirm?" : "\u00d7"}
      </button>
    </div>
  );
}
