import { Link } from "react-router-dom";

export default function TaskCard({ task, onDelete }) {
  const statusClass = String(task.status || "pending")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <article className="task-card">
      <div className="task-card-top">
        <h2>{task.title}</h2>
        <span className={`status ${statusClass}`}>{task.status || "pending"}</span>
      </div>

      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      <div className="task-actions">
        <Link to={`/tasks/${task.id}`} className="button secondary">
          Details
        </Link>
        <Link to={`/tasks/edit/${task.id}`} className="button secondary">
          Edit
        </Link>
        <button
          type="button"
          className="button danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
