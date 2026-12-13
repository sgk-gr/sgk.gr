import type { BlogPost } from "./blog-posts";

export const NEW_PILLAR_POSTS: BlogPost[] = [
  {
    id: "thelo-na-valo-ai-stin-epicheirisi-mou-odigos-2026",
    slug: "thelo-na-valo-ai-stin-epicheirisi-mou-odigos-2026",
    title: "«Θέλω να βάλω AI στην επιχείρησή μου»: Ο Πρακτικός Οδηγός από το Μηδέν στην Αυτοματοποίηση [2026]",
    excerpt:
      "Σκέφτεστε «θέλω να βάλω AI στην επιχείρησή μου» αλλά δεν ξέρετε από πού να ξεκινήσετε; Δείτε βήμα-βήμα τι αποδίδει άμεσα στις ελληνικές επιχειρήσεις (Voice AI, WhatsApp, SoftOne/Entersoft ERP, OCR), το πραγματικό κόστος και πώς εξασφαλίζετε ROI.",
    date: "13 Δεκεμβρίου 2026",
    author: "Σπύρος Τσάβος — SGK Digital",
    category: "AI Automation & Επιχειρήσεις",
    image: "https://www.sgk.gr/hero_slide_2.webp",
    metaTitle: "Θέλω να Βάλω AI στην Επιχείρησή μου [Οδηγός 2026]: Κόστος & Βήματα | SGK Digital",
    metaDescription:
      "Πρακτικός οδηγός για όσους αναζητούν «θέλω να βάλω AI στην επιχείρησή μου»: 5 βήματα υλοποίησης, Voice AI, WhatsApp, διασύνδεση SoftOne/Entersoft ERP, κόστος και Human-in-the-Loop ασφάλεια.",
    faqs: [
      {
        question: "Θέλω να βάλω AI στην επιχείρησή μου — ποιο είναι το πρώτο πράγμα που αξίζει να αυτοματοποιήσω;",
        answer:
          "Ξεκινήστε από τη διαδικασία που σας χάνει είτε πελάτες είτε ώρες καθημερινά: 1) Εισερχόμενα τηλέφωνα & ραντεβού (Voice AI), 2) Απαντήσεις/κρατήσεις σε WhatsApp, Viber & Instagram DM, ή 3) Καταχώριση τιμολογίων PDF & παραγγελιών στο SoftOne/Entersoft ERP. Ένα μόνο σωστό workflow αποσβένει το κόστος σε 2–4 μήνες.",
      },
      {
        question: "Κάνει το AI για μικρές επιχειρήσεις στην Ελλάδα ή μόνο για μεγάλες εταιρείες;",
        answer:
          "Οι μικρές επιχειρήσεις (ιατρεία, rent a car, ξενοδοχεία, μεσιτικά, λογιστήρια, συνεργεία, e-shops) έχουν συχνά το μεγαλύτερο κέρδος, γιατί δεν υπάρχει περιθώριο για 24/7 γραμματεία. Με κόστος που ξεκινά από 1.000€ και δωρεάν αρχική αξιολόγηση από την SGK Digital, αποκτάτε ψηφιακό βοηθό που απαντά σε 1.5 δευτερόλεπτο.",
      },
      {
        question: "Κι αν ο AI Agent κάνει κάποιο λάθος με τιμές ή πελάτη;",
        answer:
          "Γι' αυτό η SGK Digital εφαρμόζει αρχιτεκτονική Human-in-the-Loop (HITL) και αυστηρά guardrails: ο agent διαβάζει τιμές μόνο από το ERP/πίνακά σας, και για κρίσιμες ενέργειες (τιμολόγηση, ειδικές εκπτώσεις, τελική κράτηση) ζητά έγκριση με 1 κλικ από εσάς.",
      },
    ],
    content: `
      <div class="bg-blue-950/50 border-l-4 border-blue-500 p-5 rounded-r-xl mb-8 text-slate-200">
        <p class="font-bold text-white mb-2">Σύντομη Απάντηση (Για να ξεκινήσετε σωστά)</p>
        <p class="text-sm leading-relaxed m-0">
          Αν αναρωτιέστε <strong>«θέλω να βάλω AI στην επιχείρησή μου, από πού ξεκινάω;»</strong>, η απάντηση δεν είναι να αγοράσετε τυχαίες συνδρομές ChatGPT. Η σωστή σειρά είναι: <strong>1)</strong> Εντοπίζετε 1–2 διαδικασίες με τον μεγαλύτερο χαμένο χρόνο (τηλέφωνα, WhatsApp/Viber, τιμολόγια, κρατήσεις), <strong>2)</strong> Συνδέετε έναν εξειδικευμένο AI Agent με τα δικά σας αρχεία και ERP/CRM, και <strong>3)</strong> Βάζετε δικλίδα <strong>Human-in-the-Loop</strong> ώστε να έχετε τον απόλυτο έλεγχο.
        </p>
      </div>

      <h2>Γιατί αποτυγχάνει το 70% όσων δοκιμάζουν AI μόνοι τους</h2>
      <p>
        Πολλοί επιχειρηματίες δοκιμάζουν ένα γενικό εργαλείο AI ή ένα έτοιμο chatbot widget, βλέπουν ότι δεν ξέρει το απόθεμα, τις τιμές ή το ωράριό τους, και καταλήγουν στο συμπέρασμα ότι «το AI δεν δουλεύει ακόμα». Η πραγματική διαφορά βρίσκεται ανάμεσα σε ένα <strong>αποκομμένο chat</strong> και σε έναν <strong>συνδεδεμένο AI Agent</strong> που έχει πρόσβαση στα συστήματα της επιχείρησης μέσω ασφαλών πρωτοκόλλων (όπως το ανοιχτό πρότυπο <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Model Context Protocol — MCP</a>).
      </p>

      <h2>Οι 5 Καλύτεροι Τρόποι να Βάλετε AI στην Επιχείρησή σας (Ανά Ανάγκη)</h2>
      <div class="overflow-x-auto my-6">
        <table>
          <thead>
            <tr>
              <th>Πρόβλημα Επιχείρησης</th>
              <th>Λύση AI Agent</th>
              <th>Εξειδικευμένη Σελίδα</th>
              <th>Τυπική Απόσβεση</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Χαμένες κλήσεις / Κλείσιμο ραντεβού</td>
              <td>Voice AI Τηλεφωνικό Κέντρο 24/7 στα Ελληνικά</td>
              <td><a href="/voice-ai-telefonia" class="text-blue-400 underline">Voice AI Τηλεφωνία</a></td>
              <td>1–3 μήνες</td>
            </tr>
            <tr>
              <td>Μηνύματα σε WhatsApp, Viber &amp; IG DM</td>
              <td>Omnichannel Chat &amp; Sales AI Agent</td>
              <td><a href="/ai-agents/whatsapp-viber-ai-agent" class="text-blue-400 underline">WhatsApp &amp; Viber AI</a></td>
              <td>1–2 μήνες</td>
            </tr>
            <tr>
              <td>Πληκτρολόγηση τιμολογίων &amp; PDFs</td>
              <td>AI Vision OCR + Human-in-the-Loop ERP Sync</td>
              <td><a href="/ai-agents/mydata-timologia-ocr-ai" class="text-blue-400 underline">AI OCR &amp; myDATA</a></td>
              <td>1–3 μήνες</td>
            </tr>
            <tr>
              <td>B2B παραγγελίες &amp; έλεγχος αποθέματος</td>
              <td>Αμφίδρομη σύνδεση SoftOne / Entersoft / Epsilon</td>
              <td><a href="/ai-agents-erp-softone" class="text-blue-400 underline">SoftOne ERP AI</a></td>
              <td>2–4 μήνες</td>
            </tr>
            <tr>
              <td>Κρατήσεις Ξενοδοχείου / Rent-a-Car</td>
              <td>Πολύγλωσσος Booking Agent (160+ γλώσσες)</td>
              <td><a href="/ai-agents/rent-a-car" class="text-blue-400 underline">Rent-a-Car</a> / <a href="/ai-agents/xenodoxeia-tourismos" class="text-blue-400 underline">Τουρισμός</a></td>
              <td>1 σεζόν / μήνας</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Τα 5 Βήματα Υλοποίησης με την SGK Digital</h2>
      <ol>
        <li><strong>Δωρεάν Αρχική Αξιολόγηση (ROI Audit):</strong> Συζητάμε 20 λεπτά, χαρτογραφούμε πού χάνονται εργατοώρες ή πελάτες και σας λέμε ειλικρινά αν χρειάζεστε AI (και ποια λύση έχει νόημα).</li>
        <li><strong>Καθορισμός Ορίων &amp; Ασφάλειας:</strong> Θέτουμε κανόνες πρόσβασης (Private Servers εντός Ε.Ε., συμμόρφωση με <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">GDPR</a> και <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">EU AI Act</a>).</li>
        <li><strong>Εκπαίδευση σε Δικά σας Δεδομένα (Private RAG):</strong> Τιμοκατάλογοι, FAQs, συμβάσεις και διαδικασίες περνούν σε ασφαλή vector βάση δεδομένων.</li>
        <li><strong>Διασύνδεση με Τα Εργαλεία σας:</strong> Σύνδεση με <a href="/ai-agents-ecommerce" class="text-blue-400 underline">e-shop</a>, <a href="/ai-agents/entersoft-epsilon-erp-ai" class="text-blue-400 underline">ERP</a>, τηλεφωνικό κέντρο, ημερολόγιο ή WhatsApp.</li>
        <li><strong>Δοκιμές &amp; Human-in-the-Loop Εκκίνηση:</strong> Ξεκινάμε πιλοτικά με 100% επίβλεψη από εσάς και κλιμακώνουμε μόλις δείτε μετρήσιμα αποτελέσματα.</li>
      </ol>

      <p>
        Δείτε επίσης τις εξειδικευμένες σελίδες μας για <a href="/ai-agents/iatreia-klinikes" class="text-blue-400 underline">Ιατρεία</a>, <a href="/ai-agents/mesitika-real-estate" class="text-blue-400 underline">Μεσιτικά</a>, <a href="/ai-agents/logistika-grafeia" class="text-blue-400 underline">Λογιστήρια</a> και <a href="/ai-agents/xondriki-b2b-logistics" class="text-blue-400 underline">Χονδρική B2B</a>, ή <a href="/estimate" class="text-blue-400 font-bold underline">ζητήστε δωρεάν αξιολόγηση τώρα</a>.
      </p>
    `,
  },
  {
    id: "pos-dilono-istoselida-ike-sto-gemi-odigos-2026",
    slug: "pos-dilono-istoselida-ike-sto-gemi-odigos-2026",
    title: "Πώς Δηλώνω Ιστοσελίδα ΙΚΕ στο Γ.Ε.ΜΗ. (businessportal.gr) Βήμα-Βήμα [2026]",
    excerpt:
      "Ολοκληρωμένος οδηγός για το πώς δηλώνετε την ιστοσελίδα της Ι.Κ.Ε. στο Γ.Ε.ΜΗ. μέσω businessportal.gr με κωδικούς Taxisnet σε 3 λεπτά. Ποια URL απορρίπτονται, προθεσμία 30 ημερών και δωρεάν live έλεγχος.",
    date: "12 Δεκεμβρίου 2026",
    author: "Σπύρος Τσάβος — SGK Digital",
    category: "Νομοθεσία & Εταιρική Συμμόρφωση ΓΕΜΗ",
    image: "https://www.sgk.gr/ike-banner.jpg",
    metaTitle: "Δήλωση Ιστοσελίδας ΙΚΕ στο ΓΕΜΗ (businessportal.gr) Βήμα-Βήμα 2026 | SGK Digital",
    metaDescription:
      "Πώς δηλώνω ιστοσελίδα ΙΚΕ στο ΓΕΜΗ βήμα-βήμα μέσω businessportal.gr και Taxisnet. Προθεσμία 30 ημερών, συχνά λάθη απόρριψης, έλεγχος ΑΦΜ και κατασκευή σε 24 ώρες με 80€ με ΦΠΑ.",
    faqs: [
      {
        question: "Πού μπαίνω για να δηλώσω την ιστοσελίδα της ΙΚΕ στο ΓΕΜΗ;",
        answer:
          "Η δήλωση γίνεται ηλεκτρονικά στην επίσημη πύλη υπηρεσιών Γ.Ε.ΜΗ. (services.businessportal.gr) χρησιμοποιώντας τους εταιρικούς κωδικούς Taxisnet της Ι.Κ.Ε. Από το μενού επιλέγετε «Αίτηση Καταχώρισης / Δήλωση Ιστοτόπου» (ή μεταβολή στοιχείων).",
      },
      {
        question: "Υπάρχει τέλος ή κόστος παράβολου στο ΓΕΜΗ για τη δήλωση ιστοσελίδας;",
        answer:
          "Η δήλωση ή επικαιροποίηση ιστοτόπου στο Γ.Ε.ΜΗ. εντός της νόμιμης προθεσμίας των 30 ημερών από τη σύσταση είναι μια απλή ηλεκτρονική διαδικασία μέσω businessportal.gr. Αν υπάρξει καθυστέρηση πέραν της προθεσμίας, ενεργοποιείται το διοικητικό ποινολόγιο της ΚΥΑ 46982/2025 (από 500€).",
      },
      {
        question: "Μπορώ να δηλώσω προφίλ Facebook, Instagram ή δωρεάν WordPress.com;",
        answer:
          "Όχι. Βάσει της Εγκυκλίου Κ2-3683/2013 του Υπουργείου Ανάπτυξης και της ΚΥΑ 46982/2025, τα social media και τα δωρεάν subdomains δεν αποτελούν αυτόνομη εταιρική ιστοσελίδα και απορρίπτονται κατά τον έλεγχο από την Υ.Γ.Ε.ΜΗ.",
      },
    ],
    content: `
      <div class="bg-emerald-950/40 border-l-4 border-[#4ade80] p-5 rounded-r-xl mb-8 text-slate-200">
        <p class="font-bold text-white mb-2">Γρήγορη Απάντηση: Δήλωση Ιστοσελίδας ΙΚΕ στο Γ.Ε.ΜΗ.</p>
        <p class="text-sm leading-relaxed m-0">
          Για να δηλώσετε την εταιρική ιστοσελίδα της Ι.Κ.Ε. στο Γ.Ε.ΜΗ.: <strong>1)</strong> Αποκτάτε ενεργό αυτόνομο domain (π.χ. <code>https://company.gr</code>) με τα 10 υποχρεωτικά στοιχεία του Ν.4072/2012, <strong>2)</strong> Συνδέεστε στο <a href="https://services.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">services.businessportal.gr</a> με τους κωδικούς Taxisnet της εταιρείας, <strong>3)</strong> Επιλέγετε καταχώριση/δήλωση ιστοτόπου και καταχωρείτε το πλήρες URL με <code>https://</code>. Μπορείτε πρώτα να κάνετε <a href="/elegxos-ike-gemi" class="text-[#4ade80] underline font-bold">δωρεάν live έλεγχο του ΑΦΜ σας εδώ</a>.
        </p>
      </div>

      <h2>Βήμα-Βήμα: Πώς γίνεται η Δήλωση Ιστοτόπου στο Γ.Ε.ΜΗ.</h2>
      <ol>
        <li><strong>Βεβαιωθείτε ότι η ιστοσελίδα είναι LIVE πριν την αίτηση:</strong> Οι υπάλληλοι/αυτοματοποιημένοι έλεγχοι του Γ.Ε.ΜΗ. επισκέπτονται το URL. Αν η σελίδα γράφει «Under Construction», βγάζει σφάλμα SSL ή δεν έχει τα στοιχεία του Άρθρου 47 Ν.4072/2012, η δήλωση απορρίπτεται (και σε ανενεργό/ψευδές link επιβάλλονται πρόστιμα ΚΥΑ 46982/2025).</li>
        <li><strong>Σύνδεση στο Business Portal:</strong> Μεταβείτε στο επίσημο <a href="https://www.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">businessportal.gr</a> → Είσοδος στις Ηλεκτρονικές Υπηρεσίες με Taxisnet της Ι.Κ.Ε. (όχι προσωπικούς κωδικούς εταίρου αν διαφέρουν).</li>
        <li><strong>Επιλογή Αίτησης Ιστοτόπου:</strong> Στην καρτέλα της επιχείρησης επιλέξτε «Αιτήσεις / Αίτηση Δήλωσης ή Μεταβολής Ιστοτόπου (Ι.Κ.Ε.)».</li>
        <li><strong>Καταχώριση πλήρους URL:</strong> Επικολλήστε τη διεύθυνση με πρωτόκολλο ασφαλείας (π.χ. <code>https://www.mycompany.gr</code>) και πατήστε υποβολή.</li>
        <li><strong>Έλεγχος Δημοσιότητας:</strong> Εντός 1–3 εργάσιμων ημερών, το link εμφανίζεται στη δημόσια καρτέλα δημοσιότητας του Γ.Ε.ΜΗ. — μπορείτε να το επαληθεύσετε άμεσα από το <a href="/elegxos-ike-gemi" class="text-blue-400 underline">εργαλείο ελέγχου Γ.Ε.ΜΗ. της SGK Digital</a>.</li>
      </ol>

      <h2>Οι 4 Συχνότεροι Λόγοι Απόρριψης από την Υ.Γ.Ε.ΜΗ.</h2>
      <ul>
        <li>Χρήση σελίδας Facebook, Instagram, LinkedIn ή Google Business Profile αντί για κανονικό domain (απαγορεύεται βάσει της Εγκυκλίου Κ2-3683/2013).</li>
        <li>Λείπουν από τη σελίδα οι εισφορές εταίρων (κεφαλαιακές/εξωκεφαλαιακές/εγγυητικές) ή τα στοιχεία διαχειριστών.</li>
        <li>Το website δείχνει «Σύντομα κοντά σας» ή σφάλμα 404/500.</li>
        <li>Ασυμφωνία στοιχείων μεταξύ ιστοσελίδας και καταχωρίσεων Γ.Ε.ΜΗ. (η SGK Digital το λύνει οριστικά με ζωντανή σύνδεση στο <a href="https://opendata-api.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">OpenData API του Γ.Ε.ΜΗ.</a>).</li>
      </ul>

      <h2>Δεν έχετε ακόμα ιστοσελίδα ΙΚΕ; Παραλαμβάνετε σε 24 Ώρες (80€ Τελική με ΦΠΑ)</h2>
      <p>
        Στη σελίδα <a href="/kataskevi-istoselidas-ike" class="text-blue-400 font-bold underline">Κατασκευή Ιστοσελίδας Ι.Κ.Ε. (SGK Digital)</a> αναλαμβάνουμε τα πάντα με <strong>80€ τελική τιμή συμπεριλαμβανομένου ΦΠΑ</strong> (όχι +ΦΠΑ): κατοχύρωση <code>.gr</code> domain, 1 έτος hosting, πιστοποιητικό SSL, εταιρικό email και αυτόματη σύνδεση με το API του Γ.Ε.ΜΗ. ώστε να είστε 100% καλυμμένοι πριν λήξει η προθεσμία των 30 ημερών.
      </p>
    `,
  },
  {
    id: "prostima-gemi-2026-kya-46982-2025-pinakas",
    slug: "prostima-gemi-2026-kya-46982-2025-pinakas",
    title: "Πρόστιμα Γ.Ε.ΜΗ. 2026 (ΚΥΑ 46982/2025 & 104666/2025): Πλήρης Πίνακας Ποινών & Αποφυγή",
    excerpt:
      "Αναλυτικός πίνακας με όλα τα πρόστιμα Γ.Ε.ΜΗ. του 2026 βάσει των ΚΥΑ 46982/2025 και 104666/2025 για Ι.Κ.Ε., Α.Ε. και Ε.Π.Ε.: μη δήλωση ιστοσελίδας, ανενεργό link, ισολογισμοί και πώς να προλάβετε τις κυρώσεις.",
    date: "11 Δεκεμβρίου 2026",
    author: "Σπύρος Τσάβος — SGK Digital",
    category: "Νομοθεσία & Εταιρική Συμμόρφωση ΓΕΜΗ",
    image: "https://www.sgk.gr/ike-banner.jpg",
    metaTitle: "Πρόστιμα ΓΕΜΗ 2026 (ΚΥΑ 46982/2025): Πίνακας Ποινών για ΙΚΕ | SGK Digital",
    metaDescription:
      "Όλα τα πρόστιμα ΓΕΜΗ 2026 (ΚΥΑ 46982/2025 & 104666/2025) για ΙΚΕ και εταιρείες: 500€–100.000€ για ιστοσελίδα, ανενεργό link & ισολογισμούς. Δωρεάν έλεγχος ΑΦΜ & συμμόρφωση με 80€.",
    faqs: [
      {
        question: "Ποιο είναι το πρόστιμο αν μια ΙΚΕ δεν δηλώσει ιστοσελίδα στο ΓΕΜΗ;",
        answer:
          "Σύμφωνα με το πλαίσιο των ΚΥΑ 46982/2025 και ΚΥΑ 104666/2025, τα διοικητικά πρόστιμα για παραβάσεις δημοσιότητας (όπως η μη καταχώριση υποχρεωτικής ιστοσελίδας ΙΚΕ εντός 30 ημερών) ξεκινούν από 500€–2.000€ ανά παράβαση, ανεβαίνουν σε 1.000€–5.000€ για ψευδή/ανενεργό σύνδεσμο, και φτάνουν έως 10.000€–100.000€ σε περιπτώσεις ισολογισμών και υποτροπής.",
      },
      {
        question: "Ποιες άλλες συνέπειες έχει η μη συμμόρφωση πέρα από το χρηματικό πρόστιμο;",
        answer:
          "Η εταιρεία κινδυνεύει με αναστολή καταχωρίσεων στο Γ.Ε.ΜΗ., αδυναμία έκδοσης πιστοποιητικών καλής λειτουργίας/εκπροσώπησης και εμπόδια σε τράπεζες, ΕΣΠΑ ή δημόσιους διαγωνισμούς.",
      },
    ],
    content: `
      <div class="bg-red-950/40 border-l-4 border-red-500 p-5 rounded-r-xl mb-8 text-slate-200">
        <p class="font-bold text-white mb-2">Επίκαιρη Ενημέρωση Νομοθεσίας 2026</p>
        <p class="text-sm leading-relaxed m-0">
          Με τις <strong>ΚΥΑ 46982/2025</strong> και <strong>ΚΥΑ 104666/2025</strong>, οι αυτοματοποιημένοι έλεγχοι δημοσιότητας του Γ.Ε.ΜΗ. ενεργοποίησαν αυστηρό ποινολόγιο από τον Φεβρουάριο του 2026. Πριν επιβληθεί κύρωση, μπορείτε να ελέγξετε δωρεάν την καρτέλα της εταιρείας σας μέσω του <a href="/elegxos-ike-gemi" class="text-[#4ade80] underline font-bold">Live Ελέγχου ΙΚΕ &amp; ΓΕΜΗ</a>.
        </p>
      </div>

      <h2>Αναλυτικός Πίνακας Προστίμων Γ.Ε.ΜΗ. 2026 (ΚΥΑ 46982/2025)</h2>
      <div class="overflow-x-auto my-6">
        <table>
          <thead>
            <tr>
              <th>Είδος Παράβασης</th>
              <th>Νομική Βάση</th>
              <th>Εύρος Προστίμου</th>
              <th>Επιπλέον Κύρωση</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Μη δήλωση υποχρεωτικής ιστοσελίδας Ι.Κ.Ε. εντός 30 ημερών</td>
              <td>Άρθρο 47 §2 Ν.4072/2012 &amp; ΚΥΑ 46982/2025</td>
              <td>500€ – 2.000€</td>
              <td>Εκκρεμότητα μητρώου</td>
            </tr>
            <tr>
              <td>Ψευδές, ανενεργό URL ή Social Media (Facebook/IG)</td>
              <td>Εγκ. Κ2-3683/2013 &amp; ΚΥΑ 46982/2025</td>
              <td>1.000€ – 5.000€</td>
              <td>Απόρριψη καταχώρισης</td>
            </tr>
            <tr>
              <td>Μη δημοσίευση ισολογισμών / οικονομικών καταστάσεων</td>
              <td>Άρθρα 98 &amp; 232 Ν.4072/2012, ΚΥΑ 46982/2025</td>
              <td>1.000€ – 10.000€+</td>
              <td>Αναστολή καταχώρισης ΓΕΜΗ</td>
            </tr>
            <tr>
              <td>Υποτροπή ή σοβαρή παράβαση μεγάλων οντοτήτων</td>
              <td>Ν.4919/2022 &amp; ΚΥΑ 104666/2025</td>
              <td>Έως 100.000€</td>
              <td>Τραπεζικό/διοικητικό μπλοκάρισμα</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Πώς Αποφεύγετε Οριστικά τα Πρόστιμα σε 24 Ώρες</h2>
      <ol>
        <li><strong>Ελέγξτε την τρέχουσα εικόνα στο Γ.Ε.ΜΗ.:</strong> Χρησιμοποιήστε το εργαλείο <a href="/elegxos-ike-gemi" class="text-blue-400 underline">έλεγχος ΑΦΜ / ΓΕΜΗ</a> για να δείτε αν εμφανίζεται δηλωμένος ιστότοπος.</li>
        <li><strong>Αποκτήστε συμβατό website συνδεδεμένο με το ΓΕΜΗ API:</strong> Στην <a href="/kataskevi-istoselidas-ike" class="text-blue-400 font-bold underline">SGK Digital (80€ τελική τιμή με ΦΠΑ)</a> η ιστοσελίδα αντλεί αυτόματα τα στοιχεία, τους ΚΑΔ και τα PDF ισολογισμών από το <a href="https://opendata-api.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">επίσημο OpenData API</a> — άρα δεν μένει ποτέ ανενημέρωτη.</li>
        <li><strong>Καταχωρίστε το URL στο businessportal.gr:</strong> Ακολουθήστε τον αναλυτικό οδηγό μας <a href="/blog/pos-dilono-istoselida-ike-sto-gemi-odigos-2026" class="text-blue-400 underline">πώς δηλώνω ιστοσελίδα ΙΚΕ στο ΓΕΜΗ</a>.</li>
      </ol>
    `,
  },
  {
    id: "dimosiefsi-isologismou-ike-istoselida-gemi-prothesmies",
    slug: "dimosiefsi-isologismou-ike-istoselida-gemi-prothesmies",
    title: "Δημοσίευση Ισολογισμού ΙΚΕ σε Ιστοσελίδα & Γ.Ε.ΜΗ.: Προθεσμίες, Τι Ανεβαίνει & Πρόστιμα [2026]",
    excerpt:
      "Είναι υποχρεωτική η ανάρτηση ισολογισμού και οικονομικών καταστάσεων στην εταιρική ιστοσελίδα της ΙΚΕ; Τι προβλέπει ο Ν.4072/2012, ποιες είναι οι προθεσμίες Γ.Ε.ΜΗ. και πώς γίνεται αυτόματα μέσω OpenData API.",
    date: "10 Δεκεμβρίου 2026",
    author: "Σπύρος Τσάβος — SGK Digital",
    category: "Νομοθεσία & Εταιρική Συμμόρφωση ΓΕΜΗ",
    image: "https://www.sgk.gr/ike-banner.jpg",
    metaTitle: "Δημοσίευση Ισολογισμού ΙΚΕ σε Ιστοσελίδα & ΓΕΜΗ [Οδηγός 2026] | SGK Digital",
    metaDescription:
      "Όλα όσα πρέπει να γνωρίζουν διαχειριστές ΙΚΕ και λογιστές για τη δημοσίευση ισολογισμού στην ιστοσελίδα και στο Γ.Ε.ΜΗ.: προθεσμίες, πρόστιμα ΚΥΑ 46982/2025 και αυτόματος συγχρονισμός PDF.",
    faqs: [
      {
        question: "Πρέπει ο ισολογισμός της ΙΚΕ να ανεβαίνει και στην ιστοσελίδα της εταιρείας, εκτός από το ΓΕΜΗ;",
        answer:
          "Ναι. Βάσει των Άρθρων 47 §2, 98 §2 και 232 του Ν.4072/2012, η εταιρική ιστοσελίδα της Ι.Κ.Ε. πρέπει να περιλαμβάνει τις δημοσιευμένες οικονομικές καταστάσεις (ισολογισμό), ή να αντλεί ζωντανά τα επίσημα δημοσιευμένα PDFs του Γ.Ε.ΜΗ. όπως συμβαίνει αυτόματα στις ιστοσελίδες της SGK Digital.",
      },
      {
        question: "Τι συμβαίνει αν το site είναι παλιό και δεν έχει ενημερωθεί με τον νέο ισολογισμό;",
        answer:
          "Αν υπάρχει απόκλιση μεταξύ Γ.Ε.ΜΗ. και ιστοσελίδας (παραβίαση της Αρχής της Τριπλής Συμφωνίας), η επιχείρηση κινδυνεύει με διοικητικά πρόστιμα και παρατηρήσεις ελέγχου. Με ζωντανή διασύνδεση OpenData API, μόλις ο λογιστής ανεβάσει τον ισολογισμό στο Γ.Ε.ΜΗ., εμφανίζεται αυτόματα και στο site σας.",
      },
    ],
    content: `
      <div class="bg-blue-950/50 border-l-4 border-blue-500 p-5 rounded-r-xl mb-8 text-slate-200">
        <p class="font-bold text-white mb-2">Σύντομη Απάντηση για Διαχειριστές ΙΚΕ &amp; Λογιστές</p>
        <p class="text-sm leading-relaxed m-0">
          Η ανάρτηση των ετήσιων οικονομικών καταστάσεων (Ισολογισμός, Κατάσταση Αποτελεσμάτων, Προσάρτημα &amp; Πρακτικό Συνέλευσης Εταίρων) γίνεται τόσο στο <a href="https://www.businessportal.gr/" target="_blank" rel="noopener noreferrer" class="text-blue-400 underline">Γ.Ε.ΜΗ.</a> εντός 20 ημερών από την έγκριση της Τακτικής Συνέλευσης, όσο και στην <strong>υποχρεωτική εταιρική ιστοσελίδα της Ι.Κ.Ε.</strong> (Ν.4072/2012).
        </p>
      </div>

      <h2>Τι Πρέπει να Εμφανίζεται στην Ιστοσελίδα της Ι.Κ.Ε. για τους Ισολογισμούς</h2>
      <ul>
        <li>Ενεργός σύνδεσμος ή ενότητα «Οικονομικές Καταστάσεις / Ισολογισμοί» με ξεκάθαρη αναφορά χρήσης (π.χ. Χρήση 2024, 2025).</li>
        <li>Πλήρης συμφωνία των δημοσιευμένων στοιχείων (εταιρικό κεφάλαιο, διαχειριστές, έδρα, ισολογισμοί) με το καταχωρισμένο μητρώο Γ.Ε.ΜΗ.</li>
        <li>Άμεση διαθεσιμότητα των δημοσιευμένων PDF για κάθε τρίτο συναλλασσόμενο (τράπεζες, προμηθευτές, ελεγκτικές αρχές).</li>
      </ul>

      <h2>Πώς Λύνει το Πρόβλημα Οριστικά το OpenData API της SGK Digital</h2>
      <p>
        Στις περισσότερες Ι.Κ.Ε., το website φτιάχνεται μία φορά και μένει «νεκρό» για χρόνια: ο λογιστής ανεβάζει τον ισολογισμό στο Γ.Ε.ΜΗ., αλλά κανείς δεν θυμάται να ενημερώσει το site. Στις ιστοσελίδες που κατασκευάζει η <a href="/kataskevi-istoselidas-ike" class="text-blue-400 font-bold underline">SGK Digital (80€ τελική τιμή με ΦΠΑ)</a>, το site <strong>συνδέεται ζωντανά με το επίσημο OpenData API του Γ.Ε.ΜΗ.</strong>:
      </p>
      <ul>
        <li>Κάθε νέο καταστατικό, τροποποίηση διαχειριστή ή ετήσιος ισολογισμός που δημοσιεύεται στο Γ.Ε.ΜΗ. <strong>αντλείται αυτόματα</strong>.</li>
        <li>Μηδενικό κόστος συντήρησης για αλλαγές στοιχείων Γ.Ε.ΜΗ. μέσα στη χρονιά.</li>
        <li>Συμπληρώστε τον έλεγχο της εταιρείας σας σε 5 δευτερόλεπτα στο <a href="/elegxos-ike-gemi" class="text-[#4ade80] underline font-bold">Δωρεάν Εργαλείο Ελέγχου ΙΚΕ &amp; ΓΕΜΗ</a> ή δείτε τα <a href="/blog/prostima-gemi-2026-kya-46982-2025-pinakas" class="text-blue-400 underline">Πρόστιμα ΓΕΜΗ 2026</a>.</li>
      </ul>
    `,
  },
];
