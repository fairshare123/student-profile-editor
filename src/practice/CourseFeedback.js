import { useState } from "react";

// Practice Challenge (Video Lecture) — Course Feedback Form
const TOPICS = ["HTML", "CSS", "JavaScript", "Git", "React"];
const RATINGS = [
  { value: "5", stars: "⭐⭐⭐⭐⭐", label: "5 stars" },
  { value: "4", stars: "⭐⭐⭐⭐", label: "4 stars" },
  { value: "3", stars: "⭐⭐⭐", label: "3 stars" },
];
const MAX_COMMENTS = 300;
const EMPTY = { name: "", studentId: "", rating: "", topics: [], comments: "" };

export default function CourseFeedback() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [doneName, setDoneName] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "comments" ? value.slice(0, MAX_COMMENTS) : value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function toggleTopic(topic, checked) {
    setForm((prev) => ({
      ...prev,
      topics: checked ? [...prev.topics, topic] : prev.topics.filter((t) => t !== topic),
    }));
  }

  // Bonus: Submit stays disabled while any required field is empty
  const requiredEmpty = !form.name.trim() || !form.studentId || !form.rating;

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Student name is required.";
    if (!/^\d{8}$/.test(form.studentId)) errs.studentId = "Student ID must be exactly 8 digits.";
    if (!form.rating) errs.rating = "Please choose a rating.";
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    console.log("Feedback submitted:", form);
    setDoneName(form.name.trim());
  }

  if (doneName) {
    return (
      <div className="success big" role="status">
        <p>Thank you, {doneName}! Your feedback was sent.</p>
        <button type="button" className="secondary" onClick={() => { setForm(EMPTY); setDoneName(""); }}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="fb-name">Student name</label>
        <input id="fb-name" name="name" type="text" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="fb-id">Student ID (8 digits)</label>
        <input id="fb-id" name="studentId" type="number" inputMode="numeric" value={form.studentId}
          onChange={handleChange} aria-invalid={!!errors.studentId} />
        {errors.studentId && <p className="error">{errors.studentId}</p>}
      </div>

      <fieldset className="field">
        <legend>Rating</legend>
        <div className="years">
          {RATINGS.map((r) => (
            <label key={r.value} className="year-option">
              <input type="radio" name="rating" value={r.value} checked={form.rating === r.value} onChange={handleChange} aria-label={r.label} />
              <span aria-hidden="true">{r.stars}</span>
            </label>
          ))}
        </div>
        {errors.rating && <p className="error">{errors.rating}</p>}
      </fieldset>

      <fieldset className="field">
        <legend>Topics covered well <span className="optional">(optional)</span></legend>
        <div className="check-grid">
          {TOPICS.map((topic) => (
            <label key={topic} className="check">
              <input type="checkbox" checked={form.topics.includes(topic)} onChange={(e) => toggleTopic(topic, e.target.checked)} />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <div className="label-row">
          <label htmlFor="fb-comments">Comments <span className="optional">(optional)</span></label>
          <span className="counter">{form.comments.length} / {MAX_COMMENTS}</span>
        </div>
        <textarea id="fb-comments" name="comments" rows="3" value={form.comments} onChange={handleChange} />
      </div>

      <button type="submit" className="primary" disabled={requiredEmpty}>Submit feedback</button>
      {requiredEmpty && <p className="hint">Fill in name, ID and rating to enable Submit.</p>}
    </form>
  );
}
