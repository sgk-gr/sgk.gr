"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Phone, Sparkles, X } from "lucide-react";

export default function PreviewBubble({
  companyName,
}: {
  companyName: string;
  gemiNo?: string;
  activateMail?: string;
  accentHex?: string;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"intro" | "form" | "sent">("intro");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState(""); // honeypot anti-spam
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handler = () => {
      setErrorMsg("");
      setStep("form");
      setOpen(true);
    };
    window.addEventListener("sgk-open-preview-activate", handler);
    return () => window.removeEventListener("sgk-open-preview-activate", handler);
  }, []);

  const resetAndClose = () => {
    setOpen(false);
    setStep("intro");
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorMsg("Συμπληρώστε ένα έγκυρο email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/preview-activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          phone: phone.trim(),
          previewUrl: typeof window !== "undefined" ? window.location.href : "",
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.error || "Δεν ήταν δυνατή η αποστολή. Καλέστε μας στο 211 114 0013.");
      } else {
        setStep("sent");
        setEmail("");
        setPhone("");
      }
    } catch {
      setErrorMsg("Σφάλμα σύνδεσης. Καλέστε μας στο 211 114 0013.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => {
          setStep("intro");
          setErrorMsg("");
          setOpen(true);
        }}
        aria-label="Άνοιγμα προσφοράς ενεργοποίησης"
        className="fixed bottom-5 right-5 z-50 group flex items-center gap-3 pl-2.5 pr-5 py-2.5 rounded-full bg-[#3b5bdb] hover:bg-[#3251c4] text-white shadow-[0_12px_32px_rgba(59,91,219,0.45)] border-2 border-white/80 hover:scale-[1.03] transition-all cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#111111] shrink-0 shadow-sm">
          <span className="text-[13px] font-black tracking-tighter leading-none select-none">
            sgk<span className="text-[#3b5bdb]">.</span>
          </span>
          <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4ade80] ring-2 ring-[#3b5bdb]" />
          </span>
        </span>
        <span className="text-left leading-tight">
          <span className="block text-sm sm:text-[15px] font-extrabold text-white whitespace-nowrap">
            Σας αρέσει; <span className="text-[#facc15]">65€ + ΦΠΑ</span>
          </span>
          <span className="block text-xs font-semibold text-[#e0e7ff] whitespace-nowrap mt-0.5">
            Πατήστε για ενεργοποίηση →
          </span>
        </span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-[345px] rounded-2xl bg-white text-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.28)] border border-slate-200 overflow-hidden">
      {/* SGK Snappy signature color strip */}
      <div className="flex h-2 w-full">
        <div className="w-[65%] bg-[#3b5bdb]" />
        <div className="w-[20%] bg-[#4ade80]" />
        <div className="w-[15%] bg-[#facc15]" />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {step === "form" ? (
              <button
                type="button"
                onClick={() => {
                  setStep("intro");
                  setErrorMsg("");
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#3b5bdb] hover:text-[#2f4ac2] transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Πίσω
              </button>
            ) : (
              <>
                <span className="text-lg font-black tracking-tighter text-[#111111] leading-none shrink-0">
                  sgk<span className="text-[#3b5bdb]">.</span>
                </span>
                <span className="inline-flex items-center gap-1 bg-[#3b5bdb]/10 text-[#3b5bdb] font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
                  <Sparkles className="w-3 h-3" />
                  Live Preview
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Ελαχιστοποίηση"
            className="text-slate-400 hover:text-slate-900 transition p-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === "intro" && (
          <>
            <p className="mt-3 text-sm font-extrabold text-slate-900 leading-snug">
              Έτοιμο προσχέδιο για{" "}
              <span className="text-[#3b5bdb]">
                {companyName === "Η ΕΤΑΙΡΕΙΑ ΣΑΣ" ? "την εταιρεία σας" : companyName}
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Σας αρέσει; Το ενεργοποιούμε στο δικό σας{" "}
              <strong className="text-slate-900">.gr domain</strong> σε 24 ώρες (hosting, logo,
              εταιρικό email &amp; Γ.Ε.ΜΗ.).
            </p>

            <div className="mt-3.5 px-3.5 py-2.5 rounded-xl bg-[#f0f4ff] border border-[#3b5bdb]/15 flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-950 leading-none">65€</span>
              <span className="text-xs font-extrabold text-[#3b5bdb]">+ ΦΠΑ</span>
              <span className="text-[11px] font-bold text-slate-500 ml-auto">
                Παράδοση 24h
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-[#111111] font-extrabold text-xs transition shadow-sm cursor-pointer"
              >
                Ενεργοποίηση τώρα
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href="tel:2111140013"
                aria-label="Κλήση 211 114 0013"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-[#3b5bdb] hover:bg-[#3251c4] text-white transition shadow-sm"
                title="211 114 0013"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </>
        )}

        {step === "form" && (
          <form onSubmit={handleSubmit} className="mt-3 space-y-2.5" noValidate>
            <div>
              <p className="text-sm font-black text-slate-900 leading-tight">
                Ενεργοποίηση σε 1 λεπτό
              </p>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                Αφήστε το email σας και θα επικοινωνήσουμε άμεσα.
              </p>
            </div>

            {/* Honeypot field for bots */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Το email σας *"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3b5bdb]/30 focus:border-[#3b5bdb]"
            />

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Τηλέφωνο (προαιρετικό)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3b5bdb]/30 focus:border-[#3b5bdb]"
            />

            {errorMsg && (
              <p className="text-xs font-semibold text-red-600 leading-tight">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4ade80] hover:bg-[#22c55e] disabled:opacity-70 text-[#111111] font-extrabold text-xs transition shadow-sm cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Αποστολή...
                </>
              ) : (
                <>
                  Θέλω ενεργοποίηση
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            <div className="pt-2 border-t border-slate-100">
              <p className="mb-1.5 text-[11px] font-semibold text-slate-500 text-center">
                Ή καλέστε μας απευθείας
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:2111140013"
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-full bg-[#3b5bdb] hover:bg-[#3251c4] text-white font-extrabold text-[11px] transition"
                >
                  <Phone className="w-3 h-3 shrink-0" />
                  211 114 0013
                </a>
                <a
                  href="tel:6999524389"
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold text-[11px] transition"
                >
                  <Phone className="w-3 h-3 shrink-0 text-[#3b5bdb]" />
                  6999 524 389
                </a>
              </div>
            </div>
          </form>
        )}

        {step === "sent" && (
          <div className="mt-3 text-center space-y-2.5">
            <div className="w-11 h-11 rounded-full bg-[#4ade80]/20 text-[#16a34a] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-sm font-black text-slate-900">Λάβαμε το αίτημά σας!</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Θα επικοινωνήσουμε άμεσα μαζί σας για να ανεβάσουμε το site σας σε 24 ώρες.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href="tel:2111140013"
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-full bg-[#3b5bdb] hover:bg-[#3251c4] text-white font-extrabold text-[11px] transition"
              >
                <Phone className="w-3 h-3 shrink-0" />
                211 114 0013
              </a>
              <a
                href="tel:6999524389"
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-[#111111] font-extrabold text-[11px] transition"
              >
                <Phone className="w-3 h-3 shrink-0" />
                6999 524 389
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
