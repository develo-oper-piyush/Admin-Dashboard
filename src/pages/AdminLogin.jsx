import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/auth/login", form);
      saveSession(data);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <section className="page auth-page">
      <div>
        <h1>Admin Login</h1>
        <p className="muted">Sign in to review volunteers and generate reports.</p>
      </div>
      <form className="form-panel single-column" onSubmit={handleSubmit}>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            required
          />
        </label>
        <button className="button primary">Login</button>
        <p className="muted">
          Need an admin account? <Link to="/admin/signup">Create one</Link>
        </p>
        {error && <p className="error">{error}</p>}
      </form>
    </section>
  );
}
