import { useState } from "react";

const MAX_SKILLS = 8;

// Stretch goal: type a skill and press Enter (or Add) to turn it into a tag.
export default function SkillsInput({ skills, onChange }) {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  function addSkill() {
    const skill = text.trim().replace(/,$/, "");
    if (!skill) return;

    if (skills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
      setMessage(`"${skill}" is already added.`);
    } else if (skills.length >= MAX_SKILLS) {
      setMessage(`You can add up to ${MAX_SKILLS} skills.`);
    } else {
      onChange([...skills, skill]);
      setMessage("");
    }
    setText("");
  }

  function handleKeyDown(event) {
    // Enter or comma adds the tag instead of submitting the whole form
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill();
    }
  }

  function removeSkill(skillToRemove) {
    onChange(skills.filter((s) => s !== skillToRemove));
  }

  return (
    <div className="field">
      <label htmlFor="skills">
        Skills <span className="optional">(optional)</span>
      </label>
      <div className="row">
        <input
          id="skills"
          type="text"
          value={text}
          placeholder="e.g. React"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-describedby="skills-hint"
        />
        <button type="button" className="secondary" onClick={addSkill}>
          Add
        </button>
      </div>
      <p className="hint" id="skills-hint">
        Press Enter to add a skill.
      </p>
      {message && <p className="error">{message}</p>}

      {skills.length > 0 && (
        <ul className="tags">
          {skills.map((skill) => (
            <li key={skill} className="tag-item">
              {skill}
              <button type="button" onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
