import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";
import { Link } from "react-router-dom";

const LoginPage = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [form, setForm] = useState({ remember: false });


  const navigate = useNavigate();  // <-- Add this line

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleCheckEmail = (e) => {
    setEmail(e.target.value);
  };
  const handleCheckpassword = (e) => {
    setPassword(e.target.value);
  }
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Use GET with query parameters
    const res = await fetch(
      `http://localhost:4000/login?email=${email}&password=${password}`
    );

    const data = await res.json();
    if (res.ok) {
      alert("✅ " + data.message);
      navigate("/dashboard",{ state: { user: data.user } });
    } else {
      alert("❌ " + data.error);
    }
  } catch (err) {
    console.error("Login error:", err);
    alert("❌ Server error");
  }
};


  return (
    <div className="login-container">
      <div className="login-image"></div>
      <div className="login-form-section">
        <h2>Welcome back</h2>
        <p className="subtitle">Log in to continue</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={handleCheckEmail}
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={handleCheckpassword}
          />

          <div className="options-row">
            <label className="remember">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
              />
              Remember me
            </label>
            <a href="#" className="forgot-link">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="login-btn">
            Log in
          </button>
          <div className="signin-link">
          you have not account? <Link to="/signup">Sign in</Link>
        </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;