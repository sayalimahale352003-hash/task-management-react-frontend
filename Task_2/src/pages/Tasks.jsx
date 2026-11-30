import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import TaskCard from "../components/TaskCard";

function normalizeTasks(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.tasks)) return data.tasks;
  if (Array.isArray(data.data)) return data.data;
  return [];
}

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiRequest("/tasks");
      setTasks(normalizeTasks(data));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  async function handleDelete(id) {
    const confirmed = window.confirm("Delete this task?");
    if (!confirmed) return;

    try {
      setError("");
      await apiRequest(`/tasks/${id}`, { method: "DELETE" });
      setTasks((current) => current.filter((task) => String(task.id) !== String(id)));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <Loading text="Loading your tasks..." />;
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">DASHBOARD</p>
          <h1>My Tasks</h1>
          <p className="muted">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} from your API.
          </p>
        </div>

        <Link to="/tasks/new" className="button primary">
          + Create Task
        </Link>
      </div>

      <ErrorMessage message={error} />

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h2>No tasks yet</h2>
          <p>Create your first task using the real REST API.</p>
          <Link to="/tasks/new" className="button primary">
            Create Task
          </Link>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}
