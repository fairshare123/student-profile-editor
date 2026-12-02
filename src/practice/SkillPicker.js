import { useState } from "react";

// Exercise 3 — Skills checklist with a live counter and a "max 3" warning
const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL"];

export default function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected((prev) => (checked ? [...prev, skill] : prev.filter((s) => s !== skill)));
  }

  return (
    <fieldset className="field">
      <legend>Pick your top skills</legend>
      <p className={selected.length > 3 ? "counter over" : "counter"}>Selected: {selected.length} / 3</p>
      <div className="check-grid">
        {SKILLS.map((skill) => (
          <label key={skill} className="check">
            <input type="checkbox" checked={selected.includes(skill)} onChange={(e) => toggle(skill, e.target.checked)} />
            {skill}
          </label>
        ))}
      </div>
      {selected.length > 3 && <p className="error" role="alert">Please select at most 3 skills.</p>}
    </fieldset>
  );
}
