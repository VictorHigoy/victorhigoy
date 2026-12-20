import { socials } from "@/content/portfolio";
import { ContactHeading, Email, ManilaTime } from "./ContactActions";
import GrainyGradient from "./GrainyGradient";
import ResumeLink from "./ResumeLink";
import { SectionLabel } from "./SectionHeading";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={`section-shell ${styles.contact}`}>
      <GrainyGradient variant="contact" duration={24} />
      <div data-reveal>
        <SectionLabel>(06) Contact</SectionLabel>
        <ContactHeading />
      </div>
      <div className={styles.links}>
        <Email />
        <div className={styles.socials}>
          {socials.map(({ name, link }) => (
            <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="text-link">
              {name} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <ResumeLink>Resume</ResumeLink>
        </div>
      </div>
      <div className={styles.colophon}>
        <ManilaTime buildDate={new Date().toISOString()} />
        <a className="text-link" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
