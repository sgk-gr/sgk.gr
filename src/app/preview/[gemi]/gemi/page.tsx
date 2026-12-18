import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { fetchFullPreviewCompany, formatEur, formatGreekDate, INDUSTRY_THEMES } from "../lib";
import PreviewBubble from "../PreviewBubble";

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
      ? `Δημοσιότητα Γ.Ε.ΜΗ. — ${company.companyName}`
      : "Δημοσιότητα Γ.Ε.ΜΗ. | SGK Digital",
    robots: { index: false, follow: false },
  };
}

export default async function PreviewGemiPage({
  params,
}: {
  params: Promise<{ gemi: string }>;
}) {
  const { gemi } = await params;
  const company = await fetchFullPreviewCompany(gemi);
  if (!company) notFound();

  const theme = INDUSTRY_THEMES[company.industry];
  const formattedIncDate = company.incorporationDate ? formatGreekDate(company.incorporationDate) : "ΗΗ/ΜΜ/ΕΕΕΕ (Demo)";
  const activateMail = `mailto:info@sgk.gr?subject=${encodeURIComponent(
    `Ενεργοποίηση Ιστοσελίδας Γ.Ε.ΜΗ. — ${company.companyName}`
  )}&body=${encodeURIComponent(
    `Καλησπέρα σας,\n\nΕίδα τη σελίδα Δημοσιότητας Γ.Ε.ΜΗ. (Demo) για την ${company.companyName} και θέλω να προχωρήσουμε στην ενεργοποίηση (65€ + ΦΠΑ).\n`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Exact Terra Build /gemi White Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          <Link href={`/preview/${company.routeGemi}`} className="flex items-center gap-3 min-w-0">
            <div
              style={{ borderColor: theme.accentSoftBorder, color: theme.accentHex }}
              className="w-10 h-10 rounded-lg bg-white border-2 flex items-center justify-center font-black text-sm shrink-0"
            >
              {company.initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-black text-base sm:text-lg tracking-tight leading-none truncate">
                  <span className="text-slate-950">{company.brandFirst}</span>
                  {company.brandRest ? (
                    <span style={{ color: theme.accentHex }}> {company.brandRest}</span>
                  ) : null}
                </span>
                <span
                  style={{
                    backgroundColor: theme.accentSoftBg,
                    color: theme.accentSoftText,
                    borderColor: theme.accentSoftBorder,
                  }}
                  className="hidden md:inline-flex text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0"
                >
                  {company.legalBadge}
                </span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 mt-1 truncate">
                {company.companyName}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/preview/${company.routeGemi}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Αρχική Σελίδα</span>
            </Link>

            <span
              style={{
                backgroundColor: theme.accentSoftBg,
                color: theme.accentSoftText,
                borderColor: theme.accentSoftBorder,
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-bold"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: theme.accentHex }}
              />
              Demo • Σύνδεση Γ.Ε.ΜΗ.
              <RefreshCw className="w-3 h-3 opacity-70" />
            </span>

            <a
              href={activateMail}
              style={{ backgroundColor: theme.accentHex }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white font-extrabold text-xs shadow-xs hover:brightness-110 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{company.phone}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Clean Light Corporate Gradient Hero + 4 Crisp White Metric Cards */}
      <section
        style={{
          background: `linear-gradient(135deg, #f8fafc 0%, ${theme.accentSoftBg} 55%, #ffffff 100%)`,
        }}
        className="text-slate-900 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div
            style={{
              backgroundColor: "#ffffff",
              borderColor: theme.accentSoftBorder,
              color: theme.accentSoftText,
            }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-extrabold uppercase tracking-wider mb-6 shadow-xs"
          >
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: theme.accentHex }} />
            Νομική Δημοσιότητα &amp; Εταιρική Διαφάνεια (Ν. 4072/2012 &amp; Ν. 4919/2022)
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-slate-950">
            Εταιρικά Στοιχεία &amp; Δημοσιότητα Γ.Ε.ΜΗ.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Προσχέδιο σελίδας εταιρικής διαφάνειας (Demo) για την {company.legalType.toLowerCase()} με
            διακριτικό τίτλο <strong className="text-slate-950">{company.tradeName}</strong>.
          </p>

          {/* 4 Metric Cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Αριθμός Γ.Ε.ΜΗ. (Demo)
              </div>
              <div className="mt-1.5 text-lg font-black font-mono text-slate-950">
                {company.gemiNo}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Α.Φ.Μ. (Demo)
              </div>
              <div className="mt-1.5 text-lg font-black font-mono text-slate-950">
                {company.afm}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Εταιρικό Κεφάλαιο
              </div>
              <div className="mt-1.5 text-lg font-black" style={{ color: theme.accentHex }}>
                {formatEur(company.capitalTotal)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Κατάσταση
              </div>
              <div className="mt-1.5 text-lg font-black text-emerald-600 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {company.statusDescr}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main White Structured Registry Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* GDPR / Demo Disclaimer Notice */}
        <div className="bg-[#f0f4ff] border border-[#3b5bdb]/20 rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-slate-700 leading-relaxed">
          <span className="inline-flex items-center gap-1.5 font-extrabold text-[#3b5bdb] shrink-0">
            <ShieldCheck className="w-4 h-4" />
            Προσχέδιο (Demo):
          </span>
          <span>
            Για λόγους προστασίας προσωπικών δεδομένων (GDPR), τα στοιχεία (Α.Φ.Μ., Αρ. Γ.Ε.ΜΗ., διεύθυνση, τηλέφωνο, κεφάλαιο &amp; εταίροι) είναι ενδεικτικά. Με την ενεργοποίηση αντλούνται αυτόματα τα πραγματικά στοιχεία σας από το Γ.Ε.ΜΗ.
          </span>
        </div>

        {/* Card 1: Basic Company Info Table */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
            <Building2 className="w-5 h-5" style={{ color: theme.accentHex }} />
            <h2 className="text-base font-extrabold text-slate-950">
              Βασικά Στοιχεία Επιχείρησης
            </h2>
          </div>

          <div className="divide-y divide-slate-100 text-sm">
            <Row label="Εταιρική Επωνυμία">
              <strong className="text-slate-950">{company.companyName}</strong>
            </Row>
            {company.companyNameEn && (
              <Row label="Επωνυμία (Λατινικά)">{company.companyNameEn}</Row>
            )}
            <Row label="Διακριτικός Τίτλος">
              <span className="font-extrabold" style={{ color: theme.accentHex }}>
                {company.tradeName}
              </span>
              {company.tradeNameEn && company.tradeNameEn !== company.tradeName && (
                <span className="text-xs text-slate-500 ml-2">
                  (Λατινικά: {company.tradeNameEn})
                </span>
              )}
            </Row>
            <Row label="Αριθμός Γ.Ε.ΜΗ. & EUID">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-slate-950">{company.gemiNo}</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
                  EUID: {company.euid}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">(Demo)</span>
              </div>
            </Row>
            <Row label="Αρμόδια Υπηρεσία ΓΕΜΗ">{company.gemiOffice}</Row>
            <Row label="ΑΦΜ">
              <span className="font-mono font-bold text-slate-950">{company.afm}</span>{" "}
              <span className="text-[11px] font-semibold text-slate-500">(Demo)</span>
            </Row>
            <Row label="Νομική Μορφή / Κατάσταση">
              <div className="space-y-1">
                <div className="font-semibold text-slate-900">{company.legalType}</div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    {company.statusDescr}
                  </span>
                  {company.incorporationDate && (
                    <span className="text-slate-500">από {formattedIncDate}</span>
                  )}
                </div>
              </div>
            </Row>
            <Row label="Ημερομηνία Σύστασης & Διάρκεια">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <strong className="text-slate-950">{formattedIncDate}</strong> — Αορίστου Χρόνου
              </span>
            </Row>
            <Row label="Διεύθυνση Έδρας">
              <span className="inline-flex items-start gap-1.5 font-semibold" style={{ color: theme.accentHex }}>
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                {company.fullAddress}
              </span>
            </Row>
            <Row label="Στοιχεία Επικοινωνίας">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm">
                {company.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" style={{ color: theme.accentHex }} />
                    Τηλέφωνο: <strong className="text-slate-950">{company.phone}</strong>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" style={{ color: theme.accentHex }} />
                  Email: <strong className="text-slate-950">{company.demoEmail}</strong>
                </span>
              </div>
            </Row>
          </div>
        </section>

        {/* 2-Column Cards: Capital + Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Capital Card */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
              <CreditCard className="w-5 h-5" style={{ color: theme.accentHex }} />
              <h2 className="text-base font-extrabold text-slate-950">
                Εταιρικό Κεφάλαιο &amp; Μερίδια
              </h2>
            </div>
            <div className="p-6 space-y-3 text-sm flex-1">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Συνολικό Κεφάλαιο:</span>
                <strong className="text-slate-950 font-mono">
                  {formatEur(company.capitalTotal)}
                </strong>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Είδος Εισφορών:</span>
                <strong className="text-slate-900">{company.stockType}</strong>
              </div>
              {company.stockAmount > 0 && (
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Αριθμός Μεριδίων:</span>
                  <strong className="text-slate-900">
                    {new Intl.NumberFormat("el-GR").format(company.stockAmount)} μερίδια (
                    {formatEur(company.stockNominal)} / μερίδιο)
                  </strong>
                </div>
              )}
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Εξωκεφαλαιακές / Εγγυητικές:</span>
                <span className="text-slate-700 font-mono text-xs">
                  {formatEur(company.capitalEcsokefalaiikes)} /{" "}
                  {formatEur(company.capitalEggiitikes)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-500">Κατάσταση Καταβολής:</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  Ενδεικτικά Στοιχεία (Demo)
                </span>
              </div>
            </div>
          </section>

          {/* Management & Partners Card */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
              <Users className="w-5 h-5" style={{ color: theme.accentHex }} />
              <h2 className="text-base font-extrabold text-slate-950">
                Διοίκηση, Διαχείριση &amp; Εταίροι
              </h2>
            </div>
            <div className="p-6 space-y-3 flex-1">
              {company.persons.length > 0 ? (
                company.persons.map((p, idx) => (
                  <div
                    key={idx}
                    style={{ borderColor: theme.accentSoftBorder, backgroundColor: theme.accentSoftBg + "55" }}
                    className="border rounded-xl p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="font-extrabold text-slate-950 text-sm">{p.name}</div>
                      {p.percentage && (
                        <span
                          style={{ backgroundColor: theme.accentHex }}
                          className="text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shrink-0"
                        >
                          {p.percentage}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold mt-1.5" style={{ color: theme.accentHex }}>
                      {p.role}
                    </div>
                    {p.category && (
                      <div className="text-[11px] text-slate-500 mt-1">Κατηγορία: {p.category}</div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-500">
                  Τα στοιχεία εκπροσώπησης αντλούνται αυτόματα από το Μητρώο του Γ.Ε.ΜΗ.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Full KAD Activities Card */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5" style={{ color: theme.accentHex }} />
              <h2 className="text-base font-extrabold text-slate-950">
                Επιχειρηματικές Δραστηριότητες (ΚΑΔ)
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full">
              Σύνολο: {company.activities.length} Δραστηριότητες
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {company.activities.length > 0 ? (
              company.activities.map((a, idx) => (
                <div
                  key={idx}
                  className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm"
                >
                  <div className="flex items-center gap-2 shrink-0 sm:w-52">
                    <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs">
                      {a.code}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        a.isMain
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-50 text-slate-500 border border-slate-200"
                      }`}
                    >
                      {a.isMain ? "Κύρια" : "Δευτερεύουσα"}
                    </span>
                  </div>
                  <div className="text-slate-700">{a.descr}</div>
                </div>
              ))
            ) : (
              <div className="px-6 py-4 text-sm text-slate-500">
                Δεν καταχωρήθηκαν αναλυτικοί ΚΑΔ στο δημόσιο αρχείο.
              </div>
            )}
          </div>
        </section>

        {/* SGK Activation Banner */}
        <section className="bg-[#3b5bdb] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-black">
              Έτοιμο για το δικό σας .gr domain σε 24 ώρες
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 mt-1">
              Περιλαμβάνει την αρχική σελίδα, αυτή τη ζωντανή σελίδα Γ.Ε.ΜΗ., .gr domain, hosting 1
              έτους, εταιρικό email &amp; λογότυπο — 65€ + ΦΠΑ.
            </p>
          </div>
          <a
            href={activateMail}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-black text-sm shrink-0 transition"
          >
            Ενεργοποίηση (65€ + ΦΠΑ)
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>
      </main>

      {/* Clean Light Footer */}
      <footer className="bg-white text-slate-500 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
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

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-start">
      <div className="sm:col-span-4 text-xs sm:text-sm font-medium text-slate-500">{label}</div>
      <div className="sm:col-span-8 text-slate-800">{children}</div>
    </div>
  );
}
