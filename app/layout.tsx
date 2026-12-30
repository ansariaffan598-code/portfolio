import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./globals.css";
import { profile } from "@/data/site";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: `${profile.name}, ${profile.role}`,
  description:
    "Ansari Affan builds internal web apps for real business operations: order and payment reconciliation, HR and attendance, lead recovery and ad reporting.",
  openGraph: {
    title: `${profile.name}, ${profile.role}`,
    description: profile.headline,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
