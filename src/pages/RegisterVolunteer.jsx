import { useState } from "react";
import api from "../api.js";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  availability: "Flexible",
  skills: "",
  interestArea: "Community Support",
};

export default function RegisterVolunteer() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      await api.post("/volunteers", form);
      setForm(initialForm);
      setMessage("Thanks for registering. Your application is now pending review.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to submit registration.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page narrow">
      <h1>Volunteer Registration</h1>
      <p className="muted">Fill in your details so the team can match you with the right work.</p>

      <form className="form-panel" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="fullName" value={form.fullName} onChange={updateField} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} required />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={updateField} required />
        </label>
        <label>
          City
          <input name="city" value={form.city} onChange={updateField} required />
        </label>
        <label>
          Availability
          <select name="availability" value={form.availability} onChange={updateField}>
            <option>Flexible</option>
            <option>Weekdays</option>
            <option>Weekends</option>
            <option>Evenings</option>
          </select>
        </label>
        <label>
          Interest Area
          <select name="interestArea" value={form.interestArea} onChange={updateField}>
            <option>Community Support</option>
            <option>Education</option>
            <option>Health</option>
            <option>Environment</option>
            <option>Events</option>
          </select>
        </label>
        <label className="full-span">
          Skills
          <textarea
            name="skills"
            value={form.skills}
            onChange={updateField}
            placeholder="Teaching, first aid, event setup, social media..."
            required
          />
        </label>

        <button className="button primary full-span" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Registration"}
        </button>
      </form>

      {message && <p className="notice">{message}</p>}
    </section>
  );
}
