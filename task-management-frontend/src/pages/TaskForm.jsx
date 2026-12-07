
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  createTask,
  getTaskById,
  updateTask
} from "../services/taskService";

function TaskForm() {

  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "PENDING",
    dueDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    if (isEditMode) {
      loadTask();
    }

  }, [id]);

  const loadTask = async () => {

    try {

      setLoading(true);

      const response = await getTaskById(id);
      const task = response.data;

      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "PENDING",
        dueDate: task.dueDate || ""
      });

    } catch (err) {

      setError("Unable to load task details.");

    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setLoading(true);

    try {

      if (isEditMode) {
        await updateTask(id, formData);
      } else {
        await createTask(formData);
      }

      navigate("/tasks");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to save task. Please check the form."
      );

    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) {
    return <p>Loading task details...</p>;
  }

  return (

    <div className="task-form-container">

      <h2>{isEditMode ? "Edit Task" : "Create New Task"}</h2>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <form onSubmit={handleSubmit}>

        <div className="form-group">

          <label>Task Title</label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            required
          />

        </div>

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description"
            rows="4"
          />

        </div>

        <div className="form-group">

          <label>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

        </div>

        <div className="form-group">

          <label>Due Date</label>

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />

        </div>

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : isEditMode
              ? "Update Task"
              : "Create Task"}
        </button>

        <button
          type="button"
          className="cancel-button"
          onClick={() => navigate("/tasks")}
        >
          Cancel
        </button>

      </form>

    </div>
  );
}

export default TaskForm;
