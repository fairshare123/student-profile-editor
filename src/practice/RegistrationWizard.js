import { useState } from "react";

// Code Challenge (slide 29) — 3-step registration wizard
const EMPTY = {
  name: "", email: "",
  username: "", password: "", confirm: "",
  role: "Student", newsletter: false,
};

function stepErrors(step, f) {
  const e = {};
  if (step === 1) {
    if (f.name.trim().length < 2) e.name = "Name must be at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email address.";
  }
  if (step === 2) {
    if (f.username.length < 3) e.username = "Username must be at least 3 characters.";
    else if (/\s/.test(f.username)) e.username = "Username can't contain spaces.";
    if (f.password.length < 8) e.password = "Password must be at least 8 characters.";
    if (f.confirm !== f.password || !f.confirm) e.confirm = "Passwords must match.";
  }
  return e;
}

export default function RegistrationWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [finished, setFinished] = useState(false);

  const errors = stepErrors(step, form);
  const stepValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));
  const show = (field) => touched[field] && errors[field];

  function field(name, label, type = "text") {
    return (
      <div className="field">
        <label htmlFor={`rw-${name}`}>{label}</label>
        <input id={`rw-${name}`} name={name} type={type} value={form[name]} onChange={handleChange} onBlur={blur}
          aria-invalid={!!show(name)} aria-describedby={`rw-${name}-error`} />
        <p className="error" id={`rw-${name}-error`}>{show(name) || ""}</p>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(form); // final submit: the full form object
    setFinished(true);
  }

  if (finished) {
    return (
      <div className="success big" role="status">
        <p>Registered! The full form object was logged to the console (F12).</p>
        <button type="button" className="secondary" onClick={() => { setForm(EMPTY); setStep(1); setTouched({}); setFinished(false); }}>
          Start again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="step-label">Step {step} of 3</p>
      <div className="progress" aria-hidden="true"><span style={{ width: `${(step / 3) * 100}%` }} /></div>

      {step === 1 && (<>{field("name", "Name")}{field("email", "Email", "email")}</>)}

      {step === 2 && (<>{field("username", "Username")}{field("password", "Password", "password")}{field("confirm", "Confirm password", "password")}</>)}

      {step === 3 && (
        <>
          <fieldset className="field">
            <legend>Role</legend>
            <div className="years three">
              {["Student", "TA", "Instructor"].map((role) => (
                <label key={role} className="year-option">
                  <input type="radio" name="role" value={role} checked={form.role === role} onChange={handleChange} />
                  <span>{role}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="check field">
            <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
            Subscribe to the newsletter
          </label>
          <dl className="summary">
            <dt>Name</dt><dd>{form.name}</dd>
            <dt>Email</dt><dd>{form.email}</dd>
            <dt>Username</dt><dd>{form.username}</dd>
            <dt>Password</dt><dd>{"•".repeat(form.password.length)}</dd>
            <dt>Role</dt><dd>{form.role}</dd>
            <dt>Newsletter</dt><dd>{form.newsletter ? "Yes" : "No"}</dd>
          </dl>
        </>
      )}

      <div className="wizard-buttons">
        {step > 1 && <button type="button" className="secondary" onClick={() => setStep(step - 1)}>Previous</button>}
        {/* Different keys make React create a new button, so the click on Next
            can't turn into a click on Register when step 3 appears */}
        {step < 3 ? (
          <button key="next" type="button" className="primary" disabled={!stepValid} onClick={() => setStep(step + 1)}>Next</button>
        ) : (
          <button key="register" type="submit" className="primary">Register</button>
        )}
      </div>
    </form>
  );
}
