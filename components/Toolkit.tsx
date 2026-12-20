import { toolkit } from "@/content/portfolio";
import SectionHeading from "./SectionHeading";
import styles from "./Toolkit.module.css";

export default function Toolkit() {
  return (
    <section id="toolkit" className={`section-shell ${styles.toolkit}`}>
      <SectionHeading label="(05) Tools & technologies">My toolkit</SectionHeading>
      <div>
        {toolkit.map(({ category, tools }) => (
          <div className={styles.category} key={category} data-reveal>
            <h3>{category}</h3>
            <ul>
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
