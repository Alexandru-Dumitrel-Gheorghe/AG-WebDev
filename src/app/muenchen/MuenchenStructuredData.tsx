"use client";
import React from "react";

export default function MuenchenStructuredData() {
  const org = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "AG WebDev",
    url: "https://www.ag-webdev.de/muenchen",
    logo: "https://www.ag-webdev.de/images/logo.png",
    image: "https://www.ag-webdev.de/og/muenchen-og.jpg",
    description:
      "Webdesign und SEO für München: moderne Next.js-Websites, technische SEO, Performance-Optimierung und Betreuung.",
    telephone: "+49 157 7215 8264",
    email: "contact@ag-webdev.de",
    priceRange: "€€",
    areaServed: [{ "@type": "City", name: "München" }],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Stockmeierweg 11",
      addressLocality: "Fürstenfeldbruck",
      postalCode: "82256",
      addressCountry: "DE",
    },
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Webdesign München | AG WebDev",
    url: "https://www.ag-webdev.de/muenchen",
    description:
      "Webdesign & SEO in München – Next.js-Websites, Performance, Beratung und Wartung.",
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Was kostet eine Website in München?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Die Kosten hängen vom Umfang und den gewünschten Funktionen ab. Ein One-Pager startet bei etwa 1.500–3.000 €. Für umfangreiche Unternehmenswebsites oder Shops erstellen wir individuelle Angebote.",
        },
      },
      {
        "@type": "Question",
        name: "Wie lange dauert die Umsetzung einer Website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In der Regel dauert die Umsetzung zwischen 2 und 6 Wochen – abhängig vom Projektumfang und der Bereitstellung der Inhalte.",
        },
      },
      {
        "@type": "Question",
        name: "Bietet ihr lokale SEO für München an?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ja – inklusive technischer SEO, OnPage-Optimierung, Google Business-Profil und Content-Strategie für München.",
        },
      },
      {
        "@type": "Question",
        name: "Kann ich meine Website später erweitern?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ja, durch modulare Next.js-Struktur können neue Funktionen, Seiten oder Sprachen jederzeit ergänzt werden.",
        },
      },
      {
        "@type": "Question",
        name: "Wie läuft die Zusammenarbeit ab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Wir starten mit einem kostenlosen Erstgespräch und liefern regelmäßige Updates per Mail, Telefon oder Video-Call.",
        },
      },
      {
        "@type": "Question",
        name: "Betreut ihr auch bestehende Websites aus München?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ja, wir übernehmen Wartung, Optimierung und SEO-Verbesserungen für bestehende Websites.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
