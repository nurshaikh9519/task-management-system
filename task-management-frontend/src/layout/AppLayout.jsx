
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function AppLayout() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="sidebar-logo">TaskFlow</h2>

        <nav>
          <NavLink to="/dashboard">
            Dashboard
          </NavLink>

          <NavLink to="/tasks">
            My Tasks
          </NavLink>

          <NavLink to="/profile">
            My Profile
          </NavLink>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          Logout
        </button>

      </aside>

      {/* Main content */}
      <div className="main-section">

        <header className="topbar">
          <h3>Task Management</h3>

          <div className="user-info">
            <span>{user.name || user.email}</span>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AppLayout;
