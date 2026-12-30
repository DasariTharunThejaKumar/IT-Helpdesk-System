import { useState } from "react";
import {
  Headset,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Ticket,
  BarChart3,
  LoaderCircle,
} from "lucide-react";

import SupportArtwork from "../components/SupportArtwork";
import api from "../services/api";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("token/", {
        username,
        password,
      });

      const access = response.data.access;

      const userResponse = await api.get("me/", {
        headers: {
          Authorization: `Bearer ${access}`,
        },
      });

      localStorage.setItem("access", access);
      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("username", username);

      localStorage.setItem("user", JSON.stringify(userResponse.data));

      onLogin();
    } catch {
      setError("Login failed. Check your credentials and backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-layout">
      <section className="login-brand">
        <div className="brand-logo">
          <Headset size={30} />
          <span>HelpDesk Pro</span>
        </div>

        <SupportArtwork />

        <div className="brand-content">
          <div className="brand-tag">IT SUPPORT PLATFORM</div>

          <h1>
            Smarter support.
            <br />
            <span>Faster resolution.</span>
          </h1>

          <p>
            Manage support tickets, track issues and streamline your IT
            operations from one powerful workspace.
          </p>

          <div className="feature-list">
            <div className="feature">
              <Ticket size={22} />
              <span>Ticket Management</span>
            </div>

            <div className="feature">
              <BarChart3 size={22} />
              <span>Real-time Tracking</span>
            </div>

            <div className="feature">
              <ShieldCheck size={22} />
              <span>Secure Authentication</span>
            </div>
          </div>
        </div>

        <div className="brand-footer">IT Helpdesk & Support System</div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="login-icon">
            <Headset size={30} />
          </div>

          <h2>Welcome back</h2>

          <p className="login-subtitle">Sign in to your support workspace.</p>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label htmlFor="username">Username</label>

            <div className="input-group">
              <User size={19} />

              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <label htmlFor="password">Password</label>

            <div className="input-group">
              <Lock size={19} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="eye-button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle size={20} className="spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="secure-note">
            <ShieldCheck size={16} />
            Secure JWT Authentication
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
