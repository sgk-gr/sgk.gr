"use client";

import { useState } from "react";
import { ArrowRight, Phone, Sparkles, X } from "lucide-react";

export default function PreviewBubble({
  companyName,
  gemiNo,
  activateMail,
}: {
  companyName: string;
  gemiNo: string;
  activateMail: string;
  accentHex?: string;
}) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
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
    <div className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-[335px] rounded-2xl bg-white text-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.28)] border border-slate-200 overflow-hidden">
      {/* SGK Snappy signature color strip */}
      <div className="flex h-2 w-full">
        <div className="w-[65%] bg-[#3b5bdb]" />
        <div className="w-[20%] bg-[#4ade80]" />
        <div className="w-[15%] bg-[#facc15]" />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg font-black tracking-tighter text-[#111111] leading-none shrink-0">
              sgk<span className="text-[#3b5bdb]">.</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-[#3b5bdb]/10 text-[#3b5bdb] font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
              <Sparkles className="w-3 h-3" />
              Live Preview
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Ελαχιστοποίηση"
            className="text-slate-400 hover:text-slate-900 transition p-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm font-extrabold text-slate-900 leading-snug">
          Έτοιμο προσχέδιο για{" "}
          <span className="text-[#3b5bdb]">{companyName === "Η ΕΤΑΙΡΕΙΑ ΣΑΣ" ? "την εταιρεία σας" : companyName}</span>
        </p>
        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
          Σας αρέσει; Το ενεργοποιούμε στο δικό σας <strong className="text-slate-900">.gr domain</strong> σε
          24 ώρες (hosting, logo, εταιρικό email &amp; Γ.Ε.ΜΗ.).
        </p>

        <div className="mt-3.5 px-3 py-2 rounded-xl bg-[#f0f4ff] border border-[#3b5bdb]/15 flex items-baseline gap-1.5">
          <span className="text-2xl font-black text-slate-950 leading-none">65€</span>
          <span className="text-xs font-extrabold text-[#3b5bdb]">+ ΦΠΑ</span>
          <span className="text-[10px] text-slate-500 ml-auto font-mono font-bold">DEMO</span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a
            href={activateMail}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-[#111111] font-extrabold text-xs transition shadow-sm"
          >
            Ενεργοποίηση τώρα
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="tel:2111140013"
            aria-label="Κλήση 211 114 0013"
            className="inline-flex items-center justify-center p-2.5 rounded-full bg-[#3b5bdb] hover:bg-[#3251c4] text-white transition shadow-sm"
            title="211 114 0013"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
