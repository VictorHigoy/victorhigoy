import { services } from "@/content/portfolio";
import ExpandableRow from "./ExpandableRow";
import SectionHeading from "./SectionHeading";
import styles from "./Rows.module.css";

export default function Expertise() {
  return (
    <section id="expertise" className={`section-shell ${styles.expertise}`}>
      <SectionHeading label="(03) Expertise">What I do</SectionHeading>
      {services.map((service, index) => (
        <ExpandableRow
          key={service.name}
          variant="service"
          defaultOpen={index === 0}
          summary={
            <>
              <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
              <span>{service.name}</span>
            </>
          }
        >
          <p>{service.description}</p>
          <p className={styles.tools}>{service.tools.join(" · ")}</p>
        </ExpandableRow>
      ))}
    </section>
  );
}
