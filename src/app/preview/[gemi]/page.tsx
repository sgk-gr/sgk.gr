import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Mail, MapPin, Phone, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { fetchFullPreviewCompany, INDUSTRY_THEMES } from "./lib";
import HeroSlider from "./HeroSlider";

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
    `Ενεργοποίηση Ιστοσελίδας Γ.Ε.ΜΗ. — ${company.companyName} (${company.gemiNo})`
  )}&body=${encodeURIComponent(
    `Καλησπέρα σας,\n\nΕίδα το προσχέδιο για την ${company.companyName} (Αρ. Γ.Ε.ΜΗ.: ${company.gemiNo}) και θέλω να προχωρήσουμε στην ενεργοποίηση (80€ τελική τιμή με ΦΠΑ).\n`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#040814] font-sans text-slate-900">
      {/* Slim SGK Preview Ribbon */}
      <div className="bg-[#0f172a] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 bg-[#4ade80] text-slate-950 font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
              <Sparkles className="w-3 h-3" />
              Live Preview
            </span>
            <span className="text-slate-200 truncate">
              Έτοιμο προσχέδιο για <strong className="text-white">{company.companyName}</strong>
            </span>
          </div>
          <a
            href={activateMail}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-extrabold transition shrink-0"
          >
            Ενεργοποίηση (80€ με ΦΠΑ)
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Exact Terra Build Clean White Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link href={`/preview/${company.gemiNo}`} className="flex items-center gap-3 min-w-0">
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
              href={`/preview/${company.gemiNo}/gemi`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-800 transition shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: theme.accentHex }} />
              <span className="hidden sm:inline">Δημοσιότητα Γ.Ε.ΜΗ.</span>
              <span className="sm:hidden">Γ.Ε.ΜΗ.</span>
            </Link>

            {company.phone ? (
              <a
                href={`tel:${company.phone}`}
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

      {/* Exact Terra Build 4-Column Deep Navy Footer */}
      <footer id="contact" className="bg-[#040814] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div
                style={{ color: theme.accentHex }}
                className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-black text-sm shrink-0"
              >
                {company.initials}
              </div>
              <div className="min-w-0">
                <div className="font-black text-base leading-none truncate">
                  <span className="text-white">{company.brandFirst}</span>
                  {company.brandRest ? (
                    <span style={{ color: theme.accentHex }}> {company.brandRest}</span>
                  ) : null}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 truncate">
                  {company.legalBadge}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {company.objectiveSummary
                ? `${company.objectiveSummary.charAt(0).toUpperCase()}${company.objectiveSummary.slice(1)}.`
                : `${company.companyName} — ${theme.subtitleTag.toLowerCase()}.`}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Πλοήγηση
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href={`/preview/${company.gemiNo}`} className="text-slate-400 hover:text-white transition">
                  Αρχική Σελίδα
                </Link>
              </li>
              <li>
                <Link
                  href={`/preview/${company.gemiNo}/gemi`}
                  className="inline-flex items-center gap-1.5 font-semibold hover:brightness-125 transition"
                  style={{ color: theme.accentHex }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Εταιρική Δημοσιότητα Γ.Ε.ΜΗ.
                </Link>
              </li>
              {company.phone && (
                <li>
                  <a href={`tel:${company.phone}`} className="text-slate-400 hover:text-white transition">
                    Τηλεφωνική Επικοινωνία
                  </a>
                </li>
              )}
              <li>
                <a href={activateMail} className="text-slate-400 hover:text-white transition">
                  Αποστολή Email
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Corporate Details */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Εταιρικά Στοιχεία
            </h3>
            <div className="space-y-1.5 text-xs text-slate-400 leading-relaxed">
              <div>
                <strong className="text-slate-200">Επωνυμία:</strong> {company.companyName}
              </div>
              {company.companyNameEn && (
                <div>
                  <strong className="text-slate-200">Λατινικά:</strong> {company.companyNameEn}
                </div>
              )}
              <div>
                <strong className="text-slate-200">Διακριτικός Τίτλος:</strong> {company.tradeName}
              </div>
              <div>
                <strong className="text-slate-200">Αρ. Γ.Ε.ΜΗ.:</strong>{" "}
                <span className="font-mono text-slate-200">{company.gemiNo}</span>
              </div>
              <div>
                <strong className="text-slate-200">EUID:</strong>{" "}
                <span className="font-mono text-slate-200">{company.euid}</span>
              </div>
              <div>
                <strong className="text-slate-200">Α.Φ.Μ.:</strong>{" "}
                <span className="font-mono text-slate-200">{company.afm || "—"}</span>
              </div>
            </div>
            <div className="mt-3">
              <Link
                href={`/preview/${company.gemiNo}/gemi`}
                className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:brightness-125 transition"
                style={{ color: theme.accentHex }}
              >
                <FileText className="w-3.5 h-3.5" />
                Σελίδα Δημοσιότητας Γ.Ε.ΜΗ. →
              </Link>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Επικοινωνία
            </h3>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: theme.accentHex }} />
                <span>{company.shortAddress}</span>
              </li>
              {company.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accentHex }} />
                  <a href={`tel:${company.phone}`} className="text-white font-semibold hover:underline">
                    {company.phone}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accentHex }} />
                <span className="break-all">{company.demoEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <div>
              © 2026 {company.tradeName} ({company.companyName}) — All Rights Reserved.
            </div>
            <div>
              Δημιουργήθηκε από{" "}
              <a
                href="https://www.sgk.gr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-bold underline underline-offset-2 hover:text-[#4ade80] transition"
              >
                sgk.gr
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
