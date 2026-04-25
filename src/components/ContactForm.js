import React, { useState, useRef } from "react";
import { CONTACT } from "../data/siteData";

const FIELDS = [
  { name: "fullName", label: "Full Name", type: "text", placeholder: "Enter" },
  { name: "company", label: "Company", type: "text", placeholder: "Enter" },
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter" },
  { name: "phone", label: "Phone Number", type: "text", placeholder: "Enter" },
  { name: "projectType", label: "Project Type", type: "select", placeholder: "Enter" },
  { name: "budget", label: "Budget Range", type: "text", placeholder: "Enter" },
  { name: "timeline", label: "Preferred Timeline", type: "text", placeholder: "Enter" },
  { name: "details", label: "Project Details", type: "textarea", placeholder: "Enter" },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "", company: "", email: "", phone: "",
    projectType: "", budget: "", timeline: "", details: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const refs = useRef({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = { ...errors };

    // Validate one by one — find first invalid field
    for (const f of FIELDS) {
      const val = form[f.name]?.trim();
      if (!val) {
        newErrors[f.name] = `${f.label} is required`;
        setErrors(newErrors);
        refs.current[f.name]?.focus();
        return;
      }
      if (f.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newErrors[f.name] = "Enter a valid email address";
        setErrors(newErrors);
        refs.current[f.name]?.focus();
        return;
      }
      // Clear error if field is now valid
      newErrors[f.name] = "";
    }

    // All valid - Send email
    setErrors({});
    setLoading(true);
    
    try {
      const response = await fetch('/send-email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.success) {
        // Show success message and clear form
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setForm({ 
          fullName: "", 
          company: "", 
          email: "", 
          phone: "", 
          projectType: "", 
          budget: "", 
          timeline: "", 
          details: "" 
        });
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderField = (f, full = false) => (
    <div className={`form-group${full ? " full" : ""}`} key={f.name}>
      <label>{f.label}</label>
      {f.type === "select" ? (
        <select
          name={f.name}
          value={form[f.name]}
          onChange={handleChange}
          ref={(el) => (refs.current[f.name] = el)}
          className={errors[f.name] ? "input-error" : ""}
        >
          <option value="">{f.placeholder}</option>
          {CONTACT.projectTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      ) : f.type === "textarea" ? (
        <textarea
          name={f.name}
          rows="4"
          placeholder={f.placeholder}
          value={form[f.name]}
          onChange={handleChange}
          ref={(el) => (refs.current[f.name] = el)}
          className={errors[f.name] ? "input-error" : ""}
        />
      ) : (
        <input
          name={f.name}
          type={f.type}
          placeholder={f.placeholder}
          value={form[f.name]}
          onChange={handleChange}
          ref={(el) => (refs.current[f.name] = el)}
          className={errors[f.name] ? "input-error" : ""}
        />
      )}
      {errors[f.name] && <span className="helper-text">{errors[f.name]}</span>}
    </div>
  );

  return (
    <section className="section form-section">
      <h2>The Intelligence Form</h2>
      {submitted && <div className="form-success">✓ Form submitted successfully!</div>}
      <form className="intel-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          {renderField(FIELDS[0])}
          {renderField(FIELDS[1])}
        </div>
        <div className="form-row">
          {renderField(FIELDS[2])}
          {renderField(FIELDS[3])}
        </div>
        {renderField(FIELDS[4], true)}
        {renderField(FIELDS[5], true)}
        {renderField(FIELDS[6], true)}
        {renderField(FIELDS[7], true)}
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Sending...' : 'Submit'}
        </button>
      </form>
    </section>
  );
}
