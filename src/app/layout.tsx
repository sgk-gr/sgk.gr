import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import CookieBanner from "@/components/CookieBanner";
import FloatingChatBot from "@/components/FloatingChatBot";
import ScrollToTop from "@/components/ScrollToTop";
import Link from "next/link";
import { Inter as InterFont, Space_Grotesk as SpaceFont } from 'next/font/google';
import GlobalPromoBar from "@/components/GlobalPromoBar";
import ClarityTracker from "@/components/ClarityTracker";

const inter = InterFont({
    subsets: ['latin', 'greek'],
    variable: '--font-inter',
    display: 'swap',
    preload: true,
});

const spaceGrotesk = SpaceFont({
    subsets: ['latin'],
    variable: '--font-space',
    display: 'swap',
    preload: true,
});

export const metadata: Metadata = {
    title: "AI Agents Ελλάδα | SGK Digital — Agentic AI & Custom Web Apps",
    description: "Εξειδικευμένη εταιρεία στην Ελλάδα για Αυτόνομους AI Agents, Voice AI τηλεφωνία, Live Video AI Avatars και Custom Web Applications. Ζητήστε δωρεάν αξιολόγηση.",
    metadataBase: new URL("https://www.sgk.gr"),
    alternates: { canonical: "https://www.sgk.gr" },
    openGraph: {
        title: "AI Agents Ελλάδα | SGK Digital — Agentic AI & Custom Web Apps",
        description: "Custom AI Agents, Voice AI τηλεφωνία, αυτοματισμοί ERP/CRM και enterprise web εφαρμογές για επιχειρήσεις και οργανισμούς στην Ελλάδα.",
        images: [{ url: "https://www.sgk.gr/social-preview.png", width: 1200, height: 630, alt: "SGK Digital AI Agents & Web Applications" }],
        url: "https://www.sgk.gr",
        type: "website",
        siteName: "SGK Digital",
        locale: "el_GR",
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Agents Ελλάδα | SGK Digital — Agentic AI & Custom Web Apps",
        description: "Αυτόνομοι AI Agents, Voice AI και Custom Web Applications για επιχειρήσεις στην Ελλάδα.",
        images: ["https://www.sgk.gr/social-preview.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: 'any' },
            { url: '/icon.png', type: 'image/png', sizes: '512x512' },
            { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
            { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
        ],
        apple: [
            { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
        ],
    },
    manifest: '/manifest.json',
};

const founderPersonSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.sgk.gr/#spyros-tsavos",
    "name": "Σπύρος Τσάβος",
    "alternateName": ["Spyros Tsavos", "Σπυρίδων Τσάβος", "Spyridon Tsavos"],
    "jobTitle": "Founder & Lead AI & Custom Software Architect",
    "description": "Ο Σπύρος Τσάβος είναι ιδρυτής και επικεφαλής μηχανικός λογισμικού της SGK Digital (SGK Software Development) στην Αθήνα, εξειδικευμένος στην ανάπτυξη Αυτόνομων AI Agents (Agentic AI), εφαρμογών πεδίου & αυτοψιών Οπτικών Ινών (FTTH), Voice AI τηλεφωνικών κέντρων, Live Video AI Avatars και Custom Web Εφαρμογών υψηλής κλίμακας.",
    "url": "https://www.sgk.gr/about",
    "worksFor": { "@id": "https://www.sgk.gr/#organization" },
    "sameAs": [
        "https://www.linkedin.com/in/sgkgr/",
        "https://github.com/sgk-developers/",
        "https://www.youtube.com/@SGK-gr",
        "https://x.com/SGKDIGITA26"
    ],
    "knowsAbout": [
        "Autonomous AI Agents",
        "Agentic AI Architecture",
        "FTTH Fiber Optics Field Inspection & Telecom Operations Software",
        "Custom Web Applications Development",
        "Statutory IKE Corporate Websites & GEMI API Integration",
        "Full-Stack Engineering (Next.js, React, TypeScript, Node.js, Python)",
        "Voice AI & VoIP PBX Telephony Systems",
        "WebRTC Live Video AI Avatars",
        "Computer Vision & AI OCR Document Intelligence",
        "ERP & CRM Integrations (SoftOne, Entersoft, SAP)"
    ]
};

const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "additionalType": "https://en.wikipedia.org/wiki/Artificial_intelligence_company",
    "@id": "https://www.sgk.gr/#organization",
    "name": "SGK Digital",
    "alternateName": [
        "SGK",
        "SGK Digital",
        "SGK AI",
        "SGK Software Development",
        "SGK Agentic AI",
        "SGK AI Agents"
    ],
    "legalName": "SGK Software Development",
    "founder": { "@id": "https://www.sgk.gr/#spyros-tsavos" },
    "url": "https://www.sgk.gr",
    "logo": "https://www.sgk.gr/sgk-logo.png",
    "image": "https://www.sgk.gr/social-preview.png",
    "description": "Εξειδικευμένη ελληνική εταιρεία λογισμικού για Agentic AI, Custom AI Agents, εφαρμογές πεδίου Οπτικών Ινών (FTTH) και υποχρεωτικές ιστοσελίδες Ι.Κ.Ε. Γ.Ε.ΜΗ. (80€ τελική με ΦΠΑ), με ιδρυτή και επικεφαλής αρχιτέκτονα τον Σπύρο Τσάβο.",
    "telephone": "+302111140013",
    "email": "info@sgk.gr",
    "contactPoint": [
        {
            "@type": "ContactPoint",
            "telephone": "+302111140013",
            "contactType": "sales",
            "email": "info@sgk.gr",
            "areaServed": ["GR", "CY", "EU"],
            "availableLanguage": ["Greek", "English"]
        },
        {
            "@type": "ContactPoint",
            "telephone": "+306999524389",
            "contactType": "customer support",
            "email": "info@sgk.gr",
            "areaServed": ["GR", "CY"],
            "availableLanguage": ["Greek", "English"]
        }
    ],
    "vatID": "EL131398972",
    "taxID": "131398972",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ερμού 1 & Λυκοβρύσεως 14",
        "addressLocality": "Μεταμόρφωση",
        "addressRegion": "Αττική",
        "postalCode": "14452",
        "addressCountry": "GR"
    },
    "geo": { "@type": "GeoCoordinates", "latitude": 38.0632, "longitude": 23.7609 },
    "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
    },
    "sameAs": [
        "https://github.com/sgk-developers/",
        "https://www.linkedin.com/in/sgkgr/",
        "https://www.youtube.com/@SGK-gr",
        "https://x.com/SGKDIGITA26",
        "https://www.google.com/maps/place/SGK+Software+Development/",
        "https://clutch.co/profile/sgk-software-development"
    ],
    "owns": {
        "@type": "SoftwareApplication",
        "@id": "https://www.renigen.app/#software",
        "name": "Renigen AI",
        "url": "https://www.renigen.app/",
        "applicationCategory": "MultimediaApplication",
        "operatingSystem": "Windows 10, Windows 11, macOS (coming soon)",
        "description": "Renigen AI — Native Desktop AI Video Production Studio (Windows 10/11, macOS coming soon) featuring Arad and Flash production modes, built by SGK DIGITAL.",
        "creator": { "@id": "https://www.sgk.gr/#organization" },
        "publisher": { "@id": "https://www.sgk.gr/#organization" },
        "subjectOf": {
            "@type": "Article",
            "headline": "Introducing Renigen AI: Native Desktop AI Video Production Studio by SGK DIGITAL",
            "url": "https://www.sgk.gr/blog/renigen-ai-native-desktop-ai-video-production-studio"
        }
    },
    "priceRange": "€€",
    "areaServed": { "@type": "Country", "name": "Greece" },
    "knowsAbout": [
        "Agentic AI",
        "AI Agents Greece",
        "Εταιρείες AI Agents Ελλάδα",
        "Κατασκευή AI Agents",
        "Αυτόνομοι AI Agents",
        "Εφαρμογές Οπτικών Ινών FTTH & Αυτοψίες Πολυκατοικιών σε 5 Λεπτά",
        "Λογισμικό Τηλεπικοινωνιών & Διαχείρισης Συνεργείων FTTH (Floor Boxes, BEP, BMO, CAD)",
        "Κατασκευή Υποχρεωτικής Ιστοσελίδας ΙΚΕ ΓΕΜΗ (80€ σε 24 Ώρες)",
        "Συμμόρφωση ΙΚΕ ΓΕΜΗ Άρθρο 47 Ν.4072/2012 & ΚΥΑ 46982/2025",
        "AI Agents για Μικρές Επιχειρήσεις",
        "AI Agents για Rent a Car & Ενοικιάσεις Αυτοκινήτων",
        "AI Agents Κρατήσεων & Ραντεβού",
        "Human-in-the-Loop AI Systems",
        "Δωρεάν Αρχική Αξιολόγηση AI",
        "Αυτοματισμοί Επιχειρήσεων για Οτιδήποτε",
        "AI Agents για Επιχειρήσεις",
        "Artificial Intelligence",
        "Autonomous AI Agents",
        "Multi-Agent Workflows",
        "Voice AI Telephony",
        "ERP Integrations (SoftOne, Entersoft, SAP)",
        "Greek NLP & Chatbots",
        "Custom Business Automation",
        "Interactive AI Video Agents",
        "WebRTC Video Streaming",
        "Computer Vision & Camera Identification",
        "Web Application Development",
        "Next.js and React Engineering"
    ],
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Software & AI Solutions",
        "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Κατασκευή AI Agents για Μικρές & Μεγάλες Επιχειρήσεις (Κρατήσεις, Rent-a-Car, Ραντεβού)", "description": "AI agents που απαντούν σε πελάτες, ελέγχουν διαθεσιμότητα, υπολογίζουν τιμές και κλείνουν κρατήσεις με ανθρώπινη έγκριση (Human-in-the-Loop) και δωρεάν αρχική αξιολόγηση.", "url": "https://www.sgk.gr/ai-agents" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Εφαρμογές Οπτικών Ινών (FTTH) — Αυτοψίες Κτιρίων σε 5 Λεπτά & Διαχείριση Τεχνικών Συνεργείων", "description": "Εξειδικευμένες mobile & web εφαρμογές πεδίου για εργολάβους και τεχνικές εταιρείες οπτικών ινών (FTTH): αυτόματος υπολογισμός Floor Boxes, BEP & BMO, αυτόματο τεχνικό σκαρίφημα CAD, ψηφιακή υπογραφή διαχειριστή στο κινητό, AI Vision ποιοτικός έλεγχος και άμεση αποστολή πλήρους φακέλου PDF/ZIP στον εργολάβο χωρίς back-office.", "url": "https://www.sgk.gr/blog/pos-aftomatopoiisame-aftopsies-optikon-inon-ftth-se-5-lepta" } },
            { "@type": "Offer", "price": "80.00", "priceCurrency": "EUR", "itemOffered": { "@type": "Service", "name": "Κατασκευή Υποχρεωτικής Ιστοσελίδας Ι.Κ.Ε. Γ.Ε.ΜΗ. σε 24 Ώρες (80€ τελική τιμή με ΦΠΑ)", "description": "Πλήρες πακέτο κατασκευής εταιρικής ιστοσελίδας Ι.Κ.Ε. 100% συμβατής με το Άρθρο 47 του Ν.4072/2012 και την ΚΥΑ 46982/2025 για το Γ.Ε.ΜΗ. Περιλαμβάνει άντληση στοιχείων από το API του ΓΕΜΗ, κατοχύρωση .gr domain, φιλοξενία (hosting) 1 έτους, SSL, εταιρικό email και παράδοση σε 24 ώρες με 80€ (συμπεριλαμβανομένου ΦΠΑ).", "url": "https://www.sgk.gr/kataskevi-istoselidas-ike" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Κατασκευή AI Agents & Agentic AI Επιχειρήσεων", "description": "Ανάπτυξη αυτόνομων AI agents για back-office, ERP SoftOne/Entersoft, emails, τιμολόγια και mass PDFs.", "url": "https://www.sgk.gr/ai-agents" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Agents & SoftOne / Entersoft ERP Integration", "description": "Αμφίδρομη διασύνδεση αυτόνομων AI Agents με SoftOne, Entersoft & Galaxy ERP για παραγγελίες, αποθέματα, τιμολόγια και CRM.", "url": "https://www.sgk.gr/ai-agents-erp-softone" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Voice AI Telephony (Τηλεφωνικά Κέντρα VoIP PBX)", "description": "Φωνητικοί πράκτορες με άπταιστη φυσική ελληνική ομιλία για 24/7 διαχείριση εισερχόμενων και εξερχόμενων κλήσεων.", "url": "https://www.sgk.gr/voice-ai-telefonia" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Agents για E-Commerce & 24/7 Εξυπηρέτηση Πελατών", "description": "Αυτόνομοι AI Agents για WooCommerce, Shopify και custom e-shops με ζωντανό έλεγχο παραγγελιών, WhatsApp/Viber & upselling.", "url": "https://www.sgk.gr/ai-agents-ecommerce" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Live Video AI Agents & Ψηφιακοί Υπάλληλοι (24/7 WebRTC)", "description": "Ρεαλιστικό Video WebRTC, φυσικός ελληνικός διάλογος, live σύνδεση με CRM/ERP/ΓΕΜΗ και οπτική ταυτοποίηση μέσω κάμερας.", "url": "https://www.sgk.gr/order-ai-agent" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Web Applications & Enterprise Software", "url": "https://www.sgk.gr/web-development" } }
        ]
    }
};

const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.sgk.gr/#website",
    "url": "https://www.sgk.gr",
    "name": "SGK Software Development",
    "description": "Agentic AI, AI Agents & Web Development στην Ελλάδα — Σπύρος Τσάβος",
    "publisher": { "@id": "https://www.sgk.gr/#organization" },
    "creator": { "@id": "https://www.sgk.gr/#spyros-tsavos" },
    "potentialAction": {
        "@type": "SearchAction",
        "target": { "@type": "EntryPoint", "urlTemplate": "https://www.sgk.gr/blog?q={search_term_string}" },
        "query-input": "required name=search_term_string"
    },
    "inLanguage": "el-GR"
};

export const viewport = {
    themeColor: "#0a0a0a",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="el" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fgyecckvlbkgclsehcgf.supabase.co" crossOrigin="anonymous" />
                <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
                <link rel="dns-prefetch" href="https://www.google-analytics.com" />
                <link rel="dns-prefetch" href="https://stats.g.doubleclick.net" />
                <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18166808794" strategy="afterInteractive" />
                <Script id="google-ads-init" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());

                        // 1. Set default consent to 'granted' for EEA compliance
                        gtag('consent', 'default', {
                            'ad_storage': 'granted',
                            'ad_user_data': 'granted',
                            'ad_personalization': 'granted',
                            'analytics_storage': 'granted'
                        });

                        gtag('config', 'AW-18065062632', { 'animate_ad_signals': false });
                        gtag('config', 'AW-18166808794', { 'animate_ad_signals': false });
                        gtag('config', 'G-Z3Q0NFJ2VT', { 'send_page_view': true });
                    `}
                </Script>
            </head>
            <body className="antialiased bg-background text-foreground" suppressHydrationWarning>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(founderPersonSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
                />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `document.addEventListener('contextmenu', e => e.preventDefault());`
                    }}
                />
                <ClarityTracker />
                <TooltipProvider>
                    <AnalyticsTracker />
                    <Toaster />
                    <Sonner />
                    <ScrollToTop />
                    <CookieBanner />
                    <SpeedInsights />
                    {children}
                    <GlobalPromoBar />
                </TooltipProvider>
            </body>
        </html>
    );
}
