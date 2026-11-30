import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to={isAuthenticated ? "/tasks" : "/login"} className="brand">
          Task Manager
        </Link>

        {isAuthenticated && (
          <nav className="nav-links">
            <Link to="/tasks">Tasks</Link>
            <Link to="/tasks/new">Create Task</Link>
            <button onClick={handleLogout} className="nav-logout">
              Logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
