import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { fetchFullPreviewCompany, INDUSTRY_THEMES } from "./lib";
import HeroSlider from "./HeroSlider";
import PreviewBubble from "./PreviewBubble";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gemi: string }>;
}): Promise<Metadata> {
  const { gemi } = await params;
  const company = await fetchFullPreviewCompany(gemi);
  return {
    title: company
      ? `${company.tradeName} | ${company.companyName}`
      : "Προεπισκόπηση Ιστοσελίδας Ι.Κ.Ε. | SGK Digital",
    description: company
      ? `Προεπισκόπηση επίσημης εταιρικής ιστοσελίδας για την ${company.companyName}.`
      : "Προεπισκόπηση εταιρικής ιστοσελίδας Ι.Κ.Ε.",
    robots: { index: false, follow: false },
  };
}

export default async function PreviewHomePage({
  params,
}: {
  params: Promise<{ gemi: string }>;
}) {
  const { gemi } = await params;
  const company = await fetchFullPreviewCompany(gemi);
  if (!company) notFound();

  const theme = INDUSTRY_THEMES[company.industry];
  const activateMail = `mailto:info@sgk.gr?subject=${encodeURIComponent(
    `Ενεργοποίηση Ιστοσελίδας Γ.Ε.ΜΗ. — ${company.companyName}`
  )}&body=${encodeURIComponent(
    `Καλησπέρα σας,\n\nΕίδα το προσχέδιο για την ${company.companyName} και θέλω να προχωρήσουμε στην ενεργοποίηση (65€ + ΦΠΑ).\n`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      {/* Exact Terra Build Clean White Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link href={`/preview/${company.routeGemi}`} className="flex items-center gap-3 min-w-0">
            <div
              style={{ borderColor: theme.accentSoftBorder, color: theme.accentHex }}
              className="w-11 h-11 rounded-lg bg-white border-2 shadow-xs flex flex-col items-center justify-center shrink-0"
            >
              <span className="font-black text-base leading-none tracking-tighter">
                {company.initials}
              </span>
            </div>
            <div className="min-w-0">
              <div className="font-black text-lg sm:text-xl tracking-tight leading-none truncate">
                <span className="text-slate-950">{company.brandFirst}</span>
                {company.brandRest ? (
                  <span style={{ color: theme.accentHex }}> {company.brandRest}</span>
                ) : null}
              </div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-slate-500 mt-1 truncate">
                {theme.subtitleTag} {company.legalBadge}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={`/preview/${company.routeGemi}/gemi`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-800 transition shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: theme.accentHex }} />
              <span className="hidden sm:inline">Δημοσιότητα Γ.Ε.ΜΗ.</span>
              <span className="sm:hidden">Γ.Ε.ΜΗ.</span>
            </Link>

            {company.phone ? (
              <a
                href="#contact"
                style={{ backgroundColor: theme.accentHex }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white font-extrabold text-xs sm:text-sm shadow-sm hover:brightness-110 transition"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{company.phone}</span>
              </a>
            ) : (
              <a
                href={activateMail}
                style={{ backgroundColor: theme.accentHex }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white font-extrabold text-xs sm:text-sm shadow-sm hover:brightness-110 transition"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Επικοινωνία</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Full-Screen Cinematic Hero Slider */}
      <main className="flex-1">
        <HeroSlider
          slides={theme.slides}
          accentHex={theme.accentHex}
          phone={company.phone}
          companyName={company.companyName}
        />
      </main>

      {/* Clean Light 4-Column Corporate Footer */}
      <footer
        id="contact"
        style={{ borderTopColor: theme.accentHex }}
        className="bg-slate-50 text-slate-600 border-t-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div
                style={{ color: theme.accentHex, borderColor: theme.accentSoftBorder }}
                className="w-10 h-10 rounded-lg bg-white border-2 shadow-xs flex items-center justify-center font-black text-sm shrink-0"
              >
                {company.initials}
              </div>
              <div className="min-w-0">
                <div className="font-black text-base leading-none truncate">
                  <span className="text-slate-950">{company.brandFirst}</span>
                  {company.brandRest ? (
                    <span style={{ color: theme.accentHex }}> {company.brandRest}</span>
                  ) : null}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-1 truncate">
                  {company.legalBadge}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {company.objectiveSummary
                ? `${company.objectiveSummary.charAt(0).toUpperCase()}${company.objectiveSummary.slice(1)}.`
                : `${company.companyName} — ${theme.subtitleTag.toLowerCase()}.`}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              Πλοήγηση
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href={`/preview/${company.routeGemi}`} className="text-slate-600 hover:text-slate-950 transition">
                  Αρχική Σελίδα
                </Link>
              </li>
              <li>
                <Link
                  href={`/preview/${company.routeGemi}/gemi`}
                  className="inline-flex items-center gap-1.5 font-semibold hover:brightness-90 transition"
                  style={{ color: theme.accentHex }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Εταιρική Δημοσιότητα Γ.Ε.ΜΗ.
                </Link>
              </li>
              <li>
                <a href="#contact" className="text-slate-600 hover:text-slate-950 transition">
                  Τηλεφωνική Επικοινωνία
                </a>
              </li>
              <li>
                <a href={activateMail} className="text-slate-600 hover:text-slate-950 transition">
                  Αποστολή Email
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Corporate Details */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              Εταιρικά Στοιχεία
            </h3>
            <div className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
              <div>
                <strong className="text-slate-900">Επωνυμία:</strong> {company.companyName}
              </div>
              {company.companyNameEn && (
                <div>
                  <strong className="text-slate-900">Λατινικά:</strong> {company.companyNameEn}
                </div>
              )}
              <div>
                <strong className="text-slate-900">Διακριτικός Τίτλος:</strong> {company.tradeName}
              </div>
              <div>
                <strong className="text-slate-900">Αρ. Γ.Ε.ΜΗ.:</strong>{" "}
                <span className="font-mono text-slate-900 font-semibold">{company.gemiNo}</span>{" "}
                <span className="text-[10px] text-slate-500">(Demo)</span>
              </div>
              <div>
                <strong className="text-slate-900">EUID:</strong>{" "}
                <span className="font-mono text-slate-900 font-semibold">{company.euid}</span>
              </div>
              <div>
                <strong className="text-slate-900">Α.Φ.Μ.:</strong>{" "}
                <span className="font-mono text-slate-900 font-semibold">{company.afm}</span>{" "}
                <span className="text-[10px] text-slate-500">(Demo)</span>
              </div>
            </div>
            <div className="mt-3">
              <Link
                href={`/preview/${company.routeGemi}/gemi`}
                className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:brightness-90 transition"
                style={{ color: theme.accentHex }}
              >
                <FileText className="w-3.5 h-3.5" />
                Σελίδα Δημοσιότητας Γ.Ε.ΜΗ. (Demo) →
              </Link>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              Επικοινωνία
            </h3>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: theme.accentHex }} />
                <span>{company.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accentHex }} />
                <span className="text-slate-900 font-bold">{company.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accentHex }} />
                <span className="break-all">{company.demoEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <div>
              Ιδιωτικό προσχέδιο προεπισκόπησης (Demo) — Δεν αποτελεί επίσημη σελίδα. Αίτημα αφαίρεσης:{" "}
              <a href="mailto:info@sgk.gr" className="text-[#3b5bdb] font-semibold hover:underline">
                info@sgk.gr
              </a>
            </div>
            <div>
              Δημιουργήθηκε από{" "}
              <a
                href="https://www.sgk.gr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3b5bdb] font-bold underline underline-offset-2 hover:text-[#2f4ac2] transition"
              >
                sgk.gr
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PreviewBubble
        companyName={company.tradeName}
        gemiNo="DEMO"
        activateMail={activateMail}
        accentHex={theme.accentHex}
      />
    </div>
  );
}
