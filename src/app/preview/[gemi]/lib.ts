export type IndustryKey =
  | "construction"
  | "real_estate"
  | "tourism"
  | "yachting"
  | "food"
  | "wholesale"
  | "retail"
  | "health"
  | "beauty"
  | "fitness"
  | "education"
  | "accounting"
  | "legal"
  | "finance_insurance"
  | "energy"
  | "engineering"
  | "logistics"
  | "automotive"
  | "cleaning"
  | "security"
  | "telecom"
  | "manufacturing"
  | "marketing_media"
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
  routeGemi: string;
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
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονες Οικιστικές & Εμπορικές Κατασκευές",
        sub: "Ολοκληρωμένες κατασκευαστικές εργασίες υψηλών προδιαγραφών, σύγχρονη αρχιτεκτονική αισθητική και άρτιος τεχνικός σχεδιασμός κτιρίων.",
      },
      {
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
        headline: "Ανακαινίσεις & Ενεργειακές Αναβαθμίσεις",
        sub: "Λειτουργικός ανασχεδιασμός χώρων με ποιοτικά υλικά, συνέπεια στα χρονοδιαγράμματα και υπεύθυνη τεχνική επίβλεψη.",
      },
      {
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνική Αρτιότητα σε Κάθε Φάση Έργου",
        sub: "Από την αρχική μελέτη και αδειοδότηση έως την τελική παράδοση με απόλυτη διαφάνεια και ασφάλεια.",
      },
    ],
  },
  engineering: {
    accentHex: "#0f766e",
    accentHoverHex: "#115e59",
    accentSoftBg: "#f0fdfa",
    accentSoftBorder: "#99f6e4",
    accentSoftText: "#0f766e",
    heroGradHex: "#134e4a",
    subtitleTag: "ΜΕΛΕΤΕΣ & ΜΗΧΑΝΙΚΟΙ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
        headline: "Αρχιτεκτονικές & Μηχανολογικές Μελέτες",
        sub: "Επιστημονική ακρίβεια, τεχνική αρτιότητα και βιώσιμες λύσεις για ιδιωτικά και επαγγελματικά έργα.",
      },
      {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Επίβλεψη Έργων & Αδειοδοτήσεις",
        sub: "Πλήρης διαχείριση φακέλων, οικοδομικών αδειών και ενεργειακών πιστοποιήσεων με συνέπεια.",
      },
      {
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνικός Σύμβουλος Εμπιστοσύνης",
        sub: "Δίπλα σας από τη σύλληψη της ιδέας έως την ολοκλήρωση της κατασκευής.",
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
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
        headline: "Επενδύσεις & Διαχείριση Ακινήτων",
        sub: "Ολοκληρωμένες λύσεις αγοράς, πώλησης και αξιοποίησης οικιστικών και επαγγελματικών ακινήτων με στρατηγική αξία.",
      },
      {
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
        headline: "Επιλεγμένα Ακίνητα Υψηλών Προδιαγραφών",
        sub: "Αξιόπιστη εκπροσώπηση και πλήρης διαφάνεια για ιδιώτες, επενδυτές και επιχειρήσεις.",
      },
      {
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιοποίηση Περιουσίας με Σιγουριά",
        sub: "Συνεχής παρακολούθηση της αγοράς ακινήτων και εξατομικευμένη καθοδήγηση σε κάθε συναλλαγή.",
      },
    ],
  },
  wholesale: {
    accentHex: "#1d4ed8",
    accentHoverHex: "#1e40af",
    accentSoftBg: "#eff6ff",
    accentSoftBorder: "#bfdbfe",
    accentSoftText: "#1d4ed8",
    heroGradHex: "#172554",
    subtitleTag: "ΧΟΝΔΡΙΚΟ ΕΜΠΟΡΙΟ & ΔΙΑΝΟΜΕΣ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιόπιστες Προμήθειες & Χονδρικό Εμπόριο",
        sub: "Άμεση διαθεσιμότητα, ανταγωνιστικές τιμές και οργανωμένη τροφοδοσία για επιχειρήσεις και συνεργάτες σε όλη την Ελλάδα.",
      },
      {
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1800&q=85",
        headline: "Εισαγωγές & Δίκτυο Διανομής B2B",
        sub: "Συνεργασίες με κορυφαίους οίκους και σταθερή συνέπεια στους χρόνους παράδοσης.",
      },
      {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Επαγγελματικές Λύσεις για Κάθε Επιχείρηση",
        sub: "Εξατομικευμένη εξυπηρέτηση, διαφάνεια και σταθερή ποιότητα σε κάθε παραγγελία.",
      },
    ],
  },
  retail: {
    accentHex: "#be123c",
    accentHoverHex: "#9f1239",
    accentSoftBg: "#fff1f2",
    accentSoftBorder: "#fecdd3",
    accentSoftText: "#be123c",
    heroGradHex: "#4c0519",
    subtitleTag: "ΛΙΑΝΙΚΟ ΕΜΠΟΡΙΟ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85",
        headline: "Επιλεγμένα Προϊόντα & Σύγχρονο Εμπόριο",
        sub: "Υψηλή ποιότητα, προσεγμένες συλλογές και εξυπηρέτηση που ξεχωρίζει σε κάθε αγορά.",
      },
      {
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1800&q=85",
        headline: "Άμεση Εξυπηρέτηση & Εμπειρία Αγοράς",
        sub: "Ανακαλύψτε επιλογές σχεδιασμένες για τις καθημερινές και ξεχωριστές ανάγκες σας.",
      },
      {
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιοπιστία & Ταχύτητα Παράδοσης",
        sub: "Δίπλα σε κάθε πελάτη με συνέπεια, ασφάλεια και προσωπική φροντίδα.",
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
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυθεντικές Εμπειρίες Φιλοξενίας & Ταξιδιού",
        sub: "Προσεγμένες τουριστικές υπηρεσίες, μετακινήσεις και διαμονή σχεδιασμένα για άνεση και αξέχαστες στιγμές.",
      },
      {
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=85",
        headline: "Εκδρομές & Προσωποποιημένα Πακέτα",
        sub: "Ανακαλύψτε μοναδικούς προορισμούς στην Ελλάδα και το εξωτερικό με άψογη οργάνωση και ασφάλεια.",
      },
      {
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85",
        headline: "Άμεση Εξυπηρέτηση σε Κάθε Βήμα",
        sub: "Δίπλα σας από την κράτηση έως την επιστροφή με συνέπεια, χαμόγελο και επαγγελματισμό.",
      },
    ],
  },
  yachting: {
    accentHex: "#0369a1",
    accentHoverHex: "#075985",
    accentSoftBg: "#f0f9ff",
    accentSoftBorder: "#7dd3fc",
    accentSoftText: "#0369a1",
    heroGradHex: "#082f49",
    subtitleTag: "ΝΑΥΤΙΛΙΑ & YACHTING",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1800&q=85",
        headline: "Εκδρομές & Ναυλώσεις Σκαφών στην Ελλάδα",
        sub: "Απολαύστε μοναδικές θαλάσσιες διαδρομές με ασφάλεια, άνεση και έμπειρη υποστήριξη.",
      },
      {
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
        headline: "Ανεπανάληπτες Εμπειρίες στο Αιγαίο & Ιόνιο",
        sub: "Εξατομικευμένα δρομολόγια και υψηλές προδιαγραφές εξυπηρέτησης εν πλω.",
      },
      {
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=85",
        headline: "Συνέπεια & Ασφάλεια στη Θάλασσα",
        sub: "Άρτια συντηρημένα σκάφη και προσωπική φροντίδα σε κάθε ναύλωση.",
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
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85",
        headline: "Ποιότητα, Γεύση & Φροντίδα Κάθε Μέρα",
        sub: "Επιλεγμένες πρώτες ύλες, καθημερινή φρεσκάδα και εξυπηρέτηση που ξεχωρίζει σε κάθε παραγγελία.",
      },
      {
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυθεντικές Συνταγές & Άριστες Πρώτες Ύλες",
        sub: "Σταθερή ποιότητα, σεβασμός στην παράδοση και αυστηρή τήρηση κανόνων υγιεινής.",
      },
      {
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85",
        headline: "Φιλόξενος Χώρος & Άμεση Εξυπηρέτηση",
        sub: "Δίπλα σας καθημερινά για να προσφέρουμε γευστικές επιλογές με αξιοπιστία και συνέπεια.",
      },
    ],
  },
  health: {
    accentHex: "#0891b2",
    accentHoverHex: "#0e7490",
    accentSoftBg: "#ecfeff",
    accentSoftBorder: "#a5f3fc",
    accentSoftText: "#0e7490",
    heroGradHex: "#164e63",
    subtitleTag: "ΥΓΕΙΑ & ΙΑΤΡΙΚΕΣ ΥΠΗΡΕΣΙΕΣ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονη Φροντίδα Υγείας με Ανθρώπινο Πρόσωπο",
        sub: "Υψηλού επιπέδου ιατρικές υπηρεσίες, επιστημονική εγκυρότητα και εξατομικευμένη προσέγγιση για κάθε ασθενή.",
      },
      {
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιοπιστία, Ασφάλεια & Επιστημονική Αρτιότητα",
        sub: "Σύγχρονος εξοπλισμός και διαρκής ενημέρωση στις πλέον εξελιγμένες πρακτικές.",
      },
      {
        image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1800&q=85",
        headline: "Πρόληψη & Ολοκληρωμένη Υποστήριξη",
        sub: "Με σεβασμό, διακριτικότητα και προτεραιότητα την υγεία και ευεξία σας.",
      },
    ],
  },
  beauty: {
    accentHex: "#db2777",
    accentHoverHex: "#be185d",
    accentSoftBg: "#fdf2f8",
    accentSoftBorder: "#fbcfe8",
    accentSoftText: "#be185d",
    heroGradHex: "#500724",
    subtitleTag: "ΟΜΟΡΦΙΑ & ΕΥΕΞΙΑ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85",
        headline: "Υψηλή Αισθητική & Προσωπική Φροντίδα",
        sub: "Σύγχρονες υπηρεσίες ομορφιάς, περιποίησης και ευεξίας σε έναν κομψό και χαλαρωτικό χώρο.",
      },
      {
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1800&q=85",
        headline: "Εξειδικευμένες Τεχνικές & Επώνυμα Προϊόντα",
        sub: "Αναδείξτε τον καλύτερό σας εαυτό με εξατομικευμένες προτάσεις περιποίησης.",
      },
      {
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85",
        headline: "Χαλάρωση & Ανανέωση Κάθε Στιγμή",
        sub: "Εξαιρετική φιλοξενία και φροντίδα με προσοχή σε κάθε λεπτομέρεια.",
      },
    ],
  },
  fitness: {
    accentHex: "#dc2626",
    accentHoverHex: "#b91c1c",
    accentSoftBg: "#fef2f2",
    accentSoftBorder: "#fecaca",
    accentSoftText: "#b91c1c",
    heroGradHex: "#450a0a",
    subtitleTag: "ΑΘΛΗΤΙΣΜΟΣ & FITNESS",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=85",
        headline: "Ενέργεια, Άσκηση & Μετρήσιμη Πρόοδος",
        sub: "Σύγχρονοι χώροι άθλησης και εξατομικευμένα προγράμματα σχεδιασμένα για κάθε επίπεδο.",
      },
      {
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=85",
        headline: "Προπόνηση με Ασφάλεια & Καθοδήγηση",
        sub: "Έμπειροι προπονητές δίπλα σας για να πετύχετε τους στόχους σας με συνέπεια.",
      },
      {
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1800&q=85",
        headline: "Υγιεινός Τρόπος Ζωής & Ευεξία",
        sub: "Δυναμική κοινότητα και άρτιος εξοπλισμός για κορυφαίες επιδόσεις.",
      },
    ],
  },
  education: {
    accentHex: "#7c3aed",
    accentHoverHex: "#6d28d9",
    accentSoftBg: "#f5f3ff",
    accentSoftBorder: "#ddd6fe",
    accentSoftText: "#6d28d9",
    heroGradHex: "#2e1065",
    subtitleTag: "ΕΚΠΑΙΔΕΥΣΗ & ΚΑΤΑΡΤΙΣΗ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονη Εκπαίδευση & Δια Βίου Μάθηση",
        sub: "Ποιοτικά προγράμματα σπουδών, κατάρτισης και σεμιναρίων προσαρμοσμένα στις απαιτήσεις της αγοράς.",
      },
      {
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85",
        headline: "Πρακτική Γνώση & Εξειδικευμένοι Εισηγητές",
        sub: "Δίπλα σε κάθε μαθητή και επαγγελματία με σύγχρονα εργαλεία διδασκαλίας.",
      },
      {
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85",
        headline: "Επένδυση στο Μέλλον & την Καριέρα σας",
        sub: "Μεθοδική προσέγγιση, πιστοποιημένη γνώση και πραγματικά αποτελέσματα.",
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
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=85",
        headline: "Ασφάλεια & Φορολογική Καθοδήγηση",
        sub: "Ολοκληρωμένη λογιστική, φοροτεχνική και μισθοδοτική υποστήριξη με ακρίβεια και διαρκή ενημέρωση.",
      },
      {
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85",
        headline: "Φορολογικός Σχεδιασμός & myDATA",
        sub: "Στρατηγική διαχείριση οικονομικών στοιχείων για επιχειρήσεις, Ι.Κ.Ε. και ελεύθερους επαγγελματίες.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
        headline: "Συνέπεια & Προσωπική Συμβουλευτική",
        sub: "Ξεκάθαρες λύσεις και άμεση υποστήριξη σε κάθε λογιστική και εργατική υποχρέωση.",
      },
    ],
  },
  legal: {
    accentHex: "#334155",
    accentHoverHex: "#1e293b",
    accentSoftBg: "#f8fafc",
    accentSoftBorder: "#cbd5e1",
    accentSoftText: "#334155",
    heroGradHex: "#0f172a",
    subtitleTag: "ΝΟΜΙΚΕΣ ΥΠΗΡΕΣΙΕΣ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1800&q=85",
        headline: "Νομική Προστασία & Εξειδικευμένη Εκπροσώπηση",
        sub: "Εμπεριστατωμένη νομική συμβουλευτική και διαχείριση υποθέσεων με εχεμύθεια, ακρίβεια και αξιοπιστία.",
      },
      {
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=85",
        headline: "Εταιρικό Δίκαιο & Συμβάσεις",
        sub: "Υπεύθυνη υποστήριξη επιχειρήσεων και ιδιωτών σε κάθε νομική πρόκληση.",
      },
      {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Στρατηγική Σκέψη & Ασφάλεια",
        sub: "Προληπτικός έλεγχος και αποτελεσματική επίλυση διαφορών με απόλυτη διαφάνεια.",
      },
    ],
  },
  finance_insurance: {
    accentHex: "#0d9488",
    accentHoverHex: "#0f766e",
    accentSoftBg: "#f0fdfa",
    accentSoftBorder: "#99f6e4",
    accentSoftText: "#0f766e",
    heroGradHex: "#134e4a",
    subtitleTag: "ΑΣΦΑΛΕΙΕΣ & ΟΙΚΟΝΟΜΙΚΕΣ ΛΥΣΕΙΣ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=85",
        headline: "Προστασία, Ασφάλεια & Οικονομικός Σχεδιασμός",
        sub: "Αξιόπιστες ασφαλιστικές και χρηματοοικονομικές λύσεις προσαρμοσμένες στις ανάγκες ιδιωτών και επιχειρήσεων.",
      },
      {
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=85",
        headline: "Δίπλα σας σε Κάθε Σημαντική Απόφαση",
        sub: "Συνεχής παρακολούθηση συμβολαίων, διαφάνεια και άμεση εξυπηρέτηση.",
      },
      {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Σιγουριά για το Σήμερα & το Αύριο",
        sub: "Στρατηγικές καλύψεις με σεβασμό στον προϋπολογισμό και τους στόχους σας.",
      },
    ],
  },
  energy: {
    accentHex: "#16a34a",
    accentHoverHex: "#15803d",
    accentSoftBg: "#f0fdf4",
    accentSoftBorder: "#bbf7d0",
    accentSoftText: "#15803d",
    heroGradHex: "#14532d",
    subtitleTag: "ΕΝΕΡΓΕΙΑ & ΦΩΤΟΒΟΛΤΑΪΚΑ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=85",
        headline: "Καθαρή Ενέργεια & Βιώσιμες Επενδύσεις",
        sub: "Σύγχρονες λύσεις φωτοβολταϊκών, εξοικονόμησης ενέργειας και ανανεώσιμων πηγών με υψηλή απόδοση.",
      },
      {
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1800&q=85",
        headline: "Ενεργειακή Αυτονομία & Οικονομία",
        sub: "Αξιόπιστος σχεδιασμός, εγκατάσταση και τεχνική υποστήριξη για επιχειρήσεις και κατοικίες.",
      },
      {
        image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνολογία για το Αύριο",
        sub: "Μείωση ενεργειακού αποτυπώματος με εγγυημένη ποιότητα εξοπλισμού.",
      },
    ],
  },
  logistics: {
    accentHex: "#0284c7",
    accentHoverHex: "#0369a1",
    accentSoftBg: "#f0f9ff",
    accentSoftBorder: "#bae6fd",
    accentSoftText: "#0369a1",
    heroGradHex: "#0c4a6e",
    subtitleTag: "ΜΕΤΑΦΟΡΕΣ & LOGISTICS",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85",
        headline: "Ασφαλείς Μεταφορές & Έγκαιρες Παραδόσεις",
        sub: "Αξιόπιστες λύσεις οδικών μεταφορών, αποθήκευσης και διανομών με απόλυτη συνέπεια στα χρονοδιαγράμματα.",
      },
      {
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονος Στόλος & Πλήρης Κάλυψη",
        sub: "Εξυπηρέτηση εμπορευματικών αναγκών σε όλη την Ελλάδα και το εξωτερικό.",
      },
      {
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1800&q=85",
        headline: "Οργανωμένη Εφοδιαστική Αλυσίδα",
        sub: "Σταθερή συνεργασία και διαφανής παρακολούθηση σε κάθε αποστολή.",
      },
    ],
  },
  automotive: {
    accentHex: "#dc2626",
    accentHoverHex: "#b91c1c",
    accentSoftBg: "#fef2f2",
    accentSoftBorder: "#fecaca",
    accentSoftText: "#b91c1c",
    heroGradHex: "#450a0a",
    subtitleTag: "ΑΥΤΟΚΙΝΗΤΟ & SERVICE",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=85",
        headline: "Εξειδικευμένες Υπηρεσίες Αυτοκινήτου",
        sub: "Άρτια τεχνική υποστήριξη, εμπορία και φροντίδα οχημάτων με γνώση, αξιοπιστία και σύγχρονο εξοπλισμό.",
      },
      {
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1800&q=85",
        headline: "Ασφάλεια & Ποιότητα στον Δρόμο",
        sub: "Διαφανής διάγνωση, αυθεντικά ανταλλακτικά και άμεση εξυπηρέτηση.",
      },
      {
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85",
        headline: "Συνέπεια & Εμπιστοσύνη σε Κάθε Χιλιόμετρο",
        sub: "Επαγγελματική φροντίδα προσαρμοσμένη σε κάθε τύπο οχήματος.",
      },
    ],
  },
  cleaning: {
    accentHex: "#0891b2",
    accentHoverHex: "#0e7490",
    accentSoftBg: "#ecfeff",
    accentSoftBorder: "#a5f3fc",
    accentSoftText: "#0e7490",
    heroGradHex: "#164e63",
    subtitleTag: "ΚΑΘΑΡΙΣΜΟΣ & FACILITY",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=85",
        headline: "Επαγγελματικοί Καθαρισμοί & Υγιεινή Χώρων",
        sub: "Σύγχρονες υπηρεσίες καθαρισμού και συντήρησης για επαγγελματικούς χώρους, γραφεία και κατοικίες.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
        headline: "Πιστοποιημένα Υλικά & Άριστο Αποτέλεσμα",
        sub: "Έμπειρο προσωπικό, ευελιξία ωραρίων και απόλυτη συνέπεια σε κάθε επίσκεψη.",
      },
      {
        image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1800&q=85",
        headline: "Καθαρό Περιβάλλον για Κάθε Επιχείρηση",
        sub: "Υψηλά πρότυπα υγιεινής και εξατομικευμένα πακέτα συντήρησης.",
      },
    ],
  },
  security: {
    accentHex: "#1e293b",
    accentHoverHex: "#0f172a",
    accentSoftBg: "#f8fafc",
    accentSoftBorder: "#cbd5e1",
    accentSoftText: "#1e293b",
    heroGradHex: "#020617",
    subtitleTag: "ΑΣΦΑΛΕΙΑ & ΦΥΛΑΞΗ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1800&q=85",
        headline: "Ολοκληρωμένη Ασφάλεια & Προστασία 24/7",
        sub: "Σύγχρονα συστήματα ασφαλείας, επιτήρησης και υπηρεσίες φύλαξης για επιχειρήσεις και κατοικίες.",
      },
      {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Άμεση Ανταπόκριση & Αξιοπιστία",
        sub: "Εκπαιδευμένο προσωπικό και τεχνολογία αιχμής για μέγιστη σιγουριά.",
      },
      {
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1800&q=85",
        headline: "Έλεγχος & Πρόληψη σε Κάθε Επίπεδο",
        sub: "Μελέτη χώρου και εξατομικευμένες λύσεις προστασίας περιουσίας.",
      },
    ],
  },
  telecom: {
    accentHex: "#2563eb",
    accentHoverHex: "#1d4ed8",
    accentSoftBg: "#eff6ff",
    accentSoftBorder: "#bfdbfe",
    accentSoftText: "#1d4ed8",
    heroGradHex: "#172554",
    subtitleTag: "ΤΗΛΕΠΙΚΟΙΝΩΝΙΕΣ & ΔΙΚΤΥΑ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85",
        headline: "Υποδομές Δικτύων & Τηλεπικοινωνιών",
        sub: "Εγκατάσταση, συντήρηση και αναβάθμιση δικτύων οπτικών ινών και τηλεπικοινωνιακού εξοπλισμού.",
      },
      {
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=85",
        headline: "Υψηλές Ταχύτητες & Σταθερή Συνδεσιμότητα",
        sub: "Τεχνική αρτιότητα και συνέπεια σε ιδιωτικά και εταιρικά έργα υποδομής.",
      },
      {
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονες Τεχνολογίες Επικοινωνίας",
        sub: "Αξιόπιστη υποστήριξη και άμεση επίλυση σε κάθε τεχνική ανάγκη.",
      },
    ],
  },
  manufacturing: {
    accentHex: "#ea580c",
    accentHoverHex: "#c2410c",
    accentSoftBg: "#fff7ed",
    accentSoftBorder: "#fed7aa",
    accentSoftText: "#c2410c",
    heroGradHex: "#431407",
    subtitleTag: "ΠΑΡΑΓΩΓΗ & ΒΙΟΜΗΧΑΝΙΑ",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85",
        headline: "Σύγχρονη Παραγωγή & Βιομηχανική Ποιότητα",
        sub: "Υψηλά πρότυπα κατασκευής, ποιοτικού ελέγχου και τεχνολογικής ακρίβειας σε κάθε μονάδα.",
      },
      {
        image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1800&q=85",
        headline: "Εξοπλισμός Αιχμής & Αξιοπιστία",
        sub: "Σταθερή παραγωγική ικανότητα και τροφοδοσία συνεργατών με συνέπεια.",
      },
      {
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85",
        headline: "Καινοτομία & Συνεχής Βελτίωση",
        sub: "Δέσμευση στην ασφάλεια, την αντοχή και την άρτια τεχνική υποστήριξη.",
      },
    ],
  },
  marketing_media: {
    accentHex: "#7c3aed",
    accentHoverHex: "#6d28d9",
    accentSoftBg: "#f5f3ff",
    accentSoftBorder: "#ddd6fe",
    accentSoftText: "#6d28d9",
    heroGradHex: "#2e1065",
    subtitleTag: "MARKETING & MEDIA",
    slides: [
      {
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85",
        headline: "Δημιουργική Στρατηγική & Ψηφιακή Προβολή",
        sub: "Παραγωγή περιεχομένου, επικοινωνία και καμπάνιες που ξεχωρίζουν και φέρνουν μετρήσιμη ανάπτυξη.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85",
        headline: "Παραγωγή Βίντεο & Οπτική Ταυτότητα",
        sub: "Επαγγελματική αφήγηση εικόνας που ενισχύει τη δύναμη του brand σας.",
      },
      {
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85",
        headline: "Αποτελεσματική Σύνδεση με το Κοινό σας",
        sub: "Σύγχρονη αισθητική και στοχευμένες δράσεις για κάθε επιχείρηση.",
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
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85",
        headline: "Ακριβής Επικοινωνία σε Κάθε Γλώσσα",
        sub: "Επαγγελματικές μεταφράσεις, επιμέλεια και localization για επιχειρήσεις με διεθνή παρουσία.",
      },
      {
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85",
        headline: "Τεχνική & Εμπορική Ορολογία με Ακρίβεια",
        sub: "Συνεπής απόδοση κειμένων, ιστοσελίδων και λογισμικού προσαρμοσμένη σε κάθε αγορά.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85",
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
        image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυθεντική Ελληνική Παραγωγή",
        sub: "Ποιοτικά προϊόντα ελληνικής γης με σύγχρονες πρακτικές, ιχνηλασιμότητα και σεβασμό στη φύση.",
      },
      {
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1800&q=85",
        headline: "Ποιότητα & Φρεσκάδα από τον Παραγωγό",
        sub: "Αξιόπιστη διάθεση σε συνεργάτες και καταναλωτές σε όλη την Ελλάδα.",
      },
      {
        image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1800&q=85",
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
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85",
        headline: "Στρατηγική & Ανάπτυξη Επιχειρήσεων",
        sub: "Στοχευμένη συμβουλευτική υποστήριξη, οργάνωση και επιχειρηματικός σχεδιασμός με μετρήσιμα αποτελέσματα.",
      },
      {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Οργάνωση & Βιώσιμη Κερδοφορία",
        sub: "Δίπλα σε σύγχρονες εταιρείες με πρακτικές λύσεις και στρατηγική ματιά.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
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
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85",
        headline: "Καινοτομία & Ψηφιακές Λύσεις",
        sub: "Σύγχρονες τεχνολογικές υπηρεσίες σχεδιασμένες για υψηλή ταχύτητα, ασφάλεια και κλιμακωτή ανάπτυξη.",
      },
      {
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=85",
        headline: "Αυτοματισμοί & Σύγχρονα Συστήματα",
        sub: "Αποδοτικές ροές εργασίας και αξιόπιστη υποστήριξη για κάθε επιχείρηση.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85",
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
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
        headline: "Αξιοπιστία, Ποιότητα & Σύγχρονη Παρουσία",
        sub: "Ολοκληρωμένες επιχειρηματικές υπηρεσίες υψηλών προδιαγραφών με συνέπεια, διαφάνεια και επαγγελματισμό.",
      },
      {
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
        headline: "Εξατομικευμένες Λύσεις για Κάθε Ανάγκη",
        sub: "Άμεση ανταπόκριση και ουσιαστική υποστήριξη για ιδιώτες και εταιρικούς συνεργάτες.",
      },
      {
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85",
        headline: "Χτίζουμε Σχέσεις Εμπιστοσύνης",
        sub: "Με προσήλωση στη λεπτομέρεια και σταθερό προσανατολισμό στο αποτέλεσμα.",
      },
    ],
  },
};

const GEMI_API_KEY = process.env.GEMI_API_KEY || "1QV0mFBoWsaprgiphMaBKEANZL0tRCc5";
const GEMI_API_BASE = "https://opendata-api.businessportal.gr/api/opendata/v1";

function matchIndustryByKad(kad: string): IndustryKey | null {
  if (!kad) return null;
  if (kad.startsWith("6920")) return "accounting";
  if (kad.startsWith("6910")) return "legal";
  if (kad.startsWith("7430")) return "translation";
  if (kad.startsWith("68")) return "real_estate";
  if (kad.startsWith("7734") || kad.startsWith("5010") || kad.startsWith("5030")) return "yachting";
  if (kad.startsWith("7711") || kad.startsWith("7712") || kad.startsWith("45") || kad.startsWith("9531")) return "automotive";
  if (kad.startsWith("95")) return "automotive";
  if (kad.startsWith("55") || kad.startsWith("79")) return "tourism";
  if (kad.startsWith("56") || kad.startsWith("10") || kad.startsWith("11") || kad.startsWith("4711") || kad.startsWith("472")) return "food";
  if (kad.startsWith("41") || kad.startsWith("42") || kad.startsWith("43")) return "construction";
  if (kad.startsWith("71")) return "engineering";
  if (kad.startsWith("35")) return "energy";
  if (kad.startsWith("49") || kad.startsWith("52") || kad.startsWith("53")) return "logistics";
  if (kad.startsWith("86") || kad.startsWith("87") || kad.startsWith("88") || kad.startsWith("75")) return "health";
  if (kad.startsWith("9602") || kad.startsWith("9604")) return "beauty";
  if (kad.startsWith("93")) return "fitness";
  if (kad.startsWith("85")) return "education";
  if (kad.startsWith("66") || kad.startsWith("64") || kad.startsWith("65")) return "finance_insurance";
  if (kad.startsWith("81")) return "cleaning";
  if (kad.startsWith("80")) return "security";
  if (kad.startsWith("61")) return "telecom";
  if (kad.startsWith("62") || kad.startsWith("63") || kad.startsWith("582")) return "tech_it";
  if (kad.startsWith("59") || kad.startsWith("60") || kad.startsWith("73") || kad.startsWith("741") || kad.startsWith("742")) return "marketing_media";
  if (kad.startsWith("01") || kad.startsWith("02") || kad.startsWith("03")) return "agriculture";
  if (kad.startsWith("70")) return "consulting";
  if (kad.startsWith("46")) return "wholesale";
  if (kad.startsWith("47")) return "retail";
  if (/^(1[3-9]|2[0-9]|3[0-3])/.test(kad)) return "manufacturing";
  return null;
}

function detectIndustry(co: any): IndustryKey {
  const acts = Array.isArray(co.activities) ? co.activities : [];
  const mainAct = acts.find((a: any) => String(a?.type || "").includes("Κύρια"));
  const mainKad = String(mainAct?.activity?.id || mainAct?.id || "").replace(/[^0-9]/g, "");

  // 1. Prioritize primary KAD match
  const mainMatch = matchIndustryByKad(mainKad);
  if (mainMatch) return mainMatch;

  // 2. Check all registered KADs
  let actText = "";
  for (const a of acts) {
    const aid = String(a?.activity?.id || a?.id || "").replace(/[^0-9]/g, "");
    const m = matchIndustryByKad(aid);
    if (m) return m;
    if (a?.activity?.descr || a?.descr) actText += " " + String(a?.activity?.descr || a?.descr);
  }

  // 3. Fallback keyword detection on company name + title + activity text
  const text = `${co.coNameEl || ""} ${(co.coTitlesEl || []).join(" ")} ${actText} ${co.objective || ""}`.toUpperCase();
  if (/YACHT|ΣΚΑΦ|ΝΑΥΤΙΛ|MARINE|CHARTER|CRUISE/.test(text)) return "yachting";
  if (/ΤΟΥΡΙΣΤ|TRAVEL|HOTEL|VILLA|RESORT|ROOMS|HOSPITALITY|TOUR\b/.test(text)) return "tourism";
  if (/ΛΟΓΙΣΤ|ΦΟΡΟΤΕΧΝ|ACCOUNTING/.test(text)) return "accounting";
  if (/ΔΙΚΗΓΟΡ|ΝΟΜΙΚ|LEGAL|LAW\b/.test(text)) return "legal";
  if (/ΑΣΦΑΛΙΣΤ|INSURANCE|FINANC|ΜΕΣΙΤ/.test(text)) return "finance_insurance";
  if (/ΙΑΤΡ|ΚΛΙΝΙΚ|ΟΔΟΝΤ|ΦΑΡΜΑΚ|CLINIC|DENTAL|HEALTH|PHYSIO|ΨΥΧΟΛ/.test(text)) return "health";
  if (/ΚΟΜΜΩΤ|ΑΠΟΣΤΕΙΡ|ΑΙΣΘΗΤ|BEAUTY|NAIL|SPA|SALON|HAIR|BARBER/.test(text)) return "beauty";
  if (/ΓΥΜΝΑΣΤ|FITNESS|GYM|PILATES|YOGA|SPORT|ΑΘΛΗΤ/.test(text)) return "fitness";
  if (/ΕΚΠΑΙΔ|ΦΡΟΝΤΙΣΤ|ΣΧΟΛ|ACADEMY|SCHOOL|SEMINAR|TRAINING/.test(text)) return "education";
  if (/ΦΩΤΟΒΟΛΤ|ΕΝΕΡΓΕ|SOLAR|ENERGY|PHOTOVOLT/.test(text)) return "energy";
  if (/ΜΗΧΑΝΙΚ|ΑΡΧΙΤΕΚΤ|ΜΕΛΕΤ|ENGINEER|ARCHITECT/.test(text)) return "engineering";
  if (/CONSTRUCTION|ΚΑΤΑΣΚΕΥ|ΟΙΚΟΔΟΜ|BUILD|ΑΝΑΚΑΙΝ/.test(text)) return "construction";
  if (/PROPERTIES|ΑΚΙΝΗΤ|REAL ESTATE|LIVING|ESTATES/.test(text)) return "real_estate";
  if (/ΕΣΤΙΑΣ|ΨΗΤΟΠΩΛ|COFFEE|CAFE|RESTAURANT|MEAT|ΑΛΛΑΝΤ|ΤΡΟΦΙΜ|SUPER ?MARKET|BAKERY|ΦΟΥΡΝ|ΚΡΕΟΠΩΛ|FOOD|CATERING|PIZZ|BAR\b/.test(text)) return "food";
  if (/ΜΕΤΑΦΟΡ|LOGISTICS|COURIER|DELIVERY|CARGO|FREIGHT|TRANS/.test(text)) return "logistics";
  if (/ΑΥΤΟΚΙΝ|AUTO|CAR\b|SERVICE|GARAGE|ΣΥΝΕΡΓ|MOTO|RENT/.test(text)) return "automotive";
  if (/ΚΑΘΑΡΙΣΜ|CLEAN|FACILITY/.test(text)) return "cleaning";
  if (/SECURITY|ΦΥΛΑΞ|ΑΣΦΑΛΕΙΑΣ/.test(text)) return "security";
  if (/ΤΗΛΕΠΙΚΟΙΝ|FIBER|TELECOM|ΟΠΤΙΚ/.test(text)) return "telecom";
  if (/ΜΕΤΑΦΡΑΣ|LOCALIZATION|TRANSLAT/.test(text)) return "translation";
  if (/MARKETING|MEDIA|VIDEO|PRODUCTION|STUDIO|DESIGN|ADVERT|ΔΙΑΦΗΜ/.test(text)) return "marketing_media";
  if (/ΦΑΡΜΑ|ΑΓΡΟΤ|ΕΛΑΙ|ΚΤΗΜΑ|FARM|AGRO|BIO/.test(text)) return "agriculture";
  if (/CONSULT|ΣΥΜΒΟΥΛ|MANAGEMENT/.test(text)) return "consulting";
  if (/TECH|SOFTWARE|DIGITAL|CYBER|APP|AI\b|WEB|IT\b/.test(text)) return "tech_it";
  if (/ΧΟΝΔΡ|ΕΙΣΑΓΩΓ|ΕΞΑΓΩΓ|IMPORT|EXPORT|TRADING|DISTRIBUT|PACK/.test(text)) return "wholesale";
  if (/ΛΙΑΝΙΚ|SHOP|STORE|BOUTIQUE|FASHION|ΕΝΔΥΜ/.test(text)) return "retail";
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

      // Keep only non-personal industry categories (no personal dates)
      const activities: GemiActivity[] = (Array.isArray(co.activities) ? co.activities : [])
        .map((a: any) => ({
          code: String(a?.activity?.id || a?.id || "").trim(),
          descr: String(a?.activity?.descr || a?.descr || "").replace(/\s+/g, " ").trim(),
          isMain: String(a?.type || "").includes("Κύρια"),
          dtFrom: "",
        }))
        .filter((a: GemiActivity) => a.code || a.descr);

      activities.sort((a, b) => (a.isMain === b.isMain ? 0 : a.isMain ? -1 : 1));

      const demoDomain = slugifyDomain(tradeNameEn || tradeName || companyName);

      // GDPR-safe Demo placeholders for all personal & official registry fields
      const demoPersons: GemiPerson[] = isSingleMember
        ? [
            {
              name: "Όνομα Εταίρου & Διαχειριστή (Demo)",
              role: "Μοναδικός Εταίρος & Διαχειριστής",
              percentage: "100%",
              category: "Φυσικό Πρόσωπο (ενδεικτικό)",
            },
          ]
        : [
            {
              name: "Όνομα Εταίρου Α (Demo)",
              role: "Εταίρος & Διαχειριστής",
              percentage: "50%",
              category: "Φυσικό Πρόσωπο (ενδεικτικό)",
            },
            {
              name: "Όνομα Εταίρου Β (Demo)",
              role: "Εταίρος",
              percentage: "50%",
              category: "Φυσικό Πρόσωπο (ενδεικτικό)",
            },
          ];

      const demoCity = city || "Ελλάδα";
      const demoShortAddress = `Οδός Δείγματος 12, Τ.Κ. 12345, ${demoCity}`;
      const demoFullAddress = `${demoShortAddress} (Ενδεικτική Διεύθυνση Demo)`;

      const objectiveSummary =
        activities.length > 0
          ? activities
              .slice(0, 3)
              .map((a) => a.descr.toLowerCase())
              .join(", ")
          : String(co.objective || "").slice(0, 140);

      const statusDescr = String(co.status?.descr || "Ενεργή").trim();

      return {
        routeGemi: gemiNo,
        companyName,
        companyNameEn,
        tradeName,
        tradeNameEn,
        brandFirst: first,
        brandRest: rest,
        initials,
        gemiNo: "000000000000",
        euid: "ELGEMI.000000000000",
        afm: "000000000",
        gemiOffice: "Αρμόδιο Επιμελητήριο (Demo)",
        legalType,
        legalBadge,
        statusDescr,
        isActive: statusDescr.toLowerCase().includes("ενεργ"),
        incorporationDate: "",
        lastStatusChange: "",
        city: demoCity,
        municipality: "",
        prefecture: "",
        fullAddress: demoFullAddress,
        shortAddress: demoShortAddress,
        phone: "210 000 0000",
        demoEmail: `info@${demoDomain}`,
        demoDomain,
        capitalTotal: 1000,
        capitalCurrency: "Euro",
        capitalEcsokefalaiikes: 0,
        capitalEggiitikes: 0,
        stockAmount: 100,
        stockNominal: 10,
        stockType: "Κεφαλαιακές (Demo)",
        persons: demoPersons,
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
