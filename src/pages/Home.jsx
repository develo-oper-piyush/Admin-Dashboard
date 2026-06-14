import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Volunteer Registration System</p>
        <h1>Organize volunteers from sign-up to approval.</h1>
        <p>
          Collect volunteer applications, manage their status, and download simple reports from one
          easy dashboard.
        </p>
        <div className="actions">
          <Link className="button primary" to="/register">
            Register as Volunteer
          </Link>
          <Link className="button secondary" to="/admin/login">
            Admin Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}
