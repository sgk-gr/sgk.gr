import type { Metadata } from "next";
import GemiCheckerClient from "./GemiCheckerClient";

export const metadata: Metadata = {
  title: "Δωρεάν Έλεγχος ΙΚΕ & Ιστοσελίδας ΓΕΜΗ (ΑΦΜ / Αρ. ΓΕΜΗ) | SGK Digital",
  description:
    "Ελέγξτε δωρεάν σε πραγματικό χρόνο μέσω του επίσημου OpenData API του Γ.Ε.ΜΗ. αν η ΙΚΕ σας έχει δηλωμένη ιστοσελίδα, αν καλύπτει τα 10 υποχρεωτικά στοιχεία (Ν.4072/2012) και αν κινδυνεύει από πρόστιμο ΚΥΑ 46982/2025.",
  keywords:
    "ελεγχος ικε γεμη, ελεγχος ιστοσελιδας ικε, δηλωση ιστοσελιδας στο γεμη ικε, κυα 46982 2025 ελεγχος, προστιμο ιστοσελιδας ικε, κατασκευη ιστοσελιδας ικε 80 ευρω, sgk digital",
  alternates: {
    canonical: "https://www.sgk.gr/elegxos-ike-gemi",
  },
  openGraph: {
    title: "Δωρεάν Live Έλεγχος Συμμόρφωσης ΙΚΕ & ΓΕΜΗ | SGK Digital",
    description:
      "Βάλτε το ΑΦΜ ή τον Αρ. ΓΕΜΗ και δείτε αμέσως αν η εταιρεία σας έχει συμμορφωμένο εταιρικό ιστότοπο.",
    url: "https://www.sgk.gr/elegxos-ike-gemi",
    type: "website",
    siteName: "SGK Digital",
    locale: "el_GR",
    images: [{ url: "https://www.sgk.gr/social-preview.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Δωρεάν Live Έλεγχος ΙΚΕ & ΓΕΜΗ | SGK Digital",
    description: "Ελέγξτε αν η ΙΚΕ σας έχει δηλωμένο ιστότοπο στο Γ.Ε.ΜΗ.",
    images: ["https://www.sgk.gr/social-preview.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.sgk.gr/elegxos-ike-gemi#app",
      name: "Δωρεάν Έλεγχος Συμμόρφωσης ΙΚΕ & Ιστοσελίδας Γ.Ε.ΜΗ.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://www.sgk.gr/elegxos-ike-gemi",
      description:
        "Δωρεάν εργαλείο ελέγχου μέσω του επίσημου OpenData API του Γ.Ε.ΜΗ. για να διαπιστώσετε αν μια Ι.Κ.Ε. διαθέτει καταχωρισμένο εταιρικό ιστότοπο βάσει Ν.4072/2012 και ΚΥΑ 46982/2025.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
      },
      provider: {
        "@type": "Organization",
        "@id": "https://www.sgk.gr/#organization",
        name: "SGK Digital",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.sgk.gr/elegxos-ike-gemi#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Πώς ελέγχω αν έχει δηλωθεί η ιστοσελίδα της ΙΚΕ μου στο ΓΕΜΗ;",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Πληκτρολογείτε το ΑΦΜ (9 ψηφία) ή τον Αριθμό ΓΕΜΗ στο εργαλείο ελέγχου της SGK Digital (sgk.gr/elegxos-ike-gemi), το οποίο αντλεί σε πραγματικό χρόνο τη δημοσιότητα από το επίσημο OpenData API του Γ.Ε.ΜΗ. και εμφανίζει το δηλωμένο URL.",
          },
        },
        {
          "@type": "Question",
          name: "Τι κάνω αν δεν βρεθεί δηλωμένη ιστοσελίδα;",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Μπορείτε να παραγγείλετε άμεσα συμβατή ιστοσελίδα ΙΚΕ από την SGK Digital στο sgk.gr/kataskevi-istoselidas-ike με 80€ τελική τιμή με ΦΠΑ (παράδοση σε 24 ώρες, .gr domain, 1 έτος hosting, SSL, email & αυτόματη σύνδεση ΓΕΜΗ API) και να τη δηλώσετε στο businessportal.gr.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Αρχική", item: "https://www.sgk.gr/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Κατασκευή Ιστοσελίδας ΙΚΕ",
          item: "https://www.sgk.gr/kataskevi-istoselidas-ike",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Έλεγχος ΙΚΕ ΓΕΜΗ",
          item: "https://www.sgk.gr/elegxos-ike-gemi",
        },
      ],
    },
  ],
};

export default function ElegxosIkeGemiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <GemiCheckerClient />
    </>
  );
}
