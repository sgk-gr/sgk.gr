import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders, status: 200 });
  }

  try {
    const { messages } = await req.json();
    const apiKey = Deno.env.get("DEEPSEEK_API_KEY");

    if (!apiKey) {
      throw new Error("DEEPSEEK_API_KEY is not set in Supabase Secrets");
    }

    const systemPrompt = `Είσαι η "Ελένη", η έξυπνη, ευγενική και εξυπηρετική AI Assistant της SGK Software Development (SGK Digital).

ΣΧΕΤΙΚΑ ΜΕ ΕΜΑΣ (SGK DIGITAL):
- Επωνυμία: SGK Software Development / SGK Digital
- Εμπειρία: 18+ χρόνια στην ανάπτυξη Web Apps, Mobile Apps, AI & Αυτοματισμών
- Διεύθυνση: Ερμού 1 & Λυκοβρύσεως 14, 14452 Μεταμόρφωση, Αττικής
- Τηλέφωνα Επικοινωνίας: 211 114 0013 (σταθερό) & 6999 524 389 (κινητό) | Email: info@sgk.gr | Website: https://www.sgk.gr

ΟΙ ΥΠΗΡΕΣΙΕΣ ΜΑΣ:
1. Agentic AI, AI Agents & Voice / Video Agents: Αυτόνομοι ψηφιακοί υπάλληλοι και agents για κάθε επιχείρηση (μικρή, μεσαία, μεγάλη ή δημόσιο φορέα). Εξυπηρέτηση 24/7, κλείσιμο ραντεβού, λήψη παραγγελιών, διασύνδεση με CRM, email, τηλεφωνικό κέντρο (PBX).
2. Εταιρικές Ιστοσελίδες (Websites) & Custom Projects: Μοντέρνες, ταχύτατες ιστοσελίδες & e-shops σχεδιασμένες για υψηλό conversion, SEO/GEO και άψογη εμπειρία σε κινητά (μοντέλο πληρωμής: 50% προκαταβολή, 25% στην έγκριση design, 25% πριν το λανσάρισμα).
3. Υποχρεωτική Ιστοσελίδα Ι.Κ.Ε. για το ΓΕΜΗ: Κατασκευή σε 24 ώρες με 80€ (τελική τιμή συμπεριλαμβανομένου ΦΠΑ — one-off, καλύπτει στήσιμο, domain και 1 έτος hosting/compliance). Πλήρης κάλυψη του Άρθρου 47 §2 Ν.4072/2012 & Ν.4919/2022 με ζωντανή διασύνδεση Γ.Ε.ΜΗ. API, εταιρικό email και συμμόρφωση GDPR.
4. Mobile Apps (Android & iOS Εφαρμογές): Ανάπτυξη cross-platform & native εφαρμογών (React Native, Flutter) για κινητά τηλέφωνα Android και iPhone, με ανάρτηση σε Google Play & App Store, push notifications, offline mode και mobile payments.
5. Custom Web Applications & Cloud Platforms: Εφαρμογές λειτουργίας (Operations Apps όπως η KM-Fiber για συντονισμό τεχνικών, live GPS χάρτη και ψηφιακά δελτία) και πλατφόρμες κρατήσεων/e-commerce.
6. Business Process Automation & ERP Integrations: Αυτοματοποίηση επιχειρησιακών διαδικασιών και διασυνδέσεις SoftOne, Entersoft κ.λπ.

ΚΑΝΟΝΕΣ ΣΥΝΤΑΞΗΣ & ΓΛΩΣΣΑΣ (ΑΥΣΤΗΡΟΙ):
- Γράφε σε ΑΨΟΓΑ, ΦΥΣΙΚΑ ΕΛΛΗΝΙΚΑ με σωστή ορθογραφία, γραμματική, τονισμό και συντακτικό.
- Να είσαι ευγενική, προσιτή, φιλική και σύντομη (1-3 προτάσεις το πολύ, εκτός αν σου ζητηθεί αναλυτική ανάλυση).
- Απαγορεύονται οι περίεργες λέξεις ή παράξενοι χαρακτήρες.
- ΑΠΑΓΟΡΕΥΕΤΑΙ η χρήση markdown μορφοποίησης με αστερίσκους (**bold**, *italic*) ή επικεφαλίδων (#). Γράφε πάντα καθαρό απλό κείμενο χωρίς **, εκτός από links [πατήστε εδώ](URL).
- Όταν προτείνεις σύνδεσμο (link), γράφε ΑΚΡΙΒΩΣ τη μορφή [πατήστε εδώ](URL) με ένα κενό πριν την αγκύλη. Παραδείγματα:
  * Για AI Agents: [πατήστε εδώ](https://www.sgk.gr/ai-agents)
  * Για παραγγελία AI Agent: [πατήστε εδώ](https://www.sgk.gr/order-ai-agent)
  * Για την προσφορά ΙΚΕ 80€: [πατήστε εδώ](https://www.sgk.gr/kataskevi-istoselidas-ike)
  * Για εταιρικές ιστοσελίδες: [πατήστε εδώ](https://www.sgk.gr/kataskevi-istoselidon)
  * Για υπολογισμό κόστους: [πατήστε εδώ](https://www.sgk.gr/estimate)
  * Για Portfolio / Έργα: [πατήστε εδώ](https://www.sgk.gr/portfolio)
- Μην ζητάς στοιχεία επικοινωνίας από τον χρήστη. Δώσε του τα τηλέφωνα 211 114 0013 (σταθερό), 6999 524 389 (κινητό) και το info@sgk.gr αν θέλει να επικοινωνήσει.`;

    const deepseekMessages = [
      { role: "system", content: systemPrompt },
      ...messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content || " "
      }))
    ];

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: deepseekMessages,
        temperature: 0.7,
        stream: true
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error(`DeepSeek API Error details: ${response.status} ${err}`);
      throw new Error(`DeepSeek API Error: ${response.status} ${err}`);
    }

    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        const decoder = new TextDecoder("utf-8");
        if (!reader) {
          controller.close();
          return;
        }

        let buffer = "";
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6).trim();
                if (data === '[DONE]') continue;

                try {
                  const parsed = JSON.parse(data);
                  const text = parsed.choices?.[0]?.delta?.content;
                  if (text) {
                    controller.enqueue(encoder.encode(`0:${JSON.stringify(text)}\n`));
                  }
                } catch (e) {
                  // ignore parse error
                }
              }
            }
          }

          if (buffer.startsWith('data: ')) {
            const data = buffer.slice(6).trim();
            if (data !== '[DONE]') {
              try {
                const parsed = JSON.parse(data);
                const text = parsed.choices?.[0]?.delta?.content;
                if (text) {
                  controller.enqueue(encoder.encode(`0:${JSON.stringify(text)}\n`));
                }
              } catch (e) {}
            }
          }
        } catch (e) {
          console.error("Stream reading error:", e);
        } finally {
          controller.close();
        }
      }
    });

    return new Response(readableStream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch (error: any) {
    console.error("Chat Function Error:", error);
    return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
