import React, { useState } from "react";
import "./Login.css";

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate loading delay
    setTimeout(() => {
      setLoading(false);
      setShowPopup(true);
      setTimeout(() => {
        setShowPopup(false);
        onLoginSuccess(); // Move to next page
      }, 1500);
    }, 2000);
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>FMDB</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="password"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? <span className="loader"></span> : "Login"}
          </button>
        </form>
      </div>

      {showPopup && (
        <div className="popup">
          <p>✅ Login Successful!</p>
        </div>
      )}
    </div>
  );
};

export default Login;
