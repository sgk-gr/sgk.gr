import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";

interface PlanConfig {
  amountCents: number;
  name: string;
  description: string;
  planLabel: string;
}

const PLANS: Record<string, PlanConfig> = {
  ike: {
    amountCents: 8000, // 65€ + 24% ΦΠΑ -> στρογγυλοποίηση 80,00€ τελική
    planLabel: "Ιστοσελίδα Ι.Κ.Ε. Γ.Ε.ΜΗ. (65€ + ΦΠΑ → 80,00€ τελική)",
    name: "Κατασκευή Ιστοσελίδας Ι.Κ.Ε. Γ.Ε.ΜΗ. (με .gr Domain)",
    description:
      "65€ + ΦΠΑ (80,00€ τελική με ΦΠΑ 24%) — Περιλαμβάνει .gr domain, hosting 1 έτους, SSL, εταιρικό email, βασικό λογότυπο, ζωντανή διασύνδεση Γ.Ε.ΜΗ. & νόμιμο τιμολόγιο. Παράδοση εντός 24 ωρών.",
  },
  "ike-own-domain": {
    amountCents: 6800, // 55€ + 24% ΦΠΑ -> στρογγυλοποίηση 68,00€ τελική
    planLabel: "Ιστοσελίδα Ι.Κ.Ε. Γ.Ε.ΜΗ. — Δικό σας Domain (55€ + ΦΠΑ → 68,00€ τελική)",
    name: "Κατασκευή Ιστοσελίδας Ι.Κ.Ε. Γ.Ε.ΜΗ. (Δικό σας Domain)",
    description:
      "55€ + ΦΠΑ (68,00€ τελική με ΦΠΑ 24%) — Περιλαμβάνει ιστοσελίδα, hosting 1 έτους, SSL, βασικό λογότυπο, διασύνδεση Γ.Ε.ΜΗ., οδηγίες DNS & νόμιμο τιμολόγιο. (Ανανέωση hosting: 65€ + ΦΠΑ / 80,00€ τελική.)",
  },
};

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ plan: string }> }
) {
  try {
    const { plan: rawPlan } = await context.params;
    const planKey = (rawPlan || "").toLowerCase().trim();
    const config = PLANS[planKey];

    if (!config) {
      return NextResponse.redirect(new URL("/kataskevi-istoselidas-ike", req.url), 302);
    }

    const { searchParams } = new URL(req.url);
    const prefillEmail = (searchParams.get("email") || "").trim() || undefined;
    const prefillDomain = (searchParams.get("domain") || "").trim().slice(0, 100);
    const prefillCompany = (searchParams.get("company") || "").trim().slice(0, 150);
    const returnJson = searchParams.get("json") === "1";

    const stripe = getStripe("live");

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      currency: "eur",
      locale: "el",
      payment_method_types: ["card"],
      customer_email: prefillEmail,
      phone_number_collection: { enabled: true },
      billing_address_collection: "required",
      tax_id_collection: { enabled: true },
      custom_fields: [
        {
          key: "company_name",
          label: { type: "custom", custom: "Επωνυμία Εταιρείας (για τιμολόγιο)" },
          type: "text",
          optional: false,
          ...(prefillCompany ? { text: { default_value: prefillCompany } } : {}),
        },
        {
          key: "desired_domain",
          label: {
            type: "custom",
            custom:
              planKey === "ike-own-domain"
                ? "Το .gr domain που έχετε ήδη"
                : "Επιθυμητό .gr domain (προαιρετικό)",
          },
          type: "text",
          optional: planKey !== "ike-own-domain",
          ...(prefillDomain ? { text: { default_value: prefillDomain } } : {}),
        },
      ],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: config.amountCents,
            product_data: {
              name: config.name,
              description: config.description,
            },
          },
        },
      ],
      metadata: {
        type: "new_ike_order",
        plan: planKey,
        planLabel: config.planLabel,
        prefillDomain,
        prefillCompany,
      },
      success_url: `https://www.sgk.gr/payment-success?type=new_ike&plan=${encodeURIComponent(
        planKey
      )}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `https://www.sgk.gr/kataskevi-istoselidas-ike`,
    });

    if (returnJson) {
      return NextResponse.json({
        success: true,
        plan: planKey,
        amountEur: (config.amountCents / 100).toFixed(2),
        url: session.url,
        sessionId: session.id,
      });
    }

    if (!session.url) {
      return NextResponse.json(
        { success: false, error: "Stripe did not return a checkout URL" },
        { status: 500 }
      );
    }

    return NextResponse.redirect(session.url, 303);
  } catch (err: any) {
    console.error("Stripe Permanent Link Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Stripe error" },
      { status: 500 }
    );
  }
}
