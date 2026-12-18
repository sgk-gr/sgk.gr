import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GEMI_API_KEY = process.env.GEMI_API_KEY || "1QV0mFBoWsaprgiphMaBKEANZL0tRCc5";
const GEMI_API_BASE = "https://opendata-api.businessportal.gr/api/opendata/v1";

interface CompanyPreviewData {
  companyName: string;
  tradeName: string;
  gemiNo: string;
  afm: string;
  city: string;
  address: string;
  legalType: string;
  incorporationDate: string;
  isActive: boolean;
  primaryActivity: string;
  industry: IndustryKey;
}

type IndustryKey =
  | "accounting"
  | "translation"
  | "real_estate"
  | "construction"
  | "agriculture"
  | "tourism"
  | "food"
  | "consulting"
  | "tech_it"
  | "services";

const INDUSTRY_THEMES: Record<
  IndustryKey,
  {
    badge: string;
    heroHeadline: string;
    heroSub: string;
    heroImage: string;
    accentBg: string;
    services: { title: string; desc: string }[];
  }
> = {
  construction: {
    badge: "Τεχνική & Κατασκευαστική Εταιρεία",
    heroHeadline: "Σύγχρονες Κατασκευές με Αξιοπιστία & Ακρίβεια",
    heroSub:
      "Ολοκληρωμένες οικοδομικές, τεχνικές και ανακαινιστικές λύσεις με υψηλές προδιαγραφές ποιότητας και συνέπεια στα χρονοδιαγράμματα.",
    heroImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-amber-500",
    services: [
      {
        title: "Νέες Κατασκευές & Κτιριακά Έργα",
        desc: "Μελέτη, επίβλεψη και κατασκευή κατοικιών και επαγγελματικών χώρων με σύγχρονα υλικά.",
      },
      {
        title: "Ανακαινίσεις & Ενεργειακές Αναβαθμίσεις",
        desc: "Λειτουργικός ανασχεδιασμός χώρων με έμφαση στην εξοικονόμηση ενέργειας και τη διαχρονική αισθητική.",
      },
      {
        title: "Τεχνική Υποστήριξη & Επίβλεψη",
        desc: "Υπεύθυνη διαχείριση κάθε φάσης του έργου από την αδειοδότηση έως την τελική παράδοση.",
      },
    ],
  },
  real_estate: {
    badge: "Ακίνητα & Διαχείριση Περιουσίας",
    heroHeadline: "Επενδύσεις & Ακίνητα με Στρατηγική Αξία",
    heroSub:
      "Υπηρεσίες ανάπτυξης, εκμετάλλευσης και διαχείρισης ακινήτων με διαφάνεια και επαγγελματική καθοδήγηση σε κάθε βήμα.",
    heroImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-emerald-500",
    services: [
      {
        title: "Διαχείριση & Αξιοποίηση Ακινήτων",
        desc: "Ολοκληρωμένη διαχείριση χαρτοφυλακίου με στόχο τη μέγιστη απόδοση και ασφάλεια.",
      },
      {
        title: "Αγοραπωλησίες & Εκτιμήσεις",
        desc: "Εμπεριστατωμένη ανάλυση αγοράς και καθοδήγηση για ιδιώτες και επενδυτές.",
      },
      {
        title: "Μισθώσεις & Επαγγελματικοί Χώροι",
        desc: "Στοχευμένη προώθηση και ανεύρεση αξιόπιστων μισθωτών για κάθε τύπο ακινήτου.",
      },
    ],
  },
  tourism: {
    badge: "Τουρισμός & Φιλοξενία",
    heroHeadline: "Αυθεντικές Εμπειρίες Φιλοξενίας & Ταξιδιού",
    heroSub:
      "Προσεγμένες τουριστικές υπηρεσίες, μετακινήσεις και καταλύματα σχεδιασμένα για άνεση, ποιότητα και αξέχαστες στιγμές.",
    heroImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-sky-500",
    services: [
      {
        title: "Υπηρεσίες Φιλοξενίας",
        desc: "Υψηλά πρότυπα άνεσης και φροντίδας για επισκέπτες από την Ελλάδα και το εξωτερικό.",
      },
      {
        title: "Οργανωμένες Εκδρομές & Πακέτα",
        desc: "Εξατομικευμένες προτάσεις ταξιδιού και τοπικών εμπειριών ανάλογα με τις ανάγκες σας.",
      },
      {
        title: "Άμεση Εξυπηρέτηση Κρατήσεων",
        desc: "Γρήγορη και αξιόπιστη επικοινωνία πριν και κατά τη διάρκεια κάθε διαμονής.",
      },
    ],
  },
  food: {
    badge: "Εστίαση & Τρόφιμα",
    heroHeadline: "Ποιότητα, Γεύση & Φροντίδα σε Κάθε Επιλογή",
    heroSub:
      "Επιλεγμένες πρώτες ύλες, καθημερινή φρεσκάδα και αυθεντική εξυπηρέτηση που ξεχωρίζουν από την πρώτη στιγμή.",
    heroImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-orange-500",
    services: [
      {
        title: "Επιλεγμένες Πρώτες Ύλες",
        desc: "Καθημερινός έλεγχος ποιότητας και συνεργασίες με αξιόπιστους προμηθευτές.",
      },
      {
        title: "Καθημερινή Εξυπηρέτηση",
        desc: "Άμεση, φιλική εξυπηρέτηση στο κατάστημα και δυνατότητα παραγγελιών.",
      },
      {
        title: "Σταθερή Ποιότητα & Αξιοπιστία",
        desc: "Αυστηρή τήρηση κανόνων υγιεινής και συνέπεια σε κάθε παραγγελία.",
      },
    ],
  },
  accounting: {
    badge: "Λογιστικές & Φοροτεχνικές Υπηρεσίες",
    heroHeadline: "Ασφάλεια & Καθοδήγηση για την Επιχείρησή σας",
    heroSub:
      "Ολοκληρωμένη λογιστική, φορολογική και μισθοδοτική υποστήριξη με ακρίβεια, υπευθυνότητα και συνεχή ενημέρωση.",
    heroImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-blue-600",
    services: [
      {
        title: "Λογιστική Παρακολούθηση",
        desc: "Τήρηση απλογραφικών και διπλογραφικών βιβλίων και διασύνδεση με myDATA.",
      },
      {
        title: "Φορολογικός Σχεδιασμός",
        desc: "Σωστές αποφάσεις με πλήρη συμμόρφωση στη φορολογική νομοθεσία.",
      },
      {
        title: "Μισθοδοσία & Εργατικά",
        desc: "Ακριβής διαχείριση προσωπικού, ΕΡΓΑΝΗ και ασφαλιστικών υποχρεώσεων.",
      },
    ],
  },
  translation: {
    badge: "Μεταφράσεις & Localization",
    heroHeadline: "Ακριβής Επικοινωνία σε Κάθε Γλώσσα",
    heroSub:
      "Εξειδικευμένες μεταφράσεις και υπηρεσίες τοπικοποίησης περιεχομένου για επιχειρήσεις με διεθνή παρουσία.",
    heroImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-indigo-600",
    services: [
      {
        title: "Επιχειρηματικές Μεταφράσεις",
        desc: "Τεχνικά, νομικά και εμπορικά κείμενα με συνέπεια ορολογίας και επιμέλεια.",
      },
      {
        title: "Software & Web Localization",
        desc: "Πολύγλωσση προσαρμογή ιστοσελίδων και εφαρμογών για κάθε αγορά.",
      },
      {
        title: "Επιμέλεια & Ποιοτικός Έλεγχος",
        desc: "Αυστηρή αναθεώρηση από έμπειρους επαγγελματίες πριν την παράδοση.",
      },
    ],
  },
  agriculture: {
    badge: "Αγροτικός Τομέας & Παραγωγή",
    heroHeadline: "Αυθεντική Ελληνική Παραγωγή με Σεβασμό στη Φύση",
    heroSub:
      "Ποιοτικά προϊόντα ελληνικής γης με σύγχρονες πρακτικές καλλιέργειας, ιχνηλασιμότητα και συνέπεια.",
    heroImage:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-green-600",
    services: [
      {
        title: "Πιστοποιημένη Παραγωγή",
        desc: "Έμφαση στη φυσικότητα, την ποιότητα και την αυστηρή τήρηση προδιαγραφών.",
      },
      {
        title: "Χονδρική & Λιανική Διάθεση",
        desc: "Αξιόπιστη τροφοδοσία συνεργατών και επιχειρήσεων σε όλη την Ελλάδα.",
      },
      {
        title: "Σύγχρονη Αγροτική Διαχείριση",
        desc: "Οργανωμένη παραγωγική διαδικασία με σεβασμό στο περιβάλλον.",
      },
    ],
  },
  consulting: {
    badge: "Συμβουλευτικές Υπηρεσίες Επιχειρήσεων",
    heroHeadline: "Στρατηγική & Ανάπτυξη για Σύγχρονες Επιχειρήσεις",
    heroSub:
      "Στοχευμένη συμβουλευτική υποστήριξη, οργάνωση και επιχειρηματικός σχεδιασμός προσαρμοσμένος στους στόχους σας.",
    heroImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-blue-600",
    services: [
      {
        title: "Επιχειρηματικός Σχεδιασμός",
        desc: "Ανάλυση αγοράς, πλάνα ανάπτυξης και βιώσιμες στρατηγικές αποφάσεις.",
      },
      {
        title: "Οργάνωση & Διαδικασίες",
        desc: "Βελτιστοποίηση λειτουργίας και αποδοτικότερη διαχείριση πόρων.",
      },
      {
        title: "Υποστήριξη Έργων & Συνεργασιών",
        desc: "Διαρκής καθοδήγηση για την επίτευξη μετρήσιμων αποτελεσμάτων.",
      },
    ],
  },
  tech_it: {
    badge: "Τεχνολογία & Ψηφιακές Λύσεις",
    heroHeadline: "Καινοτομία & Αξιόπιστες Ψηφιακές Υπηρεσίες",
    heroSub:
      "Σύγχρονες τεχνολογικές λύσεις σχεδιασμένες για υψηλή απόδοση, ασφάλεια και κλιμακωτή ανάπτυξη.",
    heroImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-indigo-600",
    services: [
      {
        title: "Ψηφιακές Υπηρεσίες & Λύσεις",
        desc: "Εξατομικευμένες εφαρμογές και συστήματα προσαρμοσμένα στις ανάγκες κάθε πελάτη.",
      },
      {
        title: "Αυτοματισμοί & Ενοποιήσεις",
        desc: "Σύγχρονες ροές εργασίας που μειώνουν τον χρόνο και αυξάνουν την παραγωγικότητα.",
      },
      {
        title: "Τεχνική Υποστήριξη",
        desc: "Συνεχής παρακολούθηση και αξιόπιστη υποστήριξη σε κάθε στάδιο λειτουργίας.",
      },
    ],
  },
  services: {
    badge: "Επαγγελματικές Υπηρεσίες & Εμπόριο",
    heroHeadline: "Αξιοπιστία, Ποιότητα & Άμεση Εξυπηρέτηση",
    heroSub:
      "Σύγχρονες επιχειρηματικές λύσεις με επίκεντρο τον πελάτη, τη διαφάνεια και τη συνέπεια σε κάθε συνεργασία.",
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    accentBg: "bg-blue-600",
    services: [
      {
        title: "Εξειδικευμένες Υπηρεσίες",
        desc: "Ολοκληρωμένη κάλυψη αναγκών με υψηλό επίπεδο επαγγελματισμού.",
      },
      {
        title: "Συνέπεια & Διαφάνεια",
        desc: "Ξεκάθαροι όροι συνεργασίας, άμεση ανταπόκριση και προσωπική εξυπηρέτηση.",
      },
      {
        title: "Διαρκής Υποστήριξη",
        desc: "Δίπλα σε κάθε συνεργάτη και πελάτη πριν και μετά την ολοκλήρωση κάθε έργου.",
      },
    ],
  },
};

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

function getInitials(name: string): string {
  const words = (name || "IK")
    .replace(/ΜΟΝΟΠΡΟΣΩΠΗ|ΙΔΙΩΤΙΚΗ|ΚΕΦΑΛΑΙΟΥΧΙΚΗ|ΕΤΑΙΡΕΙΑ|Ι\.?Κ\.?Ε\.?|Μ\.?Ι\.?Κ\.?Ε\.?/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return "ΙΚ";
}

function cleanDisplayName(name: string): string {
  return (name || "")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchCompanyForPreview(identifier: string): Promise<CompanyPreviewData | null> {
  const digits = identifier.replace(/[^0-9]/g, "");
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

      const street = co.street || co.address || co.road || "";
      const streetNo = co.streetNumber || co.streetNo || co.num || "";
      const tk = co.postalCode || co.zipCode || co.tk || "";
      const city = co.city || co.municipality || "Ελλάδα";
      let fullAddress = city;
      if (street) {
        fullAddress = `${street}${streetNo ? " " + streetNo : ""}, ${city}${tk ? " " + tk : ""}`;
      } else if (tk) {
        fullAddress = `${city} ${tk}`;
      }

      const rawActs = Array.isArray(co.activities) ? co.activities : [];
      const primaryAct =
        rawActs.find((a: any) => a?.type === "Κύρια" || a?.isMain)?.activity?.descr ||
        rawActs[0]?.activity?.descr ||
        rawActs[0]?.descr ||
        "Επιχειρηματικές Υπηρεσίες";

      const rawDate = co.incorporationDate || co.dateStart || "";
      const cleanDate = rawDate ? String(rawDate).split("T")[0] : "";

      return {
        companyName: cleanDisplayName(co.coNameEl || co.coNamesEn?.[0] || "Εταιρεία Ι.Κ.Ε."),
        tradeName: cleanDisplayName(
          co.coTitlesEl?.[0] || co.coTitlesEn?.[0] || co.coNameEl || "Εταιρεία Ι.Κ.Ε."
        ),
        gemiNo: String(co.arGemi || digits),
        afm: String(co.afm || ""),
        city: String(city),
        address: fullAddress,
        legalType: String(co.legalType?.descr || co.legalType?.desc || co.legalType || "Ι.Κ.Ε."),
        incorporationDate: cleanDate,
        isActive: typeof co.isActive === "boolean" ? co.isActive : true,
        primaryActivity: String(primaryAct),
        industry: detectIndustry(co),
      };
    } catch {
      continue;
    }
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gemi: string }>;
}): Promise<Metadata> {
  const { gemi } = await params;
  const company = await fetchCompanyForPreview(gemi);
  const title = company
    ? `Προεπισκόπηση Ιστοσελίδας — ${company.companyName} | SGK Digital`
    : "Προεπισκόπηση Ιστοσελίδας Ι.Κ.Ε. | SGK Digital";

  return {
    title,
    description:
      "Ζωντανή προεπισκόπηση εταιρικής ιστοσελίδας Ι.Κ.Ε. με διασύνδεση Γ.Ε.ΜΗ. — 80€ τελική τιμή με ΦΠΑ.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function IkePreviewPage({
  params,
}: {
  params: Promise<{ gemi: string }>;
}) {
  const { gemi } = await params;
  const company = await fetchCompanyForPreview(gemi);

  if (!company) {
    notFound();
  }

  const theme = INDUSTRY_THEMES[company.industry];
  const initials = getInitials(company.tradeName);
  const activateMail = `mailto:info@sgk.gr?subject=${encodeURIComponent(
    `Ενεργοποίηση Ιστοσελίδας Γ.Ε.ΜΗ. — ${company.companyName} (${company.gemiNo})`
  )}&body=${encodeURIComponent(
    `Καλησπέρα σας,\n\nΕίδα το προσχέδιο για την ${company.companyName} (Αρ. Γ.Ε.ΜΗ.: ${company.gemiNo}) και θέλω να προχωρήσουμε στην ενεργοποίηση (80€ τελική με ΦΠΑ).\n`
  )}`;

  const formattedDate = company.incorporationDate
    ? company.incorporationDate.split("-").reverse().join("/")
    : "—";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sticky SGK Preview Conversion Bar */}
      <div className="sticky top-0 z-50 bg-[#0f172a] text-white border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1 bg-[#4ade80] text-slate-950 font-black text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shrink-0">
              <Sparkles className="w-3 h-3" />
              Live Demo
            </span>
            <p className="text-xs sm:text-sm text-slate-200 truncate">
              Προσχέδιο για <strong className="text-white">{company.companyName}</strong>
              <span className="hidden md:inline text-slate-400">
                {" "}
                • Στοιχεία από Γ.Ε.ΜΗ. ({company.gemiNo})
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:2111140013"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition"
            >
              <Phone className="w-3.5 h-3.5" />
              211 114 0013
            </a>
            <a
              href={activateMail}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 text-xs sm:text-sm font-black transition shadow-sm"
            >
              Ενεργοποίηση (80€ με ΦΠΑ)
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Simulated Client Website Navbar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-slate-950 text-white font-black text-base flex items-center justify-center shrink-0 shadow-sm">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-sm sm:text-base text-slate-950 truncate leading-tight">
                {company.tradeName}
              </div>
              <div className="text-[11px] text-slate-500 truncate">{company.legalType}</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <a href="#services" className="hover:text-slate-950 transition">
              Υπηρεσίες
            </a>
            <a href="#about" className="hover:text-slate-950 transition">
              Η Εταιρεία
            </a>
            <a href="#gemi" className="hover:text-slate-950 transition">
              Δημοσιότητα Γ.Ε.ΜΗ.
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full bg-slate-950 text-white hover:bg-slate-800 transition"
            >
              Επικοινωνία
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src={theme.heroImage}
          alt={company.companyName}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-bold uppercase tracking-wider text-slate-100 mb-6">
              <span className={`w-2 h-2 rounded-full ${theme.accentBg}`} />
              {theme.badge} • {company.city}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] mb-5">
              {theme.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
              {theme.heroSub}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-sm hover:bg-slate-100 transition shadow-sm"
              >
                Δείτε τις Υπηρεσίες
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#gemi"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition"
              >
                <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
                Στοιχεία Γ.Ε.ΜΗ.
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#3b5bdb]">
            Τι προσφέρουμε
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-2">
            Υπηρεσίες προσαρμοσμένες στη δραστηριότητα σας
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Κύρια δραστηριότητα Γ.Ε.ΜΗ.:{" "}
            <strong className="text-slate-900">{company.primaryActivity}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {theme.services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 font-black flex items-center justify-center mb-4">
                0{idx + 1}
              </div>
              <h3 className="text-lg font-extrabold text-slate-950 mb-2">{srv.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#3b5bdb]">
              Η Εταιρεία
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-2 mb-4">
              {company.companyName}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Με έδρα στην περιοχή <strong>{company.city}</strong>, η{" "}
              <strong>{company.tradeName}</strong> προσφέρει αξιόπιστες και σύγχρονες υπηρεσίες,
              επενδύοντας στη διαφάνεια, την άμεση ανταπόκριση και τις μακροχρόνιες συνεργασίες.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Πλήρης συμμόρφωση με τον Ν.4072/2012 &amp; αυτόματη δημοσιότητα Γ.Ε.ΜΗ.
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Υψηλή ταχύτητα φόρτωσης &amp; mobile-first σχεδίαση σε κάθε συσκευή.
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Εταιρικό email &amp; επίσημο domain .gr (ενεργοποιείται με την επιβεβαίωση).
              </li>
            </ul>
          </div>

          {/* Live GEMI Compliance Card */}
          <div
            id="gemi"
            className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#3b5bdb]" />
                <h3 className="text-base font-extrabold text-slate-950">
                  Στοιχεία Δημοσιότητας Γ.Ε.ΜΗ.
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                {company.isActive ? "Ενεργή" : "Μη Ενεργή"}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-slate-500">Επωνυμία</dt>
                <dd className="font-bold text-slate-900 mt-0.5">{company.companyName}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Αριθμός Γ.Ε.ΜΗ.</dt>
                <dd className="font-mono font-bold text-slate-900 mt-0.5">{company.gemiNo}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Α.Φ.Μ.</dt>
                <dd className="font-mono font-bold text-slate-900 mt-0.5">
                  {company.afm || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Νομική Μορφή</dt>
                <dd className="font-semibold text-slate-900 mt-0.5">{company.legalType}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Ημερομηνία Σύστασης</dt>
                <dd className="font-semibold text-slate-900 mt-0.5">{formattedDate}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-slate-500">Έδρα</dt>
                <dd className="font-semibold text-slate-900 mt-0.5 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  {company.address}
                </dd>
              </div>
            </dl>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
              <FileText className="w-4 h-4 text-[#3b5bdb] shrink-0" />
              Αυτόματη 24/7 διασύνδεση με το Μητρώο του Γ.Ε.ΜΗ. (Άρθρο 47 Ν.4072/2012).
            </div>
          </div>
        </div>
      </section>

      {/* Simulated Contact Footer */}
      <footer id="contact" className="bg-slate-950 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-white font-extrabold text-lg">{company.tradeName}</div>
            <div className="text-xs text-slate-400 mt-1 flex flex-wrap gap-x-4 gap-y-1">
              <span>{company.address}</span>
              <span>Α.Φ.Μ.: {company.afm || "—"}</span>
              <span>Γ.Ε.ΜΗ.: {company.gemiNo}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <Mail className="w-3.5 h-3.5 text-[#4ade80]" />
              info@to-domain-sas.gr
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <Globe className="w-3.5 h-3.5 text-[#4ade80]" />
              to-domain-sas.gr
            </span>
          </div>
        </div>

        {/* Bottom SGK Activation CTA Banner */}
        <div className="bg-[#3b5bdb] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="font-black text-base sm:text-lg">
                Σας αρέσει αυτό το προσχέδιο για την {company.tradeName};
              </div>
              <div className="text-xs sm:text-sm text-blue-100 mt-0.5">
                Το ενεργοποιούμε στο δικό σας .gr domain σε 24 ώρες — 80€ τελική τιμή με ΦΠΑ
                (περιλαμβάνει domain, hosting 1 έτους, logo, εταιρικό email &amp; Γ.Ε.ΜΗ. API).
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <a
                href={activateMail}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-black text-sm transition"
              >
                Θέλω Ενεργοποίηση (80€)
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/kataskevi-istoselidas-ike"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition"
              >
                Περισσότερα
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
