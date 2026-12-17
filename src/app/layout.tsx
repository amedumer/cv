import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import React from "react";

import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Omer Kayabasi",
  description:
    "CV of Omer Kayabasi, Senior Forward Deployed Engineer in London, UK. Google, Meta, Millicent Labs, Imperial College London.",
  metadataBase: new URL("https://kayabasi.co.uk"),
  openGraph: {
    title: "Omer Kayabasi",
    description:
      "Senior Forward Deployed Engineer in London, UK. Applied AI, distributed systems, and enterprise architecture.",
    url: "https://kayabasi.co.uk",
    siteName: "Omer Kayabasi",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-white font-sans text-zinc-950 antialiased selection:bg-zinc-950 selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
