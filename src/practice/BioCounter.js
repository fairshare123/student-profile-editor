import { useState } from "react";

// Exercise 1 — Live character counter (max 200, textarea locks at the limit)
const MAX = 200;

export default function BioCounter() {
  const [bio, setBio] = useState("");
  const atLimit = bio.length >= MAX;

  return (
    <div className="field">
      <div className="label-row">
        <label htmlFor="ex1-bio">Your bio</label>
        <span className={atLimit ? "counter over" : "counter"} id="ex1-count">
          {bio.length} / {MAX}
        </span>
      </div>
      <textarea
        id="ex1-bio"
        rows="4"
        value={bio}
        disabled={atLimit}
        aria-describedby="ex1-count"
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        placeholder="Type until you reach 200 characters"
      />
      {atLimit && (
        <p className="error">
          Limit reached, so the box is locked.{" "}
          <button type="button" className="link-button" onClick={() => setBio(bio.slice(0, MAX - 1))}>
            Unlock (remove last character)
          </button>
        </p>
      )}
    </div>
  );
}
