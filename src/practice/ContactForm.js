import { useState } from "react";

// Exercise 2 — Contact form: one handler for all fields, validate on submit,
// show a thank-you message, then reset the form.
const EMPTY = { name: "", email: "", message: "" };
const LABELS = { name: "Name", email: "Email", message: "Message" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [thanksName, setThanksName] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.message.trim()) errs.message = "Message is required.";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setThanksName(form.name.trim());
    setForm(EMPTY); // reset
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {thanksName && (
        <p className="success" role="status">
          Thank you, {thanksName}! I'll be in touch.
        </p>
      )}
      {Object.keys(EMPTY).map((field) => (
        <div className="field" key={field}>
          <label htmlFor={`ex2-${field}`}>{LABELS[field]}</label>
          {field === "message" ? (
            <textarea id={`ex2-${field}`} name={field} rows="3" value={form[field]} onChange={handleChange}
              aria-invalid={!!errors[field]} aria-describedby={`ex2-${field}-error`} />
          ) : (
            <input id={`ex2-${field}`} name={field} type={field === "email" ? "email" : "text"} value={form[field]}
              onChange={handleChange} aria-invalid={!!errors[field]} aria-describedby={`ex2-${field}-error`} />
          )}
          <p className="error" id={`ex2-${field}-error`}>{errors[field]}</p>
        </div>
      ))}
      <button type="submit" className="primary">Send</button>
    </form>
  );
}
