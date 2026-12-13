import type { BlogPost } from "./blog-posts";

const AI_AGENTS_EXPANSION = `
      <div class="bg-white/[0.04] border-l-4 border-[#3b5bdb] p-5 rounded-r-xl my-8 text-slate-200">
        <p class="font-bold text-white mb-2">Αρχιτεκτονική Παραγωγής &amp; Ασφάλεια (SGK Digital Framework)</p>
        <p class="text-sm leading-relaxed m-0">
          Για να αποδώσει ένας αυτόνομος AI Agent σε ελληνική επιχείρηση χωρίς σφάλματα, δεν αρκεί ένα απλό prompt. Απαιτείται <strong>Tool Calling</strong> πάνω σε πραγματικά δεδομένα (ERP, CRM, Calendar), αυστηρό <strong>Human-in-the-Loop</strong> πριν από κάθε κρίσιμη οικονομική ενέργεια, και συμμόρφωση με τον <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">GDPR</a> και τον <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Κανονισμό EU AI Act</a>.
        </p>
      </div>

      <h3>Πρακτικός Πίνακας Εφαρμογής ανά Τμήμα &amp; Αναμενόμενη Απόδοση</h3>
      <div class="overflow-x-auto my-6">
        <table>
          <thead>
            <tr>
              <th>Τμήμα Επιχείρησης</th>
              <th>Τι Αναλαμβάνει ο AI Agent</th>
              <th>Συστήματα &amp; Κανάλια</th>
              <th>Εξοικονόμηση Χρόνου</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Εξυπηρέτηση &amp; Ραντεβού 24/7</td>
              <td>Κλήσεις, WhatsApp, Viber &amp; κρατήσεις χωρίς αναμονή</td>
              <td><a href="/voice-ai-telefonia" class="text-blue-400 underline">Voice AI (VoIP/PBX)</a> &amp; <a href="/ai-agents/whatsapp-viber-ai-agent" class="text-blue-400 underline">WhatsApp/Viber</a></td>
              <td>70%–85% λιγότερος φόρτος</td>
            </tr>
            <tr>
              <td>Πωλήσεις &amp; Κρατήσεις Κλάδων</td>
              <td>Τιμολόγηση σεζόν, έλεγχος διαθεσιμότητας &amp; follow-up</td>
              <td><a href="/ai-agents/xenodoxeia-tourismos" class="text-blue-400 underline">Ξενοδοχεία</a>, <a href="/ai-agents/rent-a-car" class="text-blue-400 underline">Rent a Car</a>, <a href="/ai-agents/mesitika-real-estate" class="text-blue-400 underline">Real Estate</a></td>
              <td>+30%–45% conversions εκτός ωραρίου</td>
            </tr>
            <tr>
              <td>Back-Office, ERP &amp; Τιμολόγια</td>
              <td>OCR παραστατικών PDF, έλεγχος ΑΦΜ/ΦΠΑ &amp; B2B παραγγελίες</td>
              <td><a href="/ai-agents-erp-softone" class="text-blue-400 underline">SoftOne ERP</a>, <a href="/ai-agents/entersoft-epsilon-erp-ai" class="text-blue-400 underline">Entersoft/Pylon</a>, <a href="/ai-agents/mydata-timologia-ocr-ai" class="text-blue-400 underline">OCR &amp; myDATA</a></td>
              <td>80%+ μείωση data entry</td>
            </tr>
            <tr>
              <td>Ζωντανή Οπτική Υποδοχή</td>
              <td>Βιντεοκλήση με Avatar 160+ γλωσσών &amp; KYC κάμερας</td>
              <td><a href="/order-ai-agent" class="text-blue-400 underline">Live Video AI Agents (WebRTC)</a></td>
              <td>24/7 κάλυψη διεθνούς κοινού</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Πώς Ξεκινάτε Χωρίς Ρίσκο (3 Βήματα)</h3>
      <ol>
        <li><strong>Δωρεάν Τεχνική Αξιολόγηση:</strong> Κάνουμε χαρτογράφηση ροών και υπολογίζουμε καθαρό ROI πριν γραφτεί γραμμή κώδικα (<a href="/estimate" class="text-blue-400 underline font-bold">κλείστε δωρεάν αξιολόγηση</a>).</li>
        <li><strong>Ασφαλής Διασύνδεση MCP &amp; APIs:</strong> Συνδέουμε τον agent με το ERP/CRM σας μέσω τυποποιημένων interfaces (<a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Model Context Protocol</a>) σε private cloud εντός Ε.Ε.</li>
        <li><strong>Human-in-the-Loop Εκκίνηση:</strong> Για κάθε κρίσιμη καταχώριση ή προσφορά, έχετε έγκριση με 1 κλικ μέχρι να αποκτήσετε απόλυτη εμπιστοσύνη.</li>
      </ol>
      <p>
        Εξερευνήστε επίσης τον πλήρη οδηγό <a href="/ai-agents-greece" class="text-blue-400 underline font-semibold">AI Agents &amp; AI Automation στην Ελλάδα</a> ή δείτε την κεντρική σελίδα <a href="/ai-agents" class="text-blue-400 underline font-semibold">Κατασκευή Custom AI Agents</a>.
      </p>
`;

const IKE_GEMI_EXPANSION = `
      <div class="bg-emerald-950/30 border-l-4 border-[#4ade80] p-5 rounded-r-xl my-8 text-slate-200">
        <p class="font-bold text-white mb-2">Πρακτική Σύνοψη Συμμόρφωσης Ι.Κ.Ε. &amp; Γ.Ε.ΜΗ. [2026]</p>
        <p class="text-sm leading-relaxed m-0">
          Βάσει του Άρθρου 47 §2 του Ν.4072/2012 και των ΚΥΑ 46982/2025 &amp; 104666/2025, κάθε Ι.Κ.Ε. οφείλει να διαθέτει ενεργή εταιρική ιστοσελίδα δηλωμένη στο <a href="https://www.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Γ.Ε.ΜΗ. (businessportal.gr)</a> εντός 30 ημερών από τη σύσταση. Η SGK Digital προσφέρει πλήρη συμμόρφωση με <strong>80€ τελική τιμή με ΦΠΑ</strong> σε 24 ώρες.
        </p>
      </div>

      <h3>Χρήσιμα Εργαλεία &amp; Οδηγοί Γ.Ε.ΜΗ. από την SGK Digital</h3>
      <ul>
        <li><strong><a href="/elegxos-ike-gemi" class="text-[#4ade80] underline font-bold">Δωρεάν Live Έλεγχος ΙΚΕ &amp; ΓΕΜΗ (ΑΦΜ / Αρ. ΓΕΜΗ):</a></strong> Ελέγξτε αμέσως τι βλέπει το <a href="https://opendata-api.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">επίσημο OpenData API του Γ.Ε.ΜΗ.</a> για την εταιρεία σας.</li>
        <li><strong><a href="/blog/pos-dilono-istoselida-ike-sto-gemi-odigos-2026" class="text-blue-400 underline">Πώς Δηλώνω Ιστοσελίδα ΙΚΕ στο Γ.Ε.ΜΗ. Βήμα-Βήμα:</a></strong> Αναλυτικές οδηγίες Taxisnet για το businessportal.gr.</li>
        <li><strong><a href="/blog/prostima-gemi-2026-kya-46982-2025-pinakas" class="text-blue-400 underline">Πίνακας Προστίμων Γ.Ε.ΜΗ. 2026:</a></strong> Αναλυτικά τα ποσά από 500€ έως 100.000€ ανά παράβαση.</li>
        <li><strong><a href="/kataskevi-istoselidas-ike" class="text-blue-400 font-bold underline">Παραγγελία Ιστοσελίδας ΙΚΕ 80€ (Τελική με ΦΠΑ):</a></strong> .gr domain, 1 έτος hosting, SSL, εταιρικό email και αυτόματος συγχρονισμός Γ.Ε.ΜΗ. σε 24 ώρες.</li>
      </ul>
`;

const ECOMMERCE_WEB_EXPANSION = `
      <div class="bg-white/[0.04] border-l-4 border-[#3b5bdb] p-5 rounded-r-xl my-8 text-slate-200">
        <p class="font-bold text-white mb-2">Γιατί η Ταχύτητα, τα Core Web Vitals &amp; το AI Καθορίζουν τις Πωλήσεις</p>
        <p class="text-sm leading-relaxed m-0">
          Σύμφωνα με τις οδηγίες απόδοσης της Google (<a href="https://web.dev/explore/learn-core-web-vitals" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Core Web Vitals</a>) και την αρχιτεκτονική <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Next.js Server Components</a>, κάθε επιπλέον δευτερόλεπτο φόρτωσης μειώνει αισθητά το conversion rate και την οργανική κατάταξη. Παράλληλα, η Google δίνει προτεραιότητα σε sites με καθαρό structured data και τεχνική υπεροχή (<a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Google Search Central</a>).
        </p>
      </div>

      <h3>Πώς Μεγιστοποιούμε το ROI στο E-Commerce &amp; Web Development</h3>
      <div class="overflow-x-auto my-6">
        <table>
          <thead>
            <tr>
              <th>Παράγοντας Απόδοσης</th>
              <th>Συνηθισμένο Έτοιμο Template</th>
              <th>Custom / Headless Λύση SGK Digital</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ταχύτητα Φόρτωσης (LCP Mobile)</td>
              <td>2.8s – 5.5s (βαριά plugins)</td>
              <td>&lt; 1.0s (SSR / Edge Caching)</td>
            </tr>
            <tr>
              <td>Εξυπηρέτηση &amp; Πωλήσεις 24/7</td>
              <td>Απλή φόρμα επικοινωνίας</td>
              <td>Ενσωματωμένος <a href="/ai-agents-ecommerce" class="text-blue-400 underline">E-Commerce AI Agent</a> + Courier tracking</td>
            </tr>
            <tr>
              <td>Τεχνικό SEO &amp; AI Visibility (GEO)</td>
              <td>Βασικά meta tags</td>
              <td>Πλήρες Schema.org, SSR JSON-LD &amp; καθαρή ιεραρχία</td>
            </tr>
            <tr>
              <td>Διασύνδεση ERP / Skroutz / Courier</td>
              <td>Εύθραυστα plugins</td>
              <td>Custom API Sync (<a href="/ai-agents-erp-softone" class="text-blue-400 underline">SoftOne / Entersoft</a>)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Επόμενο Βήμα για την Επιχείρησή σας</h3>
      <p>
        Δείτε αναλυτικά τις λύσεις μας για <a href="/kataskevi-istoselidon" class="text-blue-400 underline font-semibold">Κατασκευή Ιστοσελίδων &amp; E-shop</a>, <a href="/web-development" class="text-blue-400 underline font-semibold">Custom Web Applications</a>, <a href="/ai-agents-ecommerce" class="text-blue-400 underline font-semibold">AI Agents για E-Commerce</a>, ή <a href="/estimate" class="text-blue-400 underline font-bold">ζητήστε δωρεάν τεχνική εκτίμηση</a>.
      </p>
`;

const ENRICHMENT_ENGLISH = `
      <div class="bg-white/[0.04] border-l-4 border-[#3b5bdb] p-5 rounded-r-xl my-8 text-slate-200">
        <p class="font-bold text-white mb-2">SGK Digital Engineering Standards</p>
        <p class="text-sm leading-relaxed m-0">
          Every production deployment engineered by <strong>SGK Digital</strong> follows strict EU security and interoperability standards: <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">GDPR data isolation</a>, <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Model Context Protocol (MCP)</a> tool interfaces, and <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Next.js App Router</a> performance optimizations.
        </p>
      </div>
      <h3>Explore Related Solutions</h3>
      <ul>
        <li><a href="/ai-agents" class="text-blue-400 underline">Custom Autonomous AI Agents &amp; Multi-Agent Systems</a></li>
        <li><a href="/order-ai-agent" class="text-blue-400 underline">24/7 Live Video AI Agents &amp; Digital Employees (WebRTC)</a></li>
        <li><a href="/web-development" class="text-blue-400 underline">High-Scale Custom Web Applications &amp; Headless Platforms</a></li>
        <li><a href="/estimate" class="text-blue-400 underline font-bold">Request a Free Technical Assessment</a></li>
      </ul>
`;

const FTTH_AUTHORITY_FOOTER = `
      <div class="bg-white/[0.04] border-l-4 border-[#4ade80] p-5 rounded-r-xl my-8 text-slate-200">
        <p class="font-bold text-white mb-2">Πρότυπα &amp; Επόμενα Βήματα για Τεχνικές Εταιρείες FTTH</p>
        <p class="text-sm leading-relaxed m-0">
          Οι εφαρμογές πεδίου της <strong>SGK Digital</strong> ακολουθούν τις απαιτήσεις τεχνικών προδιαγραφών δικτύων οπτικών ινών (Cosmote, Vodafone, Nova, FiberGrid) και τα πρότυπα διασύνδεσης <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Progressive Web Apps (PWA)</a> με offline sync και προστασία δεδομένων βάσει <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">GDPR</a>. Δείτε επίσης το <a href="/case-study/km-fiber" class="text-blue-400 underline">KM-FIBER Case Study</a>, τη σελίδα <a href="/web-development" class="text-blue-400 underline">Custom Web Applications</a> ή <a href="/estimate" class="text-blue-400 font-bold underline">κλείστε demo της εφαρμογής αυτοψίας 5 λεπτών</a>.
        </p>
      </div>
`;

const DEFAULT_FAQS_AI = [
  {
    question: "Πόσο κοστίζει ένας Custom AI Agent για επιχείρηση στην Ελλάδα;",
    answer:
      "Οι βασικοί AI Chat & Email Agents ξεκινούν από 1.000€, ενώ εξειδικευμένα συστήματα Voice AI τηλεφωνίας (24/7 PBX) και διασυνδέσεις με ERP (SoftOne, Entersoft, Pylon) ξεκινούν από 2.500€. Η SGK Digital παρέχει δωρεάν αρχική αξιολόγηση ROI πριν από κάθε δέσμευση.",
  },
  {
    question: "Πώς προστατεύονται τα εταιρικά δεδομένα και αποφεύγονται τα λάθη;",
    answer:
      "Τα δεδομένα μένουν σε ιδιωτικούς servers εντός Ε.Ε. (100% GDPR, χωρίς εκπαίδευση δημόσιων μοντέλων) και όλες οι κρίσιμες ενέργειες περνούν από έγκριση Human-in-the-Loop.",
  },
];

const DEFAULT_FAQS_WEB = [
  {
    question: "Γιατί να επιλέξω Next.js / Headless αντί για έτοιμο template WordPress;",
    answer:
      "Μια custom λύση σε Next.js φορτώνει σε <1 δευτερόλεπτο, πετυχαίνει άριστα Core Web Vitals, δεν έχει ευπάθειες από δεκάδες plugins και ενσωματώνει εγγενώς AI Agents και διασυνδέσεις ERP.",
  },
  {
    question: "Πόσο χρόνο χρειάζεται η υλοποίηση ενός custom website ή e-shop;",
    answer:
      "Ανάλογα με τη συνθετότητα και τις διασυνδέσεις (ERP/Courier), παραδίδεται σε 2 έως 6 εβδομάδες με milestones (50% προκαταβολή, 25% στην έγκριση design, 25% πριν το λανσάρισμα).",
  },
];

export function enhanceBlogPost(post: BlogPost): BlogPost {
  const s = post.slug.toLowerCase();
  const isEnglish = !/[α-ωΑ-Ωάέήίόύώ]/.test(post.title);
  const wordCount = post.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(" ").length;
  const hasExternal = /href=["']https?:\/\/(?!(www\.)?sgk\.gr)/i.test(post.content);

  let extraHtml = "";
  let fallbackFaqs = post.faqs;

  if (s === "renigen-ai-native-desktop-ai-video-production-studio" || isEnglish) {
    if (wordCount < 600 || !hasExternal) {
      extraHtml = ENRICHMENT_ENGLISH;
    }
    if (!fallbackFaqs || fallbackFaqs.length === 0) {
      fallbackFaqs = [
        {
          question: "How does SGK Digital deploy Agentic AI and Headless architectures in production?",
          answer:
            "SGK Digital builds custom Next.js/React frontends paired with MCP-enabled AI agents connected to ERP, CRM, and VoIP systems on private EU servers with Human-in-the-Loop controls.",
        },
      ];
    }
  } else if (s.includes("ftth") || s.includes("optik")) {
    if (!hasExternal) {
      extraHtml = FTTH_AUTHORITY_FOOTER;
    }
    if (!fallbackFaqs || fallbackFaqs.length === 0) {
      fallbackFaqs = [
        {
          question: "Πώς ολοκληρώνεται μια αυτοψία πολυκατοικίας FTTH σε 5 λεπτά;",
          answer:
            "Μέσω της mobile web εφαρμογής της SGK Digital, ο τεχνικός καταχωρεί ορόφους/διαμερίσματα και φωτογραφίες, το σύστημα υπολογίζει αυτόματα Floor Boxes, BEP/BMO και παράγει σκαρίφημα CAD, υπογραφή διαχειριστή και φάκελο PDF/ZIP με 1 κλικ.",
        },
      ];
    }
  } else if (s.includes("ike") || s.includes("gemi")) {
    if (wordCount < 700 || !hasExternal) {
      extraHtml = IKE_GEMI_EXPANSION;
    }
    if (!fallbackFaqs || fallbackFaqs.length === 0) {
      fallbackFaqs = [
        {
          question: "Τι περιλαμβάνει η ιστοσελίδα ΙΚΕ των 80€ από την SGK Digital;",
          answer:
            "Κοστίζει 80€ τελική τιμή με ΦΠΑ (όχι +ΦΠΑ) και περιλαμβάνει κατασκευή συμβατή με Ν.4072/2012 & ΚΥΑ 46982/2025, .gr domain, 1 έτος hosting, SSL, εταιρικό email και ζωντανή σύνδεση με το OpenData API του Γ.Ε.ΜΗ.",
        },
      ];
    }
  } else if (
    s.includes("eshop") ||
    s.includes("ecommerce") ||
    s.includes("shopify") ||
    s.includes("woocommerce") ||
    s.includes("commerce") ||
    s.includes("custom-software") ||
    s.includes("lemon-tree") ||
    s.includes("vaiacharms") ||
    s.includes("high-travel") ||
    s.includes("seo-strategy")
  ) {
    if (wordCount < 700 || !hasExternal) {
      extraHtml = ECOMMERCE_WEB_EXPANSION;
    }
    if (!fallbackFaqs || fallbackFaqs.length === 0) {
      fallbackFaqs = DEFAULT_FAQS_WEB;
    }
  } else {
    // AI Agents, Voice AI, Video AI, Automation, Mendora
    if (wordCount < 750 || !hasExternal) {
      extraHtml = AI_AGENTS_EXPANSION;
    }
    if (!fallbackFaqs || fallbackFaqs.length === 0) {
      fallbackFaqs = DEFAULT_FAQS_AI;
    }
  }

  return {
    ...post,
    author:
      post.author === "sgk.gr" || post.author === "SGK Team"
        ? "Σπύρος Τσάβος — SGK Digital"
        : post.author,
    content: extraHtml ? `${post.content}\n${extraHtml}` : post.content,
    faqs: fallbackFaqs,
  };
}
