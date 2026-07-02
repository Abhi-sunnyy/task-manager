import { useState } from "react";

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      await onCreate({
        title: title.trim(),
        description: description.trim() || undefined,
        due_at: dueAt || undefined,
      });
      setTitle("");
      setDescription("");
      setDueAt("");
      setExpanded(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <input
          className="task-form-title"
          placeholder="Add a task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          required
        />
        <button type="submit" disabled={submitting}>
          {submitting ? "Adding\u2026" : "Add"}
        </button>
      </div>

      {expanded && (
        <div className="task-form-row task-form-extra">
          <input
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="datetime-local"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            aria-label="Due date and time"
          />
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </form>
  );
}
