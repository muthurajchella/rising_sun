import React, { useState, useRef, useEffect } from "react";
import { CONTACT } from "../data/siteData";

const COUNTRY_CODES = [
  { code: "+1", country: "US", maxLen: 10 },
  { code: "+1", country: "CA", maxLen: 10 },
  { code: "+7", country: "RU", maxLen: 10 },
  { code: "+20", country: "EG", maxLen: 10 },
  { code: "+27", country: "ZA", maxLen: 9 },
  { code: "+30", country: "GR", maxLen: 10 },
  { code: "+31", country: "NL", maxLen: 9 },
  { code: "+32", country: "BE", maxLen: 9 },
  { code: "+33", country: "FR", maxLen: 9 },
  { code: "+34", country: "ES", maxLen: 9 },
  { code: "+36", country: "HU", maxLen: 9 },
  { code: "+39", country: "IT", maxLen: 10 },
  { code: "+40", country: "RO", maxLen: 10 },
  { code: "+41", country: "CH", maxLen: 9 },
  { code: "+43", country: "AT", maxLen: 10 },
  { code: "+44", country: "GB", maxLen: 10 },
  { code: "+45", country: "DK", maxLen: 8 },
  { code: "+46", country: "SE", maxLen: 9 },
  { code: "+47", country: "NO", maxLen: 8 },
  { code: "+48", country: "PL", maxLen: 9 },
  { code: "+49", country: "DE", maxLen: 11 },
  { code: "+52", country: "MX", maxLen: 10 },
  { code: "+54", country: "AR", maxLen: 10 },
  { code: "+55", country: "BR", maxLen: 11 },
  { code: "+56", country: "CL", maxLen: 9 },
  { code: "+57", country: "CO", maxLen: 10 },
  { code: "+60", country: "MY", maxLen: 10 },
  { code: "+61", country: "AU", maxLen: 9 },
  { code: "+62", country: "ID", maxLen: 12 },
  { code: "+63", country: "PH", maxLen: 10 },
  { code: "+64", country: "NZ", maxLen: 9 },
  { code: "+65", country: "SG", maxLen: 8 },
  { code: "+66", country: "TH", maxLen: 9 },
  { code: "+81", country: "JP", maxLen: 10 },
  { code: "+82", country: "KR", maxLen: 10 },
  { code: "+84", country: "VN", maxLen: 10 },
  { code: "+86", country: "CN", maxLen: 11 },
  { code: "+90", country: "TR", maxLen: 10 },
  { code: "+91", country: "IN", maxLen: 10 },
  { code: "+92", country: "PK", maxLen: 10 },
  { code: "+94", country: "LK", maxLen: 9 },
  { code: "+234", country: "NG", maxLen: 10 },
  { code: "+254", country: "KE", maxLen: 9 },
  { code: "+351", country: "PT", maxLen: 9 },
  { code: "+353", country: "IE", maxLen: 9 },
  { code: "+420", country: "CZ", maxLen: 9 },
  { code: "+880", country: "BD", maxLen: 10 },
  { code: "+966", country: "SA", maxLen: 9 },
  { code: "+971", country: "AE", maxLen: 9 },
  { code: "+972", country: "IL", maxLen: 9 },
];

const COUNTRY_MAP = Object.fromEntries(COUNTRY_CODES.map(c => [c.country, c]));
const UNIQUE_CODES = [...new Map(COUNTRY_CODES.map(c => [`${c.code}-${c.country}`, c])).values()]
  .sort((a, b) => a.country.localeCompare(b.country));

const MIN_PHONE_LEN = 6;

const FIELDS = [
  { name: "fullName", label: "Full Name", type: "text", placeholder: "Enter your full name" },
  { name: "company", label: "Company", type: "text", placeholder: "Enter your company name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email address" },
  { name: "projectType", label: "Project Type", type: "select", placeholder: "Select project type" },
  { name: "budget", label: "Budget Range", type: "text", placeholder: "Enter your budget range" },
  { name: "timeline", label: "Preferred Timeline", type: "text", placeholder: "Enter your preferred timeline" },
  { name: "details", label: "Project Details", type: "textarea", placeholder: "Describe your project requirements" },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "", company: "", email: "", phone: "",
    countryCode: "IN", projectType: "", budget: "", timeline: "", details: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const refs = useRef({});

  const selectedCountry = COUNTRY_MAP[form.countryCode] || COUNTRY_MAP["IN"];
  const maxLen = selectedCountry.maxLen;

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then(r => r.json())
      .then(data => {
        if (data.country_code && COUNTRY_MAP[data.country_code]) {
          setForm(prev => ({ ...prev, countryCode: data.country_code }));
        }
      })
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleCountryChange = (e) => {
    const country = e.target.value;
    setForm(prev => ({ ...prev, countryCode: country, phone: "" }));
    if (errors.phone) setErrors(prev => ({ ...prev, phone: "" }));
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(0, maxLen);
    setForm(prev => ({ ...prev, phone: val }));
    if (errors.phone) setErrors(prev => ({ ...prev, phone: "" }));
  };

  const allFields = [...FIELDS.slice(0, 3), { name: "phone", label: "Phone Number" }, ...FIELDS.slice(3)];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    for (const f of allFields) {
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
      if (f.name === "phone") {
        if (val.length < MIN_PHONE_LEN) {
          newErrors[f.name] = `Minimum ${MIN_PHONE_LEN} digits required`;
          setErrors(newErrors);
          refs.current[f.name]?.focus();
          return;
        }
        if (val.length > maxLen) {
          newErrors[f.name] = `Maximum ${maxLen} digits for ${form.countryCode}`;
          setErrors(newErrors);
          refs.current[f.name]?.focus();
          return;
        }
      }
    }

    setErrors({});
    setLoading(true);

    try {
      const submitData = { ...form, phone: `${selectedCountry.code} ${form.phone}` };
      delete submitData.countryCode;
      const response = await fetch('/send-email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setForm(prev => ({
          fullName: "", company: "", email: "", phone: "",
          countryCode: prev.countryCode, projectType: "", budget: "", timeline: "", details: "",
        }));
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
          ref={el => (refs.current[f.name] = el)}
          className={errors[f.name] ? "input-error" : ""}
        >
          <option value="">{f.placeholder}</option>
          {CONTACT.projectTypes.map(t => (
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
          ref={el => (refs.current[f.name] = el)}
          className={errors[f.name] ? "input-error" : ""}
        />
      ) : (
        <input
          name={f.name}
          type={f.type}
          placeholder={f.placeholder}
          value={form[f.name]}
          onChange={handleChange}
          ref={el => (refs.current[f.name] = el)}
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
          <div className="form-group">
            <label>Phone Number</label>
            <div className={`phone-input-wrap${errors.phone ? " phone-input-error" : ""}`}>
              <select
                name="countryCode"
                value={form.countryCode}
                onChange={handleCountryChange}
                className="phone-code-select"
              >
                {UNIQUE_CODES.map(c => (
                  <option key={c.country} value={c.country}>
                    {c.country} {c.code}
                  </option>
                ))}
              </select>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your mobile number"
                value={form.phone}
                onChange={handlePhoneChange}
                maxLength={maxLen}
                ref={el => (refs.current.phone = el)}
                className="phone-number-input"
              />
            </div>
            {errors.phone && <span className="helper-text">{errors.phone}</span>}
          </div>
        </div>
        {renderField(FIELDS[3], true)}
        {renderField(FIELDS[4], true)}
        {renderField(FIELDS[5], true)}
        {renderField(FIELDS[6], true)}
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Sending...' : 'Submit'}
        </button>
      </form>
    </section>
  );
}
