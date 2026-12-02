import { useEffect, useRef, useState } from "react";
import ProfileForm from "./components/ProfileForm";
import ProfilePreview from "./components/ProfilePreview";
import { usePhotoUrl } from "./hooks/usePhotoUrl";
import PracticePage from "./practice/PracticePage";
import "./App.css";

const EMPTY_PROFILE = {
  name: "",
  studentId: "",
  major: "",
  year: "",
  bio: "",
  photo: null,
  skills: [],
};

export default function App() {
  // What is typed in the form right now (controlled inputs)
  const [values, setValues] = useState(EMPTY_PROFILE);
  // The last profile that passed validation and was saved
  const [saved, setSaved] = useState(null);
  // Which tab is open: the homework or the practice exercises
  const [page, setPage] = useState("editor");

  const formPhotoUrl = usePhotoUrl(values.photo);
  const savedPhotoUrl = usePhotoUrl(saved ? saved.photo : null);
  const previewRef = useRef(null);

  function setField(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  function handleSave() {
    setSaved({ ...values, skills: [...values.skills] });
  }

  // After saving, bring the card into view (helps on phones)
  useEffect(() => {
    if (saved && previewRef.current && previewRef.current.scrollIntoView) {
      previewRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [saved]);

  const hasUnsavedChanges = saved !== null && JSON.stringify({ ...values, photo: values.photo?.name }) !== JSON.stringify({ ...saved, photo: saved.photo?.name });

  return (
    <div className="app">
      <header className="app-header">
        <span className="tag">Week 13 · React forms</span>
        <h1>
          Student Profile <em>Editor</em>
        </h1>
        <p>Fill in your details and save to see your profile card.</p>
        <nav className="tabs" aria-label="Pages">
          <button type="button" aria-pressed={page === "editor"} onClick={() => setPage("editor")}>
            Profile Editor
          </button>
          <button type="button" aria-pressed={page === "practice"} onClick={() => setPage("practice")}>
            Practice &amp; Challenges
          </button>
        </nav>
      </header>

      {page === "practice" ? (
        <main className="practice-main">
          <PracticePage />
        </main>
      ) : (
      <main className="layout">
        <ProfileForm values={values} setField={setField} photoUrl={formPhotoUrl} onSave={handleSave} />

        <section className="preview-area" ref={previewRef} aria-label="Profile preview">
          <p className="visually-hidden" role="status">
            {saved ? `Profile saved for ${saved.name}.` : ""}
          </p>
          {saved ? (
            <>
              <ProfilePreview profile={saved} photoUrl={savedPhotoUrl} />
              {hasUnsavedChanges && (
                <p className="unsaved">You have changes that aren't saved yet. Press Save profile to update the card.</p>
              )}
            </>
          ) : (
            <div className="preview-empty">
              <div className="empty-avatar" aria-hidden="true"></div>
              <p className="preview-label">Profile Preview</p>
              <p>Your card will appear here after you save.</p>
            </div>
          )}
        </section>
      </main>
      )}

      <footer className="app-footer">
        <p>Dipika Aryal · Web Programming © 2026</p>
      </footer>
    </div>
  );
}
