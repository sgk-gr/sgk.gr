"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, Phone, Sparkles, X } from "lucide-react";

export default function PreviewBubble({
  companyName,
  gemiNo,
  activateMail,
  accentHex,
}: {
  companyName: string;
  gemiNo: string;
  activateMail: string;
  accentHex: string;
}) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Άνοιγμα προσφοράς ενεργοποίησης"
        className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#0f172a]/95 backdrop-blur-md text-white shadow-2xl border border-white/15 hover:border-[#4ade80]/60 hover:scale-[1.03] transition-all cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#4ade80] text-slate-950 shrink-0 shadow-inner">
          <MessageCircle className="w-4 h-4 fill-slate-950/15" />
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-300 ring-2 ring-[#0f172a]" />
          </span>
        </span>
        <span className="text-left leading-tight">
          <span className="block text-xs font-extrabold text-white whitespace-nowrap">
            Σας αρέσει; <span className="text-[#4ade80]">65€ + ΦΠΑ</span>
          </span>
          <span className="block text-[10px] font-medium text-slate-300 whitespace-nowrap">
            Πατήστε για ενεργοποίηση
          </span>
        </span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-[330px] rounded-2xl bg-[#0f172a]/95 backdrop-blur-md text-white shadow-2xl border border-white/15 overflow-hidden">
      {/* Accent top line */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${accentHex} 0%, #4ade80 100%)`,
        }}
      />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 bg-[#4ade80] text-slate-950 font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
              <Sparkles className="w-3 h-3" />
              Live Preview
            </span>
            <span className="text-[11px] font-semibold text-slate-300 truncate">
              sgk.gr
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Ελαχιστοποίηση"
            className="text-slate-400 hover:text-white transition p-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-2.5 text-sm font-bold text-white leading-snug">
          Έτοιμο προσχέδιο για{" "}
          <span className="text-[#4ade80]">{companyName}</span>
        </p>
        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
          Σας αρέσει; Το ενεργοποιούμε στο δικό σας <strong className="text-white">.gr domain</strong> σε
          24 ώρες (hosting, logo, εταιρικό email &amp; Γ.Ε.ΜΗ.).
        </p>

        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-2xl font-black text-white leading-none">65€</span>
          <span className="text-xs font-bold text-[#4ade80]">+ ΦΠΑ</span>
          <span className="text-[10px] text-slate-400 ml-auto font-mono">#{gemiNo}</span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a
            href={activateMail}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-black text-xs transition"
          >
            Ενεργοποίηση τώρα
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="tel:2111140013"
            aria-label="Κλήση 211 114 0013"
            className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            title="211 114 0013"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
