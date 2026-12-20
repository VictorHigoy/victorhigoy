import GrainyGradient from "./GrainyGradient";
import Navigation from "./Navigation";
import styles from "./Hero.module.css";

export default function HomePage() {
  return (
    <section id="home" className={styles.hero}>
      <GrainyGradient />
      <Navigation />
      <div className={styles.copy}>
        <h1>Victor <span className="whitespace-nowrap">Higoy Jr.</span></h1>
        <p>
          UI/UX designer and frontend developer<br />
          based in La Union, Philippines.
        </p>
      </div>
      <a className={styles.work} href="#projects">
        Selected work <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
