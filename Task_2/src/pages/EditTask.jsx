import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTask() {
      try {
        const data = await apiRequest(`/tasks/${id}`);
        const task = data.task || data.data || data;

        setForm({
          title: task.title || "",
          description: task.description || "",
          status: task.status || "pending",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [id]);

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
      setSaving(true);

      await apiRequest(`/tasks/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          title,
          description,
          status: form.status,
        }),
      });

      navigate(`/tasks/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading text="Loading task..." />;

  return (
    <section className="page narrow">
      <div className="form-card">
        <p className="eyebrow">EDIT TASK</p>
        <h1>Update Task</h1>

        <ErrorMessage message={error} />

        <form onSubmit={handleSubmit} className="form">
          <label>
            Title
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              maxLength="100"
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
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
            <button className="button primary" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={() => navigate(`/tasks/${id}`)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
