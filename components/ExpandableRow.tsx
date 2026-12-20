"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Rows.module.css";

interface ExpandableRowProps {
  variant: "service" | "job";
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function ExpandableRow({
  variant,
  summary,
  children,
  defaultOpen = false,
}: ExpandableRowProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className={styles[variant]} data-reveal>
      <h3>
        <button
          type="button"
          className={styles.trigger}
          aria-controls={panelId}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {summary}
          <span className={styles.toggle} aria-hidden="true" />
        </button>
      </h3>
      <div className={styles.panel} id={panelId} aria-hidden={!open}>
        <div className={styles.clip}>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </div>
  );
}
