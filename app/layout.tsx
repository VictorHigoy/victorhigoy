import localFont from "next/font/local";
import "./globals.css";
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
      <body className={geist.className}>{children}</body>
    </html>
  );
}
