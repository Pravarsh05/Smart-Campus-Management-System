import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../services/auth.service";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const user = await AuthService.login(username, password);
      onLogin();
      if (user.roles.includes("ROLE_ADMIN")) {
        navigate("/admin");
      } else if (user.roles.includes("ROLE_FACULTY")) {
        navigate("/faculty");
      } else {
        navigate("/student");
      }
    } catch (error) {
      const resMessage =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      setLoading(false);
      setMessage(resMessage);
    }
  };

  return (
    <div className="login-container">
      <div className="glass-card login-card">
        <h2>Welcome Back</h2>
        <p className="login-subtitle">Sign in to Smart Campus</p>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              className="input-field"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              className="input-field"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <button className="btn-primary login-btn" disabled={loading}>
              {loading && <span className="spinner"></span>}
              <span>Login</span>
            </button>
          </div>

          {message && (
            <div className="error-message" role="alert">
              {message}
            </div>
          )}

          <div className="mt-4" style={{ textAlign: "center", fontSize: "0.9rem" }}>
             Don't have an account? <Link to="/signup">Sign up here</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
