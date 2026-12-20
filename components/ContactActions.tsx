"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { profile } from "@/content/portfolio";
import styles from "./Footer.module.css";

const mailto = `mailto:${profile.email}`;

export function ContactHeading() {
  const arrow = useRef<SVGSVGElement>(null);

  function followPointer(event: PointerEvent<HTMLAnchorElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
    ) return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width - .5) * 24;
    const y = ((event.clientY - top) / height - .5) * 24;
    if (arrow.current) arrow.current.style.transform = `translate(${x}px, ${y}px)`;
  }

  return (
    <h2 className={styles.invitation}>
      <a
        href={mailto}
        onPointerMove={followPointer}
        onPointerLeave={() => arrow.current?.style.removeProperty("transform")}
      >
        Let’s work<br />
        together.
        <svg ref={arrow} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M6 74 74 6M6 6h68v68" stroke="currentColor" strokeWidth="7" />
        </svg>
      </a>
    </h2>
  );
}

export function Email() {
  const address = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied!");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setMessage("Copy the selected address");
    }
  }

  return (
    <div className={styles.email}>
      <a ref={address} href={mailto} className="text-link">{profile.email}</a>
      <button className="text-link" type="button" onClick={copyEmail} aria-label="Copy email">
        <span role="status">{message || "Copy email"}</span>
      </button>
    </div>
  );
}

const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timeZone,
  hour: "numeric",
  minute: "2-digit",
});
const yearFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timeZone,
  year: "numeric",
});

export function ManilaTime({ buildDate }: { buildDate: string }) {
  const [now, setNow] = useState<Date>();

  useEffect(() => {
    let timer: number;
    function tick() {
      const date = new Date();
      setNow(date);
      timer = window.setTimeout(tick, 60000 - (date.getTime() % 60000));
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <p>© {yearFormat.format(now ?? new Date(buildDate))} {profile.name}</p>
      <p>
        {profile.location}
        {now && <time dateTime={now.toISOString()}> · {timeFormat.format(now)}</time>}
      </p>
    </>
  );
}
