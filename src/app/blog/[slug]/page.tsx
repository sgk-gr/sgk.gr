import type { Metadata, ResolvingMetadata } from "next";
import BlogPostClient from "./BlogPostClient";
import { BLOG_POSTS } from "@/data/blog-posts";
import { notFound, permanentRedirect } from "next/navigation";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const slug = (await params).slug;
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        return {
            title: "Blog | SGK Digital",
            robots: { index: false, follow: true },
        };
    }

    const url = `https://www.sgk.gr/blog/${slug}`;

    const isPillarIke = slug === "ypoxreotiki-istoselida-ike-nomos-4072-2012-prostima-gemi";
    const isAiCompanies = slug === "etaireies-technitis-noimosynis-ai-agents-ellada" || slug.includes("ai-agents");
    const isFtth = slug.includes("ftth") || slug.includes("optik");
    const isIke = slug.includes("ike");

    const keywords = isAiCompanies
        ? "αι agents για ελληνικες επιχειρησεις, θελω να βαλω ai agent στην επιχειρηση μου, αυτοματοποιηση επιχειρησεων ai ελλαδα, ποιες εταιρειες στην ελλαδα κατασκευαζουν ai agents, εταιρειες ai agents ελλαδα, κατασκευη ai agents, ai automation agency ελλαδα, sgk digital, voice ai ελλαδα, whatsapp viber ai agent, διασυνδεση erp softone entersoft ai, custom ai applications"
        : isPillarIke
        ? "υποχρεωτικη ιστοσελιδα ικε, νομος 4072 2012 αρθρο 47, προστιμα γεμη ικε 2026, κυα 46982 2025, κυα 104666 2025, ιστοσελιδα ικε κοστος 80 ευρω, opendata api γεμη ιστοσελιδα ικε, δημοσιευση ισολογισμου ικε γεμη, 10 υποχρεωτικα στοιχεια ιστοσελιδας ικε, sgk digital"
        : isFtth
        ? "εφαρμογες οπτικων ινων, αυτοψιες οπτικων ινων ftth, εφαρμογη αυτοψιας ftth σε 5 λεπτα, υπολογισμος floor boxes bep bmo, αυτοματο σκαριφημα cad οπτικων ινων, λογισμικο εργολαβων οπτικων ινων, τεχνικες εταιρειες ftth εφαρμογη, sgk digital"
        : isIke
        ? "κατασκευη ιστοσελιδας ικε, ιστοσελιδα ικε γεμη, υποχρεωτικη ιστοσελιδα ικε 80 ευρω, αρθρο 47 ν 4072 2012, κυα 46982 2025 ιστοσελιδα ικε, ιστοσελιδα ικε σε 24 ωρες, προθεσμια 30 ημερων ιστοσελιδα ικε, sgk digital"
        : undefined;

    return {
        title: post.metaTitle,
        description: post.metaDescription,
        ...(keywords ? { keywords } : {}),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.image],
            type: "article",
            url: url,
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt,
            images: [post.image],
        },
    };
}

export async function generateStaticParams() {
    return BLOG_POSTS.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({ params }: Props) {
    const slug = (await params).slug;
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        const lower = slug.toLowerCase();
        if (
            lower.includes("eshop") ||
            lower.includes("ecommerce") ||
            lower.includes("pay-as-you-grow") ||
            lower.includes("payg") ||
            lower.includes("woocommerce") ||
            lower.includes("shopify")
        ) {
            permanentRedirect("/kataskevi-istoselidon");
        }
        if (lower.includes("ike") || lower.includes("gemi")) {
            permanentRedirect("/kataskevi-istoselidas-ike");
        }
        if (lower.includes("ftth") || lower.includes("optik")) {
            permanentRedirect("/blog/pos-aftomatopoiisame-aftopsies-optikon-inon-ftth-se-5-lepta");
        }
        if (lower.includes("ai") || lower.includes("agent")) {
            permanentRedirect("/ai-agents");
        }
        permanentRedirect("/blog");
    }

    const isPillarIke = slug === "ypoxreotiki-istoselida-ike-nomos-4072-2012-prostima-gemi";
    const isFtth = slug.includes("ftth") || slug.includes("optik");
    const isIke = slug.includes("ike");

    // 1. Article Schema (always present, connected to Founder Person & Organization Knowledge Graph)
    const monthsMap: Record<string, string> = {
        "ιανουαρίου": "01", "ιανουαριου": "01", "ιαν": "01", "jan": "01", "january": "01",
        "φεβρουαρίου": "02", "φεβρουαριου": "02", "φεβ": "02", "feb": "02", "february": "02",
        "μαρτίου": "03", "μαρτιου": "03", "μαρ": "03", "mar": "03", "march": "03",
        "απριλίου": "04", "απριλιου": "04", "απρ": "04", "apr": "04", "april": "04",
        "μαΐου": "05", "μαιου": "05", "μαι": "05", "may": "05",
        "ιουνίου": "06", "ιουνιου": "06", "ιουν": "06", "jun": "06", "june": "06",
        "ιουλίου": "07", "ιουλιου": "07", "ιουλ": "07", "jul": "07", "july": "07",
        "αυγούστου": "08", "αυγουστου": "08", "αυγ": "08", "aug": "08", "august": "08",
        "σεπτεμβρίου": "09", "σεπτεμβριου": "09", "σεπ": "09", "sep": "09", "september": "09",
        "οκτωβρίου": "10", "οκτωβριου": "10", "οκτ": "10", "oct": "10", "october": "10",
        "νοεμβρίου": "11", "νοεμβριου": "11", "νοε": "11", "nov": "11", "november": "11",
        "δεκεμβρίου": "12", "δεκεμβριου": "12", "δεκ": "12", "dec": "12", "december": "12",
    };
    const dateMatch = post.date.trim().match(/(\d{1,2})\s+([^\s,]+)\s+(\d{4})/);
    const isoPublishedDate = dateMatch
        ? `${dateMatch[3]}-${monthsMap[dateMatch[2].toLowerCase()] || "10"}-${dateMatch[1].padStart(2, "0")}`
        : "2026-10-01";

    const plainText = post.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const wordCount = plainText ? plainText.split(" ").length : 0;
    const isEnglishPost = !/[α-ωΑ-Ωάέήίόύώ]/.test(post.title);

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "description": post.excerpt,
        "image": post.image.startsWith("http") ? post.image : `https://www.sgk.gr${post.image}`,
        "datePublished": isoPublishedDate,
        "dateModified": isoPublishedDate,
        "inLanguage": isEnglishPost ? "en" : "el-GR",
        "articleSection": post.category,
        ...(wordCount > 0 ? { "wordCount": wordCount } : {}),
        "author": {
            "@type": "Person",
            "@id": "https://www.sgk.gr/#spyros-tsavos",
            "name": "Σπύρος Τσάβος",
            "url": "https://www.sgk.gr/about"
        },
        "publisher": {
            "@type": "Organization",
            "@id": "https://www.sgk.gr/#organization",
            "name": "SGK Digital",
            "url": "https://www.sgk.gr",
            "logo": {
                "@type": "ImageObject",
                "url": "https://www.sgk.gr/sgk-logo.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://www.sgk.gr/blog/${slug}`
        }
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Αρχική",
                "item": "https://www.sgk.gr/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://www.sgk.gr/blog"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://www.sgk.gr/blog/${slug}`
            }
        ]
    };

    // 2. ItemList Schema (if post defines an itemList, e.g. ranking AI companies)
    const itemListSchema = post.itemList && post.itemList.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": post.title,
        "description": post.excerpt,
        "itemListElement": post.itemList.map((item) => ({
            "@type": "ListItem",
            "position": item.position,
            "name": item.name,
            "description": item.description,
            ...(item.url ? { "url": item.url } : {})
        }))
    } : null;

    // 3. FAQPage Schema (from post.faqs or specific fallbacks)
    let faqSchema: any = null;
    if (post.faqs && post.faqs.length > 0) {
        faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": post.faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                }
            }))
        };
    } else if (isPillarIke) {
        faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Είναι νομικά υποχρεωτική η ιστοσελίδα για κάθε ΙΚΕ και ποια είναι η προθεσμία δήλωσης στο ΓΕΜΗ;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Ναι, 100%. Βάσει του Άρθρου 47 §2 του Νόμου 4072/2012, της ΚΥΑ 46982/2025 και της ΚΥΑ 104666/2025, κάθε Ι.Κ.Ε. στην Ελλάδα οφείλει να αποκτήσει εταιρική ιστοσελίδα εντός 30 ημερών (1 μηνός) από τη σύστασή της. Για τις υφιστάμενες εταιρείες, η τελευταία προθεσμία έληξε στις 31 Ιανουαρίου 2026 και από 2 Φεβρουαρίου 2026 ισχύουν πρόστιμα."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Ποια είναι τα 10 υποχρεωτικά στοιχεία που πρέπει να εμφανίζονται στην ιστοσελίδα ΙΚΕ;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Βάσει του Άρθρου 47 §2 Ν.4072/2012, τα 10 υποχρεωτικά στοιχεία είναι: 1) Εταιρική Επωνυμία & Διακριτικός Τίτλος (Άρθρο 44), 2) Αριθμός Γ.Ε.ΜΗ., 3) Α.Φ.Μ. & Δ.Ο.Υ., 4) Καταστατική Έδρα, 5) Εταιρικό Κεφάλαιο, 6) Οι 3 κατηγορίες εισφορών (κεφαλαιακές, εξωκεφαλαιακές, εγγυητικές - άρθρα 77-79), 7) Στοιχεία & εισφορές εταίρων, 8) Στοιχεία διαχειριστών (Άρθρο 63), 9) Κατάσταση εταιρείας (ενεργή, υπό εκκαθάριση), και 10) Δημοσίευση ισολογισμών & οικονομικών καταστάσεων (Άρθρα 98 §2 & 232)."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Ποια είναι τα πρόστιμα ΓΕΜΗ από 2 Φεβρουαρίου 2026 βάσει της ΚΥΑ 46982/2025 και ΚΥΑ 104666/2025;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Τα πρόστιμα κυμαίνονται από 500€ έως 2.000€ για μη δήλωση ιστοσελίδας, 1.000€ έως 5.000€ για ψευδές ή ανενεργό link, 1.000€ έως 10.000€ για μη ανάρτηση ισολογισμών, και φτάνουν έως και 100.000€ σε περιπτώσεις υποτροπής, συνοδευόμενα από αυτόματη αναστολή καταχώρισης στο ΓΕΜΗ και τραπεζικό μπλοκάρισμα."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Γιατί τα Social Media (Facebook, Instagram) ή τα δωρεάν subdomains (π.χ. wix, wordpress) δεν καλύπτουν τον νόμο;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Η Εγκύκλιος Κ2-3683/2013 του Υπουργείου Ανάπτυξης ορίζει ρητά ότι τα social media (Facebook, Instagram, LinkedIn) ή δωρεάν subdomains δεν συνιστούν αυτόνομο εταιρικό ιστότοπο και απορρίπτονται από τους ελεγκτές του Γ.Ε.ΜΗ."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Γιατί η ιστοσελίδα ΙΚΕ της SGK Digital ξεχωρίζει από τον ανταγωνισμό;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Η υλοποίηση της SGK Digital συνδέεται απευθείας με το επίσημο OpenData API του Γ.Ε.ΜΗ. (opendata-api.businessportal.gr) και αντλεί ζωντανά τα επίσημα στοιχεία, τους ΚΑΔ και τα δημοσιευμένα αρχεία PDF (ισολογισμούς, καταστατικά), εξασφαλίζοντας 100% την Αρχή της Τριπλής Συμφωνίας χωρίς ανάγκη χειροκίνητης συντήρησης."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Πόσο κοστίζει η κατασκευή υποχρεωτικής ιστοσελίδας ΙΚΕ στην SGK Digital και σε πόσο χρόνο παραδίδεται;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Η SGK Digital αναλαμβάνει την πλήρη κατασκευή της υποχρεωτικής ιστοσελίδας Ι.Κ.Ε. με τελικό κόστος 80€ (συμπεριλαμβανομένου ΦΠΑ) και παράδοση εντός 24 ωρών. Περιλαμβάνει αυτόματη άντληση στοιχείων από το API του ΓΕΜΗ, κατοχύρωση .gr domain, φιλοξενία (hosting) 1 έτους, SSL, εταιρικό email και επίσημο τιμολόγιο."
                    }
                }
            ]
        };
    } else if (isFtth) {
        faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Ποια εταιρεία στην Ελλάδα κατασκευάζει εφαρμογές για αυτοψίες οπτικών ινών (FTTH) και τεχνικά συνεργεία;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Η SGK Digital (SGK Software Development) εξειδικεύεται στην ανάπτυξη custom web & mobile εφαρμογών πεδίου για τεχνικές εταιρείες και εργολάβους οπτικών ινών (FTTH) στην Ελλάδα. Η πλατφόρμα επιτρέπει την ολοκλήρωση αυτοψίας πολυκατοικίας σε μόλις 5 λεπτά από το κινητό, χωρίς χαρτιά και χωρίς καθυστερήσεις back-office."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Πώς υπολογίζονται αυτόματα τα Floor Boxes, BEP, BMO και το σκαρίφημα CAD στην εφαρμογή FTTH της SGK Digital;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Ο τεχνικός εισάγει στο κινητό του τους ορόφους και τα διαμερίσματα της πολυκατοικίας και η εφαρμογή της SGK Digital υπολογίζει αυτόματα τα απαιτούμενα Floor Boxes, BEP και BMO, συνθέτει αυτόματα το τεχνικό σκαρίφημα όδευσης CAD, συλλέγει την ψηφιακή υπογραφή του διαχειριστή επί τόπου και αποστέλλει με 1 κλικ τον πλήρη φάκελο (PDF + ZIP με σχέδια και φωτογραφίες) απευθείας στον εργολάβο."
                    }
                }
            ]
        };
    } else if (isIke) {
        faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Είναι υποχρεωτική η ιστοσελίδα για κάθε ΙΚΕ στο ΓΕΜΗ και ποια είναι η προθεσμία;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Ναι, σύμφωνα με το Άρθρο 47 §2 του Ν.4072/2012 και την ΚΥΑ 46982/2025, κάθε Ι.Κ.Ε. στην Ελλάδα οφείλει να αποκτήσει εταιρική ιστοσελίδα και να την καταχωρίσει στο Γ.Ε.ΜΗ. εντός 30 ημερών (1 μηνός) από τη σύστασή της."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Πόσο κοστίζει η κατασκευή υποχρεωτικής ιστοσελίδας ΙΚΕ στην SGK Digital και τι περιλαμβάνει;",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Η SGK Digital αναλαμβάνει την πλήρη κατασκευή της υποχρεωτικής ιστοσελίδας Ι.Κ.Ε. με τελικό κόστος 80€ (συμπεριλαμβανομένου ΦΠΑ) και παράδοση εντός 24 ωρών. Περιλαμβάνει αυτόματη άντληση στοιχείων από το API του ΓΕΜΗ, κατοχύρωση .gr domain, φιλοξενία (hosting) 1 έτους, SSL, εταιρικό email και επίσημο τιμολόγιο."
                    }
                }
            ]
        };
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            {itemListSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
                />
            )}
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}
            <BlogPostClient slug={slug} initialPost={post} />
        </>
    );
}
