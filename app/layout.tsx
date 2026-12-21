import localFont from "next/font/local";
import "./globals.css";
import BotpressChat from "@/components/BotpressChat";
import PortfolioAnalytics from "@/components/PortfolioAnalytics";
import { metaBuilder } from "@/helpers/metabuilders";

const geist = localFont({ src: "../components/geist.woff2", weight: "100 900" });

export async function generateMetadata() {
  return metaBuilder({
    title: "Victor Higoy Jr",
    description: "Frontend Developer based in the Philippines",
  });
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.css"
        />
      </head>
      <body className={geist.className}>
        {children}
        <BotpressChat />
        <PortfolioAnalytics />
      </body>
    </html>
  );
}
