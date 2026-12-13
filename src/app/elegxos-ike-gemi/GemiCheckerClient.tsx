"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Building2,
  Globe,
  ArrowRight,
  Loader2,
  FileCheck2,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

interface CompanyResult {
  companyName: string;
  tradeName: string;
  gemiNo: string;
  clientAfm: string;
  address: string;
  city: string;
  websiteUrl?: string;
  isActive?: boolean;
  legalType?: string;
  representativeName?: string;
}

const NON_OFFICIAL_DOMAINS = [
  "facebook.com",
  "instagram.com",
  "linkedin.com",
  "youtube.com",
  "tiktok.com",
  "wixsite.com",
  "wordpress.com",
  "blogspot.com",
  "businessportal.gr",
  "gmail.com",
  "yahoo.",
];

function isValidCompanyWebsite(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const clean = url.toLowerCase().trim();
  if (NON_OFFICIAL_DOMAINS.some((d) => clean.includes(d))) return false;
  return clean.includes(".");
}

const MANDATORY_10_FIELDS = [
  "Εταιρική Επωνυμία & Διακριτικός Τίτλος (Άρθρο 44 Ν.4072/2012)",
  "Αριθμός Γ.Ε.ΜΗ. & αρμόδια Υ.Γ.Ε.ΜΗ.",
  "Α.Φ.Μ. & αρμόδια Δ.Ο.Υ.",
  "Πλήρης Καταστατική Έδρα & Στοιχεία Επικοινωνίας",
  "Ύψος Εταιρικού Κεφαλαίου",
  "Κατηγορίες Εισφορών (κεφαλαιακές, εξωκεφαλαιακές, εγγυητικές — Άρθρα 77–79)",
  "Στοιχεία Εταίρων & μερίδα συμμετοχής",
  "Στοιχεία Διαχειριστών (Άρθρο 63)",
  "Κατάσταση Εταιρείας (ενεργή, υπό εκκαθάριση κ.λπ.)",
  "Δημοσίευση Ισολογισμών & Οικονομικών Καταστάσεων (Άρθρα 98 §2 & 232)",
];

export default function GemiCheckerClient() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [company, setCompany] = useState<CompanyResult | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) {
      setError("Εισάγετε ΑΦΜ (9 ψηφία) ή Αριθμό Γ.Ε.ΜΗ.");
      return;
    }
    setLoading(true);
    setError("");
    setCompany(null);

    try {
      const res = await fetch(
        `/api/gemi-lookup?quick=true&q=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok || !data.success || !data.company) {
        setError(
          data.error ||
            "Δεν βρέθηκε εταιρεία στο Γ.Ε.ΜΗ. με αυτόν τον ΑΦΜ ή Αριθμό Γ.Ε.ΜΗ."
        );
      } else {
        setCompany(data.company);
      }
    } catch {
      setError("Προσωρινό σφάλμα επικοινωνίας με το Γ.Ε.ΜΗ. Δοκιμάστε ξανά σε λίγο.");
    } finally {
      setLoading(false);
    }
  };

  const hasOfficialSite = company ? isValidCompanyWebsite(company.websiteUrl) : false;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      <Navbar />

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-6 max-w-5xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-400 mb-8 flex-wrap"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Αρχική
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href="/kataskevi-istoselidas-ike"
              className="hover:text-white transition-colors"
            >
              Ιστοσελίδα ΙΚΕ ΓΕΜΗ
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#4ade80] font-medium">
              Δωρεάν Έλεγχος Συμμόρφωσης
            </span>
          </nav>

          {/* Hero */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[#4ade80] text-xs font-bold uppercase tracking-wider mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Δωρεάν Live Εργαλείο • Επίσημο OpenData API Γ.Ε.ΜΗ.
            </span>
            <h1 className="text-3xl md:text-5xl font-heading font-bold leading-tight mb-5">
              Έλεγχος Συμμόρφωσης ΙΚΕ &amp; Ιστοσελίδας Γ.Ε.ΜΗ.
            </h1>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8">
              Πληκτρολογήστε το <strong>Α.Φ.Μ.</strong> ή τον{" "}
              <strong>Αριθμό Γ.Ε.ΜΗ.</strong> της εταιρείας σας για να ελέγξετε σε
              πραγματικό χρόνο αν έχει καταχωριστεί επίσημος εταιρικός ιστότοπος στο
              Μητρώο και αν καλύπτετε την ΚΥΑ 46982/2025.
            </p>

            {/* Search Box */}
            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto bg-white/[0.04] p-2.5 rounded-2xl border border-white/15 focus-within:border-[#3b5bdb]"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="π.χ. ΑΦΜ (9 ψηφία) ή Αρ. ΓΕΜΗ..."
                  aria-label="ΑΦΜ ή Αριθμός ΓΕΜΗ"
                  className="w-full bg-transparent px-3 py-3 text-white placeholder:text-slate-500 focus:outline-none text-base"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3.5 bg-[#4ade80] hover:bg-[#22c55e] text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Έλεγχος...
                  </>
                ) : (
                  <>
                    Έλεγχος Τώρα
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {error && (
              <div className="mt-5 p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-sm max-w-xl mx-auto">
                {error}
              </div>
            )}
          </div>

          {/* Live Results Panel */}
          {company && (
            <section className="mb-14 p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/15">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1 flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Επίσημη Καρτέλα Γ.Ε.ΜΗ.
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-white">
                    {company.companyName}
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    ΑΦΜ: <strong className="text-slate-200">{company.clientAfm || "—"}</strong> •
                    Αρ. ΓΕΜΗ: <strong className="text-slate-200">{company.gemiNo || "—"}</strong> •
                    Έδρα: <strong className="text-slate-200">{company.address || company.city}</strong>
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 ${
                    hasOfficialSite
                      ? "bg-emerald-500/15 border border-emerald-500/40 text-[#4ade80]"
                      : "bg-red-500/15 border border-red-500/40 text-red-400"
                  }`}
                >
                  {hasOfficialSite ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Βρέθηκε Δηλωμένο Site
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4" />
                      Εκκρεμότητα Ιστοσελίδας
                    </>
                  )}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="p-5 rounded-2xl bg-black/40 border border-white/10">
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-400" />
                    Καταχωρισμένο URL στο Γ.Ε.ΜΗ.
                  </div>
                  {company.websiteUrl ? (
                    <div className="space-y-2">
                      <a
                        href={
                          company.websiteUrl.startsWith("http")
                            ? company.websiteUrl
                            : `https://${company.websiteUrl}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-bold text-blue-400 hover:underline inline-flex items-center gap-1.5 break-all"
                      >
                        {company.websiteUrl}
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      {!hasOfficialSite && (
                        <p className="text-xs text-amber-300 leading-relaxed">
                          Προσοχή: Το δηλωμένο URL μοιάζει με social media ή δωρεάν subdomain,
                          το οποίο βάσει Εγκυκλίου Κ2-3683/2013 δεν καλύπτει το Άρθρο 47 Ν.4072/2012.
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-red-300 font-semibold">
                      Δεν βρέθηκε δηλωμένη ιστοσελίδα στο δημόσιο μητρώο Γ.Ε.ΜΗ.
                    </p>
                  )}
                </div>

                <div
                  className={`p-5 rounded-2xl border ${
                    hasOfficialSite
                      ? "bg-emerald-950/20 border-emerald-500/30"
                      : "bg-red-950/30 border-red-500/40"
                  }`}
                >
                  {hasOfficialSite ? (
                    <>
                      <div className="text-sm font-bold text-[#4ade80] mb-2">
                        Επόμενος Έλεγχος Περιεχομένου
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        Βεβαιωθείτε ότι η ιστοσελίδα σας ανοίγει κανονικά, διαθέτει SSL, και
                        εμφανίζει και τα 10 υποχρεωτικά στοιχεία + ισολογισμούς (σε περίπτωση
                        ελλιπούς ή ανενεργού site το πρόστιμο της ΚΥΑ 46982/2025 φτάνει έως 5.000€).
                      </p>
                      <Link
                        href={`/kataskevi-istoselidas-ike?vat=${encodeURIComponent(
                          company.clientAfm || ""
                        )}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:underline"
                      >
                        Θέλετε αυτόματη σύνδεση ΓΕΜΗ API (80€ τελική με ΦΠΑ); Δείτε εδώ →
                      </Link>
                    </>
                  ) : (
                    <>
                      <div className="text-sm font-bold text-red-400 mb-2">
                        Κίνδυνος Προστίμου ΚΥΑ 46982/2025 (500€ – 5.000€)
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
                        Η μη καταχώριση εταιρικής ιστοσελίδας εντός 30 ημερών από τη σύσταση
                        επιφέρει διοικητικά πρόστιμα και κίνδυνο αναστολής καταχωρίσεων. Η SGK
                        Digital την παραδίδει σε <strong>24 ώρες με 80€ τελική τιμή με ΦΠΑ</strong>{" "}
                        (.gr domain, 1 έτος hosting, SSL, email &amp; live ΓΕΜΗ API).
                      </p>
                      <Link
                        href={`/kataskevi-istoselidas-ike?vat=${encodeURIComponent(
                          company.clientAfm || ""
                        )}#offer-form-box`}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#4ade80] hover:bg-[#22c55e] text-black font-bold rounded-xl text-sm transition-all"
                      >
                        Κατασκευή Σελίδας ΙΚΕ σε 24h (80€ με ΦΠΑ)
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Answer-First & 10 Mandatory Fields Checklist */}
          <section className="mb-14 p-6 md:p-8 rounded-3xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <FileCheck2 className="w-6 h-6 text-[#4ade80]" />
              <h2 className="text-2xl font-heading font-bold">
                Τα 10 Υποχρεωτικά Στοιχεία Ιστοσελίδας Ι.Κ.Ε. (Άρθρο 47 §2 Ν.4072/2012)
              </h2>
            </div>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
              Ακόμα κι αν η Ι.Κ.Ε. έχει δηλώσει domain στο{" "}
              <a
                href="https://www.businessportal.gr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline"
              >
                businessportal.gr
              </a>
              , ο νόμος απαιτεί τα ακόλουθα 10 στοιχεία δημοσιότητας — γι&apos; αυτό οι ιστοσελίδες της
              SGK Digital συνδέονται απευθείας με το OpenData API του Γ.Ε.ΜΗ. ώστε να παραμένουν
              πάντα ενημερωμένες:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {MANDATORY_10_FIELDS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-sm text-slate-200"
                >
                  <span className="w-6 h-6 rounded-full bg-[#3b5bdb]/30 text-blue-300 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Useful Guides & Internal Funnel Links */}
          <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/kataskevi-istoselidas-ike"
              className="p-5 rounded-2xl bg-[#3b5bdb]/15 border border-[#3b5bdb]/40 hover:border-[#3b5bdb] transition-colors"
            >
              <div className="text-xs font-bold text-[#4ade80] uppercase mb-1">
                80€ Τελική με ΦΠΑ
              </div>
              <div className="font-heading font-bold text-white mb-1">
                Κατασκευή Ιστοσελίδας ΙΚΕ
              </div>
              <p className="text-xs text-slate-300">
                .gr domain, 1 έτος hosting, SSL, email &amp; ΓΕΜΗ API σε 24h.
              </p>
            </Link>

            <Link
              href="/blog/pos-dilono-istoselida-ike-sto-gemi-odigos-2026"
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 transition-colors"
            >
              <div className="text-xs font-bold text-blue-400 uppercase mb-1">
                Οδηγός Βήμα-Βήμα
              </div>
              <div className="font-heading font-bold text-white mb-1">
                Δήλωση Ιστοσελίδας στο ΓΕΜΗ
              </div>
              <p className="text-xs text-slate-400">
                Πώς κάνετε την καταχώριση στο businessportal.gr με Taxisnet.
              </p>
            </Link>

            <Link
              href="/blog/prostima-gemi-2026-kya-46982-2025-pinakas"
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 transition-colors"
            >
              <div className="text-xs font-bold text-amber-400 uppercase mb-1">
                Ποινολόγιο 2026
              </div>
              <div className="font-heading font-bold text-white mb-1">
                Πρόστιμα ΓΕΜΗ (ΚΥΑ 46982/2025)
              </div>
              <p className="text-xs text-slate-400">
                Αναλυτικός πίνακας προστίμων από 500€ έως 100.000€.
              </p>
            </Link>

            <Link
              href="/blog/dimosiefsi-isologismou-ike-istoselida-gemi-prothesmies"
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 transition-colors"
            >
              <div className="text-xs font-bold text-cyan-400 uppercase mb-1">
                Οικονομικές Καταστάσεις
              </div>
              <div className="font-heading font-bold text-white mb-1">
                Ισολογισμός ΙΚΕ &amp; Ιστοσελίδα
              </div>
              <p className="text-xs text-slate-400">
                Προθεσμίες δημοσίευσης &amp; σύνδεση ΓΕΜΗ PDFs.
              </p>
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
