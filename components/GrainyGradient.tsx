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
  duration?: number;
}

export default function GrainyGradient({
  variant = "hero",
  colors,
  grain = 0.32,
  duration = 26,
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
  } as CSSProperties;

  return <div aria-hidden="true" className={styles.mesh} data-variant={variant} style={style} />;
}
