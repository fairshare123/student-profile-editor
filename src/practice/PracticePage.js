import BioCounter from "./BioCounter";
import ContactForm from "./ContactForm";
import SkillPicker from "./SkillPicker";
import CourseFeedback from "./CourseFeedback";
import RegistrationWizard from "./RegistrationWizard";

const SECTIONS = [
  { id: "ex1", tag: "Study Guide · Exercise 1", title: "Live character counter", Comp: BioCounter },
  { id: "ex2", tag: "Study Guide · Exercise 2", title: "Contact form with validation", Comp: ContactForm },
  { id: "ex3", tag: "Study Guide · Exercise 3", title: "Skills checklist with counter", Comp: SkillPicker },
  { id: "challenge", tag: "Video Lecture · Practice Challenge", title: "Course feedback form", Comp: CourseFeedback },
  { id: "wizard", tag: "Slides · Code Challenge", title: "Multi-step registration", Comp: RegistrationWizard },
];

export default function PracticePage() {
  return (
    <div className="practice">
      <nav className="practice-nav" aria-label="Practice sections">
        {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
      </nav>
      {SECTIONS.map(({ id, tag, title, Comp }) => (
        <section key={id} id={id} className="panel practice-card" aria-labelledby={`${id}-title`}>
          <p className="preview-label">{tag}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          <Comp />
        </section>
      ))}
    </div>
  );
}
