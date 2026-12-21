import type { Metadata } from "next";
import { event } from "../lib/event";
import { siteUrl } from "../lib/site";
import "./globals.css";

const title = "HackFest is moving to the spring semester | Rutgers–Newark";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: event.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: siteUrl,
    title,
    description: event.description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: event.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
