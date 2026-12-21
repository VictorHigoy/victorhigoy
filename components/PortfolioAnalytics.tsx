"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

function allowed() {
  try {
    return window.localStorage.getItem("excludeAnalytics") !== "true";
  } catch {
    return false;
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

const isAdmin = (path: string) => /^\/admin(?:\/|$)/i.test(path);

// An already loaded script can still receive custom events after navigation.
const beforeSend: BeforeSend = (event) => {
  if (!allowed() || isAdmin(window.location.pathname)) return null;
  return isAdmin(new URL(event.url, window.location.href).pathname) ? null : event;
};

export default function PortfolioAnalytics() {
  const path = usePathname();
  const enabled = useSyncExternalStore(subscribe, allowed, () => false);
  if (!enabled || !path || isAdmin(path)) return null;
  return <Analytics beforeSend={beforeSend} />;
}
