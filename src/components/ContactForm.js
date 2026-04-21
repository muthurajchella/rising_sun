import React, { useState } from "react";
import { CONTACT } from "../data/siteData";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "", company: "", email: "", phone: "",
    projectType: "", budget: "", timeline: "", details: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert("Form submitted!"); };

  return (
    <section className="section form-section">
      <h2>The Intelligence Form</h2>
      <form className="intel-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input name="fullName" placeholder="Enter" value={form.fullName} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Company</label>
            <input name="company" placeholder="Enter" value={form.company} onChange={handleChange} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email Address</label>
            <input name="email" type="email" placeholder="Enter" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input name="phone" placeholder="Enter" value={form.phone} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group full">
          <label>Project Type</label>
          <select name="projectType" value={form.projectType} onChange={handleChange}>
            <option value="">Enter</option>
            {CONTACT.projectTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group full">
          <label>Budget Range</label>
          <input name="budget" placeholder="Enter" value={form.budget} onChange={handleChange} />
        </div>
        <div className="form-group full">
          <label>Preferred Timeline</label>
          <input name="timeline" placeholder="Enter" value={form.timeline} onChange={handleChange} />
        </div>
        <div className="form-group full">
          <label>Project Details</label>
          <textarea name="details" rows="4" placeholder="Enter" value={form.details} onChange={handleChange} />
        </div>
        <button type="submit" className="btn-submit">Submit</button>
      </form>
    </section>
  );
}
