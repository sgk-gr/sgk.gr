export type IndustryKey =
  | "construction"
  | "real_estate"
  | "tourism"
  | "food"
  | "accounting"
  | "translation"
  | "agriculture"
  | "consulting"
  | "tech_it"
  | "services";

export interface GemiPerson {
  name: string;
  role: string;
  percentage: string;
  category: string;
}

export interface GemiActivity {
  code: string;
  descr: string;
  isMain: boolean;
  dtFrom: string;
}

export interface FullCompanyPreview {
  companyName: string;
  companyNameEn: string;
  tradeName: string;
  tradeNameEn: string;
  brandFirst: string;
  brandRest: string;
  initials: string;
  gemiNo: string;
  euid: string;
  afm: string;
  gemiOffice: string;
  legalType: string;
  legalBadge: string;
  statusDescr: string;
  isActive: boolean;
  incorporationDate: string;
  lastStatusChange: string;
  city: string;
  municipality: string;
  prefecture: string;
  fullAddress: string;
  shortAddress: string;
  phone: string;
  demoEmail: string;
  demoDomain: string;
  capitalTotal: number;
  capitalCurrency: string;
  capitalEcsokefalaiikes: number;
  capitalEggiitikes: number;
  stockAmount: number;
  stockNominal: number;
  stockType: string;
  persons: GemiPerson[];
  activities: GemiActivity[];
  objectiveSummary: string;
  industry: IndustryKey;
}

export interface IndustryTheme {
  accentHex: string;
  accentHoverHex: string;
  accentSoftBg: string;
  accentSoftBorder: string;
  accentSoftText: string;
  heroGradHex: string;
  subtitleTag: string;
  slides: {
    image: string;
    headline: string;
    sub: string;
  }[];
}

export const INDUSTRY_THEMES: Record<IndustryKey, IndustryTheme> = {
  construction: {
    accentHex: "#ea580c",
    accentHoverHex: "#c2410c",
    accentSoftBg: "#fff7ed",
    accentSoftBorder: "#fed7aa",
    accentSoftText: "#c2410c",
    heroGradHex: "#431407",
    subtitleTag: "ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονες Οικιστικές & Εμπορικές Κατασκευές",
        sub: "Ολοκληρωμένες κατασκευαστικές εργασίες υψηλών προδιαγραφών, σύγχρονη αρχιτεκτονική αισθητική και άρτιος τεχνικός σχεδιασμός κτιρίων.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
        headline: "Ανακαινίσεις & Ενεργειακές Αναβαθμίσεις",
        sub: "Λειτουργικός ανασχεδιασμός χώρων με ποιοτικά υλικά, συνέπεια στα χρονοδιαγράμματα και υπεύθυνη τεχνική επίβλεψη.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνική Αρτιότητα σε Κάθε Φάση Έργου",
        sub: "Από την αρχική μελέτη και αδειοδότηση έως την τελική παράδοση με απόλυτη διαφάνεια και ασφάλεια.",
      },
    ],
  },
  real_estate: {
    accentHex: "#059669",
    accentHoverHex: "#047857",
    accentSoftBg: "#ecfdf5",
    accentSoftBorder: "#a7f3d0",
    accentSoftText: "#047857",
    heroGradHex: "#064e3b",
    subtitleTag: "ΔΙΑΧΕΙΡΙΣΗ ΑΚΙΝΗΤΩΝ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
        headline: "Επενδύσεις & Διαχείριση Ακινήτων",
        sub: "Ολοκληρωμένες λύσεις αγοράς, πώλησης και αξιοποίησης οικιστικών και επαγγελματικών ακινήτων με στρατηγική αξία.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
        headline: "Επιλεγμένα Ακίνητα Υψηλών Προδιαγραφών",
        sub: "Αξιόπιστη εκπροσώπηση και πλήρης διαφάνεια για ιδιώτες, επενδυτές και επιχειρήσεις.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιοποίηση Περιουσίας με Σιγουριά",
        sub: "Συνεχής παρακολούθηση της αγοράς ακινήτων και εξατομικευμένη καθοδήγηση σε κάθε συναλλαγή.",
      },
    ],
  },
  tourism: {
    accentHex: "#0284c7",
    accentHoverHex: "#0369a1",
    accentSoftBg: "#f0f9ff",
    accentSoftBorder: "#bae6fd",
    accentSoftText: "#0369a1",
    heroGradHex: "#0c4a6e",
    subtitleTag: "ΤΟΥΡΙΣΤΙΚΕΣ ΥΠΗΡΕΣΙΕΣ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυθεντικές Εμπειρίες Φιλοξενίας & Ταξιδιού",
        sub: "Προσεγμένες τουριστικές υπηρεσίες, μετακινήσεις και διαμονή σχεδιασμένα για άνεση και αξέχαστες στιγμές.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=85",
        headline: "Εκδρομές & Προσωποποιημένα Πακέτα",
        sub: "Ανακαλύψτε μοναδικούς προορισμούς στην Ελλάδα και το εξωτερικό με άψογη οργάνωση και ασφάλεια.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85",
        headline: "Άμεση Εξυπηρέτηση σε Κάθε Βήμα",
        sub: "Δίπλα σας από την κράτηση έως την επιστροφή με συνέπεια, χαμόγελο και επαγγελματισμό.",
      },
    ],
  },
  food: {
    accentHex: "#d97706",
    accentHoverHex: "#b45309",
    accentSoftBg: "#fffbeb",
    accentSoftBorder: "#fde68a",
    accentSoftText: "#b45309",
    heroGradHex: "#451a03",
    subtitleTag: "ΕΣΤΙΑΣΗ & ΤΡΟΦΙΜΑ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85",
        headline: "Ποιότητα, Γεύση & Φροντίδα Κάθε Μέρα",
        sub: "Επιλεγμένες πρώτες ύλες, καθημερινή φρεσκάδα και εξυπηρέτηση που ξεχωρίζει σε κάθε παραγγελία.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυθεντικές Συνταγές & Άριστες Πρώτες Ύλες",
        sub: "Σταθερή ποιότητα, σεβασμός στην παράδοση και αυστηρή τήρηση κανόνων υγιεινής.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85",
        headline: "Φιλόξενος Χώρος & Άμεση Εξυπηρέτηση",
        sub: "Δίπλα σας καθημερινά για να προσφέρουμε γευστικές επιλογές με αξιοπιστία και συνέπεια.",
      },
    ],
  },
  accounting: {
    accentHex: "#2563eb",
    accentHoverHex: "#1d4ed8",
    accentSoftBg: "#eff6ff",
    accentSoftBorder: "#bfdbfe",
    accentSoftText: "#1d4ed8",
    heroGradHex: "#172554",
    subtitleTag: "ΛΟΓΙΣΤΙΚΕΣ ΥΠΗΡΕΣΙΕΣ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=85",
        headline: "Ασφάλεια & Φορολογική Καθοδήγηση",
        sub: "Ολοκληρωμένη λογιστική, φοροτεχνική και μισθοδοτική υποστήριξη με ακρίβεια και διαρκή ενημέρωση.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85",
        headline: "Φορολογικός Σχεδιασμός & myDATA",
        sub: "Στρατηγική διαχείριση οικονομικών στοιχείων για επιχειρήσεις, Ι.Κ.Ε. και ελεύθερους επαγγελματίες.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
        headline: "Συνέπεια & Προσωπική Συμβουλευτική",
        sub: "Ξεκάθαρες λύσεις και άμεση υποστήριξη σε κάθε λογιστική και εργατική υποχρέωση.",
      },
    ],
  },
  translation: {
    accentHex: "#4f46e5",
    accentHoverHex: "#4338ca",
    accentSoftBg: "#eef2ff",
    accentSoftBorder: "#c7d2fe",
    accentSoftText: "#4338ca",
    heroGradHex: "#1e1b4b",
    subtitleTag: "ΜΕΤΑΦΡΑΣΕΙΣ & LOCALIZATION",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85",
        headline: "Ακριβής Επικοινωνία σε Κάθε Γλώσσα",
        sub: "Επαγγελματικές μεταφράσεις, επιμέλεια και localization για επιχειρήσεις με διεθνή παρουσία.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνική & Εμπορική Ορολογία με Ακρίβεια",
        sub: "Συνεπής απόδοση κειμένων, ιστοσελίδων και λογισμικού προσαρμοσμένη σε κάθε αγορά.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85",
        headline: "Ποιοτικός Έλεγχος & Συνέπεια Παράδοσης",
        sub: "Υψηλά πρότυπα ποιότητας σε κάθε έργο μετάφρασης και πολυγλωσσικής υποστήριξης.",
      },
    ],
  },
  agriculture: {
    accentHex: "#16a34a",
    accentHoverHex: "#15803d",
    accentSoftBg: "#f0fdf4",
    accentSoftBorder: "#bbf7d0",
    accentSoftText: "#15803d",
    heroGradHex: "#14532d",
    subtitleTag: "ΑΓΡΟΤΙΚΗ ΠΑΡΑΓΩΓΗ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυθεντική Ελληνική Παραγωγή",
        sub: "Ποιοτικά προϊόντα ελληνικής γης με σύγχρονες πρακτικές, ιχνηλασιμότητα και σεβασμό στη φύση.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1800&q=85",
        headline: "Ποιότητα & Φρεσκάδα από τον Παραγωγό",
        sub: "Αξιόπιστη διάθεση σε συνεργάτες και καταναλωτές σε όλη την Ελλάδα.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονη Αγροτική Επιχειρηματικότητα",
        sub: "Οργανωμένη παραγωγή με σταθερή ποιότητα και διαρκή ανάπτυξη.",
      },
    ],
  },
  consulting: {
    accentHex: "#2563eb",
    accentHoverHex: "#1d4ed8",
    accentSoftBg: "#eff6ff",
    accentSoftBorder: "#bfdbfe",
    accentSoftText: "#1d4ed8",
    heroGradHex: "#172554",
    subtitleTag: "ΣΥΜΒΟΥΛΕΥΤΙΚΕΣ ΥΠΗΡΕΣΙΕΣ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85",
        headline: "Στρατηγική & Ανάπτυξη Επιχειρήσεων",
        sub: "Στοχευμένη συμβουλευτική υποστήριξη, οργάνωση και επιχειρηματικός σχεδιασμός με μετρήσιμα αποτελέσματα.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Οργάνωση & Βιώσιμη Κερδοφορία",
        sub: "Δίπλα σε σύγχρονες εταιρείες με πρακτικές λύσεις και στρατηγική ματιά.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
        headline: "Συνεργασίες που Χτίζουν Αξία",
        sub: "Άμεση υποστήριξη και ξεκάθαρο πλάνο ενεργειών για κάθε επιχειρηματικό στόχο.",
      },
    ],
  },
  tech_it: {
    accentHex: "#4f46e5",
    accentHoverHex: "#4338ca",
    accentSoftBg: "#eef2ff",
    accentSoftBorder: "#c7d2fe",
    accentSoftText: "#4338ca",
    heroGradHex: "#1e1b4b",
    subtitleTag: "ΤΕΧΝΟΛΟΓΙΑ & ΛΥΣΕΙΣ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85",
        headline: "Καινοτομία & Ψηφιακές Λύσεις",
        sub: "Σύγχρονες τεχνολογικές υπηρεσίες σχεδιασμένες για υψηλή ταχύτητα, ασφάλεια και κλιμακωτή ανάπτυξη.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυτοματισμοί & Σύγχρονα Συστήματα",
        sub: "Αποδοτικές ροές εργασίας και αξιόπιστη υποστήριξη για κάθε επιχείρηση.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνολογικός Συνεργάτης Εμπιστοσύνης",
        sub: "Ολοκληρωμένη καθοδήγηση από τη μελέτη έως την παραγωγική λειτουργία.",
      },
    ],
  },
  services: {
    accentHex: "#ea580c",
    accentHoverHex: "#c2410c",
    accentSoftBg: "#fff7ed",
    accentSoftBorder: "#fed7aa",
    accentSoftText: "#c2410c",
    heroGradHex: "#431407",
    subtitleTag: "ΕΠΙΧΕΙΡΗΜΑΤΙΚΕΣ ΥΠΗΡΕΣΙΕΣ",
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιοπιστία, Ποιότητα & Σύγχρονη Παρουσία",
        sub: "Ολοκληρωμένες επιχειρηματικές υπηρεσίες υψηλών προδιαγραφών με συνέπεια, διαφάνεια και επαγγελματισμό.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
        headline: "Εξατομικευμένες Λύσεις για Κάθε Ανάγκη",
        sub: "Άμεση ανταπόκριση και ουσιαστική υποστήριξη για ιδιώτες και εταιρικούς συνεργάτες.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85",
        headline: "Χτίζουμε Σχέσεις Εμπιστοσύνης",
        sub: "Με προσήλωση στη λεπτομέρεια και σταθερό προσανατολισμό στο αποτέλεσμα.",
      },
    ],
  },
};

const GEMI_API_KEY = process.env.GEMI_API_KEY || "1QV0mFBoWsaprgiphMaBKEANZL0tRCc5";
const GEMI_API_BASE = "https://opendata-api.businessportal.gr/api/opendata/v1";

function detectIndustry(co: any): IndustryKey {
  const acts = Array.isArray(co.activities) ? co.activities : [];
  const kads: string[] = [];
  let actText = "";
  for (const a of acts) {
    const aid = String(a?.activity?.id || a?.id || "").replace(/[^0-9]/g, "");
    if (aid) kads.push(aid);
    if (a?.activity?.descr || a?.descr) actText += " " + String(a?.activity?.descr || a?.descr);
  }
  const text = `${co.coNameEl || ""} ${(co.coTitlesEl || []).join(" ")} ${actText}`.toUpperCase();

  if (kads.some((k) => k.startsWith("6920")) || /ΛΟΓΙΣΤ|ΦΟΡΟΤΕΧΝ/.test(text)) return "accounting";
  if (kads.some((k) => k.startsWith("7430")) || /ΜΕΤΑΦΡΑΣ|LOCALIZATION/.test(text)) return "translation";
  if (kads.some((k) => k.startsWith("68")) || /PROPERTIES|ΑΚΙΝΗΤ|REAL ESTATE/.test(text)) return "real_estate";
  if (kads.some((k) => k.startsWith("41") || k.startsWith("42") || k.startsWith("43")) || /CONSTRUCTION|ΚΑΤΑΣΚΕΥ|ΟΙΚΟΔΟΜ/.test(text)) return "construction";
  if (kads.some((k) => k.startsWith("55") || k.startsWith("79") || k.startsWith("7711")) || /ΤΟΥΡΙΣΤ|TRAVEL|HOTEL|VILLA|RESORT|TOUR/.test(text)) return "tourism";
  if (kads.some((k) => k.startsWith("56") || k.startsWith("10") || k.startsWith("4711") || k.startsWith("472")) || /ΕΣΤΙΑΣ|ΨΗΤΟΠΩΛ|COFFEE|CAFE|RESTAURANT|MEAT|ΑΛΛΑΝΤ|ΤΡΟΦΙΜ|SUPER ?MARKET|BAKERY|ΦΟΥΡΝ|ΚΡΕΟΠΩΛ/.test(text)) return "food";
  if (kads.some((k) => k.startsWith("01") || k.startsWith("113")) || /ΦΑΡΜΑ|ΑΓΡΟΤ/.test(text)) return "agriculture";
  if (kads.some((k) => k.startsWith("7020")) || /CONSULT|ΣΥΜΒΟΥΛ/.test(text)) return "consulting";
  if (kads.some((k) => k.startsWith("62") || k.startsWith("63") || k.startsWith("4791")) || /TECH|SOFTWARE|DIGITAL|CYBER|NET/.test(text)) return "tech_it";
  return "services";
}

function splitBrand(rawTitle: string): { first: string; rest: string; initials: string } {
  const clean = (rawTitle || "ΕΤΑΙΡΕΙΑ")
    .replace(/ΜΟΝΟΠΡΟΣΩΠΗ|ΙΔΙΩΤΙΚΗ|ΚΕΦΑΛΑΙΟΥΧΙΚΗ|ΕΤΑΙΡΕΙΑ|Ι\.?Κ\.?Ε\.?|Μ\.?Ι\.?Κ\.?Ε\.?|SINGLE\s+MEMBER|P\.?C\.?/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const words = (clean || "ΙΚΕ").split(" ").filter(Boolean);
  const first = words[0] || "ΙΚΕ";
  const rest = words.slice(1).join(" ");
  const initials =
    words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : (words[0] || "ΙΚ").slice(0, 2).toUpperCase();
  return { first, rest, initials };
}

function slugifyDomain(rawTitle: string): string {
  const map: Record<string, string> = {
    α: "a", ά: "a", β: "v", γ: "g", δ: "d", ε: "e", έ: "e", ζ: "z", η: "i", ή: "i",
    θ: "th", ι: "i", ί: "i", ϊ: "i", κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o",
    ό: "o", π: "p", ρ: "r", σ: "s", ς: "s", τ: "t", υ: "y", ύ: "y", φ: "f", χ: "ch",
    ψ: "ps", ω: "o", ώ: "o",
  };
  const s = (rawTitle || "company")
    .toLowerCase()
    .replace(/μονοπρόσωπη|μονοπροσωπη|ιδιωτική|κεφαλαιουχική|εταιρεία|ι\.?κ\.?ε\.?|μ\.?ι\.?κ\.?ε\.?/g, "")
    .split("")
    .map((ch) => map[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
  return `${s || "company"}-ike.gr`;
}

export function formatEur(amount: number): string {
  return new Intl.NumberFormat("el-GR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0) + " €";
}

export function formatGreekDate(raw: string): string {
  if (!raw) return "—";
  const clean = raw.split("T")[0];
  const parts = clean.split("-");
  if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
  return clean;
}

export async function fetchFullPreviewCompany(identifier: string): Promise<FullCompanyPreview | null> {
  const digits = (identifier || "").replace(/[^0-9]/g, "");
  if (digits.length < 9) return null;

  const primaryParam = digits.length === 9 ? "afm" : "arGemi";
  const fallbackParam = digits.length === 9 ? "arGemi" : "afm";

  for (const param of [primaryParam, fallbackParam]) {
    try {
      const res = await fetch(`${GEMI_API_BASE}/companies?${param}=${digits}`, {
        headers: {
          api_key: GEMI_API_KEY,
          Accept: "application/json",
          "User-Agent": "SGK-Digital-Preview/1.0",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) continue;
      const data = await res.json();
      const co = data?.searchResults?.[0];
      if (!co) continue;

      const companyName = String(co.coNameEl || co.coNamesEn?.[0] || "Εταιρεία Ι.Κ.Ε.")
        .replace(/\s+/g, " ")
        .trim();
      const companyNameEn = String(co.coNamesEn?.[0] || "").replace(/\s+/g, " ").trim();
      const tradeName = String(co.coTitlesEl?.[0] || co.coTitlesEn?.[0] || companyName)
        .replace(/\s+/g, " ")
        .trim();
      const tradeNameEn = String(co.coTitlesEn?.[0] || "").replace(/\s+/g, " ").trim();
      const { first, rest, initials } = splitBrand(tradeName || companyName);

      const isSingleMember =
        /ΜΟΝΟΠΡΟΣΩΠΗ|SINGLE\s+MEMBER|Μ\.?Ι\.?Κ\.?Ε/i.test(companyName + " " + companyNameEn);
      const legalBadge = isSingleMember ? "ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε." : "Ι.Κ.Ε.";
      const legalType = isSingleMember
        ? "Μονοπρόσωπη Ιδιωτική Κεφαλαιουχική Εταιρεία (Μονοπρόσωπη Ι.Κ.Ε.)"
        : "Ιδιωτική Κεφαλαιουχική Εταιρεία (Ι.Κ.Ε.)";

      const street = String(co.street || "").trim();
      const streetNo = String(co.streetNumber || "").trim();
      const zip = String(co.zipCode || "").trim();
      const city = String(co.city || "").trim() || "Ελλάδα";
      const municipality = String(co.municipality?.descr || "").trim();
      const prefecture = String(co.prefecture?.descr || "").trim();

      const shortAddress = street
        ? `${street}${streetNo ? " " + streetNo : ""}, Τ.Κ. ${zip || "—"}, ${city}`
        : `${city}${zip ? ", Τ.Κ. " + zip : ""}`;
      const fullAddress = municipality
        ? `${shortAddress} (Δήμος ${municipality})`
        : shortAddress;

      const gemiNo = String(co.arGemi || digits);
      const cap = Array.isArray(co.capital) && co.capital[0] ? co.capital[0] : null;
      const stk = Array.isArray(co.stocks) && co.stocks[0] ? co.stocks[0] : null;

      const persons: GemiPerson[] = (Array.isArray(co.persons) ? co.persons : []).map((p: any) => ({
        name: String(p.personName || p.businessName || "").replace(/\s+/g, " ").trim(),
        role: String(p.role || "Εταίρος").trim(),
        percentage: String(p.percentage || "").trim(),
        category: String(p.category || "").trim(),
      })).filter((p: GemiPerson) => p.name);

      const activities: GemiActivity[] = (Array.isArray(co.activities) ? co.activities : [])
        .map((a: any) => ({
          code: String(a?.activity?.id || a?.id || "").trim(),
          descr: String(a?.activity?.descr || a?.descr || "").replace(/\s+/g, " ").trim(),
          isMain: String(a?.type || "").includes("Κύρια"),
          dtFrom: String(a?.dtFrom || "").trim(),
        }))
        .filter((a: GemiActivity) => a.code || a.descr);

      activities.sort((a, b) => (a.isMain === b.isMain ? 0 : a.isMain ? -1 : 1));

      const rawPhone = String(co.phone || "").replace(/\s+/g, "").trim();
      const demoDomain = slugifyDomain(tradeNameEn || tradeName || companyName);

      const objectiveSummary = activities.length > 0
        ? activities
            .slice(0, 3)
            .map((a) => a.descr.toLowerCase())
            .join(", ")
        : String(co.objective || "").slice(0, 140);

      const statusDescr = String(co.status?.descr || "Ενεργή").trim();

      return {
        companyName,
        companyNameEn,
        tradeName,
        tradeNameEn,
        brandFirst: first,
        brandRest: rest,
        initials,
        gemiNo,
        euid: `ELGEMI.${gemiNo}`,
        afm: String(co.afm || "").trim(),
        gemiOffice: String(co.gemiOffice?.descr || "Υπηρεσία Γ.Ε.ΜΗ.").trim(),
        legalType,
        legalBadge,
        statusDescr,
        isActive: statusDescr.toLowerCase().includes("ενεργ"),
        incorporationDate: String(co.incorporationDate || "").trim(),
        lastStatusChange: String(co.lastStatusChange || "").trim(),
        city,
        municipality,
        prefecture,
        fullAddress,
        shortAddress,
        phone: rawPhone,
        demoEmail: `info@${demoDomain}`,
        demoDomain,
        capitalTotal: Number(cap?.capitalStock || 0),
        capitalCurrency: String(cap?.currency || "Euro"),
        capitalEcsokefalaiikes: Number(cap?.ecsokefalaiikes || 0),
        capitalEggiitikes: Number(cap?.eggiitikes || 0),
        stockAmount: Number(stk?.amount || 0),
        stockNominal: Number(stk?.nominalPrice || 0),
        stockType: String(stk?.stockType || "Κεφαλαιικές"),
        persons,
        activities,
        objectiveSummary,
        industry: detectIndustry(co),
      };
    } catch {
      continue;
    }
  }
  return null;
}
