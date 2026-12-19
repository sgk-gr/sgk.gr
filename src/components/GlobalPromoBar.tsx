"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GlobalPromoBar() {
  const pathname = usePathname();
  
  // Do not show the promo bar on doc pages, admin pages, preview pages, pay pages, elv8 requirements, liveavatar demo, order-ai-agent, ike-offer, kataskevi-istoselidas-ike, or ftth-autopsia
  if (!pathname || pathname.startsWith("/doc") || pathname.startsWith("/admin") || pathname.startsWith("/preview") || pathname.startsWith("/pay") || pathname === "/elv8-requirements" || pathname.startsWith("/liveavatar-demo") || pathname.startsWith("/order-ai-agent") || pathname === "/ike-offer" || pathname === "/kataskevi-istoselidas-ike" || pathname.startsWith("/ftth-autopsia")) {
    return null;
  }

  const targetHref = "/kataskevi-istoselidas-ike";

  return (
    <div className="global-promo-bar fixed bottom-0 left-0 w-full bg-[#3b5bdb] text-white text-xs md:text-sm text-center py-2.5 z-50 border-t border-white/20 shadow-[0_-4px_10px_rgba(0,0,0,0.15)] whitespace-nowrap overflow-hidden text-ellipsis px-2 print:hidden no-print">
      Νέα επιχείρηση Ι.Κ.Ε.;{" "}
      <Link 
        href={targetHref} 
        className="underline underline-offset-2 hover:text-[#facc15] transition-colors font-bold"
      >
        Επίσημη ιστοσελίδα ΓΕΜΗ σε 24 ώρες — Μόνο 65€ + ΦΠΑ
      </Link>
    </div>
  );
}
