import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import ErrorMessage from "../components/ErrorMessage";

export default function CreateTask() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title) {
      setError("Title is required.");
      return;
    }

    if (title.length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }

    if (description.length > 500) {
      setError("Description must be 500 characters or less.");
      return;
    }

    try {
      setLoading(true);

      await apiRequest("/tasks", {
        method: "POST",
        body: JSON.stringify({
          title,
          description,
          status: form.status,
        }),
      });

      navigate("/tasks");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page narrow">
      <div className="form-card">
        <p className="eyebrow">NEW TASK</p>
        <h1>Create Task</h1>
        <p className="muted">Add a task through the REST API.</p>

        <ErrorMessage message={error} />

        <form onSubmit={handleSubmit} className="form">
          <label>
            Title
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter task title"
              maxLength="100"
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the task"
              rows="5"
              maxLength="500"
            />
          </label>

          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          <div className="task-actions">
            <button className="button primary" disabled={loading}>
              {loading ? "Creating..." : "Create Task"}
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={() => navigate("/tasks")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
