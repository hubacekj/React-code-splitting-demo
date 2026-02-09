import { type FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? "/";

  const [email, setEmail] = useState("jane@acme.io");
  const [password, setPassword] = useState("password");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) navigate(from, { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="var(--primary)" />
            <path d="M10 22V10l6 4.5L22 10v12l-6-4.5z" fill="#fff" />
          </svg>
          <h1>Acme Inc.</h1>
        </div>
        <p className="auth-subtitle">Sign in to your dashboard</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="alert alert-error">{error}</div>}

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              autoFocus
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
            {isLoading ? <span className="spinner" /> : null}
            {isLoading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="auth-hint">
          Demo credentials: <code>jane@acme.io</code> / <code>password</code>
        </p>
      </div>
    </div>
  );
}
