import Image from "next/image";
import { projects } from "@/content/projects";
import SectionHeading from "./SectionHeading";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading label="(01) Portfolio">
        Selected work
        <sup className={styles.count}>
          ({projects.length}<span className="sr-only"> projects</span>)
        </sup>
      </SectionHeading>
      <div className={styles.grid}>
        {projects.map((project) => {
          const preview = (
            <>
              <div
                className={styles.preview}
                style={{ backgroundColor: project.backdrop }}
                data-reveal="image"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 700px) 82vw, (max-width: 1000px) 40vw, 46vw"
                  className="object-contain"
                />
              </div>
              <div className={styles.title}>
                <h3>
                  {project.title}
                  {project.status === "live" && <span aria-hidden="true"> ↗</span>}
                </h3>
                <span>
                  Added <time>{project.added}</time>
                </span>
              </div>
            </>
          );

          return (
            <article key={project.title} className={styles.project}>
              {project.caseStudy ? (
                <a href={project.caseStudy} className="block">
                  {preview}
                </a>
              ) : project.status === "live" ? (
                <a
                  href={project.link}
                  className="block"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} website (opens in a new tab)`}
                >
                  {preview}
                </a>
              ) : (
                preview
              )}
              <div className={styles.caption}>
                <p>{project.category}</p>
                {project.status === "archived" && <span>Archived</span>}
                {project.status === "In Development" && <span>{project.status}</span>}
              </div>
              <p className={styles.technologies}>{project.technologies.join(", ")}</p>
              {project.caseStudy && (
                <a className="text-link" href={project.caseStudy}>
                  View case study <span aria-hidden="true">→</span>
                </a>
              )}
              <details className={styles.details}>
                <summary>
                  Project details<span className="sr-only"> for {project.title}</span>
                </summary>
                <p>{project.description}</p>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
