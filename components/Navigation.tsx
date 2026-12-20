"use client";

import { useRef, useState } from "react";
import styles from "./Hero.module.css";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav
      aria-label="Primary"
      className={styles.nav}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <a className={styles.brand} href="#home" onClick={() => setOpen(false)}>
        victorH.
      </a>
      <button
        ref={toggle}
        aria-expanded={open}
        aria-controls="hero-links"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <div id="hero-links" className={styles.links} data-open={open}>
        <a href="#projects" onClick={() => setOpen(false)}>Work</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#contact" onClick={() => setOpen(false)}>
          Contact <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}
