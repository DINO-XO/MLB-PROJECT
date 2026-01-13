import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import "../components/Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("PATIENT");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser({
        email,
        password,
        role,
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      if (res.data.role === "TECHNICIAN") {
        navigate("/technician");
      } else {
        navigate("/patient");
      }
    } catch (err) {
      alert("Invalid credentials ❌");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome</h2>
          <p>Logged in to Medical Lab Services</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <select
            className="auth-input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="PATIENT">Patient</option>
            <option value="TECHNICIAN">Technician</option>
          </select>

          <input
            type="email"
            placeholder="Email address"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>

        <div className="social-login">
          <div className="divider">OR LOGIN WITH</div>
          <div className="social-btns">
            <button className="social-btn">
              <svg viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.11c-.22-.67-.35-1.39-.35-2.11s.13-1.44.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            </button>
            <button className="social-btn">
              <svg viewBox="0 0 24 24">
                <path fill="#1877F2" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.03 4.42 11.02 10.12 11.91v-8.41H7.04v-3.5h3.08V9.41c0-3.04 1.8-4.72 4.58-4.72 1.33 0 2.73.24 2.73.24v3h-1.54c-1.5 0-1.97.93-1.97 1.89v2.26h3.39l-.54 3.5h-2.85v8.41C19.58 23.09 24 18.1 24 12.07z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          <a href="#">Forgot Password ?</a>
          <span>Don't have an account? <a href="/register">Sign Up</a></span>
        </div>
      </div>
    </div>
  );
}
