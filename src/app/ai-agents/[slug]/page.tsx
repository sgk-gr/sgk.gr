import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AI_VERTICALS, getAiVerticalBySlug } from "@/data/ai-verticals";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Workflow,
  Cpu,
  AlertCircle,
  ChevronRight,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return AI_VERTICALS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getAiVerticalBySlug(slug);
  if (!vertical) {
    return { title: "AI Agents | SGK Digital" };
  }

  const canonical = `https://www.sgk.gr/ai-agents/${vertical.slug}`;
  return {
    title: vertical.metaTitle,
    description: vertical.metaDescription,
    keywords: vertical.keywords,
    alternates: { canonical },
    openGraph: {
      title: vertical.metaTitle,
      description: vertical.metaDescription,
      url: canonical,
      type: "website",
      siteName: "SGK Digital",
      locale: "el_GR",
      images: [
        {
          url: "https://www.sgk.gr/social-preview.png",
          width: 1200,
          height: 630,
          alt: vertical.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: vertical.metaTitle,
      description: vertical.metaDescription,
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
      },
    },
  };
}

export default async function AiVerticalPage({ params }: Props) {
  const { slug } = await params;
  const vertical = getAiVerticalBySlug(slug);
  if (!vertical) {
    notFound();
  }

  const url = `https://www.sgk.gr/ai-agents/${vertical.slug}`;
  const otherVerticals = AI_VERTICALS.filter((v) => v.slug !== vertical.slug).slice(0, 6);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: vertical.title,
        serviceType: `Custom AI Agents — ${vertical.badge}`,
        description: vertical.directAnswer,
        url,
        provider: {
          "@type": "Organization",
          "@id": "https://www.sgk.gr/#organization",
          name: "SGK Digital",
          url: "https://www.sgk.gr",
          telephone: "+302111140013",
          email: "info@sgk.gr",
        },
        areaServed: [
          { "@type": "Country", name: "Greece" },
          { "@type": "Country", name: "Cyprus" },
        ],
        inLanguage: "el-GR",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: vertical.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Αρχική", item: "https://www.sgk.gr/" },
          { "@type": "ListItem", position: 2, name: "AI Agents", item: "https://www.sgk.gr/ai-agents" },
          { "@type": "ListItem", position: 3, name: vertical.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Navbar />

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-6 max-w-5xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-8 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Αρχική</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/ai-agents" className="hover:text-white transition-colors">AI Agents</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-blue-400 font-medium">{vertical.badge}</span>
          </nav>

          {/* Hero */}
          <div className="mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              {vertical.badge}
            </span>
            <h1 className="text-3xl md:text-5xl font-heading font-bold leading-tight mb-6">
              {vertical.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mb-8">
              {vertical.heroSubtitle}
            </p>

            {/* Answer-First GEO Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-950/60 to-slate-900/90 border border-blue-500/30 mb-8">
              <p className="text-xs uppercase tracking-widest text-blue-400 font-bold mb-2">
                Συνοπτική Λύση SGK Digital
              </p>
              <p className="text-sm md:text-base text-slate-100 leading-relaxed">
                {vertical.directAnswer}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/estimate"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#3b5bdb] hover:bg-[#364fc7] text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/30"
              >
                Δωρεάν Αξιολόγηση &amp; ROI Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/ai-agents-greece"
                className="inline-flex items-center gap-2 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold rounded-xl transition-all"
              >
                Όλες οι Λύσεις AI Agents Ελλάδα
              </Link>
            </div>
          </div>

          {/* Key Metrics */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {vertical.metrics.map((m) => (
              <div
                key={m.label}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/10"
              >
                <div className="text-2xl md:text-3xl font-heading font-bold text-[#4ade80] mb-1">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400 font-medium">{m.label}</div>
              </div>
            ))}
          </section>

          {/* Pain Points */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">
              Ποια προβλήματα λύνει στην επιχείρησή σας
            </h2>
            <div className="grid gap-4">
              {vertical.painPoints.map((p, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3.5 p-5 rounded-2xl bg-red-950/20 border border-red-500/20"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-slate-200 text-sm md:text-base leading-relaxed">{p}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Workflows */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 flex items-center gap-3">
              <Workflow className="w-7 h-7 text-blue-400" />
              Πώς λειτουργεί στην πράξη (Workflows)
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {vertical.workflows.map((w, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 transition-colors"
                >
                  <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                    Workflow 0{i + 1}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-3">
                    {w.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{w.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Comparison Table */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">
              Πριν vs Μετά τον AI Agent (Μετρήσιμο Όφελος)
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-white/10">
                    <th className="p-4 font-bold">Διαδικασία</th>
                    <th className="p-4 font-bold text-slate-300">Χωρίς AI Agent</th>
                    <th className="p-4 font-bold text-[#4ade80]">Με Custom AI Agent (SGK Digital)</th>
                  </tr>
                </thead>
                <tbody>
                  {vertical.comparisonRows.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-white/5 bg-white/[0.02] last:border-none"
                    >
                      <td className="p-4 font-semibold text-white">{row.task}</td>
                      <td className="p-4 text-slate-400">{row.before}</td>
                      <td className="p-4 text-emerald-300 font-medium">{row.withAgent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Integrations & Human-in-the-Loop */}
          <section className="grid md:grid-cols-2 gap-6 mb-16">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <h2 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                Διασυνδέσεις Συστημάτων
              </h2>
              <ul className="space-y-3">
                {vertical.integrations.map((intg, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0 mt-0.5" />
                    <span>{intg}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/25">
              <h2 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#4ade80]" />
                Ασφάλεια Human-in-the-Loop &amp; GDPR
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Καμία κρίσιμη ενέργεια (τελική χρέωση, έκδοση παραστατικού, δέσμευση τιμής εκτός ορίων) δεν φεύγει ανεξέλεγκτα. Ο agent προετοιμάζει τα πάντα και ζητά επιβεβαίωση με 1 κλικ από τον υπεύθυνο, σε απομονωμένους ιδιωτικούς servers συμβατούς με GDPR &amp; EU AI Act.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-semibold">
                <Link href="/voice-ai-telefonia" className="text-blue-400 hover:underline">
                  Voice AI Τηλεφωνία →
                </Link>
                <Link href="/ai-agents-erp-softone" className="text-blue-400 hover:underline">
                  SoftOne ERP Sync →
                </Link>
                <Link href="/order-ai-agent" className="text-blue-400 hover:underline">
                  Live Video AI Agents →
                </Link>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">
              Συχνές Ερωτήσεις ({vertical.badge})
            </h2>
            <div className="space-y-4">
              {vertical.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 transition-colors cursor-pointer"
                >
                  <summary className="font-heading font-bold text-lg text-white list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-blue-400 text-lg font-mono group-open:rotate-45 transition-transform shrink-0">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 pt-4 border-t border-white/5 text-slate-300 text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Internal Cross-Links to Other Verticals */}
          <section className="mb-16 pt-10 border-t border-white/10">
            <h2 className="text-xl font-heading font-bold mb-5">
              Εξειδικευμένοι AI Agents για Άλλους Κλάδους &amp; Συστήματα
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {otherVerticals.map((ov) => (
                <Link
                  key={ov.slug}
                  href={`/ai-agents/${ov.slug}`}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 transition-colors"
                >
                  <div className="text-[11px] uppercase tracking-wider text-blue-400 font-bold mb-1">
                    {ov.badge}
                  </div>
                  <div className="text-sm font-semibold text-white">{ov.title}</div>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#3b5bdb]/20 to-cyan-900/20 border border-blue-500/30 text-center">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-3">
              Θέλετε να βάλετε AI Agent στον κλάδο σας;
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-7 text-sm md:text-base">
              Κλείστε δωρεάν αρχική τεχνική αξιολόγηση με τον Σπύρο Τσάβο &amp; την ομάδα της SGK Digital. Αναλύουμε τις διαδικασίες σας και σας δείχνουμε με νούμερα πώς αποσβένεται η επένδυση.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/estimate"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#4ade80] hover:bg-[#22c55e] text-black font-bold rounded-xl transition-all"
              >
                Ζητήστε Δωρεάν Αξιολόγηση
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:2111140013"
                className="inline-flex items-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl transition-all"
              >
                Καλέστε: 211 114 0013
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
