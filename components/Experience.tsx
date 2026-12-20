import { experience } from "@/content/portfolio";
import ExpandableRow from "./ExpandableRow";
import SectionHeading from "./SectionHeading";
import styles from "./Rows.module.css";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading label="(04) Work & education">Experience</SectionHeading>
      {experience.map(({ company, role, period, description }) => (
        <ExpandableRow
          key={company + role}
          variant="job"
          summary={
            <>
              <span className={styles.period}>{period}</span>
              <span className={styles.company}>{company}</span>
              <span className={styles.role}>{role}</span>
            </>
          }
        >
          <p>{description}</p>
        </ExpandableRow>
      ))}
    </section>
  );
}
