import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSummary() {
      try {
        const { data } = await api.get("/reports/summary");
        setSummary(data);
      } catch (err) {
        setError("Unable to load dashboard summary.");
      }
    }

    loadSummary();
  }, []);

  if (error) {
    return <p className="error page">{error}</p>;
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="muted">Track registrations and review recent volunteer activity.</p>
        </div>
        <div className="actions">
          <Link className="button secondary" to="/admin/volunteers">
            Manage Volunteers
          </Link>
          <Link className="button primary" to="/admin/reports">
            Reports
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <Stat title="Total" value={summary?.total ?? "..."} />
        <Stat title="Pending" value={summary?.pending ?? "..."} />
        <Stat title="Approved" value={summary?.approved ?? "..."} />
        <Stat title="Rejected" value={summary?.rejected ?? "..."} />
      </div>

      <div className="content-grid">
        <section className="panel">
          <h2>Interest Areas</h2>
          <div className="simple-list">
            {summary?.byArea?.length ? (
              summary.byArea.map((item) => (
                <div key={item._id} className="list-row">
                  <span>{item._id}</span>
                  <strong>{item.count}</strong>
                </div>
              ))
            ) : (
              <p className="muted">No data yet.</p>
            )}
          </div>
        </section>

        <section className="panel">
          <h2>Recent Registrations</h2>
          <div className="simple-list">
            {summary?.recent?.length ? (
              summary.recent.map((volunteer) => (
                <div key={volunteer._id} className="list-row">
                  <span>{volunteer.fullName}</span>
                  <span className={`status ${volunteer.status.toLowerCase()}`}>
                    {volunteer.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="muted">No registrations yet.</p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}

function Stat({ title, value }) {
  return (
    <div className="stat">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}
