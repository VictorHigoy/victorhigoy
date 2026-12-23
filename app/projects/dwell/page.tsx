import Image from "next/image";
import GrainyGradient from "@/components/GrainyGradient";
import RevealOnScroll from "@/components/RevealOnScroll";
import { SectionLabel } from "@/components/SectionHeading";
import { dwell } from "@/content/projects";
import { metaBuilder } from "@/helpers/metabuilders";
import styles from "./page.module.css";

const meta = metaBuilder({
  title: "DWELL — Project case study | Victor Higoy Jr",
  description: dwell.description,
  imgUrl: dwell.image,
});

export const metadata = {
  ...meta,
  openGraph: { ...meta.openGraph, url: dwell.caseStudy },
};

const gallery = [
  {
    file: "marketplace",
    alt: "Property filters and a grid of fictional homes for sale and rent.",
    title: "Narrowing the search",
    text: "Visitors can filter and sort 30 fictional listings by criteria such as location, property type and price. Search parameters live in the URL, so opening a shared link restores the same search.",
  },
  {
    file: "map",
    alt: "Property results beside a map of the Philippines with clustered markers.",
    title: "Searching by area",
    text: "The Leaflet map pairs OpenStreetMap tiles with custom price markers. Nearby listings form clusters at wider zoom levels. Visitors can search within geographic boundaries and review matching homes alongside the map.",
  },
  {
    file: "amihan",
    alt: "Amihan Villa’s pool, living room and staircase in the property gallery.",
    title: "Comparing homes",
    text: "Each dynamic property page includes an interactive gallery and a mortgage calculator. Visitors can compare homes side by side and share the comparison through a single URL.",
  },
  {
    file: "mobile",
    alt: "Mobile homepage with stacked location, property type and price controls.",
    title: "Returning on mobile",
    text: "The responsive homepage stacks the search controls on smaller screens. Saved properties persist between visits, and recently viewed homes make it easy to find a listing again. Supabase integration and authentication are planned.",
  },
];

export default function DwellCaseStudy() {
  return (
    <main className={styles.study}>
      <header className={styles.hero}>
        <GrainyGradient />
        <a className="text-link" href="/#projects">← Selected work</a>
        <div data-reveal>
          <h1 className="section-title">{dwell.title}</h1>
          <p>{dwell.subtitle}</p>
        </div>
      </header>
      <section className="section-shell" aria-label="Project overview">
        <SectionLabel>{dwell.type} · {dwell.added} · {dwell.status}</SectionLabel>
        <div className={styles.row}>
          <div>
            <h2>{dwell.role}</h2>
            <p>{dwell.category}</p>
          </div>
          <div>
            <p>{dwell.description}</p>
            <p className={styles.stack}>{dwell.technologies.join(", ")}</p>
            <div className="flex flex-wrap gap-x-8">
              <a className="text-link" href={dwell.link} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
              <a className="text-link" href={dwell.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </div>
        {gallery.map(({ file, title, text, alt }, index) => {
          const mobile = file === "mobile";
          const src = `/images/projects/dwell/${file}.webp`;
          return (
            <article key={file} className={styles.row}>
              <div data-reveal>
                <SectionLabel>(0{index + 1})</SectionLabel>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
              <a href={src} className={styles.screen} data-reveal="image" aria-label={`Open full-size screenshot of ${alt}`}>
                <Image
                  src={src}
                  alt={alt}
                  width={mobile ? 390 : 1920}
                  height={mobile ? 844 : 1080}
                  sizes={mobile ? "390px" : "(max-width: 800px) 89vw, 56vw"}
                  quality={90}
                />
              </a>
            </article>
          );
        })}
        <a className="text-link" href="/#projects">← Back to selected work</a>
      </section>
      <RevealOnScroll />
    </main>
  );
}
