
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import TaskForm from "./pages/TaskForm";

import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./layout/AppLayout";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

function App() {

  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>

        <Route element={<AppLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/tasks" element={<Tasks />} />

          <Route path="/tasks/new" element={<TaskForm />} />

          <Route path="/tasks/edit/:id" element={<TaskForm />} />

          <Route path="/profile" element={<Profile />} />

        </Route>

      </Route>

    </Routes>
  );
}

export default App;
