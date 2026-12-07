
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks } from "../services/taskService";
import { deleteTask } from "../services/taskService";

function Tasks() {

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getTasks({
        title: appliedSearch || undefined,
        status: status || undefined,
        page,
        size: 10,
        sortBy: "createdAt",
        direction: "DESC"
      });

      setTasks(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  fetchTasks();
}, [page, status, appliedSearch]);

const handleSearch = (event) => {
  event.preventDefault();
  setPage(0);
  setAppliedSearch(search);
};

const handleDelete = async (id) => {

  const confirmed = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmed) return;

  try {

    await deleteTask(id);

    fetchTasks();

  } catch (err) {

    setError("Unable to delete task.");

  }
};

  return (
    <div className="tasks-container">

      <div className="tasks-header">
        <h1>My Tasks</h1>
        <Link to="/tasks/new" className="add-task-button">
          + Create Task
        </Link>
      </div>

      <form onSubmit={handleSearch} className="task-filters">

        <input
          type="text"
          placeholder="Search by task title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <button type="submit">Search</button>

      </form>

      {loading && <p>Loading tasks...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <>
          <div className="table-wrapper">
            <table className="tasks-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <tr key={task.id}>
                      <td>{task.id}</td>
                      <td>{task.title}</td>
                      <td>{task.description || "-"}</td>
                      <td>
                        <span className="status-label">
                          {task.status}
                        </span>
                      </td>
                      <td>{task.dueDate || "-"}</td>
                      <td>
                       <Link to={`/tasks/edit/${task.id}`}>
                        Edit
                       </Link>

                       {" | "}

                       <button onClick={() => handleDelete(task.id)}>
                        Delete
                       </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No tasks found.</td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="pagination">

            <button
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <span>
              Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
            </span>

            <button
              disabled={page + 1 >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Tasks;
