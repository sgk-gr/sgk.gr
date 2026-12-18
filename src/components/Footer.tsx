"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { sendContactEmail } from "@/lib/resend";
import logo from "../assets/sgk-logo.png";
import linkedinIcon from "../assets/linkedin.png";
import githubIcon from "../assets/github.png";
import behanceIcon from "../assets/behance.png";
import { MapPin, Phone, Mail, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setIsSubmitting(true);
    try {
      await sendContactEmail({
        type: "newsletter",
        email: newsletterEmail
      });
      toast.success("Ευχαριστούμε για την εγγραφή!");

      // Google Ads Conversion tracking
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'conversion', {
          'send_to': 'AW-18166808794/sHuvCLrHgq4cENqBztZD',
          'value': 1.0,
          'currency': 'EUR'
        });
      }

      setNewsletterEmail("");
    } catch (error) {
      toast.error("Κάτι πήγε στραβά. Δοκιμάστε ξανά.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#101010] text-white pt-20 pb-10 border-t border-white/5 font-sans">
      <div className="container mx-auto px-6">
        {/* ... existing sections ... */}
        <div className="mb-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white mb-10">Πελάτες μας:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-2xl font-bold tracking-widest leading-none">SKINNERA</span>
              <p className="text-sm text-white leading-relaxed max-w-[200px]">
                Business Operations & Loyalty Platform
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-2xl font-bold tracking-tighter leading-none">KM-FIBER</span>
              <p className="text-sm text-white leading-relaxed max-w-[200px]">
                Telecom Infrastructure & Workforce Management
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-2xl font-bold uppercase leading-none">REKRUA</span>
              <p className="text-sm text-white leading-relaxed max-w-[200px]">
                AI-Powered HR & Candidate Screening
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-2xl font-bold uppercase leading-none tracking-tight underline decoration-primary decoration-4 underline-offset-4">SIGMALABS</span>
              <p className="text-sm text-white leading-relaxed max-w-[200px]">
                Agentic AI for E-commerce Operations
              </p>
            </div>
          </div>
        </div>

        {/* Middle Section - Partnerships & Recognition */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-12 border-t border-white/5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white mb-8">Συνεργασίες:</p>
            <div className="flex flex-wrap items-center gap-10 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-xl font-bold">Microsoft</span>
              <span className="text-xl font-bold italic">aws</span>
              <span className="text-xl font-bold">Google Cloud</span>
            </div>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white mb-8">Αναγνώριση:</p>
            <div className="flex flex-wrap items-center gap-10 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-xl font-bold tracking-widest">INTED</span>
              <span className="text-xl font-bold tracking-widest">EDULEARN</span>
            </div>
          </div>
        </div>

        {/* Bottom Main - Company Info, Services Nav & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-white/5 mb-20">
          <div className="lg:col-span-4 flex flex-col gap-8">
            <Link href="/" className="inline-flex items-center group self-start">
              <span className="font-heading font-extrabold text-4xl tracking-tighter text-white transition-opacity group-hover:opacity-90">
                sgk<span className="text-[#3b5bdb]">.</span>
              </span>
            </Link>
            <div className="space-y-1 text-sm text-white">
              <p className="font-bold text-white mb-2 text-base">SGK Software Development</p>

              <div className="flex flex-col gap-3 pt-4">
                <p className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                  <a href="mailto:info@sgk.gr">info@sgk.gr</a>
                </p>
                <div className="flex flex-col gap-1.5 pt-1">
                  <p className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                    <Phone className="w-4 h-4 text-primary" />
                    <a href="tel:2111140013" className="font-bold">211 114 0013</a>
                    <span className="text-[10px] text-slate-400 font-semibold">(Σταθερό)</span>
                  </p>
                  <p className="flex items-center gap-3 text-sm hover:text-primary transition-colors pl-7">
                    <a href="tel:6999524389" className="text-slate-300">6999 524 389</a>
                    <span className="text-[10px] text-slate-400 font-semibold">(Κινητό)</span>
                  </p>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex flex-col">
                    <span>ΕΡΜΟΥ 1 ΚΑΙ ΛΥΚΟΒΡΥΣΕΩΣ 14</span>
                    <span>14452 ΜΕΤΑΜΟΡΦΩΣΗ, ΑΤΤΙΚΗΣ</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-5 pt-6">
                <a 
                  href="https://github.com/sgk-developers/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/15 hover:border-white/20 transition-all duration-300 hover:scale-105" 
                  aria-label="GitHub"
                >
                  <img src="/github.png" alt="GitHub" className="w-4 h-4 brightness-0 invert" />
                </a>

                <a 
                  href="https://www.linkedin.com/in/sgkgr/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#0077b5] hover:bg-white/15 hover:border-white/20 transition-all duration-300 hover:scale-105" 
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a 
                  href="https://x.com/SGKDIGITA26" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 hover:border-white/20 transition-all duration-300 hover:scale-105" 
                  aria-label="X (Twitter)"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a 
                  href="https://www.youtube.com/@SGK-gr" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#ff0000] hover:bg-white/15 hover:border-white/20 transition-all duration-300 hover:scale-105" 
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Services Navigation */}
          <nav className="lg:col-span-3 flex flex-col gap-2.5" aria-label="Υπηρεσίες">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-2">Υπηρεσίες</h3>
            <Link href="/ai-agents-greece" className="text-sm text-blue-400 font-bold hover:text-white transition-colors">AI Agents Ελλάδα (Εταιρείες)</Link>
            <Link href="/ai-agents" className="text-sm text-cyan-400 font-bold hover:text-white transition-colors">Κατασκευή AI Agents & Custom AI</Link>
            <Link href="/voice-ai-telefonia" className="text-sm text-white hover:text-primary transition-colors">Voice AI Τηλεφωνικά Κέντρα (PBX)</Link>
            <Link href="/ai-agents-erp-softone" className="text-sm text-white hover:text-primary transition-colors">AI Agents & SoftOne / Entersoft ERP</Link>
            <Link href="/ai-agents-ecommerce" className="text-sm text-white hover:text-primary transition-colors">AI Agents για E-Commerce & Support</Link>
            <Link href="/order-ai-agent" className="text-sm text-emerald-400 font-bold hover:text-white transition-colors">Live Video AI Agents (24/7)</Link>
            <Link href="/kataskevi-istoselidas-ike" className="text-sm text-amber-400 font-bold hover:text-white transition-colors">Κατασκευή Ιστοσελίδας για ΙΚΕ 65€ + ΦΠΑ (ΓΕΜΗ)</Link>
            <Link href="/elegxos-ike-gemi" className="text-sm text-emerald-300 font-semibold hover:text-white transition-colors">Δωρεάν Έλεγχος ΙΚΕ &amp; ΓΕΜΗ (ΑΦΜ)</Link>
            <Link href="/web-development" className="text-sm text-white hover:text-primary transition-colors">Web Development & Custom Apps</Link>
            <Link href="/kataskevi-istoselidon" className="text-sm text-white hover:text-primary transition-colors">Κατασκευή Ιστοσελίδων</Link>
            <Link href="/portfolio" className="text-sm text-white/80 hover:text-primary transition-colors">Πελάτες & Case Studies</Link>
            <Link href="/about" className="text-sm text-white/80 hover:text-primary transition-colors">Η Εταιρεία (SGK Digital)</Link>
            <a
              href="https://www.renigen.app/"
              target="_blank"
              rel="noopener"
              className="text-sm text-white font-semibold hover:text-primary transition-colors"
            >
              Renigen AI (AI Video Studio)
            </a>
            <Link href="/estimate" className="text-sm text-primary hover:underline font-bold transition-colors mt-2">Δωρεάν Εκτίμηση</Link>
          </nav>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4 text-white">Εγγραφή στο Newsletter</h4>
              <p className="text-sm text-white mb-6 max-w-sm">
                Λάβετε τα τελευταία νέα για AI και Software Development απευθείας στο inbox σας.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex max-w-md">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Το email σας"
                  required
                  className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all rounded-l-sm text-white"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-black px-6 py-3 text-sm font-bold hover:bg-white/90 transition-all rounded-r-sm disabled:opacity-50"
                >
                  {isSubmitting ? "..." : "Εγγραφή"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/5 gap-6 text-[11px] text-white uppercase tracking-widest">
          <p>© {new Date().getFullYear()} SGK Software Development All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Πολιτική Απορρήτου</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Όροι Χρήσης</Link>
            <a href="/sitemap.xml" className="hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">Sitemap</a>
            <a href="/llms.txt" className="hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">AI Directory</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
