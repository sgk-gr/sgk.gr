import { NextResponse } from "next/server";
import { dispatchEmailWithFallback } from "@/lib/emailDispatcher";
import { buildProfessionalEmailHtml } from "@/lib/emailTemplates";

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body?.email || "").trim().toLowerCase().slice(0, 160);
    const phone = String(body?.phone || "").trim().slice(0, 40);
    const rawPreviewUrl = String(body?.previewUrl || "").trim().slice(0, 300);
    const honeypot = String(body?.website || "").trim();

    // Silent drop for spam bots
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Παρακαλούμε εισάγετε ένα έγκυρο email." },
        { status: 400 }
      );
    }

    // Safely extract preview path & GEMI digits only
    let safePreviewUrl = "https://www.sgk.gr/preview";
    let gemiDigits = "";
    try {
      const parsed = new URL(rawPreviewUrl);
      const match = parsed.pathname.match(/^\/preview\/(\d{9,14})(\/gemi)?\/?$/i);
      if (match) {
        gemiDigits = match[1];
        safePreviewUrl = `https://www.sgk.gr/preview/${match[1]}${match[2] || ""}`;
      }
    } catch {
      // Fallback: check raw digits if passed separately
      const rawDigits = String(body?.gemi || "").replace(/[^0-9]/g, "");
      if (rawDigits.length >= 9 && rawDigits.length <= 14) {
        gemiDigits = rawDigits;
        safePreviewUrl = `https://www.sgk.gr/preview/${rawDigits}`;
      }
    }

    const safeEmail = escapeHtml(email);
    const safePhone = phone ? escapeHtml(phone) : "Δεν δόθηκε";
    const safeGemi = gemiDigits || "Άγνωστο";
    const subject = `Αίτημα Ενεργοποίησης Ι.Κ.Ε. (65€ + ΦΠΑ)${gemiDigits ? ` — Γ.Ε.ΜΗ. ${gemiDigits}` : ""}`;

    const bodyHtml = `
      <h2 style="color:#0f172a;font-size:20px;font-weight:800;margin:0 0 12px 0;">
        Νέο αίτημα ενεργοποίησης από Live Preview
      </h2>
      <p style="color:#334155;font-size:15px;line-height:1.55;margin:0 0 16px 0;">
        Κάποιος επισκέπτης πάτησε <strong>«Ενεργοποίηση τώρα»</strong> στο preview και ζήτησε να προχωρήσει (<strong>65€ + ΦΠΑ</strong>).
      </p>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #3b5bdb;border-radius:10px;padding:16px 18px;margin:0 0 18px 0;">
        <p style="margin:0 0 8px 0;font-size:14px;color:#0f172a;">
          <strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#3b5bdb;font-weight:700;text-decoration:none;">${safeEmail}</a>
        </p>
        <p style="margin:0 0 8px 0;font-size:14px;color:#0f172a;">
          <strong>Τηλέφωνο:</strong> ${safePhone}
        </p>
        <p style="margin:0 0 8px 0;font-size:14px;color:#0f172a;">
          <strong>Αρ. Γ.Ε.ΜΗ. (από URL):</strong> <span style="font-family:monospace;font-weight:700;">${safeGemi}</span>
        </p>
        <p style="margin:0;font-size:14px;color:#0f172a;">
          <strong>Preview Link:</strong> <a href="${safePreviewUrl}" target="_blank" style="color:#3b5bdb;font-weight:700;">${safePreviewUrl}</a>
        </p>
      </div>
      <p style="color:#475569;font-size:13px;line-height:1.5;margin:0;">
        Κάντε <strong>Απάντηση (Reply)</strong> σε αυτό το email για να επικοινωνήσετε απευθείας με τον ενδιαφερόμενο (το Reply-To είναι ήδη ορισμένο στο email του).
      </p>
    `;

    const html = buildProfessionalEmailHtml({
      businessName: "SGK Digital",
      subject,
      bodyHtml,
      buttonText: "Άνοιγμα Preview",
      buttonLink: safePreviewUrl,
      unsubscribeToken: "preview-activation",
    });

    const result = await dispatchEmailWithFallback({
      to: "info@sgk.gr",
      subject,
      html,
      fromName: "SGK Live Preview",
      fromEmail: "info@sgk.gr",
      replyTo: email,
    });

    if (!result.success) {
      console.error("Preview activate email failed:", result.error);
      return NextResponse.json(
        { error: "Παρουσιάστηκε σφάλμα αποστολής. Καλέστε μας στο 211 114 0013." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Preview activate error:", err);
    return NextResponse.json(
      { error: "Παρουσιάστηκε σφάλμα. Δοκιμάστε ξανά ή καλέστε μας." },
      { status: 500 }
    );
  }
}
