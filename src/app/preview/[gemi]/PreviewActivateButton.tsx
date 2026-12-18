"use client";

import { ArrowRight } from "lucide-react";

export function openPreviewActivationForm() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("sgk-open-preview-activate"));
  }
}

export default function PreviewActivateButton() {
  return (
    <button
      type="button"
      onClick={openPreviewActivationForm}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-black text-sm shrink-0 transition cursor-pointer shadow-sm"
    >
      Ενεργοποίηση (65€ + ΦΠΑ)
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
