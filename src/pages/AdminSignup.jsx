import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminSignup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      const { data } = await api.post("/auth/register", form);
      saveSession(data);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create admin account");
    }
  }

  return (
    <section className="page auth-page">
      <div>
        <h1>Create Admin</h1>
        <p className="muted">Create one admin user to start managing registrations.</p>
      </div>
      <form className="form-panel single-column" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={updateField} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            minLength="6"
            value={form.password}
            onChange={updateField}
            required
          />
        </label>
        <button className="button primary">Create Account</button>
        <p className="muted">
          Already have an account? <Link to="/admin/login">Login</Link>
        </p>
        {error && <p className="error">{error}</p>}
      </form>
    </section>
  );
}
