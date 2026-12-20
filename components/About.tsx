import { profile } from "@/content/portfolio";
import ResumeLink from "./ResumeLink";
import { SectionLabel } from "./SectionHeading";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={`section-shell ${styles.about}`}>
      <div data-reveal>
        <h2><SectionLabel>(02) About me</SectionLabel></h2>
        <p className={styles.statement}>{profile.statement}</p>
      </div>
      <div className={styles.bio} data-reveal>
        {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ResumeLink>Download Resume</ResumeLink>
      </div>
    </section>
  );
}
