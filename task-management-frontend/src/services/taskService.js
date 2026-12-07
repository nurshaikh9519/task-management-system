
import api from "./api";

// Get all tasks with pagination and filters
export const getTasks = (params = {}) => {
  return api.get("/tasks", { params });
};

// Get task by ID
export const getTaskById = (id) => {
  return api.get(`/tasks/${id}`);
};

// Create task
export const createTask = (taskData) => {
  return api.post("/tasks", taskData);
};

// Update task
export const updateTask = (id, taskData) => {
  return api.put(`/tasks/${id}`, taskData);
};

// Delete task
export const deleteTask = (id) => {
  return api.delete(`/tasks/${id}`);
};
