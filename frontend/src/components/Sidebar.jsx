import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="logo-icon">🔒</span>
            <h1 className="logo-text">Risk Profiling Assistant</h1>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list">
            <li>
              <Link
                to="/dashboard"
                className={`nav-link ${isActive("/dashboard") ? "active" : ""}`}
              >
                <span className="nav-icon">🏠</span>
                <span className="nav-label">Dashboard</span>
              </Link>
            </li>
            <li>
              <Link
                to="/analyze"
                className={`nav-link ${isActive("/analyze") ? "active" : ""}`}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-label">Analyze Risk</span>
              </Link>
            </li>
            <li>
              <Link
                to="/history"
                className={`nav-link ${isActive("/history") ? "active" : ""}`}
              >
                <span className="nav-icon">🕒</span>
                <span className="nav-label">Risk History</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <span className="logout-icon">🚪</span>
            <span className="logout-label">Logout</span>
          </button>
        </div>
      </aside>
  );
}

export default Sidebar;