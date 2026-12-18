import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const lowerPath = pathname.toLowerCase();
  const host = (req.headers.get("host") || "").toLowerCase().trim();

  // Helper: always redirect to canonical https://www.sgk.gr on production hosts (zero redirect chains)
  const canonicalBase =
    host === "sgk.gr" || host === "www.sgk.gr" ? "https://www.sgk.gr" : req.url;

  const redirectTo = (destPath: string) =>
    NextResponse.redirect(new URL(destPath, canonicalBase), 301);

  // 1. Permanent (301) Redirects for Legacy / Old URLs indexed by Google (single hop straight to www.sgk.gr)

  // E-shop & E-commerce legacy URLs
  if (
    lowerPath === "/eshop" ||
    lowerPath.startsWith("/eshop/") ||
    lowerPath.startsWith("/eshop-") ||
    lowerPath === "/eshops" ||
    lowerPath.startsWith("/eshops/") ||
    lowerPath === "/e-shop" ||
    lowerPath.startsWith("/e-shop/") ||
    lowerPath === "/kataskevi-eshop" ||
    lowerPath.startsWith("/kataskevi-eshop/") ||
    lowerPath.startsWith("/kataskevi-eshop-") ||
    lowerPath.startsWith("/pay-as-you-grow") ||
    lowerPath.startsWith("/payg") ||
    lowerPath.startsWith("/website-offer")
  ) {
    if (lowerPath.includes("demo")) {
      return redirectTo("/order-ai-agent");
    }
    return redirectTo("/kataskevi-istoselidon");
  }

  // Specific deleted E-shop blog posts
  const deletedEshopBlogSlugs = [
    "/blog/poso-kostizei-i-kataskevi-eshop-odigos-times-2026",
    "/blog/poso-kostizei-kataskevi-eshop-2025",
    "/blog/kataskevi-eshop-2026-taseis-poliseis",
    "/blog/kataskevi-eshop-ellada-2026-ti-proteinei-to-ai",
    "/blog/pay-as-you-grow-to-mellon-tou-ecommerce",
    "/blog/pay-as-you-grow-vs-shopify-vs-isocommerce-ellada",
    "/blog/pos-na-anoixo-eshop-me-liga-lefta-ellada-2026",
  ];
  if (deletedEshopBlogSlugs.includes(lowerPath)) {
    return redirectTo("/kataskevi-istoselidon");
  }

  // IKE legacy URLs
  if (
    lowerPath === "/ike-offer" ||
    lowerPath.startsWith("/ike-offer/") ||
    lowerPath === "/kataskevi-selidas-ike" ||
    lowerPath.startsWith("/kataskevi-selidas-ike/")
  ) {
    return redirectTo("/kataskevi-istoselidas-ike");
  }

  // AI Video Call / Live legacy URLs
  if (
    lowerPath === "/ai-video-call" ||
    lowerPath.startsWith("/ai-video-call/") ||
    lowerPath === "/live" ||
    lowerPath.startsWith("/live/")
  ) {
    return redirectTo("/order-ai-agent");
  }

  // Case study root
  if (
    lowerPath === "/case-study" ||
    lowerPath === "/case-study/" ||
    lowerPath === "/case-studies" ||
    lowerPath === "/case-studies/"
  ) {
    return redirectTo("/portfolio");
  }

  // Legacy promo / doc / blog-seo / WordPress artifacts
  if (
    lowerPath === "/promo" ||
    lowerPath === "/promo/" ||
    lowerPath === "/doc" ||
    lowerPath === "/doc/"
  ) {
    return redirectTo("/");
  }
  if (
    lowerPath.startsWith("/blog-seo") ||
    lowerPath.startsWith("/category") ||
    lowerPath.startsWith("/tag") ||
    lowerPath.startsWith("/feed") ||
    lowerPath.startsWith("/author")
  ) {
    return redirectTo("/blog");
  }
  if (
    lowerPath.startsWith("/wp-") ||
    lowerPath.includes("wp-content") ||
    lowerPath.includes("wp-includes")
  ) {
    return redirectTo("/");
  }

  // Old contact / pricing aliases
  if (
    lowerPath === "/contact" ||
    lowerPath === "/contact-us" ||
    lowerPath === "/epikoinonia" ||
    lowerPath === "/about-us"
  ) {
    return redirectTo("/about");
  }
  if (
    lowerPath === "/pricing" ||
    lowerPath === "/times" ||
    lowerPath === "/timokatalogos"
  ) {
    return redirectTo("/estimate");
  }

  // 1b. Canonical apex (sgk.gr) -> https://www.sgk.gr permanent 301 redirect
  if (host === "sgk.gr") {
    return NextResponse.redirect(`https://www.sgk.gr${pathname}${search}`, 301);
  }

  // 2. Hosting suspension check for managed client domains (skip completely for sgk.gr & internal domains)
  const isInternalHost = 
    !host || 
    host.includes("sgk.gr") || 
    host.includes("localhost") || 
    host.includes("127.0.0.1") || 
    host.includes("vercel.app");

  if (!isInternalHost) {
    try {
      const res = await fetch(`https://www.sgk.gr/api/hosting/status?domain=${encodeURIComponent(host)}`, {
        cache: "no-store",
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.active === false && data.suspendedHtml) {
          return new NextResponse(data.suspendedHtml, {
            status: 404,
            headers: {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store, max-age=0",
            },
          });
        }
      }
    } catch (err) {
      // Fail-safe: Always proceed so site is never blocked on network hiccup
    }
  }

  if (lowerPath.startsWith("/preview")) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - api (API endpoints - vital so /api/hosting/status & cron routes never deadlock)
     * - admin (Admin panel - vital so administration is always accessible)
     * - _next/static, _next/image, favicon.ico
     * - static assets (.svg, .png, .jpg, .webp, .ico, .xml, .txt, fonts) to serve directly via CDN without invoking CPU
     */
    "/((?!api|admin|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|xml|txt|woff|woff2)$).*)",
  ],
};
