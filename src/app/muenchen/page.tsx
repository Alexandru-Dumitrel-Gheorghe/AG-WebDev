import type { Metadata } from "next";
import Client from "./Client";
import MuenchenStructuredData from "./MuenchenStructuredData";

export const metadata: Metadata = {
  title: "Webdesign München | AG WebDev – Moderne Websites & SEO",
  description:
    "Webdesign und SEO in München: schnelle Next.js-Websites, technische SEO, Performance & Betreuung für Unternehmen, Selbstständige und Startups.",
  alternates: {
    canonical: "https://www.ag-webdev.de/muenchen",
    languages: {
      "de-DE": "https://www.ag-webdev.de/muenchen",
    },
  },
  metadataBase: new URL("https://www.ag-webdev.de"),
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Webdesign München | AG WebDev",
    description:
      "Webdesign & SEO für München – individuelle Next.js-Websites, starke Performance und persönliche Beratung.",
    url: "https://www.ag-webdev.de/muenchen",
    siteName: "AG WebDev",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "https://www.ag-webdev.de/images/ffb-hero.png",
        width: 1200,
        height: 630,
        alt: "Webdesign München – AG WebDev",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webdesign München | AG WebDev",
    description:
      "Webdesign & SEO in München – schnelle Next.js-Websites, Performance und Betreuung.",
    images: ["https://www.ag-webdev.de/images/ffb-hero.png"],
  },
  authors: [{ name: "AG WebDev" }],
  category: "Webdesign",
};

export default function Page() {
  return (
    <>
      <MuenchenStructuredData />
      <Client />
    </>
  );
}
