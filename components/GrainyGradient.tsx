import type { CSSProperties } from "react";
import styles from "./GrainyGradient.module.css";

const palette = {
  cream: "#F8EEE5",
  blue: "#003CFF",
  deep: "#0026CC",
  lavender: "#B8B9FF",
  peach: "#FFB49A",
};

interface GradientProps {
  variant?: "hero" | "contact";
  colors?: Partial<typeof palette>;
  grain?: number;
  /** Base cycle in seconds. Each hero layer uses a different multiple. */
  duration?: number;
  /** Hero movement range, from 0 (still) to 1 (full). */
  intensity?: number;
}

export default function GrainyGradient({
  variant = "hero",
  colors,
  grain = 0.32,
  duration = variant === "hero" ? 8 : 26,
  intensity = 1,
}: GradientProps) {
  const { cream, blue, deep, lavender, peach } = { ...palette, ...colors };
  const style = {
    "--cream": cream,
    "--blue": blue,
    "--deep": deep,
    "--lavender": lavender,
    "--peach": peach,
    "--grain": grain,
    "--duration": duration + "s",
    "--intensity": Math.min(1, Math.max(0, intensity)),
  } as CSSProperties;

  return (
    <div aria-hidden="true" className={styles.mesh} data-variant={variant} style={style}>
      {variant === "hero" && (
        <>
          <span className={styles.lavender} />
          <span className={styles.cream} />
          <span className={styles.blue} />
          <span className={styles.deep} />
          <span className={styles.peach} />
        </>
      )}
    </div>
  );
}
