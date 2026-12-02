import { useState } from "react";
import SkillsInput from "./SkillsInput";
import { BIO_LIMIT, MAJORS, validate } from "../utils/validate";

// Where to move the keyboard focus when a field has an error
const FIELD_IDS = {
  name: "name",
  studentId: "studentId",
  major: "major",
  year: "year-1",
  bio: "bio",
  photo: "photo",
};

export default function ProfileForm({ values, setField, photoUrl, onSave }) {
  const [touched, setTouched] = useState({});
  const [triedToSave, setTriedToSave] = useState(false);

  const errors = validate(values);

  // Only show a field's error after the user has left it, or pressed Save
  const errorFor = (field) => ((triedToSave || touched[field]) ? errors[field] : undefined);
  const markTouched = (field) => () => setTouched((t) => ({ ...t, [field]: true }));

  // Accessibility: tie each input to its error message
  const errorProps = (field) =>
    errorFor(field)
      ? { "aria-invalid": true, "aria-describedby": `${field}-error` }
      : {};

  function renderError(field) {
    const message = errorFor(field);
    return message ? (
      <p className="error" id={`${field}-error`}>
        {message}
      </p>
    ) : null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTriedToSave(true);

    const firstError = Object.keys(FIELD_IDS).find((field) => errors[field]);
    if (firstError) {
      document.getElementById(FIELD_IDS[firstError]).focus();
      return;
    }
    onSave();
  }

  const bioLength = values.bio.length;
  const bioTooLong = bioLength >= BIO_LIMIT;

  return (
    <form className="panel profile-form" onSubmit={handleSubmit} noValidate>
      <h2>Edit your profile</h2>
      <p className="required-note">All fields are required unless marked optional.</p>

      <div className="field">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => setField("name", e.target.value)}
          onBlur={markTouched("name")}
          {...errorProps("name")}
        />
        {renderError("name")}
      </div>

      <div className="field">
        <label htmlFor="studentId">Student ID</label>
        <input
          id="studentId"
          type="text"
          inputMode="numeric"
          placeholder="10 digits"
          value={values.studentId}
          // keep digits only, and at most 10 of them
          onChange={(e) => setField("studentId", e.target.value.replace(/\D/g, "").slice(0, 10))}
          onBlur={markTouched("studentId")}
          {...errorProps("studentId")}
        />
        <p className="hint">{values.studentId.length} / 10 digits</p>
        {renderError("studentId")}
      </div>

      <div className="field">
        <label htmlFor="major">Major</label>
        <select
          id="major"
          value={values.major}
          onChange={(e) => setField("major", e.target.value)}
          onBlur={markTouched("major")}
          {...errorProps("major")}
        >
          <option value="">Choose your major</option>
          {MAJORS.map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </select>
        {renderError("major")}
      </div>

      <fieldset className="field" {...errorProps("year")}>
        <legend>Year</legend>
        <div className="years">
          {["1", "2", "3", "4"].map((year) => (
            <label key={year} className="year-option">
              <input
                type="radio"
                id={`year-${year}`}
                name="year"
                value={year}
                checked={values.year === year}
                onChange={(e) => setField("year", e.target.value)}
                onBlur={markTouched("year")}
              />
              <span>Year {year}</span>
            </label>
          ))}
        </div>
        {renderError("year")}
      </fieldset>

      <div className="field">
        <div className="label-row">
          <label htmlFor="bio">Bio</label>
          <span className={bioTooLong ? "counter over" : "counter"} id="bio-counter">
            {bioLength} / {BIO_LIMIT}
          </span>
        </div>
        <textarea
          id="bio"
          rows="4"
          value={values.bio}
          placeholder="A few sentences about you"
          onChange={(e) => setField("bio", e.target.value)}
          onBlur={markTouched("bio")}
          aria-invalid={errorFor("bio") ? true : undefined}
          aria-describedby={errorFor("bio") ? "bio-counter bio-error" : "bio-counter"}
        />
        {renderError("bio")}
      </div>

      <div className="field">
        <span className="label">Profile photo</span>
        <div className="photo-row">
          <div className="photo-preview">
            {photoUrl ? <img src={photoUrl} alt="Your selected profile preview" /> : <span>No photo yet</span>}
          </div>
          <div>
            <label htmlFor="photo" className="file-button">
              {values.photo ? "Change photo" : "Choose photo"}
            </label>
            <input
              id="photo"
              type="file"
              accept="image/*"
              className="file-input"
              onChange={(e) => {
                setField("photo", e.target.files[0] || null);
                setTouched((t) => ({ ...t, photo: true }));
              }}
              {...errorProps("photo")}
            />
            {values.photo && <p className="hint file-name">{values.photo.name}</p>}
          </div>
        </div>
        {renderError("photo")}
      </div>

      <SkillsInput skills={values.skills} onChange={(skills) => setField("skills", skills)} />

      <button type="submit" className="primary full">
        Save profile
      </button>
    </form>
  );
}
