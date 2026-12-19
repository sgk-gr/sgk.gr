# SGK Digital Coding & Business Rules

## 1. Services & Pricing Structure
* **IKE / Business Compliance & GEMI Website**: 65€ + ΦΠΑ (one-off, covers setup, domain, and 1-year hosting/compliance; στρογγυλοποίηση σε 80,00€ τελική με ΦΠΑ 24% στο Stripe/τιμολόγιο — 64,52€ καθαρή + 15,48€ ΦΠΑ). Αναγράφουμε παντού «65€ + ΦΠΑ» (όχι 80€ με ΦΠΑ).
* **Own Domain Option (προφορικά / μόνο όταν το ζητήσει ο πελάτης)**: 55€ + ΦΠΑ το 1ο έτος (68,20€ με ΦΠΑ, ή στρογγυλοποίηση σε 68,00€). Ετήσια ανανέωση hosting: 65€ + ΦΠΑ (80,00€ τελική).
* **Στοιχεία Πληρωμής**:
  - **Κάρτα (Stripe μόνιμα links):**
    - `https://www.sgk.gr/pay/ike` (**65€ + ΦΠΑ → 80,00€ τελική**, με `.gr` domain)
    - `https://www.sgk.gr/pay/ike-own-domain` (**55€ + ΦΠΑ → 68,00€ τελική**, δικό τους domain — μόνο όταν το ζητήσουν)
  - **Eurobank IBAN:** `GR4602601970000830201330337` (Δικαιούχος: ΤΣΑΒΟΣ ΣΠΥΡΙΔΩΝ)
  - **IRIS:** `6999524389`
  - **Ποτέ αγορά `.gr` domain πριν επιβεβαιωθεί η πληρωμή.**
* **Custom Projects / Web Development**: Standard Milestone Model: 50% deposit (προκαταβολή), 25% on Design approval, 25% before launch (live).
* **NOTE**: The old "Pay As You Grow" (PAYG) model has been permanently removed / discontinued. Do NOT propose or mention it.

## 3. Standard Email Template for Client Notifications
Whenever the user asks to write, generate, or format an HTML email template for clients, you must strictly use the branding layout defined in [emailTemplates.ts](file:///d:/sgk-digital/src/lib/emailTemplates.ts) (incorporating the top logo, the color strip, the content card, the primary button styles, the blue footer with SGK details, and the unsubscribe section).

## 4. Visual / UI Style Rule (No Dark Footers or Dark Themes)
* **Light Theme First:** Do NOT use dark backgrounds (`#040814`, `#0f172a`, dark navy/black) for footers, cards, heroes, or preview pages. Always use crisp light themes (white / `slate-50`, clean borders, dark readable text, industry accent or SGK Snappy `#3b5bdb` / `#4ade80` / `#facc15`).

