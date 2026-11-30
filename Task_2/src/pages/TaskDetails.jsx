import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTask() {
      try {
        setLoading(true);
        setError("");
        const data = await apiRequest(`/tasks/${id}`);
        setTask(data.task || data.data || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [id]);

  if (loading) return <Loading text="Loading task details..." />;

  if (error) {
    return (
      <section className="page narrow">
        <ErrorMessage message={error} />
        <Link to="/tasks" className="button secondary">
          Back to Tasks
        </Link>
      </section>
    );
  }

  if (!task) {
    return (
      <section className="page narrow">
        <div className="empty-state">
          <h2>Task not found</h2>
          <Link to="/tasks" className="button secondary">
            Back to Tasks
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page narrow">
      <Link to="/tasks" className="back-link">
        ← Back to Tasks
      </Link>

      <div className="detail-card">
        <div className="detail-heading">
          <div>
            <p className="eyebrow">TASK DETAILS</p>
            <h1>{task.title}</h1>
          </div>
          <span className="status">{task.status || "pending"}</span>
        </div>

        <div className="detail-section">
          <h3>Description</h3>
          <p>{task.description || "No description provided."}</p>
        </div>

        <div className="detail-section">
          <h3>Task ID</h3>
          <p>{task.id}</p>
        </div>

        <div className="task-actions">
          <Link to={`/tasks/edit/${task.id}`} className="button primary">
            Edit Task
          </Link>
          <Link to="/tasks" className="button secondary">
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}
