export default function ProfilePreview({ profile, photoUrl }) {
  return (
    <article className="preview-card" aria-labelledby="preview-name">
      <p className="preview-label">Profile Preview</p>
      <img className="avatar" src={photoUrl} alt={profile.name} />
      <h2 id="preview-name">{profile.name}</h2>
      <p className="preview-major">{profile.major}</p>

      <dl className="preview-facts">
        <div>
          <dt>Year</dt>
          <dd>{profile.year}</dd>
        </div>
        <div>
          <dt>Student ID</dt>
          <dd>{profile.studentId}</dd>
        </div>
      </dl>

      <p className="preview-bio">{profile.bio}</p>

      {profile.skills.length > 0 && (
        <ul className="tags" aria-label="Skills">
          {profile.skills.map((skill) => (
            <li key={skill} className="tag-item">
              {skill}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
