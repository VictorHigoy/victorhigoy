"use client";

import Script from "next/script";

const baseUrl = "https://vdk-viber-runtime-prod.bot.botpress.host";
const botId = "d100e0c2-6d51-40a1-b3c4-d948cddf74b8";

declare global {
  interface Window {
    VdkEdgeWebchat?: {
      mount(options: Record<string, unknown>): unknown;
    };
    askVictorInit?: Promise<void>;
  }
}

async function mountChat() {
  const runtime = window.VdkEdgeWebchat;
  if (!runtime) throw new Error("Botpress runtime unavailable");

  const response = await fetch(`${baseUrl}/edge/bots/${botId}/config`);
  if (!response.ok) throw new Error(`Botpress config returned ${response.status}`);
  const { webchat } = await response.json();
  await runtime.mount({ ...webchat, mode: "bubble", baseUrl, botId });
}

function initializeChat() {
  // Share the pending and completed mount across remounts in this document.
  window.askVictorInit ??= mountChat().catch((error) => {
    delete window.askVictorInit;
    console.warn("Ask Victor could not start.", error);
  });
}

export default function BotpressChat() {
  return (
    <Script
      src={`${baseUrl}/edge/webchat.js`}
      strategy="afterInteractive"
      onReady={initializeChat}
      onError={() => console.warn("Ask Victor could not load.")}
    />
  );
}
