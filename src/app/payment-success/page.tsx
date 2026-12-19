import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, ArrowRight, ExternalLink, Phone } from "lucide-react";

export const metadata = {
  title: "Επιτυχής Πληρωμή | SGK Digital",
  description: "Η πληρωμή σας ολοκληρώθηκε με επιτυχία.",
  robots: { index: false, follow: false },
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string; session_id?: string; type?: string; plan?: string }>;
}) {
  const sp = await searchParams;
  const domain = sp?.domain || "";
  const isNewIke = sp?.type === "new_ike";
  const isOwnDomain = sp?.plan === "ike-own-domain";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
      {/* Light Brand Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tighter text-slate-950">
          sgk<span className="text-[#3b5bdb]">.</span>
        </Link>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Επιβεβαιωμένη Πληρωμή (Stripe)
        </span>
      </header>

      {/* Main Content Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-xl w-full bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
          <div className="flex h-2 w-full">
            <div className="w-[65%] bg-[#3b5bdb]" />
            <div className="w-[20%] bg-[#4ade80]" />
            <div className="w-[15%] bg-[#facc15]" />
          </div>

          <div className="p-8 sm:p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-5">
              <CheckCircle2 size={36} className="stroke-[2.5]" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 mb-3">
              Η πληρωμή ολοκληρώθηκε!
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {isNewIke
                ? "Σας ευχαριστούμε για την εμπιστοσύνη σας. Ξεκινάμε άμεσα την κατασκευή της ιστοσελίδας Ι.Κ.Ε. σας με παράδοση εντός 24 ωρών."
                : "Σας ευχαριστούμε για την εμπιστοσύνη σας. Η ετήσια ανανέωση της φιλοξενίας (hosting) και του domain name σας καταχωρήθηκε αυτόματα."}
            </p>

            {/* Details Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-7 text-left space-y-2.5 text-sm">
              {domain && (
                <div className="flex justify-between items-center gap-2">
                  <span className="text-slate-500">Domain:</span>
                  <span className="text-slate-950 font-bold font-mono">{domain}</span>
                </div>
              )}
              <div className="flex justify-between items-center gap-2">
                <span className="text-slate-500">Κατάσταση:</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <ShieldCheck size={15} /> Επιβεβαιωμένη
                </span>
              </div>
              <div className="flex justify-between items-center gap-2">
                <span className="text-slate-500">{isNewIke ? "Παράδοση:" : "Διάρκεια:"}</span>
                <span className="text-slate-950 font-semibold">
                  {isNewIke
                    ? isOwnDomain
                      ? "Εντός 24h (+ οδηγίες DNS)"
                      : "Εντός 24 ωρών"
                    : "+1 Έτος (12 Μήνες)"}
                </span>
              </div>
              <div className="flex justify-between items-center gap-2">
                <span className="text-slate-500">Τιμολόγιο:</span>
                <span className="text-slate-700 font-medium">Θα αποσταλεί στο email σας</span>
              </div>
            </div>

            {isNewIke && (
              <p className="text-xs text-slate-600 bg-[#f0f4ff] border border-[#3b5bdb]/15 rounded-xl p-3.5 mb-6 leading-relaxed">
                Αν έχετε λογότυπο, εικόνες ή κείμενα, στείλτε τα με απάντηση στο email επιβεβαίωσης που μόλις λάβατε — αλλιώς ετοιμάζουμε εμείς τα πάντα.
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {domain ? (
                <a
                  href={`https://${domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#3b5bdb] hover:bg-[#3251c4] text-white font-bold text-sm rounded-full transition flex items-center justify-center gap-2"
                >
                  Μετάβαση στην ιστοσελίδα <ExternalLink size={15} />
                </a>
              ) : (
                <a
                  href="tel:2111140013"
                  className="px-6 py-3 bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-extrabold text-sm rounded-full transition flex items-center justify-center gap-2"
                >
                  <Phone size={15} /> 211 114 0013
                </a>
              )}

              <Link
                href="/"
                className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm rounded-full transition border border-slate-300 flex items-center justify-center gap-2"
              >
                Επιστροφή στο sgk.gr <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} SGK Digital — info@sgk.gr
      </footer>
    </div>
  );
}
