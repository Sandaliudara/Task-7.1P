import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="nav">
      <div className="brand"><Link to="/">DEV@Deakin</Link></div>
      <input className="search" placeholder="Search..." />
      <nav className="nav-links">
        <Link to="/">Post</Link>
        {user ? (
          <button className="link-btn" onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}
