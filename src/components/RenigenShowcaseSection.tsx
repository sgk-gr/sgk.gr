"use client";

import Link from "next/link";
import { ArrowUpRight, Film, Monitor, Sparkles, Zap } from "lucide-react";

export default function RenigenShowcaseSection() {
  return (
    <section
      id="renigen-ai"
      className="w-full bg-[#090d16] text-white py-20 md:py-24 border-y border-white/10 relative overflow-hidden"
    >
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proprietary Product by SGK DIGITAL</span>
            </div>

            <div className="flex items-center gap-4">
              <img
                src="/renigen-logo.png"
                alt="Renigen AI logo"
                width={56}
                height={56}
                className="w-14 h-14 rounded-xl object-contain bg-white/5 p-1.5 border border-white/10"
              />
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  <a
                    href="https://www.renigen.app/"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Renigen AI
                  </a>
                </h2>
                <p className="text-sm sm:text-base text-blue-300 font-medium">
                  Native Desktop AI Video Production Studio
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Το{" "}
              <a
                href="https://www.renigen.app/"
                target="_blank"
                rel="noopener"
                className="text-white font-semibold underline decoration-blue-400/60 underline-offset-4 hover:text-blue-300 transition-colors"
              >
                Renigen AI
              </a>{" "}
              είναι το native desktop AI Video Production Studio της{" "}
              <strong className="text-white">SGK DIGITAL</strong> (Windows 10/11, macOS coming soon),
              σχεδιασμένο για εμπορική παραγωγή βίντεο, διαφημιστικά spots και social media campaigns
              με δύο εξειδικευμένα modes: <strong className="text-white">Arad</strong> και{" "}
              <strong className="text-white">Flash</strong>.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-1">
                  <Film className="w-4 h-4 text-blue-400" />
                  <span>Arad Mode</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Πλήρης σκηνοθετική ροή για commercials, product showcases και multi-scene video production.
                </p>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-1">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Flash Mode</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Ταχύτατη παραγωγή short-form βίντεο, Reels και ad creatives από ένα brief.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://www.renigen.app/"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-7 rounded-lg shadow-lg shadow-blue-600/25 transition-all text-sm sm:text-base"
              >
                <span>Επισκεφθείτε το Renigen AI</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <Link
                href="/blog/renigen-ai-native-desktop-ai-video-production-studio"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold py-3.5 px-6 rounded-lg border border-white/15 transition-all text-sm sm:text-base"
              >
                <Monitor className="w-4 h-4 text-blue-300" />
                <span>Παρουσίαση &amp; Δυνατότητες</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-900/80 shadow-2xl">
              <img
                src="/renigen-app-preview.jpg"
                alt="Renigen AI — Native Desktop AI Video Production Studio (Windows 10/11, macOS coming soon)"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="px-5 py-3.5 bg-black/50 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <span>Windows 10 / 11 • macOS coming soon</span>
                <span className="text-blue-300 font-semibold">Arad &amp; Flash Modes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
