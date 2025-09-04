import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await login(email.trim(), password);
      navigate("/", { replace: true });
    } catch (e) {
      setErr("Invalid email or password.");
      console.error(e);
    }
  }

  return (
    <div className="auth-shell">
      <div className="card">
        <h2 className="h2">Login</h2>
        <form onSubmit={handleSubmit} className="form">
          <label className="label">
            Your email
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="label">
            Your password
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {err && <p className="error">{err}</p>}
          <button type="submit" className="btn btn-primary">Login</button>
        </form>

        <p className="small">
          New here? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
