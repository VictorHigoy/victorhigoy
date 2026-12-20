"use client";

import { inView } from "framer-motion";
import { useEffect } from "react";

export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Content stays visible until the one-time entrance starts, even without JS.
    return inView("[data-reveal]", ({ target }) => {
      target.classList.add("revealed");
    });
  }, []);

  return null;
}
