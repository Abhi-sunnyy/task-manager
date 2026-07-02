import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api.login({ username, password });
      login(data.access_token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-panel-art" aria-hidden="true">
          <div className="auth-mark">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path
                d="M5.5 12.5L10 17L18.5 7.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="auth-quote">
            A short, clear list beats a long, vague one. Write down the next thing, not every thing.
          </p>
        </div>

        <form className="auth-card" onSubmit={handleSubmit}>
          <p className="auth-eyebrow">Welcome back</p>
          <h1>Log in</h1>
          {error && <p className="error">{error}</p>}
          <label>
            Username or email
            <input value={username} onChange={(e) => setUsername(e.target.value)} required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? "Logging in\u2026" : "Log in"}
          </button>
          <p className="switch-link">
            No account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
