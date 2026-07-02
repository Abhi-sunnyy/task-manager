import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, logout } = useAuth();

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(payload) {
    const newTask = await api.createTask(payload);
    setTasks((prev) => [newTask, ...prev]);
  }

  async function handleToggleComplete(task) {
    const updated = await api.updateTask(task.id, { is_completed: !task.is_completed });
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id) {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const pending = tasks.filter((t) => !t.is_completed);
  const completed = tasks.filter((t) => t.is_completed);

  return (
    <div className="tasks-page">
      <header className="tasks-header">
        <div>
          <p className="tasks-eyebrow">Notebook</p>
          <h1>
            {pending.length === 0 && !loading
              ? "All clear"
              : `${pending.length} thing${pending.length === 1 ? "" : "s"} on your list`}
          </h1>
        </div>
        <div className="header-right">
          <span className="greeting">{user?.username}</span>
          <button className="logout-btn" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <TaskForm onCreate={handleCreate} />

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="muted">Loading\u2026</p>
      ) : (
        <>
          <section>
            {pending.length === 0 ? (
              <p className="empty">Nothing pending. Add something to work toward.</p>
            ) : (
              <ul className="task-list">
                {pending.map((task) => (
                  <li key={task.id}>
                    <TaskItem task={task} onToggle={handleToggleComplete} onDelete={handleDelete} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          {completed.length > 0 && (
            <section className="completed-section">
              <p className="section-label">Completed · {completed.length}</p>
              <ul className="task-list">
                {completed.map((task) => (
                  <li key={task.id}>
                    <TaskItem task={task} onToggle={handleToggleComplete} onDelete={handleDelete} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
