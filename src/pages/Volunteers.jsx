import { useEffect, useState } from "react";
import api from "../api.js";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [filters, setFilters] = useState({ status: "All", search: "" });
  const [message, setMessage] = useState("");

  async function loadVolunteers() {
    const { data } = await api.get("/volunteers", { params: filters });
    setVolunteers(data);
  }

  useEffect(() => {
    loadVolunteers().catch(() => setMessage("Unable to load volunteers."));
  }, [filters.status]);

  async function updateStatus(id, status) {
    await api.patch(`/volunteers/${id}`, { status });
    await loadVolunteers();
  }

  async function deleteVolunteer(id) {
    const shouldDelete = window.confirm("Delete this volunteer registration?");
    if (!shouldDelete) {
      return;
    }

    await api.delete(`/volunteers/${id}`);
    await loadVolunteers();
  }

  function handleSearch(event) {
    event.preventDefault();
    loadVolunteers().catch(() => setMessage("Search failed."));
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <h1>Volunteers</h1>
          <p className="muted">Search, approve, reject, or remove volunteer registrations.</p>
        </div>
      </div>

      <form className="toolbar" onSubmit={handleSearch}>
        <input
          placeholder="Search name, email, city, or area"
          value={filters.search}
          onChange={(event) => setFilters({ ...filters, search: event.target.value })}
        />
        <select
          value={filters.status}
          onChange={(event) => setFilters({ ...filters, status: event.target.value })}
        >
          <option>All</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <button className="button secondary">Search</button>
      </form>

      {message && <p className="notice">{message}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>City</th>
              <th>Area</th>
              <th>Availability</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {volunteers.map((volunteer) => (
              <tr key={volunteer._id}>
                <td>
                  <strong>{volunteer.fullName}</strong>
                  <span className="subtext">{volunteer.skills}</span>
                </td>
                <td>
                  {volunteer.email}
                  <span className="subtext">{volunteer.phone}</span>
                </td>
                <td>{volunteer.city}</td>
                <td>{volunteer.interestArea}</td>
                <td>{volunteer.availability}</td>
                <td>
                  <span className={`status ${volunteer.status.toLowerCase()}`}>
                    {volunteer.status}
                  </span>
                </td>
                <td className="row-actions">
                  <button onClick={() => updateStatus(volunteer._id, "Approved")}>Approve</button>
                  <button onClick={() => updateStatus(volunteer._id, "Rejected")}>Reject</button>
                  <button className="danger" onClick={() => deleteVolunteer(volunteer._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!volunteers.length && (
              <tr>
                <td colSpan="7" className="empty">
                  No volunteers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
