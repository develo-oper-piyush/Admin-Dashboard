import { useEffect, useState } from "react";
import api from "../api.js";

export default function Reports() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get("/reports/summary").then(({ data }) => setSummary(data));
  }, []);

  async function downloadCsv() {
    const response = await api.get("/reports/csv", { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "volunteer-report.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <h1>Reports</h1>
          <p className="muted">Review registration totals and export a CSV report.</p>
        </div>
        <button className="button primary" onClick={downloadCsv}>
          Download CSV
        </button>
      </div>

      <div className="stats-grid">
        <ReportCard label="Total registrations" value={summary?.total ?? "..."} />
        <ReportCard label="Pending review" value={summary?.pending ?? "..."} />
        <ReportCard label="Approved volunteers" value={summary?.approved ?? "..."} />
        <ReportCard label="Rejected applications" value={summary?.rejected ?? "..."} />
      </div>

      <section className="panel">
        <h2>Registrations by Interest Area</h2>
        <div className="simple-list">
          {summary?.byArea?.map((item) => (
            <div className="list-row" key={item._id}>
              <span>{item._id}</span>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

function ReportCard({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
